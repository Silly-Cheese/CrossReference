import test from "node:test";
import assert from "node:assert/strict";
import {BUILTINS,mergeCatalog,managedCatalog,revisionFor,libraryKey,cleanLibrary} from "../docs/library.mjs";
const b=BUILTINS[0],rev="12345678-1234-1234-1234-123456789abc";
test("built-in removal and restore",()=>{const removed={id:b.id,slug:b.slug,translation:b.translation,status:"removed"};assert.ok(!mergeCatalog([removed]).some(x=>x.id===b.id));assert.equal(managedCatalog([removed]).find(x=>x.id===b.id).title,b.title);assert.ok(mergeCatalog([]).some(x=>x.id===b.id));});
test("published overrides replace built-ins",()=>{const edited={...b,title:"New title"};assert.equal(mergeCatalog([edited]).find(x=>x.id===b.id).title,"New title");});
test("metadata edits retain revision; clue edits create revision",()=>{assert.equal(revisionFor(b,{...b,title:"Changed"},()=>rev),"");const changed=structuredClone(b);changed.groups[0].words[0]="NEW";assert.equal(revisionFor(b,changed,()=>rev),rev);});
test("old and new puzzle results remain separate",()=>{const old={id:b.id,mode:"classic",status:"won",mistakes:0,solved:4,seconds:20,updatedAt:1},next={...old,revision:rev};const records=cleanLibrary({[libraryKey(b,"classic")]:old,[libraryKey({...b,revision:rev},"classic")]:next});assert.equal(Object.keys(records).length,2);});
