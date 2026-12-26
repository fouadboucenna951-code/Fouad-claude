// Shared cast, props, sets and helpers for "What If Your Grandma Secretly Trained You?"
import{oval,box,line,poly,at,cel,PAL,INK,HOLDS,ctx}from'/engine/rig.js'
import{S,W,LENGTH}from'./timing.js'
export{S,W,LENGTH}
const TAU=6.2832,G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
export const cast={
 kid:{base:'hero',scale:.68},teen:{base:'hero',scale:.84},
 lost:{base:'boy',top:'tee',topC:'teal',pant:'brown',hair:'bowl',hairC:['#7a4a2a','#56321a'],scale:.68},
 lostc:{base:'boy',top:'coat',topC:'red',pant:'brown',hair:'bowl',hairC:['#7a4a2a','#56321a'],scale:.68},
 brother:{base:'boy',top:'cardigan',topC:'teal',pant:'brown',hair:'bowl',hairC:['#7a4a2a','#56321a'],scale:.7},
 girl:{base:'grandma',hairC:['#7a4a2a','#56321a'],glasses:false,wrinkles:false,topC:'coral',scale:.62},
 mum0:{base:'grandma',hairC:['#7a4a2a','#56321a'],glasses:false,wrinkles:false,scale:.95},
 baker:{base:'man',top:'coat',topC:'white',pant:'dark',hat:'beanie',hatC:'white',tache:true,hair:'none'},
 vil:{base:'man',top:'cardigan',topC:'green',hair:'curly',hairC:['#2b2c38','#1b1c26'],tache:false,beard:true},
 vil2:{base:'woman',topC:'teal',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},
 oldman:{base:'postman',topC:'navy',hairC:['#c9c6cf','#a5a2ad'],wrinkles:true},
 oldman2:{base:'postman',topC:'brown',hairC:['#f2f0f4','#cfccd6'],wrinkles:true,glasses:true}};
const bowl=(x,y,full)=>{oval(x,y,78,20,'#fff','#ddd3e2',0,6);oval(x,y-2,50,11,full?'#e58a3a':'#f4eef7',full?'#c56a1b':'#ddd3e2',0,4);};
const loaf=(x,y,s=1)=>at(x,y,0,()=>{oval(0,-52,150,60,'#dd9a3c','#b8742a');for(let i=-1;i<2;i++)line([i*66-18,-84,i*66+16,-52],11,'#f6d79a');},s);
const coat=(o)=>{const R=PAL.red;for(const s of[-1,1])poly([[s*80,-300],[s*190,-120],[s*140,-92],[s*70,-190]],R[0],R[1]);poly([[-92,-310],[92,-310],[122,0],[-122,0]],R[0],R[1]);poly([[-70,-322],[70,-322],[34,-262],[-34,-262]],'#f6e7c6','#d9c08a');line([0,-258,0,-6],6);for(let i=0;i<3;i++)if(!(o.miss&&i==2))oval(24,-210+i*70,14,14,'#f3bd32','#c98f1c',0,5);if(o.patch){box(-88,-96,58,58,4,'#ea5a50','#c23f3f',2,-2,5);for(let i=0;i<4;i++)line([-96,-90+i*15,-82,-86+i*15],4);}};
export const props={
 dinner:(o,t)=>{const w=o.w||720;for(const s of[-1,1])box(s*(w/2-50)-17,-270,34,270,6,'#b57a45','#8d5a2f');box(-w/2,-304,w,46,12,'#b57a45','#8d5a2f');poly([[-w/2+36,-316],[w/2-36,-316],[w/2+8,-292],[-w/2-8,-292]],'#e9c08d','#c99762',4,-4,6);
  if(o.plates!==0){bowl(-w/2+110,-306,o.full!==0);if((o.plates||3)>1)bowl(w/2-110,-306,o.full!==0);if((o.plates||3)>2)bowl(0,-306,o.full3);}if(o.loaf)loaf(o.lx||150,-314,.55);if(o.full!==0&&o.plates!==0)for(const s of[-1,1])for(let i=0;i<2;i++){const c=ctx();c.globalAlpha=.4;line([s*(w/2-110)+i*22-10,-330,s*(w/2-110)+i*22-22+Math.sin(t*3+i)*8,-360,s*(w/2-110)+i*22-10,-392],7,'#fff');c.globalAlpha=1;}},
 plateBig:(o,t)=>{oval(0,0,300,70,'#fff','#d7cde0');oval(0,-6,205,42,o.full?'#e58a3a':'#f4eef7',o.full?'#c56a1b':'#d7cde0');},
 loaf:o=>{loaf(0,0,1);},
 steam:(o,t)=>{const c=ctx();c.globalAlpha=.55;for(let i=-1;i<2;i++)line([i*70,0,i*70+Math.sin(t*3+i)*34,-70,i*70,-150],12,'#fff');c.globalAlpha=1;},
 pot:(o,t)=>{box(-130,-190,260,190,36,'#5c6478','#3e4558');box(-150,-206,300,30,12,'#7b849a','#5c6478');for(const s of[-1,1])line([s*132,-140,s*176,-140,s*176,-100],20,INK);},
 chicken:(o,t)=>{const k=Math.sin(t*(o.fast?16:5))*4;for(const s of[-1,1])line([s*22,-46,s*24,-4,s*44,-2],9,'#e08a2a');oval(-10,-108+k,92,70,'#fffaf0','#ddd3e2');poly([[-86,-130+k],[-140,-196+k],[-118,-120+k],[-148,-130+k],[-90,-90+k]],'#fffaf0','#ddd3e2');oval(60,-186+k,44,46,'#fffaf0','#ddd3e2');for(let i=0;i<3;i++)oval(36+i*24,-234+k+(i==1?-8:0),14,18,'#e4302f','#b3242c',0,5);poly([[98,-192+k],[136,-178+k],[98,-168+k]],'#f3a52c','#c97a1a',2,-2,6);oval(86,-150+k,10,16,'#e4302f','#b3242c',0,4);
  if(o.worried){oval(62,-194+k,17,20,'#fff','#fff',0,5);oval(66,-190+k,7,9,INK,INK,0,0);line([44,-222+k,76,-232+k],6);oval(28,-210+k,7,12,'#8fd0f4','#5fb0ea',0,3);}else{oval(66,-194+k,8,10,INK,INK,0,0);}oval(-20,-104+k,46,32,'#efe6f2','#cfc4d8',.2,6);},
 cat:(o,t)=>{const C=o.dark?['#4a4a6a','#34344e']:['#8d93a3','#6a7080'],k=Math.sin(t*3)*3;line([90,-30,180,-60,150+Math.sin(t*4)*20,-170],34,INK);line([90,-30,180,-60,150+Math.sin(t*4)*20,-170],20,C[0]);oval(0,-90,105,95,...C);for(const s of[-1,1]){oval(s*46,-14,34,20,...C);poly([[s*88,-240+k],[s*86,-330+k],[s*22,-280+k]],...C);}oval(0,-218+k,104,82,...C);for(const s of[-1,1]){oval(s*42,-226+k,24,o.angry?18:24,'#ffe26b','#e0b33a',0,5);oval(s*42,-226+k,7,17,INK,INK,0,0);if(o.angry)line([s*76,-266+k,s*16,-244+k],10);for(let i=0;i<2;i++)line([s*66,-196+i*14+k,s*134,-204+i*24+k],4);}poly([[-10,-200+k],[10,-200+k],[0,-188+k]],'#f08fb0','#cf6b8f',1,-1,4);if(o.angry){oval(0,-168+k,26,16,'#7a2740','#5a1a30',0,6);}else line([-18,-178+k,0,-168+k,18,-178+k],6);},
 puddle:o=>{const w=o.w||260;oval(0,0,w,w*.2,'#7cc4ee','#4f9fd4',0,6);oval(-w*.3,-w*.04,w*.2,w*.03,'#d6f0ff','#d6f0ff',0,0);},
 drops:(o,t)=>{const u=t-o.T0-(o.t0||0);for(let i=0;i<12;i++){const a=-Math.PI*(i+.5)/12,v=520+(i*97%240),x=Math.cos(a)*v*u,y=Math.sin(a)*v*u*1.5+1500*u*u;if(y<60)oval(x,y,13,18,'#7cc4ee','#4f9fd4',0,5);}},
 stairs:o=>{const n=o.n||8,w=o.w||150,h=o.h||98;for(let i=n-1;i>=0;i--)box((i-n/2)*w,-(i+1)*h,(n-i)*w+30,(i+1)*h,3,i%2?'#a9713f':'#b57a45','#7d4f2b',6,-6,7);for(let i=0;i<=n;i+=2)line([(i-n/2)*w,-(Math.min(n,i+1))*h-0,(i-n/2)*w,-(Math.min(n,i+1))*h-250],16);line([(-n/2)*w,-h-250,(n/2)*w,-(n+.6)*h-250],30);line([(-n/2)*w,-h-250,(n/2)*w,-(n+.6)*h-250],16,'#8a5a36');},
 coat:o=>coat(o),
 coatHang:o=>{line([0,-420,0,-322],8);coat(o);},
 trunk:o=>{box(-190,-330,380,130,40,'#8a5a36','#65402a');box(-160,-214,320,60,10,'#3a2438','#2a1828',4,-4,6);if(o.coat){box(-128,-236,256,64,20,...PAL.red.slice(0,2));oval(0,-210,12,12,'#f3bd32','#c98f1c',0,4);oval(50,-210,12,12,'#f3bd32','#c98f1c',0,4);}box(-190,-176,380,176,14,'#b57a45','#8d5a2f');for(const s of[-1,1])box(s*130-14,-176,28,176,4,'#f3bd32','#c98f1c',3,-3,6);box(-26,-150,52,56,8,'#f3bd32','#c98f1c');},
 lanternP:(o,t)=>{HOLDS.lantern({},t);},
 vh:(o,t)=>{const lit=o.off==null||t-o.T0<o.off,C={cream:['#e9d9b8','#c4ad84'],rose:['#e2b3a4','#b98474'],mint:['#b9d3c2','#8fae9a'],sky:['#aebfd8','#8296b4']}[o.c||'cream'],w=520;box(150,-560,60,150,6,'#a08a80','#7f6a62');box(-w/2,-360,w,360,6,...C);poly([[-w/2-50,-346],[-w/2+60,-560],[w/2-60,-560],[w/2+50,-346]],'#c9603a','#9b4325');line([-w/2+40,-560,w/2-40,-560],26,'#fff');box(-50,-210,100,210,40,'#8a5a36','#65402a');oval(28,-100,8,8,'#f3bd32','#c98f1c',0,4);for(const s of[-1,1]){box(s*160-52,-270,104,110,8,lit?'#ffdf7a':'#2c3050',lit?'#f3b93c':'#1f2340');line([s*160,-268,s*160,-162],7);line([s*160-50,-214,s*160+50,-214],7);if(lit)G(s*160,-215,170,'255,214,110',.55);}},
 doorIn:(o,t)=>{const op=o.open;box(-200,-900,400,900,18,'#8a5a36','#65402a');if(op){const c=ctx();c.save();c.beginPath();c.rect(-164,-864,328,864);c.clip();c.fillStyle=o.day?'#a9d8f5':'#232a55';c.fillRect(-170,-870,340,880);c.fillStyle=o.day?'#8cc152':'#c9d4ea';c.fillRect(-170,-150,340,160);if(o.shade)props.shade({...o.shade,T0:o.T0},t);if(!o.day)for(let i=0;i<26;i++){c.fillStyle='#fff';c.beginPath();c.arc((i*83%330)-165+Math.sin(t+i)*8,((i*137+t*70)%870)-868,5+i%4,0,7);c.fill();}c.restore();c.strokeStyle=INK;c.lineWidth=8;c.strokeRect(-164,-864,328,864);poly([[-164,-864],[-330,-900],[-330,34],[-164,0]],'#b57a45','#8d5a2f');}else{const k=o.knock?Math.max(0,1-((t-o.T0)*3))*8*Math.sin(t*70):0;box(-164+k,-864,328,864,12,'#b57a45','#8d5a2f');for(let i=-1;i<2;i++)line([i*82+k,-856,i*82+k,-8],6,'#8d5a2f');for(const y of[-700,-200])box(-150+k,y,230,34,8,'#3a3b45','#26272e',3,-3,6);oval(112+k,-430,20,20,'#f3bd32','#c98f1c');}},
 shade:(o,t)=>{const c=ctx(),f=o.fear||0,wv=(a,b)=>Math.sin(t*1.7+a)*b,cl=o.lift??0;
  G(0,-480,760,'130,160,230',.22);
  const p=new Path2D();p.moveTo(-300+wv(1,10),0);p.bezierCurveTo(-380+wv(2,14),-300,-330+wv(3,10),-640,-210,-800+wv(1,8));p.quadraticCurveTo(-190+wv(2,8),-900,-120,-880+wv(4,10));p.quadraticCurveTo(-70,-990+wv(3,12),0,-930+wv(2,8));p.quadraticCurveTo(80,-990+wv(5,12),120,-880+wv(1,8));p.quadraticCurveTo(200+wv(3,8),-890,215,-800);p.bezierCurveTo(330+wv(4,10),-640,380+wv(5,14),-300,300+wv(2,10),0);for(let i=0;i<6;i++)p.quadraticCurveTo(250-i*100,-54+wv(i,14),200-i*100,0);p.closePath();
  c.globalAlpha=o.fade??.97;cel(p,'#3b3670','#262150',16,-14,10);c.save();c.clip(p);for(let i=0;i<54;i++){const y=-((i*173+t*40)%960),x=((i*97)%640)-320+Math.sin(t+i)*14;c.fillStyle=`rgba(235,243,255,${.35+(i%4)*.15})`;c.beginPath();c.arc(x,y,5+(i%5)*2.4,0,7);c.fill();}c.fillStyle='rgba(235,243,255,.85)';for(let i=0;i<9;i++){c.beginPath();c.ellipse(-230+i*58,-790-Math.sin(i/8*3.14)*130,46,22,0,0,7);c.fill();}c.restore();
  if(o.arms!==0)for(const s of[-1,1]){const hx=o.arms=='reach'?s*70+(o.rx??300):s*330,hy=o.arms=='reach'?-420:-220+wv(s,14);const q=()=>{c.beginPath();c.moveTo(s*230,-600);c.quadraticCurveTo(s*370,-430,hx,hy);};c.lineCap='round';q();c.strokeStyle=INK;c.lineWidth=96;c.stroke();q();c.strokeStyle='#3b3670';c.lineWidth=78;c.stroke();oval(hx,hy,58,54,'#55509a','#3b3670',0,8);}
  if(o.cup)at(o.rx??300,-450,0,()=>HOLDS.cup({},t),2.2);
  const bl=(t*.37%1)<.03?.15:1;for(const s of[-1,1]){G(s*84,-690,150,'200,232,255',.75);oval(s*84,-690,40,50*bl,'#f2faff','#c4e2fb',0,6);if(o.sad)line([s*140,-776,s*44,-800+20],13);if(o.happy)line([s*44,-772,s*84,-796,s*130,-772],10);}if(o.sad)line([-34,-590,0,-612,34,-590],10);if(o.happy)line([-40,-606,0,-574,40,-606],10);c.globalAlpha=1;},
 shadeHand:(o,t)=>{const u=Math.max(0,t-o.T0),k=Math.max(0,1-Math.abs(u-.06)*7),x=-60*(1-k);const c=ctx();at(x,-300,0,()=>{poly([[-900,-120],[-110,-84],[-110,84],[-900,140]],'#3b3670','#262150',6,-12,10);for(let i=0;i<20;i++){c.fillStyle='rgba(235,243,255,.6)';c.beginPath();c.arc(-840+i*38,-60+(i*53%130),6+i%4*3,0,7);c.fill();}box(-130,-120,250,236,80,'#55509a','#3b3670',12,-10,10);for(let i=0;i<4;i++)box(60,-112+i*56,80,58,26,'#55509a','#3b3670',5,-5,8);});},
 zzz:(o,t)=>{},
 mapV:o=>{},
 footsteps:o=>{}};
export const holds={
 lantern:(o,t)=>{G(0,40,420,'255,214,110',o.off?0:.55);line([0,-20,0,-40],8);const c=ctx();c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.arc(0,0,36,Math.PI,0);c.stroke();box(-46,0,92,18,6,'#3a3b45','#26272e',2,-2,6);box(-40,18,80,84,6,o.off?'#59607a':'#ffe08a',o.off?'#454b62':'#f3b93c',4,-4,7);if(!o.off)oval(0,66,13,24,'#f28a2e','#e4502f',0,4);box(-48,100,96,20,6,'#3a3b45','#26272e',2,-2,6);},
 pan:o=>{at(0,0,o.r??-.5,()=>{line([0,30,0,-120],30);line([0,30,0,-120],16,'#8a5a36');oval(0,-210,104,104,'#3a3b45','#26272e');oval(0,-210,78,78,'#59607a','#454b62',0,5);});},
 broomSpin:(o,t)=>HOLDS.broom({r:t*14}),
 broomUp:o=>at(0,0,-2.65,()=>HOLDS.broom({r:0})),
 broomSwing:(o,t)=>at(0,0,-1.75+Math.sin(t*13)*.8,()=>HOLDS.broom({r:0})),
 loafH:o=>loaf(0,30,.62),
 needle:o=>{line([-10,30,50,-70],10);line([-10,30,50,-70],4,'#e8ecf4');line([50,-70,96,-20,60,60],4,'#e4302f');},
 coatH:o=>at(0,150,0,()=>coat(o),.62),
 cakeH:o=>at(0,30,0,()=>{box(-90,-76,180,76,14,'#f9bccf','#e08fae');box(-90,-86,180,32,14,'#fff','#e6d7ea');oval(0,-104,16,16,'#e4302f','#b3242c',0,5);}),
 bucketFull:o=>{HOLDS.bucket(o);oval(0,38,70,13,'#7cc4ee','#4f9fd4',0,6);},
 cupB:(o)=>at(0,0,0,()=>{HOLDS.cup(o);oval(0,-56,28,8,'#7cc4ee','#4f9fd4',0,4);},1.35),
 plateH:o=>{oval(0,-10,92,24,'#fff','#ddd3e2');},
 bowlH:o=>bowl(0,-10,1)};
export const poses={
 offer:s=>({l:{x:96,y:-430,kind:'open',r:-.2},r:{x:196,y:-440,kind:'fist',r:-.4}}),
 guard:s=>({l:{x:40,y:-360,kind:'fist',r:0},r:{x:120,y:-470,kind:'fist',r:-.6}}),
 sweepP:(s,t)=>({l:{x:20+Math.sin(t*6)*40,y:-420,kind:'fist',r:0},r:{x:90+Math.sin(t*6)*60,y:-330,kind:'fist',r:0}}),
 knead:(s,t)=>({l:{x:90,y:-330+Math.sin(t*9)*18,kind:'fist',r:0},r:{x:180,y:-330-Math.sin(t*9)*18,kind:'fist',r:0}}),
 sew:(s,t)=>({l:{x:10,y:-350,kind:'fist',r:0},r:{x:110,y:-400-Math.abs(Math.sin(t*4))*50,kind:'fist',r:-.4}}),
 sip:(s,t)=>({l:{x:-120,y:-330,kind:'fist',r:0},r:{x:64,y:-560,kind:'fist',r:-.1,front:1}}),
 cover:s=>({l:{x:-60,y:-610,kind:'open',r:-1,front:1},r:{x:60,y:-610,kind:'open',r:-2.1,front:1}})};
// ---- sets
export const KIT={name:'room.kitchen'},KITb={name:'room.kitchen',bare:true},LIV={name:'room.living',bare:true,winX:.4},LIVw={...LIV,season:'winter'},CEL={name:'room.cellar',bare:true},SHOP={name:'room.shop',bare:true},YARD='yard',YW={name:'yard',season:'winter'},V=(a,b)=>({name:'void',bg:[a,b]}),DARK=V('#1d1a3c','#07060f');
export const sets={hamlet:(K,o)=>{K.ground();K.plane(5,60,K.o.season=='winter'?undefined:undefined,0,-50,-8,-Math.PI/2);K.hills();K.scatter('pine',40,-70,70,-46,-24,5,9);return{sky:true};}};
export const HAM={name:'meadow',season:'winter',seed:3};
export const p=(name,x,z,ex={})=>({name,at:[x,z],...ex});
export const a=(id,x,z,face,pose,yaw=0,ex={})=>({id,at:[x,z],face,...(pose?{pose}:{}),yaw,...ex});
export const walk=(id,path,face,ex={})=>({id,path,face,...ex});
const SZ={wide:4.3,full:2.5,medium:1.42,close:.98,ecu:.56},KS={kid:.74,lost:.74,lostc:.74,girl:.7,brother:.76,teen:.88};
export const c=(on,size,ex={})=>({on,size,...(KS[on]&&ex.h==null?{h:SZ[size]*KS[on]}:{}),...ex});
export const HOME=[p('doorIn',2.5,-2.3,{scale:1.02}),p('lamp',-3.7,-2.1),p('sofa',-2.2,-1.8,{c:'teal'}),p('dinner',.35,-1.75,{w:560,full:0}),p('item',1.35,-2.4,{item:'clock',hour:11.92,y:2.35,scale:1.25,shadow:false})];
export const homeWith=(door,o={})=>[p('doorIn',2.5,-2.3,{scale:1.02,...door}),...HOME.slice(1).filter(x=>!(o.no||[]).includes(x.name))];
// dinner scene: child left, grandma right, third place empty in the middle
export const din=(id,kf,kp,ky,gf,gp,gy,o={})=>({set:KIT,props:[p('chair',-1.18,.0,{c:'brown'}),p('chair',1.18,.0,{c:'brown',dir:-1}),p('stool',0,-.55),p('dinner',0,.32,{w:760,...(o.table||{})}),...(o.props||[])],actors:[{id,at:[-1.08,.08],sit:'side',face:kf,pose:kp||'lap',yaw:ky??38,...(o.k||{})},{id:'grandma',at:[1.08,.08],sit:'side',face:gf,pose:gp||'lap',yaw:gy??-38,...(o.g||{})}]});
// ---- overlays
export const dim=k=>(g,{W:w,H:h})=>{g.fillStyle=`rgba(10,8,34,${k})`;g.fillRect(0,0,w,h);};
export const dimTo=(t0,k)=>(g,{W:w,H:h,u})=>{if(u>=t0){g.fillStyle=`rgba(10,8,34,${k})`;g.fillRect(0,0,w,h);}};
export const eyes=L=>(g,{u,t,W:w,H:h})=>{for(const[x,y,s=1,look=0,t0=0]of L){if(u<t0)continue;const bl=((t*.4+x*3)%1)<.05?.1:1;for(const k of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(x*w+k*44*s,y*h,32*s,40*s*bl,0,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.ellipse(x*w+k*44*s+look*12*s,y*h,15*s,20*s*bl,0,0,7);g.fill();}}};
export const hang=(g,{W:w,H:h,t})=>{g.fillStyle='rgba(255,255,255,.95)';const R=n=>{const q=Math.sin(n*127.1+3.7)*43758.5453;return q-Math.floor(q);};for(let i=0;i<150;i++){g.beginPath();g.arc(R(i+1)*w,R(i+501)*h+Math.sin(t*.8+i)*2,3+(i*7%8),0,7);g.fill();}};
export const prints=(n,x0,z0,x1,z1,sp=0)=>(g,{scr,u,L})=>{const m=sp?Math.ceil(n*Math.min(1,u/L/sp)):n;for(let i=0;i<m;i++){const k=i/n,x=x0+(x1-x0)*k+(i%2?.09:-.09),z=z0+(z1-z0)*k,q=scr(x,.02,z),r=scr(x+.075,.02,z),d=Math.abs(r.x-q.x);g.fillStyle='rgba(44,60,40,.55)';g.beginPath();g.ellipse(q.x,q.y,d,d*.62,0,0,7);g.fill();}};
export const both=(...f)=>(g,o)=>f.forEach(x=>x(g,o));
// ---- timeline builder: P(sentence, shot) cuts just before that sentence; w:'word' cuts on a word inside it; dt nudges
const FIX={'fates.':'faints.','head.':'hat.'};const snap=x=>Math.round(x*25)/25,nz=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
export function build(list){const out=list.map(([i,o])=>{const s=S[i];let t=s[0];if(o.w){const e=(S[i+1]?.[0]??LENGTH),q=W.find(w=>w[0]>=s[0]-.05&&w[0]<e&&nz(w[2]).startsWith(nz(o.w)));if(!q)throw Error('no word '+o.w+' in sentence '+i);t=q[0];}return{...o,t:i==0&&!o.w?0:snap(t-.08+(o.dt||0)),si:i};});
 return out.map((s,k)=>{const e=out[k+1]?.t??LENGTH;return{...s,vo:s.vo??W.filter(w=>w[0]>=s.t-.02&&w[0]<e-.02).map(w=>FIX[w[2]]??w[2]).join(' '),props:(s.props||[]).map(q=>({...q,T0:s.t})),end:undefined};}).map(({end,...s})=>s);}
