"""Export only the independent source and built static site. Python standard library."""
from pathlib import Path
import hashlib,json,zipfile,sys,subprocess
ROOT=Path(__file__).resolve().parents[1]
# Explicit directories/files: never recursively export this workspace or its history.
DIRS=['src','public','tests']
FILES=['README.md','NOTICE.md','.gitignore','package.json','package-lock.json',
 'requirements-cards.txt','config/campaign.example.json',
 'scripts/build.mjs','scripts/check-locales.mjs','scripts/configure-runtime.mjs',
 'scripts/campaign-link.mjs','scripts/localized-cards.py','scripts/package-handover.py','scripts/stage5-fixtures.mjs',
 'docs/handover/OPERATIONS.md','docs/stages/STAGE5-QA.md','docs/stages/STAGE6-HANDOVER.md',
 'docs/stages/COPY-ISSUES.md','docs/stages/CHECKLIST.md','docs/stages/CHANGELOG.md',
 'reference/stage1/quiz.json','reference/stage1/approved-en.json','reference/stage1/approved-bm.json',
 'reference/stage1/supplement-approved.json','reference/stage1/exhaustive-fixtures.csv',
 'reference/stage3/privacy-copy-approved.json','reference/stage4/measurement-before.json',
 'reference/v4/quiz.json','reference/v4/exhaustive-fixtures.csv','reference/stage6/checkpoint.json']
def safe(path):
 relative=path.relative_to(ROOT)
 if path.is_symlink():raise ValueError('Symlinks not allowed: '+str(relative))
 if any(x in {'.git','.openai','node_modules','__pycache__','.venv','qa'} for x in relative.parts):raise ValueError('Private/generated path: '+str(relative))
 if path.name.startswith('.env') or path.suffix.lower() in {'.pem','.key','.docx','.pdf','.tar','.gz','.zip'}:raise ValueError('Disallowed file: '+str(relative))
 return path

def export():
 # Build from this source first: never package a stale deployment or local QA fixtures.
 subprocess.run(['node','scripts/build.mjs'],cwd=ROOT,check=True)
 paths={safe(ROOT/name) for name in FILES}
 for folder in DIRS:
  paths.update(safe(p) for p in (ROOT/folder).rglob('*') if p.is_file())
 for p in paths:
  if not p.is_file():raise FileNotFoundError(p)
 dist=ROOT/'dist'
 if not (dist/'index.html').is_file():raise ValueError('Run npm run build first.')
 built=sorted(safe(p) for p in dist.rglob('*') if p.is_file())
 # Prevent stale fixtures or handover material entering the website archive.
 expected={p.relative_to(ROOT/'public').as_posix() for p in (ROOT/'public').rglob('*') if p.is_file()}|{p.relative_to(ROOT/'src').as_posix() for p in (ROOT/'src').rglob('*') if p.is_file()}
 actual={p.relative_to(dist).as_posix() for p in built}
 if actual!=expected:raise ValueError('dist is stale or contains extra files; rebuild first.')
 out=ROOT/'deliverables';out.mkdir(exist_ok=True)
 def write_zip(name,items,base,prefix=''):
  with zipfile.ZipFile(out/name,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
   for p in sorted(items):
    info=zipfile.ZipInfo(prefix+p.relative_to(base).as_posix(),(2026,12,4,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16
    z.writestr(info,p.read_bytes())
  return {'file':name,'bytes':(out/name).stat().st_size,'sha256':hashlib.sha256((out/name).read_bytes()).hexdigest(),'files':len(items)}
 result=[write_zip('MALIQ-Stage6-Source.zip',paths,ROOT,'maliq/'),write_zip('MALIQ-Stage6-Website.zip',built,dist)]
 (out/'SHA256SUMS.txt').write_text(''.join(x['sha256']+'  '+x['file']+'\n' for x in result))
 (out/'manifest.json').write_text(json.dumps({'baseline':'review build 11','packages':result,'notes':'Website archive contains only the static document root. Source archive omits host identity, private original documents, historical backups and credentials.'},indent=2)+'\n')
 print(json.dumps(result,indent=2))
if __name__=='__main__':
 try:export()
 except Exception as e:print(str(e),file=sys.stderr);sys.exit(1)
