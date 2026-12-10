# Controlled implementation change register

Implementation completed 3 December 2026 (Asia/Kuala_Lumpur).

- Restored original build 5, commit 6b3a4432641882c7abd890a10e23e655de1bb263. Full tracked-source backup: reference/stage1/build5-source-backup.tar.gz. V5 specification and all exhaustive fixtures retained separately.
- Imported supplied MALIQ_Bilingual_Copy_Approval_EN_BM_Amended(1).docx, preserving wording, punctuation, mixed language and apparent typos. Source SHA256 and extraction rules recorded in reference/stage1/copy-source.json.
- Added user-approved supplementary messages separately from document copy.
- Added accessible EN/BM controls, correct document language, persistent language preference, unchanged answer IDs and draft version. Language switching retains current question, answers, results and song state.
- Localized landing, questions, result profiles, secondary descriptions, audio/recovery/sharing controls and 16 social cards. Existing card template and motifs retained; no logo, photography, icon or audio regeneration.
- Kept scoring, song associations, ticket URL and existing sharing configuration unchanged. Public link sharing remains unavailable until the canonical public origin is configured; save-card fallback remains available.
- Build validation rejects missing runtime translations. No analytics, post-concert automation, lucky draw, new branding or stationary layout implementation in this stage.
- Restored after workspace maintenance removed the initial uncommitted checkout; original deployment was not changed during recovery.

## Verification
- 16 automated tests pass. All 16,384 V5 combinations match winner, runner-up, score margin and secondary outcome in both locales. Full V5 configuration is byte-content-equivalent to baseline JSON.
- Exact document-derived question and result content plus approved supplementary message coverage checked. All 16 localized cards generated with text-bounds assertions.
- Chrome browser: seven-question BM completion; EN/BM switching preserves selected answers and progress; reload/resume preserves BM preference and question; result and secondary text switch correctly; manual audio play and mute work, playback continues across switching; BM share card loads and native-share fallback is translated; restart dialog works; ticket destination remains https://yoloasia.com/.
- Native iOS/Android sharing, Safari/Firefox, slow networks and full accessibility/device matrix are not certified in this stage; comprehensive QA remains Stage 5.

## Rollback
Saved build 5: appgprj_6b0aa689634c819189d37e12e80dc2de~appgver_9cdea3cb00f481918a1a218f91e27ac4.
Redeploy that saved build while retaining private access, or extract the source backup into a separate directory. Do not overwrite uncommitted work.
- Narrow viewport checks at 320 and 390 CSS pixels: result photograph visible and loaded, controls wrap without horizontal overflow. The longest BM answer (2D) grows vertically without clipping at 320px. Existing answer icons load in the local preview. These are desktop Chromium viewport simulations, not physical-device certification.
- Review access changed from the previous public setting to owner-only custom access on 3 December 2026, following the explicit review-only instruction. No additional viewers granted.


## Stage 2 — 3 December 2026 (Asia/Kuala_Lumpur)

| Area | Previous | Stage 2 change / reason |
| --- | --- | --- |
| Header | Single logo on cream plaque | Three official assets in reference order and relative proportions: Headline, MALIQ, YOLO dark-background version. Alpha-only lossless crops; no artwork edits. |
| Responsive header | Wrapping controls depended on translated label lengths | Three-logo row plus reflowing EN/BM, sound and preview controls. Reserve both languages and sound states to prevent header height jumps. |
| Question and answers | Content height varied by question/language | CSS grid reserves longest approved question and answer copy across both languages. All four answer rows remain equal-sized; icons remain aligned. No maximum height or clipped text. |
| Navigation | Each question scrolled to top | Question-to-question transitions retain current scroll; SPA owns history scroll restoration. Landing/result transitions still begin at the top. |
| Accidental input | 350ms timestamp guard | Immediate auto-advance retained; 600ms input guard, duplicate-click rejection and held-key repeat protection. Temporary unavailability exposed with aria-disabled. |
| Enlarged text | Controls could become very narrow | Mobile controls wrap into extra rows; long headings and footer/tray text reflow; skip link stays hidden until focused even with enlarged text. |

- Approved EN/BM text, scoring, quiz version, all 28 icons, photos, concert poster, audio, cards, ticket and sharing configuration are unchanged.
- No new participant-facing wording, regenerated imagery, analytics, lucky draw or later-stage features.
- Baseline: saved build 6, commit `158b683b8706909022f628fa3a61375458ddd116`. Full tracked source archived before editing at `reference/stage2/stage1-source-backup.tar.gz`; crop provenance at `reference/stage2/logo-crops.json`.
- Review access was found public at the start of Stage 2. Restored owner-only custom access (revision 7), in accordance with the explicit review-only instruction; no additional viewers granted.
- Stage 2 checkpoint consists of this source revision and its saved private review build. Deployment confirmation is returned by Sites, separately from local verification.

### Stage 2 rollback
Redeploy saved build 6 (`appgprj_6b0aa689634c819189d37e12e80dc2de~appgver_96808ef8185c81919309d6b56cb8b5d7`) while retaining private access. Alternatively extract the Stage 1 source archive into a separate directory. Do not overwrite uncommitted work.

### Stage 2 visual follow-up — 3 December 2026
- Applied the existing English amber-gold italic emphasis to “Romantik” in the BM landing heading. Approved heading wording remains unchanged.
- Rollback checkpoint: Stage 2 build 7, source commit e756d7b6600599f22987da2a4474b327461605a6. No scoring, assets or later-stage changes.

## Stage 3 — 3 December 2026 (Asia/Kuala_Lumpur)

- Backed up build 8 before editing. Added optional GA4 and Meta adapters with independent consent, no pre-consent vendor loading, withdrawal, bounded queues and failure isolation. Both integrations disabled with blank IDs as instructed.
- Added stable event IDs, per-attempt/provider deduplication, separate browser/session/attempt identity and honest late-consent/duration handling. V5 scoring and all approved quiz/result content remain unchanged.
- Added approved-code UTM attribution and privacy-conscious shared-link lineage. Activated review quiz links alongside the existing cards; distinguished native handoff, copy/save actions, observed referrals and ticket clicks. No purchase/post confirmations are inferred.
- Implemented exact newly approved bilingual privacy wording separately from the definitive quiz copy. Added footer access and responsive modal; reserved measured ticket-bar clearance so privacy controls remain reachable on narrow result screens.
- Completed 34 automated tests and focused browser checks; real vendor delivery and physical social-app/device tests remain outstanding. See STAGE3.md.
- Preserved current review Site audience, branding, audio, icons, photographs and ticket destination. No Stage 4–6 work or lucky draw.
- Recoverable checkpoint: this pushed source and saved review build. Previous build 8 and its backup remain available for rollback.

## Stage 4 — 4 December 2026 (Asia/Kuala_Lumpur)

- Consolidated measurement, event, ticket/pricing, feature and loading settings in `src/data/campaign.json`; build validates and generates runtime module. Analytics IDs remain blank, both providers disabled. Ticket URL remains yoloasia.com; prices remain hidden.
- Implemented user-confirmed automatic cutoff `2027-01-31T00:00:00+08:00`, manual pre/post override and approved share/retake actions. In-place state updates retain quiz progress, result and audio; expired ticket click is checked again before navigation.
- Isolated optional audio-manifest loading; bounded data/card/audio/provider waits; retained optimized media, added image loading hints and bounded asset caching. Corrected native timer receiver binding found by browser QA. Kept main-page CSP restrictive while preventing its header from overriding the separate consent-gated tracking iframe policy.
- No changes to approved quiz/result wording, scoring, archetypes, icons, photographs, audio cuts or cards. Reused approved ended/share/retake wording. No lucky draw or new translations.
- Automated regression suite and focused EN/BM desktop/320px post-concert and missing-audio checks passed. Scope and outstanding device/provider checks are recorded in STAGE4.md. Stage 5/6 remain unstarted.
- Recoverable baseline: immutable source commit and saved build 9 in `reference/stage4/checkpoint.json`, with pre-change config copies. This pushed revision and saved review build form the Stage 4 checkpoint; existing audience retained.

## Stage 5 — 4 December 2026 (Asia/Kuala_Lumpur)

- Completed 51 automated tests, all 16,384 scoring combinations per locale, 28 answer interactions, all eight bilingual outcomes and real Chromium playback of eight tracks. Verified fixed geometry at mobile/desktop widths and enlarged BM text, consent transitions, local event counts, resume and sharing fallbacks.
- Fixed S5-01: quiz-link sharing depended on successful optional measurement-module loading. Construct functional share URLs independently; verified successful copy with that module deliberately blocked. No approved wording, scoring or artwork changes.
- Added reproducible local-only QA fixtures and integrity evidence. Final build removes fixtures; production defaults still have blank/disabled analytics IDs and automatic approved post-concert cutoff.
- Detailed verified/simulated/unverified matrix in STAGE5-QA.md. Physical devices, other browser engines, assistive technologies and live analytics delivery remain release checks, not claimed passes. Stage 6 remains unauthorized.
- Recoverable baseline build 10/source recorded in reference/stage5/checkpoint.json; this pushed source and saved review version form the next checkpoint. Current review audience retained.


## Stage 6 — 4 December 2026 (MYT)

Authorised independent hosting handover based on build 11 (`d195f4240df69a8dc320b14744cc1dab21b60d62`).

| ID | Change | Reason / validation |
| --- | --- | --- |
| S6-01 | Source and static-site ZIP exporters with SHA-256 checksums; explicit source allowlist; generated QA removed before export | Independent handover without original documents, historical backups, host identity or credentials. Fresh extraction installs offline and passes 53 tests. |
| S6-02 | Build creates its evidence directory and derives OG image URL from configured sharing URL | Fresh checkout and alternate-host portability; all 113 delivered static files remain byte-identical to build 11. |
| S6-03 | Validated campaign-link helper and two tests | Reject unknown marketing codes rather than silently losing attribution. |
| S6-04 | Configuration example, operator/deployment/analytics/content/rollback instructions and dependency/rights notice | Independent maintenance with clearly stated live-account, device, host and launch dependencies. |
| S6-05 | Optional card script supports MALIQ_FONT_DIR | Maintenance outside the original Linux font path; no card regeneration or artwork change. |

Approved copy, scorer, songs, visual assets and operational defaults are unchanged. GA4/Meta remain off with blank IDs. Existing review deployment and audience retained; no new public launch. Stage 6 pushed source and archives form the checkpoint; baseline rollback is recorded in `reference/stage6/checkpoint.json`.


## Ticket destination — 10 December 2026 (MYT)

User-authorised replacement of the temporary YOLO homepage with the MyTicketEmpire event URL. Updated the operational source, configuration example, generated runtime and current handover instructions. The complete `sid` query value, including trailing `==`, is preserved. Allowed ticket hostname is now `buy.myticketempire.com`; marketing referrer mappings remain unchanged. Copy, scoring, artwork, analytics settings and post-concert timing are unchanged. Rollback: saved version 12, source `72de642d73608f29d1bd41e2fd874b7a27988574`.
