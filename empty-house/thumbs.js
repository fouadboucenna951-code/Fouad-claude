import{a,p,both,slot,vig,RM,HL,HILL,leaves}from'./lib.js'
export const thumbs=[
 // you peek out through the letter box: it is you
 {set:HILL,time:'night',cam:{on:[-.5,1.12,.1],h:1.55},actors:[a('wet',0,.1,'puppy','wave',-6,{scale:1.12})],text:['DON\u2019T','LET ME IN'],size:165,tx:.31,ty:.5,draw:both(leaves([{...a('wet',0,.1),scale:1.12}]),slot({still:1,h:.72}))},
 // open door, both of you
 {set:HILL,time:'night',cam:{on:[-.32,1.02,-.4],h:2},actors:[a('wet',.78,0,'evil','knockP',-24,{scale:1.05})],props:[p('facade',0,-1,{shadow:false,slot:1,eyes:1,look:1})],text:['IT\u2019S','YOU.'],tx:.2,ty:.72,draw:leaves([{...a('wet',.78,0),scale:1.05}])},
 // rule five
 {set:HL,cam:{on:[1.0,1.13,-1.8],h:2.24},actors:[a('you',1.75,-1.2,'scared','cheeks',-10,{scale:1.35})],props:[p('rules',.45,-2.42,{shadow:false,hl:4})],text:['BREAK','RULE 5?'],size:165,tx:.27,ty:.79,draw:vig(.4)}]
