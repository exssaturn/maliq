# Stage 6 — independent handover

4 December 2026, Asia/Kuala_Lumpur. Authorised by the user. Baseline: review build 11, source `d195f4240df69a8dc320b14744cc1dab21b60d62`.

## Changes

- Repository-ready source export and separate website ZIP; deterministic archive timestamps and SHA-256 checksums. Explicit export allowlist excludes host identity, Git history, original private documents and old backup archives.
- README, operator instructions, configuration template and rights/dependency notice. Includes analytics/referral interpretation, post-concert override, content maintenance and rollback.
- Clean builds create their own evidence directory. Open Graph image URL follows the configured sharing URL; delivered output is unchanged.
- Validated UTM-link command with two regression tests. Optional card tooling accepts a configurable font directory; no artwork was regenerated.
- Analytics remain disabled, cutoff remains midnight MYT on 31 January 2027, and the ticket URL remains yoloasia.com. No participant-facing copy, scoring or visual change.

## Verification

- 53 automated tests pass, none failed or skipped, including all 16,384 answer combinations against the established outcome fixtures in both languages and unchanged V4 reference checks.
- All 113 built static files match build 11 byte-for-byte. Evidence: `evidence/stage6-static-parity.json` in the maintained repository.
- Fresh source ZIP extraction, offline npm installation, build and all 53 tests pass without the original repository or hosting identity. Rebuilt output matches all 113 website ZIP files.
- Changing the sharing base to an independent example HTTPS host updates runtime links and built Open Graph metadata; the delivered review defaults were restored. No external host was deployed.
- Both archives were inspected for path safety and separation of source versus deployment files; private original documents, credentials, host identity and generated QA scenarios are excluded. Checksums accompany the archives.
- Optional Python card regeneration was not rerun; existing approved card bytes are unchanged. Node 24.22.3/Linux was used for clean-build verification; Windows/macOS installation remains untested.

Stage 5's physical-device, assistive-technology, destination-host and live-provider checks remain open. No new browser/device results are claimed by Stage 6. GA4/Meta IDs remain deferred by the user. Final ticket/price confirmation, rights records, pilot and public-launch approval remain owner actions.

## Checkpoint

`reference/stage6/checkpoint.json` records the recoverable pre-Stage-6 build. The pushed handover source/saved version is the Stage 6 checkpoint. Source and website ZIPs are in `deliverables/`; their exact SHA-256 values are in `SHA256SUMS.txt`. The existing review deployment is retained; this stage does not launch another website or change its audience.
