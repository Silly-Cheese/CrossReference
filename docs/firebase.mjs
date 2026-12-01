const config={apiKey:"AIzaSyAplRRfhFwTvZgQB-qvUk36-s9XTAKiKuQ",authDomain:"crossreference-game.firebaseapp.com",projectId:"crossreference-game",storageBucket:"crossreference-game.firebasestorage.app",messagingSenderId:"4078532952",appId:"1:4078532952:web:babb2f8aec58f8c21b8d2d"};
let publicPromise,adminPromise,playerPromise;
async function sdk(){const [app,auth,db]=await Promise.all([import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"),import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")]);return {app,auth,db};}
async function setup(name){const s=await sdk();const a=s.app.getApps().find(a=>a.name===name)||(name==="[DEFAULT]"?s.app.initializeApp(config):s.app.initializeApp(config,name));return {...s,au:s.auth.getAuth(a),store:s.db.getFirestore(a)};}
function publicApi(){return publicPromise||=(setup("[DEFAULT]").catch(e=>{publicPromise=undefined;throw e;}));}
function adminApi(){return adminPromise||=(setup("crossreference-admin").catch(e=>{adminPromise=undefined;throw e;}));}
export async function getPuzzle(id){const [date,translation]=id.split("_");try{return await call(await publicApi(),"archivePuzzle",{date,translation});}catch(e){if(e.code==="functions/not-found"||e.code==="functions/permission-denied")return null;throw e;}}
export async function connect(){const {auth,db,au,store}=await publicApi();await au.authStateReady();const u=au.currentUser||(await auth.signInAnonymously(au)).user;const ref=db.doc(store,"players",u.uid);return {async save(data){await db.setDoc(ref,{payload:JSON.stringify(data),updatedAt:db.serverTimestamp()});},async load(){const s=await db.getDoc(ref);return s.exists()?JSON.parse(s.data().payload):null;},async remove(){await db.deleteDoc(ref);await auth.deleteUser(u);}};}
export async function adminSignIn(email,password){const {auth,au}=await adminApi();await auth.setPersistence(au,auth.browserLocalPersistence);return (await auth.signInWithEmailAndPassword(au,email,password)).user.uid;}
export async function observeAdmin(callback){
  const {auth,au,db,store}=await adminApi();
  await au.authStateReady();
  // Also migrate a session opened before this update, if it still exists.
  await auth.setPersistence(au,auth.browserLocalPersistence);
  let generation=0,roleError="";
  return auth.onAuthStateChanged(au,async user=>{
    const ticket=++generation;
    if(!user){callback({uid:null,error:roleError});roleError="";return;}
    callback({uid:null,checking:true});
    try{
      const role=await db.getDocFromServer(db.doc(store,"admins",user.uid));
      if(ticket!==generation||au.currentUser?.uid!==user.uid)return;
      if(!role.exists()||role.data().enabled!==true){
        roleError="This account is not an authorized administrator.";
        await auth.signOut(au);return;
      }
      callback({uid:user.uid,email:user.email||""});
    }catch(e){
      if(ticket===generation&&au.currentUser?.uid===user.uid)callback({uid:null,error:"Could not verify administrator access. Sign in again or refresh when connected."});
    }
  });
}
export async function adminSignOut(){const {auth,au}=await adminApi();await auth.signOut(au);}
export async function adminList(){const {db,store}=await adminApi();const s=await db.getDocsFromServer(db.collection(store,"puzzles"));return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.date.localeCompare(a.date)||a.translation.localeCompare(b.translation));}
export async function adminSave(id,data,publishAt){const {db,store}=await adminApi();await db.setDoc(db.doc(store,"puzzles",id),{...data,publishAt:db.Timestamp.fromDate(publishAt),updatedAt:db.serverTimestamp()});}
export async function adminDelete(id){const {db,store}=await adminApi();await db.deleteDoc(db.doc(store,"puzzles",id));}

function playerApi(){return playerPromise||=(setup("crossreference-account").catch(e=>{playerPromise=undefined;throw e;}));}
export async function observePlayer(cb){const {auth,au}=await playerApi();return auth.onAuthStateChanged(au,cb);}
export async function playerLogin(email,password,create=false){const {auth,au}=await playerApi();await auth.setPersistence(au,auth.browserLocalPersistence);return (await (create?auth.createUserWithEmailAndPassword(au,email,password):auth.signInWithEmailAndPassword(au,email,password))).user;}
export async function playerLogout(){const {auth,au}=await playerApi();await auth.signOut(au);}
export async function resetPassword(email){const {auth,au}=await playerApi();await auth.sendPasswordResetEmail(au,email);}
export async function verifyPlayer(){const {auth,au}=await playerApi();if(!au.currentUser)throw Error("Sign in first.");await auth.sendEmailVerification(au.currentUser);}
async function playerRefs(uid){const {auth,au,db,store}=await playerApi();if(!au.currentUser||au.currentUser.uid!==uid||au.currentUser.isAnonymous)throw Error("Session changed.");return {auth,au,db,store,progress:db.doc(store,"players",uid),profile:db.doc(store,"profiles",uid)};}
export async function loadPlayer(uid){const {db,progress,profile}=await playerRefs(uid);const [p,r]=await Promise.all([db.getDoc(profile),db.getDoc(progress)]);return {profile:p.exists()?p.data():null,progress:r.exists()?JSON.parse(r.data().payload):null};}
export async function saveProfile(uid,data){const {db,profile}=await playerRefs(uid);await db.setDoc(profile,{...data,updatedAt:db.serverTimestamp()});}
export async function syncPlayer(uid,local,merge){const {db,store,progress}=await playerRefs(uid);return db.runTransaction(store,async tx=>{const s=await tx.get(progress),remote=s.exists()?JSON.parse(s.data().payload):null,combined=merge(remote,local),payload=JSON.stringify(combined);if(new TextEncoder().encode(payload).length>190000)throw Error("Cloud backup is full; local progress retained.");if(!s.exists()||s.data().payload!==payload)tx.set(progress,{payload,updatedAt:db.serverTimestamp()});return combined;});}
export async function changePassword(uid,current,next){const {auth,au}=await playerRefs(uid),u=au.currentUser;await auth.reauthenticateWithCredential(u,auth.EmailAuthProvider.credential(u.email,current));await auth.updatePassword(u,next);}
export async function deletePlayer(uid,password){const {auth,au,db,store,profile,progress}=await playerRefs(uid),u=au.currentUser;await auth.reauthenticateWithCredential(u,auth.EmailAuthProvider.credential(u.email,password));await u.getIdToken(true);await call(await playerApi(),"eraseRanked",{});const batch=db.writeBatch(store);batch.delete(profile);batch.delete(progress);await batch.commit();await auth.deleteUser(u);}

export async function loadLegacyBackup(){const {au,db,store}=await publicApi();await au.authStateReady();const u=au.currentUser;if(!u||!u.isAnonymous)return null;const s=await db.getDoc(db.doc(store,"players",u.uid));return s.exists()?JSON.parse(s.data().payload):null;}

export async function listLibrary(){const {db,store}=await publicApi();const s=await db.getDocsFromServer(db.query(db.collection(store,"libraryPuzzles"),db.where("status","in",["published","removed"])));return s.docs.map(d=>({...d.data(),id:d.id}));}
export async function adminLibraryList(){const {db,store}=await adminApi();const s=await db.getDocsFromServer(db.collection(store,"libraryPuzzles"));return s.docs.map(d=>({...d.data(),id:d.id}));}
export async function adminLibrarySave(id,data){const {db,store}=await adminApi();await db.setDoc(db.doc(store,"libraryPuzzles",id),{...data,updatedAt:db.serverTimestamp()});}
export async function adminLibraryDelete(id){const {db,store}=await adminApi();await db.deleteDoc(db.doc(store,"libraryPuzzles",id));}

async function call(api,name,data){const f=await import("https://www.gstatic.com/firebasejs/13.4.0/firebase-functions.js");const result=await f.httpsCallable(f.getFunctions(api.au.app,"us-central1"),name)(data);return result.data;}
async function rankedApi(signed,refresh=false){if(signed){const api=await playerApi();await api.au.authStateReady();if(!api.au.currentUser)throw Error("Sign in first.");if(refresh){await api.au.currentUser.reload();await api.au.currentUser.getIdToken(true);}return api;}const api=await publicApi();await api.au.authStateReady();if(!api.au.currentUser)await api.auth.signInAnonymously(api.au);return api;}
export async function dailyAvailable(translation){return call(await publicApi(),"dailyAvailability",{translation});}
export async function rankedStart(translation,optIn,signed){return call(await rankedApi(signed,true),"startDaily",{translation,optIn});}
export async function rankedSubmit(translation,puzzleId,words,signed){return call(await rankedApi(signed),"submitDaily",{translation,puzzleId,words});}
export async function rankedLeaderboard(date,translation){return call(await publicApi(),"dailyLeaderboard",{date,translation});}
export async function rankedHide(date,translation,signed){return call(await rankedApi(signed),"hideDailyRank",{date,translation});}
export async function adminAnalytics(date,translation){return call(await adminApi(),"rankedAnalytics",{date,translation});}

export async function officialHistory(){const api=await playerApi();await api.au.authStateReady();if(!api.au.currentUser)throw Error("Sign in first.");const entries=[];let cursor=null;do{const page=await call(api,"officialHistory",{cursor});entries.push(...page.entries);cursor=page.nextCursor;}while(cursor);return entries;}

export async function adminLibraryRemove(id,slug,translation){const {db,store}=await adminApi();await db.setDoc(db.doc(store,"libraryPuzzles",id),{slug,translation,status:"removed",updatedAt:db.serverTimestamp()});}

export async function adminCreateDrafts(plans){if(!Array.isArray(plans)||!plans.length||plans.length>60)throw Error("Choose 1–60 drafts.");const {db,store,au}=await adminApi();if(!au.currentUser)throw Error("Sign in as an administrator.");const refs=plans.map(p=>{if(!["puzzles","libraryPuzzles"].includes(p.collection)||!p.id||p.data.status!=="draft")throw Error("Invalid draft.");return db.doc(store,p.collection,p.id);});if(new Set(refs.map(r=>r.path)).size!==refs.length)throw Error("Two selected drafts have the same destination ID. Change dates or slugs.");await db.runTransaction(store,async tx=>{const snaps=await Promise.all(refs.map(r=>tx.get(r)));const conflicts=snaps.filter(s=>s.exists()).map(s=>s.id);if(conflicts.length)throw Error("Already exists: "+conflicts.join(", ")+". Change the dates or slugs.");for(let i=0;i<plans.length;i++){const p=plans[i];tx.set(refs[i],{...p.data,...(p.collection==="puzzles"?{publishAt:db.Timestamp.fromDate(p.publishAt)}:{}),updatedAt:db.serverTimestamp()});}});}

export async function adminWritePuzzleBatch(plans){
 if(!Array.isArray(plans)||!plans.length||plans.length>60)throw Error("Choose 1–60 editions.");
 const {db,store,au}=await adminApi(),uid=au.currentUser?.uid;
 if(!uid)throw Error("Sign in as an administrator.");
 const refs=plans.map(p=>{if(!["puzzles","libraryPuzzles"].includes(p.collection)||!p.id||!["draft",p.collection==="puzzles"?"scheduled":"published"].includes(p.data.status))throw Error("Invalid puzzle plan.");return db.doc(store,p.collection,p.id);});
 if(new Set(refs.map(r=>r.path)).size!==refs.length)throw Error("Duplicate destination IDs.");
 await db.runTransaction(store,async tx=>{
   if(au.currentUser?.uid!==uid)throw Error("Administrator session changed.");
   const snaps=await Promise.all(refs.map(r=>tx.get(r)));
   for(let i=0;i<plans.length;i++){const p=plans[i],s=snaps[i];if(!p.expected){if(s.exists())throw Error("Already exists: "+p.id+". Change date or slug.");}else{const d=s.data();if(!s.exists()||d.status!=="draft"||!p.expected.updatedAt||!d.updatedAt?.isEqual(p.expected.updatedAt))throw Error("Draft changed or is no longer private: "+p.id+". Reload drafts before trying again.");}}
   for(let i=0;i<plans.length;i++){const p=plans[i];tx.set(refs[i],{...p.data,...(p.collection==="puzzles"?{publishAt:db.Timestamp.fromDate(p.publishAt)}:{}),updatedAt:db.serverTimestamp()});}
 });
}
