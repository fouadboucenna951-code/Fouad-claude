// What If You Got a Million Dollars Every Minute?
import{build,LENGTH,SHOP,LV,S,lampLit}from'./lib.js'
export{cast,props,holds,poses,sets}from'./lib.js'
import p1 from'./part1.js'
import p2 from'./part2.js'
import p3 from'./part3.js'
import p4 from'./part4.js'
import p5 from'./part5.js'
import p6 from'./part6.js'
const all=[...p1,...p2,...p3,...p4,...p5,...p6];
// bread on the baker's counter
for(const[,q]of all)if(q.set===SHOP)q.props=[...q.props,...LV];
// the storyboard shows the words of the script, not the speech model's guesses
function words(L){const nz=q=>q.toLowerCase().replace(/[^a-z0-9]/g,''),A=[];S.forEach((s,i)=>{const k=s[2].split(/\s+/).filter(Boolean),e=S[i+1]?.[0]??LENGTH;k.forEach((w,j)=>A.push([s[0]+(e-s[0])*j/k.length*.94,w,i]));});
 for(const q of L){if(!q.w)continue;const m=A.filter(w=>w[2]==q.si),h=m.find(w=>nz(w[1]).startsWith(nz(q.w)));if(h){const d=q.t+.001-h[0],n=m.indexOf(h);m.forEach((w,j)=>{if(j<n)w[0]=Math.min(w[0],q.t-.01);else w[0]=Math.max(w[0],q.t+.001);});}}
 return L.map((q,i)=>{const e=L[i+1]?.t??LENGTH+1;return{...q,vo:A.filter(w=>w[0]>=q.t&&w[0]<e).map(w=>w[1]).join(' ')};});}
export default{title:'What If You Got $1 Million Every Minute?',aspect:'16:9',fps:25,length:LENGTH,season:'summer',shots:words(build(all.map(([i,q])=>[i,lampLit(q)])))}
