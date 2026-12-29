import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,heights,point,edit,commit,undo} from "../site/model.mjs";
test("all 6561 constraints via independent 256-word oracle",()=>{
 const all=[];
 for(let mask=0;mask<256;mask++){
  const w=mask.toString(2).padStart(8,"0").replace(/[01]/g,c=>c==="0"?"U":"D");
  const h=Array.from({length:9},(_,i)=>2*[...w.slice(0,i)].filter(c=>c==="U").length-i);
  if(h[8]===0&&h.every(v=>v>=0))all.push({w,h});
 }
 assert.equal(all.length,14);
 for(let k=0;k<6561;k++){
  const s=k.toString(3).padStart(8,"0").replace(/[012]/g,c=>"?UD"[Number(c)]);
  const expected=all.filter(o=>[...s].every((c,i)=>c==="?"||c===o.w[i]));
  const r=inspect(s);
  assert.deepEqual(r.solutions,expected.map(o=>o.w));assert.equal(r.count,expected.length);
  assert.equal(r.witness,expected[0]?.w??null);
  assert.equal(r.blanks,s.split("?").length-1);
  if(r.witness){
   assert.deepEqual(heights(r.witness),expected[0].h);
   for(let i=0;i<9;i++){
    const [x,y]=point(i,expected[0].h[i]);assert.equal(x,24+39*i);
    assert.ok(y>=31&&y<=151);
   }
  }
 }
});
test("exact examples, geometry, invalid",()=>{
 assert.equal(inspect(initial).count,14);
 assert.equal(inspect("UUUU????").count,1);
 assert.equal(inspect("D???????").count,0);
 assert.equal(inspect("UUUD????").count,3);
 assert.deepEqual(heights("UUUUDDDD"),[0,1,2,3,4,3,2,1,0]);
 assert.deepEqual(point(4,4),[180,31]);assert.equal(edit(initial,0,"D"),"D??????D");
 for(const s of [null,{}, "", "UUUUDDD", "UUUUDDDX","UUUUUDDDD"]){
  assert.equal(valid(s),false);assert.equal(inspect(s),null);
 }
 assert.equal(edit(initial,8,"U"),null);assert.equal(edit(initial,0,"UU"),null);
});
test("snapshots",()=>{
 let applied=initial,history=[];
 ({applied,history}=commit(applied,"????????",history));assert.equal(history.length,1);
 ({applied,history}=commit(applied,"????????",history));assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.equal(applied,initial);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,i%2?initial:"????????",history));
 assert.equal(history.length,32);
});
