// Cast, props and helpers for "What If You Were Secretly the King, Working in a Bakery?"
// Needs the three small costume hooks in engine.patch (mark = on the face, over = on the body, hat as a function).
import{oval,box,line,poly,at,PAL,INK,HOLDS,ctx,FACE}from'/engine/rig.js'
import{PROPS}from'/engine/props.js'
import{props as P3,holds as H3,poses as Q3,sets as S3,build,S,W,LENGTH}from'./base3.js'
export{build,S,W,LENGTH}
export{p,a,walk,x,v,N,SU,DM,dim,both,vig,fadeB,fall,thump,DARK,BLUE,WARM,PINK,SKY,MINT,MEM,VAL,LAKE}from'./base3.js'
import{p,a}from'./base3.js'
export const V=(a,b)=>({name:'void',bg:[a,b]});
const G=(x,y,r,col,a=.5)=>{const c=ctx(),g=c.createRadialGradient(x,y,r*.08,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
const T=(s,x,y,px,col=INK,al='center')=>{const c=ctx();c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.font=`${px}px "Lilita One"`;c.fillText(s,x,y);};
const U=(o,t)=>Math.max(0,t-(o.T0||0)-(o.t0||0)),sat=x=>Math.max(0,Math.min(1,x)),es=x=>{x=sat(x);return x*x*(3-2*x);};
const wood=['#b57a45','#8d5a2f'],woodD=['#8a5a36','#65402a'],gold=['#f3bd32','#c98f1c'],goldL=['#f8cf4d','#d99f1e'],cream=['#f6e6c6','#dcc399'],wh=['#fff','#ddd3e2'],red=['#e4302f','#b3242c'],stone=['#b9b3c4','#8f889e'],steel=['#c9ced8','#9298a6'],crust=['#e0a04a','#b8742a'],bk=['#2b2c38','#1b1c26'];
// ---------------------------------------------------------------- costumes
const nose=({yaw,oy,px})=>{const X=px(yaw)+(Math.abs(yaw)>8?Math.sign(yaw)*7:0);oval(X,38+oy,16,12,'#fff','#e6d7ea',0,6);};
const puff=(X,Y,k=1)=>{for(const[a,b,r]of[[-24,4,17],[22,2,19],[0,-8,21],[2,12,18],[40,14,9],[-42,-6,9]])oval(X+a*k,Y+b*k,r*k,r*.86*k,'#ecd6ac','#d2b47c',0,4*k);for(const[a,b,r]of[[-22,3,14],[20,1,16],[0,-7,18],[2,11,15]]){const c=ctx();c.fillStyle='#f3e2bf';c.beginPath();c.ellipse(X+a*k,Y+b*k,r*k,r*.84*k,0,0,7);c.fill();}};
const floury=o=>{nose(o);puff(o.px(o.yaw)+4,36+o.oy,.95);};
const bakerHat=({sh})=>{for(const[a,b,r]of[[-74,-170,62],[74,-170,62],[0,-196,80]])oval(a+sh*.6,b,r,r*.86,...wh);const c=ctx();c.fillStyle='#fff';c.fillRect(-80+sh*.6,-190,160,70);poly([[-128,-132],[128,-132],[134,-66],[0,-48],[-134,-66]],...wh);for(const q of[-60,0,60])line([q+sh*.4,-122,q+sh*.4,-78],4,'#ddd3e2');};
const crown=({sh})=>{const L=[[-100,-96],[-116,-206],[-56,-156],[0,-228],[56,-156],[116,-206],[100,-96]].map(([x,y])=>[x+sh*.3,y]);poly(L,...goldL);poly([[-104,-122],[104,-122],[108,-84],[0,-68],[-108,-84]],...gold);for(const q of[-58,0,58])oval(q+sh*.4,-100+Math.abs(q)*-.06,11,11,...(q?['#4a90c4','#33698f']:red),0,4);for(const[q,y]of[[-116,-206],[0,-228],[116,-206]])oval(q+sh*.3,y,11,11,...gold,0,5);};
const helmet=({sh,s})=>{line([sh*.5,-236,sh*.5-70,-330,sh*.5-120,-226],44,INK);line([sh*.5,-236,sh*.5-70,-330,sh*.5-120,-226],28,red[0]);const c=ctx(),q=new Path2D();q.moveTo(-146,-56);q.bezierCurveTo(-150,-250,150,-250,146,-56);q.quadraticCurveTo(0,-26,-146,-56);c.fillStyle=steel[0];c.fill(q);c.save();c.clip(q);c.fillStyle=steel[1];c.fillRect(70,-260,100,260);c.restore();c.lineWidth=8;c.strokeStyle=INK;c.stroke(q);poly([[-154,-84],[154,-84],[158,-50],[0,-24],[-158,-50]],...gold);box(-13+sh,-226,26,140,8,...gold,3,-3,6);oval(sh*.5,-232,18,18,...gold,0,6);};
const apron=(spots=1)=>({Wd,b,back})=>{const X=b*30,w=lerp(1,.82,b);if(back){line([-Wd,-330,Wd,-330],22,INK);line([-Wd,-330,Wd,-330],11,'#fff');for(const s of[-1,1])oval(s*26,-322,24,13,...wh,s*.4,6);return;}line([X-50*w,-440,X-66*w,-500],14,INK);line([X+50*w,-440,X+66*w,-500],14,INK);line([X-50*w,-440,X-66*w,-500],6,'#fff');line([X+50*w,-440,X+66*w,-500],6,'#fff');poly([[X-54*w,-446],[X+54*w,-446],[X+60*w,-342],[X+94*w,-330],[X+100*w,-190],[X-100*w,-190],[X-94*w,-330],[X-60*w,-342]],...wh,6,-5);box(X-42*w,-300,84*w,60,10,'#fff','#e9e2ee',2,-2,5);if(spots)for(const[q,y,r]of[[-30,-410,9],[24,-380,7],[60,-250,11],[-66,-226,9]])oval(X+q*w,y,r,r*.8,'#ecd6ac','#ecd6ac',0,0);};
const lerp=(a,b,t)=>a+(b-a)*t;
const ermine=({Wd,b,back})=>{const X=b*20;poly([[X-Wd-14,-500],[X-60,-524],[X,back?-500:-470],[X+60,-524],[X+Wd+14,-500],[X+Wd+22,-420],[X+30,-392],[X,-410],[X-30,-392],[X-Wd-22,-420]],...wh);for(const[q,y]of[[-84,-470],[-60,-430],[-30,-460],[34,-460],[62,-430],[88,-470]])oval(X+q,y,5,10,INK,INK,0,0);if(!back)oval(X,-436,20,20,...gold,0,6);};
const grimF=({yaw,oy,px,talk})=>{const X=px(yaw),y=92+oy+talk*8;poly([[X-36,y-4],[X,y+6],[X+36,y-4],[X+22,y+44],[X+4,y+100],[X-18,y+44]],'#3b3a48','#26252f',4,-4,6);};
const hero={base:'hero',scale:.95};
export const cast={
 you:{...hero,mark:nose},king:{...hero,mark:nose,over:ermine},
 bk:{...hero,mark:floury,over:apron(),hat:bakerHat},bk2:{...hero,mark:nose,over:apron(),hat:bakerHat},
 bkn:{...hero,mark:floury,over:apron()},bkc:{...hero,mark:nose,over:apron()},
 kb:{...hero,mark:floury,over:apron(),hat:crown},kc:{...hero,mark:nose,over:apron(),hat:crown},
 kk:{...hero,mark:nose,over:ermine,hat:crown},kold:{...hero,mark:nose,over:ermine,hat:crown,wrinkles:true,beard:true,tacheC:['#f1edf6','#cfc6da']},queen:{base:'woman',topC:'teal',hair:'bob',hairC:['#6b3f22','#4c2b16'],clip:false,mark:nose},smallK:{...hero,scale:.6,mark:nose},kfl:{...hero,mark:floury,over:apron(),hat:o=>{crown(o);puff(-30,-196,.9);puff(56,-150,.7);}},grimK:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'short',hairC:['#4a4958','#33323e'],tache:true,mark:grimF,scale:1.06,hat:crown,over:ermine},b1:{base:'man',topC:'teal',top:'tee',hair:'none',tache:true,over:apron(),hat:bakerHat},b2:{base:'woman',topC:'coral',hair:'long',hairC:bk,clip:false,over:apron(),hat:bakerHat},b3:{base:'boy',topC:'purple',scale:.8,over:apron(),hat:bakerHat},kid2:{base:'boy',topC:'yellow',hair:'bob',hairC:['#c9803f','#9a5a26'],scale:.7},
 white:{...hero,topC:'cream',pant:'cream',shoeC:'cream',skin:'#f6e9cf',mark:o=>{for(const[q,y,k]of[[-80,-70,.8],[70,-90,.9],[0,-120,1],[90,40,.6],[-96,50,.6]])puff(q,y,k);}},
 plum:{base:'grandma',mark:nose,over:apron()},plumN:{base:'grandma',glasses:false,mark:nose,over:apron()},
 grim:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'short',hairC:['#4a4958','#33323e'],tache:true,mark:grimF,scale:1.06},
 grimW:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'short',hairC:['#4a4958','#33323e'],tache:true,mark:grimF,scale:1.06,skin:'#c3dcf5'},
 grimB:{base:'man',top:'suit',topC:'grey',pant:'grey',shoe:'black',hair:'short',hairC:['#4a4958','#33323e'],tache:true,scale:1.06,mark:o=>{grimF(o);puff(o.px(o.yaw)+6,36+o.oy,.8);},over:apron(),hat:bakerHat},
 big:{base:'man',top:'jacket',topC:'navy',pant:'dark',shoe:'boot',hair:'none',tache:false,beard:false,hat:helmet,scale:1.24},
 tiny:{base:'man',top:'jacket',topC:'navy',pant:'dark',shoe:'boot',hair:'none',tache:true,hairC:['#b5642c','#8a4519'],hat:helmet,scale:.74},
 gd:{base:'man',top:'jacket',topC:'navy',pant:'dark',shoe:'boot',hair:'none',tache:false,hat:helmet},
 postman:{base:'postman'},
 teacher:{base:'woman',topC:'green',hair:'long',hairC:bk,glasses:true,clip:false},
 vil:{base:'man',top:'cardigan',topC:'green',hair:'curly',hairC:bk,tache:false,beard:true},
 vil2:{base:'woman',topC:'navy',hair:'long',hairC:['#e0b04a','#b5842c'],clip:false},
 kid:{base:'boy',topC:'purple',hairC:['#7a4a2a','#56321a'],scale:.74},
 s1:{base:'man',top:'suit',topC:'purple',pant:'dark',shoe:'black',hair:'bowl',tache:false},
 s2:{base:'woman',topC:'purple',hair:'bob'},
 s3:{base:'man',top:'suit',topC:'purple',pant:'dark',shoe:'black',hair:'curly',hairC:['#c9a14a','#957430'],tache:true,scale:.9},
 shoe:{base:'man',top:'suit',topC:'burgundy',pant:'dark',shoe:'black',hair:'none',tache:true,scale:.95}};
PAL.cream=['#f6ead0','#dcc8a0','#fff7e6'];
FACE.creep={open:0,brow:[-1,1],mouth:'teeth'};FACE.soft={open:.55,brow:[-2,-2],mouth:'smile'};FACE.weep={open:.55,brow:[-2,-2],mouth:'smile',tears:1};FACE.stare={open:1,brow:[0,0],mouth:'flat'};
// ---------------------------------------------------------------- small drawings
const loafL=(x,y,r=0,k=1)=>at(x,y,r,()=>{box(-165,-25,330,50,25,'#dd9a3c','#c07c28',0,-10,7);for(let i=0;i<4;i++)oval(-117+i*78,-4,24,6,'#f3cd86','#f3cd86',-.5,3);},k);
const roundL=(x,y,k=1)=>at(x,y,0,()=>{oval(0,-70,150,84,'#eda944','#c37a26');for(const q of[-1,0,1])line([q*62-20,-92,q*62+6,-112+Math.abs(q)*10,q*62+30,-70],10,'#f9dfa2');oval(-50,-118,30,10,'#f7cd80','#f7cd80',-.3,0);},k);
const crook=(x,y,k=1)=>at(x,y,0,()=>{const c=ctx(),q=new Path2D();q.moveTo(-130,-6);q.bezierCurveTo(-190,-70,-120,-150,-50,-112);q.bezierCurveTo(-20,-96,20,-170,84,-158);q.bezierCurveTo(170,-140,150,-20,110,-2);q.quadraticCurveTo(0,10,-130,-6);c.fillStyle=crust[1];c.fill(q);c.save();c.clip(q);c.translate(9,-10);c.fillStyle='#e6a850';c.fill(q);c.restore();c.lineWidth=8;c.strokeStyle=INK;c.stroke(q);line([-104,-84,-76,-96,-60,-56],8,'#f9dfa2');line([-20,-72,8,-92,24,-46],8,'#f9dfa2');line([60,-112,88,-124,104,-74],8,'#f9dfa2');},k);
const flame=(x,y,t,k=1)=>at(x,y,0,()=>{for(const[s,a,b]of[[1,'#f28a2e','#e4502f'],[.6,'#ffd34d','#f6a52f']]){const f=1+Math.sin(t*13+x)*.08;poly([[-70*s,0],[-84*s,-90*s],[-40*s,-60*s],[-26*s,-200*s*f],[24*s,-110*s],[50*s,-170*s*f],[80*s,-60*s],[66*s,0]],a,b,4,-4,s==1?7:0);}},k);
const smoke=(x,y,t,k=1)=>{for(const s of[-1,0,1]){const q=t*2+s*2;line([x+s*40*k,y,x+s*40*k+18*k*Math.sin(q),y-50*k,x+s*40*k-14*k*Math.sin(q),y-110*k],9*k,'#b8b2c6');}};
const toastG=(x,y,k=1,r=0,bite=0)=>at(x,y,r,()=>{const C=['#efc07a','#cf9448'],c=ctx();box(-70,-110,140,120,18,...C);oval(-34,-110,42,32,...C);oval(34,-110,42,32,...C);c.fillStyle='#f6d59a';c.fillRect(-52,-112,104,104);if(bite){for(const[a,b]of[[70,-120],[84,-90],[52,-140]])oval(a,b,24,22,o_bg,o_bg,0,0);}},k);
let o_bg='#fff';
const crownD=(x,y,k=1)=>at(x,y,0,()=>{poly([[-150,0],[-176,-170],[-88,-92],[0,-206],[88,-92],[176,-170],[150,0]],...goldL);box(-158,-46,316,52,14,...gold);for(const q of[-96,0,96])oval(q,-20,17,17,...(q?['#4a90c4','#33698f']:red),0,5);for(const[q,y]of[[-176,-170],[0,-206],[176,-170]])oval(q,y,17,17,...gold,0,6);},k);
// a face for coins and pictures: who = you | flour | old | neu
const face=(who,C,k=1)=>at(0,0,0,()=>{const[a,b]=C,l=(q,w=9)=>line(q,w,b);
 if(who=='old'||who=='neu'){const L=who=='old'?150:70;for(const s of[-1,1])box(s*112-46,-90,92,L+90,44,b,b,0,0,0);oval(0,-20,150,146,b,b,0,0);}
 oval(0,0,118,118,a,a,0,0);const c=ctx();c.lineWidth=9;c.strokeStyle=b;c.beginPath();c.arc(0,0,118,0,7);c.stroke();
 if(who=='old'){c.fillStyle=b;c.beginPath();c.moveTo(-116,-26);c.quadraticCurveTo(-70,-70,10,-96);c.quadraticCurveTo(80,-66,116,-26);c.arc(0,0,118,-.2,Math.PI+.2,true);c.fill();}
 if(who=='neu'){c.fillStyle=b;c.beginPath();c.moveTo(-117,-10);c.quadraticCurveTo(-20,-30,60,-84);c.quadraticCurveTo(90,-50,117,-10);c.arc(0,0,118,-.1,Math.PI+.1,true);c.fill();}
 for(const s of[-1,1]){if(who=='old'||who=='neu'){oval(s*44,0,16,22,b,b,0,0);line([s*44+s*16,-10,s*44+s*30,-20],7,b);}else{l([s*44-28,-10,s*44+28,-10],10);c.fillStyle=b;c.beginPath();c.moveTo(s*44-22,-10);c.lineTo(s*44+22,-10);c.quadraticCurveTo(s*44,30,s*44-22,-10);c.fill();l([s*44-26,-44,s*44,-50,s*44+26,-44],9);}}
 oval(0,28,19,15,a,a,0,0);c.lineWidth=8;c.beginPath();c.ellipse(0,28,19,15,0,0,7);c.stroke();
 l([-24,60,0,who=='you'||who=='flour'?66:80,26,56],9);
 if(who!='flour'&&who!='you'||who=='you'||who=='flour'){poly([[-86,-112],[-100,-196],[-46,-150],[0,-212],[46,-150],[100,-196],[86,-112]],a,a,0,0,0);c.lineJoin='round';c.lineWidth=9;c.strokeStyle=b;c.beginPath();[[-86,-112],[-100,-196],[-46,-150],[0,-212],[46,-150],[100,-196],[86,-112]].forEach((q,i)=>c[i?'lineTo':'moveTo'](...q));c.closePath();c.stroke();}
 if(who=='flour')puff(2,28,1.25);},k);
const CO={you:['#f6cd55','#c98f1c','#8a5b12'],flour:['#f6cd55','#c98f1c','#8a5b12'],old:['#b98556','#86552f','#4c2b16'],neu:['#d5e6ee','#8fb0c2','#2f5468']};
const coin=(who='you',yr='2026',k=1,sx=1)=>{const c=ctx(),C=CO[who]||CO.you;c.save();c.scale(k*Math.max(.05,sx),k);oval(0,0,300,300,C[0],C[1],0,14);c.lineWidth=8;c.strokeStyle=C[1];c.beginPath();c.arc(0,0,262,0,7);c.stroke();for(let i=0;i<40;i++){const q=i*Math.PI/20;line([Math.cos(q)*274,Math.sin(q)*274,Math.cos(q)*288,Math.sin(q)*288],5,C[1]);}if(who){at(0,-6,0,()=>face(who,[C[0],C[2]]),1.02);if(yr)T(yr,0,218,70,C[2]);}c.restore();};
const coinS=(x,y,k=1)=>at(x,y,0,()=>{oval(0,0,54,54,...gold);const c=ctx();c.strokeStyle='#8a5b12';c.lineWidth=5;c.beginPath();c.arc(0,4,26,0,7);c.stroke();line([-14,2,-6,2],5,'#8a5b12');line([6,2,14,2],5,'#8a5b12');line([-16,-20,-20,-36,-6,-28],4,'#8a5b12');line([16,-20,20,-36,6,-28],4,'#8a5b12');line([-8,15,8,14],4,'#8a5b12');},k);
const rose=(x,y,k=1,c1='#f08fb0',c2='#cf6b8f')=>at(x,y,0,()=>{for(let i=0;i<5;i++)oval(Math.cos(i*1.256)*20,Math.sin(i*1.256)*20,18,18,c1,c2,0,5);oval(0,0,14,14,c2,'#a94a6d',0,4);},k);
const cake=(n=7,roses=1,k=1,t=0)=>at(0,0,0,()=>{oval(0,0,380,46,...steel);for(let i=0;i<n;i++){const w=620-i*74,y=-i*108,C=i%2?['#fff4e2','#e4cfb6']:['#f9bccf','#e08fae'];box(-w/2,y-112,w,112,16,...C);box(-w/2-6,y-122,w+12,34,16,...wh);const m=Math.floor(w/58);for(let j=0;j<m;j++)oval(-w/2+22+j*(w-44)/(m-1),y-88,16,14,...wh,0,5);if(roses)for(const s of[-1,1])rose(s*(w/2-30),y-130,.8,s>0&&i%2?'#e4302f':'#f08fb0',s>0&&i%2?'#b3242c':'#cf6b8f');}if(roses>1)rose(0,-n*108-34,1.5,'#e4302f','#b3242c');},k);
const handsome=(k=1)=>at(0,0,0,()=>{poly([[-190,250],[-170,130],[-60,100],[60,100],[170,130],[190,250]],...red);poly([[-46,60],[46,60],[60,120],[0,160],[-60,120]],'#ffe0c4','#e8bd98',3,-3,7);for(const[q,y,r]of[[-104,-70,46],[104,-70,46],[-112,-10,42],[112,-10,42],[-70,-130,52],[70,-130,52],[0,-150,58],[-100,44,34],[100,44,34]])oval(q,y,r,r,'#f6cf4e','#d49e25',0,6);poly([[-84,-80],[84,-80],[88,40],[66,86],[-66,86],[-88,40]],'#ffe0c4','#e8bd98',5,-5,8);for(const[q,y,r]of[[-56,-96,34],[0,-104,38],[56,-96,34]])oval(q,y,r,r*.8,'#f6cf4e','#d49e25',0,6);for(const s of[-1,1]){oval(s*36,-24,14,18,'#3f7fc0','#2d5f94',0,5);line([s*58,-52,s*18,-46],10);}line([0,-14,12,14,-6,18],6);poly([[-34,38],[34,38],[20,62],[-20,62]],'#fff','#fff',0,0,6);oval(0,78,5,4,INK,INK,0,0);line([110,-120,140,-150],5,'#fff');},k);
const posterD=k=>at(0,0,0,()=>{box(-230,-620,460,620,8,'#fbeecb','#e0c794');T('MISSING',0,-524,104,'#b3242c');at(0,-318,0,()=>handsome(.86));T('THE KING',0,-30,62);},k);
const bell=(x,y,k,t,ring)=>at(x,y,ring?Math.sin(t*22)*.35*Math.max(0,1-ring):0,()=>{poly([[-34,-60],[34,-60],[44,-8],[62,10],[-62,10],[-44,-8]],...gold);oval(0,18,14,14,...bk,0,5);},k);
// ---------------------------------------------------------------- props
export const props={...P3,
 // palace
 palaceB:(o,t)=>{const w=o.night?['#ffe08a','#f3b93c']:['#9fd6f4','#6fb1d8'];for(const[x,h]of[[-1500,2700],[1500,2700]]){box(x-280,-h,560,h,6,'#e9dff0','#bfb0cc');poly([[x-340,-h+10],[x,-h-760],[x+340,-h+10]],'#7d55b5','#5d3d8d');line([x,-h-760,x,-h-960],14);poly([[x,-h-960],[x+190,-h-900],[x,-h-840]],...red);}box(-1300,-2000,2600,2000,6,'#f4ecf8','#cdbfd8');for(let i=0;i<11;i++)box(-1310+i*248,-2110,140,130,4,'#f4ecf8','#cdbfd8');box(-520,-3000,1040,3000,6,'#e9dff0','#bfb0cc');poly([[-620,-2980],[0,-3900],[620,-2980]],'#7d55b5','#5d3d8d');line([0,-3900,0,-4120],14);poly([[0,-4120],[230,-4050],[0,-3980]],...gold);for(let r=0;r<8;r++)for(let i=0;i<14;i++){const X=-1220+i*188,Y=-1880+r*200;if(Math.abs(X)<560&&r>1)continue;if(Math.abs(X)<560)continue;box(X-40,Y,80,120,30,...w,3,-3,6);}for(let r=0;r<9;r++)for(let i=0;i<4;i++)if(r<8)box(-390+i*220,-2840+r*230,100,140,40,...w,3,-3,6);for(const x of[-1500,1500])for(let r=0;r<9;r++)for(const s of[-1,1])box(x+s*110-44,-2540+r*260,88,140,40,...w,3,-3,6);box(-230,-760,460,760,200,...woodD);line([0,-740,0,0],10);},
 pillar:o=>{box(-90,-2000,180,2000,10,'#f4ecf8','#cdbfd8');for(const x of[-40,0,40])line([x,-1900,x,-140],6,'#cdbfd8');box(-130,-110,260,110,10,...gold);},
 bigDoor:o=>{box(-330,-1240,660,1240,16,...gold);for(const s of[-1,1])box(s*145-140,-1190,280,1190,8,'#fff6e6','#dccfba');for(const s of[-1,1]){for(const y of[-1120,-600])box(s*145-90,y,180,420,12,'#f3e6cc','#d3c09c',2,-2,6);oval(s*36,-560,22,22,...gold);}},
 throne:o=>{box(-230,-1000,460,1000,60,...gold);box(-180,-940,360,600,50,...red);for(const s of[-1,1])box(s*230-50,-480,100,480,30,...gold);box(-190,-420,380,130,30,...red);box(-200,-290,400,290,8,...gold);},
 paintC:(o,t)=>{const u=U(o,t),f=o.drop!=null?es((u-o.drop)*1.6):0;box(-340,-1330,680,900,16,...gold);box(-280,-1270,560,780,6,o.empty?'#d8c8a8':'#7d6aa8','#584a80');if(o.q!==0){const c=ctx();c.save();c.beginPath();c.rect(-280,-1270,560,780);c.clip();at(0,-790,0,()=>{poly([[-240,330],[-200,190],[-70,140],[70,140],[200,190],[240,330]],'#2b8f8c','#1f6c6b');for(const s of[-1,1])box(s*150-50,-120,100,330,46,'#6b3f22','#4c2b16');oval(0,-20,190,190,'#6b3f22','#4c2b16');oval(0,10,150,150,'#fff','#e6d7ea');poly([[-150,-10],[-120,-120],[0,-160],[120,-120],[150,-10],[60,-80],[-40,-86]],'#6b3f22','#4c2b16');for(const s of[-1,1]){oval(s*56,14,22,30,'#2f1262','#2f1262',0,0);oval(s*56-6,2,8,9,'#fff','#fff',0,0);line([s*78,0,s*96,-10],7);}oval(0,52,18,13,'#fff','#e6d7ea',0,6);line([-30,84,0,108,30,84],8);poly([[-110,-126],[-128,-244],[-60,-186],[0,-262],[60,-186],[128,-244],[110,-126],[0,-150]],...goldL);});c.restore();}
  if(f<1&&o.cloth!==0)at(0,f*900,f*.3,()=>{const L=[[-370,-1370],[370,-1370]];for(let i=0;i<=6;i++)L.push([370-i*123,-420+(i%2?50:0)+Math.sin(t*1.6+i)*8]);poly(L,'#b9aecb','#8f82a6',14,-10);for(const q of[-210,-70,90,230])line([q,-1340,q+Math.sin(t+q)*8,-900,q-10,-480],8,'#8f82a6');});},
 paper:o=>{const w=o.w||620,h=o.h||400;at(0,-h/2,o.r||0,()=>{box(-w/2,-h/2,w,h,8,'#fffaf0','#e6d8c2');(o.L||[]).forEach((q,i)=>T(q,0,(i-(o.L.length-1)/2)*(o.lh||86)+26,o.px||74,o.red==i?'#b3242c':INK));if(o.crown)crownD(0,-h/2+110,.36);if(o.seal){oval(w/2-90,h/2-70,46,46,...red);crownD(w/2-90,h/2-56,.16);}});},
 slip:o=>{for(const s of[-1,1])at(s*80,0,s*.06,()=>{oval(0,-26,56,30,'#7d55b5','#5d3d8d');oval(0,-40,42,18,'#f3e6cc','#d3c09c');oval(0,-10,60,12,'#fff','#ddd3e2',0,6);});},
 toastPl:(o,t)=>{oval(0,0,170,38,...wh);oval(0,-6,124,24,'#f1ecf6','#ddd3e2',0,4);o_bg='#f1ecf6';at(0,-6,0,()=>toastG(0,0,o.k||1.1,0,0));if(o.bite){const c=ctx();for(const[q,y,r]of[[86,-150,34],[56,-172,30],[96,-112,30]]){c.fillStyle=o.bg||'#cdbce0';c.beginPath();c.arc(q,y,r,0,7);c.fill();}line([22,-176,34,-140,60,-138],8);line([60,-138,66,-104,92,-88],8);}if(o.cold)for(const[q,y]of[[-120,-190],[120,-210],[0,-250]]){for(let i=0;i<3;i++)line([q-24*Math.cos(i*1.05),y-24*Math.sin(i*1.05),q+24*Math.cos(i*1.05),y+24*Math.sin(i*1.05)],7,'#8fc7ee');}},
 crownP:(o,t)=>{G(0,-100,420,'255,226,140',.5);crownD(0,0,o.k||1);},
 cushion:o=>{box(-110,-440,220,440,10,...gold);box(-150,-470,300,44,10,...gold);poly([[-190,-476],[-170,-560],[170,-560],[190,-476]],...red);for(const s of[-1,1])oval(s*190,-480,16,20,...gold,0,6);if(o.crown!==0)crownD(0,-556,.72);},
 // outside
 bak:(o,t)=>{P3.bakery(o,t);if(o.dark)box(-780,-824,800,486,6,'#34416e','#26305a');if(o.broken)poly([[-420,-760],[-360,-660],[-250,-720],[-270,-600],[-160,-560],[-280,-510],[-250,-400],[-370,-460],[-470,-390],[-460,-510],[-570,-550],[-460,-610]],'#3a2a4a','#26203a',0,0,8);box(-870,-318,980,46,10,...woodD);if(o.loaf){if(o.glow)G(-380,-380,260,'255,226,140',.7);crook(-380,-316,.72);}if(o.coinp)coinS(-380,-336,.5);if(o.lamp){G(760,-1010,300,'255,214,110',.7);}box(700,-1120,14,60,4,...bk);poly([[670,-1060],[750,-1060],[736,-960],[684,-960]],o.lamp?'#ffe08a':'#6d7288',o.lamp?'#f3b93c':'#50546a');},
 bakF:(o,t)=>{const c=ctx();c.fillStyle='#f7e2b4';c.fillRect(-846,-330,900,328);box(-870,-318,980,46,10,...woodD);if(o.loaf){if(o.glow)G(-380,-380,260,'255,226,140',.6);crook(-380,-316,.72);}},
 sill:(o,t)=>{box(-900,-900,1800,900,0,'#f7e2b4','#d9b982');box(-620,-880,1240,700,14,...wh);box(-560,-820,1120,640,6,o.in?'#ffe9b0':'#34416e',o.in?'#f3cd78':'#26305a');line([0,-820,0,-180],22);line([0,-820,0,-180],10,'#fff');box(-720,-190,1440,90,14,...woodD);if(o.loaf!==0){if(o.glow)G(0,-250,420,'255,226,140',.7);crook(0,-186,1.35);if(o.steam)smoke(0,-420,t,1);}if(o.coinp){G(0,-210,260,'255,240,190',.7);at(0,-206,0,()=>{const c=ctx();c.scale(1,.36);oval(0,0,110,110,...(o.coinp=='neu'?CO.neu.slice(0,2):gold));});for(const[q,y]of[[-170,-200],[-120,-206],[150,-202],[190,-206]])oval(q,y,9,6,...crust,0,3);}},
 clockT:(o,t)=>{box(-420,-2700,840,2700,6,'#e6ddcf','#b9ab96');poly([[-500,-2680],[0,-3500],[500,-2680]],'#d9734f','#a94e33');at(0,-2260,0,()=>clockFace(330,o.h??12,o.m??0));box(-190,-1700,380,460,190,'#3a3148','#26203a');bell(0,-1330,2.4,t,o.ring?.2:0);box(-150,-620,300,620,140,...woodD);},
 clockF:(o,t)=>at(0,0,0,()=>clockFace(o.r||420,o.h??11,(o.m??50)+(o.run?U(o,t)*1.5:0))),
 bellP:(o,t)=>{line([-900,-660,900,-660],110);line([-900,-660,900,-660],90,woodD[0]);const r=Math.sin(U(o,t)*5.4)*.42;at(0,-640,r,()=>{line([0,0,0,60],40);at(-r*-0,520,0,()=>{poly([[-150,-460],[150,-460],[200,-120],[300,20],[-300,20],[-200,-120]],...gold,16,-12,12);line([-240,-40,240,-40],12,'#c98f1c');});at(0,560,-r*1.4,()=>oval(0,0,54,54,...bk));});},
 web:o=>{const c=ctx();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=6;for(const s of[-1,1]){c.beginPath();for(let i=0;i<4;i++){c.moveTo(s*230,-1000);c.lineTo(s*(230-240*Math.sin(i*.5)),-1000+240*Math.cos(i*.5));}for(const r of[90,170]){for(let i=0;i<4;i++){const X=s*(230-r*Math.sin(i*.5)),Y=-1000+r*Math.cos(i*.5);i?c.lineTo(X,Y):c.moveTo(X,Y);}}c.stroke();}},
 planks:o=>{for(const[x,y,r]of[[-380,-620,.16],[-380,-560,-.2],[475,-560,.3],[475,-420,-.26]])at(x,y,r,()=>{box(-(x<0?460:250),-44,x<0?920:500,88,8,...wood);for(const s of[-1,1])oval(s*(x<0?410:210),0,10,10,...steel,0,4);});},
 coinTow:o=>{for(let k=0;k<5;k++)for(let r=0;r<10;r++)oval(-300+k*140,-14-r*36,64,20,...gold,0,6);},
 tray0:o=>{oval(0,-60,420,90,...steel);oval(0,-70,340,62,'#dfe3ea','#b4b9c6',0,5);for(const[x,y]of[[-120,-80],[40,-60],[160,-90],[-30,-100],[90,-108]])oval(x,y,12,7,...crust,0,3);},
 bridge:o=>{const c=ctx();c.fillStyle='#5fb2e4';c.fillRect(-1700,-120,3400,260);for(let i=0;i<7;i++)line([-1500+i*470,-20+(i%2)*60,-1340+i*470,-20+(i%2)*60],12,'#bfe6fa');const q=new Path2D();q.moveTo(-1500,-140);q.quadraticCurveTo(0,-560,1500,-140);q.lineTo(1500,40);q.lineTo(700,40);q.quadraticCurveTo(0,-420,-700,40);q.lineTo(-1500,40);q.closePath();c.fillStyle=stone[0];c.fill(q);c.lineWidth=10;c.strokeStyle=INK;c.stroke(q);for(let i=0;i<9;i++)box(-1240+i*290,-330-Math.sin((i+.7)/9.4*3.14)*120+80,130,44,12,'#c8c2d1','#8f889e',3,-3,5);},
 sq:o=>{oval(0,0,o.w||900,(o.w||900)*.2,'#d8c39a','#b89f72');},
 bunting:(o,t)=>{line([-1700,-1300,0,-1080,1700,-1300],9);for(let i=0;i<15;i++){const k=i/14,X=-1700+3400*k,Y=-1300+440*k*(1-k)*1.0;poly([[X-60,Y],[X+60,Y],[X,Y+130]],['#e4302f','#f6c12f','#2b8f8c'][i%3],['#b3242c','#d1961a','#1f6c6b'][i%3],2,-2,6);}},
 lampS:o=>{line([0,0,0,-900],34);line([0,0,0,-900],20,'#3a3b45');box(-60,-30,120,34,8,...bk);if(o.on)G(0,-1000,420,'255,214,110',.8);poly([[-56,-900],[56,-900],[80,-1080],[-80,-1080]],o.on?'#ffe08a':'#6d7288',o.on?'#f3b93c':'#50546a');poly([[-96,-1080],[96,-1080],[0,-1160]],...bk);},
 // inside the bakery
 oven:(o,t)=>{box(-380,-1080,760,1080,20,'#d58a63','#a9613f');for(let r=0;r<10;r++)for(let i=0;i<5;i++)if((r*3+i*2)%4)box(-360+i*146+(r%2)*40,-1060+r*104,118,70,6,'#dd9a72','#b9764f',2,-2,4);box(-180,-1620,360,560,8,'#d58a63','#a9613f');box(-420,-1110,840,60,10,...stone);const c=ctx(),q=new Path2D();q.moveTo(-230,-330);q.lineTo(-230,-600);q.arc(0,-600,230,Math.PI,0);q.lineTo(230,-330);q.closePath();c.fillStyle='#3a2030';c.fill(q);if(o.fire!==0){c.save();c.clip(q);G(0,-360,420,'255,170,60',.95);flame(-110,-330,t,.9);flame(100,-330,t+1,1);flame(0,-330,t+2,1.15);c.restore();}c.lineWidth=16;c.strokeStyle=INK;c.stroke(q);box(-270,-350,540,46,10,...stone);if(o.loaf)roundL(0,-350,.9);if(o.smoke){smoke(0,-860,t,2);smoke(120,-980,t+1,2);}for(let i=0;i<3;i++)box(-210+i*150,-200,120,130,60,...woodD,3,-3,6);},
 winIn:(o,t)=>{const c=ctx();box(-380,-1230,760,780,8,...wh);c.save();c.beginPath();c.rect(-330,-1180,660,680);c.clip();const g=c.createLinearGradient(0,-1180,0,-500);const Q=o.night?['#16204e','#4a5a9c']:o.sun?['#6a6fc0','#ffb482']:['#58aeea','#d9f0fa'];g.addColorStop(0,Q[0]);g.addColorStop(1,Q[1]);c.fillStyle=g;c.fillRect(-330,-1180,660,680);if(o.night)oval(190,-1060,50,50,'#fff6da','#e9d6a4',0,0);c.fillStyle=o.night?'#24405a':'#7cbf4a';c.beginPath();c.ellipse(-120,-480,520,250,0,0,7);c.fill();c.fillStyle=o.night?'#5b6a8a':'#d9c08a';c.beginPath();c.moveTo(-60,-500);c.quadraticCurveTo(60,-600,-40,-690);c.lineTo(-14,-694);c.quadraticCurveTo(150,-600,120,-500);c.fill();if(o.rain)for(let i=0;i<16;i++){const X=-330+i*44,Y=-1180+((t*1.4+i*.37)%1)*700;line([X,Y,X-6,Y+40],4,'#cfe1ff');}c.restore();line([0,-1180,0,-500],24);line([0,-1180,0,-500],12,'#fff');line([-330,-850,330,-850],24);line([-330,-850,330,-850],12,'#fff');if(o.broken){poly([[60,-800],[120,-730],[200,-790],[190,-690],[270,-640],[180,-600],[170,-530],[100,-580],[30,-540],[50,-630],[-6,-690],[60,-710]],'#16204e','#16204e',0,0,8);}box(-430,-500,860,56,12,...woodD);if(o.loaf)crook(o.lx??-20,-498,.8);},
 shelfB:o=>{for(let r=0;r<3;r++){box(-390,-1250+r*290,780,36,6,...woodD);if(o.empty)continue;for(let i=0;i<4;i++){const X=-285+i*190,Y=-1250+r*290;(i+r)%3==0?roundL(X,Y,.6):(i+r)%3==1?loafL(X,Y-26,.05,.55):crookless(X,Y);}}},
 bdoor:(o,t)=>{const u=U(o,t);box(-260,-1010,520,1010,8,'#fff6e6','#d6c8b4');if(o.open){const c=ctx();const g=c.createLinearGradient(0,-950,0,0);const Q=o.night?['#16204e','#4a5a9c']:['#7cc4ee','#eef8fb'];g.addColorStop(0,Q[0]);g.addColorStop(1,Q[1]);c.fillStyle=g;c.fillRect(-205,-950,410,950);c.fillStyle=o.night?'#24405a':'#7cbf4a';c.fillRect(-205,-260,410,260);c.lineWidth=8;c.strokeStyle=INK;c.strokeRect(-205,-950,410,950);poly([[-205,-950],[-330,-1000],[-330,40],[-205,0]],'#2b8f8c','#1f6c6b');}else{box(-205,-950,410,950,6,'#2b8f8c','#1f6c6b');box(-140,-880,280,400,10,o.night?'#26346e':'#bfe6fa',o.night?'#18214c':'#8cc6e6');box(-120,-400,240,300,10,'#2b8f8c','#1f6c6b',2,-2,6);oval(150,-430,20,20,...gold);}line([-60,-1110,120,-1110,120,-1060],14);bell(120,-1010,.95,t,o.ring!=null?sat((u-o.ring)/1.1)+.001:0);},
 dbell:(o,t)=>{line([-300,-560,0,-560,0,-430],34);line([-300,-560,0,-560,0,-430],18,'#3a3b45');bell(0,-150,4.2,t,sat(U(o,t)/1.4)+.001);},
 sack:o=>{poly([[-190,0],[-220,-300],[-150,-440],[-190,-500],[190,-500],[150,-440],[220,-300],[190,0]],'#efe0bf','#cdb78c');line([-150,-440,150,-440],14,'#a9713f');T('FLOUR',0,-190,110,'#8a5a36');oval(0,-500,180,40,'#fffaf0','#ecd6ac');},
 bin:o=>{box(-300,-420,600,420,20,...wood);box(-324,-450,648,60,14,...woodD);T('FLOUR',0,-170,130,'#fff2cf');oval(0,-456,270,60,'#fffaf0','#ecd6ac');},
 jar:(o,t)=>{box(-260,-640,520,640,60,'#e9f4fa','#b9d5e4');box(-230,-470,460,440,40,'#fffaf0','#ecd6ac',6,-5,5);box(-220,-740,440,110,20,...woodD);box(-150,-330,300,130,10,'#f6e7c6','#dcc399');T('FLOUR',0,-236,84,'#8a5a36');if(o.sock){const c=ctx();c.save();c.globalAlpha=o.sa??1;at(60,-60,.3,()=>sock(.7));c.restore();}},
 sockP:(o,t)=>sock(1.6,o.ring,t),
 ringP:(o,t)=>{G(0,-150,480,'255,226,140',.7);const c=ctx();for(const[w,q]of[[70,INK],[52,gold[1]],[36,gold[0]]]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.ellipse(0,-130,150,150,0,0,7);c.stroke();}box(-120,-430,240,180,40,...gold,8,-6,10);crownD(0,-296,.42);},
 seal:(o,t)=>{const u=U(o,t),k=es((u-(o.at||.4))*5);oval(0,-20,250,120,'#e4302f','#a31f24',0,10);if(k>=1){at(0,-10,0,()=>{const c=ctx();c.scale(1,.55);crownD(0,40,.62);});}else at(0,-420+k*260,0,()=>{box(-90,-160,180,260,30,...gold);crownD(0,40,.4);});},
 cakeP:(o,t)=>cake(o.n??7,o.roses??1,o.k||1,t),
 tableL:o=>{const w=o.w||900;for(const s of[-1,1])box(s*(w/2-50)-17,-280,34,280,6,...wood);box(-w/2,-316,w,44,12,...wood);if(o.cloth){poly([[-w/2-10,-322],[w/2+10,-322],[w/2+22,-170],[-w/2-22,-170]],...wh);}if(o.flour)oval(-w*.3,-318,w*.11,9,'#fffaf0','#ecd6ac',0,3);},
 loafV:(o,t)=>{const k=o.k||1;at(0,0,0,()=>{({flat:()=>{oval(0,-14,240,20,'#e0b070','#b8864a');oval(0,-20,190,8,'#efc98e','#efc98e',0,0);},
  fire:()=>{G(0,-120,360,'255,170,60',.7);flame(-70,-60,t,1.1);flame(70,-60,t+1,1.2);flame(0,-40,t+2,1.5);oval(0,-50,170,62,'#4a3230','#2e1d1c');flame(-30,-90,t+3,.7);flame(90,-70,t+4,.6);},
  shoe:()=>{poly([[-190,0],[-200,-190],[-90,-210],[-50,-130],[110,-100],[210,-60],[220,0]],...crust);for(let i=0;i<3;i++)line([-60+i*44,-126+i*8,-30+i*44,-86+i*8],9,'#f9dfa2');line([-190,-16,216,-16],7,crust[1]);},
  grim:()=>{oval(0,-160,160,160,...crust);for(const s of[-1,1]){line([s*30,-216,s*92,-236],14,'#7a4517');line([s*30,-186,s*90,-186],12,'#7a4517');oval(s*60,-172,16,14,'#7a4517','#7a4517',0,0);}line([-44,-108,0,-120,44,-108],10,'#7a4517');poly([[-46,-76],[46,-76],[4,54]],'#b8742a','#8f5318');},
  squash:()=>{oval(0,-34,250,40,...crust);line([-80,-54,-30,-44],12,'#7a4517');line([30,-44,80,-54],12,'#7a4517');line([-40,-18,40,-22],9,'#7a4517');poly([[-20,-6],[50,-4],[90,30]],'#b8742a','#8f5318');},
  round:()=>{if(o.glow!==0)G(0,-80,460,'255,226,140',.75);roundL(0,0,1.5);smoke(0,-230,t,1);},crook:()=>{if(o.glow)G(0,-90,380,'255,226,140',.7);crook(0,0,1.4);if(o.steam)smoke(0,-250,t,1);}})[o.kind||'round']();},k);},
 coinB:(o,t)=>{const u=U(o,t);let q=1,who=o.who||'you';if(o.flip!=null){const k=es((u-o.flip)/.6);q=Math.abs(Math.cos(k*Math.PI));if(k<.5)who=o.from??who;}at(0,-300,Math.sin(t*1.3)*.03,()=>{G(0,0,520,'255,240,190',.35);if(who=='one'){const C=CO.you;const c=ctx();c.save();c.scale(Math.max(.05,q),1);coin(null,null);T('1',0,130,360,C[2]);c.restore();}else if(who=='blank'){const C=CO[o.who||'neu'];const c=ctx();c.save();c.scale(Math.max(.05,q),1);oval(0,0,300,300,C[0],C[1],0,14);crookC(C[2]);c.restore();}else coin(who,o.yr,1,q);});if(o.thumb!=null){const m=es((u-o.thumb)*1.5)*420;at(40+m*.5,-60+m,-.12,()=>{box(-95,-70,190,520,95,'#fff','#ddd3e2',8,-8,14);line([-48,-34,0,-46,48,-34],8,'#ddd3e2');});}},
 coinRow:(o,t)=>{for(let r=0;r<(o.r||3);r++)for(let i=0;i<(o.n||7);i++)coinS(-((o.n||7)-1)*62+i*124+(r%2)*40,-60-r*96+Math.sin(t*5+i+r)*3,1);},
 coinPile:o=>{for(let r=0;r<(o.n||5);r++)oval(0,-10-r*20,60,18,...gold,0,6);},
 posterP:o=>posterD(1.3),
 bagsP:o=>{P3.shopB&&0;box(-150,-230,300,230,30,'#4a6796','#30486f');line([-60,-230,0,-300,60,-230],16);box(100,-330,220,330,30,'#8f2338','#6b1729');line([160,-330,210,-400,260,-330],16);},
 flourC:(o,t)=>{const u=U(o,t),k=o.still?1:es((u-(o.at||0))*(o.sp||2.2)),n=26;const c=ctx();c.save();c.globalAlpha=(o.al??.95)*(o.fade?1-es((u-o.fade)/1.2):1);for(let i=0;i<n;i++){const q=i*2.4,r=(120+((i*73)%240))*k*(o.k||1);oval(Math.cos(q)*r*1.5,-260*(o.k||1)*k+Math.sin(q)*r*.9+Math.sin(t*2+i)*8,(80+(i*31)%70)*k*(o.k||1),(70+(i*31)%60)*k*(o.k||1),'#fffaf0','#ecdfc6',0,0);}c.restore();},
 tray:o=>{oval(0,0,240,46,...steel);for(let i=0;i<4;i++)at(-130+i*86,-16,0,()=>{oval(0,-26,44,30,...crust);line([-20,-40,0,-46,20,-40],5,'#f9dfa2');});},
 hook:o=>{},
 matt:o=>{box(-430,-90,860,90,40,o.c1||'#8fa3c9',o.c2||'#6a7da6');box(-420,-140,190,70,30,...wh);},
 cane:o=>{},
 maptable:o=>{},
 schoolB:o=>P3.school(o),
 cobble:o=>{for(let i=0;i<7;i++)oval(-600+i*200,(i%2)*20,86,22,...stone,0,5);},
 wellP:o=>PROPS.well(o),
 heartB:(o,t)=>P3.heartP(o,t),
 bakerRow:(o,t)=>{},
 windowsN:(o,t)=>{for(let i=0;i<5;i++){const X=-1400+i*700;box(X-230,-860,460,560,10,...wh);box(X-190,-820,380,480,4,'#1d274f','#141b3a');line([X,-820,X,-340],14,'#fff');line([X-190,-580,X+190,-580],14,'#fff');box(X-260,-310,520,40,8,...woodD);}},
 wallN:o=>{box(-2600,-1700,5200,1700,0,'#8c86a8','#6d6789');for(let r=0;r<12;r++)for(let i=0;i<14;i++)if((r*5+i*3)%7<2)box(-2500+i*380+(r%2)*120,-1660+r*140,200,70,8,'#9a94b6','#7a7496',2,-2,5);},
 limo:(o,t)=>{poly([[-620,-430],[-520,-660],[520,-660],[660,-430]],'#23232d','#111118',10,-8);for(const[a,b]of[[-540,-300],[-270,-20],[10,260],[290,560]])poly([[a+(a<-500?0:0),-440],[a+(a<-500?60:0),-620],[b-(b>500?70:0),-620],[b,-440]],'#8fb6d6','#5f86ab',4,-4,7);box(-960,-440,1920,300,70,'#23232d','#111118',12,-10);line([-940,-300,940,-300],14,gold[0]);oval(930,-340,30,36,'#ffe08a','#f3b93c');oval(-940,-330,20,34,...red);for(const q of[-620,620]){oval(q,-120,120,120,...bk);oval(q,-120,58,58,...steel);oval(q,-120,16,16,...gold,0,5);}},
 rock1:o=>PROPS.rock(o)};
const crookless=(X,Y)=>{oval(X-34,Y-34,46,34,...crust,0,6);oval(X+40,Y-34,46,34,...crust,0,6);};
const crookC=col=>{const c=ctx();c.save();c.translate(0,70);c.scale(1.1,1.1);c.lineWidth=11;c.strokeStyle=col;const q=new Path2D();q.moveTo(-130,-6);q.bezierCurveTo(-190,-70,-120,-150,-50,-112);q.bezierCurveTo(-20,-96,20,-170,84,-158);q.bezierCurveTo(170,-140,150,-20,110,-2);q.quadraticCurveTo(0,10,-130,-6);c.stroke(q);line([-104,-84,-76,-96,-60,-56],8,col);line([-20,-72,8,-92,24,-46],8,col);line([60,-112,88,-124,104,-74],8,col);c.restore();};
const sock=(k,ring,t=0)=>at(0,0,0,()=>{poly([[-70,-330],[70,-330],[76,-130],[190,-70],[190,0],[-40,0],[-80,-80]],...red);for(const y of[-250,-180])line([-66,y,68,y],18,'#fff');box(-86,-360,172,56,14,...wh);if(ring){G(0,-430,200,'255,226,140',.8);const c=ctx();for(const[w,q]of[[26,INK],[14,gold[0]]]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.arc(0,-410,46,0,7);c.stroke();}box(-34,-500,68,46,10,...gold,2,-2,6);}},k);
const clockFace=(r,h,m)=>{oval(0,0,r*1.14,r*1.14,'#8a5a36','#5f3b22',0,12);oval(0,0,r*.98,r*.98,'#fffbe9','#e6d9bd',0,10);for(let i=0;i<12;i++){const q=i*Math.PI/6;line([Math.sin(q)*r*.88,-Math.cos(q)*r*.88,Math.sin(q)*r*(i%3?.8:.72),-Math.cos(q)*r*(i%3?.8:.72)],r*(i%3?.03:.05));}const M=m/60*Math.PI*2,Hh=(h%12+m/60)*Math.PI/6;line([0,0,Math.sin(Hh)*r*.46,-Math.cos(Hh)*r*.46],r*.09);line([0,0,Math.sin(M)*r*.74,-Math.cos(M)*r*.74],r*.055);oval(0,0,r*.07,r*.07,...red,0,6);};
// ---------------------------------------------------------------- things in the hand
export const holds={...H3,
 spoonW:o=>{line([0,60,0,-110],26);line([0,60,0,-110],14,'#c78d56');oval(0,-150,40,52,'#c78d56','#a56d3b');},
 posterH:o=>at(0,120,0,()=>posterD(.62)),posterR:o=>at(0,20,0,()=>{box(-34,-150,68,220,30,'#fbeecb','#e0c794');line([-34,-50,34,-50],10,'#b3242c');}),
 toastK:o=>{oval(0,0,96,22,...wh);toastG(0,-4,.62);},knife:o=>{line([0,50,0,-20],24);line([0,50,0,-20],12,'#8a5a36');poly([[-14,-20],[14,-20],[14,-150],[-14,-120]],...steel,2,-2,6);},
 apronH:o=>at(0,0,0,()=>{poly([[-50,0],[50,0],[60,90],[90,110],[94,250],[-94,250],[-90,110],[-60,90]],...wh);line([-50,0,-20,-50],8);line([50,0,20,-50],8);box(-40,130,80,56,8,'#fff','#e9e2ee',2,-2,5);}),
 crookH:o=>crook(0,6,.6),roundH:o=>roundL(0,10,.62),bunK:o=>{oval(0,-24,62,44,...crust);line([-26,-46,0,-54,26,-46],7,'#f9dfa2');},
 coinH:o=>coinS(0,-50,1.05),coinOld:o=>at(0,-54,0,()=>coin('old',null,.24)),coinK:o=>at(0,-86,0,()=>coin(o.who||'you',null,.32)),
 pad:o=>at(0,-20,o.r??-.1,()=>{box(-60,-80,120,150,8,'#fffaf0','#ddd3e2');for(let i=0;i<4;i++)line([-38,-46+i*28,38,-46+i*28],5,'#a9a4b8');}),
 bagP:(o,t)=>{const k=1+Math.sin(t*4.5)*.24;at(0,-10,0,()=>{poly([[-46*k,-20],[46*k,-20],[66*k,60],[50,130],[-50,130],[-66*k,60]],'#c99a62','#a3753f');});},
 cloth:o=>poly([[-60,-40],[50,-56],[70,60],[20,110],[-56,84]],...wh),rose:o=>rose(0,-40,1.5,'#e4302f','#b3242c'),
 crownH:o=>crownD(0,20,o.k||.72),letterO:o=>at(0,-30,o.r??0,()=>{box(-96,-120,192,220,8,'#fffaf0','#ddd3e2');for(let i=0;i<5;i++)line([-64,-80+i*32,(i%2?40:64),-80+i*32],6,'#8a6d9a');oval(54,74,18,18,...red,0,4);}),
 trayB:(o,t)=>props.tray({}),ringH:o=>{const c=ctx();for(const[w,q]of[[22,INK],[11,gold[0]]]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.arc(0,-40,34,0,7);c.stroke();}box(-26,-104,52,38,8,...gold,2,-2,5);},
 specs:o=>{const c=ctx();for(const s of[-1,1]){c.strokeStyle='#7a5324';c.lineWidth=8;c.beginPath();c.ellipse(s*40,-30,34,32,0,0,7);c.stroke();}line([-8,-30,8,-30],7,'#7a5324');},
 hatW:o=>at(0,-20,.2,()=>{for(const[a,b,r]of[[-50,-60,44],[50,-60,44],[0,-78,56]])oval(a,b,r,r*.86,...wh);box(-84,-50,168,54,10,...wh);}),
 cakeS:o=>at(0,20,0,()=>cake(2,1,.28)),pencil:o=>{line([-16,40,30,-60],18);line([-16,40,30,-60],9,'#f3bd32');}};
export const poses={...Q3,
 knead:(s,t)=>({l:{x:-10+Math.sin(t*9)*16,y:-330-Math.abs(Math.sin(t*9))*30,kind:'fist',r:0,front:1},r:{x:60-Math.sin(t*9)*16,y:-330-Math.abs(Math.cos(t*9))*30,kind:'fist',r:0,front:1}}),
 arms:s=>({l:{x:-230,y:-470,kind:'open',r:Math.PI-.1},r:{x:230,y:-470,kind:'open',r:.1}}),
 hugIn:s=>({l:{x:120,y:-430,kind:'open',r:0,front:1},r:{x:170,y:-400,kind:'open',r:0,front:1}}),
 two2h:s=>({l:{x:20,y:-420,kind:'fist',r:0,front:1},r:{x:120,y:-420,kind:'fist',r:0,front:1}}),
 crownUp:s=>({l:{x:-60,y:-820,kind:'fist',r:-1.5},r:{x:60,y:-820,kind:'fist',r:-1.6}}),
 giveUp:s=>({l:{x:120,y:-620,kind:'fist',r:-.4,front:1},r:{x:220,y:-640,kind:'fist',r:-.4,front:1}}),
 sniffP:s=>({l:{x:-100,y:-300,kind:'fist',r:.4},r:{x:60,y:-520,kind:'fist',r:-1.2,front:1}}),
 reach:s=>({l:{x:-110,y:-300,kind:'fist',r:0},r:{x:220,y:-560,kind:'fist',r:-.3,front:1}}),
 salute:s=>({l:{x:-122,y:-268,kind:'fist'},r:{x:120,y:-690,kind:'open',r:-2.4,front:1}}),
 kneelP:s=>({l:{x:-110,y:-300,kind:'fist'},r:{x:30,y:-420,kind:'fist',r:-2,front:1}}),
 smash:(s,t)=>({l:{x:-120,y:-300,kind:'fist',r:0},r:{x:90,y:-420-Math.max(0,Math.sin(t*13))*340,kind:'fist',r:-1,front:1}})};
export const sets={...S3};
// ---------------------------------------------------------------- places
export const BK={name:'room.shop',bare:true,deco:'none',wall:'#f4dcaa',low:'#c98a5a'},PL={name:'room.hospital',bare:true,win:0,wall:'#a58ac6',low:'#ead39a'},RM2={name:'room.attic',bare:true},CEL={name:'room.cellar',bare:true},Y='yard',R='road',ME={name:'meadow',seed:5},F='forest',ST='street';
export const PLUM=V('#b79ed0','#6a4f92'),NAVY=V('#46558c','#1b2450'),CREAM=V('#fbeccb','#e0bd84'),ROSE=V('#f7c6cf','#cf7f93'),TEAL=V('#8fd0c8','#3d8a86');
const n0={shadow:false};
// the shop: oven left, shelf, window, door right.  o:{win,door,oven,no:[..]}
export const SH=(o={})=>[p('oven',-3.1,-2.4,{...n0,...(o.oven||{})}),p('shelfB',-1.35,-2.45,{...n0,...(o.shelf||{})}),p('winIn',.55,-2.45,{...n0,...(o.win||{})}),p('bdoor',2.55,-2.45,{...n0,...(o.door||{})})];
export const CT=(x=0,z=.1,w=1300)=>p('counter',x,z,{w,c:'red'});
export const TBL=(x=0,z=.35,ex={})=>p('tableL',x,z,{w:1000,flour:1,...ex});
export const HALL=(o={})=>[p('pillar',-3.3,-2.2,n0),p('pillar',3.3,-2.2,n0),p('bigDoor',o.dx??0,-2.45,n0)];
export const CORR=(o={})=>[p('pillar',-2.4,-2.2,n0),p('pillar',2.4,-2.2,n0),p('paintC',0,-2.4,{...n0,...o})];
export const BAK=(x=0,z=-3,o={})=>p('bak',x,z,{...n0,...o});
// the square on Saturday
export const SQ=(o={})=>[BAK(-2.7,-3.6,{}),p('clockT',2.9,-6.5,{...n0,h:o.h??11,m:o.m??50,ring:o.ring}),p('bunting',0,-2.6,{...n0})];
export const CK=(x=1.6,z=-.9,o={})=>[p('tableL',x,z-.02,{w:760,cloth:1}),p('cakeP',x,z+.01,{y:.66,shadow:false,k:.62,roses:2,...o})];
export const WIN=(id,face,ex={},o={})=>[a(id,-1.2,-2.92,face,'two',14,ex),p('bakF',0,-2.86,{shadow:false,loaf:1,glow:1,...o})];
export const PO=(x,z,s=.5,y=.2,o={})=>p('posterP',x,z-.03,{y,scale:s,shadow:false,...o});
export const TT=(name,x,ex={})=>p(name,x,.36,{y:.67,shadow:false,...ex});
const SZ={wide:4.3,full:2.6,medium:1.5,close:1.05,ecu:.6},KID={big:1.24,tiny:.76,kid:.76,grim:1.06,grimW:1.06,grimB:1.06};
export const c=(on,size,ex={})=>({on,size,h:SZ[size]*(KID[on]||.97),...ex});
