/** Pure scoring reference only. No application, UI, networking or persistence. */
export function classify(spec, answers) {
  if (!Array.isArray(answers) || answers.length !== spec.questions.length) throw new TypeError('Exactly seven ordered option IDs required');
  const rows = Object.fromEntries(spec.codes.map(code => [code, {code, total:0, primary:0, behavior:0, secondary:0, contributions:{}}]));
  spec.questions.forEach((q,i) => {
    const option = q.options.find(o => o.id === answers[i]);
    if (!option) throw new TypeError(`Invalid option for ${q.id}`);
    for (const code of spec.codes) rows[code].contributions[q.id] = 0;
    const p = rows[option.primary]; p.total += q.weight; p.primary++; p.contributions[q.id] += q.weight;
    if (spec.scoring.behaviorQuestions.includes(q.id)) p.behavior++;
    if (option.secondary !== null) {
      const s = rows[option.secondary]; s.total += spec.scoring.secondaryWeight; s.secondary++; s.contributions[q.id] += spec.scoring.secondaryWeight;
    }
  });
  const key = row => [row.total,row.primary,row.behavior,row.secondary,...spec.scoring.questionPriority.map(q => row.contributions[q]), -spec.codes.indexOf(row.code)];
  const ranked = Object.values(rows).sort((a,b) => {const x=key(a),y=key(b);for(let i=0;i<x.length;i++) if(x[i]!==y[i]) return y[i]-x[i]; return 0;});
  const [first,second] = ranked; const margin = first.total-second.total; const rule=spec.scoring.secondaryResult;
  return {winner:first.code,runnerUp:second.code,margin,secondary:margin<=rule.maximumMargin && second.primary>=rule.minimumPrimaryCount && second.behavior>=rule.minimumBehaviorPrimaryCount ? second.code : null,ranked:ranked.map(r=>r.code),metrics:rows};
}
