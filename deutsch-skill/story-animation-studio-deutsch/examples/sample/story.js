// Sample: 9 sentences in German, every main feature of the engine in use.
import*as DE from'/engine/de.js';
export const props={...DE.props},sets={...DE.sets},holds={...DE.holds},cast={...DE.cast};
export default{title:'Was wäre, wenn jede Lüge wahr würde?',aspect:'16:9',fps:25,length:33.6,shots:[

 {t:0,vo:'Was wäre, wenn jede deiner Lügen',set:'zuhause',cam:{on:'boy',size:'close',push:.1},actors:[{id:'boy',at:[1,1.5],yaw:12,talk:true,do:[[0,'point','smirk'],[1.3,'shrug','happy']]}]},
 {t:1.5,vo:'wahr würde?',set:{name:'void',bg:['#7d55b5','#3b2a73']},cam:{on:[0,.75,0],h:1.7,to:{h:1.4}},props:[{name:'item',item:'gift',at:[0,0],y:.45,scale:2.4,anim:'pop'}],fx:['sparkle']},
 {t:2.65,vo:'Du kommst zu spät zur Schule,',set:'dorf',cam:{on:'boy',size:'full',span:4,follow:true,dx:.6},actors:[{id:'boy',path:[[0,0,.8],[2.1,7.6,.8]],face:'worried'}],fx:['speed']},
 {t:4.7,vo:'also sagst du der Lehrerin, ein Wildschwein stand im Weg.',set:{name:'room.classroom',board:'ZU SPÄT!'},cam:{on:[-.1,1.05,.2],h:2.5,span:3.4,to:{h:2.2}},actors:[{id:'woman',at:[.95,-.1],yaw:-35,pose:'hips',face:'angry'},{id:'boy',at:[-1,.3],yaw:35,talk:true,do:[[0,'shrug','worried'],[.9,'show','happy']]}]},
 {t:6.95,vo:'Sie lacht.',sfx:[{name:'laugh-woman',dur:1.2}],set:{name:'room.classroom',board:'ZU SPÄT!'},cam:{on:'woman',size:'close'},actors:[{id:'woman',at:[.95,-.1],yaw:-14,face:'laugh',pose:'cheer'}]},
 {t:8.15,vo:'Dann schaut sie aus dem Fenster,',set:{name:'room.classroom',board:'ZU SPÄT!'},cam:{on:'woman',size:'medium',yaw:-14},actors:[{id:'woman',at:[.95,-.1],do:[[0,'idle','smile',-14],[.7,'idle','curious',50]]}]},
 {t:10.1,vo:'und sie hört auf zu lachen.',set:{name:'room.classroom',board:'ZU SPÄT!'},cam:{on:'woman',size:'ecu',yaw:8,push:.15},actors:[{id:'woman',at:[.95,-.1],yaw:22,face:'shock'}]},
 {t:11.95,vo:'Da steht ein Wildschwein.',sfx:['door-slam',{name:'glass-break',t:.25,gain:.6}],set:'dorf',cam:{on:[0,1.05,0],h:3.6,to:{h:2.5},ease:'out',shake:.5,shakeFor:.5},props:[{name:'wildschwein',at:[0,0],scale:1.25}],fx:['focus']},
 {t:13.25,vo:'Am Abend probierst du es noch mal.',sfx:[{name:'door-knock-light',t:.1}],set:'zuhause',time:'night',cam:{on:[-4,2.4,-3],h:6,yaw:12,pitch:4,to:{h:5}}},
 {t:15,vo:'Du sagst, unter deinem Bett liegt ein Schatz.',set:'room.bedroom',time:'night',cam:{on:'boy',size:'medium',dx:-.5,span:2.2},actors:[{id:'boy',at:[.6,.1],yaw:-30,talk:true,do:[[0,'think','think'],[1,'point','smirk']]}]},
 {t:17.7,vo:'Und da liegt er und glänzt im Dunkeln.',sfx:[{name:'door-open',t:.1}],set:'room.bedroom',time:'night',cam:{on:[.2,.5,.6],h:2.2,to:{h:1.7}},actors:[{id:'boy',at:[1.0,.4],yaw:-40,do:[[0,'cheeks','shock'],[1.2,'cheer','happy']]}],props:[{name:'chest',at:[-.4,.7],open:1}],fx:[{name:'sparkle',x:.4,y:.55,w:.3,h:.4}]},
 {t:20.6,vo:'Am Freitag will das ganze Dorf eine eigene Lüge.',set:'zuhause',cam:{on:[-.25,1.0,0],h:3,span:5.6,push:.06},actors:[{id:'boy',at:[-2.1,.6],yaw:20,face:'worried',pose:'cheeks'},{id:'postman',at:[-.6,.2],yaw:-25,face:'happy',pose:'plead'},{id:'man',at:[.5,.5],yaw:-25,face:'rage',do:[[0,'point','rage'],[1.4,'up','happy']]},{id:'woman',at:[1.55,.1],yaw:-25,face:'puppy',pose:'wave'}]},
 {t:22.7,vo:'',set:'zuhause',cam:{on:'boy',size:'close',shake:.3},actors:[{id:'boy',at:[-2.1,.6],do:[[0,'cheeks','scared',-10],[.7,'cheeks','scared',14]]}]},
 {t:24.4,vo:'Aber Oma lächelt nicht.',sfx:[{name:'sip',t:.1,gain:.6,dur:1}],set:'room.kitchen',cam:{on:'grandma',size:'medium',yaw:10,push:.12},actors:[{id:'grandma',at:[.7,-.2],yaw:18,face:'flat',pose:'hold',hold:'cup'}]},
 {t:26.8,vo:'Sie hat auch einmal gelogen,',set:'room.kitchen',cam:{on:'grandma',size:'close',yaw:-8},actors:[{id:'grandma',at:[.7,-.2],do:[[0,'pointself','worried',-14],[.9,'idle','calm',-20]]}]},
 {t:28.5,vo:'vor sechzig Jahren.',sfx:['bed-clock'],set:{name:'void',bg:['#e8c98f','#a8794a']},cam:{on:[0,.8,0],h:1.5},props:[{name:'item',item:'clock',fast:-3,at:[0,0],y:.8,scale:2.2}]},
 {t:30.3,vo:'Und seitdem wartet die Lüge im Wald.',sfx:[{name:'thunder-long',t:.3},'bed-crickets'],set:'forest',time:'night',cam:{on:[0,1.2,-3],h:4.2,to:{h:2.4,on:[0,1.0,-6]},ease:'io'},props:[{name:'ghost',at:[0,-6],scale:1.2}],actors:[{id:'boy',at:[-.7,-1.2],view:'back',yaw:180}],out:'fade'}],
thumbs:[
 {set:'dorf',cam:{on:[.9,1.15,0],h:2.5},actors:[{id:'boy',at:[2.0,.6],face:'shock',pose:'cheeks',yaw:-10,scale:1.45}],props:[{name:'wildschwein',at:[3.3,-1.2],scale:1.7}],text:['ALLES','WURDE WAHR'],fx:'focus'},
 {set:'room.bedroom',time:'night',cam:{on:[0,.9,0],h:2.1},actors:[{id:'boy',at:[.95,.7],face:'happy',pose:'cheer'}],props:[{name:'chest',at:[1.9,.3],open:1,scale:1.3}],text:['NOCH EINE','LÜGE'],fx:'sparkle'}]};
