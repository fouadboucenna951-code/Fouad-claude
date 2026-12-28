// Shared cast, props, numbers and helpers for "What If You Could See Everyone's Last Goodbye?"
import{oval,box,line,poly,at,cel,PAL,INK,HOLDS,ctx}from'/engine/rig.js'
import{S,W,LENGTH}from'./timing.js'
export{S,W,LENGTH}
const G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
export const cast={
 you:{base:'hero',scale:.8},
 youOld:{base:'hero',scale:.8,wrinkles:true,tache:true,hairC:['#f2f0f4','#cfccd6']},samOld:{base:'hero',topC:'teal',pant:'brown',hair:'curly',hairC:['#f2f0f4','#cfccd6'],wrinkles:true,scale:.8},
 samB:{base:'hero',topC:'teal',pant:'brown',hair:'spiky',hairC:['#e2703a','#b34f22'],scale:.8},
 sam:{base:'hero',topC:'teal',pant:'brown',hair:'curly',hairC:['#e2703a','#b34f22'],scale:.8},
 enemy:{base:'boy',top:'tee',topC:'purple',pant:'dark',hair:'spiky',hairC:['#2b2c38','#1b1c26'],scale:.82},
 mum:{base:'woman'},dad:{base:'man'},
 teacher:{base:'woman',topC:'green',hair:'long',hairC:['#2b2c38','#1b1c26'],glasses:true,clip:false},
 baker:{base:'man',top:'coat',topC:'white',pant:'dark',hat:'beanie',hatC:'white',tache:true,hair:'none'},
 vil:{base:'man',top:'cardigan',topC:'green',hair:'curly',hairC:['#2b2c38','#1b1c26'],tache:false,beard:true},
 vil2:{base:'woman',topC:'teal',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},
 uncle:{base:'man',top:'tee',topC:'orange',hat:'cap',hatC:'navy',tache:true},
 stranger:{base:'woman',topC:'yellow',hair:'long',hairC:['#7a4a2a','#56321a'],clip:false},
 st1:{base:'man',top:'suit',topC:'grey',hair:'short'},st2:{base:'woman',topC:'navy',hair:'bun'},st3:{base:'man',top:'coat',topC:'dark',tache:false,glasses:true},
 oldman:{base:'postman',top:'coat',topC:'brown',hat:'straw',hairC:['#f2f0f4','#cfccd6'],wrinkles:true,strap:false}};
const KH={baker:.05,postman:.07,oldman:.1,uncle:.03};
const kite=(h)=>{const f=(P,a,b)=>poly(P,a,b);if(h!=1)f([[0,-300],[-190,-120],[0,170]],'#e4302f','#b3242c');if(h!=-1)f([[0,-300],[190,-120],[0,170]],'#f3bd32','#c98f1c');if(h!=1)line([0,-120,-186,-120],8);if(h!=-1)line([0,-120,186,-120],8);line([0,-300,0,170],10);if(h!=1)for(let i=0;i<3;i++)oval(-70+i*10,-200+i*70,14,14,'#fff','#ddd3e2',0,4);};
const pear=(b)=>{oval(0,0,46,42,'#b7d24a','#8fae2e');oval(0,-44,27,34,'#b7d24a','#8fae2e');oval(0,-20,30,30,'#b7d24a','#b7d24a',0,0);line([0,-74,8,-100],9);if(b)oval(38,-22,24,28,'#fbf6da','#e8dfb0',0,5);};
export const props={
 chicken:(o,t)=>{const k=Math.sin(t*(o.fast?16:5))*4;for(const s of[-1,1])line([s*22,-46,s*24,-4,s*44,-2],9,'#e08a2a');oval(-10,-108+k,92,70,'#fffaf0','#ddd3e2');poly([[-86,-130+k],[-140,-196+k],[-118,-120+k],[-148,-130+k],[-90,-90+k]],'#fffaf0','#ddd3e2');oval(60,-186+k,44,46,'#fffaf0','#ddd3e2');for(let i=0;i<3;i++)oval(36+i*24,-234+k+(i==1?-8:0),14,18,'#e4302f','#b3242c',0,5);poly([[98,-192+k],[136,-178+k],[98,-168+k]],'#f3a52c','#c97a1a',2,-2,6);oval(86,-150+k,10,16,'#e4302f','#b3242c',0,4);
  if(o.worried){oval(62,-194+k,17,20,'#fff','#fff',0,5);oval(66,-190+k,7,9,INK,INK,0,0);line([44,-222+k,76,-232+k],6);oval(28,-210+k,7,12,'#8fd0f4','#5fb0ea',0,3);}else{oval(66,-194+k,8,10,INK,INK,0,0);}oval(-20,-104+k,46,32,'#efe6f2','#cfc4d8',.2,6);},
 cat:(o,t)=>{const C=o.dark?['#4a4a6a','#34344e']:['#8d93a3','#6a7080'],k=Math.sin(t*3)*3;line([90,-30,180,-60,150+Math.sin(t*4)*20,-170],34,INK);line([90,-30,180,-60,150+Math.sin(t*4)*20,-170],20,C[0]);oval(0,-90,105,95,...C);for(const s of[-1,1]){oval(s*46,-14,34,20,...C);poly([[s*88,-240+k],[s*86,-330+k],[s*22,-280+k]],...C);}oval(0,-218+k,104,82,...C);for(const s of[-1,1]){oval(s*42,-226+k,24,o.angry?18:24,'#ffe26b','#e0b33a',0,5);oval(s*42,-226+k,7,17,INK,INK,0,0);if(o.angry)line([s*76,-266+k,s*16,-244+k],10);for(let i=0;i<2;i++)line([s*66,-196+i*14+k,s*134,-204+i*24+k],4);}poly([[-10,-200+k],[10,-200+k],[0,-188+k]],'#f08fb0','#cf6b8f',1,-1,4);if(o.angry){oval(0,-168+k,26,16,'#7a2740','#5a1a30',0,6);}else line([-18,-178+k,0,-168+k,18,-178+k],6);},
 puddle:o=>{const w=o.w||260;oval(0,0,w,w*.2,'#7cc4ee','#4f9fd4',0,6);oval(-w*.3,-w*.04,w*.2,w*.03,'#d6f0ff','#d6f0ff',0,0);},
 drops:(o,t)=>{const u=t-o.T0-(o.t0||0);for(let i=0;i<12;i++){const a=-Math.PI*(i+.5)/12,v=520+(i*97%240),x=Math.cos(a)*v*u,y=Math.sin(a)*v*u*1.5+1500*u*u;if(y<60)oval(x,y,13,18,'#7cc4ee','#4f9fd4',0,5);}},
 bench:o=>{for(const s of[-1,1]){box(s*250-16,-430,32,430,6,'#3a3b45','#26272e');}for(let i=0;i<3;i++)box(-330,-440+i*62,660,46,10,'#b57a45','#8d5a2f');box(-340,-232,680,44,10,'#c78d56','#8d5a2f');},
 kite:o=>kite(o.half||0),
 kiteFly:(o,t)=>{at(0,0,Math.sin(t*4)*.25,()=>{line([0,170,30+Math.sin(t*5)*30,260,-20,350,30,430],9);kite(0);});},
 basket:o=>{poly([[-190,-300],[190,-300],[150,0],[-150,0]],'#d8b27a','#b0884e');for(let i=1;i<4;i++)line([-182+i*8,-300+i*76,182-i*8,-300+i*76],6);for(let i=-2;i<3;i++)line([i*64,-292,i*54,-6],5);box(-204,-326,408,42,18,'#e6c68f','#b0884e');if(o.cloth!==0){oval(-110,-330,70,34,'#fff','#ddd3e2');oval(100,-334,80,36,'#7cc4ee','#4f9fd4');}},
 cow:(o,t)=>{const k=Math.sin(t*2)*4;for(const x of[-210,-140,130,200])box(x-22,-190,44,190,10,'#fffaf0','#ddd3e2');line([-270,-400,-330,-330,-320+Math.sin(t*3)*20,-220],16);box(-280,-440,560,280,110,'#fffaf0','#ddd3e2');oval(-120,-350,80,60,'#3a3b45','#26272e',.3,5);oval(90,-280,90,56,'#3a3b45','#26272e',-.2,5);oval(330,-450+k,100,90,'#fffaf0','#ddd3e2');for(const s of[-1,1]){line([330+s*60,-530+k,330+s*84,-580+k],16);oval(330+s*112,-480+k,40,22,'#3a3b45','#26272e',s*.3,5);oval(330+s*36,-470+k,11,15,INK,INK,0,0);}oval(330,-406+k,76,44,'#f6b8c4','#d98fa0');for(const s of[-1,1])oval(330+s*28,-408+k,8,10,INK,INK,0,0);},
 curtainPile:o=>{oval(-60,-40,260,80,'#e4302f','#a91f24');oval(130,-30,180,60,'#e4302f','#a91f24');line([-200,-60,-60,-20,60,-70],7,'#a91f24');line([80,-60,180,-20],7,'#a91f24');line([-330,-14,330,-60],22);line([-330,-14,330,-60],10,'#8a5a36');},
 frog:(o,t)=>{const k=Math.abs(Math.sin(t*3))*6;oval(0,-40,74,46+k*.5,'#7ac052','#549238');for(const s of[-1,1]){oval(s*66,-14,36,18,'#7ac052','#549238');oval(s*36,-92-k,24,24,'#fff','#e6e6e6');oval(s*36,-92-k,9,12,INK,INK,0,0);}line([-36,-44,0,-30,36,-44],7);},
 cupboard:o=>{box(-230,-820,460,820,14,'#8a5a36','#65402a');if(o.open){box(-200,-786,400,756,8,'#2a2036','#1d1628');poly([[-200,-786],[-330,-830],[-330,20],[-200,-30]],'#b57a45','#8d5a2f');}else for(const s of[-1,1]){box(s<0?-200:6,-786,194,756,8,'#b57a45','#8d5a2f');oval(s*30,-400,14,14,'#f3bd32','#c98f1c');}},
 truck:(o,t)=>{const b=Math.sin(t*30)*(o.moving?3:o.idle?1.5:0),C=['#f6c52f','#cf9a16'];at(0,b,0,()=>{box(-900,-1130,1230,980,30,...C,14,-14);if(o.open){box(-884,-1090,150,900,6,'#2a2036','#1d1628');}line([-860,-1000,300,-1000],10,C[1]);line([-860,-300,300,-300],10,C[1]);poly([[330,-820],[600,-820],[720,-500],[800,-460],[800,-150],[330,-150]],...C);poly([[400,-760],[570,-760],[660,-500],[400,-500]],'#bfe6fa','#8cc6e6');box(420,-440,80,20,8,'#3a3b45','#26272e');box(-900,-170,1710,60,10,'#3a3b45','#26272e');oval(782,-330,24,34,'#fff6c8','#f3bd32');});for(const x of[-560,-300,560]){oval(x,-110,116,116,'#3a3b45','#26272e');oval(x,-110,52,52,'#c9ced8','#9aa1b0');}},
 tower:o=>{const w=o.w||620,h=o.h||2600,C=[['#8d93a3','#717788'],['#a2a6b3','#858a99'],['#777d8f','#5f6576']][o.k||0];box(-w/2,-h,w,h,4,...C);for(let y=0;y<Math.floor((h-300)/230);y++)for(let x=0;x<4;x++)box(-w/2+44+x*(w-60)/4,-h+90+y*230,(w-60)/4-34,130,4,(x*7+y*5+(o.k||0))%6==0?'#ffe9a8':'#c5cedd','#9aa5ba',4,-4,5);box(-60,-190,120,190,4,'#4a4f60','#383c4b');},
 bucketHead:o=>{poly([[-150,0],[150,0],[112,-250],[-112,-250]],'#b57a45','#8d5a2f');line([-143,-50,143,-50],16,'#59607a');line([-120,-200,120,-200],16,'#59607a');},
 watch:(o,t)=>{box(-26,-190,52,190,12,'#8a5a36','#65402a');oval(0,-95,64,64,'#f3bd32','#c98f1c');oval(0,-95,46,46,'#fffdf5','#e6d7ea',0,5);line([0,-95,0,-126],7);line([0,-95,22,-84],7);},
 greenCake:(o,t)=>{const A=o.fresh?['#f9bccf','#e08fae','#fff','#e6d7ea']:['#9cc26a','#76994a','#c9dd9a','#a3bb72'];oval(0,0,210,30,'#fff','#ddd3e2');box(-150,-150,300,150,20,A[0],A[1]);box(-150,-170,300,60,26,A[2],A[3]);oval(0,-186,24,24,'#e4302f','#b3242c');if(!o.fresh){for(let i=0;i<7;i++)oval(-120+i*40,-60-(i*37%60),14,10,'#5f8a3a','#4a6e2c',0,3);for(let i=0;i<3;i++){const a=t*3+i*2;oval(Math.cos(a)*200,-200+Math.sin(a*1.7)*60,8,7,INK,INK,0,0);}for(let i=-1;i<2;i++)line([i*90,-210,i*90+Math.sin(t*3+i)*24,-260,i*90,-310],9,'#a9cf6a');}},
 coatFlat:o=>{for(const s of[-1,1])poly([[s*70,-280],[s*170,-110],[s*120,-86],[s*60,-170]],'#4a7fc0','#355f94');poly([[-84,-290],[84,-290],[106,0],[-106,0]],'#4a7fc0','#355f94');line([0,-280,0,-6],6);for(let i=0;i<3;i++)oval(20,-210+i*70,11,11,'#fff','#ddd',0,4);},
 busGlass:o=>{box(-2400,-1000,4800,900,0,'#bfe6fa','#a6d6ef');box(-560,-560,1120,560,60,'#4a6fa5','#3a5a8a');},
 busWin:o=>{const c=ctx(),q=()=>{c.beginPath();c.rect(-2400,-1010,4800,1010);for(const x of[-1,0,1])c.roundRect(x*760-330,-935,660,560,40);};q();c.fillStyle='#f6c52f';c.fill('evenodd');c.lineWidth=12;c.strokeStyle=INK;c.stroke();line([-2400,-250,2400,-250],16,'#cf9a16');},
 noteBig:o=>{box(-230,-400,460,400,14,'#fff6da','#e9d6a4');const c=ctx();c.fillStyle=INK;c.textAlign='center';c.font='66px "Lilita One"';['Did I do','something','wrong?'].forEach((q,i)=>c.fillText(q,0,-285+i*88));},
 truckWin:o=>{box(-900,-360,1800,900,0,'#f6c52f','#cf9a16');box(-900,-1400,1800,560,0,'#f6c52f','#cf9a16');for(const s of[-1,1])box(s*700-250,-1400,500,1900,0,'#f6c52f','#cf9a16');line([-450,-360,450,-360,450,-840,-450,-840,-450,-360],12);},
 bike:o=>{for(const s of[-1,1]){oval(s*210,-130,128,128,'#fff0','#fff0',0,22);oval(s*210,-130,18,18,'#c9ced8','#9aa1b0',0,5);}line([-210,-130,-90,-330,150,-330,20,-130,-210,-130],24);line([-210,-130,-90,-330,150,-330,20,-130,-210,-130],12,'#3f8fd6');line([20,-130,-110,-380],20);line([210,-130,140,-420,80,-430],22);line([210,-130,140,-420],10,'#3f8fd6');box(-170,-400,120,30,14,'#3a3b45','#26272e');},
 puddleF:(o,t)=>{for(const s of[-1,1])for(let i=0;i<3;i++)oval(s*(150+i*70),-20-Math.abs(Math.sin(t*6+i))*60,14,20,'#7cc4ee','#4f9fd4',0,5);oval(0,0,250,46,'#7cc4ee','#4f9fd4',0,0);},
 spoonP:o=>holds.spoon(o),
 boxFront:o=>{box(-200,-210,400,210,8,'#d2a063','#b07f45');poly([[-200,-210],[-290,-160],[-280,-130],[-200,-180]],'#e0b57d','#b98a50');poly([[200,-210],[290,-160],[280,-130],[200,-180]],'#e0b57d','#b98a50');box(-24,-210,48,60,2,'#ecd29c','#d9b877',2,-2,5);},
 candle1:(o,t)=>{G(0,-40,150,'255,190,90',.5);},
 pic:o=>{box(-120,-170,240,170,6,'#8a5a36','#65402a');box(-98,-148,196,126,4,'#fff6da','#e9d6a4',2,-2,4);poly([[-80,-34],[-20,-110],[20,-60],[50,-90],[84,-34]],'#4b8d9c','#36707d',2,-2,4);},
 ghostRect:o=>{const c=ctx();c.fillStyle='rgba(255,255,255,.28)';c.fillRect(-110,-160,220,160);oval(0,-176,7,7,'#59607a','#454b62',0,3);}};
export const holds={
 lantern:(o,t)=>{G(0,40,420,'255,214,110',o.off?0:.55);line([0,-20,0,-40],8);const c=ctx();c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.arc(0,0,36,Math.PI,0);c.stroke();box(-46,0,92,18,6,'#3a3b45','#26272e',2,-2,6);box(-40,18,80,84,6,o.off?'#59607a':'#ffe08a',o.off?'#454b62':'#f3b93c',4,-4,7);if(!o.off)oval(0,66,13,24,'#f28a2e','#e4502f',0,4);box(-48,100,96,20,6,'#3a3b45','#26272e',2,-2,6);},
 cakeH:o=>at(0,30,0,()=>{box(-90,-76,180,76,14,'#f9bccf','#e08fae');box(-90,-86,180,32,14,'#fff','#e6d7ea');oval(0,-104,16,16,'#e4302f','#b3242c',0,5);}),
 pear:o=>at(0,-20,.15,()=>pear(o.b),1.1),
 bun:o=>{oval(0,-20,62,42,'#e0a04a','#b8742a');line([-28,-40,0,-46,28,-40],7,'#f6d79a');},
 spoon:o=>{line([0,50,0,-90],20);line([0,50,0,-90],9,'#dfe5ee');oval(0,-126,32,44,'#dfe5ee','#aab3c4');},
 kiteL:o=>at(120,20,o.r??.1,()=>kite(-1),o.k||.62),kiteR:o=>at(0,20,o.r??-.1,()=>kite(1),o.k||.62),
 spool:o=>{box(-50,-60,100,110,10,'#fffdf5','#ddd3e2');for(let i=0;i<4;i++)line([-46,-40+i*24,46,-32+i*24],5,'#8a6d9a');box(-66,-78,132,24,8,'#b57a45','#8d5a2f');box(-66,42,132,24,8,'#b57a45','#8d5a2f');line([50,30,110,70,90,130],5);},
 tin:o=>{box(-100,-96,200,100,12,'#7cc4ee','#4f9fd4');box(-108,-118,216,36,12,'#dfe5ee','#aab3c4');oval(0,-124,14,10,'#f3bd32','#c98f1c',0,4);},
 chickenH:(o,t)=>at(0,60,0,()=>props.chicken({},t),.9),
 frogH:(o,t)=>at(0,10,0,()=>props.frog({},t),.8),
 watchH:(o,t)=>at(0,60,0,()=>props.watch({},t),.8),
 pen:o=>{line([-20,40,40,-70],18);line([-20,40,40,-70],8,'#f3bd32');},
 suitcaseH:o=>{HOLDS.bag(o);}};
export const poses={
 offer:s=>({l:{x:96,y:-430,kind:'open',r:-.2},r:{x:196,y:-440,kind:'fist',r:-.4}}),
 guard:s=>({l:{x:40,y:-360,kind:'fist',r:0},r:{x:120,y:-470,kind:'fist',r:-.6}}),
 bang:(s,t)=>({l:{x:-120,y:-300,kind:'fist',r:0},r:{x:170+Math.sin(t*22)*40,y:-560,kind:'fist',r:-.2}}),
 eat:(s,t)=>({l:{x:-100,y:-320,kind:'fist',r:0},r:{x:52,y:-478+Math.sin(t*5)*12,kind:'fist',r:-.1,front:1}}),
 sweepP:(s,t)=>({l:{x:20+Math.sin(t*6)*40,y:-420,kind:'fist',r:0},r:{x:90+Math.sin(t*6)*60,y:-330,kind:'fist',r:0}}),
 write:(s,t)=>({l:{x:20,y:-400,kind:'open',r:0},r:{x:80+Math.sin(t*14)*16,y:-410,kind:'fist',r:0}}),
 look1:s=>({l:{x:-40,y:-430,kind:'open',r:0},r:{x:60,y:-440,kind:'open',r:-.3}})};
// ---- sets
const T3=(K)=>K;
export const sets={city:(K,o)=>{K.ground('#a3a7b4');return{sky:true};}};
export const KT={name:'room.kitchen'},LV={name:'room.living',bare:true},HALL={name:'room.living',bare:true,wall:'#e3c59b',winX:.12},BED={name:'room.bedroom'},SHOP={name:'room.shop',bare:true},CL={name:'room.classroom',board:'7 x 8 = ?'},Y='yard',R='road',ME={name:'meadow',seed:5},CITY='city',N='night',V=(a,b)=>({name:'void',bg:[a,b]}),DARK=V('#1d1a3c','#07060f'),BLUE=V('#5a5f96','#2a2750'),WARM=V('#f3cf8e','#c98a4a'),PINK=V('#f3b6b0','#c4707a');
export const p=(name,x,z,ex={})=>({name,at:[x,z],...ex});
export const a=(id,x,z,face,pose,yaw=0,ex={})=>({id,at:[x,z],face,...(pose?{pose}:{}),yaw,...ex});
export const walk=(id,path,face,ex={})=>({id,path,face,...ex});
const SZ={wide:4.3,full:2.5,medium:1.42,close:.98,ecu:.56},KID={you:.84,sam:.84,samB:.84,enemy:.86};
export const c=(on,size,ex={})=>({on,size,h:SZ[size]*(KID[on]||1),...ex});
export const s=(i,set,cam,actors=[],x={})=>[i,{set,cam,actors,...x}];
export const city=(x0=0)=>[-3,-2,-1,0,1,2,3].map((i)=>p('tower',i*2.7+x0,-6-(i&1),{k:(i+9)%3,h:2300+((i*i*317)%1300),w:1050,scale:1.15,shadow:false}));
export const bench=(x=0,z=0)=>p('bench',x,z-.12);
// ---- overlays
export const dim=k=>(g,{W:w,H:h})=>{g.fillStyle=`rgba(10,8,34,${k})`;g.fillRect(0,0,w,h);};
export const eyes=L=>(g,{u,t,W:w,H:h})=>{for(const[x,y,s=1,look=0,t0=0]of L){if(u<t0)continue;const bl=((t*.4+x*3)%1)<.05?.1:1;for(const k of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(x*w+k*44*s,y*h,32*s,40*s*bl,0,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.ellipse(x*w+k*44*s+look*12*s,y*h,15*s,20*s*bl,0,0,7);g.fill();}}};
export const both=(...f)=>(g,o)=>f.forEach(x=>x(g,o));
const E=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
// window seen from inside; keys [time, how open 0..1]
export const win=(...ks)=>(g,{u,W:w,H:h,t})=>{let i=0;while(i<ks.length-1&&u>=ks[i+1][0])i++;const A=ks[Math.max(0,i-1)][1],B=ks[i][1],k=i?A+(B-A)*E((u-ks[i][0])/.35):B;
 g.lineWidth=12;g.strokeStyle=INK;g.fillStyle='#fff';for(const[x,y,ww,hh]of[[0,0,w,46],[0,h-110,w,110],[w/2-17,40,34,h-140]]){g.fillRect(x,y,ww,hh);g.strokeRect(x,y,ww,hh);}
 for(const d of[-1,1]){const ww=w*(.52-.36*k),x0=d<0?0:w-ww;g.fillStyle='#e4302f';g.beginPath();g.moveTo(d<0?0:w,-10);const e=d<0?ww:w-ww;g.lineTo(e,-10);for(let y=0;y<=10;y++)g.lineTo(e+Math.sin(y*.9+t*2)*7,y*h/10);g.lineTo(d<0?0:w,h+10);g.closePath();g.fill();g.lineWidth=12;g.stroke();g.lineWidth=9;g.strokeStyle='#a91f24';for(let f=1;f<5;f++){const x=x0+ww*f/5;g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.sin(t*2+f)*5,h);g.stroke();}g.strokeStyle=INK;}};
// number text
const col=v=>v=='0'?['#c3cbe0','rgba(150,170,230,.5)']:v=='1'?['#ffb13d','rgba(255,140,40,.65)']:['#fff2a8','rgba(255,214,90,.5)'];
export const drawNum=(g,v,x,y,px,rot=0,k=1,cl)=>{const[f,gl]=col(cl||v);g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`${px}px "Lilita One"`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor=gl;g.shadowBlur=px*.6;g.lineWidth=px*.2;g.strokeStyle=INK;g.strokeText(v,0,0);g.shadowBlur=0;g.fillStyle=f;g.fillText(v,0,0);g.restore();};
const LONG='204816395527184630291745860392715508';
// a very long number along a path of screen fractions
export const longNum=(P,px=84,ex={})=>(g,{u,t,W:w,H:h})=>{const Q=P.map(([x,y])=>[x*w,y*h]),n=[];let d=0;const pt=q=>{let r=q;for(let i=0;i<Q.length-1;i++){const l=Math.hypot(Q[i+1][0]-Q[i][0],Q[i+1][1]-Q[i][1]);if(r<=l||i==Q.length-2){const k=r/l;return[Q[i][0]+(Q[i+1][0]-Q[i][0])*k,Q[i][1]+(Q[i+1][1]-Q[i][1])*k,Math.atan2(Q[i+1][1]-Q[i][1],Q[i+1][0]-Q[i][0])];}r-=l;}};let L=0;for(let i=0;i<Q.length-1;i++)L+=Math.hypot(Q[i+1][0]-Q[i][0],Q[i+1][1]-Q[i][1]);const st=px*.6,m=Math.floor(L/st),sh=ex.grow?Math.floor(m*E(u/ex.grow)):m;for(let i=0;i<sh;i++){const[x,y,r]=pt((i+.5)*st);drawNum(g,LONG[i%LONG.length],x,y+Math.sin(t*2+i*.4)*4,px,r,1,'9');}};
export const bigNum=(ks,px=420,x=.5,y=.48)=>(g,{u,t,W:w,H:h})=>{const[v,k]=val(ks,u);if(v!=null)drawNum(g,v,w*x,h*y+Math.sin(t*2)*8,px,0,k);};
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,',');
// num: '912' or [[t,'2,406'],[t,'2,405'],[t,from,to,dur]]
const val=(n,u)=>{if(typeof n=='string')return[n,1];let q=null;for(const e of n)if(u>=e[0])q=e;if(!q)return[null,1];if(q.length>3)return[fmt(q[1]+(q[2]-q[1])*Math.min(1,(u-q[0])/q[3])**2),1.12+Math.sin(u*40)*.03];const a=u-q[0];return[q[1],q[0]>0?1+.55*Math.max(0,1-a/.3):1];};
const pos=(o,u)=>{const P=o.path;if(!P)return[o.at[0],o.y||0,o.at[1]];let i=0;while(i<P.length-2&&u>=P[i+1][0])i++;const A=P[i],B=P[i+1]||A,k=B==A?0:Math.max(0,Math.min(1,(u-A[0])/(B[0]-A[0])));return[A[1]+(B[1]-A[1])*k,(A[3]??o.y??0)+((B[3]??o.y??0)-(A[3]??o.y??0))*k,A[2]+(B[2]-A[2])*k];};
const nums=L=>(g,{u,t,scr,H:h})=>{for(const o of L){const[v,k]=val(o.num,u);if(v==null)continue;const ch=cast[o.char||o.id],hh=o.nh??((1.62*(o.scale||1)*((ch&&ch.scale)||1))+(KH[o.id]||0)-(o.sit?.12:0)-(o.floor?.5:0)),[x,y,z]=pos(o,u),q=scr(x,y+hh,z),r=scr(x,y+hh+1,z),m=q.y-r.y,px=Math.max(46,Math.min(170,m*(o.ns||.21)));drawNum(g,v,q.x+(o.ndx||0)*m,Math.max(px*.62,q.y-px*.62-m*.03+Math.sin(t*2.4+x*3)*m*.012),px,0,k);}};
// ---- timeline builder: s(sentence,...) cuts just before that sentence; w:'word' cuts on a word inside it; dt nudges
const snap=x=>Math.round(x*25)/25,nz=q=>q.toLowerCase().replace(/[^a-z0-9]/g,'');
export function build(list){const out=list.map(([i,o])=>{let t=S[i][0];if(o.w){const e=(S[i+1]?.[0]??LENGTH),q=W.find(w=>w[0]>=t-.05&&w[0]<e&&nz(w[2]).startsWith(nz(o.w)));if(!q)throw Error('no word '+o.w+' in sentence '+i);t=q[0];}return{...o,t:i==0&&!o.w?0:snap(t-.08+(o.dt||0)),si:i};});
 return out.map((q,k)=>{const e=out[k+1]?.t??LENGTH,nm=[...(q.actors||[]),...(q.props||[])].filter(x=>x.num);let cam=q.cam;const A=typeof cam.on=='string'&&nm.find(x=>x.id==cam.on);if(A&&['full','medium','close'].includes(cam.size)){const f={full:[1.06,.12],medium:[1.12,.13],close:[1.32,.15]}[cam.size];cam={...cam,h:cam.h*f[0],dy:(cam.dy||0)+f[1]};}
  const d=[q.draw,nm.length&&nums(nm)].filter(Boolean);return{...q,cam,...(d.length?{draw:both(...d)}:{}),vo:q.vo??W.filter(w=>w[0]>=q.t-.02&&w[0]<e-.02).map(w=>w[2]).join(' ')};});}
