import test from "node:test";
import assert from "node:assert/strict";
import {ESV_BOARDS,validateGroups,suggestWords,centralMidnight,puzzleId,starter,validDate,editionBoard,boardSignature} from "../docs/catalog.mjs";
test("ESV editions contain 16 distinct clues",()=>{for(const b of ESV_BOARDS)assert.deepEqual(validateGroups(b.groups).errors,[]);});
test("reject repeated clues, incorrect verse words and invalid date",()=>{const g=structuredClone(ESV_BOARDS[0].groups);g[1].words[0]=g[0].words[0];g[0].verse="unrelated";assert.ok(validateGroups(g).errors.length>=2);assert.equal(validDate("2027-02-30"),false);});
test("Central midnight accounts for daylight savings",()=>{assert.equal(centralMidnight("2026-12-01").toISOString(),"2026-12-01T06:00:00.000Z");assert.equal(centralMidnight("2027-07-01").toISOString(),"2027-07-01T05:00:00.000Z");});
test("separate editions, no translation fallback",()=>{assert.notEqual(puzzleId("2026-12-01","ESV"),puzzleId("2026-12-01","KJV"));assert.equal(starter("NIV","2026-12-01"),null);assert.notEqual(boardSignature(starter("ESV","2026-12-01")),boardSignature(starter("KJV","2026-12-01")));});
test("suggestions avoid used words",()=>{assert.deepEqual(suggestWords("the bright shining morning star",["SHINING"]),["MORNING","BRIGHT","STAR","THE"]);});
test("reject mismatched published edition",()=>{assert.throws(()=>editionBoard({date:"2026-12-01",translation:"KJV",status:"scheduled",groups:ESV_BOARDS[0].groups},"2026-12-01","ESV"));});
