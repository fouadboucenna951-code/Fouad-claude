// Cast, props and helpers for "What If Your Dad Secretly Trained You for 10 Years... With Bad Jokes?"
import{oval,box,line,poly,at,hand,PAL,INK,HOLDS,ctx}from'/engine/rig.js'
import{PROPS}from'/engine/props.js'
import{props as P3,holds as H3,poses as Q3,sets as S3}from'./base3.js'
import{sets as S2,props as P2}from'./base2.js'
import{build,S,W,LENGTH,vig,dim,both,rings,thump,x,p,a,walk}from'./base3.js'
export{build,S,W,LENGTH,vig,dim,both,rings,thump,x,p,a,walk}
const G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
const T=(s,x,y,px,col=INK,al='center')=>{const c=ctx();c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.font=`${px}px "Lilita One"`;c.fillText(s,x,y);};
const U=(o,t)=>Math.max(0,t-(o.T0||0)-(o.t0||0)),sat=x=>Math.max(0,Math.min(1,x)),es=x=>{x=sat(x);return x*x*(3-2*x);};
const wood=['#b57a45','#8d5a2f'],woodD=['#8a5a36','#65402a'],gr=['#a3a8b4','#7d828f'],grD=['#7d828f','#5d626e'],grL=['#c9cdd6','#a3a8b4'],bk=['#2b2c38','#1b1c26'],stk=['#8a5a36','#65402a'],SKN='#d9dce3';
export const cast={
 you:{base:'hero',scale:.92},you2:{base:'hero',scale:.92},k7:{base:'hero',scale:.62},k9:{base:'hero',scale:.68},k12:{base:'hero',scale:.77},k15:{base:'hero',scale:.85},
 youH:{base:'hero',scale:.92,hat:'postcap',hatC:'grey'},
 dad:{base:'man'},dad2:{base:'man'},
 mum:{base:'woman'},
 insp:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hat:'postcap',hatC:'grey',hairC:['#8d93a3','#6a7080'],hair:'short',tache:false,skin:SKN},
 inspB:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hairC:['#8d93a3','#6a7080'],hair:'short',tache:false,skin:SKN},
 chief:{base:'woman',top:'suit',topC:'grey',hair:'bun',hairC:['#6a7080','#50566a'],clip:false,glasses:true,skin:SKN,scale:1.12},
 chiefL:{base:'woman',top:'suit',topC:'grey',hair:'long',hairC:['#6a7080','#50566a'],clip:false,glasses:true,scale:1.05},
 chiefW:{base:'woman',top:'cardigan',topC:'yellow',hair:'long',hairC:['#7a4a2a','#56321a'],clip:false,glasses:true,scale:1.05},inspW:{base:'man',top:'cardigan',topC:'teal',pant:'brown',shoe:'black',hairC:['#7a4a2a','#56321a'],hair:'short',tache:false},
 guard:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hat:'cap',hatC:'grey',hairC:['#6a7080','#50566a'],hair:'short',tache:true,skin:SKN,scale:1.22},
 g1:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'bowl',hairC:['#8d93a3','#6a7080'],tache:false,skin:SKN},
 g2:{base:'woman',top:'suit',topC:'grey',hair:'bob',hairC:['#7d828f','#5d626e'],clip:false,skin:SKN},
 g3:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'none',glasses:true,tache:true,hairC:['#8d93a3','#6a7080'],skin:SKN},
 g4:{base:'woman',top:'suit',topC:'grey',hair:'long',hairC:['#a3a8b4','#7d828f'],clip:false,skin:SKN},
 g5:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'curly',hairC:['#7d828f','#5d626e'],tache:false,beard:true,skin:SKN},
 postman:{base:'postman'},
 baker:{base:'man',top:'cardigan',topC:'white',pant:'dark',hat:'beanie',hatC:'white',tache:true,hair:'none'},
 teacher:{base:'woman',topC:'green',hair:'long',hairC:bk,glasses:true,clip:false},
 vil:{base:'man',top:'cardigan',topC:'green',hair:'curly',hairC:bk,tache:false,beard:true},
 fishW:{base:'woman',topC:'navy',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},
 man7:{base:'man',top:'cardigan',topC:'orange',hair:'spiky',hairC:bk,tache:false},
 manO:{base:'man',top:'cardigan',topC:'orange',hair:'spiky',hairC:['#f2f0f4','#cfccd6'],tache:false,beard:true},
 kidA:{base:'boy',top:'tee',topC:'purple',pant:'dark',hair:'spiky',hairC:bk,scale:.78},
 kidC:{base:'hero',topC:'yellow',pant:'jeans',hair:'bob',hairC:['#7a4a2a','#56321a'],scale:.76}};
// ------------------------------------------------------------ small drawings
const soup=(t,o={})=>{oval(0,-8,130,30,'#fff','#ddd3e2');poly([[-120,-60],[120,-60],[74,0],[-74,0]],'#3f8fd6','#2d6ba6');oval(0,-60,122,26,'#3f8fd6','#2d6ba6');oval(0,-60,102,18,'#f0a03a','#cf7d1c',0,5);for(const[a,b]of[[-40,-62],[20,-56],[56,-64]])oval(a,b,10,5,'#7fb84a','#5a8c30',0,2);if(o.steam!==0){const k=o.fade?1-es(U(o,t)/o.fade):1;const c=ctx();c.save();c.globalAlpha=k;for(const s of[-1,0,1]){const q=t*2+s*2;line([s*44,-94,s*44+18*Math.sin(q),-140,s*44-14*Math.sin(q),-196],11,'#cfc8dc');}c.restore();}};
const stick=(k=1)=>{line([-190,16,-60,-8,60,10,190,-14],44*k,INK);line([-190,16,-60,-8,60,10,190,-14],27*k,stk[0]);line([-40,-4,-90,-60],30*k,INK);line([-40,-4,-90,-60],15*k,stk[0]);line([90,2,130,46],26*k,INK);line([90,2,130,46],12*k,stk[0]);line([-150,8,-90,-6],5*k,stk[1]);line([10,2,60,6],5*k,stk[1]);};
export const snail=(o,t)=>{const k=Math.sin(t*2.2)*4,tk=o.talk&&(!Array.isArray(o.talk)||o.talk.some(([a,b])=>U(o,t)>=a&&U(o,t)<b))?.5+.5*Math.sin(t*20):0,C=['#e8c48a','#c39a5e'];
 poly([[-250,0],[-200,-34],[90,-40],[130,-120],[220,-126],[250,-40],[236,0]],...C);oval(-40,-130,134,124,'#d9734f','#a94e33');{const c=ctx();c.strokeStyle='#8a3c26';c.lineWidth=15;c.lineCap='round';c.beginPath();for(let i=0;i<=60;i++){const A=i*.24,r=104-i*1.62;c[i?'lineTo':'moveTo'](-40+Math.cos(A)*r,-130+Math.sin(A)*r);}c.stroke();}
 oval(196,-120,66,62,...C);for(const s of[-1,1]){const ex=196+s*32+(o.up?-10:0),ey=-236+k*s*.6;line([196+s*24,-160,ex,ey],24,INK);line([196+s*24,-160,ex,ey],11,C[0]);oval(ex,ey,27,29,'#fff','#fff',0,6);oval(ex+(o.look||0)*8,ey+(o.up?-9:2),11,13,INK,INK,0,0);if(o.flat){const c=ctx();c.fillStyle=C[0];c.fillRect(ex-24,ey-26,48,21);line([ex-26,ey-5,ex+26,ey-5],7);}}
 if(tk>.15)oval(214,-98,20,8+tk*14,'#7a2740','#5a1a30',0,5);else line(o.smile?[190,-104,212,-90,236,-108]:[192,-96,212,-98,232,-96],7);};
const jar=(x,y,k,t,ph=0,off=0)=>at(x,y,0,()=>{box(-60,-168,120,168,26,'#cfe3ee','#a8c4d6',6,-5,7);if(!off){const u=t*3+ph*2.3,gx=Math.sin(u)*26,gy=-78+Math.cos(u*1.37)*42;G(gx,gy,120,'255,220,110',.75);oval(gx,gy,20,20,'#fff0a0','#ffcf4a',0,4);for(const s of[-1,1])oval(gx+s*7,gy-3,2.6,4,INK,INK,0,0);line([gx-7,gy+6,gx,gy+12,gx+7,gy+6],3.4);}line([-40,-130,-40,-50],9,'#fff');box(-52,-198,104,40,10,...grD);},k);
const jarS=(x,y,t,ph)=>{const c=ctx();c.fillStyle='#b9cfdc';c.fillRect(x-30,y-88,60,88);c.strokeStyle=INK;c.lineWidth=5;c.strokeRect(x-30,y-88,60,88);c.fillStyle='#6d7280';c.fillRect(x-26,y-104,52,18);const u=t*3+ph*2.3,gx=x+Math.sin(u)*13,gy=y-42+Math.cos(u*1.37)*22;c.fillStyle='rgba(255,220,110,.35)';c.beginPath();c.arc(gx,gy,26,0,7);c.fill();c.fillStyle='#ffe27a';c.beginPath();c.arc(gx,gy,11,0,7);c.fill();};
const rack=(w,h,t,sd=0,n)=>{box(-w/2,-h,w,h,8,...grD);const R=n||Math.floor(h/190);for(let r=0;r<R;r++){const y=-h+30+(r+1)*(h-40)/R-14;const c=ctx();c.fillStyle='#3c404c';c.fillRect(-w/2+22,y-(h-40)/R+20,w-44,(h-40)/R-20);for(let i=0;i<Math.floor((w-60)/84);i++)jarS(-w/2+74+i*84,y,t,r*3.1+i*1.7+sd);line([-w/2+10,y+6,w/2-10,y+6],13,'#a3a8b4');}};
const barrow=(o,t)=>{line([150,-150,390,-250],34,INK);line([150,-150,390,-250],18,wood[0]);line([60,-120,150,-6],30,INK);line([60,-120,150,-6],15,wood[1]);if(o.wheel!==0){oval(-210,-78,78,78,'#3a3b45','#26272e');at(-210,-78,(o.ws||o.spin||0)*t,()=>{oval(0,0,44,44,'#e4302f','#b3242c',0,6);line([-40,0,40,0],8);line([0,-40,0,40],8);});}poly([[-290,-330],[230,-330],[130,-120],[-170,-120]],'#2b8f8c','#1f6c6b');line([-296,-330,236,-330],20);line([-296,-330,236,-330],9,'#5bb9b4');};
const potato=(o,t)=>{const k=Math.sin(t*1.5)*3;oval(0,-230+k,230,210,'#c89a5e','#9c7340',.12);for(const[a,b,r]of[[-130,-330,13],[120,-160,15],[-90,-110,11],[150,-310,10]])oval(a,b+k,r,r*.7,'#8a6238','#8a6238',0,0);for(const s of[-1,1]){oval(s*66,-250+k,34,30,'#fff','#fff',0,6);oval(s*66,-246+k,13,15,INK,INK,0,0);const c=ctx();c.fillStyle='#c89a5e';c.fillRect(s*66-32,-284+k,64,32);line([s*66-36,-252+k,s*66+36,-252+k],9);line([s*66-30,-300+k,s*66+30,-300+k],9);}line([-40,-168+k,40,-168+k],10);};
const birdD=(x,y,k,o,t)=>at(x,y,o.r||0,()=>{const C=['#5aa0dc','#3b78ae'];poly([[-60,-50],[-120,-40],[-60,-20]],...C);oval(0,-52,66,54,...C);oval(14,-36,40,30,'#fff2d0','#e0cfa0',0,0);poly([[56,-66],[96,-54],[56,-44]],'#f3a52c','#c97a1a',1,-1,5);if(o.zz)line([14,-68,26,-60,38,-68],7);else{oval(26,-68,15,16,'#fff','#fff',0,4);oval(29,-67,6,8,INK,INK,0,0);}for(const s of[-1,1])line([s*14,-4,s*14,16],7,'#e08a2a');},k);
const fedora=()=>{oval(0,0,150,30,...gr);box(-84,-112,168,112,34,...gr);box(-84,-44,168,26,4,...grD);};
const slip=(x,y,k=1,r=0)=>at(x,y,r,()=>{box(-110,-44,240,44,22,'#8f2338','#6b1729');oval(50,-54,76,48,'#b8465a','#8f2338');oval(56,-82,26,20,'#fff','#ddd3e2',0,5);oval(-50,-42,44,14,'#4d0f16','#4d0f16',0,0);},k);
const carD=(x,o)=>at(x,0,0,()=>{box(-420,-560,840,430,60,...gr);box(150,-500,210,190,20,'#dfe5ee','#b6bdc9');box(-380,-500,470,190,10,...grD);line([-410,-250,410,-250],9,grD[1]);oval(414,-220,22,30,'#fff6c8','#f3bd32');G(520,-220,300,'255,246,200',.5);for(const s of[-1,1]){oval(s*240,-110,98,98,'#3a3b45','#26272e');oval(s*240,-110,42,42,...grL);}});
const mumLaugh=(b=0)=>{const c=ctx();for(const[d,al]of b?[[-14,.35],[14,.35],[0,1]]:[[0,1]]){c.save();c.globalAlpha=al;at(d,0,0,()=>{oval(0,-10,128,130,'#8a4c28','#66361b');box(-124,-20,60,130,20,'#8a4c28','#66361b');box(64,-20,60,130,20,'#8a4c28','#66361b');oval(0,0,96,98,'#fff','#efe4f2');poly([[-98,-20],[-70,-104],[30,-112],[96,-30],[20,-66]],'#8a4c28','#66361b',2,-2,6);for(const s of[-1,1])line([s*40-20,-6,s*40,-22,s*40+20,-6],9);oval(0,40,42,34,'#7a2740','#5a1a30');box(-28,14,56,16,6,'#fff','#fff',0,0,0);box(-110,112,220,80,40,'#ea5a50','#c23f3f');});c.restore();}};
const stone=(w,h,x0=0,seed=0)=>{const c=ctx();c.save();c.beginPath();c.rect(x0-w/2,-h,w,h);c.clip();c.fillStyle='#b79f76';c.fillRect(x0-w/2,-h,w,h);for(let r=0;r<h/92;r++)for(let i=0;i<w/170+1;i++)box(x0-w/2-60+i*170+(r%2)*80,-h+r*92,(i*3+r+seed)%3*14+126,78,18,['#e2cda6','#d3bb90','#c9b18a'][(i+r+seed)%3],'#ab9167',4,-4,5);c.restore();};
const arch=(w,h)=>{const q=new Path2D();q.moveTo(-w/2,0);q.lineTo(-w/2,-h+w*.42);q.quadraticCurveTo(-w/2,-h,0,-h);q.quadraticCurveTo(w/2,-h,w/2,-h+w*.42);q.lineTo(w/2,0);q.closePath();return q;};
export const props={...P2,...P3,
 bowl:(o,t)=>soup(t,o),bowlE:o=>{soup(0,{steam:0});},
 stickP:(o,t)=>at(0,-34,o.r2||0,()=>stick()),
 stickBig:(o,t)=>at(0,-300,-.25+Math.sin(t*1.4)*.03,()=>{G(0,0,560,'255,240,190',.8);at(0,0,0,()=>stick(),2.6);}),
 snailP:(o,t)=>at(0,0,0,()=>{const c=ctx();if(o.L)c.scale(-1,1);snail(o,t);},o.k||1),
 snailFly:(o,t)=>at(0,-100,t*9,()=>at(0,100,0,()=>snail({up:1},t),.8)),
 potato:potato,
 birds:(o,t)=>{line([-520,0,520,0],34);line([-520,0,520,0],20,'#8a5a36');for(let i=0;i<4;i++){const z=U(o,t)>(o.z||.6)+i*.25,f=o.fall&&i==2&&U(o,t)>o.fall?es((U(o,t)-o.fall)*2):0;birdD(-330+i*220,-12+f*700,1.25,{zz:z,r:z?.16+f*2:0},t);}},
 scare:(o,t)=>{const sw=Math.sin(t*1.7)*.035*(o.wind||1);at(0,0,sw,()=>{box(-20,-620,40,620,6,...woodD);line([-250,-610,300,-600],44,INK);line([-250,-610,300,-600],26,wood[0]);poly([[-270,-650],[290,-640],[270,-560],[130,-550],[140,-260],[-140,-260],[-130,-550],[-250,-560]],'#4a7fc0','#355f94');box(-60,-470,90,90,6,'#f3bd32','#c98f1c');line([-110,-330,110,-330],10,'#355f94');for(const s of[-1,1])for(let i=0;i<4;i++)line([s*(s<0?262:280),-606,s*(300+i*8),-640+i*26],11,'#e8b94a');for(let i=0;i<6;i++)line([-120+i*48,-262,-130+i*50,-200],12,'#e8b94a');
   oval(0,-770,112,108,'#f3dca8','#cfb077');for(const s of[-1,1]){line([s*42-15,-800,s*42+15,-770],9);line([s*42+15,-800,s*42-15,-770],9);}line([-48,-722,0,-706,48,-722],9);for(let i=-1;i<2;i++)line([i*24,-722,i*24,-698],6);oval(0,-752,14,12,'#e4302f','#b3242c',0,4);oval(0,-850,190,34,'#d8a63a','#a87d22');poly([[-96,-856],[-60,-1000],[30,-1020],[96,-856]],'#d8a63a','#a87d22');line([-92,-874,94,-874],18,'#e4302f');
   if(o.medal){line([-20,-560,0,-500,20,-560],12,'#e4302f');oval(0,-470,40,40,'#f3bd32','#c98f1c');T('1',0,-452,54,'#8a5b12');}if(o.point!==0){at(300,-604,0,()=>{line([0,0,80,0],20,INK);line([0,0,80,0],10,'#e8b94a');});}});
  if(o.crow)birdD(210,-640,.9,{},t);},
 arrowHand:(o,t)=>{},
 wheat:o=>{for(let i=0;i<60;i++){const x=-1500+i*50+(i%3)*14,h=190+(i*37%60);line([x,0,x+8,-h],9,'#c99a34');oval(x+10,-h-22,11,28,'#ecc45a','#c99a34',.1,4);}},
 pit:o=>{oval(0,0,(o.w||240)+34,((o.w||240)+34)*.26,'#9a7048','#74502f');oval(0,4,o.w||240,(o.w||240)*.22,'#4a3322','#2f1f14',0,6);},
 mound:o=>{poly([[-190,0],[-120,-90],[-20,-140],[90,-100],[190,0]],'#8a6244','#65452d');for(const[x,y]of[[-60,-50],[30,-80],[90,-30]])oval(x,y,16,11,'#a98263','#836046',0,4);},
 soilF:o=>{oval(0,0,420,60,'#8a6244','#65452d');for(let i=0;i<7;i++)oval(-300+i*100,-8+(i%2)*14,26,12,'#a98263','#836046',0,4);},
 spadeP:o=>at(0,0,.16,()=>{line([0,-60,0,-330],34,INK);line([0,-60,0,-330],19,wood[0]);line([-50,-336,50,-336],34,INK);line([-50,-336,50,-336],19,wood[0]);poly([[-62,-110],[62,-110],[56,-10],[0,34],[-56,-10]],'#c9d0dc','#97a0b2');},o.k||1),
 shedIn:o=>{box(-1500,-1500,3000,1500,0,'#8f6a48','#6d4e33');for(let i=0;i<20;i++)line([-1500+i*156,-1500,-1500+i*156,0],7,'#6d4e33');const put=(x,y,r,k)=>at(x,y,r,()=>stick(),k);for(let r=0;r<9;r++)for(let i=0;i<8;i++){const x=-1230+i*350+(r%2)*90,y=-70-r*150;if(Math.hypot((x-20)/1.25,(y+330))<(o.gap??430))continue;put(x,y,((i*7+r*5)%9-4)*.13,1.05);}
   if(o.gap!==0){const c=ctx();c.save();c.setLineDash([26,22]);c.globalAlpha=.75;c.strokeStyle='#ffe9b0';c.lineWidth=13;c.lineJoin='round';c.beginPath();c.moveTo(-300,-470);c.lineTo(260,-470);c.lineTo(150,-240);c.lineTo(-170,-240);c.closePath();c.moveTo(190,-300);c.lineTo(420,-400);c.moveTo(-140,-120);c.arc(-215,-120,78,0,7);c.stroke();c.restore();}},
 barrow:barrow,
 barrowMum:(o,t)=>{const j=Math.sin(t*26)*6;at(0,j,0,()=>{at(-40,-370,0,()=>{box(-86,-150,172,190,50,'#ea5a50','#c23f3f');for(const s of[-1,1]){line([s*70,-120,s*170,-210+Math.sin(t*14+s)*30],52,INK);line([s*70,-120,s*170,-210+Math.sin(t*14+s)*30],36,'#ea5a50');oval(s*176,-226+Math.sin(t*14+s)*30,28,28,'#fff','#ddd3e2');}at(0,-280,0,()=>{if(o.laugh){mumLaugh(0);}else{oval(0,-10,128,130,'#8a4c28','#66361b');box(-124,-20,60,130,20,'#8a4c28','#66361b');box(64,-20,60,130,20,'#8a4c28','#66361b');oval(0,0,96,98,'#fff','#efe4f2');poly([[-98,-20],[-70,-104],[30,-112],[96,-30],[20,-66]],'#8a4c28','#66361b',2,-2,6);for(const s of[-1,1]){oval(s*38,-6,23,28,INK,INK,0,0);oval(s*38+7,-15,8,10,'#fff','#fff',0,0);}oval(0,52,14,18,'#7a2740','#5a1a30',0,6);}},.98);});barrow(o,t);});},
 hillL:(o,t)=>{const c=ctx(),k=o.k!=null?o.k:es(U(o,t)/(o.dur||3)),N=o.night;const sky=c.createLinearGradient(0,-1500,0,300);sky.addColorStop(0,N?'#1b2150':'#8fd0f4');sky.addColorStop(1,N?'#4a5a94':'#dff3fc');c.fillStyle=sky;c.fillRect(-2000,-1700,4000,2600);if(N)for(let i=0;i<30;i++){c.fillStyle='#fff6c8';c.beginPath();c.arc(-1500+(i*617)%3000,-1450+(i*271)%800,5,0,7);c.fill();}
  c.fillStyle=N?'#2f5f94':'#4f9fd4';c.fillRect(-2000,250,4000,1300);line([-2000,250,2000,250],10);for(let i=0;i<8;i++)line([500+i*170,310+(i%3)*60,600+i*170,310+(i%3)*60],10,N?'#5f8cc0':'#bfe6fa');const f=x=>-820+ (x+1450)*.46+Math.sin(x*.006)*36;const P=[[-2000,1500],[-2000,-880],[-1450,-820]];for(let x=-1400;x<=900;x+=50)P.push([x,f(x)]);P.push([980,300],[980,1500]);poly(P,N?'#3d6a48':'#74b13a',N?'#294a33':'#548a28',10,-12,12);for(let i=0;i<9;i++){const x=-1300+i*240;at(x,f(x)+110+(i%2)*90,0,()=>{poly([[-60,40],[0,-110],[60,40]],N?'#2f5a44':'#3d8a4c',N?'#1f3f30':'#2a6636');},.8);}
  at(-1640,-856,0,()=>{box(-150,-220,300,220,6,'#efe0bd','#cdb98f');poly([[-190,-210],[0,-360],[190,-210]],'#d9734f','#a94e33');box(-40,-140,80,140,6,'#8a5a36','#65402a');box(60,-160,60,60,4,N?'#ffe08a':'#bfe6fa',N?'#f3b93c':'#8cc6e6');});
  const boat=(x)=>at(x,300+Math.sin(t*2)*8,0,()=>{line([0,-60,0,-420],22);poly([[14,-410],[14,-120],[190,-120]],'#fff','#ddd3e2');poly([[-14,-370],[-14,-120],[-130,-120]],'#fff','#ddd3e2');poly([[-220,-70],[240,-70],[170,50],[-160,50]],'#e4302f','#b3242c');});
  const bx=o.sail!=null?1200+es(U(o,t)/o.sail)*700:1200;boat(bx);if(o.who!==0){const x=o.sail!=null?bx-60:-1420+k*2420,y=o.sail!=null?200:f(Math.min(x,900))-(x>900?60:0);at(x,y,o.sail!=null?0:.42,()=>{c.save();c.scale(-1,1);props.barrowMum({spin:-14,laugh:o.laugh},t);c.restore();},.36);}
  if(o.dad){at(-1470,-836,0,()=>{for(const s of[-1,1])line([s*18,0,s*18,-60],22,'#3d5a85');box(-44,-150,88,100,24,'#e4302f','#b3242c');oval(0,-190,48,48,'#fff','#ddd3e2');poly([[-50,-196],[-40,-244],[40,-244],[50,-196],[0,-216]],'#6b3f22','#4c2b16',1,-1,5);line([-14,-172,14,-172],10,'#6b3f22');line([44,-130,110,-120],24,'#e4302f');line([44,-110,110,-100],24,'#e4302f');});}},
 photo:(o,t)=>{box(-270,-640,540,620,14,...wood);box(-225,-595,450,530,6,'#bfe3cf','#8fc0a6');const c=ctx();c.save();c.beginPath();c.rect(-225,-595,450,530);c.clip();at(0,-330,Math.sin(.2)*.2,()=>mumLaugh(1),1.45);c.restore();c.lineWidth=8;c.strokeStyle=INK;c.strokeRect(-225,-595,450,530);line([-190,-420,-110,-570],14,'rgba(255,255,255,.6)');},
 cakeB:(o,t)=>{oval(0,0,250,42,'#fff','#ddd3e2');box(-190,-170,380,170,26,'#f9bccf','#e08fae');box(-190,-196,380,70,30,'#fff','#e6d7ea');const n=o.n||5;for(let i=0;i<n;i++){const x=-140+i*280/(n-1);box(x-10,-280,20,90,5,'#5bb9b4','#2b8f8c');if(!o.out)oval(x,-306+Math.sin(t*9+i)*3,12,22,'#ffb13d','#f28a2e',0,4);else{const q=t*2+i;line([x,-290,x+16*Math.sin(q),-330,x-12*Math.sin(q),-380],7,'#cfc8dc');}}},
 slipP:o=>slip(0,0,o.k||1),
 feetD:(o,t)=>{for(const s of[-1,1])box(s*110-62,-620,124,560,16,'#3d5a85','#2c4469');slip(-104,0,.92);const q=o.wig?Math.sin(t*6)*.08:0;at(110,0,q,()=>{box(-60,-86,180,86,40,'#fff','#ddd3e2');box(-60,-150,110,90,14,'#fff','#ddd3e2');line([-56,-120,46,-120],9,'#5bb9b4');oval(96,-34,22,20,'#f6d9b0','#d9b98a',0,5);});},
 hedge:(o,t)=>{const u=U(o,t),sh=o.shake!=null&&u>o.shake?Math.sin(t*34)*9*Math.max(0,1-(u-o.shake)*1.3):0;box(-1700,-560,3400,560,60,'#3f8a2c','#2d6a1f');for(let r=0;r<3;r++)for(let i=0;i<14;i++)at(-1640+i*252+(r%2)*120+sh,-420+r*210,0,()=>PROPS.bush({}),(1.0+((i*5+r*3)%4)*.07));if(o.gap)oval(0,-190,170,200,'#22401a','#162b11');},
 gWall:(o,t)=>{const w=9000,h=o.h||5200,c=ctx();c.fillStyle='#a3a8b4';c.fillRect(-w/2,-h,w,h);const g=c.createLinearGradient(0,-h,0,0);g.addColorStop(0,'rgba(50,54,70,.5)');g.addColorStop(1,'rgba(50,54,70,.08)');c.fillStyle=g;c.fillRect(-w/2,-h,w,h);for(let r=1;r<h/260;r++){line([-w/2,-r*260,w/2,-r*260],9,'#7d828f');for(let i=0;i<w/520;i++)line([-w/2+i*520+(r%2)*260,-r*260,-w/2+i*520+(r%2)*260,-(r-1)*260],9,'#7d828f');}line([-w/2,0,w/2,0],16);},
 cornerW:(o,t)=>{stone(1300,900,-650,0);line([0,0,0,-900],12);line([-1300,-900,0,-900],14);const c=ctx();c.save();c.transform(1,-.12,0,1,0,0);stone(700,900,350,1);c.restore();poly([[-1320,-900],[0,-900],[700,-984],[700,-1050],[0,-970],[-1320,-970]],'#f0e2c0','#cbb68a');},
 jokeWalls:(o,t)=>{const u=U(o,t),k=o.meet?es((u-o.meet)*1.6):0;for(const s of[-1,1])at(s*(560-k*250),0,0,()=>{const c=ctx();box(-300,-820,600,820,8,'#d9b98a','#b08f5e');for(let r=0;r<8;r++)for(let i=0;i<4;i++)if((r+i)%3)box(-280+i*146+(r%2)*36,-800+r*100,118,78,8,...(s<0?['#d9734f','#b3563a']:['#c9a05a','#a47d3c']),3,-3,5);oval(0,-470,190,170,'#f3e2bd','#d9c394',0,6);for(const e of[-1,1]){oval(e*70,-510,40,46,'#fff','#fff',0,6);oval(e*70-s*14,-506,17,22,INK,INK,0,0);}const m=(s<0)==!o.right?Math.abs(Math.sin(t*9)):0;o.meet!=null||1?oval(0,-400,44,10+m*24,'#7a2740','#5a1a30',0,6):0;});},
 doorF:(o,t)=>{stone(4200,2200,0,2);const c=ctx();const O=arch(560,1010);c.fillStyle='#efe0c0';c.fill(O);c.lineWidth=12;c.strokeStyle=INK;c.stroke(O);const I=arch(450,940);if(o.open){c.fillStyle='#ffdf9a';c.fill(I);c.save();c.clip(I);c.fillStyle='#f1dfb8';c.fillRect(-225,-940,450,560);c.fillStyle='#4f9a86';c.fillRect(-225,-380,450,300);c.fillStyle='#d9734f';c.fillRect(-225,-84,450,90);c.restore();c.lineWidth=10;c.stroke(I);poly([[-225,-800],[-400,-860],[-400,40],[-225,0]],...woodD);}else{c.fillStyle=wood[0];c.fill(I);c.save();c.clip(I);for(let i=-2;i<3;i++)line([i*90,-940,i*90,0],8,wood[1]);line([-225,-700,60,-700],26,'#3a3b45');line([-225,-240,60,-240],26,'#3a3b45');c.restore();c.lineWidth=12;c.strokeStyle=INK;c.stroke(I);oval(130,-440,34,34,'#3a3b45','#26272e');}
  for(const s of[-1,1]){box(s*860-190,-980,380,440,8,'#fff','#ddd3e2');box(s*860-160,-950,320,380,4,o.lit?'#ffe08a':'#bfe6fa',o.lit?'#f3b93c':'#8cc6e6');line([s*860,-950,s*860,-570],14,'#fff');line([s*860-160,-760,s*860+160,-760],14,'#fff');for(const q of[-1,1])box(s*860+q*270-70,-990,140,460,6,'#2b8f8c','#1f6c6b');box(s*860-200,-530,400,80,10,'#d9734f','#a94e33');for(let i=0;i<7;i++)oval(s*860-160+i*54,-550,28,24,i%2?'#f08fb0':'#66b34c',i%2?'#cf6b8f':'#4f9a3a',0,5);}box(-330,-14,660,54,8,'#d9cdb4','#b3a586');},
 benchS:o=>{box(-560,-230,1120,60,10,'#d9cdb4','#b3a586');box(-600,-172,1200,176,8,'#e2cda6','#ab9167');},
 bushF:o=>{PROPS.bush(o);},
 vanG:(o,t)=>carD(0,o),
 plantG:o=>{for(let i=-3;i<4;i++)line([0,-150,i*34,-280,i*62,-330+Math.abs(i)*26],30,INK);for(let i=-3;i<4;i++)line([0,-150,i*34,-280,i*62,-330+Math.abs(i)*26],17,gr[0]);poly([[-80,-160],[80,-160],[58,0],[-58,0]],...grD);},
 biscG:o=>{oval(0,0,210,42,'#e7e9ee','#b9bdc8');for(const[x,y]of[[-90,-14],[0,-20],[90,-14],[-46,-44],[46,-44],[0,-74]]){oval(x,y,56,24,...gr);for(const q of[-1,1])oval(x+q*18,y-4,6,4,'#5d626e','#5d626e',0,0);}},
 tblG:o=>{const w=o.w||900;for(const s of[-1,1])box(s*(w/2-40)-20,-370,40,370,6,...grD);box(-w/2,-400,w,50,10,...grL);},
 signC:o=>{line([0,-1160,0,-960],10);box(-330,-980,660,220,14,...grD);T('CELLS',-60,-826,140,'#fff');line([220,-920,220,-820],24,'#fff');poly([[170,-840],[270,-840],[220,-780]],'#fff','#fff',0,0,4);},
 stairD:(o,t)=>{const c=ctx(),k=o.flat!=null?es((U(o,t)-o.flat)*7):0;box(-820,-90,1640,620,16,...grL);box(-700,-50,1400,560,8,'#3c404c','#2a2d37');const P=(i,s)=>{const q=1-i/9*.5;return s*640*q;};for(let i=0;i<9;i++){const y=-30+i*58,x=P(i,1);if(k<.5){box(-x,y,2*x,30,3,'#dfe3ea','#b6bbc8',2,-2,6);box(-x,y+30,2*x,28,2,'#8d93a3','#6a7080',0,0,5);}}if(k>=.5){poly([[-650,-34],[650,-34],[330,496],[-330,496]],'#dfe3ea','#a3a8b4');for(let i=0;i<4;i++)line([-260+i*170,20+i*20,-150+i*100,430],12,'#fff');}
  for(const s of[-1,1]){line([s*760,-70,s*760,-520,s*760,-520.1],34,INK);line([s*760,-70,s*760,-520,s*760,-520.1],18,'#f3bd32');oval(s*760,-540,44,44,'#f3bd32','#c98f1c');line([s*740,-470,s*380,120],30,INK);line([s*740,-470,s*380,120],15,'#f3bd32');}},
 lift:(o,t)=>{const u=U(o,t),k=o.close!=null?1-es((u-o.close)/.6):o.open!=null?es((u-o.open)/.6):o.k??0;box(-360,-1060,720,1060,10,...grL);box(-290,-960,580,960,4,'#eef0f4','#c9cdd6');if(o.in)o.in(t);box(-120,-1040,240,66,10,'#2a2d37','#1d1f27');T(o.fl||'0',0,-988,54,'#ffb13d');const c=ctx();c.save();c.beginPath();c.rect(-290,-960,580,960);c.clip();for(const s of[-1,1])box(s<0?-290-k*280:k*280,-960,290,960,2,...gr);c.restore();c.lineWidth=10;c.strokeStyle=INK;c.strokeRect(-290,-960,580,960);oval(430,-520,30,30,'#ffe08a','#f3b93c',0,6);},
 jarB:(o,t)=>jar(0,0,o.k||3,t,1,o.off),
 rackP:(o,t)=>{const r=o.fall!=null?es((U(o,t)-o.fall)*1.5)*(o.deg||.9)+(U(o,t)>o.fall?0:Math.sin(t*20)*.012):0;const w=o.w||760,h=o.h||1500,c=ctx();c.save();c.translate(w/2,0);c.rotate(r);c.translate(-w/2,0);rack(w,h,t,o.sd||0);c.restore();},
 rackW:(o,t)=>rack(o.w||5200,o.h||1900,t,o.sd||0),
 sevenJ:(o,t)=>{for(let i=0;i<7;i++)jar(-300+i*100,i%2?0:-14,.62,t,0,1);},
 jarOne:(o,t)=>jar(0,0,1,t,1,o.off),
 vdoor:(o,t)=>{const u=U(o,t),k=o.k??(o.stop!=null?Math.min(o.stop,(o.from||0)+u*(o.v||.1)):Math.min(1,(o.from||0)+u*(o.v||.1)));box(-620,-1300,1240,1300,20,...grD);box(-500,-1180,1000,1180,4,o.out||'#1f2129',o.out||'#1f2129');box(-60,-1290,120,90,10,'#e4302f','#b3242c');const x=500-1000*k;const c=ctx();c.save();c.beginPath();c.rect(-506,-1186,1126,1190);c.clip();box(x,-1180,1020,1180,6,...gr);for(let i=0;i<4;i++)oval(x+60,-1080+i*320,22,22,...grL);oval(x+280,-600,130,130,...grL);line([x+190,-600,x+370,-600],24);line([x+280,-690,x+280,-510],24);c.restore();box(500,-1300,120,1300,10,...grD);if(o.stk){at(-300+ (x+500)*.0,-34,0,()=>stick(),1);}},
 doorEd:(o,t)=>{const u=U(o,t),k=es(u/(o.hit||.5));box(-1500,-1500,3000,1500,0,'#d9dce3','#c3c7d1');box(-1500,-40,3000,300,0,'#6f6a7e','#5a5568');box(-900,-1500,120,1480,4,...grD);const x=760-360*k+(k>=1?Math.sin(u*40)*5*Math.max(0,1-(u-(o.hit||.5))*2):0);at(-190,-40,0,()=>stick(),2.9);box(x,-1500,1500,1490,6,...gr);for(let i=0;i<4;i++)oval(x+90,-1300+i*360,34,34,...grL);},
 chairX:o=>{for(const s of[-1,1])box(s*150-18,-640,36,640,8,...wood);for(let i=0;i<3;i++)box(-150,-600+i*110,300,52,8,...wood);box(-190,-270,380,46,12,...wood);for(const s of[-1,1])box(s*160-18,-226,36,236,8,...woodD);},
 lights:(o,t)=>{const u=U(o,t);for(let i=0;i<(o.n||44);i++){const v=.35+(i*37%50)/90,d=(i*53%97)/97*1.2,q=u*v+ (o.pre||0)-d*.5;if(q<0)continue;const y=-(q%1.7)*(o.h||2600),x=-(o.w||1700)/2+((i*271)%997)/997*(o.w||1700)+Math.sin(t*2+i)*50;G(x,y,95,'255,220,110',.6);oval(x,y,20,20,'#fff0a0','#ffcf4a',0,4);for(const s of[-1,1])oval(x+s*7,y-3,2.4,4,INK,INK,0,0);line([x-7,y+6,x,y+12,x+7,y+6],3.2);}},
 shards:o=>{for(let i=0;i<46;i++){const x=-980+(i*613+i*i*37)%1960,y=-90+(i*53)%170,k=.6+(i*29%50)/50;at(x,y,(i*1.7)%6.28,()=>poly([[-26,10],[4,-30],[30,14]],'#d9ecf6','#a8c4d6',1,-1,5/k),k);}},
 pond:(o,t)=>{oval(0,0,820,150,'#5fb2e4','#3f8fc4');for(const[x,y,w]of[[-380,-20,130],[260,30,160],[-60,70,120]])oval(x+Math.sin(t+x)*14,y,w,9,'#bfe6fa','#bfe6fa',0,0);for(const x of[-760,-700,740,790])line([x,20,x+10,-170],14,'#4f9a3a');},
 pondF:(o,t)=>{const c=ctx();c.fillStyle='#5fb2e4';c.beginPath();c.ellipse(0,0,812,144,0,0,Math.PI);c.lineTo(-812,0);for(let i=0;i<=20;i++)c.lineTo(-812+i*81.2,Math.sin(t*4+i)*8);c.fill();for(let i=0;i<4;i++)line([-460+i*250,60+(i%2)*34,-360+i*250,60+(i%2)*34],10,'#bfe6fa');},
 seaw:(o,t)=>{for(const[x,y,l,s]of[[-122,-30,150,1],[-74,-96,44,-1],[70,-92,44,1],[124,-20,170,-1]]){const q=Math.sin(t*2+x)*8;line([x,y,x+s*22+q,y+l*.5,x-s*6+q,y+l],26,INK);line([x,y,x+s*22+q,y+l*.5,x-s*6+q,y+l],14,'#3f9b57');}oval(10,-66,42,20,'#3f9b57','#2c7541');},
 mudF:o=>{for(const s of[-1,1])for(const[x,y,r]of[[0,-150,26],[-16,-90,30],[14,-50,30],[0,-14,40]])oval(s*46+x,y,r,r*.8,'#7a5433','#553a22',0,0);},
 puddM:o=>{oval(0,0,180,26,'#8a6244','#65452d');},
 wheelP:(o,t)=>at(0,-100,(o.ws||0)*t,()=>{oval(0,0,100,100,'#3a3b45','#26272e');oval(0,0,62,62,'#e4302f','#b3242c');line([-58,0,58,0],11);line([0,-58,0,58],11);oval(0,0,14,14,'#f3bd32','#c98f1c',0,4);}),
 bookM:(o,t)=>{poly([[-420,-20],[-340,-150],[340,-150],[420,-20]],'#8f2338','#6b1729');for(const s of[-1,1]){poly([[0,-40],[s*380,-40],[s*310,-170],[0,-140]],'#fffdf2','#ddd3b8',0,0,8);for(let i=0;i<4;i++)line([s*50,-66-i*20,s*(310-i*16),-66-i*20],5,'#a9a4b8');}poly([[-24,-146],[24,-146],[34,40],[0,10],[-34,40]],'#e4302f','#b3242c');at(150,-160,0,()=>snail({smile:1},t),.32);},
 duckS:(o,t)=>{const u=U(o,t),f=o.fall!=null?es((u-o.fall)*3):0;at(f*200,f*330,f*1.9,()=>{P3.duck({hat:1,angry:0,look:o.look},t);for(const s of[-1,1]){box(s*34-34,-30,86,34,14,'#e4302f','#b3242c');box(s*34-38,-4,94,12,5,'#fff','#ddd3e2',1,-1,4);line([s*34-4,-26,s*34+20,-22],5,'#fff');}});},
 wallBad:o=>{},
 boardS:o=>{box(-900,-1300,1800,900,10,...woodD);box(-850,-1250,1700,800,4,'#2f6a52','#245340');T('?',0,-700,420,'#dff0e6');},
 chalk:o=>{box(-50,-14,40,16,5,'#fff','#ddd3e2');box(14,-14,46,16,5,'#fff','#ddd3e2');},
 libr:o=>{for(const x of[-1,1])at(x*560,0,0,()=>PROPS.shelf({w:700,h:1150},0));},
 curt:(o,t)=>{const k=o.k??es((U(o,t)-(o.cl||0))/.5);box(-460,-1300,920,860,10,'#fff','#ddd3e2');box(-420,-1260,840,780,4,'#bfe6fa','#8cc6e6');line([0,-1260,0,-480],16,'#fff');for(const s of[-1,1])box(s<0?-560:560-(180+380*k),-1340,180+380*k,940,10,'#e4302f','#a91f24');line([-600,-1346,600,-1346],26);line([-600,-1346,600,-1346],13,'#8a5a36');},
 tears:(o,t)=>{for(const s of[-1,1])for(let i=0;i<3;i++){const q=(t*1.4+i/3)%1;oval(s*(90+q*150),-q*80+q*q*260,13,17,'#7cc4ee','#4f9fd4',0,4);}},
 cable:o=>{},
 spoonS:o=>{line([-150,0,60,-20],20);line([-150,0,60,-20],9,'#dfe5ee');oval(104,-24,50,24,'#dfe5ee','#aab3c4');}};
export const holds={...H3,
 stick:(o,t)=>at(30,-20,o.r??-.5,()=>stick(),o.k||.78),
 spoonD:(o,t)=>{line([0,40,0,-90],20);line([0,40,0,-90],9,'#dfe5ee');oval(0,-124,30,42,'#dfe5ee','#aab3c4');},
 spade:o=>at(-30,250,o.r??.12,()=>props.spadeP({k:1.3})),
 fish:(o,t)=>at(0,-20,-1+Math.sin(t*14)*.25,()=>{oval(140,0,150,62,'#7cc4ee','#4f9fd4');poly([[10,0],[-60,-56],[-60,56]],'#7cc4ee','#4f9fd4');oval(230,-14,13,14,'#fff','#fff',0,5);oval(232,-14,6,7,INK,INK,0,0);line([262,20,282,14],7);}),
 hatG:o=>at(0,-20,o.r||0,()=>{oval(0,-20,112,26,...grD);oval(0,-86,118,50,...gr);box(-88,-50,176,22,4,'#f3bd32','#c98f1c');}),
 slipH:o=>slip(0,20,.8,.3),slipsH:o=>{slip(-10,30,.8,.35);slip(30,60,.8,.15);},
 hank:(o,t)=>poly([[-90,-20],[0,-50],[90,-16],[70+Math.sin(t*4)*8,90],[0,70],[-74,96]],...gr),
 wheelH:o=>at(30,-10,0,()=>{props.wheelP({},0);},.92),
 chalkH:o=>box(-10,-50,20,56,5,'#fff','#ddd3e2'),
 letterP:o=>{HOLDS.letter(o);},
 jars7:(o,t)=>at(0,0,0,()=>{box(-250,-6,500,30,8,...grD);for(let i=0;i<7;i++)jar(-204+i*68,i%2?0:-8,.42,t,0,1);}),
 jarH:(o,t)=>jar(0,30,.9,t,1,o.off),
 tieH:o=>{poly([[-26,-30],[26,-30],[40,90],[0,130],[-40,90]],...grD);},
 snailH:(o,t)=>at(0,40,0,()=>snail({up:1},t),.62),
 duckH:(o,t)=>at(20,60,0,()=>props.duckS({},t),.72),
 cakeP:o=>{poly([[-70,0],[80,0],[80,-70],[-70,-40]],'#f9bccf','#e08fae');poly([[-70,-40],[80,-70],[60,-96],[-60,-60]],'#fff','#e6d7ea');},
 bowlH:(o,t)=>at(0,20,0,()=>soup(t,o),.95)};
export const poses={...Q3,
 lean1:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:140,y:-478,kind:'open',r:-1.0,front:1}}),
 dig:(s,t)=>({l:{x:20,y:-300+Math.sin(t*7)*40,kind:'fist',r:0,front:1},r:{x:110,y:-420+Math.sin(t*7)*40,kind:'fist',r:-.2,front:1}}),
 biteT:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:20,y:-520,kind:'fist',r:-.1,front:1}}),
 shoul:s=>({l:{x:170,y:-300,kind:'open',r:0,front:1},r:{x:220,y:-320,kind:'open',r:0,front:1}}),
 legsU:s=>({l:{x:-90,y:-300,kind:'fist',r:0},r:{x:90,y:-300,kind:'fist',r:0}}),
 throwP:(s,t)=>({l:{x:-120,y:-320,kind:'fist',r:0},r:{x:180,y:-720,kind:'open',r:-1}}),
 tableH:s=>({l:{x:-130,y:-330,kind:'open',r:0,front:1},r:{x:110,y:-420,kind:'fist',r:0,front:1}})};
// ------------------------------------------------------------ sets
export const sets={...S2,...S3,
 field:(K,o)=>{K.ground('#d9b45a');K.hills();K.scatter('pine',24,-60,60,-44,-26,6,10);K.scatter('bush',8,-20,20,-14,-10,.8,1.3);return{sky:true};},
 gyard:(K,o)=>{K.ground();return{sky:true};}};
const V=(a,b)=>({name:'void',bg:[a,b]});
export const KT={name:'room.kitchen'},BD={name:'room.bedroom'},LV={name:'room.living'},LVB={name:'room.living',bare:true},LIB={name:'room.living',bare:true,win:0,deco:'none',wall:'#d9c39a'},CLW={name:'room.living',bare:true,win:0,deco:'none',wall:'#efe0b8',low:'#c98a52'},CL={name:'room.classroom',board:'A B C'},SHOP={name:'room.shop',bare:true},Y='yard',R='road',ME={name:'meadow',seed:5},FD={name:'field',seed:3},HILL={name:'hill',seed:4},GY={name:'gyard',seed:2},
 OF={name:'room.office',bare:true,win:0,deco:'none',wall:'#b3b7c1',low:'#8f949f'},VT={name:'room.cellar',bare:true,win:0},
 DARK=V('#2a2650','#0d0a1f'),BLUE=V('#5a5f96','#2a2750'),WARM=V('#f3cf8e','#c98a4a'),PINK=V('#f3b6b0','#c4707a'),SKY=V('#aee0fa','#5fb0e4'),MINT=V('#bfe3cf','#6fae92'),GREY=V('#b9bdc8','#6d7280'),GOLD=V('#ffeec2','#eebf78'),SOIL=V('#8a6244','#4a3322'),VD=V('#4a4f6a','#1d1f30');
export const v=(i,set,cam,actors=[],props=[],q={})=>[i,{set,cam,actors,props,...q}];
export const N={time:'night'},SU={time:'sunset'},DM={time:'dream'},AU={season:'autumn'};
const SZ={wide:4.3,full:2.5,medium:1.42,close:.98,ecu:.56};
export const c=(on,size,ex={})=>{const k=((cast[on]||{}).scale||1);return{on,size,h:SZ[size]*(k<1?k*.82+.18:k),...ex};};
// kitchen table in front of the people
export const TB=(...q)=>[p('table',0,.45,{cloth:1,w:720}),...q];
export const TW=(...q)=>[p('table',0,.45,{cloth:1,w:980}),...q];
export const ON=(name,x,ex={})=>p(name,x,.46,{y:.67,shadow:false,...ex});
export const BW=(x,ex={})=>ON('bowl',x,{scale:.72,...ex});
export const FRONT=(o={},z=-1)=>p('doorF',0,z,{shadow:false,...o});
export const RACKS=(o={})=>[p('rackW',0,-2.45,{shadow:false}),p('rackP',-3.3,-1.5,{sd:2,h:1700}),p('rackP',3.3,-1.5,{sd:5,h:1700}),...(o.more||[])];
export const crowd=(z=-1,f='flat',po='idle',ex={})=>['g1','g2','g3','g4','g5'].map((id,i)=>a(id,-2.4+i*1.2,z-(i%2)*.35,Array.isArray(f)?f[i]:f,Array.isArray(po)?po[i]:po,(2-i)*8,ex));
// the inside of a doorway, seen from the dark hall: wall painted over the picture with a hole in it
export const doorway=(o={})=>(g,{W:w,H:h})=>{const x0=w*(o.x??.3),x1=w*(o.x2??.7),y=h*(o.y??.06);g.save();g.beginPath();g.rect(0,0,w,h);const q=x1-x0;g.moveTo(x0,h);g.lineTo(x0,y+q*.3);g.quadraticCurveTo(x0,y,x0+q/2,y);g.quadraticCurveTo(x1,y,x1,y+q*.3);g.lineTo(x1,h);g.closePath();g.fillStyle=o.col||'#e9d3a4';g.fill('evenodd');g.lineWidth=50;g.strokeStyle=INK;const P=()=>{g.beginPath();g.moveTo(x0-16,h+40);g.lineTo(x0-16,y+q*.3);g.quadraticCurveTo(x0-16,y-16,x0+q/2,y-16);g.quadraticCurveTo(x1+16,y-16,x1+16,y+q*.3);g.lineTo(x1+16,h+40);g.stroke();};P();g.lineWidth=30;g.strokeStyle='#8a5a36';P();g.restore();};
// a child at the table stands on a stool
export const KD=(id,x,face,pose='idle',yaw=20,ex={})=>a(id,x,.02,face,pose,yaw,{y:{k7:.44,k9:.38,k12:.24,k15:.12}[id],noShadow:true,...ex});
// looking out through our own front door
export const OUT=(o={})=>({draw:o.dim?both(dim(o.dim),doorway(o)):doorway(o)});
export const FO={name:'forest',season:'autumn',seed:4};
export const D=(x,o={})=>p('fdoor',x,-2.42,{shadow:false,...o});
