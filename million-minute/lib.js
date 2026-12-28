// Cast, props and helpers for "What If You Got a Million Dollars Every Minute?"
import{oval,box,line,poly,at,hand,PAL,INK,HOLDS,ctx}from'/engine/rig.js'
import{PROPS}from'/engine/props.js'
import{build as build0,S,W,LENGTH,vig,dim,both,x,p,a,walk,doorway,cast as C4,props as P4,holds as H4,poses as Q4,sets as S4}from'./base4.js'
export{S,W,LENGTH,vig,dim,both,x,p,a,walk,doorway}
export const build=build0
const G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
const T=(s,x,y,px,col=INK,al='center')=>{const c=ctx();c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.font=`${px}px "Lilita One"`;c.fillText(s,x,y);};
const U=(o,t)=>Math.max(0,t-(o.T0||0)-(o.t0||0)),sat=x=>Math.max(0,Math.min(1,x)),es=x=>{x=sat(x);return x*x*(3-2*x);};
// value over time inside a shot: K(o.k, u) with keys [[time,value],...]
const KV=(k,u,d=.16)=>{if(k==null)return 0;if(typeof k=='number')return k;let i=0;while(i<k.length-1&&u>=k[i+1][0])i++;const A=i?k[i-1][1]:k[0][1],B=k[i][1];return i?A+(B-A)*es((u-k[i][0])/d):B;};
const wood=['#b57a45','#8d5a2f'],woodD=['#8a5a36','#65402a'],gold=['#f8cf4d','#d99f1e'],wh=['#f2f0f4','#cfccd6'],bk=['#2b2c38','#1b1c26'],gn=['#8fcf8a','#5aa257'],cs=['#b0763f','#80502a'],glass=['#bfe6fa','#8cc6e6'],lit=['#ffe08a','#f3b93c'];
// a hat that draws itself: the engine asks for its name once per head
const HT=f=>({toString(){try{f();}catch(e){}return'none';}});
const topHat=(y=-96,k=1,r=0,C=['#343a52','#20243a'])=>at(0,y,r,()=>{box(-92,-150,184,150,14,...C);box(-92,-46,184,30,2,'#e4302f','#a91f24',2,-2,6);oval(0,0,150,26,...C);},k);
const crownP=(C=['#f8cf4d','#d99f1e'],D=['#e4302f','#b3242c'])=>{poly([[-92,-92],[-104,-190],[-50,-142],[0,-212],[50,-142],[104,-190],[92,-92]],...C);for(const x of[-54,0,54])oval(x,-116,10,10,...D,0,4);};
const PK=['#f58fb0','#cf6b8f'],YL=['#f8cf4d','#d99f1e'];
const teal=['#3fb0aa','#2b8f8c'];
const coins=()=>{for(let i=0;i<4;i++){oval(20,-398+i*46,17,17,...gold,0,5);oval(20,-398+i*46,8,8,'#fff2b0','#f8cf4d',0,0);}};
const PEN={top:'coat',topC:'dark',pant:'dark',shoe:'black',hair:'short',hairC:wh,wrinkles:true,tache:true,scale:1.06};
export const cast={...C4,
 you:{base:'hero',scale:.92},k4:{base:'hero',scale:.5},k7:{base:'hero',scale:.62},
 mum:{base:'woman'},mumH:{base:'woman',hat:HT(()=>crownP(PK,YL))},youH:{base:'hero',scale:.92,hat:HT(()=>crownP(teal,YL))},
 baker:{base:'man',top:'cardigan',topC:'white',pant:'dark',hat:'beanie',hatC:'white',tache:true,hair:'none'},
 bakerR:{base:'man',top:'cardigan',topC:'white',pant:'dark',shades:true,tache:true,hair:'none',hat:HT(()=>{at(0,0,0,()=>{oval(0,-88,180,32,'#f0cf7c','#cfa650');box(-90,-170,180,84,20,'#f0cf7c','#cfa650');});topHat(-160,.86,.1,['#7d55b5','#5b3a8c']);at(10,-190,-.1,()=>crownP(),.8);})},
 bakerR2:{base:'man',top:'cardigan',topC:'white',pant:'dark',shades:true,tache:true,hair:'none',hat:HT(()=>{oval(0,-88,180,32,'#f0cf7c','#cfa650');box(-90,-170,180,84,20,'#f0cf7c','#cfa650');topHat(-160,.86,.1,['#7d55b5','#5b3a8c']);})},
 plum:{base:'grandma',topC:'purple',hairC:wh,scale:.9},
 farmer:{base:'man',top:'plaid',topC:'green',hat:'straw',hatC:'red',tache:true,beard:false,hairC:['#a8703f','#80502a']},
 postman:{base:'postman'},
 busd:{base:'man',top:'jacket',topC:'navy',hat:'cap',hatC:'navy',hair:'short',hairC:bk,tache:false,shades:true},
 lampL:{base:'woman',topC:'yellow',hair:'long',hairC:['#7a4a2a','#56321a'],clip:false,shades:true},
 sailor:{base:'man',top:'cardigan',topC:'navy',hat:'beanie',hatC:'navy',hair:'short',hairC:wh,tacheC:wh,tache:true,beard:true},
 cloudM:{base:'man',top:'suit',topC:'purple',pant:'dark',hair:'spiky',hairC:bk,tache:true},
 m1:{base:'man',top:'suit',topC:'dark',pant:'dark',shoe:'black',hair:'curly',hairC:['#7a4a2a','#56321a'],tache:false},m2:{base:'woman',top:'suit',topC:'dark',hair:'bun',hairC:bk,clip:false},m3:{base:'man',top:'suit',topC:'dark',pant:'dark',shoe:'black',hair:'none',tache:true,hairC:bk},
 f1:{base:'woman',topC:'teal',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},f2:{base:'man',top:'cardigan',topC:'orange',hair:'curly',hairC:bk,tache:false,beard:true},f3:{base:'boy',topC:'navy'},
 pennyY:{base:'hero',topC:'navy',pant:'brown',hair:'short',hairC:['#7a4a2a','#56321a'],scale:.92},
 dadP:{base:'woman',topC:'teal',hair:'bun',hairC:['#7a4a2a','#56321a'],clip:false}};
const penny=(o)=>{const q={...PEN,...o};Object.defineProperty(q,'strap',{enumerable:true,get(){try{coins();}catch(e){}return false;}});return q;};
cast.penny=penny({hat:HT(()=>topHat())});cast.pennyN=penny({});cast.pennyH=penny({hat:HT(()=>crownP(PK,YL))});cast.pennyB={...PEN,hat:HT(()=>topHat())};
// ------------------------------------------------------------ the suitcases
const bill=(x,y,r=0,k=1)=>at(x,y,r,()=>{box(-46,-24,92,48,6,...gn,2,-2,5);oval(0,0,13,13,'#e9f7e2','#b9dfb3',0,3);},k);
const mcase=(o,t,k=0,m=1)=>{const lh=56+150*k;
 if(o.feet){const q=t*9+(o.ph||0);for(const s of[-1,1]){const u=Math.max(0,Math.sin(q+(s>0?Math.PI:0)));box(s*70-34,-26-u*22,68,26,12,'#f3a52c','#c97a1a',2,-2,6);}}
 at(0,o.feet?-22-Math.abs(Math.sin(t*9+(o.ph||0)))*10:0,o.feet?Math.sin(t*9+(o.ph||0))*.06:0,()=>{
 if(k>.04){box(-168,-184-lh,336,lh+14,22,...cs);box(-148,-168-lh,296,lh,12,'#d9604a','#a9402f',3,-3,6);if(m){const c=ctx();c.save();c.beginPath();c.rect(-164,-184-lh,328,lh+20);c.clip();for(let r=0;r<3;r++)for(let i=0;i<4;i++)bill(-114+i*76+(r%2)*10,-168-k*(74-r*34),(i*7+r*5)%3*.09-.09,.96);c.restore();}}
 else box(-168,-240,336,70,24,...cs);
 box(-168,-190,336,190,24,...cs);for(const s of[-1,1])box(s*104-15,-190,30,190,2,'#d9a56a','#b07c44',2,-2,5);
 line([-46,-104,-46,-70,0,-62],0.01);box(-52,-112,104,30,14,'#80502a','#5f3a1d',2,-2,6);oval(0,-180,27,27,...gold,0,6);T('$',0,-166,38,'#a5741a');});};
const caseS=(x,y,k,v=0)=>at(x,y,0,()=>{const C=v%3==0?cs:v%3==1?['#a56b38','#754825']:['#bd8449','#8c5a30'];box(-168,-240,336,240,24,...C,8,-7,9);line([-164,-178,164,-178],8);for(const s of[-1,1])box(s*104-15,-240,30,240,2,'#d9a56a','#b07c44',2,-2,5);oval(0,-178,26,26,...gold,0,6);box(-50,-108,100,28,14,'#80502a','#5f3a1d',2,-2,6);},k);
const heap=(o,t)=>{const n=o.cols||12,k=o.k||.62,w=350*k,h=236*k,R=o.rows||4;for(let r=0;r<R;r++){const m=o.wall?n:n-r;for(let i=0;i<m;i++){const s=(i*7+r*13)%5,x=(i-(m-1)/2)*w+(s-2)*5*k+(o.wall&&r%2?w/2:0);const sh=o.shiver?Math.sin(t*30+i*3+r)*2:0;caseS(x+sh,-r*h,k,i*2+r);}}};
const clockF=(r,h,o={})=>{oval(0,0,r*1.16,r*1.16,...(o.gold?gold:woodD));oval(0,0,r*.98,r*.98,o.lit?'#fff3c4':'#fffbe9','#e6d9bd');for(let i=0;i<12;i++){const q=i*Math.PI/6;line([Math.sin(q)*r*.86,-Math.cos(q)*r*.86,Math.sin(q)*r*(i%3?.78:.7),-Math.cos(q)*r*(i%3?.78:.7)],r*(i%3?.03:.05));}T('12',0,-r*.44,r*.24);T('3',r*.55,r*.08,r*.24);T('6',0,r*.66,r*.24);T('9',-r*.55,r*.08,r*.24);const m=(h%1)*Math.PI*2,H=(h%12)/12*Math.PI*2;line([0,0,Math.sin(H)*r*.46,-Math.cos(H)*r*.46],r*.1);line([0,0,Math.sin(m)*r*.72,-Math.cos(m)*r*.72],r*.06);oval(0,0,r*.07,r*.07,'#e4302f','#b3242c',0,5);};
const hr=(o,t)=>o.run?o.run[0]+(o.run[1]-o.run[0])*es((U(o,t)-(o.run[3]||0))/o.run[2]):o.h??12;
const plate=(w=170)=>{oval(0,0,w,w*.2,'#fff','#ddd3e2');oval(0,-4,w*.66,w*.11,'#f3eef6','#ddd3e2',0,4);};
const slice=(k=1,bite)=>at(0,0,0,()=>{poly([[-92,-6],[96,-6],[96,-104],[-92,-78]],'#f6d58c','#d9ad55');box(-92,-62,188,16,4,'#e4576a','#b83a50',2,-2,5);poly([[-96,-76],[98,-104],[98,-134],[-60,-124],[-100,-100]],'#f9bccf','#e08fae');oval(56,-146,20,20,'#e4302f','#b3242c',0,5);if(bite){const c=ctx();for(const[x,y]of[[-96,-20],[-90,-54],[-96,-90],[-86,-118]])oval(x,y,26,24,o_bg,o_bg,0,0);}},k);
const o_bg='#f4f1ea';
const cakeB=(o,t)=>{oval(0,0,250,40,'#fff','#ddd3e2');box(-190,-190,380,190,24,'#f9bccf','#e08fae');box(-190,-110,380,18,2,'#fff','#e6d7ea',2,-2,5);box(-196,-214,392,64,28,'#fff','#e6d7ea');for(let i=0;i<7;i++)oval(-168+i*56,-160,24,20,'#fff','#e6d7ea',0,5);for(const s of[-1,0,1])oval(s*116,-226,21,21,'#e4302f','#b3242c',0,5);
 if(o.cut){poly([[20,-216],[196,-216],[196,4],[20,-6]],'#f6d58c','#d9ad55');box(24,-120,170,18,2,'#e4576a','#b83a50',2,-2,5);line([20,-216,108,-190,196,-216],0.01);}
 const h=o.stub?16:84;box(-13,-222-h,26,h+4,6,'#7cc4ee','#4f9fd4',2,-2,6);if(o.on!==0){G(0,-250-h,220,'255,205,110',.4);oval(Math.sin(t*8)*3,-250-h,13,25,'#ffb13d','#f28a2e',Math.sin(t*7)*.12,5);}};
const shopF=(o,t)=>{const C=o.col||['#f7e2b4','#d9b982'],A=o.aw||['#3fb0aa','#2b8f8c'];box(-760,-1420,1520,1420,8,...C);poly([[-840,-1400],[-660,-1800],[660,-1800],[840,-1400]],'#d9734f','#a94e33');box(-440,-1390,880,200,20,...woodD);T(o.title||'SHOP',0,-1244,o.ts||150,'#fff2cf');
 box(-680,-860,700,560,10,'#fff','#ddd3e2');box(-640,-824,620,486,6,...(o.dark?['#3b4470','#2a3155']:lit));if(o.goods&&!o.dark)o.goods(t);else if(o.goods){const c=ctx();c.save();c.globalAlpha=.25;o.goods(t);c.restore();}
 box(180,-900,420,900,10,'#fff','#ddd3e2');box(216,-864,348,864,6,...(o.door||['#8a3f4e','#672c39']));box(260,-810,260,300,6,...(o.dark?['#3b4470','#2a3155']:glass));oval(530,-400,17,17,...gold);if(o.sign)signD(390,-470,o.sign,.62);
 for(let i=0;i<10;i++)poly([[-750+i*150,-1120],[-600+i*150,-1120],[-590+i*150,-900],[-765+i*150,-900]],i%2?'#fff':A[0],i%2?'#ddd3e2':A[1],2,-2,7);};
const signD=(x,y,L,k=1,r=0)=>at(x,y,r,()=>{line([-120,-90,0,-170,120,-90],8);oval(0,-170,10,10,'#8d93a3','#6a7080',0,4);box(-210,-100,420,60+L.length*96,18,'#fff6da','#e3cb95');L.forEach((q,i)=>T(q,0,-6+i*96,i?66:88,i?INK:'#c9302c'));},k);
const toys=t=>{at(-500,-345,0,()=>PROPS.car({c:'red'},0),.3);oval(-200,-410,60,60,'#4a8fd6','#336aa3');box(-120,-420,70,80,6,'#f3bd32','#c98f1c');box(-100,-490,60,70,6,'#e4302f','#b3242c');};
const hats=t=>{at(-520,-350,0,()=>topHat(0,.9));at(-300,-350,0,()=>{oval(0,0,150,26,'#f0cf7c','#cfa650');box(-80,-86,160,84,30,'#f0cf7c','#cfa650');},.9);at(-120,-260,0,()=>crownP(),.75);};
const jars=t=>{for(let r=0;r<2;r++){box(-640,-560+r*200,620,22,2,...wood);for(let i=0;i<6;i++)box(-610+i*98,-640+r*200,66,80,14,...PAL[['red','teal','yellow','purple','green','orange'][(i+r*2)%6]].slice(0,2),3,-3,6);}};
const cloudD=(x,y,k)=>at(x,y,0,()=>{const L=[[-130,0,80],[-50,-50,100],[60,-40,96],[140,6,72],[0,20,110]];for(const[a,b,r]of L)oval(a,b,r,r*.78,'#fff','#dfe6f2');for(const[a,b,r]of L)oval(a,b,r*.86,r*.64,'#fff','#fff',0,0);},k);
const wbill=(x,y,s)=>bill(x,y,s,1);
const instr={violin:()=>{oval(0,30,46,56,'#b5622d','#8a4419');oval(0,-40,36,42,'#b5622d','#8a4419');oval(0,-6,24,22,'#b5622d','#8a4419',0,0);line([0,-70,0,-190],22);line([0,-70,0,-190],10,'#4b2f20');line([0,50,0,-180],3,'#fff');},
 trumpet:()=>{line([-60,0,150,0],30);line([-60,0,150,0],16,gold[0]);poly([[140,-14],[230,-64],[230,64],[140,14]],...gold);for(let i=0;i<3;i++)line([10+i*32,-8,10+i*32,-44],12,gold[1]);oval(-64,0,12,18,...gold,0,5);}};
export const props={...P4,
 case:(o,t)=>{const u=U(o,t),k=KV(o.k,u,o.d);const j=o.shake?Math.sin(t*46)*5*o.shake:0,b=o.breath?1+.05*Math.sin(u*3.4):1;const c=ctx();c.save();c.translate(j,0);c.scale(1/b,b);mcase(o,t,k,o.money??1);c.restore();},
 caseX:(o,t)=>caseS(0,0,1,o.v||0),
 heap,
 ducks:(o,t)=>{const n=o.n||10,g=o.g||250;for(let i=n-1;i>=0;i--)at(-i*g,(i%3)*16-10,0,()=>mcase({feet:o.still?0:1,ph:i*1.1},t,0,0),(o.k||.62));},
 bounce:(o,t)=>{const n=o.n||16;for(let i=0;i<n;i++){const q=t*7+i*1.9;at(((i*383)%997)/997*(o.w||3800)-(o.w||3800)/2,-Math.abs(Math.sin(q))*(90+(i*53)%150)-(i%4)*50,Math.sin(q*.5+i)*.35,()=>caseS(0,0,o.k||.6,i));}},
 rainC:(o,t)=>{const u=U(o,t);for(let i=0;i<(o.n||26);i++){const q=u*(1.1+(i%5)*.14)-((i*37)%26)/26*(o.d||2.4)+(o.pre||0);if(q<0)continue;at(((i*271)%997)/997*3600-1800,-2300+Math.min(1,q)*2300,(1-Math.min(1,q))*(i%2?2:-2),()=>caseS(0,0,o.k||.55,i));}},
 billsUp:(o,t)=>{const u=U(o,t);for(let i=0;i<(o.n||30);i++){const q=(u*.7+((i*37)%30)/30)%1,x=((i*271)%997)/997*(o.w||2400)-(o.w||2400)/2;const c=ctx();c.save();c.globalAlpha=1-q*q;at(x+Math.sin(t*3+i)*60,-q*(o.h||1500),Math.sin(t*4+i)*.7,()=>bill(0,0),o.k||1.1);c.restore();}},
 billOut:(o,t)=>{const u=U(o,t);for(let i=0;i<2;i++){const q=sat((u-i*.16)/.4);if(!q)continue;at(q*(210+i*120),-190-Math.sin(q*3.14)*220+q*150,q*.5-i*.3,()=>{box(-46,-24,92,48,6,...gn,2,-2,5);T('1',0,17,42,'#2d6a34');},1.1);}},
 bills:o=>{for(let r=0;r<(o.r||3);r++)for(let i=0;i<(o.n||6)-r;i++)bill((i-((o.n||6)-r-1)/2)*96,-24-r*46,((i*5+r)%3-1)*.05);},
 tower:(o,t)=>{box(-330,-2500,660,2500,8,'#e6d9bd','#c4b38c');for(let i=0;i<16;i++)box(-300+(i*173)%480,-2380+((i*331)%2200),110,52,6,'#d6c6a2','#bda97e',2,-2,4);poly([[-400,-2480],[0,-3280],[400,-2480]],'#4a6472','#33474f');box(-220,-2420,440,420,200,'#3a3450','#28233a');const s=o.ring?Math.sin(t*7)*.4:0;at(0,-2390,s,()=>{poly([[-60,40],[60,40],[120,300],[-120,300]],...gold);oval(0,316,26,26,...woodD);});at(0,-1560,0,()=>clockF(270,hr(o,t),{lit:o.lit}));box(-120,-560,240,560,120,...woodD);},
 clockB:(o,t)=>clockF(o.r||360,hr(o,t),o),
 watchB:(o,t)=>{const r=300;at(0,-r-10,o.sw?Math.sin(t*2.4)*.06:0,()=>{box(-34,-r*1.42,68,90,16,...gold);const c=ctx();c.lineWidth=30;c.strokeStyle=INK;c.beginPath();c.arc(0,-r*1.5,50,0,7);c.stroke();c.lineWidth=14;c.strokeStyle=gold[0];c.stroke();oval(0,0,r*1.12,r*1.12,...gold);oval(0,0,r*.94,r*.94,'#fffbe9','#e6d9bd');for(let i=0;i<12;i++){const q=i*Math.PI/6;line([Math.sin(q)*r*.84,-Math.cos(q)*r*.84,Math.sin(q)*r*.72,-Math.cos(q)*r*.72],i%3?8:15);}const h=hr(o,t),m=(h%1)*6.283,H=(h%12)/12*6.283;line([0,0,Math.sin(H)*r*.44,-Math.cos(H)*r*.44],28);line([0,0,Math.sin(m)*r*.68,-Math.cos(m)*r*.68],17);if(!o.stop){const q=Math.floor(t*2)/2*2.2;line([0,0,Math.sin(q)*r*.76,-Math.cos(q)*r*.76],6,'#e4302f');}else line([0,0,Math.sin(.02)*r*.76,-r*.76],6,'#e4302f');oval(0,0,20,20,'#e4302f','#b3242c',0,5);});},
 paper:(o,t)=>{box(-330,-900,660,900,14,'#fff6da','#e9d6a4');const L=o.L||['$1,000,000','EVERY MINUTE','','NOON - MIDNIGHT'];L.forEach((q,i)=>T(q,0,-760+i*108,i==0?108:70,i==0?'#2c7541':INK));for(let i=0;i<(o.n??2);i++)line([-240,-310+i*46,(i%2?120:240),-310+i*46],7,'#c9b487');line([-200,-90,200,-90],8);if(o.sig!=null){const k=o.sig===1?1:es((U(o,t)-o.sig)/.6),c=ctx();c.save();c.beginPath();c.rect(-220,-240,440*k,240);c.clip();line([-170,-110,-110,-200,-90,-110],10,'#30486f');line([-90,-110,-40,-190,-10,-110],10,'#30486f');line([-10,-120,60,-170,150,-116],10,'#30486f');c.restore();}},
 loafP:(o,t)=>at(0,-60,0,()=>HOLDS.baguette({r:o.r??0}),1.2),
 shopF:(o,t)=>shopF({...o,goods:{toys,hats,jars}[o.g]},t),
 signD:o=>signD(0,o.dy||0,o.L,o.k||1,o.r||0),
 doorS:(o,t)=>{box(-1700,-1700,3400,1700,0,...(o.wall||['#f7e2b4','#d9b982']));box(-330,-1330,660,1330,10,'#fff','#ddd3e2');box(-280,-1280,560,1280,6,...(o.door||['#8a3f4e','#672c39']));box(-210,-1200,420,420,8,'#3b4470','#2a3155');oval(220,-560,24,24,...gold);signD(0,-660,o.L,1.05,Math.sin(t*2)*.03);},
 bath:(o,t)=>{for(const s of[-1,1])oval(s*230,-22,40,24,'#d99f1e','#a5741a');poly([[-400,-330],[400,-330],[300,-40],[-300,-40]],...gold);box(-430,-370,860,60,28,...gold);line([330,-370,330,-520,250,-500],30);line([330,-370,330,-520,250,-500],16,gold[0]);for(let i=0;i<7;i++)oval(-280+i*82,-386-(i%2)*18,46,36,'#fff','#dfe6f2',0,5);oval(-220,-180,40,60,'#fff2b0','#fff2b0',.3,0);},
 horse:(o,t)=>{box(-420,-960,840,900,10,...gold);box(-350,-890,700,760,4,'#a9c4d4','#86a5b8');const c=ctx();c.save();c.beginPath();c.rect(-346,-886,692,752);c.clip();oval(0,-60,560,200,'#7f9f5f','#5f7d44',0,0);poly([[-230,-120],[-190,-420],[-40,-560],[150,-300],[170,-120]],'#9a6a44','#754c2e');poly([[-90,-640],[90,-660],[150,-420],[110,-250],[-10,-250],[-90,-420]],'#9a6a44','#754c2e');oval(52,-280,82,62,'#c99a78','#a67a5a');for(const s of[-1,1]){poly([[s*60-30,-640],[s*70-16,-740],[s*50+16,-640]],'#9a6a44','#754c2e');oval(s*58+10,-500,28,34,'#fff','#fff',0,6);oval(s*58+8,-488,12,16,INK,INK,0,0);line([s*86+10,-552+(s>0?14:14),s*30+10,-576],10);oval(s*28+52,-290,8,12,INK,INK,0,0);}poly([[-60,-660],[-170,-560],[-150,-380],[-90,-440]],'#4b2f20','#33200f');line([20,-240,54,-256,92,-240],8);for(let i=0;i<2;i++){const q=(t*.8+i*.5)%1;oval(-44,-450+q*180,13,19,'#7cc4ee','#4f9fd4',0,4);}c.restore();c.lineWidth=9;c.strokeStyle=INK;c.strokeRect(-350,-890,700,760);line([-120,-960,0,-1080],8);line([120,-960,0,-1080],8);},
 barrowM:(o,t)=>{at(-10,-330,0,()=>{for(let r=2;r>=0;r--)for(let i=0;i<5-r;i++)bill((i-(4-r)/2)*92,-20-r*42,((i*5+r)%3-1)*.12);});P4.barrow({...o},t);},
 light:(o,t)=>{const c=ctx();if(o.beam){const q=Math.sin(t*1.2);c.fillStyle='rgba(255,236,150,.35)';c.beginPath();c.moveTo(0,-2560);c.lineTo(2600*q,-3000);c.lineTo(2600*q,-2100);c.fill();}poly([[-380,0],[380,0],[230,-2300],[-230,-2300]],'#fff','#ddd3e2');for(let i=0;i<3;i++){const y=-300-i*760,w=q=>380-150*(q/2300);poly([[-w(-y),y],[w(-y),y],[w(-y+360),y-360],[-w(-y+360),y-360]],'#e4302f','#b3242c');}box(-290,-2360,580,80,10,'#3a3b45','#26272e');box(-170,-2700,340,340,10,...lit);line([-60,-2700,-60,-2360],8);line([60,-2700,60,-2360],8);poly([[-230,-2690],[0,-2960],[230,-2690]],'#e4302f','#b3242c');box(-90,-300,180,300,90,...woodD);for(const y of[-1000,-1700])box(-44,y,88,130,40,...glass);},
 drum:(o,t)=>{oval(0,-170,170,170,'#e4302f','#b3242c');oval(0,-170,138,138,'#fff6da','#e9d6a4');line([60,-170+Math.sin(t*12)*20,190,-300],16);oval(56,-170+Math.sin(t*12)*20,26,26,'#fff','#ddd3e2',0,5);},
 bridge:(o,t)=>{const W2=o.w||2600,c=ctx(),b=new Path2D();b.moveTo(-W2,0);b.lineTo(-W2,-560);b.lineTo(W2,-560);b.lineTo(W2,0);b.lineTo(760,0);b.quadraticCurveTo(720,-430,0,-430);b.quadraticCurveTo(-720,-430,-760,0);b.closePath();c.fillStyle='#b9b0a2';c.fill(b);c.save();c.clip(b);for(let r=0;r<8;r++)for(let i=-14;i<15;i++)box(i*190+(r%2)*95-90,-560+r*76,178,66,8,(i*7+r*3)%4?'#c9c0b0':'#b3a996','#9b917f',3,-3,4);c.restore();c.lineWidth=12;c.strokeStyle=INK;c.stroke(b);box(-W2-20,-600,2*W2+40,60,10,'#e2d9c6','#b3a996');},
 parap:o=>{box(-2600,-330,5200,330,4,'#b9b0a2','#9b917f');for(let r=0;r<4;r++)for(let i=-14;i<15;i++)box(i*190+(r%2)*95-90,-320+r*80,178,70,8,(i*7+r*3)%4?'#c9c0b0':'#b3a996','#9b917f',3,-3,4);box(-2620,-380,5240,66,10,'#e2d9c6','#b3a996');},
 cloudS:(o,t)=>{const k=Math.sin(t*1.6)*16;line([0,0,20,-300,0,-560+k],6);cloudD(0,-640+k,1);at(120,-470+k,.1,()=>{box(-70,-40,140,76,10,'#fff6da','#e3cb95');T('$$$',0,18,54,'#2c7541');});},
 deck:o=>{if(o.flip)ctx().scale(-1,1);line([-250,0,60,-300],30,INK);line([-250,0,60,-300],16,wood[0]);line([210,0,-150,-250],30,INK);line([210,0,-150,-250],16,wood[0]);poly([[-230,-560],[-190,-570],[40,-150],[230,-190],[240,-160],[20,-110]],'#3fb0aa','#2b8f8c');},
 post:(o,t)=>{if(o.on){G(0,-1390,620,'255,214,110',.55);}line([0,0,0,-1280],40);line([0,0,0,-1280],22,'#4a4f60');box(-60,-30,120,34,8,'#4a4f60','#383c4b');poly([[-70,-1470],[70,-1470],[48,-1290],[-48,-1290]],...(o.on?lit:['#59607a','#454b62']));poly([[-90,-1466],[0,-1550],[90,-1466]],'#4a4f60','#383c4b');},
 cakeB,slice:(o,t)=>{plate();if(o.bite){at(24,-6,0,()=>slice(.66));for(const[x,y]of[[-90,-10],[-66,-16],[-108,-18]])oval(x,y,9,7,'#d9ad55','#b58a3a',0,3);}else at(0,-6,0,()=>slice(1));},plate:o=>{plate();for(const[x,y]of[[-30,-10],[14,-14],[44,-6]])oval(x,y,8,6,'#d9ad55','#b58a3a',0,3);},
 dome:(o,t)=>{const u=U(o,t),k=o.lift!=null?es((u-o.lift)/.5):0;plate();at(0,-6,0,()=>slice(1));at(k*150,-k*330,k*.5,()=>{const c=ctx();c.globalAlpha=.62;poly([[-140,0],[-124,-130],[-70,-190],[70,-190],[124,-130],[140,0]],'#a9d8f0','#7db9d8');c.globalAlpha=1;box(-52,-216,104,34,10,'#7db9d8','#5b97b8');line([-100,-40,-92,-110,-60,-150],10,'#fff');});},
 hatP:o=>at(0,92,0,()=>crownP(o.c=='teal'?teal:o.c=='gold'?gold:PK,o.c=='gold'?['#e4302f','#b3242c']:YL)),
 hatT:o=>topHat(0,o.k||1),
 forkP:o=>{line([0,60,0,-70],20);line([0,60,0,-70],9,'#dfe5ee');for(const s of[-1,0,1])line([s*18,-70,s*18,-130],8,'#8d93a3');line([-20,-70,20,-70],16,'#8d93a3');},
 marks:(o,t)=>{line([-150,0,-150,-1000],10,'#7d5230');for(let i=0;i<9;i++){const y=-250-i*78;line([-150,y,-10,y],9,'#5b5566');T(String(i+3),50,y+20,58,'#5b5566');}at(-60,-250-8*78-60,.6,()=>{line([0,0,130,0],26);line([0,0,130,0],13,'#f3bd32');poly([[-34,0],[0,-13],[0,13]],'#f6d9b0','#d9b88c',1,-1,5);});},
 bookB:o=>{poly([[-420,-20],[-340,-190],[340,-190],[420,-20]],'#7d55b5','#5b3a8c');for(const s of[-1,1])poly([[0,-46],[s*380,-46],[s*310,-206],[0,-176]],'#fffdf2','#ddd3b8',0,0,8);T('YOU',-180,-120,66);T('$3',-180,-60,74,'#c9302c');for(let i=0;i<4;i++)line([50,-76-i*26,310-i*14,-76-i*26],5,'#a9a4b8');line([-100,-40,-30,-52],0.01);},
 bowlC:(o,t)=>{poly([[-170,-150],[170,-150],[110,0],[-110,0]],'#7cc4ee','#4f9fd4');oval(0,-150,170,36,'#f6e3b0','#e0c47c');line([40,-150,110,-330],24);line([40,-150,110,-330],11,wood[0]);},
 stuck:(o,t)=>{plate(220);box(-150,-130,300,126,18,'#8a6244','#65452d');box(-150,-150,300,44,18,'#a97a55','#7d5433');const s=Math.sin(t*20)*.05;at(20,-150,.2+s,()=>{line([0,0,0,-210],26);line([0,0,0,-210],13,wood[0]);oval(0,-220,36,44,...wood);});},
 crumb:o=>{for(const[x,y,r]of[[-46,0,20]])oval(x,y,r,r*.8,'#e0a050','#b87a30',.3,5);line([40,10,80,-20,110,12],16,INK);line([40,10,80,-20,110,12],8,'#d9b884');line([110,12,150,40,180,4],16,INK);line([110,12,150,40,180,4],8,'#d9b884');},
 half:o=>{at(0,-40,0,()=>{box(-120,-44,240,88,40,'#dd9a3c','#c07c28',0,-10,8);for(let i=0;i<3;i++)line([-60+i*56,-26,-36+i*56,8],10,'#f3cd86');oval(124,0,26,42,'#fbeccb','#e3cb95');});},
 winH:(o,t)=>{shopWin(o,t);},
 smoke:(o,t)=>{for(let i=0;i<4;i++){const q=(t*.35+i/4)%1;const c=ctx();c.save();c.globalAlpha=(1-q)*.8;line([Math.sin(q*6+i)*60,-q*500,Math.sin(q*6+i+1)*70,-q*500-80,Math.sin(q*6+i+2)*60,-q*500-160],24,'#fff');c.restore();}},
 bill1:o=>{box(-190,-190,380,190,14,...gn,5,-5,9);oval(0,-95,64,64,'#e9f7e2','#b9dfb3',0,6);T('1',0,-60,104,'#2d6a34');for(const s of[-1,1])T('1',s*150,-140,48,'#2d6a34');},
 bakery:(o,t)=>{P4.bakery(o,t);if(o.dark){box(-780,-824,800,486,6,'#3b4470','#2a3155');const c=ctx();c.save();c.globalAlpha=.5;for(let r=0;r<2;r++)box(-780,-560+r*200,800,24,2,...woodD);c.restore();}},
 flour:o=>{oval(0,-10,330,46,'#fff','#e2dbe8');oval(-120,-40,130,60,'#fff','#e2dbe8',0,7);oval(110,-50,150,72,'#fff','#e2dbe8',0,7);oval(0,-20,250,44,'#fff','#fff',0,0);},
 blueH:(o,t)=>{const d=o.dark;if(!d)G(-60,-500,900,'255,214,120',.4);box(-560,-760,1120,760,10,...(d?['#6f7690','#565c75']:['#f3e2c0','#d3b98e']));poly([[-660,-740],[-420,-1220],[420,-1220],[660,-740]],...(d?['#5b4a63','#43364c']:['#c8623f','#9a452c']));box(250,-1360,150,260,6,...(d?['#6f7690','#565c75']:['#c9a37e','#a07b58']));box(-120,-520,260,520,120,...(d?['#3b5a86','#2a4469']:['#3f8fe0','#2c6cb4']));oval(90,-250,15,15,...gold);for(const x of[-450,230]){box(x,-560,220,220,8,...(d?['#2a3155','#1d2342']:lit));line([x+110,-560,x+110,-340],9,'#fff');line([x,-450,x+220,-450],9,'#fff');}if(!d)for(let i=0;i<3;i++){const q=(t*.3+i/3)%1,c=ctx();c.save();c.globalAlpha=1-q;oval(330+q*90,-1400-q*260,40+q*50,34+q*40,'#fff','#e6e2ee',0,5);c.restore();}},
 glowW:(o,t)=>{G(0,-650,900,'255,205,100',.8);box(-200,-865,400,430,6,...lit);line([0,-865,0,-435],14,'#fff');line([-200,-650,200,-650],14,'#fff');},
 sillU:o=>{box(-460,-330,920,80,12,'#d9734f','#a94e33');box(-1500,-256,3000,256,0,'#9a93ad','#9a93ad',0,0,0);for(let i=-5;i<6;i++)box(i*240,-200,200,96,16,'#8a83a0','#7a7392',2,-2,5);},
 winU:(o,t)=>{shopWin2(o,t);}};
// a cottage window seen from outside, with a family laying the table
const shopWin=(o,t)=>{box(-2400,-1900,4800,1900,0,'#cdbfa6','#cdbfa6');for(let r=0;r<16;r++)for(let i=-10;i<11;i++)if((i*7+r*5)%3==0)box(i*240+(r%2)*110,-1880+r*118,200,96,16,'#bcae93','#a4967c',2,-2,5);box(-620,-1500,1240,1060,10,'#fff','#ddd3e2');box(-560,-1440,1120,940,4,'#ffe2a0','#f3c878',0,0);
 box(-420,-690,840,60,10,...wood);for(const x of[-230,230])at(x,-690,0,()=>plate(90));at(0,-690,0,()=>PROPS.cake({},t),.8);for(const s of[-1,1]){const c=ctx();const k=Math.sin(t*3+s)*8;oval(s*380,-930+k,96,96,'#fff','#efe4f2');oval(s*380,-1000+k,104,60,s<0?'#8a4c28':'#2b2c38',s<0?'#66361b':'#1b1c26',0,7);box(s*380-90,-850+k,180,170,40,s<0?'#ea5a50':'#4f9a57',s<0?'#c23f3f':'#36733d');for(const e of[-1,1])line([s*380+e*32-14-s*20,-930+k,s*380+e*32+14-s*20,-930+k],9);line([s*380-20-s*20,-890+k,s*380-s*20,-876+k,s*380+20-s*20,-890+k],7);}
 box(-420,-690,840,60,10,...wood);line([0,-1440,0,-500],22,'#fff');line([-560,-1000,560,-1000],22,'#fff');for(const s of[-1,1])box(s*740-100,-1500,200,1060,8,'#2b8f8c','#1f6c6b');box(-660,-440,1320,80,12,'#d9734f','#a94e33');};
const shopWin2=(o,t)=>{box(-2400,-1900,4800,1900,0,'#9a93ad','#9a93ad',0,0,0);for(let r=0;r<16;r++)for(let i=-10;i<11;i++)if((i*7+r*5)%3==0)box(i*240+(r%2)*110,-1880+r*118,200,96,16,'#8a83a0','#7a7392',2,-2,5);box(-420,-1180,840,860,10,'#fff','#ddd3e2');box(-370,-1130,740,760,4,'#ffe2a0','#f3c878',0,0);at(0,-330,0,()=>{},1);const u=U(o,t),k=es(u/.5);for(const s of[-1,1])box(s*(410+k*150)-(150*(.4+.6*k))/1,-1180,300*(.4+.6*k),860,8,'#2b8f8c','#1f6c6b');box(-460,-330,920,80,12,'#d9734f','#a94e33');};
export const holds={...H4,
 case:(o,t)=>at(0,170,0,()=>mcase({},t,0,0),o.k||.62),caseO:(o,t)=>at(0,90,0,()=>mcase({},t,1,1),o.k||.7),
 pw:(o,t)=>at(0,-46,0,()=>props.watchB({h:o.h||12},t),.17),
 paperH:o=>at(0,40,o.r||0,()=>{if(o.flip)ctx().scale(-1,1);props.paper({},0);},.24),
 penH:o=>{line([-20,40,40,-70],18);line([-20,40,40,-70],8,'#30486f');},
 violin:()=>at(-20,-30,.9,instr.violin,.9),trumpet:()=>at(-20,-10,-.15,instr.trumpet,.9),
 forkH:o=>at(0,0,.5,()=>props.forkP({}),1),forkC:o=>at(0,0,.5,()=>{props.forkP({});box(-34,-170,68,52,8,'#f6d58c','#d9ad55');box(-34,-184,68,20,8,'#f9bccf','#e08fae',2,-2,5);}),
 bookP:o=>at(0,-10,o.r||0,()=>{if(o.flip)ctx().scale(-1,1);box(-120,-150,240,220,12,'#7d55b5','#5b3a8c');box(-90,-120,180,70,8,'#fff6da','#e3cb95');T('OWED',0,-66,58);}),
 bowlH:(o,t)=>at(0,60,0,()=>props.bowlC({},t),.75),
 hatPH:o=>at(0,100,0,()=>props.hatP({c:o.c}),.9),hatTH:o=>topHat(20,.95,o.r||0),
 rope:o=>{line([0,0,60,60,170,40],14,INK);line([0,0,60,60,170,40],7,'#d9b884');},
 halfH:o=>at(0,0,o.r||0,()=>props.half({}),.8),bagU:(o,t)=>at(0,90,Math.PI+Math.sin(t*16)*.12,()=>mcase({},t,1,0),.8),
 sliceH:o=>at(0,0,0,()=>{plate(130);slice(.8);}),
 knifeH:o=>{line([0,50,0,0],24);line([0,50,0,0],11,woodD[0]);poly([[-16,0],[16,0],[16,-150],[-6,-170],[-16,-140]],'#dfe5ee','#aab3c4');},
 lightH:(o,t)=>at(20,60,0,()=>props.light({},t),.13),
 cloudH:(o,t)=>at(0,0,0,()=>props.cloudS({},t),.72),pencil:o=>{line([-40,0,70,-40],24);line([-40,0,70,-40],12,'#f3bd32');}};
export const poses={...Q4,
 two:s=>({l:{x:-60,y:-330,kind:'fist',r:0,front:1},r:{x:60,y:-330,kind:'fist',r:0,front:1}}),
 ear:s=>({l:{x:-122,y:-268},r:{x:150,y:-590,kind:'fist',r:-1.2,front:1}}),
 look:s=>({l:{x:-110,y:-290},r:{x:78,y:-420,kind:'fist',r:-1.1,front:1}}),
 sip:s=>({l:{x:-100,y:-300},r:{x:60,y:-520,kind:'fist',r:-1.1,front:1}}),
 give:s=>({l:{x:-110,y:-290},r:{x:205,y:-440,kind:'open',r:-.2,front:1}}),
 put:s=>({l:{x:170,y:-600,kind:'open',r:-.6,front:1},r:{x:235,y:-640,kind:'open',r:-.8,front:1}}),
 pockets:s=>({l:{x:-150,y:-262,kind:'fist',r:2.6},r:{x:150,y:-262,kind:'fist',r:.5}}),
 yank:(s,t)=>({l:{x:120,y:-300+Math.sin(t*18)*14,kind:'fist',r:.3,front:1},r:{x:160,y:-300+Math.sin(t*18)*14,kind:'fist',r:.3,front:1}}),
 hatOn:(s,t)=>({l:{x:-122,y:-268},r:{x:120,y:-740,kind:'open',r:-2,front:1}}),
 play:(s,t)=>({l:{x:-40+Math.sin(t*9)*50,y:-470,kind:'fist',r:0,front:1},r:{x:130,y:-520,kind:'fist',r:-.5,front:1}})};
export const sets={...S4,
 river:(K,o,{THREE:H})=>{K.ground();const w=new H.Mesh(new H.PlaneGeometry(7,90),new H.MeshBasicMaterial({color:'#58b0e2'}));w.rotation.x=-Math.PI/2;w.position.set(0,.01,-20);K.add(w);for(let i=0;i<22;i++){const m=new H.Mesh(new H.PlaneGeometry(.9,.05),new H.MeshBasicMaterial({color:'#cfeafb'}));m.rotation.x=-Math.PI/2;m.position.set(((i*37)%60)/10-3,.03,1-i*1.1);K.add(m);}K.hills();K.trees([['tree_big',-9,-12,6],['pink',8,-13,5.2],['tree_can',12.5,-9,5]]);K.bill('cot_front',-14,-18,5.4,{sh:.95});K.bill('cot_q',15,-20,5.4,{sh:.95});K.scatter('pine',30,-60,-12,-44,-24,5,9);K.scatter('pine',30,12,60,-44,-24,5,9);K.scatter('bush',8,-16,-5,-9,-3,.7,1.2);K.scatter('bush',8,5,16,-9,-3,.7,1.2);K.scatter('flowers',6,-12,-4.5,-5,-2.5,.5,.8);K.scatter('flowers',6,4.5,12,-5,-2.5,.5,.8);return{sky:true};},
 sea:(K,o)=>{K.ground('#4f9fd4');K.hills();return{sky:true};}};
const V=(a,b)=>({name:'void',bg:[a,b]});
export const KT={name:'room.kitchen'},KN={name:'room.kitchen',time:'night'},BD={name:'room.bedroom',time:'night'},HALL={name:'room.living',bare:true,win:0,wall:'#e3c59b'},HN={...HALL,time:'night'},SHOP={name:'room.shop'},SHB={name:'room.shop',bare:true},Y='yard',R='road',ST='street',ME={name:'meadow',seed:5},HILL={name:'hill',seed:4},RV='river',DARK=V('#2a2650','#0d0a1f'),BLUE=V('#5a5f96','#2a2750'),WARM=V('#f3cf8e','#c98a4a'),PINK=V('#f3b6b0','#c4707a'),SKY=V('#aee0fa','#5fb0e4'),MINT=V('#bfe3cf','#6fae92'),GOLD=V('#ffeec2','#eebf78'),MEM=V('#f6dcae','#d2a064');
export const v=(i,set,cam,actors=[],props=[],q={})=>[i,{set,cam,actors,props,...q}];
export const N={time:'night'},SU={time:'sunset'};
const SZ={wide:4.3,full:2.5,medium:1.42,close:.98,ecu:.56};
export const c=(on,size,ex={})=>{const k=((cast[on]||{}).scale||1);return{on,size,h:SZ[size]*(k<1?k*.82+.18:k),...ex};};
export const TB=(...q)=>[p('table',0,.45,{cloth:1,w:720}),...q];
export const ON=(name,x,ex={})=>p(name,x,.46,{y:.67,shadow:false,...ex});
export const FRONT=(o={},z=-1)=>p('doorF',0,z,{shadow:false,...o});
export const D=(x,o={})=>p('fdoor',x,-2.42,{shadow:false,...o});
export const BAK=(x=0,z=-3,o={})=>p('bakery',x,z,{shadow:false,...o});
export const PLM=(x=0,z=-3,o={})=>p('shopF',x,z,{shadow:false,title:"PLUM'S",g:'jars',col:['#e6d3ee','#c3a8d0'],aw:['#7d55b5','#5b3a8c'],...o});
export const WC=(o={})=>p('heap',0,-2.36,{wall:1,cols:4,rows:4,scale:.5,y:1.34,shadow:false,...o});
export const LV=[p('loafP',1.42,-1.02,{y:.73,scale:.55,shadow:false}),p('loafP',2.28,-1.02,{y:.73,scale:.55,shadow:false})];
export const DK=(x,z,o={})=>p('ducks',x,z,{shadow:false,...o});
export const CA=(x,z,o={})=>p('case',x,z,{scale:.8,...o});
export const goat=(x,z,o={})=>p('goat',x,z,{four:0,scale:.95,...o});
export const BR=(o={})=>p('bridge',0,-1,{shadow:false,...o});

// evening indoors: night outside the window, warm lamplight inside
export const LAMP=(g,{W:w,H:h})=>{g.save();g.globalCompositeOperation='multiply';const r=g.createRadialGradient(w/2,h*.55,h*.1,w/2,h*.5,w*.62);r.addColorStop(0,'#fff0cf');r.addColorStop(.55,'#f7cf98');r.addColorStop(1,'#b98676');g.fillStyle=r;g.fillRect(0,0,w,h);g.restore();};
export const lampLit=q=>{const n=q.set;if(n===KN||n===HN){q.time='lamp';q.draw=q.draw?both(q.draw,LAMP):LAMP;}return q;};
