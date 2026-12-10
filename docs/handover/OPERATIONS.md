# Independent hosting and maintenance

## 1. What is supplied

`MALIQ-Stage6-Source.zip` contains a repository-ready `maliq/` directory: application source, all shipped media, tests, minimal approved-copy/scoring fixtures, configuration example and maintenance scripts. It omits the hosted project's identity, Git history, private original Word/PDF documents and old backup archives. The document-derived approved fixtures remain available for exact-copy testing.

`MALIQ-Stage6-Website.zip` contains the built document root, ready to extract onto an HTTPS static host. It has no source history, tests, handover documents, credentials or QA scenarios. JavaScript and operational JSON are necessarily public in a static application. Never place credentials in them. GA4 measurement IDs and Meta Pixel IDs are public identifiers, not account credentials.

`SHA256SUMS.txt` identifies the two delivered archives. Verify before extracting, for example `sha256sum -c SHA256SUMS.txt`, or compare Windows `Get-FileHash -Algorithm SHA256` output. To create your own private repository, extract source, run `git init`, `git add .`, then commit; add the remote supplied by your administrator. No dependency on the original ChatGPT repository is required.

## 2. Build, host and deploy

1. Run the README commands in the extracted `maliq/` directory. Node 24.22.3 was tested; package metadata permits Node 22+. `npm ci` needs no third-party npm packages. Python 3 is optional for ZIP exports, local preview and card maintenance.
2. Set `measurement.sharing.baseUrl` in `src/data/campaign.json` to the authorised HTTPS website URL, ending in `/`. The build also derives the Open Graph image URL from this setting. The delivered default points to the existing review site; change it before moving hosts so shared links return to the new host.
3. Run `npm run build`. This validates configuration and bilingual coverage, generates runtime files and replaces `dist/`. Never hand-edit generated `runtime-config.mjs` or `critical-copy.mjs`.
4. Upload only `dist/` contents as one release. Point the host document root at that release and serve `index.html` at `/`. A dedicated origin/root is recommended. No SPA rewrite, database, backend, secret environment variable or ChatGPT sign-in is required.
5. Use HTTPS, preserve case-sensitive filenames, and serve `.mjs` as JavaScript, `.json` as JSON, `.svg` as SVG and `.m4a` as `audio/mp4`. Support audio `Range` requests with proper `206` responses. Enable text compression. Do not rewrite missing assets to `index.html`.
6. Apply `public/_headers` if the host supports that format; otherwise configure equivalent headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cache-Control: no-cache` for app/data and `public, max-age=3600, must-revalidate` for assets. The current frame-ancestors policy permits self and ChatGPT; an independent host may restrict it to self if no embedding is needed.
7. Preserve both HTML documents' individual CSP meta policies. The main page intentionally cannot contact vendors; `tag-frame.html` has the optional provider permissions. A host-wide `default-src 'self'` policy would also restrict that frame and can break tracking. Do not add a second tag-manager/plugin installation or automatic host analytics.
8. Smoke-test EN/BM, all media, quiz completion, privacy, sharing, tickets and current event phase on the destination host. Check headers and range responses there. Retain review labels and `noindex,nofollow` until public release is approved; these are not access controls. Use host authentication for restricted reviews when required.

No deployment to another host or public release was performed as part of this handover. Moving domains starts a new browser-storage context: existing progress, preferences and consent do not migrate across origins.

## 3. Operational configuration

Edit **only `src/data/campaign.json`**, then rebuild. The example is a reference, not an automatically loaded override. Settings are compiled/static: changing a hosting environment variable alone has no effect.

| Setting | Maintenance action |
| --- | --- |
| `event.dateTime`, `event.endsAt` | Use explicit `+08:00` timestamps and `Asia/Kuala_Lumpur`. Current start: 30 January 2027, 8:30 PM. End: 31 January 2027, 12:00 AM MYT. |
| `event.name`, `venue`, `city` | Update confirmed facts. Approved translated event labels and card artwork may also require an approved content update; changing operational facts does not rewrite artwork/copy. |
| `ticketing.approvedUrl`, `allowedHosts` | Set exact HTTPS event URL and its hostname. Current link: `https://buy.myticketempire.com/esdetails.aspx?sid=uRR53v6a9GBBfEqFyWHhIQ==` (updated 10 December 2026). Never put a signed/private token into a public URL. |
| `ticketing.status` | `link_available`, `on_sale`, `pending`, `paused`, `sold_out` or `ended`. `ended` triggers post mode in automatic operation. |
| `showPrices`, `advertisedPrices` | Keep false until prices are approved. Entries: `{"id":"general","amount":100,"label":{"en":"APPROVED EN LABEL","bm":"APPROVED BM LABEL"}}`. Amount is in MYR, not cents; replace sample labels with approved text. |
| `postConcert.mode` / `action` | `auto` (default), `pre` or `post`; action `share` (default) or `retake`. Manual `pre` overrides the clock, so restore `auto` after testing. |
| `features` / `audio.enabled` | Boolean controls for sharing, native sharing, ticketing, secondary extension and audio. Preserve approved defaults unless instructed. |
| `performance`, `measurement.transport` | Bounded loading timeouts/queue; retain tested defaults unless a measured problem warrants changes. |

Automatic post-concert mode uses the visitor's device clock, checks approximately every minute and when the page returns to the foreground. It retains the quiz, results and music; ticket CTA becomes the approved sharing/retake action and ended message. An incorrect device clock can change timing. This is a marketing transition, not an authoritative ticket-sales cutoff. Manual `post` plus rebuild/deploy provides operational override.

Legacy metadata such as `publicationApproved`, `pilot`, `qa`, `factsReconfirmed` and `filesApproved` records outstanding sign-off; it is not a host access switch or proof of approval. Do not change those flags to imply checks that have not happened.

## 4. Analytics and privacy

Both integrations are delivered **disabled with blank IDs**. The quiz, songs, sharing and tickets work without them.

For GA4, obtain access to the organiser's property and matching web data stream. Set `measurement.ga4.measurementId` (`G-…`) and `enabled:true`. Use a test property and `debug:true` first. In the account, disable Enhanced Measurement/duplicate tags for this manual integration; retain disabled Google Signals/ad personalisation. The adapter sets manual page views. Grant Analytics consent, complete a test quiz, then inspect DebugView/Realtime; confirm rejection and withdrawal stop future events. Turn debug off before approved activation.

For optional Meta, obtain the authorised Pixel ID, set `measurement.meta.pixelId` and `enabled:true`, and use Events Manager test events. Keep automatic event collection and automatic advanced matching disabled. Advertising consent is independent of Analytics. No conversion API token, account password or API secret belongs in this static project. Live vendor delivery and account reports remain unverified until IDs/access are supplied.

Access dashboards using the organiser's Google Analytics and Meta accounts; the application has no admin analytics dashboard. Register event-scoped custom dimensions for `question_id`, `answer_id`, `archetype_id`, `secondary_id`, `quiz_version`, `is_referral`, `referral_archetype` and origin fields as needed; use Google's built-in language/campaign fields where appropriate. `duration_ms` is a millisecond metric. Do not make random `event_id`, `attempt_id` or `quiz_session_id` high-cardinality report dimensions; use event-level exports for distinct-attempt cohort analysis.

| Event group | Meaning and use |
| --- | --- |
| `page_view`, `referral_visit` | First consented session observation / valid shared-link arrival. Not every reload or a verified new person. |
| `quiz_start`, `quiz_resume`, `question_view`, `answer_select` | Attempt lifecycle and progression; stable `q1`–`q7`, `q1_a`–`q7_d`. Revisions carry `answer_revised=1`. |
| `quiz_complete`, `result_view` | First completed/result observation per attempt; GA4 includes primary and eligible secondary code. |
| `song_play`, `song_replay`, `song_end`, `song_playback_blocked`, `song_playback_failure`, `song_unavailable` | Playback, explicit replay, ending or specific failure states. |
| `share_attempt`, `share_handoff`, `share_cancel`, `share_failure`, `share_fallback`, `share_link_copied`, `share_save_click` | Distinguish user request, OS handoff, failure and fallback. Handoff/save click does not prove posting or file saving. |
| `ticket_click` | Outbound ticket interest, **not a confirmed purchase**. No purchase event or ticket-system integration exists. |

Completion rate: distinct completed attempts whose start was observed, divided by starts from the same start cohort. Use `start_observed=1`; duration is available for observed starts and includes time away from the tab. Derive question drop-off from uncompleted starts after an agreed window, e.g. 24 hours. Group completions by `archetype_id` for distribution; do not use repeated result views. Compare referral starts, completions and clicks by `is_referral` and origin campaign fields.

GA4 native users/sessions differ from application sessions. A random browser identity expires after 90 days; app session after 30 minutes of inactivity. Storage resets, multiple devices and cross-tab races limit deduplication. Reports cover consented, successfully delivered events only; late consent does not backfill earlier answers. Meta gets coarse events and marketing/language fields, not answer/result details or attempt IDs.

Privacy wording is in `src/data/privacy-copy.json`. No optional provider runs without configuration and applicable consent. Choices expire after 180 days; increment `consentVersion` for an approved change requiring fresh consent. Withdrawal stops future optional tracking and removes the provider frame/local tracking state; it cannot delete data already received by vendors. Host/CDN access logs have their own policies. Keep disclosures and any additional wording under owner approval.

References: [GA4 configuration](https://developers.google.com/analytics/devguides/collection/ga4/reference/config), [DebugView](https://support.google.com/analytics/answer/7201382), [Meta consent API](https://developers.facebook.com/documentation/meta-pixel/implementation/gdpr).

## 5. Campaign and referral links

Add neutral campaign/partner codes to `measurement.attribution.allowed` before distributing them. Never use participant names, email addresses or free text. Unknown values are discarded. Generate a validated link:

```sh
npm run campaign-link -- utm_source=instagram utm_medium=social utm_campaign=smr_kl_2027
```

For influencers/partners add `partner_01` to `allowed.utm_content`, rebuild/deploy, then append `utm_content=partner_01` to the command. Use separate codes for placements/creatives. Keep a campaign register outside participant data.

Shared quiz links carry `ref=quiz_share`, the archetype, language and allowlisted campaign lineage, without identifying the sharer. They open a fresh landing page, not the sender's filled answers. A stored language preference takes precedence over link language. `referral_visit` means someone opened a marked link, not proof of a unique new human or published post. Image-only sharing cannot be attributed without the accompanying link. Share attempts and observed referrals remain separate metrics. Referral generation works while analytics is off or declined.

## 6. Bilingual content and media

Approved English/BM files: `src/data/locales/en.json` and `bm.json`; IDs must stay unchanged. The site uses BM internally and `ms` for Malay language markup. Keep mixed-language expressions and the apparent typos listed in `docs/stages/COPY-ISSUES.md` until explicitly approved for correction. `reference/stage1/approved-*.json` are document-derived approval baselines; never rewrite them merely to make a test pass. Approved supplements and privacy have separate fixtures.

After an authorised content change, update both locales and record approval, then update the matching approval fixture deliberately. Build and run tests. Check all seven question layouts in both languages; sizing reserves the longest text. Scoring remains in `src/data/quiz.json` and `src/scoring.mjs`; wording changes do not authorise weight/archetype/song changes. Never regenerate exhaustive fixtures to conceal a scoring regression.

Existing 16 share PNGs are self-contained. If approved result/card wording changes, regenerate with `python3 scripts/localized-cards.py`. Optional tooling: install `requirements-cards.txt` in a virtual environment and DejaVu Serif/Sans fonts. On Linux the default font directory is `/usr/share/fonts/truetype/dejavu`; otherwise set `MALIQ_FONT_DIR` to a directory with `DejaVuSerif.ttf` and `DejaVuSans.ttf`. Review every regenerated card for fit and wording; commit only approved outputs. These fonts and Python tools are not needed for ordinary builds or hosting.

Audio is self-hosted AAC, mapped by `src/data/audio-manifest.json`. Keep supplied clips and song associations; no streaming subscription is required. Share cards are still images with no embedded music. Check `NOTICE.md` and retain organiser permissions. Outstanding approval metadata is preserved rather than assumed cleared.

## 7. QA, backup and troubleshooting

Run `npm run build` then `npm test` on delivered defaults. Regression tests intentionally lock approved copy, scoring and review configuration (including disabled providers). For a new authorised operational configuration, run the untouched baseline suite in a separate checkout, then `npm run check:config` and `npm run build` on the configured checkout; review the expected configuration-only assertion differences and perform destination-host checks. Do not remove content/scoring tests to enable analytics.

The included optional `scripts/stage5-fixtures.mjs` produces local-only failure/consent/layout scenarios under `dist/qa/`; it requires symlink support (Linux/macOS, or appropriate Windows permissions). Run it after a build, use a local server and never deploy that directory. Rebuild afterwards; the package exporter rebuilds first, removing local QA files. Test fixtures simulate services and do not prove real vendor delivery.

Before each change, commit/tag the approved source and retain its website ZIP, config and checksum. Deploy atomically into a new release directory. Roll back by restoring the complete prior website ZIP/document root, then clear the host cache; do not mix old modules with new data. The original review rollback is build 11/source `d195f4240df69a8dc320b14744cc1dab21b60d62`; the handover includes a checkpoint record but needs no access to that host to operate independently.

| Symptom | First checks |
| --- | --- |
| Blank/reload screen | HTTP(S), module MIME, file case, JSON response rather than an HTML rewrite, browser console, stale mixed release. |
| Missing image/card | Confirm asset path and cache; check `outcome-visuals.json`. Download link does not guarantee save-to-photos on every browser. |
| Silent song | Use Play after a user gesture, check mute, `.m4a` response/MIME/ranges and network timeout. Result should remain usable. |
| Native sharing unavailable | HTTPS and supported device required; use approved copy-link/save-card fallback. Instagram direct posting is not guaranteed. |
| No analytics | IDs and enabled flags, applicable consent, blocker/network/CSP, account stream and debug settings. Do not relax consent to increase counts. |
| Campaign absent | Exact allowlist and rebuilt config; excluded personal/free-text query values are intentional. |
| Wrong concert phase | `+08:00`, device clock, `auto/pre/post`, ticket status and stale runtime build. |
| Test failure after changing config | Compare against the baseline; separate authorised setting differences from unintended copy/scoring regressions. |

Before launch: physical iOS/Android/in-app sharing and audio, screen readers, live provider events, destination-host security/cache/ranges and real mobile networks remain to be checked. Confirm final ticket URL/pricing, media sign-off and run the 30–50-person pilot. The detailed Stage 5 matrix records what was actually tested. Public launch requires the owner's approval.
