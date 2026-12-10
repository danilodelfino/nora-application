# NORA / Prototype architecture
Status: feature/nora-journey-prototype (2026-12-10)

## Responsibility boundaries
- **GitHub** `danilodelfino/nora-application` is the code and deployment source of truth.
- **Airtable** `NORA - APP` (base `app4RbPWug3PUcwoo`) is the editorial database for onboarding questions, research, art references, translations, and decisions.
- **Lovable** is a consumer of GitHub changes; no edits are made directly in Lovable.
- **Participants' answers** live only in React component memory in this prototype, are lost on refresh, and **are never transmitted to Airtable**. The previously configured optional Google authentication is preserved in the repository's integrations, but the journey does not require login.

## Prototype screens
1. Arrival: animated original SVG/CSS landscape and start.
2. Atlas: chapter menu with meaningful wind, beacon, compass symbols.
3. Questions: eight selected draft questions with single/multi-select controls, back, skip, and optional guidance.
4. Reflection: thematic phrases only when supported by explicit answers; no diagnosis, confidence percentages, or visual-illusion scoring.
5. Settings: EN/PT/ES/DE language switcher, sound, reduced motion, explanation.

## Airtable synchronization
The browser must never call Airtable with a personal access token. `scripts/sync-nora-airtable.mjs` securely fetches the `LOCALIZATION — COPY` table and writes `src/nora/airtable-copy.json`, reviewed/committed through GitHub. Set `AIRTABLE_PAT` only in a local trusted environment or GitHub Actions secret and run `npm run sync:airtable`. Existing source strings are the safe fallback if a translation key is missing.

The prototype currently contains authored four-language fallback strings. The secure synchronization script is ready, but **a live Airtable data sync has not been run** because no Airtable PAT is supplied in the repository environment. Do not place PATs in JavaScript shipped to the browser. The rest of the questionnaire and option localization will be normalized to string keys as editorial production continues.

## Next milestones
- Review editorial translations with native speakers.
- Sync complete normalized question/answer schemas from Airtable, with publish/version controls.
- Accessibility audit: contrast, keyboard focus, screen-reader narrative, reduced motion, optional sound captions.
- Replace temporary SVG artwork with original commissioned/licensed scene assets where approved.
- Add integration tests for question navigation, localized copy, multi-select, skips, and limited interpretation rules.
- Add consented save/export if requested, with retention/deletion controls and GDPR review.
- Preserve the full free journey; never gate reflections behind registration/payment.
