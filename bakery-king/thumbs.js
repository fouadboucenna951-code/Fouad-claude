import{a,p,BAK,SH}from'./lib.js'
const n0={shadow:false};
export const thumbs=[
 // the wanted king in front of his own poster
 {set:{name:'void',bg:['#b79ed0','#5a3f86']},cam:{on:[0,1.0,0],h:1.8},actors:[a('bkn',.98,.4,'shock','cheeks',-10,{scale:1.28,y:-.16})],props:[p('posterP',-.3,-.2,{...n0,scale:.98,y:.12,rot:-5})],text:['NOT','ME'],tx:.13,ty:.5},
 // the coin gives it away
 {set:'yard',time:'sunset',cam:{on:[0,1.0,0],h:1.8},actors:[a('bkn',1.0,.4,'worried','idle',-16,{scale:1.26,y:-.2})],props:[BAK(-1.6,-3.4),p('coinB',-.35,0,{...n0,scale:1.2,y:.32})],text:['OH NO'],tx:.27,ty:.86,size:250},
 // Lord Grimble wipes the flour off
 {set:{name:'room.shop',bare:true,deco:'none',wall:'#f4dcaa',low:'#c98a5a'},cam:{on:[0,1.0,0],h:1.8},actors:[a('bk',.98,.4,'scared','idle',-24,{scale:1.05,y:-.14}),a('grim',-.45,.1,'evil','reach',28,{scale:1.2,y:-.3,hold:'cloth'})],props:SH().slice(1,3),text:['FOUND','YOU'],tx:.17,ty:.76}]
