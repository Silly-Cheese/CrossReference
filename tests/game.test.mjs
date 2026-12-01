import test from "node:test";
import assert from "node:assert/strict";
import {BOARDS,evaluate,puzzleIndex,dateKey,shuffle} from "../docs/engine.mjs";
test("all boards have sixteen distinct words in their verses",()=>{for(const p of BOARDS){const words=p.groups.flatMap(g=>g.words);assert.equal(words.length,16);assert.equal(new Set(words).size,16);for(const g of p.groups)for(const w of g.words)assert.ok(g.verse.toUpperCase().match(/[A-Z]+/g).includes(w));}});
test("four correct groups win",()=>{const p=BOARDS[0];assert.equal(evaluate(p,p.groups.map(g=>g.words)).status,"won");});
test("four different wrong guesses lose, repeats do not count",()=>{const p=BOARDS[0],g=["LORD","WORLD","CHRIST","EARTH"];assert.equal(evaluate(p,[g,g]).mistakes,1);assert.equal(evaluate(p,[g,["LORD","WORLD","CHRIST","HEAVEN"],["LORD","WORLD","CHRIST","CREATED"],["LORD","WORLD","CHRIST","BEGINNING"]]).status,"lost");});
test("central timezone date and cycle",()=>{assert.equal(dateKey(new Date("2026-12-01T05:59:00Z")),"2026-11-30");assert.equal(dateKey(new Date("2026-12-01T06:00:00Z")),"2026-12-01");assert.equal(puzzleIndex("2026-12-05",5),0);});
test("shuffle preserves tiles",()=>{const w=["a","b","c","d"];assert.deepEqual(shuffle(w).sort(),w);});
