export const initial="U??????D";
export const presets=[initial,"????????","UUUU????","D???????","UDUDUDUD","UUUD????"];
export const valid=s=>typeof s==="string"&&/^[UD?]{8}$/.test(s);
export function inspect(s){
 if(!valid(s))return null;
 const solutions=[];
 function visit(i,h,w){
  if(i===8){if(h===0)solutions.push(w);return;}
  for(const c of "UD"){
   if(s[i]!=="?"&&s[i]!==c)continue;
   const next=h+(c==="U"?1:-1);
   if(next<0||next>8-i-1)continue;
   visit(i+1,next,w+c);
  }
 }
 visit(0,0,"");
 return {count:solutions.length,solutions,witness:solutions[0]??null,
  blanks:[...s].filter(c=>c==="?").length};
}
export function heights(w){
 if(typeof w!=="string"||!/^[UD]{8}$/.test(w))return null;
 const out=[0];for(const c of w)out.push(out.at(-1)+(c==="U"?1:-1));return out;
}
export const point=(i,h)=>[24+39*i,151-30*h];
export function edit(s,i,c){
 if(!valid(s)||!Number.isInteger(i)||i<0||i>7||!["U","D","?"].includes(c))return null;
 return s.slice(0,i)+c+s.slice(i+1);
}
export function commit(applied,draft,history){
 if(!valid(draft)||applied===draft)return {applied,history};
 return {applied:draft,history:[...history,applied].slice(-32)};
}
export function undo(applied,history){
 if(!history.length)return {applied,history};
 return {applied:history.at(-1),history:history.slice(0,-1)};
}
