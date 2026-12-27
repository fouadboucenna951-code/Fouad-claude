import{a,p,both,slot,vig,RM,HL,HILL}from'./lib.js'
export const thumbs=[
 // you peek out through the letter box: it is you
 {set:HILL,time:'night',cam:{on:[-.62,1.0,.1],h:1.25},actors:[a('wet',0,.1,'puppy','wave',-6,{scale:1.12})],text:['DON\u2019T','LET ME IN'],tx:.29,ty:.5},
 // open door, both of you
 {set:HILL,time:'night',cam:{on:[-.5,.95,-.4],h:1.9},actors:[a('wet',.95,0,'evil','knockP',-24,{scale:1.05})],props:[p('facade',0,-1,{shadow:false,slot:1,eyes:1,look:1})],text:['IT\u2019S','YOU.'],tx:.2,ty:.72},
 // rule five
 {set:HL,cam:{on:[.95,1.4,-1.8],h:1.75},actors:[a('you',1.75,-1.2,'scared','cheeks',-10,{scale:1.1})],props:[p('rules',.45,-2.42,{shadow:false,hl:4})],text:['BREAK','RULE 5?'],tx:.26,ty:.8,draw:vig(.4)}]
