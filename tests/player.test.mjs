import test from "node:test";
import assert from "node:assert/strict";
import {starter,boardSignature} from "../docs/catalog.mjs";
import {cleanProgress,mergeProgress,statistics,achievements} from "../docs/player.mjs";
const d="2026-11-30";
function record(date,translation="ESV",count=4){const b=starter(translation,date);return {translation,date,kind:"daily",signature:boardSignature(b),guesses:b.groups.slice(0,count).map(g=>g.words),status:"won",updatedAt:0};}
const p=(...rs)=>({records:Object.fromEntries(rs.map(r=>["daily|"+r.translation+"|"+r.date+"|starter",r]))});
test("status recalculated",()=>assert.equal(Object.values(cleanProgress(p(record(d,"ESV",1)),d).records)[0].status,"playing"));
test("wins deduplicated across translations",()=>{const s=statistics(p(record(d),record(d,"KJV")),"ALL",d);assert.equal(s.wins,1);assert.equal(s.perfect,1);assert.equal(s.editions,2);});
test("first achievements",()=>assert.equal(achievements(p(record(d)),d).filter(a=>a.earned).length,2));
test("terminal progress retained",()=>assert.equal(Object.values(mergeProgress(p(record(d,"ESV",1)),p(record(d))).records)[0].status,"won"));
test("three-day streak",()=>assert.equal(statistics(p(record(d),record("2026-12-01"),record("2026-12-02")),"ALL","2026-12-02").current,3));
