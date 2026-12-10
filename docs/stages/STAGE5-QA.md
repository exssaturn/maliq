# Stage 5 — regression QA

4 December 2026, Asia/Kuala_Lumpur. Baseline: review build 10, source `39d028efab6e3a6c42146486b294180023b4a2f2`. Automated and available Chromium checks completed. Release sign-off remains conditional on the external/device checks below. Stage 6 has not started.

## Result and change register

One reliability defect found and fixed: **S5-01**. A blocked optional measurement module left quiz-link sharing disabled and displayed the existing “coming soon” fallback. Share URLs are now built independently of measurement initialization. Browser retest with the measurement module deliberately failing confirmed working copy-link sharing, correct approved campaign lineage and zero measurement events. Native-card/save-card functionality is retained. No new participant copy was added.

Approved content, all eight archetypes/song associations, scoring, artwork and media are unchanged. GA4 and Meta remain disabled with blank IDs. Ticket destination remains https://yoloasia.com/. Post-concert default remains automatic at midnight MYT on 31 January 2027. Review labels, noindex and existing audience are preserved; this is not launch approval.

## Verification matrix

| Area | Evidence / outcome |
| --- | --- |
| Automated regression | **51 tests passed, none failed/skipped.** `evidence/stage5-tests.txt`; six new tests cover provider origin/source validation, bounded queues, provider failure/timeout, malformed/stalled resource bodies, multigeneration referrals and generated config parity. |
| Scoring | All **16,384** combinations match established fixtures for winner, runner-up, score margin and secondary result in EN and BM. All eight results reachable. Existing V4 reference/rollback checks retained. |
| Exact copy and assets | Existing tests compare approved document-derived questions, answers, archetypes, interface supplements and separately approved privacy text. **92 protected files** match build 10 byte-for-byte, including scorer, copy and all assets. `evidence/stage5-media-integrity.json`. |
| Seven questions / 28 answers | Four actual UI completion runs selected A, B, C and D through all seven questions, exercising all 28 buttons. Auto-advance worked. Double-clicking Q1D advanced only to Q2; Previous restored Q1D selected. Keyboard Enter advanced. Reload/resume returned to Q2. |
| Language / fixed layout | All seven questions measured in both languages at 390px. Language switching preserved progress; result switching/reload preserved the result. Additional complete runs measured 320px, desktop 1280px and 320px with 200% root text. No horizontal overflow in tested question views. See geometry below. |
| Eight outcomes | Representative valid fixture answers for each outcome rendered in EN/BM. Matching song titles and mobile photos verified; all eight tracks reached the playing state on manual play. Result fixtures test rendering; exhaustive fixtures independently test classification. |
| Audio | Real Chromium playback for all eight songs; replay/mute; successful final-answer musical reveal during the consented run. Missing manifest still showed result. Unavailable audio displayed approved error and Retry. Automated tests cover autoplay denial, stale promises and timeouts. All eight AAC files also decoded successfully with ffmpeg. |
| Sharing / ticket | EN/BM dialogs, copy-link success, correct referral/campaign/language URL, native-share-unavailable save-card guidance and valid save-card target verified. All 16 PNG cards decode at 1080×1920. Ticket anchors resolve to configured HTTPS destination. No real social post or purchase was made; destination checkout/inventory is not verified. |
| Consent | No captured events before consent or during a complete declined-consent quiz. Allow-all local simulation produced 1 start, 7 views, 7 selections and 1 completion per analytics attempt, plus applicable advertising events. Switching language/reloading did not duplicate start/completion. Withdrawal removed both provider frames; subsequent sharing produced no new events. |
| Analytics / attribution | Configured browser fixture used a **local test receiver**, never Google/Meta. Captured language, stable IDs, Instagram/social/SMR campaign, outcome and measured duration. Unit tests cover visitors/sessions/attempts, late consent, referral lineage, blocked storage, filtering, deduplication and no purchase/post claims. Real vendor adapter tested in VM; Meta excludes answer/result details. Live vendor delivery is unverified. |
| Post-concert / config | Exact boundary, manual modes, pricing/ticket validation and settings changes covered by tests. Forced-post browser fixture showed approved BM ended message, no ticket link, share/retake tray, retained result/audio. Final build restored `auto`. |
| Failures / slow loading | Browser fixtures: malformed essential JSON shows approved EN/BM reload message; delayed fetches (600ms) still load and resume; missing manifest and failed playback retain result; blocked optional module retains result and now sharing. Unit tests exercise stalled bodies/providers and timeout cleanup. These are controlled simulations, not measured mobile-network performance. |
| Accessibility | Semantic headings, labelled language/sound controls, decorative icons excluded from AX tree, current-question announcement and focus movement observed. Privacy dialog Tab navigation and Escape work; focus returns to Privacy choices. BM privacy dialog at 320px had equal 256px client/scroll width. Enlarged text remains scrollable rather than clipped. No screen-reader or formal accessibility certification claimed. |

### Fixed-position geometry

Document-relative positions, CSS pixels; scrollbar excluded from content width. All seven questions had identical geometry within each run.

| Viewport / text | Content width | First answer Y | Each answer height | Answer width |
| --- | --- | --- | --- | --- |
| 390px, EN and BM | 375 | 591.5 | 120.5625 | 335 |
| 320px, normal text | 305 | 573.859375 | 145.203125 | 273 |
| 1280px desktop, BM | Not recorded | 585.421875 | 84 | 560 |
| 320px, BM, 200% text | 305 | 1511.15625 | 564.265625 | 273 |

The larger reserved height at 200% text is intentional: it accommodates the longest approved bilingual answer without shrinking text or shifting later questions. Mobile result photography loaded for every outcome. Visual spot-check confirmed wrapped player and ticket/share controls remain readable.

## Outstanding release checks

These are **not passed by simulation**:

1. Physical iPhone Safari and Android Chrome; Samsung Internet, Firefox and Edge; WhatsApp, Instagram and Facebook in-app browsers. Check complete EN/BM quiz, audio user-gesture restrictions, background/foreground, save-card destination, native share and copy-link. Actual social-platform handoff needs devices/apps.
2. VoiceOver/TalkBack or NVDA, browser zoom and OS text scaling on real devices, plus keyboard-only full journey. Chromium AX and CSS text-size checks do not replace assistive-technology testing.
3. Live GA4 DebugView and optional Meta test events once IDs are provided. Verify consent acceptance/rejection/withdrawal, campaign/referral reports and event definitions. Keep both off until configured and approved. The current user decision to defer IDs is preserved.
4. Real slow/interrupted mobile connections, independent host response headers/cache/range requests and production performance measurements. Existing asset sizes and decoding are verified; no Lighthouse score or real-world latency is claimed.
5. Final event-specific ticket destination/advertised price confirmation, and a 30–50-person participant pilot before release. Ticket clicks do not confirm purchases.

No additional creative approval is required for the technical fix. These checks should be recorded before launch; they do not prevent review or preparation of the independent handover when Stage 6 is authorized.

## Reproduction and checkpoint

Run `npm run build`, then `npm test`. For local browser scenarios only, run `node scripts/stage5-fixtures.mjs` and open `/qa/` on the managed preview. The harness supplies narrow widths, enlarged text, representative outcomes, delayed/failing resources and fake provider receivers. It is **not** production content. The final `npm run build` removes the entire generated `dist/qa/` tree. No QA overrides, fake IDs or stubs enter deployment.

`reference/stage5/checkpoint.json` records baseline build 10 and its saved version for rollback. Redeploy that version to undo Stage 5 while preserving the review audience. This stage's pushed source and saved review version are the recoverable Stage 5 checkpoint. Evidence, scripts, tests, references and internal documentation are excluded from deployment.
