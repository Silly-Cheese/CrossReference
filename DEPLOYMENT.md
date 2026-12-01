# CrossReference deployment — final phase

## Requirements
- Node.js 22, Git, Java 21 if using Firestore emulator, Firebase CLI.
- Firebase project crossreference-game, Blaze billing plan for 2nd-generation Cloud Functions. Set budget alerts and review usage; maxInstances is not a hard billing cap.
- Enable Firestore production mode, Email/Password and Anonymous providers. Authorize silly-cheese.github.io.
- Create administrator in Firebase Authentication and copy UID. In Firestore create admins/{UID} with enabled boolean true. Never put a password in GitHub.
- No Storage needed. Cloud Functions deployment may enable Google Cloud APIs and require appropriate permissions; the CLI may request billing/API setup. Do not weaken IAM or rules to work around errors.

## PowerShell (run only when ready)
If cloned already, cd into your existing repository and git pull --ff-only. Otherwise:
```powershell
cd $HOME\Desktop
git clone https://github.com/Silly-Cheese/CrossReference.git
cd CrossReference
git pull --ff-only origin main
node --version
npm install -g firebase-tools
firebase login
firebase use crossreference-game
npm --prefix functions install
node --test tests/*.test.mjs
firebase deploy --only firestore:rules,firestore:indexes,functions --project crossreference-game
```
Wait for indexes to finish building in Firestore Console before testing rankings. GitHub Pages: Settings > Pages > Deploy from a branch > main /docs. URL https://silly-cheese.github.io/CrossReference/. Admin /admin.html.

## Before public launch
1. Check real browser mobile/desktop; starter ESV/KJV, Explore modes, account login and sign-out.
2. Confirm SDK version loads; test account registration, recovery, verification, guest auth and sync.
3. In Studio schedule an ESV official daily puzzle for today's Central date with authorized clues; repeat for other translations.
4. In two independent browser sessions verify official play, anonymous/private vs verified opt-in. Confirm direct Firestore reads of puzzles and rankedAttempts fail for non-admin. Test future puzzle privacy, one attempt on reload, repeated guesses, cross-account access, current and historical rank opt-out, official history/export, account deletion, admin counts, past archive.
5. Confirm server logs and billing. Verify exact Scripture wording and translation permissions before publishing. Starter clues are not a licensed verse database.
6. Test deployment on an emulator or staging project first; current source-level tests do not replace live/emulator security tests.
 
Official competition requires Functions; if you prefer Spark only, do not deploy Functions or advertise official rankings. Local starter and built-in library modes still work. In the final rules, daily answer documents are admin-only; archive and official play depend on Functions. Public leaderboard uses deterministic Reader aliases, never email or display names. Account deletion removes ranked attempts via a callable; a minimal UID deletion marker remains to prevent races. Anonymous guest attempts are stored server-side; clear browser data loses access. Guest attempts are not ranked. Avoid reusing public starter or library boards as official challenges; Studio checks identical clue groupings against the built-in collection, but editorial review is still required for overlaps with published custom library puzzles. Admin analytics count official attempts only.
