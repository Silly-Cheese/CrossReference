import test from "node:test";
import assert from "node:assert/strict";
import {BUILTINS,libraryEdition,challengeState,mergeLibrary,librarySummary} from "../docs/library.mjs";
test("all library boards validate",()=>{for(const b of BUILTINS)assert.equal(libraryEdition(b),b);});
test("four solved groups win each mode",()=>{const b=BUILTINS[0];for(const m of ["classic","study","speed"])assert.equal(challengeState(b,m,b.groups.map(g=>g.words),30).status,"won");});
test("speed expires, study does not",()=>{const b=BUILTINS[0];assert.equal(challengeState(b,"speed",[],120).status,"lost");assert.equal(challengeState(b,"study",[],120).status,"playing");});
test("study unlimited vs classic four mistakes",()=>{const b=BUILTINS[0],w=b.groups.flatMap(g=>g.words),g=[4,5,6,7].map(i=>[w[0],w[1],w[2],w[i]]);assert.equal(challengeState(b,"classic",g).status,"lost");assert.equal(challengeState(b,"study",g).status,"playing");});
test("best completion preserved",()=>{const id=BUILTINS[0].id,k=id+"|speed",a={[k]:{id,mode:"speed",status:"won",mistakes:0,solved:4,seconds:30,updatedAt:1}},b={[k]:{...a[k],seconds:50,updatedAt:2}};assert.equal(librarySummary(mergeLibrary(a,b)).bestSpeed,30);});
