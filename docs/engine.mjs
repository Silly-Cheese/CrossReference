export const BOARDS = [
  {
    "id": 1,
    "groups": [
      {
        "reference": "Psalm 23:1",
        "words": [
          "LORD",
          "SHEPHERD",
          "SHALL",
          "WANT"
        ],
        "verse": "The LORD is my shepherd; I shall not want."
      },
      {
        "reference": "Genesis 1:1",
        "words": [
          "BEGINNING",
          "CREATED",
          "HEAVEN",
          "EARTH"
        ],
        "verse": "In the beginning God created the heaven and the earth."
      },
      {
        "reference": "John 3:16",
        "words": [
          "WORLD",
          "LOVED",
          "BEGOTTEN",
          "SON"
        ],
        "verse": "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
      },
      {
        "reference": "Philippians 4:13",
        "words": [
          "CHRIST",
          "THROUGH",
          "THINGS",
          "STRENGTHENETH"
        ],
        "verse": "I can do all things through Christ which strengtheneth me."
      }
    ]
  },
  {
    "id": 2,
    "groups": [
      {
        "reference": "Proverbs 3:5",
        "words": [
          "TRUST",
          "HEART",
          "LEAN",
          "UNDERSTANDING"
        ],
        "verse": "Trust in the LORD with all thine heart; and lean not unto thine own understanding."
      },
      {
        "reference": "Matthew 5:16",
        "words": [
          "LIGHT",
          "SHINE",
          "MEN",
          "WORKS"
        ],
        "verse": "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven."
      },
      {
        "reference": "Romans 8:28",
        "words": [
          "KNOW",
          "WORK",
          "TOGETHER",
          "GOOD"
        ],
        "verse": "And we know that all things work together for good to them that love God, to them who are the called according to his purpose."
      },
      {
        "reference": "1 Thessalonians 5:18",
        "words": [
          "EVERY",
          "GIVE",
          "THANKS",
          "WILL"
        ],
        "verse": "In every thing give thanks: for this is the will of God in Christ Jesus concerning you."
      }
    ]
  },
  {
    "id": 3,
    "groups": [
      {
        "reference": "Psalm 119:105",
        "words": [
          "WORD",
          "LAMP",
          "FEET",
          "PATH"
        ],
        "verse": "Thy word is a lamp unto my feet, and a light unto my path."
      },
      {
        "reference": "Hebrews 11:1",
        "words": [
          "FAITH",
          "SUBSTANCE",
          "HOPED",
          "EVIDENCE"
        ],
        "verse": "Now faith is the substance of things hoped for, the evidence of things not seen."
      },
      {
        "reference": "Matthew 6:33",
        "words": [
          "SEEK",
          "KINGDOM",
          "RIGHTEOUSNESS",
          "ADDED"
        ],
        "verse": "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you."
      },
      {
        "reference": "James 1:5",
        "words": [
          "WISDOM",
          "ASK",
          "LIBERALLY",
          "UPBRAIDETH"
        ],
        "verse": "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him."
      }
    ]
  },
  {
    "id": 4,
    "groups": [
      {
        "reference": "Luke 19:10",
        "words": [
          "SON",
          "MAN",
          "SEEK",
          "LOST"
        ],
        "verse": "For the Son of man is come to seek and to save that which was lost."
      },
      {
        "reference": "1 Corinthians 13:13",
        "words": [
          "ABIDETH",
          "CHARITY",
          "GREATEST",
          "HOPE"
        ],
        "verse": "And now abideth faith, hope, charity, these three; but the greatest of these is charity."
      },
      {
        "reference": "2 Timothy 3:16",
        "words": [
          "SCRIPTURE",
          "INSPIRATION",
          "PROFITABLE",
          "DOCTRINE"
        ],
        "verse": "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:"
      },
      {
        "reference": "Ephesians 6:11",
        "words": [
          "PUT",
          "ARMOUR",
          "STAND",
          "WILES"
        ],
        "verse": "Put on the whole armour of God, that ye may be able to stand against the wiles of the devil."
      }
    ]
  },
  {
    "id": 5,
    "groups": [
      {
        "reference": "John 14:6",
        "words": [
          "WAY",
          "TRUTH",
          "LIFE",
          "FATHER"
        ],
        "verse": "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me."
      },
      {
        "reference": "Galatians 5:22",
        "words": [
          "FRUIT",
          "SPIRIT",
          "LOVE",
          "JOY"
        ],
        "verse": "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith,"
      },
      {
        "reference": "Matthew 11:28",
        "words": [
          "COME",
          "LABOUR",
          "LADEN",
          "REST"
        ],
        "verse": "Come unto me, all ye that labour and are heavy laden, and I will give you rest."
      },
      {
        "reference": "Psalm 46:10",
        "words": [
          "STILL",
          "KNOW",
          "EXALTED",
          "HEATHEN"
        ],
        "verse": "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth."
      }
    ]
  }
];
export function evaluate(board, guesses=[]){const solved=[],accepted=[];let mistakes=0;for(const guess of guesses){if(solved.length===4||mistakes===4)break;if(!Array.isArray(guess)||guess.length!==4||new Set(guess).size!==4||guess.some(w=>!board.groups.some(g=>g.words.includes(w))||solved.some(i=>board.groups[i].words.includes(w))))continue;const sorted=[...guess].sort();if(accepted.some(g=>g.slice().sort().join("|")===sorted.join("|")))continue;accepted.push(guess);const match=board.groups.findIndex(g=>g.words.every(w=>guess.includes(w)));if(match>=0)solved.push(match);else mistakes++;}return {solved,mistakes,guesses:accepted,status:solved.length===4?"won":mistakes===4?"lost":"playing"};}
export function dateKey(date=new Date()){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);const part=t=>parts.find(p=>p.type===t).value;return part("year")+"-"+part("month")+"-"+part("day");}
export function dayNumber(key){return Math.round((Date.parse(key+"T00:00:00Z")-Date.parse("2026-11-30T00:00:00Z"))/86400000);}
export function puzzleIndex(key,count){return ((dayNumber(key)%count)+count)%count;}
export function shuffle(words,random=Math.random){const a=[...words];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
