import {initial,presets,inspect,heights,point,edit,commit,undo} from "./model.mjs";
const $=id=>document.getElementById(id);
let applied=initial,draft=initial,history=[];
const text=(id,s)=>{$(id).textContent=s};
const ns="http://www.w3.org/2000/svg";
function node(tag,attrs){
 const el=document.createElementNS(ns,tag);
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
 return el;
}
function draw(id,r,word){
 const svg=$(id);svg.replaceChildren();
 for(let h=0;h<=4;h++){
  const [,y]=point(0,h);
  svg.append(node("line",{x1:24,x2:336,y1:y,y2:y,class:h?"grid":"baseline"}));
 }
 if(!r.witness)return;
 const hs=heights(r.witness);
 for(let i=0;i<8;i++){
  const [x1,y1]=point(i,hs[i]),[x2,y2]=point(i+1,hs[i+1]);
  svg.append(node("line",{x1,y1,x2,y2,class:word[i]==="?"?"generated":"fixed",
   "data-step":i,"data-value":r.witness[i]}));
 }
 hs.forEach((h,i)=>{
  const [cx,cy]=point(i,h);
  svg.append(node("circle",{cx,cy,r:3,class:"vertex","data-point":i}));
 });
}
const receipt=r=>"open "+r.blanks+" · completions "+r.count+" · first "+(r.witness??"none");
function table(r){
 $("rows").replaceChildren();
 for(const [i,w] of r.solutions.entries()){
  const tr=document.createElement("tr");
  for(const v of [i+1,w,Math.max(...heights(w))]){
   const td=document.createElement("td");td.textContent=v;tr.append(td);
  }
  $("rows").append(tr);
 }
}
function sync(){for(let i=0;i<8;i++)$("step-"+i).value=draft[i];}
function refresh(message){
 const a=inspect(applied),d=inspect(draft);
 draw("graph",a,applied);draw("draft-graph",d,draft);table(a);
 text("applied-receipt",receipt(a));text("draft-receipt",receipt(d));
 $("apply").disabled=applied===draft;$("undo").disabled=!history.length;
 text("history",history.length);text("status",message);
}
for(let i=0;i<8;i++){
 const box=document.createElement("div"),label=document.createElement("label");
 const el=document.createElement("select");el.id="step-"+i;label.htmlFor=el.id;
 label.textContent="Step "+(i+1);
 for(const [c,v] of [["?","Open"],["U","Rise"],["D","Fall"]]){
  const o=document.createElement("option");o.value=c;o.textContent=v;el.append(o);
 }
 el.addEventListener("change",()=>{draft=edit(draft,i,el.value);refresh("Step changed");});
 box.append(label,el);$("steps").append(box);
}
const labels=["Ends fixed","All open","Tall crest","Impossible","Alternating","Three rises"];
presets.forEach((s,i)=>{
 const b=document.createElement("button");b.id="preset-"+i;b.textContent=labels[i];
 b.addEventListener("click",()=>{draft=s;sync();refresh("Preset drafted");});
 $("presets").append(b);
});
$("apply").addEventListener("click",()=>{
 ({applied,history}=commit(applied,draft,history));refresh("Applied");
});
$("undo").addEventListener("click",()=>{
 ({applied,history}=undo(applied,history));draft=applied;sync();refresh("Undone");
});
$("reset").addEventListener("click",()=>{
 applied=initial;draft=initial;history=[];sync();refresh("Reset");
});
sync();refresh("Ready");
