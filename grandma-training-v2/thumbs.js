import{a,p}from'./lib.js'
export const thumbs=[
 // the shadow at night, terrified hero with a broom
 {set:{name:'yard',season:'winter'},time:'night',cam:{on:[0,1.5,0],h:1.95},actors:[a('hero',.72,.9,'scared','guard',-12,{scale:1.3,hold:'broomUp'})],props:[p('shade',-.95,-1,{scale:1.12,T0:0})],fx:['snow'],text:['DON\'T','OPEN IT'],tx:.3,ty:.8},
 // grandma smirking next to the bucket
 {set:'yard',cam:{on:[0,1.42,0],h:1.95},actors:[a('grandma',.9,.5,'smirk','pointup',-12,{scale:1.36})],props:[p('bucket',-.85,.6,{scale:2.1,y:.42})],text:['WHY A','BUCKET?'],tx:.27,ty:.23},
 // the empty third place
 {set:{name:'room.kitchen',bare:true},cam:{on:[0,1.42,0],h:1.95},actors:[a('hero',.95,-.1,'shock','cheeks',-14,{scale:1.38})],props:[p('dinner',-.35,.6,{w:1500,plates:0,y:.1}),p('plateBig',-.85,.62,{y:.79,scale:.95,T0:0})],text:['WHO SITS','HERE?'],tx:.27,ty:.24}];
