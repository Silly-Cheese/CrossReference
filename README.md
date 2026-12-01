# CrossReference — Phase 2
Independent daily Scripture puzzle. ESV is the initial default; ESV and KJV have five rotating starter editions. NKJV, NIV, NASB, NLT, CSB and WEB become playable as an administrator schedules editions. Each date + translation is a separate puzzle; no automatic paraphrasing or cross-translation substitution. Full ESV starter passage text is linked rather than bundled. Verify ESV clues and all publisher permissions before production. See https://www.crossway.org/permissions/.
 
## Phase 2 features
Translation selector and separate per-edition progress, statistics and share labels; migration of Phase 1 KJV daily records; admin calendar, local draft, four-verse editor, optional authorized verse text, automatic clue suggestions, duplicate/overlap checks, interactive preview, draft/schedule/delete unreleased editions. Released editions are immutable. Future and draft documents are private by Firestore rules. No Functions, Storage or paid plan needed. Public released answers remain client-readable; no verified competition.
 
## Deployment — intentionally deferred until final phase
Do not deploy Firebase until requested. Enable GitHub Pages main /docs when ready. In Firebase crossreference-game create Firestore, enable Email/Password (administrators) and Anonymous (optional backup), add silly-cheese.github.io to authorized domains. In Authentication > Users create your admin with a private email/password, copy their UID, then in Firestore console create collection admins, document ID exactly that UID, field enabled (boolean) true. Only console/privileged backend can grant roles. No passwords or role grants are stored in source. Deploy final rules once with firebase deploy --only firestore:rules --project crossreference-game. The editor is /admin.html, and local editing/preview work before Firebase is available. Admin login uses separate Firebase app/session. No client self-registration as admin.
 
## Puzzle workflow
Select date and translation; enter four verse references and four unique clue words for each, optionally paste exact text if licensed. Validate, preview, check permission confirmation, then save draft or schedule. Use Duplicate edition to copy references and clear translation-specific clues/text. Drafts can be modified/deleted; once release time passes the edition is locked. A release date in the past becomes public immediately when scheduled. Use local draft for incomplete work; shared drafts require a valid 16-word board. The public player checks the chosen date and translation and falls back to the explicitly labeled starter collection for ESV/KJV only. Other editions show unavailable until scheduled. Practice uses the selected date's edition and can move backward after completion. All releases are Central Time; no background scheduler required.
 
## Tests
node --test tests/*.test.mjs
Serve docs/ with python -m http.server 8080 --directory docs. Browser and Firebase emulator/live tests still required. 
