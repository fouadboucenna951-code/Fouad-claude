import{a,p,OUT}from'./lib.js'
export const thumbs=[
 // the hundred people, and one straight face
 {set:'room.cellar',cam:{on:[0,1.0,0],h:1.8},actors:[a('insp',-1.0,-.4,'laugh','cheeks',14),a('chief',-.25,-.75,'laugh','facepalm',0),a('you',.95,.35,'flat','cross',-6,{scale:1.2})],props:[p('rackW',0,-2.45,{shadow:false})],text:["DON'T",'LAUGH!'],tx:.27,ty:.77},
 // the whisper at the door
 {set:'yard',cam:{on:[0,1.0,0],h:1.8},actors:[a('you',-.45,-.1,'shock','cheeks',14,{scale:1.1}),a('insp',.85,.3,'evil','lean1',-26,{scale:1.05})],props:[p('doorF',-.3,-1,{shadow:false,open:1})],text:['IT WAS','TRAINING'],tx:.3,ty:.8},
 // the snail
 {set:'hill',time:'sunset',cam:{on:[0,.95,0],h:1.8},actors:[a('you',.95,-.3,'shock','cheeks',-18,{scale:1.15})],props:[p('snailP',-.5,.5,{scale:1.9,up:1})],text:['IT CAME','BACK'],tx:.28,ty:.2}]
