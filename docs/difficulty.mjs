export const LEVELS=[{name:"Easy",color:"Yellow"},{name:"Medium",color:"Green"},{name:"Hard",color:"Blue"},{name:"Expert",color:"Purple"}];
export function moveGroup(groups,from,to){if(!Array.isArray(groups)||groups.length!==4||![from,to].every(n=>Number.isInteger(n)&&n>=0&&n<4))throw Error("Invalid verse position");const next=[...groups];next.splice(to,0,next.splice(from,1)[0]);return next;}
export function groupContentKey(groups){return JSON.stringify(groups.map(g=>[g.reference.trim().toLowerCase(),[...g.words].sort()]).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b))));}
