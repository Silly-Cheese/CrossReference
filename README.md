# CrossReference
**16 words. 4 verses. One Word.**

An independent daily Bible verse puzzle. Group sixteen words into four sets of four, each taken from one KJV verse.

## Generation 1
The static application is in `docs/`, ready for GitHub Pages. It includes a rotating starter puzzle collection, practice, local statistics, optional anonymous Firebase progress backup, and spoiler-free result sharing. The starter collection is public client-side content: scores are not verified, and it is not suitable for competitive leaderboards. No affiliation with The Prayer Project.

## Setup
1. In GitHub Settings > Pages, select Deploy from a branch, main, /docs.
2. In Firebase project crossreference-game, create a Cloud Firestore database in production mode.
3. Enable Authentication > Sign-in method > Anonymous. Add silly-cheese.github.io to Authentication > Settings > Authorized domains if necessary.
4. From the repository root, run `npx firebase-tools login` and `npx firebase-tools deploy --only firestore:rules --project crossreference-game`.
5. Open https://silly-cheese.github.io/CrossReference/ . The game works locally even without Firebase; use Enable cloud backup to opt in. Backup uses anonymous authentication; clearing browser data can lose access to that anonymous account.

Daily rotation uses America/Chicago calendar dates; the starter collection repeats until a larger curated schedule is added. KJV text is used for the initial U.S. release. No Storage or Functions required for this generation. A later server-side validator and private answer bank are required for trusted competitive play.

## Local testing
Run `node --test tests/game.test.mjs` and serve `docs/` with a local HTTP server, e.g. `python -m http.server 8080 --directory docs`.

## Privacy
Guest progress is stored on the device. Optional cloud backup stores anonymous authentication ID and game progress in Firebase; no email or name required. The site provides a cloud deletion control. GitHub and Firebase may process technical request information as hosting/service providers.
