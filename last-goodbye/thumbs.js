import{a,p}from'./lib.js'
import{drawNum}from'./lib.js'
const n=(v,x,y,px,r=0)=>(g,{W,H})=>drawNum(g,v,W*x,H*y,px,r,1)
export const thumbs=[
 // best friend with a glowing 1
 {set:'road',time:'sunset',cam:{on:[0,1.12,0],h:1.8},actors:[a('sam',.8,.2,'sad','idle',-10,{scale:1.1})],text:['ONLY ONE','LEFT'],tx:.28,ty:.75,draw:n('1',.75,.135,210)},
 // the whole village: ones, you terrified
 {set:'yard',time:'night',cam:{on:[0,1.05,0],h:1.8},actors:[a('baker',-1.2,-1.2,'calm','idle',10),a('postman',-.3,-1.2,'calm','idle',0),a('you',.85,.5,'scared','cheeks',-10,{scale:1.25})],text:['ALL OF','THEM?'],tx:.27,ty:.76,draw:(g,q)=>{n('1',.18,.12,130)(g,q);n('1',.42,.12,130)(g,q);}},
 // old man and the long number
 {set:'road',cam:{on:[0,1.0,0],h:1.75},actors:[a('oldman',.8,.1,'smirk','pointup',-10,{scale:.98})],text:['WHAT IS','MINE?'],tx:.27,ty:.75,draw:n('?',.27,.32,330)}]
