import{a,p}from'./lib.js'
export const thumbs=[
 // the child drifts away and does not know her
 {set:'meadow',time:'sunset',cam:{on:[0,1.05,0],h:1.8},actors:[a('mum',1.0,.3,'cry','reachU',-14),{id:'you',at:[.42,.1],y:1.12,face:'curious',pose:'cheer',yaw:14,noShadow:true,scale:.62}],text:['WHO ARE','YOU?'],tx:.27,ty:.75},
 // the machine and its price
 {set:'yard',time:'night',cam:{on:[0,1.0,0],h:1.8},actors:[a('you',.98,.4,'shock','cheeks',-12,{scale:1.15})],props:[p('backW',0,-1.4,{shadow:false}),p('machine',-.72,-.4,{on:1,scale:1.02})],text:['1 POWER','1 MEMORY'],tx:.29,ty:.8},
 // the giant, and a tiny woman waving
 {set:'valley',cam:{on:[0,1.0,0],h:1.8},actors:[a('you',.72,-.6,'curious','idle',-16,{scale:2.5,y:-1.62,noShadow:true}),a('mum',-.85,.5,'cry','wave',20,{scale:.4,y:.74,noShadow:true})],text:['WHO IS','SHE?'],tx:.28,ty:.8}]
