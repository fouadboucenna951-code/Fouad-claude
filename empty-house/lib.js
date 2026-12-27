// Cast, props and helpers for "What If You Were Hired to Guard an Empty House?"
import{oval,box,line,poly,at,cel,PAL,INK,HOLDS,ctx}from'/engine/rig.js'
import{S,W,LENGTH}from'./timing.js'
export{S,W,LENGTH}
const G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
const T=(s,x,y,px,col=INK,al='center')=>{const c=ctx();c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.font=`${px}px "Lilita One"`;c.fillText(s,x,y);};
const U=(o,t)=>Math.max(0,t-(o.T0||0)-(o.t0||0)),sat=x=>Math.max(0,Math.min(1,x)),es=x=>{x=sat(x);return x*x*(3-2*x);};
const wh=['#f2f0f4','#cfccd6'],bk=['#2b2c38','#1b1c26'];
export const cast={
 you:{base:'hero',scale:.8},you2:{base:'hero',scale:.8},wet:{base:'hero',topC:'burgundy',pant:'dark',scale:.8},
 youC:{base:'hero',shoeC:'red',top:'coat',topC:'yellow',hat:'beanie',hatC:'navy',scale:.8},
 finch:{base:'grandma',topC:'purple',scale:.74},finchH:{base:'grandma',topC:'purple',hat:'straw',scale:.74},
 finchY:{base:'woman',topC:'purple',hair:'bun',scale:.86},sisY:{base:'woman',topC:'teal',hair:'bob',scale:.86},
 baker:{base:'man',top:'cardigan',topC:'white',pant:'dark',hat:'beanie',hatC:'white',tache:true,hair:'none'},
 postman:{base:'postman'},
 duck:{base:'postman',top:'cardigan',topC:'grey',hat:'none',hair:'short',hairC:wh,wrinkles:true,strap:false,tache:true,scale:.76},
 g4:{base:'woman',topC:'green',hair:'long',hairC:bk,glasses:true,clip:false},
 g5:{base:'man',top:'tee',topC:'purple',hair:'spiky',hairC:bk,tache:false},
 g6:{base:'woman',topC:'navy',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},
 g7:{base:'man',top:'cardigan',topC:'orange',hair:'curly',hairC:bk,tache:false,beard:true}};
export const GUARDS=['baker','postman','duck','g4','g5','g6','g7'];
// --- small drawings
const CC=[['#f4efe6','#cfc6d6'],['#e4302f','#a91f24'],['#3fa7a0','#2b7a75'],['#57a05a','#3d7641'],['#8a62c4','#63419a'],['#4a63ab','#34477f'],['#e28a3a','#b0662a'],['#f3bd32','#c98f1c']];
const duckD=(x,y,k=1)=>at(x,y,0,()=>{oval(0,0,34,24,'#ffe26b','#e0b33a',0,5);oval(24,-26,18,17,'#ffe26b','#e0b33a',0,5);poly([[38,-30],[58,-24],[38,-18]],'#f28a2e','#c96a1a',1,-1,4);oval(28,-30,4,5,INK,INK,0,0);},k);
const coat=(i,x,y,k=1,sw=0)=>at(x,y,sw,()=>{const C=CC[i];for(const s of[-1,1])poly([[s*50,14],[s*92,300],[s*56,308],[s*34,70]],...C);poly([[-58,0],[58,0],[80,350],[-80,350]],...C);line([0,20,0,344],6,C[1]);poly([[-40,-8],[40,-8],[0,54]],C[1],C[1],0,0,6);
 if(i==0)for(const[a,b,r]of[[-74,250,15],[74,230,17],[-66,190,10],[70,280,12],[30,200,13],[-30,290,11]])oval(a,b,r,r*.8,'#fff','#fff',0,3);
 if(i==1){for(let j=0;j<3;j++)oval(18,110+j*70,9,9,'#f3bd32','#c98f1c',0,4);box(-64,84,44,30,4,'#fffdf5','#ddd3e2',2,-2,4);}
 if(i==2){box(-62,210,60,70,8,CC[2][1],CC[2][1]);duckD(36,170,1.25);}
 else if(i>2)for(let j=0;j<3;j++)oval(18,110+j*70,8,8,'#fff6da','#d9c79a',0,4);},k);
const hatD=(x,y,k=1,r=0)=>at(x,y,r,()=>{poly([[-92,0],[-80,-70],[-40,-112],[40,-112],[80,-70],[92,0]],'#3b4f8f','#2a3a6c');box(-100,-26,200,44,20,'#5570bd','#3b4f8f');oval(0,-122,24,24,'#fff','#ddd3e2',0,6);},k);
const bisc=(x,y,k=1)=>at(x,y,0,()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5;oval(Math.cos(a)*62,Math.sin(a)*24,14,9,'#e0a04a','#b8742a',0,5);}oval(0,-6,66,28,'#e9b160','#c08238');for(const[a,b]of[[-32,-10],[4,-18],[30,-6],[-6,4]])oval(a,b,7,5,'#6b3d22','#4a2814',0,2);},k);
const biscF=(x,y,k=1)=>at(x,y,0,()=>{for(let i=0;i<14;i++){const a=i*Math.PI/7;oval(Math.cos(a)*128,Math.sin(a)*128,24,24,'#e0a04a','#b8742a',0,7);}oval(0,0,132,132,'#e9b160','#c08238');for(const[a,b]of[[-60,-50],[10,-76],[64,-20],[-20,0],[-70,40],[30,54],[-10,92]])oval(a,b,15,13,'#6b3d22','#4a2814',0,4);},k);
const candle=(x,y,h,off,t,k=1)=>at(x,y,0,()=>{const H=40+h*150;if(!off)G(0,-H-40,420,'255,205,110',.42+.04*Math.sin(t*9));oval(0,0,74,18,'#c9a14a','#957430');line([70,-4,104,-14,96,-34,70,-22],9,'#957430');box(-26,-H,52,H,8,'#fffaf0','#ddd3e2');line([0,-H,0,-H-18],6);if(!off){oval(Math.sin(t*8)*3,-H-44,15,30,'#ffb13d','#f28a2e',Math.sin(t*7)*.12,5);oval(0,-H-36,7,14,'#fff6c8','#fff6c8',0,0);}else{const q=t*2;line([0,-H-24,14*Math.sin(q),-H-60,-10*Math.sin(q),-H-100],7,'#c9c6d8');}},k);
const env=(x,y,name,k=1,r=0,fat=1)=>at(x,y,r,()=>{if(fat)for(let i=0;i<4;i++)box(-104+i*10,-150-i*9,196,90,6,i%2?'#8fcf8a':'#74b96f','#549a52',2,-2,5);box(-130,-120,260,160,10,'#fff2cf','#e3cb95');line([-126,-114,-90,-86],6,'#b99c60');line([126,-114,90,-86],6,'#b99c60');T(name||'',0,-14,name&&name.length>5?46:58);},k);
export const LOOKC=(r,h,o={},t=0)=>{const fr=['#8a5a36','#5f3b22'];oval(0,0,r*1.16,r*1.16,...fr);oval(0,0,r*.98,r*.98,'#fffbe9','#e6d9bd');for(let i=0;i<12;i++){const a=i*Math.PI/6;line([Math.sin(a)*r*.86,-Math.cos(a)*r*.86,Math.sin(a)*r*(i%3?.78:.7),-Math.cos(a)*r*(i%3?.78:.7)],r*(i%3?.03:.05));}
 T('12',0,-r*.44,r*.24);T('3',r*.55,r*.08,r*.24);T('6',0,r*.66,r*.24);T('9',-r*.55,r*.08,r*.24);const m=(h%1)*Math.PI*2,H=(h%12)/12*Math.PI*2;line([0,0,Math.sin(H)*r*.46,-Math.cos(H)*r*.46],r*.1);line([0,0,Math.sin(m)*r*.72,-Math.cos(m)*r*.72],r*.06);oval(0,0,r*.07,r*.07,'#e4302f','#b3242c',0,5);};
const hourOf=(o,t)=>{if(o.run){const[a,b,d,w=0]=o.run;return a+(b-a)*es((U(o,t)-w)/d);}return o.h??9;};
const tele=(o,t)=>{const j=o.ring?Math.sin(t*60)*7:0,r=o.ring?Math.sin(t*50)*.05:0;at(j,0,r,()=>{poly([[-84,-92],[84,-92],[118,0],[-118,0]],'#3a3b45','#22232b');oval(0,-44,38,38,'#fffbe9','#ddd3e2');for(let i=0;i<8;i++){const a=i*Math.PI/4;oval(Math.cos(a)*25,-44+Math.sin(a)*25,5,5,INK,INK,0,0);}if(!o.off){at(0,o.ring?-8-Math.abs(Math.sin(t*30))*10:0,0,()=>{line([-96,-120,96,-120],38);line([-96,-120,96,-120],22,'#4d4f5c');for(const s of[-1,1])oval(s*104,-108,32,28,'#3a3b45','#22232b');});}if(o.hat)hatD(0,-108,1.5);});};
const siding=(w,h,C,n)=>{box(-w/2,-h,w,h,6,...C);for(let i=1;i<n;i++)line([-w/2+8,-h*i/n,w/2-8,-h*i/n],6,C[1]);};
const night=(x,y,w,h,k=0)=>{const c=ctx(),g=c.createLinearGradient(0,y,0,y+h);if(k){g.addColorStop(0,'#48609c');g.addColorStop(.55,'#f3b58a');g.addColorStop(1,'#ffe08a');}else{g.addColorStop(0,'#141a45');g.addColorStop(1,'#33447e');}c.fillStyle=g;c.fillRect(x,y,w,h);if(!k){c.fillStyle='#fff6c8';for(let i=0;i<16;i++){c.beginPath();c.arc(x+((i*137)%97)/97*w,y+((i*71)%61)/61*h*.6,3+i%3*1.5,0,7);c.fill();}}};
const DC=['#3f7f86','#2a5a62'];
const doorL=(o,t)=>{box(-190,-880,380,880,8,...DC);box(-140,-820,280,330,8,DC[1],DC[1],2,-2,7);box(-140,-300,280,240,8,DC[1],DC[1],2,-2,7);oval(142,-440,19,19,'#f3bd32','#c98f1c',0,6);
 const s=o.slot||0;box(-104,-452,208,74,10,'#d9a93a','#a87d22',2,-2,7);if(s){box(-86,-440,172,50,4,'#171228','#171228',0,0,5);if(o.eyes)for(const e of[-1,1]){const b=((t*.4)%1)<.06?.15:1;oval(e*36,-415,24,19*b,'#fff','#fff',0,4);oval(e*36+(o.look||0)*6,-414,10,12*b,INK,INK,0,0);}}else line([-80,-416,80,-416],7,'#7d5b14');};
export const props={
 crumbs:o=>{for(const[x,y,q]of[[-46,-6,9],[-22,10,12],[4,-4,8],[26,12,11],[50,-2,9],[-4,22,7]])oval(x,y,q,q*.8,'#e0a050','#b87a30',.3,4);},
 quilt:o=>{box(-272,-470,544,335,80,...PAL.teal);line([-230,-250,-120,-262,40,-248],6,PAL.teal[1]);},
 shoesR:o=>{for(const s of[-1,1]){box(s*58-54,-66,108,66,30,'#e4302f','#a91f24');box(s*58-56,-20,112,20,8,'#fff','#ddd3e2');oval(s*58,-28,34,13,'#fff','#ddd3e2',0,5);for(const y of[-56,-46])line([s*58-18,y,s*58+18,y],5,'#fff');}},
 cat:(o,t)=>{const C=o.dark?['#4a4a6a','#34344e']:['#8d93a3','#6a7080'],k=Math.sin(t*3)*3;line([90,-30,180,-60,150+Math.sin(t*4)*20,-170],34,INK);line([90,-30,180,-60,150+Math.sin(t*4)*20,-170],20,C[0]);oval(0,-90,105,95,...C);for(const s of[-1,1]){oval(s*46,-14,34,20,...C);poly([[s*88,-240+k],[s*86,-330+k],[s*22,-280+k]],...C);}oval(0,-218+k,104,82,...C);for(const s of[-1,1]){oval(s*42,-226+k,24,o.angry?18:24,'#ffe26b','#e0b33a',0,5);oval(s*42,-226+k,7,17,INK,INK,0,0);if(o.angry)line([s*76,-266+k,s*16,-244+k],10);for(let i=0;i<2;i++)line([s*66,-196+i*14+k,s*134,-204+i*24+k],4);}poly([[-10,-200+k],[10,-200+k],[0,-188+k]],'#f08fb0','#cf6b8f',1,-1,4);if(o.angry){oval(0,-168+k,26,16,'#7a2740','#5a1a30',0,6);}else line([-18,-178+k,0,-168+k,18,-178+k],6);},
 puddle:o=>{const w=o.w||260;oval(0,0,w,w*.2,'#7cc4ee','#4f9fd4',0,6);oval(-w*.3,-w*.04,w*.2,w*.03,'#d6f0ff','#d6f0ff',0,0);},
 drops:(o,t)=>{const u=t-o.T0-(o.t0||0);for(let i=0;i<12;i++){const a=-Math.PI*(i+.5)/12,v=520+(i*97%240),x=Math.cos(a)*v*u,y=Math.sin(a)*v*u*1.5+1500*u*u;if(y<60)oval(x,y,13,18,'#7cc4ee','#4f9fd4',0,5);}},
 dripD:(o,t)=>{const u=(U(o,t)*(o.v||.9))%1;oval(0,-o.h*478*(1-u*u),13,20,'#7cc4ee','#4f9fd4',0,5);if(u<.25)for(const s of[-1,1])oval(s*(20+u*160),-40-u*120+u*u*600,8,10,'#7cc4ee','#4f9fd4',0,4);},
 houseT:(o,t)=>{const c=ctx(),b=o.breathe?1+.035*Math.sin(U(o,t)*2.4):1,k=(o.straight?.02:o.lean??.075)+(o.wob?Math.sin(t*o.wob)*.02:0);c.save();c.transform(b,0,-k,1/b,0,0);const L=o.lit?['#ffe08a','#f3b93c']:o.half?['#c9b06a','#957f40']:['#2a2f55','#1a1e3c'];
  box(170,-3180,130,520,6,'#8d5a4a','#653c30');siding(1040,2400,['#8a78a8','#66567f'],15);poly([[-660,-2360],[-40,-3260],[620,-2360]],'#4a6472','#33474f');for(let i=1;i<4;i++)line([-640+i*150,-2360-i*215,600-i*150,-2360-i*215],6,'#33474f');oval(-20,-2640,100,100,'#fff','#ddd3e2');oval(-20,-2640,76,76,...L);line([-20,-2716,-20,-2564],10,'#fff');line([-96,-2640,56,-2640],10,'#fff');
  for(const[x,y,w,h]of[[-270,-2120,230,330],[270,-2120,230,330],[-300,-1420,200,280],[300,-1420,200,280]]){box(x-w/2-20,y-20,w+40,h+40,6,'#fff','#ddd3e2');box(x-w/2,y,w,h,2,...L);line([x,y,x,y+h],10,'#fff');line([x-w/2,y+h/2,x+w/2,y+h/2],10,'#fff');if(o.sleepy)box(x-w/2,y-6,w,h*(.45+.1*Math.sin(t)),2,'#6d4f86','#523a68');}
  box(-250,-960,500,70,6,'#4a6472','#33474f');for(const s of[-1,1])box(s*225-18,-900,36,900,4,'#fff','#ddd3e2');box(-170,-800,340,800,8,...DC);oval(120,-400,18,18,'#f3bd32','#c98f1c');box(-70,-440,140,46,6,'#d9a93a','#a87d22');if(o.open){box(-156,-786,312,786,4,o.lit?'#ffe9a8':'#1a1530',o.lit?'#f3c65c':'#120e24');}box(-280,-40,560,46,6,'#a7a2b4','#7f7a8e');c.restore();},
 facade:(o,t)=>{siding(4200,2000,['#8a78a8','#66567f'],15);for(const s of[-1,1]){box(s*1050-240,-1250,480,620,6,'#fff','#ddd3e2');box(s*1050-210,-1220,420,560,2,...(o.lit===0?['#2a2f55','#1a1e3c']:['#ffe08a','#f3b93c']));line([s*1050,-1220,s*1050,-660],14,'#fff');line([s*1050-210,-940,s*1050+210,-940],14,'#fff');}
  box(-250,-950,500,950,8,'#fff','#ddd3e2');if(o.open){box(-196,-890,392,890,4,'#ffdf9a','#eeb95a');poly([[-196,-890],[-330,-930],[-330,24],[-196,0]],...DC);}else doorL(o,t);line([330,-960,330,-900],10);box(296,-900,68,96,8,'#ffe08a','#f3b93c');G(330,-850,320,'255,214,110',.4);box(-330,-20,660,50,6,'#a7a2b4','#7f7a8e');},
 fdoor:(o,t)=>{box(-250,-950,500,950,8,'#fff6e6','#d6c8b4');if(o.open){night(-196,-890,392,890,o.dawn);const c=ctx();c.fillStyle=o.dawn?'#7fae54':'#22395a';c.beginPath();c.ellipse(0,20,196,200,0,Math.PI,0);c.fill();c.lineWidth=10;c.strokeStyle=INK;c.strokeRect(-196,-890,392,890);poly([[-196,-890],[-370,-940],[-370,30],[-196,0]],...DC);oval(-344,-440,12,18,'#f3bd32','#c98f1c');}else doorL(o,t);},
 slotBig:(o,t)=>{box(-1500,-900,3000,1800,0,...DC);box(-420,-160,840,320,30,'#d9a93a','#a87d22');box(-350,-100,700,200,12,'#171228','#0e0a1c',0,0,10);if(o.eyes)for(const e of[-1,1]){const b=((t*.35)%1)<.05?.1:1;oval(e*140,0,84,72*b,'#fff','#ddd3e2',0,8);oval(e*140+(o.look||0)*20,4,34,42*b,INK,INK,0,0);oval(e*140+12,-10,11,12*b,'#fff','#fff',0,0);}if(!o.wide){box(-370,-250+(o.lift?-80*es(U(o,t)*3):0),740,130,12,'#eec25a','#b98a28');}},
 hooks:(o,t)=>{box(-740,-800,1480,70,10,'#8a5a36','#65402a');const L=o.coats??[0,1,2,3,4,5,6];for(let i=0;i<8;i++){const x=-630+i*180;line([x,-760,x,-730,x+18,-722],14,'#3a3b45');if(L.includes(i)||i==7&&o.mine)coat(i,x,-730,i==2?.7:1,Math.sin(t*1.4+i)*.015*(o.sway||1));}},
 coatBig:o=>coat(o.i,0,-360*(o.k||1),o.k||1),
 rules:(o,t)=>{box(-345,-1130,690,690,10,'#8a5a36','#65402a');box(-310,-1096,620,622,4,'#fff6da','#e9d6a4');if(o.one){T('BRING',0,-800,150,'#c23a35');T('BISCUITS',0,-650,130,'#c23a35');return;}['HANG UP YOUR COAT','AT 9, WIND THE CLOCK','STEPS? SAY THANK YOU','NEVER ANSWER THE PHONE','NEVER LET YOURSELF IN'].forEach((s,i)=>{const y=-1010+i*118;if(o.hl==i)box(-298,y-66,596,96,12,'#ffd95e','#f0bb3a',2,-2,5);T((i+1)+'.',-274,y,50,'#c23a35','left');if(i==4&&o.first){T('LET YOURSELF IN',-222,y-3,40,INK,'left');if(o.first==2){const k=es((U(o,t)-.5)*2);if(k>0)at(-262+0,y-42,-.12,()=>{const c=ctx();c.save();c.beginPath();c.rect(-20,-60,20+170*k,90);c.clip();T('NEVER',0,0,46,'#c23a35','left');c.restore();});}}else T(s,-222,y-3,40,INK,'left');});},
 rule:(o,t)=>{box(-420,-560,840,560,16,'#fff6da','#e9d6a4');if(o.n){oval(0,-560,92,92,'#e4302f','#b3242c');T(String(o.n),0,-522,110,'#fff');}const L=o.text,n=L.length,z=o.px||104;L.forEach((s,i)=>{const pop=o.pop===i?es(U(o,t)*5):1;if(pop>0)at(0,-270+(i-(n-1)/2)*z*1.12+z*.42,o.pop===i?-.05:0,()=>T(s,0,0,z,o.red===i?'#d6302f':INK),pop);});},
 clockW:(o,t)=>at(0,-(o.up??1000),0,()=>{if(o.bong){const u=U(o,t);at(Math.sin(u*44)*10*Math.max(0,1-u*.6),0,0,()=>LOOKC(o.r||270,hourOf(o,t)));}else LOOKC(o.r||270,hourOf(o,t));}),
 clockBack:o=>at(0,-520,0,()=>{oval(0,0,480,480,'#8a5a36','#5f3b22');oval(0,0,400,400,'#b57a45','#8d5a2f');['It is only','strong when','you\u2019re alone.'].forEach((s,i)=>{const n=o.n===undefined?99:o.n;T(s,0,o.n===0?-30+i*34:-60+i*104,o.n===0?27:82,'#4a2814');});for(const a of[.6,2.2,3.9,5.4])oval(Math.cos(a)*440,Math.sin(a)*440,16,16,'#d9a93a','#a87d22',0,5);}),
 tbl:(o,t)=>{const w=o.w||620;for(const s of[-1,1])box(s*(w/2-40)-18,-330,36,330,6,'#8a5a36','#65402a');box(-w/2+20,-330,w-40,70,6,'#9a6a3e','#74492a');if(o.drawer){box(-110,-322,220,86,6,'#c78d56','#8d5a2f');}else box(-90,-318,180,48,6,'#b57a45','#8d5a2f',2,-2,6);oval(0,-292,11,11,'#f3bd32','#c98f1c',0,4);box(-w/2,-372,w,46,12,'#c78d56','#8d5a2f');
  if(o.env)env(-150,-404,'YOU',.72,.04);if(o.hat)hatD(-190,-376,.9);if(o.b!=null){oval(40,-380,92,20,'#fff','#ddd3e2');if(o.b)bisc(40,-396,1);else for(const[a,b]of[[10,-384],[44,-380],[76,-386]])oval(a,b,6,4,'#e0a04a','#b8742a',0,3);}if(o.c!=null)candle(210,-376,o.c,o.off,t,.95);},
 plate:(o,t)=>{oval(0,0,300,64,'#fff','#ddd3e2');oval(0,-8,220,40,'#f1ecf6','#ddd3e2',0,4);if(o.b){if(o.pop){const k=.3+.7*es(U(o,t)*5);at(0,-60,0,()=>biscF(0,-90,1),k);}else biscF(0,-140,1.05);}else if(o.nine)for(let i=0;i<9;i++)poly([[-196+i*46,-20],[-160+i*46,-24],[-178+i*46,-76]],i%2?'#e9b160':'#e0a04a','#b8742a',2,-2,6);else for(let i=0;i<8;i++)oval(-120+i*34,-14-(i*37%18),9,7,'#e0a04a','#b8742a',0,4);},
 candleP:(o,t)=>candle(0,0,o.h??1,o.off&&U(o,t)>=(o.offAt||0),t,2),
 teleP:(o,t)=>{if(o.shelf!==0){for(const s of[-1,1])line([s*90,-300,s*120,-4],22,INK);for(const s of[-1,1])line([s*90,-300,s*120,-4],10,'#8a5a36');oval(0,-310,170,34,'#c78d56','#8d5a2f');}at(0,o.shelf===0?0:-318,0,()=>tele(o,t),o.k||1);if(o.cord!==0){line([110,-330,230,-250,170,-90,260,-14,330,-24],9);box(326,-44,54,38,8,'#3a3b45','#22232b');line([380,-34,402,-34],7,'#c9ced8');line([380,-18,402,-18],7,'#c9ced8');}},
 plug:o=>{line([-900,-70,-500,-160,-260,-20,-60,-70],30);line([-900,-70,-500,-160,-260,-20,-60,-70],14,'#4d4f5c');box(-70,-130,190,120,24,'#3a3b45','#22232b');for(const y of[-98,-52])box(120,y,80,18,4,'#c9ced8','#9aa1b0');box(520,-330,220,260,14,'#fffbe9','#ddd3e2');for(const s of[-1,1])oval(630+s*36,-200,14,18,INK,INK,0,0);},
 drawerP:(o,t)=>{box(-640,-520,1280,520,16,'#b57a45','#8d5a2f');box(-590,-480,1180,390,8,'#5a3a24','#432a19');const N=['ROSE','OTTO','IVY','HUGO','MABEL','FINN','NELL'],m=o.n??7;for(let i=0;i<m;i++)env(-440+(i%4)*290+(i>3?140:0),i>3?-150:-300,N[i],.95,(i%3-1)*.06);box(-660,-90,1320,120,14,'#c78d56','#8d5a2f');oval(0,-30,30,30,'#f3bd32','#c98f1c');},
 envP:o=>env(0,0,o.who||'YOU',o.k||2),
 bell:(o,t)=>{box(-20,-720,40,720,6,'#8a5a36','#65402a');line([0,-690,150,-690],26);line([0,-690,150,-690],12,'#8a5a36');at(120,-680,o.ring?Math.sin(U(o,t)*16)*.6*Math.max(0,1-U(o,t)*.5):0,()=>{line([0,0,0,36],10);poly([[-22,30],[22,30],[44,110],[66,130],[-66,130],[-44,110]],'#f3bd32','#c98f1c');oval(0,142,14,14,'#a87d22','#7d5b14',0,5);line([0,150,0,260],7,'#d8b27a');});},
 bsign:o=>{box(-18,-420,36,420,6,'#8a5a36','#65402a');box(-210,-620,420,240,12,'#c78d56','#8d5a2f');T('DO NOT RING',0,-512,62,'#fff6da');T('THIS BELL',0,-432,62,'#fff6da');},
 gate:(o,t)=>{for(const s of[-1,1]){box(s*330-40,-620,80,620,6,'#a7a2b4','#7f7a8e');oval(s*330,-660,48,48,'#a7a2b4','#7f7a8e');}poly([[-290,-520],[-430,-480],[-430,30],[-290,0]],'#fff0','#fff0');for(let i=0;i<4;i++)line([-300-i*42,-520+i*12,-300-i*42,2+i*8],12,'#3a3b45');line([-290,-470,-436,-430],12,'#3a3b45');line([-290,-90,-436,-66],12,'#3a3b45');},
 barrel:(o,t)=>{if(!o.front){oval(0,-440,210,48,'#6d4a2c','#4f331c');}else{poly([[-210,-440],[-240,-220],[-200,0],[200,0],[240,-220],[210,-440]],'#b57a45','#8d5a2f');for(const x of[-110,0,110])line([x*1.05,-420,x*1.12,-220,x,-10],6,'#8d5a2f');line([-222,-340,222,-340],22,'#59607a');line([-222,-110,222,-110],22,'#59607a');oval(0,-440,206,44,'#7cc4ee','#4f9fd4',0,8);if(o.slosh)for(let i=0;i<5;i++)oval(-160+i*80,-460-Math.abs(Math.sin(t*7+i))*50,13,18,'#7cc4ee','#4f9fd4',0,5);}},
 advert:(o,t)=>{box(-330,-900,660,820,10,'#b57a45','#8d5a2f');box(-290,-860,580,740,4,'#fff6da','#e9d6a4');const n=o.n??4,L=[['GUARD WANTED',-740,70],['ONE NIGHT',-610,70],['EMPTY HOUSE',-500,70]];L.slice(0,n).forEach(q=>T(q[0],0,q[1],q[2]));if(n>3){box(-262,-400,524,170,14,'#ffd95e','#f0bb3a');T('9,000,000',0,-290,90,'#c23a35');}for(const s of[-1,1])oval(s*260,-832,15,15,'#e4302f','#b3242c',0,5);},
 coins:o=>{for(let i=0;i<4;i++){oval(-300+i*130,-60,58,58,'#f3bd32','#c98f1c');T('1',-300+i*130,-36,64,'#a87d22');}oval(270,-54,50,50,'#4a90c4','#33698f');for(const[a,b]of[[-14,-14],[14,-14],[-14,14],[14,14]])oval(270+a,-54+b,7,7,INK,INK,0,0);},
 roofHole:(o,t)=>{poly([[-900,-700],[900,-700],[1100,0],[-1100,0]],'#d9734f','#a94e33');for(let r=1;r<6;r++)for(let x=-6;x<7;x++)oval(x*170+(r%2)*85,-700+r*118,78,30,'#e5825d','#b95a3c',0,6);if(!o.fixed)poly([[-160,-470],[-40,-540],[90,-490],[190,-400],[120,-270],[-30,-220],[-170,-300]],'#1f1a38','#120e24');else for(let i=0;i<3;i++)oval(-120+i*120,-370,80,34,'#f2926d','#c96a4a',0,6);},
 hole:o=>{poly([[-170,-60],[-60,-120],[80,-90],[190,-30],[110,40],[-60,60],[-180,20]],'#26346e','#18214c');for(let i=0;i<5;i++)oval(-90+i*44,-40+(i*29%50),5,5,'#fff6c8','#fff6c8',0,0);line([-170,-60,-230,-90],9);line([190,-30,250,-40],9);line([110,40,150,96],9);},
 bigWin:(o,t)=>{const u=U(o,t);box(-330,-1200,660,800,8,'#fff6e6','#d6c8b4');const c=ctx();c.save();c.beginPath();c.rect(-296,-1166,592,732);c.clip();night(-296,-1166,592,732,o.dusk||o.full);if(o.dawn){const k=o.dawn===1?1:es(u/(o.dur||2.5)),g=c.createLinearGradient(0,-1000,0,-620);g.addColorStop(0,'rgba(243,140,120,0)');g.addColorStop(1,`rgba(255,196,96,${k*(o.full?1:.55)})`);c.fillStyle=g;c.fillRect(-296,-1166,592,732);}
  if(o.moon!==0&&!o.full&&!o.dusk){oval(120,-1030,64,64,'#fff6da','#e9d6a4');oval(100,-1040,13,11,'#e9d6a4','#e9d6a4',0,0);oval(140,-1010,9,8,'#e9d6a4','#e9d6a4',0,0);}
  c.fillStyle=o.full||o.dusk?'#6f9f4c':'#1f3350';c.beginPath();c.ellipse(-60,-420,520,190,0,0,7);c.fill();if(o.dawn){const k=o.dawn===1?1:es(u/(o.dur||2.5));c.save();c.shadowColor='#ffd95e';c.shadowBlur=40;c.strokeStyle='#ffdf70';c.lineWidth=14*k+.01;c.beginPath();c.ellipse(-60,-420,520,190,0,Math.PI*(1.62-.4*k),Math.PI*(1.62+.3*k));c.stroke();c.restore();if(o.full){G(120,-640,360,'255,226,120',.8);oval(120,-640,80,80,'#ffe26b','#f3bd32');c.fillStyle='#6f9f4c';c.beginPath();c.ellipse(-60,-420,520,190,0,0,7);c.fill();}}
  c.restore();line([0,-1166,0,-434],22,'#fff6e6');line([-296,-800,296,-800],22,'#fff6e6');box(-370,-424,740,50,8,'#fff6e6','#d6c8b4');for(const s of[-1,1])poly([[s*400,-1240],[s*230,-1240],[s*290,-860],[s*330,-380],[s*420,-380]],'#6d4f86','#523a68');line([-430,-1246,430,-1246],24);line([-430,-1246,430,-1246],11,'#8a5a36');},
 tinyWin:o=>{box(-170,-340,340,340,8,'#fff6e6','#d6c8b4');night(-136,-306,272,272);const c=ctx();c.lineWidth=9;c.strokeStyle=INK;c.strokeRect(-136,-306,272,272);if(o.open){poly([[136,-306],[270,-350],[270,20],[136,-34]],'#bfe6fa','#8cc6e6');line([203,-326,203,-8],10,'#fff6e6');}else{line([0,-306,0,-34],14,'#fff6e6');line([-136,-170,136,-170],14,'#fff6e6');}},
 stairs:o=>{for(let i=0;i<9;i++)box(-700+i*150,-(i+1)*120,1400-i*150,122,4,'#b98a5e','#8a6238');line([-700,-560,650,-1640],30);line([-700,-560,650,-1640],14,'#c78d56');for(let i=0;i<9;i++)line([-640+i*150,-(i+1)*120,-640+i*150,-600-i*120],12,'#8a5a36');},
 dtable:(o,t)=>{const w=2600;for(const x of[-1150,0,1150])box(x-24,-330,48,330,6,'#8a5a36','#65402a');box(-w/2,-390,w,70,14,'#fff','#ddd3e2');for(let i=0;i<20;i++)poly([[-1290+i*130,-330],[-1170+i*130,-330],[-1230+i*130,-280]],i%2?'#e4302f':'#fff',i%2?'#a91f24':'#ddd3e2',2,-2,6);for(let i=0;i<4;i++)candle(-900+i*600,-392,.12+(i%2)*.14,0,t,.8);if(!o.bare)for(let i=0;i<5;i++){oval(-1150+i*575,-396,80,18,'#fff','#ddd3e2');for(let j=0;j<3;j++)bisc(-1150+i*575,-410-j*22,.62);}},
 roofNew:o=>props.roofHole({...o,fixed:1},0),
 pathMap:(o,t)=>{const u=U(o,t);oval(0,-520,760,480,'#6f9f4c','#527a37');const P=[];for(let i=0;i<=60;i++){const a=-Math.PI/2+i/60*Math.PI*2;P.push(Math.cos(a)*(500+70*Math.sin(a*3)),-470+Math.sin(a)*300);}line(P,64);line(P,46,'#d8bd8a');for(const[x,y]of[[-640,-600],[620,-640],[660,-330],[-660,-330],[-120,-440],[130,-380]]){poly([[x-46,y],[x,y-130],[x+46,y]],'#3d7d5a','#2a5a40');}at(0,-770,0,()=>props.houseT({lit:1},t),.13);const k=(o.back?.62+.37*es(u/(o.dur||4)):.8*es(u/(o.dur||4)))*60,i=Math.min(59,Math.floor(k)),x=P[i*2]+(P[i*2+2]-P[i*2])*(k-i),y=P[i*2+1]+(P[i*2+3]-P[i*2+1])*(k-i);if(!o.still0)oval(x,y-26,30,32,'#e4302f','#a91f24');oval(x,y-72+Math.abs(Math.sin(t*12))*-8,30,30,'#fff','#ddd3e2');},
 groundEyes:(o,t)=>{const b=((t*.6)%1)<.08?.1:1;for(const e of[-1,1]){oval(e*90,-40,62,54*b,'#fff','#ddd3e2',0,7);oval(e*90,-46,24,26*b,INK,INK,0,0);}},
 doorEdge:o=>{box(-34,-1000,68,1010,6,...DC);oval(0,-450,17,17,'#f3bd32','#c98f1c');}};
export const holds={
 btn:o=>{oval(0,-56,50,50,'#4a90c4','#33698f');for(const[a,b]of[[-14,-14],[14,-14],[-14,14],[14,14]])oval(a,-56+b,7,7,INK,INK,0,0);},
 spoon:o=>{line([0,50,0,-90],20);line([0,50,0,-90],9,'#dfe5ee');oval(0,-126,32,44,'#dfe5ee','#aab3c4');},
 candleH:(o,t)=>at(0,30,0,()=>candle(0,0,o.h??.7,0,t,.9)),
 envH:o=>at(0,-10,.05,()=>env(0,40,'YOU',.72)),
 coatH:o=>at(0,-40,.05,()=>coat(o.i??7,0,0,o.k||.9)),
 hatH:o=>hatD(0,-10,1),
 biscH:o=>biscF(0,-50,.5),
 clockH:(o,t)=>at(40,-60,0,()=>LOOKC(170,o.h??9)),
 recv:o=>at(0,-20,1.2,()=>{line([-80,0,80,0],36);line([-80,0,80,0],20,'#4d4f5c');for(const s of[-1,1])oval(s*86,14,30,26,'#3a3b45','#22232b');}),
 plateH:o=>{oval(0,0,120,26,'#fff','#ddd3e2');for(const[x,y]of[[-40,-16],[40,-16],[0,-22],[-20,-42],[24,-42]])bisc(x,y,.7);},
 suitcaseH:o=>at(0,60,0,()=>{box(-120,-60,240,170,16,'#a5673f','#74452a');line([-40,-62,-40,-92,40,-92,40,-62],14);for(const s of[-1,1])box(s*76-10,-60,20,170,2,'#e0b57d','#b98a50',2,-2,5);})};
export const poses={
 knockP:(s,t)=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:176+Math.max(0,Math.sin(t*13))*34,y:-540,kind:'fist',r:-.2}}),
 handle:s=>({l:{x:-100,y:-300,kind:'fist',r:0},r:{x:196,y:-430,kind:'fist',r:-.3}}),
 two:s=>({l:{x:-60,y:-400,kind:'fist',r:.2},r:{x:60,y:-400,kind:'fist',r:-.2}}),
 ear:s=>({l:{x:-100,y:-320,kind:'fist',r:0},r:{x:140,y:-610,kind:'fist',r:-.2,front:1}}),
 windP:(s,t)=>({l:{x:-100,y:-330,kind:'fist',r:0},r:{x:130+Math.cos(-t*5)*34,y:-660+Math.sin(-t*5)*34,kind:'fist',r:-.2,front:1}}),
 hug:(s,t)=>({l:{x:52+Math.sin(t*16)*12,y:-410,kind:'fist',r:0,front:1},r:{x:-52-Math.sin(t*16)*12,y:-380,kind:'fist',r:0,front:1}}),
 nose:s=>({l:{x:-120,y:-300,kind:'fist',r:0},r:{x:24,y:-590,kind:'fist',r:-.1,front:1}}),
 give:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:210,y:-400,kind:'open',r:-.2}}),
 giveL:s=>({l:{x:-210,y:-400,kind:'open',r:.2},r:{x:110,y:-300,kind:'fist',r:0}}),
 hoodP:s=>({l:{x:-118,y:-690,kind:'fist',r:.2,front:1},r:{x:118,y:-690,kind:'fist',r:-.2,front:1}}),
 danceP:(s,t)=>({l:{x:-150,y:-480-Math.sin(t*7)*90,kind:'open',r:.2},r:{x:150,y:-480+Math.sin(t*7)*90,kind:'open',r:-.2}}),
 bangF:(s,t)=>({l:{x:-70,y:-230-Math.abs(Math.sin(t*11))*150,kind:'fist',r:0,front:1},r:{x:70,y:-230-Math.abs(Math.cos(t*11))*150,kind:'fist',r:0,front:1}}),
 giveH:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:168,y:-330,kind:'fist',r:0,front:1}}),
 giveHL:s=>({l:{x:-168,y:-330,kind:'fist',r:0},r:{x:110,y:-300,kind:'fist',r:0}}),
 shoutP:s=>({l:{x:-120,y:-560,kind:'open',r:.4,front:1},r:{x:120,y:-560,kind:'open',r:-.4,front:1}}),
 showE:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:96,y:-345,kind:'fist',r:0,front:1}}),
 showB:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:150,y:-480,kind:'fist',r:-.1,front:1}}),
 eat:(s,t)=>({l:{x:-100,y:-320,kind:'fist',r:0},r:{x:52,y:-478+Math.sin(t*5)*12,kind:'fist',r:-.1,front:1}})};
// ---- sets
export const sets={hill:(K,o,q)=>{K.ground('#6a9a4c');const TH=(q&&q.THREE)||null;if(TH){const m=new TH.Mesh(new TH.PlaneGeometry(2.3,40),new TH.MeshBasicMaterial({color:'#b89c6e'}));m.rotation.x=-Math.PI/2;m.position.set(o.px||0,.004,13);K.add(m);}K.hills();K.scatter('pine',30,-50,50,-34,-15,4.5,8);K.scatter('bush',10,-16,16,-10,-7,.8,1.3);K.scatter('wild',26,-16,16,-8,-3.4,.35,.6,{sh:0,sink:.12});return{sky:true};}};
export const RM={name:'room.living',bare:true,deco:'none',win:0,wall:'#77709c',low:'#a99cc0'},HL={...RM,wall:'#6f7aa0',low:'#a3a9c4'},UP={name:'room.attic',bare:true,win:0},BED={name:'room.bedroom',bare:true,win:0,deco:'stars'},HB={...BED},HILL={name:'hill',seed:4},R='road',ST='street',Y='yard',V=(a,b)=>({name:'void',bg:[a,b]}),DARK=V('#2a2650','#0d0a1f'),BLUE=V('#5a5f96','#2a2750'),WARM=V('#f3cf8e','#c98a4a'),PLUM=V('#7a6a9c','#3a2f58');
export const p=(name,x,z,ex={})=>({name,at:[x,z],...ex});
export const a=(id,x,z,face,pose,yaw=0,ex={})=>({id,at:[x,z],face,...(pose?{pose}:{}),yaw,...ex});
export const walk=(id,path,face,ex={})=>({id,path,face,...ex});
const SZ={wide:4.3,full:2.5,medium:1.42,close:.98,ecu:.56},KID={you:.84,wet:.84,youC:.86,you2:.84,finch:.82,finchH:.86,duck:.84,sisY:.9,finchY:.9};
export const c=(on,size,ex={})=>({on,size,h:SZ[size]*(KID[on]||1),...ex});
export const s=(i,set,cam,actors=[],x={})=>[i,{set,cam,actors,...x}];

export const x=(name,gain=.6,t=0,dur)=>({name,gain,...(t?{t}:{}),...(dur?{dur}:{})});
// room furniture: table options, clock hour, window options
export const room=(o={})=>[p('bigWin',-2.15,-2.4,{shadow:false,...(o.win||{})}),p('clockW',.45,-2.4,{shadow:false,h:o.h??9,...(o.clk||{})}),p('chair',-.35,-.1),p('tbl',.85,-.35,{c:o.c===null?null:o.c??1,b:o.b===null?null:o.b??1,...(o.t||{})}),p('teleP',2.75,-1.4,{...(o.tel||{})})];
export const hall=(o={})=>[p('hooks',-1.75,-2.42,{shadow:false,mine:1,...(o.hooks||{})}),p('rules',.72,-2.42,{shadow:false,...(o.rules||{})}),p('fdoor',2.55,-2.42,{shadow:false,...(o.door||{})})];
export const fac=(o={})=>[p('facade',0,-1,{shadow:false,...o})];
export const sit=(id,face,pose='lap',yaw=0,ex={})=>a(id,-.35,0,face,pose,yaw,{sit:'front',...ex});
// ---- overlays
export const dim=k=>(g,{W:w,H:h})=>{g.fillStyle=`rgba(10,8,34,${k})`;g.fillRect(0,0,w,h);};
export const eyes=L=>(g,{u,t,W:w,H:h})=>{for(const[x,y,s=1,look=0,t0=0]of L){if(u<t0)continue;const bl=((t*.4+x*3)%1)<.05?.1:1;for(const k of[-1,1]){g.fillStyle='#fff';g.beginPath();g.ellipse(x*w+k*44*s,y*h,32*s,40*s*bl,0,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.ellipse(x*w+k*44*s+look*12*s,y*h,15*s,20*s*bl,0,0,7);g.fill();}}};
export const both=(...f)=>(g,o)=>f.forEach(x=>x(g,o));
const E=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};

export const vig=(k=.55)=>(g,{W:w,H:h})=>{const r=g.createRadialGradient(w/2,h*.5,h*.35,w/2,h*.5,w*.62);r.addColorStop(0,'rgba(12,8,34,0)');r.addColorStop(1,`rgba(12,8,34,${k})`);g.fillStyle=r;g.fillRect(0,0,w,h);};
// looking out through the letter box
export const slot=(o={})=>(g,{u,W:w,H:h})=>{const k=E(u/(o.dur||.35)),hh=h*(o.h||.4)*(o.still?1:k),y=h*.5-hh/2;g.save();g.beginPath();g.rect(0,0,w,h);g.roundRect(w*.07,y,w*.86,Math.max(2,hh),26);g.fillStyle='#2a5a62';g.fill('evenodd');g.lineWidth=34;g.strokeStyle='#d9a93a';g.beginPath();g.roundRect(w*.07-14,y-14,w*.86+28,hh+28,34);g.stroke();g.lineWidth=12;g.strokeStyle=INK;g.beginPath();g.roundRect(w*.07,y,w*.86,Math.max(2,hh),26);g.stroke();g.beginPath();g.roundRect(w*.07-31,y-31,w*.86+62,hh+62,44);g.stroke();g.restore();};
// looking down through a crack in the boards
export const crack=(g,{W:w,H:h})=>{g.save();g.beginPath();g.rect(0,0,w,h);g.moveTo(w*.12,h*.42);g.lineTo(w*.3,h*.24);g.lineTo(w*.52,h*.12);g.lineTo(w*.78,h*.2);g.lineTo(w*.9,h*.46);g.lineTo(w*.74,h*.82);g.lineTo(w*.45,h*.92);g.lineTo(w*.22,h*.74);g.closePath();g.fillStyle='#7a4f30';g.fill('evenodd');g.lineWidth=14;g.strokeStyle=INK;g.stroke();g.globalAlpha=.5;g.lineWidth=7;g.strokeStyle='#4a2c18';for(const y of[.06,.96]){g.beginPath();g.moveTo(0,h*y);g.lineTo(w,h*y);g.stroke();}g.restore();};
// ceiling boards that jump under each step; ks=[[t,x]..]
export const ceil=(...ks)=>(g,{u,W:w,H:h})=>{const H=h*.2;g.fillStyle='#5f3f28';g.fillRect(0,-10,w,H+10);g.lineWidth=12;g.strokeStyle=INK;for(let i=0;i<8;i++){let d=0;for(const[t,x]of ks){const q=u-t;if(q>0&&q<.4&&Math.abs((i+.5)/8-x)<.09)d=Math.sin(q/.4*Math.PI)*26;}g.fillStyle=i%2?'#8a6040':'#7a5336';g.beginPath();g.rect(i*w/8,-20,w/8,H+20+d);g.fill();g.stroke();}
 for(const[t,x]of ks){const q=u-t;if(q>0&&q<1.3)for(let i=0;i<9;i++){g.globalAlpha=Math.max(0,1-q/1.3);g.fillStyle='#e6d9c4';g.beginPath();g.arc(w*x+(i-4)*22+Math.sin(i*5)*14,H+20+q*(170+i*37%140)+q*q*160,5+i%4*2.5,0,7);g.fill();}g.globalAlpha=1;}};
export const fall=(g,{u,W:w,H:h})=>{g.lineCap='round';for(let i=0;i<14;i++){const x=(i*173%100)/100*w,y=h*1.2-((u*2600+i*311)%(h*1.5));g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+170);g.stroke();}};
export const fadeB=(t0,d=.4)=>(g,{u,W:w,H:h})=>{const k=E((u-t0)/d);if(k>0){g.fillStyle=`rgba(8,6,24,${k})`;g.fillRect(0,0,w,h);}};
const pos=(o,u)=>{const P=o.path;if(!P)return[o.at[0],o.y||0,o.at[1]];let i=0;while(i<P.length-2&&u>=P[i+1][0])i++;const A=P[i],B=P[i+1]||A,k=B==A?0:Math.max(0,Math.min(1,(u-A[0])/(B[0]-A[0])));return[A[1]+(B[1]-A[1])*k,(A[3]??o.y??0)+((B[3]??o.y??0)-(A[3]??o.y??0))*k,A[2]+(B[2]-A[2])*k];};

// the wet one: a leaf on the head and falling drops
export const leaves=L=>(g,{u,t,scr})=>{for(const o of L){const sc=.8*(o.scale||1),hh=1.62*sc-(o.sit?.12:0)-(o.floor?.5:0),[x,y,z]=pos(o,u),q=scr(x,y+hh,z),r=scr(x,y+hh+1,z),m=q.y-r.y;if(o.leaf!==0){g.save();g.translate(q.x+m*.03,q.y+m*.03);g.rotate(-.35+Math.sin(t*2)*.05);g.scale(m,m);g.lineWidth=.016;g.strokeStyle=INK;g.fillStyle='#6fb84a';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.05,-.15,.2,-.13);g.quadraticCurveTo(.19,.02,0,0);g.fill();g.stroke();g.beginPath();g.moveTo(-.04,.03);g.lineTo(.13,-.085);g.stroke();g.restore();}
 for(let i=0;i<5;i++){const k=(t*(.8+i*.07)+i*.37)%1,px=q.x+((i*37%50)/50-.5)*m*.5,py=q.y+m*(.25+k*k*.95*sc);g.globalAlpha=1-k*.4;g.fillStyle='#7cc4ee';g.strokeStyle=INK;g.lineWidth=m*.009;g.beginPath();g.ellipse(px,py,m*.014,m*.022,0,0,7);g.fill();g.stroke();}g.globalAlpha=1;}};
// ---- timeline builder: s(sentence,...) cuts just before that sentence; w:'word' cuts on a word inside it; dt nudges
const snap=x=>Math.round(x*25)/25,nz=q=>q.toLowerCase().replace(/[^a-z0-9]/g,'');
export function build(list){const bad=[],out=list.map(([i,o])=>{let t=S[i][0];if(o.w){const e=(S[i+1]?.[0]??LENGTH),q=W.find(w=>w[0]>=t-.05&&w[0]<e&&nz(w[2]).startsWith(nz(o.w)));if(!q){bad.push(i+':'+o.w+' / '+S[i][2]);}else t=q[0];}t=i==0&&!o.w?0:snap(t-.08+(o.dt||0));const lie=(o.actors||[]).some(q=>q.rot==-90&&q.y==.74),PP=[...(o.props||[]),...(lie?[{name:'quilt',at:[-1.06,-1.5],shadow:false}]:[])];return{...o,...(PP.length?{props:PP.map(q=>({...q,T0:t}))}:{}),t,si:i};});if(bad.length)throw Error('missing words\n'+bad.join('\n'));
 return out.map((q,k)=>{const e=out[k+1]?.t??LENGTH,nm=(q.actors||[]).filter(x=>x.leaf||x.id=='wet'&&x.leaf!==0);
  const d=[nm.length&&leaves(nm),q.draw].filter(Boolean);return{...q,...(d.length?{draw:both(...d)}:{}),vo:q.vo??W.filter(w=>w[0]>=q.t-.02&&w[0]<e-.02).map(w=>w[2]).join(' ')};});}

// ---- shot shortcuts: the room, the hall, outside the door, the hill, upstairs, plain colour
const mix=(x,k=.45)=>({...x,draw:x.draw?both(x.draw,vig(k)):vig(k)});
export const rm=(i,cam,act=[],o={},q={})=>s(i,RM,cam,act,mix({...q,props:[...room(o),...(q.props||[])]}));
export const hl=(i,cam,act=[],o={},q={})=>s(i,HL,cam,act,mix({...q,props:[...hall(o),...(q.props||[])]}));
export const ot=(i,cam,act=[],o={},q={})=>s(i,HILL,cam,act,{time:'night',...q,props:[...fac(o),...(q.props||[])]});
export const hi=(i,cam,act=[],pr=[],q={})=>s(i,HILL,cam,act,{time:'night',...q,props:pr});
export const up=(i,cam,act=[],pr=[],q={})=>s(i,UP,cam,act,mix({...q,props:pr},.5));
export const vd=(i,set,cam,act=[],pr=[],q={})=>s(i,set,cam,act,{...q,props:pr});
export const clk=(h=1.5,push=.12)=>({on:[.45,2.1,-2.4],h,push});
export const top=(h=.95,x=.95,push=.1)=>({on:[x,.98,-.35],h,push});
export const line5=(i,h=.72)=>({on:[.72,2.13-.247*i,-2.42],h,push:.1});
export const ct=(i,h=1.2,push=.1)=>({on:[-3.07+.377*i,1.18,-2.42],h,push});
export const win2=(h=2.1,push=.1)=>({on:[-2.15,1.68,-2.4],h,push});
export const ph=(h=1.3,push=.1)=>({on:[2.78,.95,-1.4],h,push});
export const HOUSE=(o={})=>p('houseT',.3,-7,{shadow:false,...o});
export const GATE=()=>[p('gate',-1.7,-1.6),p('bell',1.7,-1),p('bsign',2.5,-.8)];
