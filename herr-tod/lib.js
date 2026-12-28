// Cast, props and helpers for "Was wäre, wenn der TOD bei euch zur Untermiete wohnt?"
import{oval,box,line,poly,at,hand,PAL,INK,HOLDS,ctx}from'/engine/rig.js'
import{PROPS}from'/engine/props.js'
import*as DE from'/engine/de.js'
import{props as P4,holds as H4,poses as Q4,sets as S4,build as build0,LENGTH,vig,dim,both,rings,thump,x,p,a,walk,S,W}from'./base4.js'
export{LENGTH,vig,dim,both,rings,thump,x,p,a,walk,S,W}
import{Q}from'./timing.js'
// talk:1 = the lips move exactly while this person's quoted words are heard
export const build=l=>{const o=build0(l),bad=[];const r=o.map((s,k)=>{const e=o[k+1]?.t??LENGTH,f=q=>{if(q.talk!==1)return q;const I=Q.filter(([a,b])=>b>s.t+.05&&a<e-.05).map(([a,b])=>[Math.max(0,a-s.t),b-s.t]);if(!I.length)bad.push(s.si+' '+(q.id||q.name));return{...q,talk:I};};return{...s,actors:(s.actors||[]).map(f),...(s.props?{props:s.props.map(f)}:{})};});if(bad.length)console.log('NO QUOTE',bad.join(', '));return r;};
const G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
const T=(s,x,y,px,col=INK,al='center')=>{const c=ctx();c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.font=`${px}px "Lilita One"`;c.fillText(s,x,y);};
const U=(o,t)=>Math.max(0,t-(o.T0||0)-(o.t0||0)),sat=x=>Math.max(0,Math.min(1,x)),es=x=>{x=sat(x);return x*x*(3-2*x);};
const wood=['#b57a45','#8d5a2f'],woodD=['#8a5a36','#65402a'],bk=['#2b2c38','#1b1c26'],gold=['#f3bd32','#c98f1c'],wht=['#fff','#ddd3e2'],PALE='#d9dcee',dead=['#8a7355','#66523a'],gry=['#c9d0dc','#97a0b2'];
const TODC={base:'man',top:'coat',topC:'black',pant:'black',shoe:'black',tache:false,hair:'none',skin:PALE,glove:'dark',scale:1.24};
export const cast={
 du:{base:'hero',scale:.7},du2:{base:'hero',scale:.7},
 tod:{...TODC,hat:'bowler',hatC:'black',bandC:'purple'},tod2:{...TODC,hat:'bowler',hatC:'black',bandC:'purple'},todO:{...TODC},
 mama:{base:'woman'},papa:{base:'man'},
 oma:{base:'grandma',scale:.88},omaH:{base:'grandma',scale:.88,hat:'helmet',hatC:'yellow'},
 baecker:DE.cast.baecker,lehrerin:DE.cast.lehrerin,nachbar:DE.cast.nachbar,
 fahrer:{base:'man',top:'suit',topC:'navy',pant:'navy',hat:'postcap',hatC:'navy',hair:'short',tache:true},
 frau:{base:'woman',topC:'navy',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},
 mann:{base:'man',top:'cardigan',topC:'orange',hair:'curly',hairC:bk,tache:false},
 kidA:{base:'boy',top:'tee',topC:'purple',pant:'dark',hair:'spiky',hairC:bk,scale:.72},
 kidB:{base:'hero',topC:'teal',pant:'brown',hair:'curly',hairC:['#e2703a','#b34f22'],scale:.7},
 kidC:{base:'hero',topC:'yellow',pant:'jeans',hair:'bob',hairC:['#7a4a2a','#56321a'],scale:.7},
 koenig:{base:'man',top:'coat',topC:'red',hat:'crown',tache:true,beard:true,hairC:['#f2f0f4','#cfccd6'],hair:'none'},
 leben:{base:'woman',topC:'yellow',hair:'curly',hairC:['#ee8a30','#c56a1b'],hat:'flowers',clip:false,scale:.84,wide:1.42}};
// ------------------------------------------------------------ small drawings
const hut=(k=1)=>at(0,0,0,()=>{oval(0,0,172,34,...bk);const q=new Path2D();box(-100,-126,200,128,70,...bk);box(-100,-40,200,28,4,'#7d55b5','#5d3d8d',4,-4,6);oval(0,0,172,20,bk[0],bk[0],0,0);},k);
const page=(x,y,w,h,L,px=60,col)=>{L.forEach((s,i)=>T(s,x+w/2,y+px*1.5+i*px*1.45,px,(col&&col[i])||'#3a3560'));};
const kalender=(k=1)=>at(0,0,0,()=>{box(-88,-120,176,240,12,...bk);box(-88,-120,30,240,6,'#494b5c','#2b2c38');line([40,-120,40,120],9,'#7d55b5');},k);
const fly=(o,t)=>{const zz=o.zz,f=zz?.06:Math.sin(t*(o.slow?7:26))*.35;
 for(const s of[-1,1])at(-6+s*6,-52,s*(.25+f*.6)-.25,()=>{oval(-26,-86,30,84,'#dff1fb','#b4d8ea',-.15,5);line([-26,-20,-30,-150],3,'#8cc6e6');});
 line([-88,-18,-190,-50],7);line([-88,-18,-196,-6],7);
 at(0,0,0,()=>{oval(-38,-24,62,20,'#c9a86a','#9c7d44',.05,6);for(const q of[-70,-44,-18])line([q,-40,q-4,-8],4,'#9c7d44');oval(36,-40,42,38,'#d9bb80','#ab8c50',0,6);
  if(zz){for(const s of[-1,1])line([36+s*17-10,-40,36+s*17,-34,36+s*17+10,-40],5);}else for(const s of[-1,1]){oval(36+s*17,-44,13,o.slow?10:15,'#fff','#fff',0,4);oval(38+s*17,-41,6,7,INK,INK,0,0);if(o.slow)line([36+s*17-14,-51,36+s*17+14,-50],6);}
  o.smile||zz?line([28,-22,36,-16,46,-22],4):line([30,-19,44,-19],4);for(const s of[-1,1])line([36+s*12,-76,36+s*26,-104],4);
  for(const s of[-20,0,22])line([s,-10,s-6,8],4);
  if(o.hat)poly([[14,-72],[60,-72],[36,-140]],'#e4302f','#b3242c',2,-2,5);});};
const card=(x,y,r,s,k=1,b=0)=>at(x,y,r,()=>{box(-52,-150,104,150,12,b?'#4a63b8':'#fff',b?'#33478c':'#ddd3e2',4,-4,6);if(b){for(let i=0;i<4;i++)line([-34+i*22,-136,-34+i*22,-14],4,'#8fa3e6');}else{T('A',-24,-104,40,s?'#d8232f':INK);if(s)at(4,-46,0,()=>poly([[0,28],[-32,-8],[-18,-28],[0,-12],[18,-28],[32,-8]],'#e4302f','#b3242c',1,-1,4));else at(4,-42,0,()=>{poly([[0,-36],[30,0],[-30,0]],bk[0],bk[1],0,0,4);oval(-15,4,15,14,...bk,0,0);oval(15,4,15,14,...bk,0,0);line([0,0,0,26],9);});}},k);
const tulp=(x,y,r,c,w)=>at(x,y,r,()=>{line(w?[0,0,-6,-110,40,-150]:[0,0,0,-150],15,INK);line(w?[0,0,-6,-110,40,-150]:[0,0,0,-150],7,w?dead[1]:'#3f9b57');at(w?44:0,w?-140:-150,w?2.2:0,()=>poly([[-30,0],[-36,-52],[-14,-34],[0,-62],[14,-34],[36,-52],[30,0]],...(w?dead:PAL[c].slice(0,2)),2,-2,6));});
const strauss=(w)=>{for(const[r,c]of[[-.42,'red'],[-.2,'yellow'],[0,'pink'],[.2,'red'],[.42,'yellow']])tulp(r*70,-20,r,c,w);poly([[-60,-60],[60,-60],[20,70],[-20,70]],'#f0e2c0','#cbb68a',4,-4,7);};
const glas=(x,y,c,k=1)=>at(x,y,0,()=>{box(-46,-118,92,118,18,...c);box(-30,-86,60,44,4,'#fff','#ddd3e2',2,-2,4);box(-40,-144,80,32,8,'#e4302f','#b3242c',3,-3,6);line([-34,-104,-34,-26],6,'rgba(255,255,255,.6)');},k);
const JAM=[['#c4283a','#8e1b2b'],['#e08a2a','#b0641a'],['#7d3f8f','#592a68'],['#c4283a','#8e1b2b'],['#6f8f3a','#4e6a26']];
const daisy=(x,y,k=1)=>at(x,y,0,()=>{line([0,0,0,-70],9,INK);line([0,0,0,-70],5,'#3f9b57');for(let q=0;q<7;q++)oval(Math.cos(q*.9)*24,-84+Math.sin(q*.9)*24,14,14,'#fff','#ddd3e2',0,4);oval(0,-84,15,15,...gold,0,4);},k);
const wall=(c='#fbf1d8',d='#e0d0ac')=>{const q=ctx();q.fillStyle=c;q.fillRect(-2600,-2200,5200,2200);for(const x of[-1500,-560,560,1500])box(x-34,-2200,68,2200,2,'#5b3d2c','#432b1e',4,-4,7);for(const s of[-1,1]){line([s*600,-1060,s*1460,-60],50,INK);line([s*600,-1060,s*1460,-60],36,'#5b3d2c');}box(-2600,-1130,5200,70,2,'#5b3d2c','#432b1e');};
const pil=(x,y,w,h,r,c)=>at(x,y,r,()=>{box(-w/2,-h/2,w,h,46,...c);line([-w*.2,-h*.18,w*.1,0,-w*.1,h*.2],5,c[1]);});
export const props={...DE.props,...P4,
 // front door of our house, seen from the garden; open = warm hall behind
 tuer:(o,t)=>{const c=ctx();wall();for(const s of[-1,1]){box(s*1020-190,-920,380,360,8,...wht);box(s*1020-160,-890,320,300,4,o.lit?'#ffe08a':'#9fd0ea',o.lit?'#f3b93c':'#76b2d6');line([s*1020,-890,s*1020,-590],14,'#fff');line([s*1020-160,-740,s*1020+160,-740],14,'#fff');box(s*1020-210,-560,420,70,8,...wood);for(let i=0;i<8;i++)oval(s*1020-170+i*48,-575,30,28,i%2?'#e4302f':'#f08fb0','#b3242c',0,5);}
  box(-290,-1050,580,1050,8,...wht);if(o.open){c.fillStyle='#ffdf9a';c.fillRect(-235,-1000,470,1000);c.fillStyle='#e8b86a';c.fillRect(-235,-360,470,260);c.fillStyle='#a8683a';c.fillRect(-235,-100,470,100);c.lineWidth=9;c.strokeStyle=INK;c.strokeRect(-235,-1000,470,1000);poly([[-235,-1000],[-440,-1060],[-440,60],[-235,0]],'#3f7d4a','#2c5a35');}else{box(-235,-1000,470,1000,6,'#3f7d4a','#2c5a35');for(const y of[-930,-470])box(-170,y,340,y<-500?400:380,10,'#4f9360','#2c5a35',-5,5,6);oval(180,-470,24,24,...gold);}
  box(330,-720,70,130,12,...gry);oval(365,-656,21,21,'#e4302f','#b3242c',0,5);box(-420,-30,840,60,8,'#c9c4cc','#a29da8');},
 matte:(o,t)=>{box(-330,-26,660,56,14,'#a5673f','#74452a');for(let i=0;i<14;i++)line([-300+i*46,-16,-300+i*46,20],6,'#74452a');if(o.gr!=null)for(let i=0;i<13;i++){const k=es((U(o,t)-o.gr-i*.07)*4);if(k>0)daisy(-300+i*50,-6+(i%3)*12,k*(1.1+(i%3)*.25));}},
 bluemchen:(o,t)=>{for(let i=0;i<(o.n||9);i++){const k=es((U(o,t)-(o.gr||0)-i*.12)*4);if(k>0)daisy(-(o.w||500)/2+i*(o.w||500)/(o.n||9),(i%3)*16,k*(1+(i%3)*.2));}},
 klingel:(o,t)=>{wall();box(-200,-560,400,520,40,...gry);box(-140,-190,280,96,12,'#fff','#ddd3e2');const k=o.press!=null&&U(o,t)>o.press&&U(o,t)<o.press+.5?1:0;oval(0,-370,112,112,'#8d93a3','#6a7080');oval(0,-370+k*6,82-k*8,82-k*8,'#e4302f','#b3242c');},
 // the ladder and the gutter
 leiter:o=>{const h=o.h||1900;for(const s of[-1,1])box(s*130-18,-h,36,h,6,...wood);for(let y=150;y<h-60;y+=170)box(-124,-y-14,248,28,6,'#c78d56','#8d5a2f');},
 rinne:(o,t)=>{const c=ctx();box(-1700,-160,3400,170,4,'#c8553d','#96392a');for(let i=0;i<24;i++)line([-1640+i*140,-156,-1640+i*140,-6],7,'#96392a');at(-1700,30,o.fix?0:.035+Math.sin(t*2)*.006,()=>{box(0,-22,3400,64,30,'#8d93a3','#6a7080');for(let i=0;i<9;i++)box(120+i*390,-34,24,86,4,'#6a7080','#50566a');});},
 hauswand:(o,t)=>{wall();},
 // the calendar
 kalB:(o,t)=>{const c=ctx(),k=o.turn!=null?es((U(o,t)-o.turn)/.5):0;box(-470,-640,940,640,24,...bk);for(const s of[-1,1])box(s<0?-440:6,-610,434,580,8,'#fffdf2','#ddd3b8',6,-6,6);for(let i=0;i<7;i++)for(const s of[-1,1])line([s<0?-410:36,-500+i*64,s<0?-36:410,-500+i*64],4,'#d8d2c0');const R=k>.5?o.R2||o.R:o.R,L=k>.5?o.L2||o.R:o.L;if(L)page(-440,-600,434,560,L,o.px||60);if(R)page(6,-600,434,560,R,o.px||60);
  if(k>0&&k<1){const w=434*Math.cos(k*Math.PI);poly([[0,-610],[w,-650],[w,-60],[0,-30]],'#fffdf2','#ddd3b8');}
  if(o.thumbs)for(const s of[-1,1])at(s*430,-110,s*-.5,()=>{box(-46,-60,92,190,44,...PAL[o.thumbs==1?'black':'white'].slice(0,2));});line([0,-610,0,-30],8);},
 kalZu:o=>kalP(o),
 zettel:(o,t)=>{const k=o.fix!=null&&U(o,t)>o.fix;at(0,0,-.03,()=>{box(-330,-560,660,540,10,'#fffdf2','#ddd3b8');for(const y of[-440,-300,-170])line([-280,y+30,280,y+30],5,'#cfc7b2');T('NAME',-280,-470,44,'#9a94ad','left');T(k?'TOD':o.n||'TOT',30,-420,110,k?'#2f5fc0':'#2f5fc0');if(o.fix!=null&&!k&&0)0;if(o.x!=null&&U(o,t)>o.x){}T(o.pay||'',0,-280,60,'#2f5fc0');});},
 stift:(o,t)=>at(0,0,.6,()=>{box(-16,-300,32,250,6,'#f3bd32','#c98f1c');poly([[-16,-50],[16,-50],[0,0]],'#f3dca8','#cfb077');}),
 // money and food
 muenze:(o,t)=>at(0,-300,o.r||0,()=>{G(0,0,520,'255,225,120',.6);oval(0,0,280,280,...gold);oval(0,0,232,232,'#f8cf4d','#d99f1e',0,6);oval(0,30,96,104,'#f3bd32','#c98f1c',0,7);poly([[-92,-50],[-104,-140],[-50,-100],[0,-160],[50,-100],[104,-140],[92,-50]],'#ffe27a','#d99f1e',4,-4,7);for(const s of[-1,1]){oval(s*36,14,17,21,INK,INK,0,0);oval(s*36+5,6,6,7,'#fff','#fff',0,0);line([s*36-24,-34,s*36+20,-40],8);}oval(0,84,18,24,INK,INK,0,0);line([-60,60,-20,52,0,58,20,52,60,60],12,'#8a5b12');}),
 muenzen:o=>{for(const[x,y]of[[-150,0],[-50,0],[50,0],[150,0],[-100,-26],[0,-26],[100,-26],[-50,-52],[50,-52],[0,-78]])oval(x,-26+y,64,26,...gold,0,6);},
 topfGold:o=>{poly([[-190,-250],[190,-250],[140,0],[-140,0]],...bk);for(let i=0;i<9;i++)oval(-130+i*33,-262-(4-Math.abs(i-4))*18,46,24,...gold,(i%3-1)*.2,6);box(-214,-276,428,46,20,'#494b5c','#2b2c38');},
 broet:o=>{oval(0,-50,104,56,'#e0a04a','#b8742a');line([-60,-76,0,-90,60,-76],10,'#f6d79a');},
 tuete:o=>{box(-90,-210,180,210,8,'#e2c08e','#b99262');poly([[-90,-206],[-60,-236],[-30,-206],[0,-236],[30,-206],[60,-236],[90,-206]],'#e2c08e','#b99262',2,-2,6);oval(0,-100,46,26,'#e0a04a','#b8742a',0,5);},
 theke:o=>{for(let r=0;r<3;r++){box(-900,-1500+r*230,1800,26,4,...wood);for(let i=0;i<8;i++)at(-780+i*222,-1500+r*230,0,()=>(i+r)%3?props.broet({}):props.brot({}),(i+r)%3?.8:.55);}},
 kuechlein:(o,t)=>{oval(0,-6,200,34,...wht);box(-120,-130,240,126,26,'#f9bccf','#e08fae');box(-120,-150,240,54,26,...wht);box(-140-0+126,-236,24,90,6,'#5bb9b4','#2b8f8c');if(!o.off)oval(0-2,-262+Math.sin(t*9)*3,12,24,'#ffb13d','#f28a2e',0,4);},
 suppe:(o,t)=>P4.bowl(o,t),
 muesli:(o,t)=>{oval(0,-8,130,30,...wht);poly([[-150,-120],[150,-120],[90,0],[-90,0]],'#f6c12f','#d1961a');oval(0,-120,152,36,'#f6c12f','#d1961a');oval(0,-122,128,26,'#fff','#e6e0ee',0,5);for(let i=0;i<13;i++)oval(-100+i*17,-124+((i*7)%5-2)*7,14,9,i%3?'#d79a4a':'#e4302f',i%3?'#a87030':'#b3242c',.3,3);if(o.fill!=null){const k=(t*1.5)%1;for(let i=0;i<4;i++)oval(-40+i*26,-400+((k+i*.25)%1)*270,12,8,'#d79a4a','#a87030',0,3);}},
 // the mayfly
 fliege:(o,t)=>at(0,o.f?Math.sin(t*3)*14-20:0,0,()=>fly(o,t),o.k||1),
 // animals and small lives of the calendar
 schnecke:(o,t)=>P4.snailP({...o,flat:1},t),
 hamster:(o,t)=>{const k=Math.sin(t*2)*3;oval(0,-90+k,120,96,'#c9b8a4','#9f8d78');oval(0,-66+k,70,62,'#fff6e8','#ddcfb8',0,0);for(const s of[-1,1]){oval(s*66,-178+k,28,26,'#c9b8a4','#9f8d78');oval(s*38,-120+k,12,12,INK,INK,0,0);line([s*38-22,-146+k,s*38+18,-140+k],14,'#fff');oval(s*36,-6,30,14,'#f3c6b8','#cfa090',0,5);line([s*20,-92+k,s*96,-100+k],4,'#fff');}oval(0,-98+k,10,8,'#e98a8a','#c06a6a',0,3);line([150,0,120,-170],15,INK);line([150,0,120,-170,96,-150],8,wood[0]);},
 tasse:(o,t)=>{const br=o.br!=null&&U(o,t)>o.br;const C=['#5bb9b4','#2b8f8c'];if(!br){const f=o.br!=null?es(U(o,t)/o.br):0;at(0,-420*(1-f)*(o.br!=null?1:0),f*.5,()=>{oval(96,-90,40,46,'#ffffff00','#ffffff00',0,18);box(-90,-180,180,180,26,...C);oval(0,-180,90,20,'#2b6a68','#1f4c4b',0,6);at(0,-84,0,()=>poly([[0,40],[-44,-10],[-24,-36],[0,-16],[24,-36],[44,-10]],'#e4302f','#b3242c',2,-2,5));});}else for(const[x,y,r]of[[-130,-10,.4],[-50,-24,1.4],[40,-6,2.6],[120,-20,.9],[190,0,2]])at(x,y,r,()=>poly([[-46,16],[-10,-46],[44,18]],...C,3,-3,6));},
 // traffic
 // cards
 karten:o=>{for(const[x,y,r,s,b]of(o.L||[[-160,0,-.3,1,1],[-70,8,.12,0,1],[40,0,-.08,1,0],[150,6,.24,0,0]]))card(x,y,r,s,1,b);},
 stapel:o=>{for(let i=0;i<6;i++)box(-60+i*2,-14-i*9,120,16,5,'#fff','#ddd3e2',2,-2,4);},
 fliegK:(o,t)=>{for(let i=0;i<9;i++){const u=(t*.9+i/9)%1;card(-700+u*1400,-200-Math.sin(u*3.14)*420-(i%3)*90,t*5+i,i%2,.8,i%3==0);}},
 aermel:(o,t)=>{const k=o.out!=null?es((U(o,t)-o.out)*3):1;poly([[-900,-420],[-60,-400],[-60,-90],[-900,-70]],'#8f2338','#6b1729');for(const[i,s]of[[0,1],[1,0],[2,1]])at(-70+k*30,-250+(i-1)*56,1.45+(i-1)*.2,()=>card(0,30-k*60,0,s,1.5));box(-190,-420,170,350,26,'#b8465a','#8f2338');at(80,-250,0,()=>{});},
 // protecting Oma
 kissenV:o=>{pil(0,-360,330,300,.03,['#bcd6e6','#93b4c9']);line([-230,-350,230,-350],26,INK);line([-230,-350,230,-350],14,'#e2c08e');},
 kissenH:o=>{pil(0,-380,430,360,-.05,['#f9bccf','#cf6b8f']);},
 messer:o=>{for(const s of[-1,0,1])at(s*150,0,s*.12,()=>{box(-22,-170,44,170,10,...woodD);poly([[-26,-170],[-26,-430],[26,-340],[26,-170]],...gry);});},
 kiste:o=>{box(-260,-240,520,240,8,...wood);for(const y of[-160,-80])line([-256,y,256,y],7,wood[1]);line([-60,-120,60,-120],22,'#2a2036');for(const s of[-1,0,1])at(s*120,-236,s*.2,()=>box(-20,-130,40,130,10,...woodD));},
 treppe:(o,t)=>{const c=ctx();c.save();c.scale(o.dir2||1,1);P4.stairs({});if(o.mat)for(const[x,y,q]of[[-380,-370,0],[60,-690,1],[440,-1010,0]])at(x,y,-.675,()=>{box(-270,-96,540,96,40,...(q?['#f9bccf','#cf6b8f']:['#bcd6e6','#93b4c9']));for(let i=0;i<5;i++)line([-200+i*100,-90,-200+i*100,-10],5,'#6f93aa');});c.restore();},
 uhr:(o,t)=>P4.clockW({up:o.up??500,h:o.back!=null?(o.h||8)-es((U(o,t)-o.back)/1.1)*(o.d||2):o.h||8,r:o.r||270},t),
 kirche:(o,t)=>{box(-330,-1900,660,1900,4,'#efe6d2','#cdbf9f');poly([[-390,-1890],[0,-2700],[390,-1890]],'#5a5f6e','#434857');line([0,-2700,0,-2860],18);line([-50,-2800,50,-2800],18);for(const s of[-1,1])box(s*150-50,-900,100,260,50,'#9fd0ea','#76b2d6');box(-110,-420,220,420,100,...woodD);at(0,-1000,0,()=>P4.clockW({up:480,h:o.back!=null?8-es(U(o,t)/1.2)*2:8,r:220},t));},
 // cellar
 ktuer:(o,t)=>{const u=U(o,t),k=o.shut!=null?es((u-o.shut)*7):o.open?0:1;box(-300,-1080,600,1080,8,...woodD);const c=ctx();c.fillStyle='#1b1730';c.fillRect(-235,-1015,470,1015);for(let i=0;i<5;i++){c.fillStyle=`rgba(139,135,147,${.55-i*.1})`;c.fillRect(-200,-60-i*60+ (0),400,18);}const w=470*k+(1-k)*-150;if(k>.02)box(-235,-1015,Math.max(20,470*k),1015,6,'#9a6a45','#74492a');if(k>.6){for(const y of[-860,-300])line([-235,y,60,y],30,'#3a3b45');oval(150,-500,26,26,...gold);}else poly([[-235,-1015],[-430,-1070],[-430,60],[-235,0]],'#9a6a45','#74492a');},
 schloss:(o,t)=>{const u=U(o,t),r=o.un?-1:1,k=(es((u-.15)/.35)+es((u-.75)/.35))*Math.PI*2*r;const c=ctx();c.fillStyle='#9a6a45';c.fillRect(-1600,-1400,3200,2000);for(let i=0;i<9;i++)line([-1600+i*400,-1400,-1600+i*400,600],9,'#74492a');box(-170,-620,340,560,30,...gry);for(const[x,y]of[[-120,-570],[120,-570],[-120,-110],[120,-110]])oval(x,y,16,16,'#6a7080','#50566a',0,4);at(0,-340,k,()=>{box(-24,-24,48,48,10,...gold);line([0,0,0,150],44,INK);line([0,0,0,150],28,gold[0]);oval(0,210,86,80,...gold);oval(0,210,42,38,'#9a6a45','#74492a',0,7);});},
 regal:(o,t)=>{for(let r=0;r<3;r++){const y=-300-r*250;box(-620,y,1240,34,4,...wood);for(let i=0;i<9;i++)glas(-540+i*135,y,JAM[(i+r*2)%5],.95);}for(const s of[-1,1])box(s*620-20,-1000,40,1000,4,...woodD);},
 kerze:(o,t)=>P4.candleP({h:o.h??.8,...o},t),
 kstufen:o=>{for(let i=0;i<5;i++)box(-620+i*0,-90*(i+1),1240,92,4,'#a29da8','#75707e');},
 // nothing ends
 radio:(o,t)=>{box(-230,-280,460,280,40,'#c96a3a','#9c4a24');oval(-100,-140,86,86,'#f0e2c0','#cbb68a');for(let i=0;i<5;i++)line([-150,-180+i*20,-50,-180+i*20],6,'#8a5a36');box(30,-220,160,70,8,'#fff6c8','#f3d98a');line([60+((t*20)%100),-216,60+((t*20)%100),-154],7,'#e4302f');for(const x of[70,150])oval(x,-84,28,28,...gold,0,6);line([180,-280,260,-460],12,INK);line([180,-280,260,-460],5,gry[0]);},
 schulglocke:(o,t)=>{const r=o.on?Math.sin(t*50)*5:0;box(-160,-420,320,40,8,...woodD);oval(0+r,-200,170,170,'#e4302f','#b3242c');oval(0+r,-200,60,60,...gry);if(o.on)for(const s of[-1,1])for(let i=0;i<3;i++)line([s*(210+i*50),-290+i*8,s*(236+i*50),-200,s*(210+i*50),-110-i*8],14,'#fff');else{line([-60,-20,-20,10,40,-6],7,'#d8d2e6');line([170,-200,330,-330,460,-330],5,'#d8d2e6');line([170,-200,300,-60],5,'#d8d2e6');}},
 kreide:o=>{box(-70,-40,150,40,14,...wht);},
 // the window sill
 fensterb:(o,t)=>{const c=ctx();c.fillStyle='#9fb6d8';c.fillRect(-1600,-1500,3200,2300);box(-760,-1150,1520,1010,8,...wht);c.fillStyle=o.n?'#26306a':o.r?'#8791ad':'#8fd0f4';c.fillRect(-700,-1090,1400,900);if(o.n)for(let i=0;i<16;i++){c.fillStyle='#fff6c8';c.beginPath();c.arc(-660+(i*617)%1320,-1060+(i*271)%600,5,0,7);c.fill();}c.fillStyle=o.n?'#22395a':o.r?'#5f7f5a':'#6fb04a';c.beginPath();c.ellipse(0,-170,760,190,0,Math.PI,0);c.fill();if(o.r)for(let i=0;i<26;i++){const y=-1080+((i*.137+t*1.6)%1)*860;line([-680+(i*97)%1360,y,-690+(i*97)%1360,y+56],5,'rgba(220,235,255,.7)');}c.lineWidth=9;c.strokeStyle=INK;c.strokeRect(-700,-1090,1400,900);line([0,-1090,0,-190],22,'#fff');box(-880,-170,1760,90,10,...wht);},
 // things Tod leaves / brings
 welk:(o,t)=>{const k=o.at0!=null?es((U(o,t)-o.at0)/1.0):1;at(0,0,0,()=>{for(let i=-2;i<3;i++){const q=i*.32*(1+k*2.2),y=-150;line([0,-130,i*26,-260+k*30,i*(60+k*70),-330+k*220+Math.abs(i)*16],22,INK);line([0,-130,i*26,-260+k*30,i*(60+k*70),-330+k*220+Math.abs(i)*16],12,k>.5?dead[0]:'#3f9b57');oval(i*(64+k*70),-340+k*230+Math.abs(i)*16,30,40,...(k>.5?dead:['#f08fb0','#cf6b8f']),q,6);}poly([[-80,-150],[80,-150],[58,0],[-58,0]],'#e07a3f','#b75726');});},
 straussW:o=>at(0,-70,o.r2||0,()=>strauss(1),1.5),
 straussB:o=>{box(-70,-150,140,150,20,'#bfe6fa','#8cc6e6');at(0,-140,0,()=>strauss(1),1);},
 zpflanze:(o,t)=>{const s=Math.sin(t*2)*.04;G(0,-240,330,'255,240,170',.5);for(const[a,l]of[[-.7,170],[0,230],[.7,170]])at(0,-130,a+s,()=>oval(0,-l/2,34,l/2,'#3f9b57','#2c7541',0,7));daisy(0,-300,1.2);poly([[-80,-150],[80,-150],[58,0],[-58,0]],...bk);line([-74,-120,74,-120],16,'#7d55b5');},
 schluesselP:o=>{oval(-60,-50,44,44,...gold);oval(-60,-50,18,18,'#c78d56','#8d5a2f',0,6);line([-18,-50,120,-50],30,INK);line([-18,-50,120,-50],16,gold[0]);line([86,-50,86,-12],22,INK);line([86,-50,86,-14],10,gold[0]);},
 hutP:o=>hut(o.k||1),
 schuhe:o=>{for(const s of[-1,1]){box(s*130-66,-640,132,560,14,...bk);at(s*130,-40,0,()=>{box(-88,-60,190,96,44,...bk);line([-40,-34,40,-40],7,'#6a7080');});}},
 // Frau Leben
 koffer11:(o,t)=>{const C=['red','teal','yellow','purple','green','orange','coral','navy','pink','brown','teal'];[[-560,0],[-240,0],[80,0],[400,0],[-400,-280],[-80,-280],[240,-280],[-240,-560],[80,-560],[-80,-840],[-70,-1120]].forEach(([x,y],i)=>at(x,y,Math.sin(i*2.1)*.03+(i>8?Math.sin(t*2)*.02:0),()=>PROPS.suitcase({c:C[i]})));},
 wiege:(o,t)=>{const r=o.go!=null?Math.sin((U(o,t)-o.go)*2.6)*.16*es((U(o,t)-o.go)*.8):0;G(0,-200,620,'255,225,150',.45);at(0,-40,r,()=>{const c=ctx();c.lineCap='round';c.strokeStyle=INK;c.lineWidth=44;c.beginPath();c.arc(0,-520,540,1.05,2.1);c.stroke();c.strokeStyle=wood[0];c.lineWidth=28;c.stroke();poly([[-300,-300],[300,-300],[230,-20],[-230,-20]],...wood);for(let i=0;i<5;i++)line([-180+i*90,-280,-150+i*75,-40],9,wood[1]);box(-280,-350,560,80,36,...wht);poly([[-300,-300],[-300,-520],[-120,-560],[-150,-300]],...wood);oval(-200,-420,30,30,'#ffe27a','#f3bd32',0,5);});},
 kbalken:o=>{for(const q of[-560,-190,190,560])box(q-26,-560,52,560,8,...woodD);for(const y of[-470,-230])box(-900,y,1800,54,8,...wood);},
 taxi:(o,t)=>{PROPS.car({...o,c:'yellow'},t);box(-110,-600,180,66,12,...bk);T('TAXI',-20,-550,54,'#ffd94a');},
 tagblock:(o,t)=>{box(-260,-560,520,560,20,...wht);box(-260,-560,520,150,20,'#e4302f','#b3242c');T(o.n||'MI',0,-150,240,INK);for(const s of[-1,1])line([s*130,-600,s*130,-510],24,'#3a3b45');},
 herz:(o,t)=>at(0,-60,0,()=>poly([[0,60],[-60,-10],[-34,-46],[0,-20],[34,-46],[60,-10]],'#e4302f','#b3242c'),1+Math.sin(t*5)*.06)};
function kalP(o){at(0,-150,o.r2||0,()=>kalender(1.2));}
export const holds={...H4,...DE.holds,
 kofK:o=>at(0,56,0,()=>{box(-84,-40,168,118,14,'#6b4a34','#4a3120');line([-28,-42,-28,-66,28,-66,28,-42],13);for(const s of[-1,1])box(s*50-8,-40,16,118,2,'#c9a14a','#957430',2,-2,4);}),
 kal:o=>at(16,-46,.12,()=>kalender(.82)),
 kalO:o=>at(10,-40,0,()=>{poly([[-130,-90],[0,-60],[130,-90],[130,70],[0,96],[-130,70]],...bk);poly([[-116,-86],[0,-58],[0,84],[-116,60]],'#fffdf2','#ddd3b8',0,0,5);poly([[116,-86],[0,-58],[0,84],[116,60]],'#fffdf2','#ddd3b8',0,0,5);for(let i=0;i<4;i++){line([-96,-50+i*26,-20,-34+i*26],4,'#a9a4b8');line([96,-50+i*26,20,-34+i*26],4,'#a9a4b8');}}),
 hutH:o=>at(0,-10,o.r||0,()=>hut(.9)),
 welkH:o=>at(0,0,o.r||0,()=>strauss(1),.95),
 mull:o=>at(0,60,0,()=>{poly([[-20,-60],[20,-60],[80,40],[70,150],[-70,150],[-80,40]],...bk);line([-20,-56,-40,-100],10);line([20,-56,40,-100],10);}),
 teller:(o,t)=>{oval(40,-20,96,96,...wht);oval(40,-20,60,60,'#f1ecf6','#ddd3e2',0,4);for(const[x,y]of[[-20,-80],[96,-70]])oval(x,y,18,18,'#dff1fb','#b4d8ea',0,4);},
 broetH:o=>at(16,0,0,()=>props.broet({}),.8),tueteH:o=>at(0,70,0,()=>props.tuete({}),.8),
 kartH:o=>{for(let i=0;i<5;i++)card(-10+i*8,10,-.6+i*.3,i%2,.86,o.b?1:0);},
 kartHB:o=>{for(let i=0;i<5;i++)card(-10+i*8,10,-.6+i*.3,i%2,.86,1);},
 keks:o=>{oval(20,-30,56,54,'#d79a4a','#a87030');for(const[x,y]of[[0,-50],[40,-40],[16,-8]])oval(x,y,8,8,'#5b3a20','#5b3a20',0,0);},
 fliegF:(o,t)=>at(44,-26,0,()=>fly(o,t),.55),
 schl:o=>at(30,0,-.6,()=>props.schluesselP({}),.8),
 zang:o=>{line([0,30,20,-110],30,INK);line([0,30,20,-110],16,'#e4302f');box(-6,-170,60,70,10,...gry);},
 zettelH:o=>at(0,-60,-.06,()=>{box(-80,-90,160,190,6,'#fffdf2','#ddd3b8');for(let i=0;i<5;i++)line([-56,-56+i*30,50,-56+i*30],6,'#a9a4b8');}),
 stiftH:o=>at(10,20,.4,()=>props.stift({}),.6),
 kreideH:o=>box(-10,-50,20,56,5,...wht),
 loeffel:H4.spoonD,
 taschent:(o,t)=>poly([[-90,-20],[0,-50],[90,-16],[70+Math.sin(t*4)*8,90],[0,70],[-74,96]],...wht),
 schuesselH:(o,t)=>at(0,40,0,()=>props.muesli({},t),.8),
 messH:o=>at(0,0,.5,()=>{box(-18,-20,36,110,10,...woodD);poly([[-22,-20],[-22,-190],[20,-130],[20,-20]],...gry);})};
export const poses={...Q4,
 shoulP2:s=>({l:{x:-150,y:-420,kind:'open',r:2.6},r:{x:150,y:-520,kind:'open',r:-.6}}),
 finger:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:200,y:-470,kind:'point',r:-.15,front:1}}),
 hutab:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:140,y:-560,kind:'fist',r:-.4,front:1}}),
 lese:s=>({l:{x:-20,y:-410,kind:'fist',r:-.2,front:1},r:{x:60,y:-420,kind:'fist',r:-.5,front:1}}),
 knie:s=>({l:{x:-60,y:-330,kind:'fist',r:0,front:1},r:{x:40,y:-340,kind:'fist',r:0,front:1}}),
 handgeb:s=>({l:{x:-120,y:-280,kind:'fist',r:0},r:{x:170,y:-330,kind:'open',r:.4,front:1}})};
export const sets={...S4,...DE.sets};
// ------------------------------------------------------------ places
const V=(a,b)=>({name:'void',bg:[a,b]});
export const ZH={name:'zuhause'},DO={name:'dorf'},SI={name:'siedlung'},KU={name:'room.kitchen'},DG={name:'room.attic',bare:true,win:0},FL={name:'room.living',bare:true,win:0,deco:'none',wall:'#e9cf9e',low:'#b98552'},KE={name:'room.cellar',bare:true,win:0},BZ={name:'room.bedroom'},WZ={name:'room.living'},KL={name:'room.classroom',board:'3 + 4 = ?'},BA={name:'room.shop',bare:true,win:0},BAD={name:'room.hospital',bare:true,win:0,wall:'#bfe3e0',low:'#7fc0bb'},ME={name:'meadow',seed:5},
 DARK=V('#2a2650','#0d0a1f'),BLUE=V('#5a5f96','#2a2750'),WARM=V('#f3cf8e','#c98a4a'),PINK=V('#f3b6b0','#c4707a'),SKY=V('#aee0fa','#5fb0e4'),MINT=V('#bfe3cf','#6fae92'),GREY=V('#b9bdc8','#6d7280'),GOLD=V('#ffeec2','#eebf78'),TISCH=V('#b57a45','#74492a'),LILA=V('#cfc3ea','#8d7cc0');
export const v=(i,set,cam,actors=[],props=[],q={})=>[i,{set,cam,actors,props,...q}];
export const N={time:'night'},SU={time:'sunset'},ST={time:'storm'};
const SZ={wide:4.3,full:2.5,medium:1.42,close:.98,ecu:.56};
export const c=(on,size,ex={})=>{const k=(cast[on]||{}).scale||1;return{on,size,h:SZ[size]*(k<1?k*.82+.18:k),...ex};};
export const TB=(...q)=>[p('table',0,.45,{cloth:1,w:760}),...q];
export const ON=(name,x,ex={})=>p(name,x,.46,{y:.64,shadow:false,...ex});
// a child behind the table stands on a stool
export const KD=(x,face,pose='idle',yaw=20,ex={})=>a('du',x,.02,face,pose,yaw,{y:.36,noShadow:true,...ex});
export const TUER=(o={},z=-1.1)=>p('tuer',0,z,{shadow:false,...o});
// the slanted attic room
export const DACH=(o={})=>[p('tinyWin',.2,-2.4,{y:1.2,shadow:false}),...(o.bed===0?[]:[p('bed',-1.4,-1.7,{c:'purple',...(o.b||{})})])];
export const sitz=(id,x,face,pose='lap',yaw=0,ex={})=>a(id,x,-.75,face,pose,yaw,{sit:'front',...ex});
// rain that bends round one tall man (x,y = middle of the dry arch, r = radius, in parts of the picture)
export const bogen=(o={})=>(g,{t,W:w,H:h,scr})=>{const m=scr(o.at?.[0]||0,o.at?.[1]??1.1,o.at?.[2]||0),q=scr((o.at?.[0]||0)+(o.r||.75),o.at?.[1]??1.1,o.at?.[2]||0),X=m.x,Y=m.y,R=Math.abs(q.x-m.x),RY=R*1.45;g.strokeStyle='rgba(215,232,255,.75)';g.lineWidth=4;g.lineCap='round';for(let i=0;i<190;i++){const x0=((i*173.3)%1000)/1000*w*1.1-40,v=((i*.6180339+t*(1.5+(i%7)*.08))%1.15),y=v*h*1.1-60;const d=(x0-X)/R;let x=x0;if(Math.abs(d)<1){const s=d<0?-1:1,edge=s*Math.sqrt(Math.max(0,1-((y-Y)/RY)**2));if(y>Y-RY)x=X+R*s*Math.max(Math.abs(d),Math.abs(y>Y?1:edge));}g.beginPath();g.moveTo(x,y);g.lineTo(x-(Math.abs(d)<1?-(d<0?-1:1)*8:5),y+44);g.stroke();}
 g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=5;g.beginPath();g.ellipse(X,Y,R,RY,0,Math.PI,0);g.stroke();};
export const regen={fx:['rain']};
export const LIE=(id,face,ex={})=>a(id,-.95,-1.6,face,null,0,{rot:-90,y:.74,noShadow:true,...ex});
export const wet=(o={})=>({time:'storm',draw:bogen(o)});
