import {groupContentKey} from "./difficulty.mjs";
import {TRANSLATIONS,validateGroups,boardSignature} from "./catalog.mjs";
import {dateKey} from "./engine.mjs";
export const MODES={classic:{title:"Classic",description:"Four mistakes. No timer."},study:{title:"Study",description:"Unlimited mistakes and a helpful verse-reference hint."},speed:{title:"Speed Challenge",description:"Solve all four verses within two minutes."}};
export const DIFFICULTIES=["beginner","intermediate","advanced"];
export const BUILTINS=[
  {
    "id": "builtin-faith_KJV",
    "slug": "builtin-faith",
    "title": "Faith & Trust",
    "theme": "Faith",
    "difficulty": "beginner",
    "translation": "KJV",
    "groups": [
      {
        "reference": "Proverbs 3:5",
        "words": [
          "TRUST",
          "HEART",
          "LEAN",
          "UNDERSTANDING"
        ],
        "verse": ""
      },
      {
        "reference": "Hebrews 11:1",
        "words": [
          "FAITH",
          "SUBSTANCE",
          "HOPED",
          "EVIDENCE"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 56:3",
        "words": [
          "TIME",
          "AFRAID",
          "WILL",
          "THEE"
        ],
        "verse": ""
      },
      {
        "reference": "2 Corinthians 5:7",
        "words": [
          "WALK",
          "BY",
          "NOT",
          "SIGHT"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-faith_ESV",
    "slug": "builtin-faith",
    "title": "Faith & Trust",
    "theme": "Faith",
    "difficulty": "beginner",
    "translation": "ESV",
    "groups": [
      {
        "reference": "Proverbs 3:5",
        "words": [
          "TRUST",
          "HEART",
          "LEAN",
          "UNDERSTANDING"
        ],
        "verse": ""
      },
      {
        "reference": "Hebrews 11:1",
        "words": [
          "FAITH",
          "ASSURANCE",
          "HOPED",
          "CONVICTION"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 56:3",
        "words": [
          "WHEN",
          "AFRAID",
          "PUT",
          "YOU"
        ],
        "verse": ""
      },
      {
        "reference": "2 Corinthians 5:7",
        "words": [
          "WALK",
          "BY",
          "NOT",
          "SIGHT"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-prayer_KJV",
    "slug": "builtin-prayer",
    "title": "A Life of Prayer",
    "theme": "Prayer",
    "difficulty": "intermediate",
    "translation": "KJV",
    "groups": [
      {
        "reference": "Matthew 6:9",
        "words": [
          "FATHER",
          "HEAVEN",
          "HALLOWED",
          "NAME"
        ],
        "verse": ""
      },
      {
        "reference": "Matthew 7:7",
        "words": [
          "ASK",
          "SEEK",
          "KNOCK",
          "OPENED"
        ],
        "verse": ""
      },
      {
        "reference": "1 Thessalonians 5:18",
        "words": [
          "EVERY",
          "GIVE",
          "THANKS",
          "WILL"
        ],
        "verse": ""
      },
      {
        "reference": "James 5:16",
        "words": [
          "CONFESS",
          "FAULTS",
          "PRAY",
          "HEALED"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-prayer_ESV",
    "slug": "builtin-prayer",
    "title": "A Life of Prayer",
    "theme": "Prayer",
    "difficulty": "intermediate",
    "translation": "ESV",
    "groups": [
      {
        "reference": "Matthew 6:9",
        "words": [
          "FATHER",
          "HEAVEN",
          "HALLOWED",
          "NAME"
        ],
        "verse": ""
      },
      {
        "reference": "Matthew 7:7",
        "words": [
          "ASK",
          "SEEK",
          "KNOCK",
          "OPENED"
        ],
        "verse": ""
      },
      {
        "reference": "1 Thessalonians 5:18",
        "words": [
          "GIVE",
          "THANKS",
          "CIRCUMSTANCES",
          "WILL"
        ],
        "verse": ""
      },
      {
        "reference": "James 5:16",
        "words": [
          "CONFESS",
          "SINS",
          "PRAY",
          "HEALED"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-hope_KJV",
    "slug": "builtin-hope",
    "title": "Hope in Hard Times",
    "theme": "Hope",
    "difficulty": "intermediate",
    "translation": "KJV",
    "groups": [
      {
        "reference": "Isaiah 40:31",
        "words": [
          "WAIT",
          "RENEW",
          "WINGS",
          "EAGLES"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 46:1",
        "words": [
          "REFUGE",
          "STRENGTH",
          "PRESENT",
          "TROUBLE"
        ],
        "verse": ""
      },
      {
        "reference": "Romans 15:13",
        "words": [
          "HOPE",
          "JOY",
          "PEACE",
          "BELIEVING"
        ],
        "verse": ""
      },
      {
        "reference": "Matthew 11:28",
        "words": [
          "COME",
          "LABOUR",
          "LADEN",
          "REST"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-hope_ESV",
    "slug": "builtin-hope",
    "title": "Hope in Hard Times",
    "theme": "Hope",
    "difficulty": "intermediate",
    "translation": "ESV",
    "groups": [
      {
        "reference": "Isaiah 40:31",
        "words": [
          "WAIT",
          "RENEW",
          "WINGS",
          "EAGLES"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 46:1",
        "words": [
          "REFUGE",
          "STRENGTH",
          "PRESENT",
          "TROUBLE"
        ],
        "verse": ""
      },
      {
        "reference": "Romans 15:13",
        "words": [
          "HOPE",
          "JOY",
          "PEACE",
          "BELIEVING"
        ],
        "verse": ""
      },
      {
        "reference": "Matthew 11:28",
        "words": [
          "COME",
          "LABOR",
          "LADEN",
          "REST"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-wisdom_KJV",
    "slug": "builtin-wisdom",
    "title": "Walking in Wisdom",
    "theme": "Wisdom",
    "difficulty": "advanced",
    "translation": "KJV",
    "groups": [
      {
        "reference": "James 1:5",
        "words": [
          "WISDOM",
          "ASK",
          "LIBERALLY",
          "UPBRAIDETH"
        ],
        "verse": ""
      },
      {
        "reference": "Proverbs 1:7",
        "words": [
          "FEAR",
          "KNOWLEDGE",
          "FOOLS",
          "INSTRUCTION"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 119:105",
        "words": [
          "WORD",
          "LAMP",
          "FEET",
          "PATH"
        ],
        "verse": ""
      },
      {
        "reference": "Proverbs 4:23",
        "words": [
          "KEEP",
          "HEART",
          "DILIGENCE",
          "ISSUES"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-wisdom_ESV",
    "slug": "builtin-wisdom",
    "title": "Walking in Wisdom",
    "theme": "Wisdom",
    "difficulty": "advanced",
    "translation": "ESV",
    "groups": [
      {
        "reference": "James 1:5",
        "words": [
          "WISDOM",
          "ASK",
          "GENEROUSLY",
          "REPROACH"
        ],
        "verse": ""
      },
      {
        "reference": "Proverbs 1:7",
        "words": [
          "FEAR",
          "KNOWLEDGE",
          "FOOLS",
          "INSTRUCTION"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 119:105",
        "words": [
          "WORD",
          "LAMP",
          "FEET",
          "PATH"
        ],
        "verse": ""
      },
      {
        "reference": "Proverbs 4:23",
        "words": [
          "KEEP",
          "HEART",
          "VIGILANCE",
          "SPRINGS"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-love_KJV",
    "slug": "builtin-love",
    "title": "The Greatest of These",
    "theme": "Love",
    "difficulty": "intermediate",
    "translation": "KJV",
    "groups": [
      {
        "reference": "1 Corinthians 13:4",
        "words": [
          "CHARITY",
          "SUFFERETH",
          "KIND",
          "ENVIETH"
        ],
        "verse": ""
      },
      {
        "reference": "John 3:16",
        "words": [
          "WORLD",
          "LOVED",
          "BEGOTTEN",
          "SON"
        ],
        "verse": ""
      },
      {
        "reference": "Romans 5:8",
        "words": [
          "COMMENDETH",
          "SINNERS",
          "CHRIST",
          "DIED"
        ],
        "verse": ""
      },
      {
        "reference": "1 John 4:19",
        "words": [
          "WE",
          "HIM",
          "BECAUSE",
          "FIRST"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-love_ESV",
    "slug": "builtin-love",
    "title": "The Greatest of These",
    "theme": "Love",
    "difficulty": "intermediate",
    "translation": "ESV",
    "groups": [
      {
        "reference": "1 Corinthians 13:4",
        "words": [
          "LOVE",
          "PATIENT",
          "KIND",
          "ENVY"
        ],
        "verse": ""
      },
      {
        "reference": "John 3:16",
        "words": [
          "WORLD",
          "LOVED",
          "ONLY",
          "SON"
        ],
        "verse": ""
      },
      {
        "reference": "Romans 5:8",
        "words": [
          "SHOWS",
          "SINNERS",
          "CHRIST",
          "DIED"
        ],
        "verse": ""
      },
      {
        "reference": "1 John 4:19",
        "words": [
          "WE",
          "BECAUSE",
          "HE",
          "FIRST"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-gospel_KJV",
    "slug": "builtin-gospel",
    "title": "Good News",
    "theme": "Gospel",
    "difficulty": "advanced",
    "translation": "KJV",
    "groups": [
      {
        "reference": "Romans 3:23",
        "words": [
          "ALL",
          "SINNED",
          "SHORT",
          "GLORY"
        ],
        "verse": ""
      },
      {
        "reference": "Romans 6:23",
        "words": [
          "WAGES",
          "DEATH",
          "GIFT",
          "ETERNAL"
        ],
        "verse": ""
      },
      {
        "reference": "Acts 2:38",
        "words": [
          "REPENT",
          "BAPTIZED",
          "REMISSION",
          "GHOST"
        ],
        "verse": ""
      },
      {
        "reference": "John 14:6",
        "words": [
          "WAY",
          "TRUTH",
          "LIFE",
          "FATHER"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-gospel_ESV",
    "slug": "builtin-gospel",
    "title": "Good News",
    "theme": "Gospel",
    "difficulty": "advanced",
    "translation": "ESV",
    "groups": [
      {
        "reference": "Romans 3:23",
        "words": [
          "ALL",
          "SINNED",
          "SHORT",
          "GLORY"
        ],
        "verse": ""
      },
      {
        "reference": "Romans 6:23",
        "words": [
          "WAGES",
          "DEATH",
          "GIFT",
          "ETERNAL"
        ],
        "verse": ""
      },
      {
        "reference": "Acts 2:38",
        "words": [
          "REPENT",
          "BAPTIZED",
          "FORGIVENESS",
          "SPIRIT"
        ],
        "verse": ""
      },
      {
        "reference": "John 14:6",
        "words": [
          "WAY",
          "TRUTH",
          "LIFE",
          "FATHER"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-creation_KJV",
    "slug": "builtin-creation",
    "title": "In the Beginning",
    "theme": "Creation",
    "difficulty": "beginner",
    "translation": "KJV",
    "groups": [
      {
        "reference": "Genesis 1:1",
        "words": [
          "BEGINNING",
          "CREATED",
          "HEAVEN",
          "EARTH"
        ],
        "verse": ""
      },
      {
        "reference": "Genesis 1:3",
        "words": [
          "SAID",
          "LET",
          "LIGHT",
          "WAS"
        ],
        "verse": ""
      },
      {
        "reference": "Genesis 1:27",
        "words": [
          "IMAGE",
          "MALE",
          "FEMALE",
          "OWN"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 19:1",
        "words": [
          "DECLARE",
          "GLORY",
          "FIRMAMENT",
          "HANDYWORK"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-creation_ESV",
    "slug": "builtin-creation",
    "title": "In the Beginning",
    "theme": "Creation",
    "difficulty": "beginner",
    "translation": "ESV",
    "groups": [
      {
        "reference": "Genesis 1:1",
        "words": [
          "BEGINNING",
          "CREATED",
          "HEAVENS",
          "EARTH"
        ],
        "verse": ""
      },
      {
        "reference": "Genesis 1:3",
        "words": [
          "SAID",
          "LET",
          "LIGHT",
          "WAS"
        ],
        "verse": ""
      },
      {
        "reference": "Genesis 1:27",
        "words": [
          "IMAGE",
          "MALE",
          "FEMALE",
          "OWN"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 19:1",
        "words": [
          "DECLARE",
          "GLORY",
          "SKY",
          "HANDIWORK"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-discipleship_KJV",
    "slug": "builtin-discipleship",
    "title": "Following Christ",
    "theme": "Discipleship",
    "difficulty": "advanced",
    "translation": "KJV",
    "groups": [
      {
        "reference": "Matthew 16:24",
        "words": [
          "DENY",
          "HIMSELF",
          "CROSS",
          "FOLLOW"
        ],
        "verse": ""
      },
      {
        "reference": "Matthew 5:16",
        "words": [
          "LIGHT",
          "SHINE",
          "MEN",
          "WORKS"
        ],
        "verse": ""
      },
      {
        "reference": "Galatians 5:22",
        "words": [
          "FRUIT",
          "SPIRIT",
          "LOVE",
          "JOY"
        ],
        "verse": ""
      },
      {
        "reference": "Ephesians 6:11",
        "words": [
          "PUT",
          "ARMOUR",
          "STAND",
          "WILES"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-discipleship_ESV",
    "slug": "builtin-discipleship",
    "title": "Following Christ",
    "theme": "Discipleship",
    "difficulty": "advanced",
    "translation": "ESV",
    "groups": [
      {
        "reference": "Matthew 16:24",
        "words": [
          "DENY",
          "HIMSELF",
          "CROSS",
          "FOLLOW"
        ],
        "verse": ""
      },
      {
        "reference": "Matthew 5:16",
        "words": [
          "LIGHT",
          "SHINE",
          "OTHERS",
          "WORKS"
        ],
        "verse": ""
      },
      {
        "reference": "Galatians 5:22",
        "words": [
          "FRUIT",
          "SPIRIT",
          "LOVE",
          "JOY"
        ],
        "verse": ""
      },
      {
        "reference": "Ephesians 6:11",
        "words": [
          "PUT",
          "ARMOR",
          "STAND",
          "SCHEMES"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  },
  {
    "id": "builtin-foundations_WEB",
    "slug": "builtin-foundations",
    "title": "Scripture Foundations",
    "theme": "Foundations",
    "difficulty": "beginner",
    "translation": "WEB",
    "groups": [
      {
        "reference": "Genesis 1:1",
        "words": [
          "BEGINNING",
          "CREATED",
          "HEAVENS",
          "EARTH"
        ],
        "verse": ""
      },
      {
        "reference": "Psalm 23:1",
        "words": [
          "YAHWEH",
          "SHEPHERD",
          "SHALL",
          "WANT"
        ],
        "verse": ""
      },
      {
        "reference": "John 3:16",
        "words": [
          "WORLD",
          "LOVED",
          "ONLY",
          "SON"
        ],
        "verse": ""
      },
      {
        "reference": "Philippians 4:13",
        "words": [
          "CAN",
          "THINGS",
          "THROUGH",
          "STRENGTHENS"
        ],
        "verse": ""
      }
    ],
    "notice": "",
    "status": "published",
    "source": "builtin"
  }
];
export function validLibraryId(id){return typeof id==="string"&&/^[a-z0-9-]{1,60}_[A-Z]+$/.test(id)&&Object.hasOwn(TRANSLATIONS,id.split("_")[1]);}
export function libraryEdition(raw){if(!raw||!validLibraryId(raw.id)||raw.id!==raw.slug+"_"+raw.translation||!DIFFICULTIES.includes(raw.difficulty)||typeof raw.title!=="string"||!raw.title.trim()||raw.title.length>100||typeof raw.theme!=="string"||!raw.theme.trim()||raw.theme.length>50||raw.status!=="published"||!validRevision(raw.revision)||validateGroups(raw.groups).errors.length)throw Error("Invalid library edition");return raw;}
export function validRevision(r){return r===undefined||r===""||typeof r==="string"&&/^[a-f0-9-]{36}$/.test(r);}
export function libraryKey(puzzle,mode){return puzzle.id+"|"+mode+(puzzle.revision?"|"+puzzle.revision:"");}
export function challengeState(puzzle,mode,guesses,elapsed=0){const solved=[],accepted=[];let mistakes=0;const limit=mode==="study"?Infinity:4;for(const guess of guesses){if(solved.length===4||mistakes>=limit)break;if(!Array.isArray(guess)||guess.length!==4||new Set(guess).size!==4||guess.some(w=>!puzzle.groups.some(g=>g.words.includes(w))||solved.some(i=>puzzle.groups[i].words.includes(w))))continue;const sorted=[...guess].sort().join("|");if(accepted.some(g=>[...g].sort().join("|")===sorted))continue;accepted.push([...guess]);const i=puzzle.groups.findIndex(g=>g.words.every(w=>guess.includes(w)));if(i>=0)solved.push(i);else mistakes++;}return {solved,mistakes,guesses:accepted,status:solved.length===4?"won":mistakes>=limit||(mode==="speed"&&elapsed>=120)?"lost":"playing"};}
export function cleanLibrary(raw){const out={};for(const [key,r] of Object.entries(raw||{})){if(!r||!validLibraryId(r.id)||!Object.hasOwn(MODES,r.mode)||!validRevision(r.revision)||key!==libraryKey(r,r.mode)||!["won","lost"].includes(r.status)||!Number.isInteger(r.mistakes)||r.mistakes<0||r.mistakes>1820||!Number.isInteger(r.solved)||r.solved<0||r.solved>4||(r.status==="won")!==(r.solved===4)||!Number.isFinite(r.seconds)||r.seconds<0||r.seconds>86400||!Number.isFinite(r.updatedAt))continue;out[key]={id:r.id,mode:r.mode,...(r.revision?{revision:r.revision}:{}),status:r.status,mistakes:r.mistakes,solved:r.solved,seconds:r.seconds,updatedAt:r.updatedAt};}return out;}
export function mergeLibrary(a,b){const out=cleanLibrary(a);for(const [k,r] of Object.entries(cleanLibrary(b))){const p=out[k];const rank=x=>[x.status==="won"?1:0,x.solved,-x.mistakes,-x.seconds,x.updatedAt];if(!p){out[k]=r;continue;}const x=rank(p),y=rank(r);let cmp=0;for(let i=0;i<x.length;i++)if(x[i]!==y[i]){cmp=y[i]-x[i];break;}if(cmp>0)out[k]=r;}return out;}
export function librarySummary(raw){const results=Object.values(cleanLibrary(raw));return {wins:results.filter(x=>x.status==="won").length,classic:results.filter(x=>x.mode==="classic"&&x.status==="won").length,study:results.filter(x=>x.mode==="study"&&x.status==="won").length,speed:results.filter(x=>x.mode==="speed"&&x.status==="won").length,bestSpeed:Math.min(Infinity,...results.filter(x=>x.mode==="speed"&&x.status==="won").map(x=>x.seconds))};}

export function mergeCatalog(rows){const map=new Map(BUILTINS.map(b=>[b.id,b]));for(const r of rows||[]){if(r?.status==="removed"){map.delete(r.id);continue;}try{const valid=libraryEdition(r);map.set(valid.id,valid);}catch{}}return [...map.values()];}
export function managedCatalog(rows){const map=new Map(BUILTINS.map(b=>[b.id,{...b,builtIn:true}]));for(const r of rows||[]){const original=map.get(r.id);if(r.status==="removed"&&!original)continue;map.set(r.id,{...original,...r,builtIn:!!original,overridden:!!original});}return [...map.values()];}
export function revisionFor(previous,next,createId){if(!previous||previous.status==="removed")return createId();return groupContentKey(previous.groups)===groupContentKey(next.groups)?previous.revision||"":createId();}
