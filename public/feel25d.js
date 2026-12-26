/* Tambahan rasa main: kaca pembesar + hewan kecil, tirai, kedalaman 2,5D. Layout & desain tidak diubah. */
(()=>{
const G0=window.CWGF;if(!G0)return;
const EN=/\/en(\/|$)/.test(location.pathname),R=62,Z=2.8;
const INFO={ant:EN?'Ant: 6 legs, 2 antennae':'Semut: 6 kaki, 2 antena',bug:EN?'Ladybug: wings under a hard shell':'Kepik: sayapnya di bawah cangkang',snail:EN?'Snail: eyes on its tentacles':'Siput: matanya di ujung tentakel'};
const calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=null,bugs=[],lens,drag=null,ptr={x:.5,y:.5},open=0,found=null,W=1,H=1,Gy=1,T=0,prev=0;
function reset(){
 lens={x:46,y:H*.56,z:0};drag=null;found=null;open=0;
 const base=W*(.55+Math.random()*.25);
 bugs=[0,1,2,3,4].map(i=>({k:'ant',x:base-i*15,d:.45,v:9,p:i}));
 bugs.push({k:'bug',x:W*(.12+Math.random()*.2),d:.75,v:5,p:7},{k:'snail',x:W*(.78+Math.random()*.12),d:.2,v:2,p:9});
}
const pos=b=>({x:b.x,y:Gy+6+b.d*Math.min(40,H-Gy-12),s:.75+b.d*.5});
function ell(X,x,y,rx,ry,c){X.fillStyle=c;X.beginPath();X.ellipse(x,y,rx,ry,0,0,6.283);X.fill()}
function line(X,a,c,w){X.strokeStyle=c;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)X.lineTo(a[i],a[i+1]);X.stroke()}
function critter(X,b){const q=pos(b),w=b.still?0:Math.sin(T*14+b.p);
 X.save();X.translate(q.x,q.y);X.scale(q.s,q.s);ell(X,0,3,8,2,'#0003');X.scale(b.v<0?-1:1,1);
 if(b.k=='ant'){for(let i=-1;i<2;i++){const f=w*(i?1:-1)*1.2;line(X,[i*2,-1,i*3+f,-3,i*4+f,3],'#3a1f14',.7)}
  ell(X,-4,-1,3,2.3,'#5a2e1c');ell(X,0,-1,1.8,1.5,'#4a2416');ell(X,3.6,-2,2.2,2,'#5a2e1c');
  line(X,[4,-3,6,-7,8.5,-6+w*.5],'#3a1f14',.5);line(X,[5,-3,8,-4,9.5,-2],'#3a1f14',.5);ell(X,4.5,-2.5,.5,.5,'#fff')}
 else if(b.k=='bug'){for(let i=-1;i<2;i++)line(X,[i*3,0,i*4+w,3.5],'#222',.8);
  ell(X,5,-2,2.6,2.6,'#222');ell(X,0,-3,6,4.5,'#e5383b');line(X,[-6,-3,4,-6],'#222',.5);
  [[-3,-4],[0,-1],[1,-5],[3,-2]].forEach(p=>ell(X,p[0],p[1],1,1,'#222'));ell(X,6,-3,.6,.6,'#fff')}
 else{ell(X,1,1,9,2.4,'#d9b98a');ell(X,7,-2,2.4,3.4,'#d9b98a');
  for(const e of[5.5,9]){line(X,[7,-4,e,-9+w*.4],'#b8925f',.8);ell(X,e,-9+w*.4,1,1,'#2b1c10')}
  ell(X,-2,-4,6,5.5,'#b5703a');X.strokeStyle='#7a4420';X.lineWidth=.8;for(const r of[4,2.2]){X.beginPath();X.arc(-2,-4,r,0,5);X.stroke()}}
 X.restore()}
function glass(X){const l=lens,lift=l.z,x=l.x,y=l.y,r=26+(R-26)*lift;
 ell(X,x+10+lift*16,y+r*.9+8+lift*26,r*(1-lift*.2),r*.22,`rgba(0,0,0,${.22-lift*.08})`);
 line(X,[x+r*.7,y+r*.7,x+r*1.5,y+r*1.5],'#5b3a26',r*.28+3);line(X,[x+r*.72,y+r*.68,x+r*1.45,y+r*1.41],'#b07a4f',r*.09+1);
 X.save();X.beginPath();X.arc(x,y,r,0,6.283);X.clip();
 if(lift>.05){const c=X.canvas,k=c.width/W,z=1+(Z-1)*lift,h=r/z;X.drawImage(c,(x-h)*k,(y-h)*k,h*2*k,h*2*k,x-r,y-r,r*2,r*2);
  X.translate(x,y);X.scale(z,z);X.translate(-x,-y);bugs.forEach(b=>critter(X,b))}
 else{X.fillStyle='#cdefff55';X.fillRect(x-r,y-r,r*2,r*2)}
 X.restore();
 X.strokeStyle='#5b3a26';X.lineWidth=7;X.beginPath();X.arc(x,y,r,0,6.283);X.stroke();
 X.strokeStyle='#d9a441';X.lineWidth=3;X.stroke();
 X.strokeStyle='#fffc';X.lineWidth=3;X.beginPath();X.arc(x,y,r-8,3.5,4.4);X.stroke()}
function curtain(X){const k=open*open*(3-2*open),w=W/2*(1-k)+2;if(k>=1)return;
 for(const side of[0,1]){X.save();if(side){X.translate(W,0);X.scale(-1,1)}
  const g=X.createLinearGradient(0,0,w/4,0);g.addColorStop(0,'#8f1d2c');g.addColorStop(.5,'#d8414f');g.addColorStop(1,'#8f1d2c');
  for(let i=0;i<4;i++){X.save();X.translate(i*w/4,0);X.fillStyle=g;X.beginPath();X.moveTo(0,0);X.lineTo(w/4+1,0);X.lineTo(w/4+1,H-8);X.quadraticCurveTo(w/8,H+14,0,H-8);X.fill();X.restore()}
  line(X,[w,0,w-k*18,H*.55,w,H],'#f2c14e',4);X.restore()}}
window.CWGF={
 pre(X,s,w,h){G0.pre(X,s,w,h);const c=X.canvas,a=w/h;W=w;H=h;Gy=h*(a>1.2?.77:.7);
  if(calm())return;
  X.translate(W/2,Gy);X.scale(1.02,1.02);X.translate(-W/2,-Gy)},
 post(X,s,w,h){G0.post(X,s,w,h);const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;T+=dt;
  if(s!==cur){cur=s;reset()}
  const rv=document.getElementById('gameReveal');
  if(!(rv&&rv.classList.contains('is-on')))open=calm()?1:Math.min(1,open+dt/1.1);
  X.save();X.setTransform(X.canvas.width/W,0,0,X.canvas.width/W,0,0);X.globalAlpha=1;
  lens.z+=((drag?1:0)-lens.z)*Math.min(1,dt*10);
  if(!drag){lens.x+=(46-lens.x)*Math.min(1,dt*6);lens.y+=(H*.56-lens.y)*Math.min(1,dt*6)}
  let near=null;
  for(const b of bugs){const q=pos(b);b.still=drag&&Math.hypot(q.x-lens.x,q.y-lens.y)<R/Z+4;
   if(b.still)near=b;else{b.x+=b.v*dt;if(b.x>W-20||b.x<20){b.v*=-1;b.x=Math.max(20,Math.min(W-20,b.x))}}
   critter(X,b)}
  glass(X);
  if(near){if(!found||found.k!==near.k)found={k:near.k,t:0};found.t+=dt}else found=null;
  if(found&&found.t>.5){X.font='800 17px "Baloo 2",system-ui';X.textAlign='center';X.lineJoin='round';X.lineWidth=5;X.strokeStyle='#fff';
   const tw=X.measureText(INFO[found.k]).width/2+8,tx=Math.max(tw,Math.min(W-tw,lens.x)),ty=lens.y>R+40?lens.y-R-14:lens.y+R+28;
   X.strokeText(INFO[found.k],tx,ty);X.fillStyle='#4a3b36';X.fillText(INFO[found.k],tx,ty)}
  curtain(X);X.restore()}
};
function at(e){const c=window.ACT&&ACT.canvas;if(!c||!cur)return null;const r=c.getBoundingClientRect();if(!r.width)return null;
 return{c,x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
/* jari memegang kaca: lensa digeser sedikit ke atas supaya tidak tertutup jari */
const put=(p,e)=>{const up=e.pointerType=='touch'?55:0;lens.x=Math.max(10,Math.min(W-10,p.x*W));lens.y=Math.max(10,Math.min(H-10,p.y*H-up))};
addEventListener('pointerdown',e=>{const p=at(e);if(!p||e.target!==p.c||drag!==null||Math.hypot(p.x*W-lens.x,p.y*H-lens.y)>40)return;
 e.preventDefault();e.stopImmediatePropagation();drag=e.pointerId;try{p.c.setPointerCapture(drag)}catch(x){}},true);
addEventListener('pointermove',e=>{const p=at(e);if(!p)return;ptr={x:Math.max(0,Math.min(1,p.x)),y:p.y};if(drag===e.pointerId){e.stopImmediatePropagation();put(p,e)}},true);
const end=e=>{if(drag===e.pointerId)drag=null};
addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);addEventListener('blur',()=>drag=null);
})();
/* Alat 2,5D: angkat, geser, miringkan, tuang, jatuhkan. */
(()=>{
const POUR={ember:'#4db8ff',gelas:'#4db8ff',botol:'#8a4b2a'};let st,last=0;
const T=()=>performance.now()/1000;
/* Tetes air Unity-style: teardrop multi-layer, specular, inner glow, rim light */
function water(X,x,y,vx,vy,r,c){
 const sp=Math.hypot(vx,vy),stretch=1+Math.min(2.2,sp/200),ang=Math.atan2(vy,vx);
 X.save();X.translate(x,y);X.rotate(ang);X.globalAlpha*=.88;
 /* === Shadow tipis di bawah === */
 X.save();X.globalAlpha*=.3;X.fillStyle='#000';
 X.beginPath();X.ellipse(r*.15,r*.4,r*.5,r*.18,0,0,6.283);X.fill();X.restore();
 /* === Body utama: teardrop dengan tail meruncing === */
 const tail=r*stretch*1.9,head=r*.95;
 const bodyPath=()=>{X.beginPath();X.moveTo(-tail,0);X.quadraticCurveTo(-r*.3,-head*.88,head*.45,-head*.82);X.arc(head*.45,0,head*.82,-1.57,1.57);X.quadraticCurveTo(-r*.3,head*.88,-tail,0);X.closePath()};
 /* Layer 1: warna dasar sedikit gelap */
 const darkerC=c.replace(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i,(_,r2,g2,b2)=>'#'+[r2,g2,b2].map(h=>Math.max(0,parseInt(h,16)-28).toString(16).padStart(2,'0')).join(''));
 bodyPath();X.fillStyle=darkerC||c;X.fill();
 /* Layer 2: radial gradient dalam — lebih terang di tengah */
 const gr=X.createRadialGradient(head*.1,-head*.15,r*.05,head*.1,-head*.1,head*.9);
 gr.addColorStop(0,c+'ee');gr.addColorStop(.55,c+'cc');gr.addColorStop(1,darkerC+'88'||c+'66');
 bodyPath();X.fillStyle=gr;X.fill();
 /* Layer 3: Rim light di sisi bawah (subsurface scatter) */
 X.save();X.globalAlpha*=.45;
 const rimG=X.createLinearGradient(0,-head,0,head);rimG.addColorStop(0,'transparent');rimG.addColorStop(.7,'rgba(255,255,255,.18)');rimG.addColorStop(1,'rgba(255,255,255,.38)');
 bodyPath();X.fillStyle=rimG;X.fill();X.restore();
 /* Layer 4: Specular highlight utama (cerminan cahaya) */
 X.save();X.globalAlpha*=.9;X.fillStyle='rgba(255,255,255,.72)';
 X.beginPath();X.ellipse(head*.28,-head*.38,r*.22,r*.13,-0.3,0,6.283);X.fill();X.restore();
 /* Layer 5: Specular kecil kedua */
 X.save();X.globalAlpha*=.65;X.fillStyle='rgba(255,255,255,.55)';
 X.beginPath();X.ellipse(head*.12,-head*.55,r*.1,r*.07,-0.4,0,6.283);X.fill();X.restore();
 X.restore()}
window.CW25={water,
 move(s,o){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
  if(!st||st.s!==s||s.t<.05)st={s,x:0,y:0,l:0,vl:0,vx:0,a:0,drops:[],pud:0};const h=st,on=o.down&&s.p=='play'&&s.tp;
  if(s.verb!='drag'&&s.key!='cermin'){CW25.holding=s;if(on)h.got=true;const got=h.got||s.p=='done',e=1-Math.exp(-dt*14),pour=got&&on&&POUR[s.key],hop=window.CWHOP?CWHOP():0;
   if(!h.init){h.init=1;h.x=110;h.y=88}
   h.x+=((got?33:110)-h.x)*e;h.y+=((got?(pour?4:16):88)-h.y)*e;h.l=0;h.dt=dt;h.a+=((pour?1.15:0)-h.a)*(1-Math.exp(-dt*4));
   return{x:h.x,y:h.y-(got?hop:0),rot:h.a,k:.68,flip:!!POUR[s.key]}}
  CW25.holding=null;
  const tx=on?Math.max(70-o.px,Math.min(o.W-90-o.px,s.tp[0]-o.px)):0,ty=on?Math.max(90-o.py,Math.min(0,s.tp[1]-o.py-30)):0,k=1-Math.exp(-dt*11),ox=h.x;
  h.x+=(tx-h.x)*k;h.y+=(ty-h.y)*k;h.vx=(h.x-ox)/(dt||.016);
  if(on){h.l+=(1-h.l)*k;h.vl=0}else{h.vl-=9*dt;h.l+=h.vl*dt;if(h.l<0){h.l=0;h.vl=Math.abs(h.vl)>.8?-h.vl*.35:0}}
  h.a+=((on&&POUR[s.key]?-1.15:0)-h.a)*(1-Math.exp(-dt*3.5));h.dt=dt;
  return{x:h.x,y:h.y-h.l*26,rot:h.a+Math.max(-.22,Math.min(.22,h.vx*.0005)),k:1}},
 draw(X,s,o,body){const h=st,l=h.l,cx=o.px+h.x,floor=o.G+6;
  X.save();X.setTransform(X.getTransform());const m=X.getTransform();X.restore();
  /* bayangan lantai: mengecil & memudar saat diangkat */
  const base=o.base;X.save();X.setTransform(base);X.fillStyle=`rgba(0,0,0,${.24-l*.12})`;X.beginPath();X.ellipse(cx+l*18,floor,66-l*22,11-l*4,0,0,6.283);X.fill();
  if(h.pud>0){X.fillStyle=POUR[s.key]+'99';X.beginPath();X.ellipse(h.px,floor+4,Math.min(90,h.pud),Math.min(13,h.pud*.16),0,0,6.283);X.fill()}X.restore();
  /* tebal benda: lapisan gelap bertumpuk di belakang */
  for(let i=5;i>0;i--){X.save();X.setTransform(m);X.translate(i*1.3,i*.9);X.filter='brightness(.55)';body();X.restore()}
  body();
  if(!POUR[s.key])return;
  /* kucuran: satu aliran utuh mengikuti gravitasi; kepala turun saat mulai, ekor putus saat berhenti */
  const on=Math.abs(h.a)>.7,dir=h.a>0?1:-1,sx=cx+dir*24,sy=o.py+h.y-l*26,vx=dir*70,vy=20,g=900;
  if(on){if(!h.on){h.on=1;h.head=0;h.tail=0;h.ox=sx;h.oy=sy}h.ox=sx;h.oy=sy}else h.on=0;
  if(h.head==null)return;h.head+=h.dt;if(!on)h.tail+=h.dt;
  const D=Math.max(.05,floor-h.oy),end=(-vy+Math.sqrt(vy*vy+2*g*D))/g,a0=Math.min(h.tail,end),a1=Math.min(h.head,end);
  const c=POUR[s.key],ix=h.ox+vx*end;
  X.save();X.setTransform(base);X.lineCap='round';
  if(a1>a0){const P=[];for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16,q=t/end;P.push([h.ox+vx*t+Math.sin(t*46-T()*22)*1.6*q,h.oy+vy*t+g*t*t/2,7.5-4.5*q+Math.sin(t*60-T()*30)*.9*q])}
   for(const[col,wm,off,al]of[[c,1,0,.78],['#ffffff',.28,-1.4,.85]]){X.strokeStyle=col;X.globalAlpha=al;for(let i=1;i<P.length;i++){X.lineWidth=Math.max(1,P[i][2]*wm);X.beginPath();X.moveTo(P[i-1][0]+off,P[i-1][1]);X.lineTo(P[i][0]+off,P[i][1]);X.stroke()}}}
  if(a1>=end&&a0<end){h.px=ix;h.pud=Math.min(90,h.pud+h.dt*40);
   if(Math.random()<h.dt*45)h.drops.push({x:ix,y:floor,vx:(Math.random()-.5)*150,vy:-60-Math.random()*130})}
  for(const d of h.drops){d.vy+=g*h.dt;d.x+=d.vx*h.dt;d.y+=d.vy*h.dt;water(X,d.x,d.y,d.vx,d.vy,2.6,c)}
  h.drops=h.drops.filter(d=>d.y<floor+2);
  if(h.pud>4){X.strokeStyle='#fff';X.lineWidth=1.5;for(let i=0;i<3;i++){const q=(T()*1.4+i/3)%1;X.globalAlpha=(1-q)*(a1>=end&&a0<end?.7:.15);X.beginPath();X.ellipse(h.px,floor+4,q*Math.min(80,h.pud),q*Math.min(11,h.pud*.14),0,0,6.283);X.stroke()}}
  X.restore()}
};
})();
/* Kucing memegang lalu melempar kepingan ke tempatnya */
CW25.toss=(s,from,hand,to,done)=>{s.th={t0:performance.now(),from,hand,to,done}};
CW25.fly=(s,X,floor)=>{const f=s.th;if(!f)return null;const t=(performance.now()-f.t0)/1000,L=(a,b,q)=>a+(b-a)*q;let x,y,rot=0,h=0;
 if(t<.35){const q=Math.min(1,t/.22);x=L(f.from.x,f.hand.x,q);y=L(f.from.y,f.hand.y,q);rot=t>.22?-(t-.22)*3:0}
 else{const q=Math.min(1,(t-.35)/.6);h=Math.sin(q*Math.PI);x=L(f.hand.x,f.to.x,q);y=L(f.hand.y,f.to.y,q)-h*140;rot=q*6.283;
  if(q>=1){s.th=null;f.done()}}
 X.fillStyle=`rgba(0,0,0,${.22-h*.12})`;X.beginPath();X.ellipse(x,floor+4,44-h*18,8-h*3,0,0,6.283);X.fill();return{x,y,rot}};
/* Cermin sungguhan: memantulkan kucing & sinar matahari ke dinding */
CW25.cermin=(X,s,o,kucing)=>{const x=o.px+40,y=o.py-20,p=Math.sin(o.T*(2.2+(s.hits||0)*.6)),tx=o.W*.76,ty=o.G-170,bx=tx+p*o.W*.16,by=ty+p*40,hit=Math.abs(p)<.45-(s.hits||0)*.05,turn=p*.22;
 const beam=(a,b,c,d,al)=>{for(const[w,m]of[[30,.18],[14,.3],[4,.85]]){X.strokeStyle=`rgba(255,240,160,${m*al})`;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(a,b);X.lineTo(c,d);X.stroke()}};
 X.save();X.strokeStyle=hit?'#2fbf71':'#ffffffaa';X.lineWidth=3;X.setLineDash([7,7]);X.beginPath();X.arc(tx,ty,30,0,6.283);X.stroke();X.setLineDash([]);
 beam(o.W*.6,-10,x,y,1);beam(x,y,bx,by,.9);
 const g=X.createRadialGradient(bx,by,2,bx,by,34);g.addColorStop(0,'#fffbe0ee');g.addColorStop(1,'#ffe46000');X.fillStyle=g;X.beginPath();X.arc(bx,by,34,0,6.283);X.fill();
 X.fillStyle='#0003';X.beginPath();X.ellipse(x,o.G+6,44,8,0,0,6.283);X.fill();
 X.translate(x,y);X.scale(1-Math.abs(turn),1);X.rotate(turn*.3);
 X.fillStyle='#7a4e2d';X.fillRect(-7,56,14,32);
 const oval=(rx,ry,c,dx)=>{X.fillStyle=c;X.beginPath();X.ellipse(dx||0,0,rx,ry,0,0,6.283);X.fill()};
 oval(52,66,'#5b3a26',7);oval(52,66,'#c98f4e');oval(43,57,'#bfe3f2');
 X.save();X.beginPath();X.ellipse(0,0,43,57,0,0,6.283);X.clip();X.globalAlpha=.75;kucing(turn*60,62);X.globalAlpha=1;
 X.fillStyle='#ffffff55';X.beginPath();const k=(o.T*.35%1)*170-85;X.moveTo(k-12,-60);X.lineTo(k+10,-60);X.lineTo(k-30,60);X.lineTo(k-52,60);X.fill();X.restore();
 X.restore()};
/* Kucing berganti pose sesuai alat & aksinya (pakai pose PNG yang sudah ada) */
(()=>{const K={"cermin": ["assets/Cat_22_Thinking_Chin.png", "assets/Cat_02_Point_Right.png", "assets/Cat_20_Heart_Hands.png", "assets/Cat_42_Ballet_Arabesque.png"], "senter": ["assets/Cat_61_Flashlight.png", "assets/Cat_61_Flashlight.png", "assets/Cat_53_Sneak_Shh.png"], "teropong": ["assets/Cat_13_Binoculars.png", "assets/Cat_33_Telescope_Stars.png"], "lup": ["assets/Cat_22_Thinking_Chin.png", "assets/Cat_21_Idea_Bulb.png"], "jamur": ["assets/Cat_14_Photographer.png", "assets/Cat_53_Sneak_Shh.png"], "kipas": ["assets/Cat_79_Hot_Day_Fan.png", "assets/Cat_79_Hot_Day_Fan.png", "assets/Cat_54_Yawn_Stretch.png"], "termo": ["assets/Cat_22_Thinking_Chin.png", "assets/Cat_79_Hot_Day_Fan.png", "assets/Cat_21_Idea_Bulb.png"], "lilin": ["assets/Cat_148_Candle_A_Light.png", "assets/Cat_149_Candle_B_Gasp.png", "assets/Cat_150_Candle_C_Blow.png"], "payung": ["assets/Cat_151_Wind_A_Umbrella.png", "assets/Cat_152_Wind_B_Gust.png", "assets/Cat_153_Wind_C_Airborne.png"], "layang": ["assets/Cat_60_Kite_Flying.png"], "banrenang": ["assets/Cat_157_Balloon_A_Blow.png", "assets/Cat_158_Balloon_B_Big.png"], "sabun": ["assets/Cat_59_Blow_Bubbles.png", "assets/Cat_59_Blow_Bubbles.png", "assets/Cat_20_Heart_Hands.png"], "magnet": ["assets/Cat_55_Pull_Rope.png", "assets/Cat_56_Push_Boulder.png"], "karet": ["assets/Cat_55_Pull_Rope.png", "assets/Cat_19_Flex_Muscles.png"], "buku": ["assets/Cat_142_Stack_Books.png", "assets/Cat_48_Texting_Phone.png", "assets/Cat_15_Reading_Glasses.png"], "parasut": ["assets/Cat_45_Balloon_Lift.png", "assets/Cat_39_Super_Flight.png"], "tali": ["assets/Cat_50_Spin_Jump.png", "assets/Cat_129_Split_Leap.png", "assets/Cat_51_Landing_Squash.png"], "spons": ["assets/Cat_19_Flex_Muscles.png", "assets/Cat_43_Yoga_Tree.png"]},S={"tap": ["assets/Cat_07_Wave.png", "assets/Cat_17_Karate_Kick.png", "assets/Cat_81_Cheerleader_Pompoms.png", "assets/Cat_70_Disco_Point.png"], "point": ["assets/Cat_02_Point_Right.png", "assets/Cat_04_Point_Up.png", "assets/Cat_21_Idea_Bulb.png", "assets/Cat_03_Point_Left.png"], "push": ["assets/Cat_56_Push_Boulder.png", "assets/Cat_19_Flex_Muscles.png", "assets/Cat_41_Barbell_Lift.png"], "pull": ["assets/Cat_55_Pull_Rope.png", "assets/Cat_55_Pull_Rope.png", "assets/Cat_147_Tug_Of_War_Mouse.png"], "hold": ["assets/Cat_22_Thinking_Chin.png", "assets/Cat_23_Shrug.png", "assets/Cat_02_Point_Right.png"], "observe": ["assets/Cat_22_Thinking_Chin.png", "assets/Cat_15_Reading_Glasses.png", "assets/Cat_13_Binoculars.png"], "lift": ["assets/Cat_41_Barbell_Lift.png", "assets/Cat_140_Lift_Giant_Apple.png", "assets/Cat_45_Balloon_Lift.png"], "blow": ["assets/Cat_59_Blow_Bubbles.png", "assets/Cat_26_Sneeze.png"], "listen": ["assets/Cat_22_Thinking_Chin.png", "assets/Cat_69_DJ_Headphones.png", "assets/Cat_16_Megaphone.png"]},WIN=["assets/Cat_83_Trophy_Winner.png", "assets/Cat_47_Applause.png", "assets/Cat_08_Jump_Cheer.png", "assets/Cat_20_Heart_Hands.png"],C={};let down=false,t0=0,last='',pop=0;
addEventListener('pointerdown',()=>{down=true;t0=performance.now()},true);addEventListener('pointerup',()=>down=false,true);addEventListener('pointercancel',()=>down=false,true);
const get=f=>C[f]||(C[f]=Object.assign(new Image(),{src:(location.pathname.match(/\/(id|en)\//)?'../':'')+f}));
CW25.pose=(X,state,x,y,o)=>{const s=window.ACT&&ACT.s;if(!s)return false;const list=K[s.key]||S[state];const hold=CW25.holding===s&&s.p!='done'&&(o.h||230)>=150;if(!hold){if(!list&&s.p!='done')return false;if(!S[state]&&!['win','dance','wait','flash','sit','focus'].includes(state))return false}
 const HOLD='assets/Cat_02_Point_Right.png',now=performance.now(),all=(K[s.key]||[]).concat(list||[],WIN,HOLD);all.forEach(get);
 /* siap -> bergerak selama ditekan (atau sesekali sendiri) -> menang */
 const f=hold?HOLD:s.p=='done'?WIN[Math.floor(now/600)%WIN.length]:down||now-t0<700?list[1%list.length+0]&&list[(1+Math.floor((now-t0)/420))%list.length]:list[Math.floor(now/3200)%2?1%list.length:0];
 const im=get(f);if(!im.complete||!im.naturalWidth)return false;if(f!==last){last=f;pop=now}
 const q=Math.max(0,1-(now-pop)/180),h=(o.h||230)*1.04,w=h*im.naturalWidth/im.naturalHeight;
 X.save();X.translate(x,y+(o.lift||0));if(o.rot)X.rotate(o.rot);X.scale((o.dir<0?-1:1)*(1+q*.07),1-q*.07);X.drawImage(im,-w/2,-h,w,h);X.restore();return true};
/* benda kotak & kartu jadi 2,5D: punya tebal, bayangan, dan tenggelam saat ditekan */
let px=-999,py=-999;addEventListener('pointerdown',e=>{const c=window.ACT&&ACT.canvas;if(!c)return;const r=c.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height},true);
CW25.sunk=(x,y,w,h)=>down&&window.CWACT&&Math.abs(px*CWACT.W-x)<w/2&&Math.abs(py*CWACT.H-y)<h/2;
})();
