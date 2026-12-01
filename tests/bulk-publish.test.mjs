import test from "node:test";
import assert from "node:assert/strict";
import {generatePuzzles,draftPlan,batchPlans,existingCandidate,TEMPLATE} from "../docs/bulk-core.mjs";
const sample=()=>({...generatePuzzles(TEMPLATE).puzzles[0],destination:"library"});
test("draft allowed without rights, publish requires confirmation",()=>{const p=sample();assert.equal(draftPlan(p,"2026-11-30").errors.length,0);assert.ok(draftPlan(p,"2026-11-30",{publish:true}).errors.length);p.rights=true;assert.equal(draftPlan(p,"2026-11-30",{publish:true}).data.status,"published");});
test("duplicate destinations blocked",()=>{const p=sample();assert.ok(batchPlans([p,{...p}],"2026-11-30",false).every(x=>x.errors.length));});
test("public starter board cannot be official",()=>{const p={...sample(),destination:"daily",date:"2026-12-01",rights:true};assert.ok(draftPlan(p,"2026-11-30",{publish:true}).errors.some(e=>e.includes("public")));});
test("existing draft keeps identity and expected version",()=>{const p=sample(),data=draftPlan(p,"2026-11-30"),r={...data.data,id:data.id,updatedAt:{seconds:1}};const c=existingCandidate(r,"libraryPuzzles");c.rights=true;assert.equal(draftPlan(c,"2026-11-30",{publish:true}).expected.id,data.id);c.slug="changed";assert.ok(draftPlan(c,"2026-11-30",{publish:true}).errors.length);});
