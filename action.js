/* Cat Ways — mode aksi: ubi panas, sepeda + helm, tangga, dan props */
(()=>{
const CWT=window.CWT||(t=>t);
const C=document.createElement('canvas'),X=C.getContext('2d');
C.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:5;touch-action:none;display:none;cursor:pointer';
document.getElementById('wrap').appendChild(C);
const img=s=>{const i=new Image();i.src=s;return i};
const A=n=>img('assets/'+n+'.png');
const walk=A('Face_Walk'),hold=A('Face_Hold');
const FACE={w:{im:walk,e:[[93,132],[184,123]],m:[141,183],neck:222},h:{im:hold,e:[[107,126],[203,130]],m:[162,184],neck:215}};
FACE.t={im:A('Body_Throw'),e:[[100,129],[196,128]],m:[157,188],neck:224};
const armIm=A('Arm');
const TREES=['tree_bulat','tree_pinus','tree_apel','tree_tinggi','tree_sakura'].map(A);
/* lengan asli dari sprite: bahu (x,y), sudut, panjang relatif */
const arm=(x,y,ang,k=240/520,len=1)=>{X.save();X.translate(x,y);X.rotate(ang);X.scale(k*len,k);X.drawImage(armIm,-17,-48);X.restore()};
const INK='#4a3b36';
let W=800,H=500,G=380,T=0,s=null,log=[],clock=0,ac=null,down=false,manual=false;
/* Feel global: squash & stretch kanvas saat ada ledakan/ledakan kena (gaya Unity).
   Tidak menyentuh UI sama sekali; hanya skala adegan kanvas sebentar. */
const CWFEEL={v:0};
const kickFeel=k=>{CWFEEL.v=Math.max(CWFEEL.v,Math.min(1,k==null?.8:k))};

/* ---------- suara (synth, bisa dirender ulang offline) ---------- */
const SND={ // [bentuk, f0, f1, durasi, volume, jeda]
 meow:[['sawtooth',520,880,.18,.09],['sawtooth',880,430,.3,.09,.17]],
 yow:[['sawtooth',700,1500,.2,.13],['sawtooth',1500,500,.5,.11,.2]],
 munch:[['square',180,60,.08,.14],['square',160,50,.08,.12,.13]],
 blow:[['noise',900,500,.25,.25]], hiss:[['noise',5000,2500,.6,.12]],
 tap:[['triangle',500,750,.07,.15]], boing:[['sine',150,620,.25,.2]],
 bonk:[['square',220,40,.25,.2],['noise',400,100,.2,.3]],
 bell:[['sine',1800,1780,.35,.1],['sine',2400,2380,.35,.08,.12]],
 creak:[['sawtooth',110,190,.18,.07]], whoosh:[['noise',300,2200,.45,.2]],
 yay:[['triangle',523,523,.12,.18],['triangle',659,659,.12,.18,.12],['triangle',784,1046,.3,.18,.24]]};
function synth(c,name,t){for(const[type,a,b,d,v,off=0]of SND[name]){const g=c.createGain(),t0=t+off;let n;
 g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);g.connect(c.destination);
 if(type=='noise'){n=c.createBufferSource();const buf=c.createBuffer(1,c.sampleRate*d,c.sampleRate),q=buf.getChannelData(0);let r=7;for(let i=0;i<q.length;i++){r=(r*16807)%2147483647;q[i]=r/1073741823.5-1}n.buffer=buf;
  const f=c.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(a,t0);f.frequency.exponentialRampToValueAtTime(b,t0+d);n.connect(f);f.connect(g)}
 else{n=c.createOscillator();n.type=type;n.frequency.setValueAtTime(a,t0);n.frequency.exponentialRampToValueAtTime(b,t0+d);n.connect(g)}
 n.start(t0);n.stop(t0+d)}}
const SFXF={tap:'click',boing:'boing',meow:'meow',yay:'win',whoosh:'whoosh',bonk:'pop'};
const sfxCache={};
const sfxLive=[];
function playFile(n){try{const f=SFXF[n];if(!f)return false;let a=sfxCache[f];if(!a){a=new Audio('assets/sfx/'+f+'.mp3');a.preload='auto';sfxCache[f]=a}const c=a.cloneNode();c.playbackRate=.94+Math.random()*.12;sfxLive.push(c);c.addEventListener('ended',()=>{const i=sfxLive.indexOf(c);if(i>=0)sfxLive.splice(i,1)},{once:true});const pr=c.play();if(pr)pr.catch(()=>{});return true}catch(e){return false}}
const play=n=>{log.push([clock,n]);if(mute||manual)return;if(playFile(n))return;if(ac)synth(ac,n,ac.currentTime)};

/* ---------- gambar ---------- */
const el=(x,y,rx,ry,f,st,lw=4,r=0)=>{X.beginPath();X.ellipse(x,y,Math.abs(rx),Math.abs(ry),r,0,7);if(f){X.fillStyle=f;X.fill()}if(st){X.strokeStyle=st;X.lineWidth=lw;X.stroke()}};
/* Icon tap kanan/kiri gaya Unity: kotak membulat putih glossy + chevron */
function tapIcon(x,y,dir,pu=1){
  X.save();X.translate(x,y);X.scale(pu,pu);
  X.fillStyle='rgba(0,0,0,.16)';X.beginPath();X.roundRect(-26,-22,52,52,14);X.fill();
  const g=X.createLinearGradient(0,-27,0,27);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#dfe9f2');
  X.fillStyle=g;X.strokeStyle='rgba(30,50,80,.55)';X.lineWidth=3;
  X.beginPath();X.roundRect(-26,-27,52,52,14);X.fill();X.stroke();
  X.strokeStyle='#23405e';X.lineWidth=7;X.lineCap='round';X.lineJoin='round';
  X.beginPath();
  if(dir>0){X.moveTo(-6,-13);X.lineTo(10,0);X.lineTo(-6,13)}else{X.moveTo(6,-13);X.lineTo(-10,0);X.lineTo(6,13)}
  X.stroke();X.restore();
}
const line=(p,c,w)=>{X.beginPath();p.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.strokeStyle=c;X.lineWidth=w;X.lineCap=X.lineJoin='round';X.stroke()};
const rawTxt=(t,x,y,sz,c=INK)=>{X.font=`700 ${sz}px "Baloo 2",system-ui`;X.textAlign='center';X.lineWidth=Math.max(1.5,sz*.075);X.strokeStyle='#fff4d6';X.lineJoin='round';X.strokeText(t,x,y);X.fillStyle=c;X.fillText(t,x,y)};
const txt=(t,x,y,sz,c=INK)=>rawTxt(CWT(t),x,y,sz,c);
const paw=(x,y,r=13)=>{el(x,y,r,r*.85,'#fff7f0','#7a564e',3);line([[x-3,y+3],[x-3,y+9]],'#7a564e',2);line([[x+4,y+3],[x+4,y+9]],'#7a564e',2)};
function face(F,mood){const[l,r]=F.e,[mx,my]=F.m;
 [l,r].forEach(([x,y],i)=>{const d=i?-1:1;
  if((mood=='idle'||mood=='focus')&&T%3.4<.14){line([[x-17,y],[x,y+5],[x+17,y]],INK,6);return}
  if(mood=='happy')line([[x-18,y+6],[x,y-9],[x+18,y+6]],INK,7);
  else if(mood=='pain')line([[x-17*d,y-13],[x+13*d,y],[x-17*d,y+13]],INK,7);
  else if(mood=='dizzy'){X.beginPath();for(let a=0;a<15;a+=.3){const q=a*1.4;X.lineTo(x+Math.cos(a+T*9*d)*q,y+Math.sin(a+T*9*d)*q)}X.strokeStyle=INK;X.lineWidth=4;X.stroke()}
  else{const big=mood=='shock'?1.25:1;el(x,y,21*big,25*big,'#1d1412','#6b4a38',5);const s2=mood=='shock'?.45:1;el(x-6,y-9,8*s2,9*s2,'#fff');el(x+7,y+9,4,4,'#fff');
   if(mood=='focus')line([[x-22*d,y-38],[x+20*d,y-26]],INK,6)}});
 if(mood=='pain'){el(mx,my+17,27,25,'#7c2f3a',INK,4);el(mx+Math.sin(T*30)*3,my+40,15,24,'#ff6f86','#c4455c',3);
  [l,r].forEach(([x,y],i)=>{for(let k=0;k<3;k++){const q=(T*1.6+k/3)%1;el(x+(i?1:-1)*(18+q*50),y+10+q*q*90,5,8,'#7fd4ff','#3a9fd0',2)}})}
 else if(mood=='shock')el(mx,my+10,13,17,'#7c2f3a',INK,4);
 else if(mood=='chew')el(mx,my+4,14,4+Math.abs(Math.sin(T*16))*10,'#7c2f3a',INK,3);
 else if(mood=='blow'){el(mx,my+5,9,9,'#7c2f3a',INK,4);el(mx-55,my-8,24,19,'rgba(255,130,150,.5)');el(mx+55,my-8,24,19,'rgba(255,130,150,.5)')}
 else if(mood=='happy'){X.beginPath();X.arc(mx,my-2,19,0,Math.PI);X.fillStyle='#7c2f3a';X.fill();el(mx,my+11,10,6,'#ff7f92')}
 else line(mood=='dizzy'?[[mx-18,my+8],[mx-9,my],[mx,my+8],[mx+9,my],[mx+18,my+8]]:[[mx-14,my],[mx-7,my+5],[mx,my-2],[mx+7,my+5],[mx+14,my]],INK,4)}
function helmet(){X.beginPath();X.moveTo(20,88);X.bezierCurveTo(14,-45,268,-55,268,80);X.quadraticCurveTo(146,48,20,88);X.fillStyle='#ef476f';X.fill();X.strokeStyle=INK;X.lineWidth=7;X.stroke();
 line([[65,30],[105,8]],'#fff',9);line([[125,3],[150,2]],'#fff',9);line([[38,92],[70,180],[141,217],[222,170],[250,86]],INK,6)}
/* (x,y)=titik kaki; o: mood,key,rot,sx,sy,head,flip,red,helm,cut */
const POSE={run:A('Cat_05_Run_Right'),jump:A('Cat_08_Jump_Cheer'),up:A('Cat_04_Point_Up')};
function pose0(x,y,n,o={}){const im=POSE[n];if(!im.complete||!im.width)return;const k=240/520*(o.sc||.82);
 X.save();X.translate(x,y);X.rotate(o.rot||0);X.scale((o.flip?-1:1)*k*(o.sx||1),k*(o.sy||1));X.drawImage(im,-im.width/2,-520);X.restore()}
function wave(t,x,y,sz,c=INK,amp=2){t=CWT(t);X.font=`800 ${sz}px "Baloo 2",system-ui`;let px=x-X.measureText(t).width/2;
 [...t].forEach((ch,i)=>{const w=X.measureText(ch).width;rawTxt(ch,px+w/2,y+Math.min(0,Math.sin(T*4-i*.45))*amp*2,sz,c);px+=w})}
function cat0(x,y,o={}){if(o.mood=='blow'){const b=Math.sin(T*6);o={...o,sy:(o.sy||1)*(1-b*.06),sx:(o.sx||1)*(1+b*.04),rot:(o.rot||0)+.08-b*.09}}const F=FACE[o.key||'w'],im=F.im,w=im.width||308,k=240/520;if(!im.complete)return;
 X.save();X.translate(x,y);X.rotate(o.rot||0);X.scale((o.flip?-1:1)*(o.sx||1)*k,(o.sy||1)*k*(1+Math.sin(T*3.2)*.022));X.translate(-w/2,-520);
 const n=F.neck,cut=o.cut||520,has=o.arm!==undefined,drawArm=()=>arm(272,268,o.arm,1,o.len||1);
 if(has&&!o.flip&&o.arm<-1.6)drawArm();
 X.drawImage(im,0,n-4,w,cut-n+4,0,n-4,w,cut-n+4);
 X.save();X.translate(w/2,n);X.rotate((o.head||0)+Math.sin(T*1.7)*.045);X.translate(-w/2,-n);X.drawImage(im,0,0,w,n,0,0,w,n);
 if(o.red){el(w/2,F.m[1]-35,108,78,`rgba(255,45,30,${o.red*.34})`)}
 face(F,o.mood||'idle');if(o.helm)helmet();X.restore();if(has&&(o.flip||o.arm>=-1.6))drawArm();X.restore()}
/* Kucing ekspresif: membal saat ganti mood, emote di atas kepala, dan bereaksi saat disentuh. */
const MOODS={};let tapT=-9,tapX=0,tapY=0;
addEventListener('pointerdown',e=>{tapT=T;tapX=e.clientX;tapY=e.clientY},true);
/* Emote gambar vektor (tanpa emoji). */
const EMO={happy:['heart','#ff5d8f'],shock:['bang','#ef476f'],pain:['drop','#5ec8f2'],hot:['drop','#5ec8f2'],dizzy:['none',''],focus:['none',''],blow:['puff','#fff'],idle:['none','']};
function bintang(x,y,r,c,n=5,in_=.45){X.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-1.57,q=i%2?r*in_:r;X.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}X.closePath();X.fillStyle=c;X.strokeStyle='#3a2b45';X.lineWidth=3;X.lineJoin='round';X.stroke();X.fill()}
function emote(x,y,mood,s,age){const[k,c]=EMO[mood]||EMO.idle;if(k=='none')return;const pop=1+Math.max(0,.3-age)*2;
 for(let i=0;i<2;i++){const px=x+(i?-1:1)*76*s,py=y-(215+i*24)*s+Math.sin(T*5+i*2.4)*6,r=(15-i*4)*s*pop;
  if(k=='star'||k=='spark'){bintang(px,py,r,c,k=='star'?5:4,k=='star'?.45:.3);continue}
  X.beginPath();if(k=='heart'){X.moveTo(px,py+r);X.bezierCurveTo(px-r*1.8,py-r*.2,px-r*.6,py-r*1.4,px,py-r*.4);X.bezierCurveTo(px+r*.6,py-r*1.4,px+r*1.8,py-r*.2,px,py+r)}
  else if(k=='drop'){X.moveTo(px,py-r*1.2);X.quadraticCurveTo(px+r,py+r*.2,px,py+r*.7);X.quadraticCurveTo(px-r,py+r*.2,px,py-r*1.2)}
  else if(k=='bang'){X.roundRect(px-r*.3,py-r*1.2,r*.6,r*1.5,r*.3);X.moveTo(px+r*.32,py+r*.8);X.arc(px,py+r*.8,r*.32,0,7)}
  else{X.arc(px,py,r*.7,0,7);X.moveTo(px+r*1.3,py+4);X.arc(px+r*.8,py+4,r*.5,0,7)}
  X.strokeStyle='#3a2b45';X.lineWidth=5;X.stroke();X.fillStyle=c;X.fill()}}
/* Juice: iris pembuka, pukulan kamera, gelombang tap, hujan konfeti saat menang. */
const J={s:null,t0:0,win:-9,p:''};
function kamera(){if(J.s!==s){J.s=s;J.t0=T;J.p='';J.win=-9}if(s.p=='done'&&J.p!='done')J.win=T;J.p=s.p;
  const k=1.35+Math.max(0,.1-(T-tapT))*.35+Math.max(0,.25-(T-J.win))*.3;const u=T-tapT,q=u<.6?Math.exp(-8*u)*Math.sin(24*u)*.045:0;X.translate(W/2,G-100);X.scale(k*(1+q),k*(1-q));X.translate(-W/2,100-G)}
function juice(){const r=X.canvas.getBoundingClientRect(),t=T-tapT;
 /* Unity-style tap ripple: lingkaran ekspansi tipis */
 if(t<.28&&r.width){const x=(tapX-r.left)*W/r.width,y=(tapY-r.top)*W/r.width,e=t/.28,rad=e*55;X.save();X.globalAlpha=(1-e)*.55;X.strokeStyle='#fff';X.lineWidth=3*(1-e)+1;X.beginPath();X.arc(x,y,rad,0,7);X.stroke();X.restore()}
 /* Unity-style win: radial burst partikel + screen flash */
 const w=T-J.win;
 if(w<.18){/* flash putih singkat */X.save();X.globalAlpha=(.18-w)/.18*.35;X.fillStyle='#fff';X.fillRect(0,0,W,H);X.restore()}
 if(w<2.4){/* partikel burst radial dari tengah, bukan confetti jatuh */
  for(let i=0;i<36;i++){const a=i/36*Math.PI*2,spd=120+i%6*55,dist=w*spd,fade=Math.max(0,1-w/2.4);
   const px=W/2+Math.cos(a)*dist,py=G*.6+Math.sin(a)*dist*.7;
   X.save();X.globalAlpha=fade;X.translate(px,py);X.rotate(a+w*8);
   X.fillStyle=['#ffd23f','#ff5d8f','#4dd0e1','#7fd6a5','#fff','#ff8fa8'][i%6];
   const sz=Math.max(1,(1-w/2.4)*9);X.fillRect(-sz/2,-sz/2,sz,sz);X.restore()}}
 const o=(paused||s.fresh)?1:(T-J.t0)/.24;if(o<1){X.fillStyle='#3a2b45';X.beginPath();X.rect(0,0,W,H);X.arc(W/2,G-100,Math.max(1,o*o*Math.hypot(W,H)),0,7,true);X.fill()}}
let mTrain=null,mPiano=null,mEgg=null,mBike=null,mTree=null;
function montageDraw(){const cyc=Math.floor(clock/2.6)%5,t=(clock%2.6)/2.6;
 const simg=(svg,vb)=>{const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${svg}</svg>`);return im};
 if(!mTrain){mTrain=simg('<path d="M-20-140h-130M-40-100h-170M-10-60h-110" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/><rect x="0" y="-170" width="540" height="150" rx="22" fill="#ef476f"/><path d="M540-170H560Q600-170 600-120V-20H540Z" fill="#c9304f"/><rect x="0" y="-120" width="540" height="14" fill="#ffd166"/><rect x="40" y="-155" width="80" height="50" rx="10" fill="#bfe8ff"/><rect x="160" y="-155" width="80" height="50" rx="10" fill="#bfe8ff"/><rect x="280" y="-155" width="80" height="50" rx="10" fill="#bfe8ff"/><rect x="400" y="-155" width="80" height="50" rx="10" fill="#bfe8ff"/><rect x="545" y="-150" width="40" height="45" rx="8" fill="#bfe8ff"/><circle cx="60" cy="-48" r="9" fill="#4a3b36"/><circle cx="160" cy="-48" r="9" fill="#4a3b36"/><circle cx="380" cy="-48" r="9" fill="#4a3b36"/><circle cx="480" cy="-48" r="9" fill="#4a3b36"/><circle cx="590" cy="-48" r="9" fill="#ffe27a"/>','-200 -220 820 300');
  mPiano=simg('<path d="M-80-100L-62-142H80V-100Z" fill="#4b3f55"/><rect x="-80" y="-100" width="160" height="100" rx="10" fill="#2f2538"/><rect x="-68" y="-72" width="128" height="24" fill="#fff"/><rect x="-45" y="-72" width="8" height="24" fill="#2f2538"/><rect x="-15" y="-72" width="8" height="24" fill="#2f2538"/><rect x="15" y="-72" width="8" height="24" fill="#2f2538"/><rect x="45" y="-72" width="8" height="24" fill="#2f2538"/>','-110 -170 220 200');
  mEgg=simg(P.telur||'','-70 -60 140 85');
  mBike=new Image();mBike.src='assets/sepeda.png';
  mTree=new Image();mTree.src='assets/tree_pinus.png';}
 if(cyc==0){bg('#bfe8ff');const tx=-260+t*(W+520),cx0=W*.68,tHit=Math.max(.18,Math.min(.8,(cx0-150)/(W+520)));
  line([[0,G+16],[W,G+16]],'#8a6a4a',5);for(let i=0;i<14;i++)line([[i*(W/13),G+6],[i*(W/13),G+26]],'#6d4c2f',4);
  if(mTrain.complete&&mTrain.naturalWidth)X.drawImage(mTrain,tx,G-106,560,203);
  if(t<tHit)cat(cx0,G,{key:'t',mood:'focus'});else{const q=(t-tHit)/(1-tHit);cat(cx0+q*170,G-Math.sin(q*3.14)*150,{key:'t',rot:q*6.3,mood:'dizzy'})}
  aksi('DUARR!',W/2,92,W*.8);return}
 if(cyc==1){bg('#c9f0c0');line([[0,G+14],[W,G+14]],'#8a8f96',8);
  const bx=-140+t*(W+280),bob=Math.abs(Math.sin(clock*7))*4;
  if(mBike.complete&&mBike.naturalWidth)X.drawImage(mBike,bx-70,G-140+bob,140,140);
  pose(bx,G-58+bob,'run',{sc:.62});
  aksi('GOWES!',W/2,92,W*.8);return}
 if(cyc==2){bg('#ffe5b4');const ex=W*.58;
  if(t<.62){const ey=-40+Math.pow(t/.62,2)*(G+24);if(mEgg.complete&&mEgg.naturalWidth)X.drawImage(mEgg,ex-52,ey-40,104,64)}
  else{if(mEgg.complete&&mEgg.naturalWidth){X.save();X.translate(ex,G+4);X.rotate(.5);X.drawImage(mEgg,-52,-44,104,64);X.restore()}el(ex,G+8,20,9,'#ffb703',INK,2);aksi('PRETAK!',ex,G-120,W*.5)}
  orang(W*.28,t>=.62?'shock':'focus',{arm:.4});if(t>=.62)aksi('Duuh...',W*.28,G-248,W*.5);return}
 if(cyc==3){X.fillStyle='#33415e';X.fillRect(0,0,W,H);X.fillStyle='#24304a';X.fillRect(0,G,W,H-G);
  const fl=Math.max(0,1-(clock%2.6)/.45);
  if(fl>0){X.globalAlpha=fl*.85;X.fillStyle='#fff';X.fillRect(0,0,W,H);X.globalAlpha=1;
   X.beginPath();X.moveTo(W*.68,0);X.lineTo(W*.6,G*.5);X.lineTo(W*.67,G*.5);X.lineTo(W*.56,G);X.strokeStyle='#ffe600';X.lineWidth=6;X.stroke()}
  for(let i=0;i<16;i++){const rx=(i*173)%W,ry=((clock*260+i*61)%(H+40))-20;line([[rx,ry],[rx-8,ry+22]],'#bfe3ff',2.5)}
  const tx2=W*.72;if(mTree.complete&&mTree.naturalWidth)X.drawImage(mTree,tx2-75,G-215,150,215);else{line([[tx2,G],[tx2,G-120]],'#7a4a2b',9);el(tx2,G-150,52,44,'#2f9e77',INK,3)}
  cat(W*.42,G,{key:'t',mood:fl>.3?'shock':'focus',rot:fl>.3?Math.sin(clock*40)*.06:0});
  aksi('KRAKA-BOOM!',W/2,92,W*.85);return}
 bg('#bfe8ff');const px2=W*.62,py2=-180+Math.pow(Math.min(1,t*1.12),2)*(G+71);
 line([[px2,0],[px2,py2-30]],'#4a3b36',4);
 if(mPiano.complete&&mPiano.naturalWidth)X.drawImage(mPiano,px2-110,py2-85,220,200);
 cat(W*.34,G,{key:'t',mood:t>.75?'shock':'focus',rot:t>.75?.15:0});
 if(t>.85){aksi('BONK!',px2,Math.max(96,G-170),W*.55);for(let i=0;i<5;i++)el(px2-60+i*30,G-6,10,5,'#0002')}}
function react(x,y,key,mood,s){let m=MOODS[key];if(!m||m.mood!=mood)m=MOODS[key]={mood,t:T};
 const age=T-m.t,p=X.getTransform().transformPoint({x,y:y-120*s}),r=X.canvas.getBoundingClientRect(),
 cx=r.left+p.x*r.width/X.canvas.width,cy=r.top+p.y*r.height/X.canvas.height,
 t=T-tapT,hit=t<.8&&Math.hypot(tapX-cx,tapY-cy)<110,
 sq=Math.max(0,.25-age)*.5*Math.sin(age*34)+(t<.25?Math.sin(t*26)*.09:0);
 if(!window.CATPOS||key!='p'||1){const q=X.getTransform().transformPoint({x,y:y-255*s});window.CATPOS={x:cx,top:r.top+q.y*r.height/X.canvas.height}}
 return{age,hit,t,sq,jump:hit?Math.abs(Math.sin(t*8))*30*(1-t/.8):0,lean:Math.max(-.07,Math.min(.07,(tapX-cx)/3000))*(t<.8?1:0)}}
let flinchT=-9;const ptr={x:-1,y:-1};addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY},true);addEventListener('pointerdown',e=>{ptr.x=e.clientX;ptr.y=e.clientY},true);
const lookAt=(x,y)=>{if(ptr.x<0||!C.width)return 0;const q=X.getTransform(),r=C.getBoundingClientRect(),cx=r.left+(q.e+q.a*x)/C.width*r.width;return Math.max(-.1,Math.min(.1,(ptr.x-cx)/r.width*.35))};
function body(m,a){let j=0,rot=0,sx=1,sy=1;const pop=a<.18?Math.sin(a/.18*Math.PI):0,ant=a<.07?1-a/.07:0;
 if(m=='shock'){j=pop*46;rot=-pop*.14+(a<.8?Math.sin(T*50)*.012:0);sx=1-pop*.08+ant*.1;sy=1+pop*.12-ant*.1}
 else if(m=='pain'){rot=Math.sin(T*38)*.07;j=Math.abs(Math.sin(T*9))*10;sy=1-Math.abs(Math.sin(T*19))*.05}
 else if(m=='happy'){j=Math.abs(Math.sin(T*7))*(a<1.5?16:7);sy=1+Math.cos(T*14)*.025;rot=Math.sin(T*3.5)*.035}
 else if(m=='focus'){rot=Math.sin(T*2)*.012-.03;sy=.98}
 else if(m=='dizzy'){rot=Math.sin(T*3.2)*.13;sx=1+Math.sin(T*6.4)*.04}
 else if(m=='chew')j=Math.abs(Math.sin(T*16))*3;
 else rot=Math.sin(T*1.1)*.012;
 return{j,rot,sx,sy}}
function cat(x,y,o={}){try{const m=X.getTransform(),hy=y-175*(o.sy||o.sx||1);window.__catHead={x:m.a*x+m.c*hy+m.e,y:m.b*x+m.d*hy+m.f,t:T}}catch(e){}const key=o.key||'w',mood=o.mood||'idle',sc=o.sy||1,r=react(x,y,key,mood,sc),fl=T-flinchT<.45&&(mood=='idle'||mood=='focus'||mood=='happy'),m=r.hit?'happy':fl?'shock':mood,b=body(m,r.hit?r.t:fl?T-flinchT:r.age),J=r.jump+b.j*sc,M=MOODS[key];
 if(M){if(M.pj>8&&J<=2){const q=X.getTransform(),k=X.canvas.width/W;dust((q.e+q.a*x)/k,(q.f+q.d*y)/k,5)}M.pj=J}
 cat0(x,y-J,{...o,head:(o.head||0)+lookAt(x,y),mood:m,sx:(o.sx||1)*(1+r.sq)*b.sx,sy:sc*(1-r.sq)*b.sy,rot:(o.rot||0)+r.lean+b.rot});emote(x,y-J,m,sc,r.hit?r.t:r.age)}
function pose(x,y,n,o={}){const s=(o.sc||.82),r=react(x,y,'p',n,s);pose0(x,y-r.jump,n,o);emote(x,y-r.jump,n=='jump'||r.hit?'happy':'focus',s,r.age)}
function aksi(t,x,y,max){t=CWT(t);X.save();X.font='800 40px "Baloo 2",system-ui';const sz=Math.max(12,Math.min(26,40*max/Math.max(1,X.measureText(t).width)));
 X.translate(x,y);const k=1+Math.sin(T*8)*.14;X.scale(k,k);X.font=`800 ${sz}px "Baloo 2",system-ui`;X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';X.lineWidth=sz/5;X.strokeStyle='#00000066';X.strokeText(t,0,0);X.fillStyle='#fff';X.fillText(t,0,0);X.restore()}
function cloud(t,cx,cy,max,sz,up){t=CWT(t);X.save();X.font=`800 ${sz}px "Baloo 2",system-ui`;const L=[''];
 String(t).split(' ').forEach(w=>{const n=(L[L.length-1]+' '+w).trim();if(X.measureText(n).width>max-30&&L[L.length-1])L.push(w);else L[L.length-1]=n});
 if(document.getElementById('sheet')?.style.display=='grid'){X.restore();return}
 cy=Math.max(sz*1.2,Math.min(cy,H-(L.length/2)*sz*1.3-8));
 X.textAlign='center';X.textBaseline='middle';X.lineJoin='round';
 L.forEach((l,i)=>{const ty=cy+(i-(L.length-1)/2)*sz*1.3;X.lineWidth=sz/3.5;X.strokeStyle='#fff4d6';X.strokeText(l,cx,ty);X.fillStyle='#3a2b45';X.fillText(l,cx,ty)});X.restore()}
const drawTree=(im,x,gy,h)=>{if(im.complete&&im.naturalWidth)X.drawImage(im,x-h/2,gy-h*.922,h,h);else{line([[x,gy],[x,gy-h*.45]],'#a8603c',9);el(x,gy-h*.62,h*.2,h*.2,'#3f8f64','#3a2b45',3)}};
const bg=c=>{X.fillStyle=c;X.fillRect(0,0,W,H);for(let i=0;i<4;i++){const x=((i*290-T*12)%(W+200)+W+200)%(W+200)-100,y=H*.12+(i%2)*40;[[0,0,24],[28,6,19],[-28,8,17]].forEach(([a,b,r])=>el(x+a,y+b,r,r,'#fff'))}
 for(let i=0;i<4;i++)el(W*(i/3),G+30,W*.24,H*(i%2?.2:.27),i%2?'#8fbf8a':'#a9cf8f');[.07,.2,.8,.93].forEach((k,i)=>drawTree(TREES[i%TREES.length],W*k,G+8,140));X.fillStyle='#8fce8b';X.fillRect(0,G,W,H-G);X.fillStyle='#fff6';X.fillRect(0,G,W,5)};
const burst=(x,y,n=8,c=['#ffd23f','#ff5d8f','#fff','#4dd0e1'],sp=85)=>{if(!s)return;kickFeel(.7);n=Math.min(n,26);for(let i=0;i<n;i++){const a=i/n*6.28,v=sp*(.5+Math.random()*.7);s.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,t:.5+Math.random()*.3,c:c[i%c.length],r:3+Math.random()*3,k:'d',rot:0,vr:0})}};
const dust=(x,y,n=5)=>{if(!s)return;for(let i=0;i<n;i++){const d=i%2?1:-1;s.fx.push({x:x+d*(8+i*6),y:y-4,vx:d*(40+Math.random()*60),vy:-30-Math.random()*40,t:.5+Math.random()*.3,c:'#fff6dc',r:9+Math.random()*7,k:'u'})}};
const shards=(x,y,n=12,c2=['#ef476f','#ff8fa8','#d9345c'])=>{if(!s)return;kickFeel(.95);n=Math.min(Math.round(n*1.8),34);
 for(let i=0;i<n;i++){const a=-1.57+(Math.random()-.5)*3.6,v=160+Math.random()*340;s.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,t:1.6+Math.random()*.9,c:Array.isArray(c2)?c2[i%c2.length]:c2,r:5+Math.random()*9,k:'s',rot:Math.random()*6,vr:(Math.random()-.5)*20})}
 s.fx.push({x,y,vx:0,vy:0,t:.35,k:'r',r:90+n*3,c:'#fff'},{x,y,vx:0,vy:0,t:.5,k:'p',r:1,c:'#ffd23f',rot:(Math.random()-.5)*.5});
 dust(x,y,4);flinchT=T;s.shake=Math.max(s.shake,9);if(!s.beku)s.beku=.06};
function drawfx(f){const X_=X;
 if(f.k=='s'){X.save();X.translate(f.x,f.y);X.rotate(f.rot||0);X.globalAlpha=Math.max(0,Math.min(1,f.t*1.6));X.beginPath();X.moveTo(-f.r,f.r*.6);X.lineTo(f.r,0);X.lineTo(-f.r*.3,-f.r);X.closePath();X.fillStyle=f.c;X.fill();X.strokeStyle=INK;X.lineWidth=2;X.lineJoin='round';X.stroke();X.restore()}
 else if(f.k=='r'){const q=1-f.t/.35;X.save();X.globalAlpha=Math.max(0,1-q);el(f.x,f.y,f.r*q,f.r*q*.7,null,'#fff',7*(1-q)+1);X.restore()}
	else if(f.k=='p'){const q=1-f.t/.5;X.save();X.translate(f.x,f.y);X.globalAlpha=Math.min(1,f.t*3);X.strokeStyle=f.c;X.lineWidth=3;X.beginPath();X.arc(0,0,10+q*28,0,Math.PI*2);X.stroke();line([[-4-q*18,0],[4+q*18,0]],f.c,3);line([[0,-4-q*18],[0,4+q*18]],f.c,3);X.restore()}
	else if(f.k=='water'){const q=Math.max(0,Math.min(1,f.t/f.life));X.save();X.translate(f.x,f.y);X.globalAlpha=q;X.fillStyle=f.c;X.beginPath();X.moveTo(0,-f.r);X.bezierCurveTo(f.r*.9,-f.r*.1,f.r*.65,f.r,0,f.r);X.bezierCurveTo(-f.r*.65,f.r,-f.r*.9,-f.r*.1,0,-f.r);X.fill();X.strokeStyle='#2f86d6';X.lineWidth=1.5;X.stroke();X.restore()}
	else if(f.k=='u'){X.save();X.globalAlpha=Math.max(0,f.t*1.5);el(f.x,f.y,f.r*(1.4-f.t),f.r*(1.4-f.t),f.c);X.restore()}
 else el(f.x,f.y,f.r*f.t,f.r*f.t,f.c,INK,1.5)}
const say=(w,shake=0)=>{s.word=w;s.wt=1.2;s.shake=shake;if(shake>=10)s.beku=.04};
const waterSplash=(x,y,n=9)=>{if(!s)return;for(let i=0;i<n;i++){const a=-Math.PI+(i/(n-1))*Math.PI,v=90+Math.random()*110,r=4+Math.random()*4,life=.65+Math.random()*.35;s.fx.push({x:x+(Math.random()-.5)*18,y:y+(Math.random()-.5)*8,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,t:life,life,r,c:['#4dd0e1','#bfeeff','#7bdff2'][i%3],k:'water'})}};
const steam=(x,y,n=3)=>{for(let k=0;k<n;k++){const q=(T*.8+k/n)%1;X.globalAlpha=(1-q)*.85;line([[x+k*14-14,y-q*60],[x+k*14-6,y-18-q*60],[x+k*14-14,y-36-q*60]],'#fff',6)}X.globalAlpha=1};
/* Semua meter memakai satu bahasa visual: ruler krem, zona hijau, tick,
   dan jarum kotak. Tidak ada capsule/ellipse meter yang membuat UI campur-aduk. */
const ruler=(x,y,w,q,c='#ff8fa8',lo=-1,hi=-1)=>{const v=Math.max(0,Math.min(1,q)),x0=x-w/2,h=12;X.save();
 X.fillStyle='#fff4d6';X.fillRect(x0,y,w,h);
 if(lo>=0&&hi>=0){X.fillStyle='#57b47e';X.fillRect(x0+w*lo,y,w*(hi-lo),h)}
 else if(v>0){X.fillStyle=c;X.fillRect(x0,y+2,w*v,h-4)}
 X.strokeStyle='rgba(74,59,54,.38)';X.lineWidth=2;for(let i=0;i<=4;i++){const tx=x0+i*w/4;X.beginPath();X.moveTo(tx,y-2);X.lineTo(tx,y+h+2);X.stroke()}
 X.fillStyle='#e5485d';X.beginPath();X.moveTo(x0+w*v,y-7);X.lineTo(x0+w*v-6,y-1);X.lineTo(x0+w*v+6,y-1);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=2;X.stroke();X.restore()};
const bar=(v,label,c,x,y)=>{
 /* Label+meter SELALU tepat di atas kepala karakter: posisinya dibaca dari __catHead yang direkam
    drawSpr/cat setiap kali karakter digambar (koordinat device dikonversi balik lewat transform
    base saat ini, jadi tetap pas juga di adegan yang meng-translate ctx seperti UBI), lalu dijepit
    tetap di dalam layar. Koordinat x,y pemanggil hanya dipakai bila karakter tidak sedang digambar
    berdekatan (anchor basi >1 dtk dari jam game T). */
 const hd=window.__catHead;
 if(hd&&hd.t<=T&&T-hd.t<1){try{const m=X.getTransform();x=(hd.x-m.e)/m.a;y=(hd.y-m.f)/m.d-24}catch(e){}}
 const q=Math.max(0,Math.min(1,v)),w=Math.max(88,Math.min(150,W*.28));
 x=Math.max(w/2+6,Math.min(W-w/2-6,x));y=Math.max(28,y);
 ruler(x,y-2,w,q,c);rawTxt(CWT(label),x,y-10,Math.max(12,Math.min(15,W*.027)),q>.65?'#111111':INK)};
const go=(p)=>{s.p=p;s.t=0};
const win=(t)=>{go('done');window.__cwDoneAt=clock;s.msg=t;s.beku=.06;s.shake=11;kickFeel(1);play('bonk');play('yay');burst(W/2,H*.4,14,['#ffd23f','#ff5d8f','#fff','#4dd0e1'],170);waterSplash(W/2,H*.4,12)};

/* ---------- petunjuk arah & gestur untuk SEMUA mini-game ----------
   Teks kiri-atas tanpa kotak (gaya garis tepi krem, sama seperti teks lain):
   kata kerja (KETUK/GESER/TAHAN) + arah, supaya jelas menyentuh ke arah mana. */
const GEST={ketuk:['KETUK','titik ▲ di area permainan'],geser:['GESER','◀ ▶ geser kiri / kanan'],tahan:['TAHAN','tahan lalu lepas']};
const gestur=m=>!m?'ketuk':m.drag?'geser':(m.press&&m.release?'tahan':'ketuk');
function guide(){if(demoOn)return;if(typeof matchMedia==='function'&&(matchMedia('(max-width:720px)').matches||matchMedia('(max-height:480px)').matches))return;if(!s||s.fresh||s.p=='done')return;const gg=s.verb?(s.verb=='drag'?'geser':(s.verb=='hold'||s.verb=='holdrelease')?'tahan':'ketuk'):gestur(s.m);let[nm,wh]=GEST[gg];nm=CWT(nm);wh=CWT(wh);
 X.save();X.font='800 19px "Baloo 2",system-ui';const w1=X.measureText(nm).width;
 X.font='600 12.5px "Baloo 2",system-ui';const w2=X.measureText(wh).width;
 const bw=Math.max(w1,w2)+68,bh=50,bx=W-bw-12,by=54,cx=bx+25,cy=by+bh/2; /* di bawah pill ID/EN kanan atas */
 X.shadowColor='rgba(58,43,69,.22)';X.shadowBlur=10;X.shadowOffsetY=3;
 X.beginPath();X.roundRect(bx,by,bw,bh,16);X.fillStyle='rgba(255,253,244,.96)';X.fill();
 X.shadowBlur=0;X.shadowOffsetY=0;
 const fim=FACE.w.im;
 if(fim.complete&&fim.naturalWidth){X.save();X.beginPath();X.arc(cx,cy,16,0,7);X.clip();X.drawImage(fim,86,24,134,162,cx-16,cy-16,32,32);X.restore()}
 X.beginPath();X.arc(cx,cy,16,0,7);X.strokeStyle='rgba(58,43,69,.25)';X.lineWidth=2;X.stroke();
 X.textAlign='left';X.textBaseline='middle';
 X.font='800 19px "Baloo 2",system-ui';X.fillStyle='#3a2b45';X.fillText(nm,bx+50,by+18);
 X.font='600 12.5px "Baloo 2",system-ui';X.fillStyle='#8a7663';X.fillText(wh,bx+50,by+37);
 X.restore()}
/* Instruksi utama selalu berupa teks HTML yang bisa dibaca, bukan respons AI.
   Canvas tetap mempertahankan petunjuk visual ringkas sebagai pelengkap. */
const instructionEl=(()=>{const e=document.createElement('div');e.id='game-instruction';e.setAttribute('aria-live','polite');e.innerHTML='<b>INSTRUKSI</b><span></span>';document.getElementById('wrap').appendChild(e);return e})();
function updateInstruction(){
 if(!instructionEl)return;
 const visible=!!s&&!gameOn&&document.getElementById('mn')?.style.display!=='flex';
 instructionEl.style.display=visible?'flex':'none';
 if(!visible)return;
 let h=s.fresh?'Ketuk layar untuk mulai':s.p=='done'?'':(s.m&&s.m.help&&s.m.help[s.p]);
 if(Array.isArray(h))h=h[s.mech||0];
 if(!h&&s.m&&s.m.help){const p=s.m.help.play;h=Array.isArray(p)?p[s.mech||0]:p}
 instructionEl.querySelector('span').textContent=CWT(h||'Ikuti petunjuk di layar.');
}
/* Setelah selesai: tombol lanjut besar + panah, dan auto-lanjut. */
function guideDone(){if(demoOn||window.__cwDemoWon)return; /* selama demo (dan sesudah demo menang) tidak ada tombol Lanjut */ if(!s||s.p!='done')return;const a=Math.min(1,(s.t-.12)/.35);if(a<=0)return;
 const cw2=Math.min(300,W*.72),ch2=56,cx=W/2,cy=Math.min(H-38,G+72),pu=1+Math.sin(T*6)*.045;
 X.save();X.translate(cx,cy);X.globalAlpha=a;X.scale(pu,pu);
 const grd=X.createLinearGradient(0,-ch2/2,0,ch2/2);grd.addColorStop(0,'#bfe9ff');grd.addColorStop(.45,'#5cb8ff');grd.addColorStop(1,'#2f8fe8');
X.fillStyle=grd;X.strokeStyle='#17568f';X.lineWidth=4;X.beginPath();X.roundRect(-cw2/2,-ch2/2,cw2,ch2,28);X.fill();X.stroke();
const gl=X.createLinearGradient(0,-ch2/2,0,ch2*.1);gl.addColorStop(0,'rgba(255,255,255,.75)');gl.addColorStop(1,'rgba(255,255,255,.12)');
X.fillStyle=gl;X.beginPath();X.roundRect(-cw2/2+10,-ch2/2+6,cw2-20,ch2*.4,20);X.fill();
 X.textAlign='center';X.textBaseline='middle';X.font='800 26px Fredoka,"Baloo 2",system-ui';const tg=X.createLinearGradient(0,-14,0,14);tg.addColorStop(0,'#ffffff');tg.addColorStop(1,'#dff4ff');X.fillStyle='rgba(23,86,143,.55)';X.fillText(CWT('Lanjut'),0,4);X.lineWidth=5;X.strokeStyle='rgba(23,86,143,.35)';X.strokeText(CWT('Lanjut'),0,2);X.fillStyle=tg;X.fillText(CWT('Lanjut'),0,2);X.restore()}

/* ---------- 1. ubi panas: gigit → kepanasan → tiup → makan ---------- */
const UBI={help:{ready:'Tap untuk GIGIT ubinya!',hot:'Aduh, masih panas! Tunggu sebentar…',cool:'Tap berkali-kali: TIUP!',eat:'Tap untuk makan pelan-pelan'},
 init(){Object.assign(s,{p:'ready',heat:1,bites:0,x:0,vx:0,puff:0,chew:0});try{s.imU={panas:img('assets/objekt/ubi/state_panas.png'),dingin:img('assets/objekt/ubi/state_dingin.png'),digigit:img('assets/objekt/ubi/state_digigit.png'),tiup:img('assets/objekt/ubi/tiup.png')}}catch(e){s.imU=null}},
 tap(){if(s.p=='ready'){go('bite');play('munch')}else if(s.p=='cool'&&s.puff<.1){s.puff=.3;s.heat-=.13;play('blow')}else if(s.p=='eat'&&s.chew<=0){s.chew=.9;s.bites++;play('munch')}},
 up(dt){s.puff-=dt;s.chew-=dt;
  if(s.p=='bite'&&s.t>.35){go('hot');play('yow');say('PANAAAS!!',14)}
  if(s.p=='hot'){s.x=Math.sin(s.t*5.5)*Math.min(1,s.t*2)*Math.min(150,W*.25);if(s.t%.45<dt)play('boing');if(s.t%.9<dt)play('hiss');if(s.t>3){go('cool');s.x=0;play('meow')}}
  if(s.p=='cool'&&s.heat<=0){s.heat=0;go('eat');say('Sudah hangat…');play('meow')}
  if(s.p=='eat'&&s.bites>=3&&s.chew<=0)win('Enak! Tiup dulu, baru makan.')},
 draw(){bg('#ffd9a8');const cx=W/2+s.x,hot=s.p=='hot',hop=hot?Math.abs(Math.sin(s.t*9))*32:0,k=.9;
  el(cx,G+4,95-hop*.4,13,'#0002');s.focus=[cx,G-hop-120,155];X.save();X.translate(cx,G-hop);X.scale(k,k);
  const mood=hot?'pain':s.p=='bite'?(s.t<.35?'happy':'shock'):s.p=='cool'?(s.puff>0?'blow':'shock'):s.p=='eat'?(s.chew>0?'chew':'happy'):s.p=='done'?'happy':'idle';
	 const ubiSt=s.p=='done'?'cheer':hot?'angry':s.p=='cool'?'blow':s.p=='eat'?'eat':s.p=='bite'?'hold':'idle';
  if(!catAct(ubiSt,0,hot?-hop:0,{h:210,hz:hot?12:6}))cat(0,0,{key:'h',mood,red:hot?1:s.p=='cool'?s.heat:0,rot:hot?Math.sin(s.t*18)*.09:0,head:s.p=='bite'?Math.sin(Math.min(1,s.t/.6)*3.14)*.16:s.puff>0?.07:hot?Math.sin(s.t*31)*.08:0,sy:hot&&hop<9?.93:1});
  const ubiIm=s.imU&&(s.p=='eat'||s.p=='done'?s.imU.digigit:s.p=='cool'?s.imU.dingin:s.imU.panas);
  if(ubiIm&&ubiIm.complete&&ubiIm.naturalWidth){X.drawImage(ubiIm,-8,-168,92,92);if(s.p=='cool'&&s.puff>0&&s.imU.tiup&&s.imU.tiup.complete&&s.imU.tiup.naturalWidth)X.drawImage(s.imU.tiup,-8,-168,92,92)}
  if(s.heat>.05)steam(0,-118,3);
  if(hot){steam(-78,-190,2);steam(78,-190,2)}
  if(s.puff>0)for(let i=0;i<3;i++)line([[-8+i*8,-160+i*5],[-20+i*20,-130+(.3-s.puff)*90]],'#fff',4);
  X.restore();s.at=[cx,G-hop-105,80,s.p=='cool'?'TIUP!':s.p=='ready'?'GIGIT!':''];if(s.p=='cool')bar(s.heat,'Panas ubi','#ff5a36',cx,G-hop-292);if(s.p=='eat')bar(s.bites/3,'Makan','#111111',cx,G-hop-292)}};

/* ---------- 2. pakai helm → kayuh sepeda → lompati batu ---------- */
const BIKE={help:{helm:'Tap untuk pasang HELM',wear:'Pasang helm…',ride:'Tahan = kayuh cepat · Tap / geser ke atas / ↑ = lompat'},
 init(){Object.assign(s,{p:'helm',hy:-260,d:0,v:0,y:0,vy:0,a:0,rocks:[2350,2500,2620],crash:0,len:2700})},
 tap(){if(s.p=='helm'){go('wear');play('whoosh')}},
 press(){if(s.p=='ride')this.jump()},
 jump(){if(s.p=='ride'&&s.y<10&&s.crash<=0){s.vy=640;play('boing')}},
 up(dt){if(s.p=='wear'){s.hy=Math.min(0,-260+s.t*520);if(s.t>.5&&s.hy==0&&!s.clip){s.clip=1;play('tap');say('KLIK! Helm pas')}if(s.t>.8){go('ride');play('bell')}}
  if(s.p!='ride')return;s.crash-=dt;s.v+=((down&&s.crash<=0?330:0)-s.v)*Math.min(1,dt*(down?1.6:1));s.d+=s.v*dt;s.a+=s.v*dt/34;
  if(down&&s.a%3.14<s.v*dt/34)play('tap');
  s.vy-=1500*dt;s.y=Math.max(0,s.y+s.vy*dt);if(s.y==0&&s.vy<0){if(s.vy<-300){play('bonk');s.shake=5}s.vy=0}
  for(let i=0;i<s.rocks.length;i++){const dx=s.rocks[i]-s.d;if(Math.abs(dx)<30&&s.y<20&&s.crash<=0){s.crash=.8;s.rocks.splice(i,1);play('yow');play('bonk');say('GUBRAK! Untung pakai helm',16);burst(W*.35,G-150);shards(W*.35,G-24,9,['#8d8a96','#6d6a76','#b1aeb9'])}}
  if(s.d>=s.len)win('Finish! Helm menjaga kepala.')},
 draw(){bg('#bfe8ff');const bx=Math.max(150,W*.33),ride=s.p=='ride'||s.p=='done';s.focus=ride?null:[bx-14,G-130,185];
  for(let i=0;i<9;i++){const x=((i*190-s.d*.45)%(W+300)+W+300)%(W+300)-100;drawTree(TREES[(i+1)%TREES.length],x,G+8,190)}
  for(let i=0;i<14;i++){const x=((i*90-s.d)%1260+1260)%1260-60;line([[x,G+40],[x+40,G+40]],'#fff',7)}
  for(const r of s.rocks){const x=bx+r-s.d;if(x<W+40)el(x,G-10,24,17,'#8d8a96',INK,4)}
  const fx=bx+(s.len-s.d);if(fx<W+40){line([[fx,G],[fx,G-190]],INK,8);X.fillStyle='#ef476f';X.fillRect(fx,G-190,70,42);txt('FINISH',fx+35,G-198,20)}
  el(bx,G+5,100,11,'#0002');X.save();X.translate(bx,G-s.y);X.rotate(s.crash>0?Math.sin(s.crash*14)*.3:-s.vy/3200);
  const wheel=x=>{el(x,-38,38,38,null,INK,8);for(let i=0;i<5;i++){const a=s.a+i*1.256;line([[x,-38],[x+Math.cos(a)*34,-38+Math.sin(a)*34]],'#777',2)}el(x,-38,6,6,INK)};
  const ped=a=>[2+Math.cos(a)*24,-40+Math.sin(a)*22];
  line([[2,-40],ped(s.a+3.14)],INK,6);if(ride){const[px,py]=ped(s.a+3.14);paw(px,py-4)}
  wheel(-70);wheel(72);line([[-70,-38],[2,-40],[-22,-92],[-70,-38]],'#ef476f',9);line([[2,-40],[52,-96],[-22,-92]],'#ef476f',9);line([[72,-38],[50,-108],[68,-116]],'#ef476f',9);line([[-38,-95],[-8,-95]],INK,10);
  const mood=s.crash>0?'dizzy':s.y>0?'shock':ride?(down?'focus':'happy'):s.clip?'happy':'idle';
  let drewBike=false;
   if(ride&&s.crash<=0)drewBike=catAct('bike',-14,-34,{h:205,hz:11,frame:Math.floor(s.a*1.6)%4,rot:-s.vy/4200});
   else if(ride)drewBike=catAct('dizzy',-14,-40,{h:205,frame:Math.floor(T*8)%4,rot:Math.sin(s.crash*14)*.18});
   if(!drewBike)cat(-14,ride?-44:-2,{key:'t',arm:ride?.45:(s.clip?-.9:.2),mood,cut:ride?440:520,rot:ride?.1:0,helm:!!s.clip});
   if(ride){const[px,py]=ped(s.a);if(!drewBike||s.crash>0){line([[-4,-92],[px-6,(py-92)/2-10],[px,py-6]],'#fff7f0',17);paw(px,py-3,14)}line([[2,-40],[px,py]],INK,6)}
  if(!s.clip){X.save();X.translate(-14,-242+s.hy);X.scale(.46,.46);X.translate(-154,0);helmet();X.restore()}
  if(s.crash>0)for(let i=0;i<3;i++)txt('★',-14+Math.cos(T*7+i*2.1)*55,-270+Math.sin(T*7+i*2.1)*14,26,'#ffb703');
  X.restore();if(s.p=='ride')bar(s.d/s.len,'Finish','#111111',bx-14,G-s.y-318)}};

/* ---------- 3. panjat tangga: kiri-kanan, miring, jatuh, ketimpa ---------- */
const LAD={help:{climb:'Tap KIRI lalu KANAN bergantian untuk memanjat'},
 init(){Object.assign(s,{p:'climb',n:0,side:0,tilt:0,tv:0,ry:0,y:0,vy:0,rot:0,lr:0,lv:0})},
 tap(x,side){if(s.p!='climb')return;if(side===s.side){s.n++;s.side=1-side;s.tv+=(side?.1:-.1);play('creak');play('tap')}else{s.tv+=(side?.12:-.12);play('creak');say('Awas goyang!',6)}
  if(s.n>=8){win('Sampai atas dengan seimbang!')}},
 up(dt){if(s.p=='climb'){s.tilt=Math.max(-.12,Math.min(.12,s.tilt));s.tv+=(-s.tilt*18-s.tv*3)*dt;s.tilt+=s.tv*dt;s.slip=Math.abs(s.tilt)>.105?(s.slip||0)+dt:0;if(s.slip>.55){s.slip=0;s.n=Math.max(0,s.n-1);s.ry=Math.max(0,s.ry-19);s.tilt*=.3;s.tv=0;play('creak');say('Hampir jatuh! Turun satu tangga',6)}}s.ry+=(s.n*19-s.ry)*Math.min(1,dt*10);
  if(s.p=='tip'){s.tilt=Math.sin(s.t*9)*s.t*.13+s.t*s.t*.12;if(s.t>1.5){go('fall');s.y=s.ry;s.vy=120;s.lr=s.tilt;play('yow');play('whoosh')}}
  if(s.p=='fall'){s.vy-=750*dt;s.y+=s.vy*dt;s.rot+=dt*7.5;s.lv+=dt*1.5;s.lr=Math.min(1.35,s.lr+s.lv*dt);if(s.y<=0){s.y=0;go('flat');play('bonk');say('BRUK!',20);burst(W/2-90,G-20);shards(W/2-90,G-30,12,['#a9825c','#8a6a4a','#c79a6b'])}}
  if(s.p=='flat'){const was=s.lr;s.lr=Math.min(1.55,s.lr+dt*2);if(was<1.55&&s.lr>=1.55){play('bonk');say('GEDEBUK! ketimpa tangga',14)}if(s.t>2.6)win('Tangga harus ditahan teman!')}},
 draw(){bg('#c8e6ff');const bx=W/2,flat=s.p=='flat',out=s.p=='done';
  X.fillStyle='#e8b07a';X.fillRect(bx+75,G-250,110,250);el(bx+130,G-262,70,26,'#ffd23f',INK,4);(el(bx+130,G-264,16,10,'#ff9838',INK,3),line([[bx+130-15,G-264],[bx+130-26,G-264-9],[bx+130-26,G-264+9],[bx+130-15,G-264]],INK,3));
  const lad=()=>{X.save();X.translate(bx+20,G);X.rotate(s.p=='climb'||s.p=='tip'?s.tilt:s.lr);line([[-45,0],[-28,-300]],'#8a6a4a',11);line([[45,0],[28,-300]],'#8a6a4a',11);for(let i=1;i<11;i++)line([[-44+i*1.6,-i*28],[44-i*1.6,-i*28]],'#a9825c',9);X.restore()};
  if(s.p=='climb'||s.p=='tip'){lad();X.save();X.translate(bx+20,G);X.rotate(s.tilt);const step=s.n%2;X.scale(.85,.85);
     if(!catAct(s.p=='tip'?'shock':'climb',0,-s.ry/.85,{h:235,dir:step?-1:1,frame:s.n%4,rot:step?.07:-.07}))cat(0,-s.ry/.85,{key:'t',flip:!!step,arm:step?-2.25:-1.85,mood:s.p=='tip'?'shock':Math.abs(s.tilt)>.05?'shock':'focus',rot:step?.07:-.07});X.restore()}
  else if(s.p=='fall'){lad();if(!catAct('shock',bx-30-s.t*55,G-s.y-90+90*Math.min(1,s.t),{h:205,frame:Math.floor(T*10)%4,rot:-Math.sin(Math.min(1,s.t)*3.14)*.5}))cat(bx-30-s.t*55,G-s.y-90+90*Math.min(1,s.t),{mood:'shock',rot:-Math.sin(Math.min(1,s.t)*3.14)*1.2})}
  else{el(bx-90,G+4,110,12,'#0002');cat(bx-90,G,{mood:out?'happy':'dizzy',sx:out?1:1.35-Math.min(.25,s.t*.1),sy:out?1:.45+Math.min(.35,s.t*.13)});lad();
    if(!out)for(let i=0;i<3;i++)txt('★',bx-90+Math.cos(T*7+i*2.1)*70,G-165+Math.sin(T*7+i*2.1)*16,30,'#ffb703')}
  if(s.p=='climb')bar(s.n/8,(s.side?'Sekarang: KANAN ▶':'Sekarang: ◀ KIRI'),'#111111',bx+20,G-s.ry-238,s.tilt);
  if(s.p=='climb'||s.p=='done'){const by=G-48;[[64,0,'◀'],[W-64,1,'▶']].forEach(([bx2,sd,t])=>{const on=s.side===sd,pu=on?1+Math.sin(T*6)*.07:1;X.save();X.globalAlpha=on?1:.5;tapIcon(bx2,by,sd?1:-1,pu);X.restore()})}}};

/* ---------- 4. props lain: 3 mekanik × 3 reaksi fisik ---------- */
const PROP={help:{walk:'',play:['Tap cepat berkali-kali!','Tahan… lepas saat tenaganya penuh!','Tap saat jarum di zona hijau!']},
 init(){const i=Object.keys(P).indexOf(s.key);Object.assign(s,{p:'walk',mech:i%3,kind:(i+(i/3|0))%3,v:0,held:false,cx:-90,cv:0,o:{x:0,y:0,vx:0,vy:0,r:0,vr:0},hit:0});
  s.im=img('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -290 400 400" width="400" height="400">${P[s.key].replace(/class="paper"/g,'stroke="#fff" stroke-width="3"')}</svg>`))},
 tap(){if(s.p!='play')return;if(s.mech==0){s.v+=.11;s.o.r=(s.v*10%2<1?-1:1)*.12;play('tap')}else if(s.mech==2){if(Math.abs(Math.sin(s.t*2.1))<.45){s.v+=.25;play('boing')}else{play('creak');say('Meleset! Tap pas jarum di zona hijau')}}},
 release(){if(s.p=='play'&&s.mech==1&&s.held){s.held=false;if(s.v>.65)s.v=1;else{s.v=0;play('creak');say('Kurang lama!')}}},
 press(){if(s.p=='play'&&s.mech==1)s.held=true},
 up(dt){const px=W*.66,o=s.o;
  if(s.p=='walk'){s.cx=Math.min(px-105,s.cx+230*dt);if(s.t%.3<dt)play('tap');if(s.cx>=px-105){go('play');play('meow')}}
  if(s.p=='play'){if(s.held)s.v=Math.min(1,s.v+dt*.8);if(s.mech==0)s.v=Math.max(0,s.v-dt*.07);o.r*=1-dt*8;
   if(s.v>=1){go('go');play('whoosh');say(ACT_WORD[PROP_ACT[s.key]]||'WUSSS!',7);const k=s.kind;o.vx=k==0?-150:k==1?-420:0;o.vy=k==0?-640:k==1?-160:0;o.vr=k==2?-.4:-9}}
  if(s.p=='go'){if(s.kind==2){o.vr-=dt*5;o.r+=o.vr*dt}else{o.vy+=1100*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.vr*dt;if(o.y>0){o.y=0;o.vy*=-.55;if(Math.abs(o.vy)>60)play('boing')}}
   const reach=s.kind==2?o.r<-1.15:(px+o.x-s.cx<55&&o.y>-210&&s.t>.25);
   if(reach){go('ouch');s.cv=-260;play('bonk');play('yow');say('ADUH!',18);shards(s.cx,G-190,10,['#ffd23f','#ff8fa8','#fff']);burst(s.cx,G-190,8,['#ffd23f','#fff'],150);o.vx=190;o.vy=-330;o.vr=6}
   else if(s.t>3.2){go('ouch');play('meow')}}
  if(s.p=='ouch'){s.cx=Math.max(100,s.cx+s.cv*dt);s.cv*=1-dt*2.5;if(s.kind!=2){o.vy+=1100*dt;o.x+=o.vx*dt;o.y=Math.min(0,o.y+o.vy*dt);if(o.y<0)o.r+=o.vr*dt;else o.vx*=.9}
   if(s.t>2.2)win((S[cur].ls||{}).h||'Hati-hati, ya!')}},
 draw(){bg(S[cur].bg);const px=W*.66,o=s.o;el(px,G+4,80,11,'#0002');s.focus=[px,G-120,175];
  X.save();if(s.kind==2){X.translate(px-60+o.x,G);X.rotate(o.r);X.translate(60,0)}else{X.translate(px+o.x,G+o.y-90);X.rotate(o.r);X.translate(0,90)}
  if(s.im.complete&&s.im.naturalWidth){const q=s.held?1-s.v*.18:1;X.scale(1/q,q);X.drawImage(s.im,-200,-290,400,400)}X.restore();
  const ou=s.p=='ouch',walking=s.p=='walk',hop=walking?Math.abs(Math.sin(s.t*11))*16:ou?Math.max(0,Math.sin(Math.min(1,s.t/.6)*3.14))*90:0;
  el(s.cx,G+4,75,10,'#0002');
  let drewP=false;
  if(walking)drewP=catAct('walk',s.cx,G-hop,{h:205,hz:10,rot:Math.sin(s.t*11)*.05,dir:1});
  else if(s.p=='done')drewP=catAct(s.t<1.1?'win':'dance',s.cx,G-Math.abs(Math.sin(T*6))*40,{h:205,hz:6});
  else if(ou&&s.t<.8)drewP=catAct('dizzy',s.cx,G-hop,{h:205,frame:Math.floor(T*9)%4,rot:-.3});
  else if(s.p=='play')drewP=catAct(s.mech==1&&s.held?'push':s.mech==0?'tap':'point',s.cx,G-hop,{h:205,hz:s.mech==0?11:7,rot:s.held?-.12:0});
  if(!drewP){if(walking)pose(s.cx,G-hop,'run',{sc:1,rot:Math.sin(s.t*11)*.08});else if(s.p=='done')pose(s.cx,G-Math.abs(Math.sin(T*6))*55,'jump',{sc:1});else cat(s.cx,G-hop,{key:'t',len:1.3,arm:s.p=='play'?(s.held?-.6:-.15+Math.sin(s.v*30)*.25):.9,mood:ou?(s.t<.6?'pain':'dizzy'):s.p=='go'?'shock':s.p=='done'?'happy':walking?'happy':'focus',rot:walking?Math.sin(s.t*11)*.08:ou?-Math.min(.5,s.t)*Math.max(0,1.6-s.t):s.p=='play'&&s.mech==0?s.v*.16:s.held?-.14:0,sy:s.held?1-s.v*.12:1})}
  if(s.p=='play'){if(s.mech==2){const v=Math.sin(s.t*2.1),w=130,y=H*.27;line([[W/2-w,y],[W/2+w,y]],'#fff4d6',18);line([[W/2-w*.35,y],[W/2+w*.35,y]],'#7fd6a5',18);el(W/2+v*w,y,11,15,'#ef476f',INK,3)}
   bar(s.v,s.mech==1?'Tenaga':'Semangat',s.mech==1&&s.v>.65?'#111111':'#ff8fa8',s.cx,G-hop-270,walking?Math.sin(s.t*11)*.05:-.03)}}};

/* ---------- gambar benda bervolume ---------- */
const grad=(x,y,r,a,b)=>{const g=X.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.15);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const shape=(d,f,st=INK,lw=3)=>{const p=new Path2D(d);X.fillStyle=f;X.fill(p);if(st){X.strokeStyle=st;X.lineWidth=lw;X.lineJoin='round';X.stroke(p)}};
const OBJ={
 bola(){el(0,0,24,24,grad(0,0,24,'#ff9a7a','#b92f45'),INK,3);shape('M-23-5Q0 6 23-5M-9-22Q4 0-9 22M11-21Q24 0 11 21','#0000','#fff1dc',2.5)},
 telur(){shape('M0-23C13-23 19-4 18 6C17 18 9 23 0 23S-17 18-18 6C-19-4-13-23 0-23Z',grad(0,0,24,'#fffdf6','#d9bd94'));el(-6,-9,4,7,'#fff9',null,0,.4)},
 esbatu(){shape('M-19-12Q-18-19-10-20L14-18Q21-17 20-9L18 13Q17 20 9 20L-14 18Q-21 17-20 9Z',grad(0,0,26,'#f4fdff','#7fc3e8'),'#4f93bd');shape('M-13-11L11-9L9 12M-12-4L-13 9','#0000','#fffc',3)},
 pesawat(){shape('M34 0L-30-20L-14-2Z','#fff');shape('M34 0L-14-2L-24 14Z','#c5d6e4');shape('M34 0L-30 8L-14-2Z','#e9f1f7')}};
function window_(x,y,broke){shape(`M${x-62} ${y-82}h124v164h-124Z`,'#b9835a',INK,5);const g=X.createLinearGradient(x-50,y-70,x+50,y+70);g.addColorStop(0,'#d8f3ff');g.addColorStop(1,'#78b7dc');shape(`M${x-50} ${y-70}h100v140h-100Z`,g);line([[x-32,y-30],[x-5,y-58]],'#fffb',7);
 if(broke){shape(`M${x-8} ${y-30}L${x+12} ${y-9}L${x+38} ${y-18}L${x+21} ${y+8}L${x+33} ${y+37}L${x+4} ${y+20}L${x-23} ${y+43}L${x-17} ${y+9}L${x-42} ${y-6}L${x-13} ${y-8}Z`,'#2f4252');for(const[a,b]of[[-48,-62],[48,-55],[45,66],[-48,55],[0,-68]])line([[x,y],[x+a*.55,y+b*.45],[x+a,y+b]],'#fff',2)}else{line([[x,y-70],[x,y+70]],'#b9835a',7);line([[x-50,y],[x+50,y]],'#b9835a',7)}}
function wall(x){for(let r=0;r<9;r++)for(let c=0;c<2;c++){const bx=x+c*46-(r%2)*16,by=G-(r+1)*22;shape(`M${bx} ${by}h44v20h-44Z`,grad(bx+22,by+10,30,'#e08a63','#a9503c'),'#f3dcc4',2)}}

/* ---------- lempar: tarik ke belakang, lepas ---------- */
const THROW={help:{aim:'TAP untuk melempar — atau tahan, tarik ke KIRI untuk ancang-ancang, lalu lepas!',swing:'Tahan untuk mengancang, lalu lepas!',fly:'Lewat target!',land:'Kalau belum pas, ulangi dari awal.'},
 init(){Object.assign(s,{p:'aim',pull:0,x0:0,dragging:false,ang:2,o:null,hits:0,tries:0,mark:[]});try{const OF={telur:'state_utuh',pesawat:'state_terbang',bola:'state_diam',esbatu:'state_padat'};s.imO=OF[s.key]?img(`assets/objekt/${s.key}/${OF[s.key]}.png`):null}catch(e){s.imO=null}},
 cat(){return{x:W*.24,y:G,k:1}},
 press(){if(s.p=='aim'){s.dragging=true;s.x0=s.px||0}},
 drag(px){s.px=px;if(s.dragging)s.pull=Math.max(0,Math.min(1,(s.x0-px)/90))},
 release(){if(!s.dragging)return;s.dragging=false;if(s.pull<.12){s.pull=0;s.power=.55;go('swing');play('whoosh');return}s.power=s.pull;go('swing');play('whoosh')},
 up(dt){const o=s.o,tx=W*.8+(s.txJ||0),c=this.cat();
  if(s.p=='aim'){const sw=s.dragging?0:Math.sin(T*1.6)*.16*(1+s.tries*.05);s.ang+=(((s.dragging?2+s.pull*1.7:2)+sw)-s.ang)*Math.min(1,dt*12)}
  if(s.p=='swing'){const a0=2+s.power*1.7,q=Math.min(1,s.t/.16);s.ang=a0+(5.2-a0)*q*q;
   if(q==1){const h=this.hand(),v=560+s.power*260;s.o={x:h[0],y:h[1],vx:v*.83,vy:-v*(s.key=='pesawat'?.25:.42),r:0};go('fly');s.tries++}}
  else if(s.p=='fly'){s.ang+=(7-s.ang)*Math.min(1,dt*7);const pl=s.key=='pesawat';o.vy+=(pl?210:900)*dt;if(pl)o.vx*=1-dt*.25;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r=pl?Math.atan2(o.vy,o.vx):o.r+dt*11;
   const hit=o.x>=tx-55&&o.y>G-230&&o.y<G,floor=o.y>G-14;
   if(hit||floor||o.x>W+60){if(hit){s.hits++;s.shake=10;play('bonk');if(s.key=='bola'){play('bell');s.broke=true;say('PRAANG!')}else if(s.key=='telur'){s.mark.push([tx-22,o.y]);say('CEPLOK!')}else say(pl?'Mendarat!':'TAK!');shards(tx-30,o.y,10,s.key=='bola'?['#cfeeff','#9ed0ea']:['#dff6ff','#fff']);burst(tx-30,o.y,8,['#fff'],150)}
     else{play('tap');say('Kurang pas, ulangi!')}go('land');s.got=hit;s.o=hit&&s.key!='pesawat'&&s.key!='bola'?null:{...o,y:Math.min(o.y,G-14),x:hit?tx-34:o.x}}}
  if(s.p=='land'){if(s.o&&s.o.y<G-22){s.o.y=Math.min(G-22,s.o.y+260*dt)}if(s.t>1.3){if(s.hits>=2)win('Lempar di tempat lapang, jauh dari orang.');else{s.o=null;s.pull=0;s.broke=false;s.ang=.72;s.txJ=(Math.random()-.5)*40;go('aim')}}}},
 lean(){return s.p=='aim'?-s.pull*.22:s.p=='swing'?-.22+Math.min(1,s.t/.16)*.44:s.p=='fly'?.22*Math.max(0,1-s.t*1.6):0},
 hand(){const c=this.cat(),k=240/520,a=s.ang,sx=-(272-207)*k+Math.cos(a)*138*k,sy=(268-520)*k+Math.sin(a)*138*k,r=this.lean();return[c.x+sx*Math.cos(r)-sy*Math.sin(r),c.y+sx*Math.sin(r)+sy*Math.cos(r)]},
 draw(){bg(S[cur].bg);const c=this.cat(),tx=W*.8+(s.txJ||0);s.focus=[c.x+40,c.y-110,165];
  if(s.key=='bola')window_(tx,G-105,s.broke);else wall(tx-20);
  for(const[x,y]of s.mark){shape(`M${x} ${y-18}q18 3 11 14q14 12-3 17q2 24-8 26q-6-4-4-21q-20 3-13-13q-8-20 17-23Z`,'#fffaf0','#e6cfa8',2);el(x,y,9,10,grad(x,y,10,'#ffe27a','#f29b00'))}
  el(c.x,G+4,75,11,'#0002');
  const threw=s.p=='land';let drewThrow=false;
   if(s.p=='aim')drewThrow=catAct('point',c.x,c.y,{h:205,frame:Math.floor(T*5)%4,dir:1});
   else if(threw)drewThrow=catAct(s.got?'win':'hurt',c.x,c.y,{h:205,hz:7});
   if(!drewThrow)cat(c.x,c.y,{key:'t',flip:true,arm:Math.PI-s.ang,rot:this.lean(),sy:1-s.pull*.05,mood:s.p=='aim'?(s.dragging?'focus':'idle'):s.p=='swing'?'shock':s.p=='done'||s.got?'happy':'focus'});
   else if(s.p=='aim'){X.save();X.translate(c.x+88+(s.dragging?0:Math.sin(T*1.6)*5),c.y-122);X.rotate(s.key=='pesawat'?s.ang+.3:0);(s.imO&&s.imO.complete&&s.imO.naturalWidth)?X.drawImage(s.imO,-37,-37,74,74):OBJ[s.key]();X.restore()}
  const held=(s.p=='aim'&&!drewThrow)||s.p=='swing',p=held?this.hand():s.o&&[s.o.x,s.o.y];
  if(p){X.save();X.translate(...p);X.rotate(held?(s.key=='pesawat'?s.ang+.3:0):s.o.r);(s.imO&&s.imO.complete&&s.imO.naturalWidth)?X.drawImage(s.imO,-37,-37,74,74):OBJ[s.key]();X.restore()}}};

/* ---------- #8 balon ditiup: 3 ronde tahan-lepas, overblow = balon baru (bukan kalah) ---------- */
const BAL={help:{blow:'TAHAN untuk tiup — lepas di zona hijau! 3 ronde',pop:'Balon meletus! Ini tetap selesai — lanjut ke eksperimen berikutnya'},
 init(){Object.assign(s,{p:'blow',base:.16,v:.16,r:.16,held:false,heldT:0,round:0,puff:0,warn:0,warnT:0})},
 press(){if(s.p=='blow'){s.held=true;s.heldT=0}},
 release(){if(s.p!='blow'||!s.held)return;s.held=false;const z=[[.52,.82],[.58,.85],[.64,.87]][s.round]||[.64,.87];
  if(s.heldT<.35){const zm=(z[0]+z[1])/2;s.v+=s.v<zm?(zm-s.v):.05;s.puff=.25;play('blow')} /* tap singkat = satu tiupan utuh ke tengah zona (anak-anak mengetuk, bukan menahan) */
  if(s.v>=z[0]&&s.v<=z[1]){s.round++;s.base=Math.min(.72,s.base+.19);s.v=s.base;play('yay');if(s.round>=3){win('Balon pas besar, stop tiup!');return}say('Bagus! Ronde '+(s.round+1)+' dari 3 — tiup lebih besar',5)}
  else{const kurang=s.v<z[0];s.v=Math.max(s.base,s.v-.2);s.hurtT=.4;play('creak');say(kurang?'Kurang besar! Tiup lagi':'Kebesaran! Balon mengempis sedikit',6)}s.puff=.25},
 tap(){},
 up(dt){s.puff-=dt;s.hurtT=Math.max(0,(s.hurtT||0)-dt);
  if(s.p=='pop'){if(s.t>1.1)win('Balon meletus! Lain kali tiup pelan-pelan dan lepas sebelum terlalu besar.');return}
  if(s.p!='blow')return;
  if(s.held){s.heldT+=dt;s.v+=dt*.32;s.puff=.18;
   if(s.v>.93){s.warnT+=dt;if(s.warnT>.3){go('pop');s.held=false;play('bonk');play('yow');say('DOR!!',18);shards(W/2+70,G-170,16,['#ef476f','#ff8fa8','#d9345c','#ffc1d0']);burst(W/2+70,G-170,10,['#fff','#ffd23f'],160);return}}
   else s.warnT=0}
  else s.v=Math.max(s.base,s.v-dt*.05);
  const zNow=[[.52,.82],[.58,.85],[.64,.87]][s.round]||[.64,.87];if(s.v>zNow[1]&&!s.warn){s.warn=1;play('creak');say('Kelewat zona hijau! Lepas lebih cepat',5)}if(s.v<=zNow[1])s.warn=0},
 draw(){bg(S[cur].bg);const x=W/2-40,pop=s.p=='pop',hop=pop?Math.sin(Math.min(1,s.t/.6)*3.14)*70:0;
  s.r+=(s.v-s.r)*.25;const R=14+s.r*88,my=G-154,bx=x+22+R;s.focus=[(x+bx)/2,my,R+120];
  el(x,G+4,80,11,'#0002');
  const balSt=pop?(s.t<.8?'shock':'hurt'):s.hurtT>0?'shock':s.p=='done'?'cheer':s.held?'blow':'hold';
  if(!catAct(balSt,x,G-hop,{h:205,hz:9,rot:pop?-.15:0}))cat(x,G-hop,{key:'t',arm:pop?(s.p=='done'?-.9:-2.2):.05-s.r*.25,mood:s.p=='done'?'happy':pop?(s.t<.8?'shock':'dizzy'):s.puff>0?'blow':s.v>.8?'shock':'focus',rot:pop?-.18*Math.max(0,1-s.t):s.puff>0?.05:-.03});
  if(pop){s.bal40=s.bal40||{};const pim=s.bal40.pecah||(s.bal40.pecah=img('assets/objekt/balon/state_pecah.png'));if(pim.complete&&pim.naturalWidth){X.globalAlpha=Math.max(0,1-s.t/1.4);X.drawImage(pim,bx-95,my-95,190,190);X.globalAlpha=1}}
  if(!pop){const w=Math.sin(T*40)*Math.max(0,s.r-.75)*5;
   s.bal40=s.bal40||{};
   const balSt8=s.r<.38?'kecil':s.r<.62?'sedang':'besar';
   const bim=s.bal40[balSt8]||(s.bal40[balSt8]=img(`assets/objekt/balon/state_${balSt8}.png`));
   line([[x+14,my],[bx-R,my]],'#b92f45',7);
   if(bim.complete&&bim.naturalWidth){
     const fw=balSt8=='kecil'?.238:balSt8=='sedang'?.375:.547,dW=2*R/fw;
     X.drawImage(bim,bx+w-dW/2,my-dW*.526,dW,dW);
   }else{el(bx+w,my,R,R*1.08,grad(bx,my,R,'#ffc1d0','#d9345c'),INK,3);el(bx-R*.4,my-R*.45,R*.14,R*.24,'#fffa',null,0,.6)}
	   const z=[[.52,.82],[.58,.85],[.64,.87]][s.round]||[.64,.87],zw=Math.min(210,W*.38),zx=x+16,zy=Math.max(40,my-R-54);
	   ruler(zx+zw/2,zy,zw,s.v,'#ef476f',z[0],z[1]);
	   txt('Ronde '+(s.round+1)+'/3 — lepas di hijau!',x+60,zy-22,18);s.at=[bx+w,my,R*1.7,s.p=='blow'&&s.held?'TIUP…':''];
   }}};

/* ---------- #12 soda dikocok lalu dibuka ---------- */
const SODA={help:{shake:'Geser naik-turun (atau tap) untuk mengocok',open:'Tap untuk buka kalengnya…',spray:'Air keluar! Jauhkan wajah, tunggu sampai habis'},init(){Object.assign(s,{p:'shake',v:0,a:.2,ly:0,kick:0});try{s.imS={diam:img('assets/objekt/soda/state_diam.png'),kocok:img('assets/objekt/soda/state_kocok.png'),buka:img('assets/objekt/soda/state_buka.png')}}catch(e){s.imS=null}},
 kickIt(n){s.v+=n;s.kick=.22;if(s.v%.12<n)play('tap')},
 tap(){if(s.p=='shake')this.kickIt(.17);else if(s.p=='open'){go('spray');play('hiss');play('whoosh');say('PSSSHH!!',12)}},
 up(dt){s.kick-=dt;if(s.p=='shake'&&s.kick<=0)s.v=Math.max(0,s.v-dt*.1);if(s.p=='shake'&&s.v>=1){go('open');play('creak')}s.a=s.kick>0?Math.sin(T*34)*.65:s.p=='open'?-.1:s.p=='spray'?-.45:s.a*.85+.03;if(s.p=='spray'){if(s.t%.5<dt)play('hiss');if(s.t>2.4){play('meow');win('Soda diguncang: tunggu dulu sebelum dibuka.')}}},
 draw(){bg(S[cur].bg);const x=W/2-40,spray=s.p=='spray',k=240/520;el(x,G+4,80,11,'#0002');
  const lean=spray?-.2:0;const sodSt=spray?(s.t<.7?'shock':'blow'):s.p=='done'?'win':s.p=='open'?'hold':s.kick>0?'tap':'hold';
  if(!catAct(sodSt,x,G,{h:205,hz:10,rot:lean+(s.kick>0?Math.sin(T*34)*.05:0)}))cat(x,G,{key:'t',arm:s.a,rot:lean+(s.kick>0?Math.sin(T*34)*.04:0),mood:spray?'pain':s.p=='done'?'happy':s.p=='open'?'shock':'focus'});
  const hx=x+30+Math.cos(s.a)*64,hy=G-116+Math.sin(s.a)*64;s.focus=[hx,hy,120];X.save();X.translate(hx,hy);X.rotate(spray?-.9:s.kick>0?s.a*.5:0);const g=X.createLinearGradient(-19,0,19,0);g.addColorStop(0,'#1f6f9e');g.addColorStop(.35,'#7fdcf5');g.addColorStop(1,'#1a5c86');
  const sim=s.imS&&(spray||s.p=='open'?s.imS.buka:s.v>.3?s.imS.kocok:s.imS.diam);
   if(sim&&sim.complete&&sim.naturalWidth)X.drawImage(sim,-62,-60,125,125);
   else{shape('M-19-30Q0-37 19-30L19 30Q0 37-19 30Z',g);el(0,-31,18,5,'#d7dee3',INK,2);shape('M-19-8Q0 2 19-8L19 12Q0 22-19 12Z','#ffd23f',null);txt('SODA',0,12,11)}
   X.restore();s.at=[hx,hy,70,s.p=='shake'?'KOCOK!':s.p=='open'?'BUKA!':''];
  if(s.p=='shake')for(let i=0;i<10;i++){const q=(T*1.3+i/10)%1;el(hx-16+(i%5)*8,hy-30-q*46,2.5+q*2,3+q*2,'#e9fbffcc','#7cc4e0',1)}if(spray)for(let i=0;i<46;i++){const q=(s.t*2.2+i/46)%1,tx=x-6+(i%7)*5,px=hx+(tx-hx)*q,py=hy-32+(G-170-hy+32)*q-Math.sin(q*3.14)*(70+i%5*9);el(px,py,3+i%4,4+i%5,'#e9fbffdd','#7cc4e0',1)}
  if(s.p=='shake')bar(s.v,'Gelembung kecil','#e5484d',x,G-270)}};

/* ---------- mekanik sesuai materi: es, lilin, payung, buku ---------- */
const orang=(x,mood,o={})=>cat(x,G,Object.assign({key:'t',len:1.3,arm:.2,mood},o));
/* Telepon kaleng: kaleng merah ditarik dari titik awal menuju telinga kucing. */
const teleA=()=>[W*.44,G-140],teleB=()=>[W*.2+42,G-192];
const teleCup=v=>{const e=v*v*(3-2*v),a=teleA(),b=teleB();return[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e]};
const MATERI={
esbatu:{help:{play:'Tahan layar: hangatkan es dengan tangan'},init(){Object.assign(s,{p:'play',v:0,h:false});try{s.imE={padat:img('assets/objekt/esbatu/state_padat.png'),leleh1:img('assets/objekt/esbatu/state_leleh1.png'),leleh2:img('assets/objekt/esbatu/state_leleh2.png'),sisa:img('assets/objekt/esbatu/state_sisa.png'),air:img('assets/objekt/esbatu/state_air.png')}}catch(e){s.imE=null}},
 press(){s.h=true},release(){s.h=false},tap(){s.v+=.04},
 up(dt){if(s.p=='play'){if(s.h)s.v+=dt*.22;if(s.v>=1){s.v=1;win('Es sudah jadi air!')}}},
 draw(){bg(S[cur].bg);const x=W*.6,k=1-s.v*.85,a=100*k;s.focus=[W*.54,G-90,185];el(x,G,40+s.v*90,8+s.v*8,'#8fd3f4',INK,3);const eSt=s.v<.25?'padat':s.v<.5?'leleh1':s.v<.75?'leleh2':s.v<.95?'sisa':'air',eIm=s.imE&&s.imE[eSt];
  if(eIm&&eIm.complete&&eIm.naturalWidth)X.drawImage(eIm,x-75,G-126,150,150);
  else benda(x,G,k,()=>{shape('M-50-72Q-50-82-40-82H30Q40-82 40-72V-6Q40 2 30 2H-40Q-50 2-50-6Z','#bfe9ff','#3d84ad',4);shape('M-48-80L-24-102H52Q62-102 56-94L36-80Z','#eafaff','#3d84ad',4);shape('M40-74L60-97Q66-100 66-90V-24L40-2Z','#8fd0ef','#3d84ad',4);shape('M-36-68Q-42-44-36-24M-24-70L-22-60M6-22q14-4 18-20','#0000','#fff',6)});
  if(!catAct(s.h?'lick':'hold',W*.6-108,G,{h:205,hz:8,frame:s.h?[0,1,2,3,4,5,4,3,2,1][Math.floor(T*8)%10]:0}))orang(W*.6-108,s.h?'focus':'happy',{arm:s.h?-.4:.2});txt('Suhu es: 0 °C',x,G-150,27,'#111');bar(s.v,'Mencair','#4db8e8',x,G-128);}},
lilin:{help:{play:'Tahan layar: turunkan gelas menutup lilin'},init(){Object.assign(s,{p:'play',v:0,o2:1,h:false});try{s.imL={menyala:img('assets/objekt/lilin/state_menyala.png'),padam:img('assets/objekt/lilin/state_padam.png'),gelas:img('assets/objekt/lilin/gelas.png')}}catch(e){s.imL=null}},
 press(){s.h=true},release(){s.h=false},tap(){},
 up(dt){if(s.p!='play')return;s.v=Math.max(0,Math.min(1,s.v+(s.h?1.4:-1.4)*dt));s.o2=s.v>=1?s.o2-dt*.4:Math.min(1,s.o2+dt*.5);if(s.o2<=0){s.o2=0;win('Udara habis, api padam!')}},
 draw(){bg(S[cur].bg);const x=W*.62,f=s.o2,y=G-200+s.v*90;s.focus=[x,G-110,165];const lIm=s.imL&&(f<=.02?s.imL.padam:s.imL.menyala);
  if(lIm&&lIm.complete&&lIm.naturalWidth)X.drawImage(lIm,x-55,G-105,110,110);
  else benda(x,G,1,()=>{shape('M-34-6Q0 8 34-6L28 4Q0 14-28 4Z','#e8a13a',INK,3);shape('M-15-70Q0-76 15-70V-6Q0 2-15-6Z','#fff1cf',INK,3);shape('M-15-68Q-8-62-8-50Q-4-42-1-52V-66Q6-60 9-58Q14-40 15-62V-70Q0-78-15-70Z','#fffaf0','#d9b98a',2);shape('M0-72q-3-6 1-12','#0000',INK,3)});
  if(f>.02&&!(lIm&&lIm.complete&&lIm.naturalWidth)){const g=Math.sin(T*11)*5;benda(x,G-80,f,()=>{shape(`M0 4C-22 2-22-22-10-34Q-8-24-4-24C-10-44 ${g} -52 ${g+2}-66C${g+6}-46 26-34 20-14Q16 4 0 4Z`,'#ff7a1a','#c2410c',3);shape(`M0 2C-12 0-12-14-2-22Q0-30 ${g*.5}-38C4-26 16-18 11-7Q8 2 0 2Z`,'#ffd23f',null);shape('M0 0C-6-2-5-10 0-16C6-9 6-2 0 0Z','#fff6c8',null)})}else if(!(lIm&&lIm.complete&&lIm.naturalWidth))el(x+Math.sin(T*3)*5,G-95,6,14,'#9996');
  {const gIm=s.imL&&s.imL.gelas;if(gIm&&gIm.complete&&gIm.naturalWidth)X.drawImage(gIm,x-50,y+44,100,100);else benda(x,y+110,1,()=>{shape('M-46 0V-92Q-46-132 0-132T46-92V0','#cdeeff3d','#3d84ad',4);shape('M-52 0H52V8H-52Z','#cdeeff','#3d84ad',3);el(0,-138,11,9,'#cdeeff','#3d84ad',3);shape('M-34-14V-88Q-32-112-12-118','#0000','#fffc',6)})}if(!catAct(s.h?'hold':'observe',W*.44,G,{h:205,hz:6}))orang(W*.44,s.h?'focus':'happy');bar(f,'Udara di gelas','#ffb703',x,G-242);}},
payung:{help:{play:'Tap layar 3×: makin sering tap, angin makin kencang'},init(){Object.assign(s,{p:'play',n:0,v:0,w:0})},
 tap(){if(s.p!='play'||s.w>0||s.n>=3)return;s.n++;s.w=1.6;play('whoosh');say('Angin '+s.n+'× — tap '+(3-s.n)+'× lagi!',3)},
 up(dt){if(s.p!='play')return;const t=s.w>0?(s.n>1?1:.25):0;s.v+=(t-s.v)*Math.min(1,dt*7);if(s.w>0){s.w-=dt;if(s.w<=0&&s.n>=3)win('Angin 3×, dorongannya 9×!')}},
 draw(){bg(S[cur].bg);const x=W*.55-s.v*110;for(let i=0;i<(s.w>0?s.n*4:0);i++){const q=(T*s.n*.8+i*.13)%1,px=W-q*W*.5,py=G-170+(i%4)*34;line([[px,py],[px+40,py]],'#fff',5)}
  if(!catAct(s.v>.6?'dizzy':s.w>0?'push':'hold',x,G,{h:205,hz:9,rot:-s.v*.2}))orang(x,s.v>.6?'shock':'focus',{rot:-s.v*.25});const ux=x+70,uy=G-120;s.focus=[ux,uy,165];benda(ux,uy,1,()=>{shape('M-44 0H22q10 0 10 10t-10 8','#0000','#7a4a2b',7);shape('M-6-76C44-66 58-20 56 0S44 66-6 76Q10 57-2 38Q14 19-2 0Q14-19-2-38Q10-57-6-76Z','#ff5d6c',INK,4);shape('M-6-76Q40-44-2-38M56 0H-2M-6 76Q40 44-2 38','#0000','#ffd1d6',3);el(60,0,5,5,'#ffd23f',INK,3)});
  txt(s.n?`Angin ${Math.min(s.n,3)}×  Dorongan ${Math.min(s.n,3)*Math.min(s.n,3)}×`:'Tap layar untuk beri angin',W/2,G-250,23,'#111')}},
buku:{help:{play:'Tap: geser buku atas sedikit demi sedikit'},init(){Object.assign(s,{p:'play',n:0,v:0,a:0,cd:0})},
 tap(){if(s.p!='play'||s.n>=4||s.cd>0)return;s.n++;s.cd=.45;play('tap')},
 up(dt){s.cd=Math.max(0,(s.cd||0)-dt);s.v+=(s.n*16-s.v)*Math.min(1,dt*12);if(s.n>=4){s.a=Math.min(1.5,s.a+dt*(.4+s.a*5));if(s.p=='play'&&s.a>=1.5){play('bonk');win('Titik berat lewat tepi, jatuh!')}}},
 draw(){bg(S[cur].bg);const x=W*.52,y=G-60;s.focus=[x+40,y-40,190];shape(`M${x-100} ${y}h166v14h-166ZM${x-86} ${y+14}h14v46h-14ZM${x+40} ${y+14}h14v46h-14Z`,'#c98a55',INK,4);X.save();X.translate(x+60,y);X.rotate(s.a);X.translate(-x-60,-y);const bx=x-70+s.v;
  benda(bx,y,1,()=>{shape('M8-32H150V0H8Q-4-2-4-16T8-32Z','#2f86d6',INK,4);shape('M12-26H150V-6H12Q6-16 12-26Z','#fff6dc',INK,2);shape('M22-20H146M26-12H146','#0000','#d8c39a',2);shape('M20-32h10v32h-10Z','#ffd23f',null)});el(bx+75,y-15,9,9,'#ffd23f',INK,3);X.restore();line([[x+60,y-70],[x+60,y+4]],'#e03131',4);if(!catAct(s.n>=4?'shock':'push',W*.34,G,{h:205,hz:7}))orang(W*.34,s.n>=4?'shock':'focus');txt('Titik kuning = titik berat',x,y-90,20,'#111')}},
	telepon:{help:{play:'Tarik kaleng merah ke telinga kucing — kabel harus menegang'},
	 init(){Object.assign(s,{p:'play',v:0,grab:false,jerk:0,dragX:0});try{s.imR=img('assets/obj_can_red.png');s.imB=img('assets/obj_can_blue.png')}catch(e){s.imR=s.imB=null}},
	 press(){s.grab=false},release(){s.grab=false},
 drag(px,py){if(s.p!='play')return;const[a1,a2]=teleA(),[b1,b2]=teleB(),ux=b1-a1,uy=b2-a2,L2=ux*ux+uy*uy,
  [cx,cy]=teleCup(s.v),fx=px*W,fy=py*H;
  if(!s.grab){if(Math.hypot(fx-cx,fy-cy)>66)return;s.grab=true;play('tap')}
	 const next=Math.max(0,Math.min(1,((fx-a1)*ux+(fy-a2)*uy)/L2));
	 s.jerk=Math.min(1,Math.abs(next-s.v)*8);s.v=next;s.dragX=fx;
	 if(s.v>=1){s.v=1;win('Kaleng nempel di telinga: suara merambat!')}},
	 up(dt){if(s.p=='play'&&!s.grab&&s.v>0)s.v=Math.max(0,s.v-dt*1.5);s.jerk=Math.max(0,(s.jerk||0)-dt*3)},
	 draw(){bg(S[cur].bg);const x2=W*.74,y2=G-145,[x1,y1]=teleCup(s.v),sag=(1-s.v)*70+s.jerk*18,catX=W*.2-s.jerk*10;s.focus=[x1,y1,100];
   /* Kamera auto-zoom ke kaleng + kucing selama ditarik (smooth) */
   s.camZ=(s.camZ||1)+(((s.grab)?1.35:1)-(s.camZ||1))*.14;
   {const mx=((x1)+(catX+30))/2,my=((y1)+(G-190))/2;X.save();X.translate(W/2,H/2);X.scale(s.camZ,s.camZ);X.translate(-mx,-my)}
  el(x2,G+2,46,9,'#0002');line([[x2,G],[x2,y2+34]],'#8a6a4a',7);
	 X.beginPath();X.moveTo(x1+26,y1+6);X.quadraticCurveTo((x1+x2)/2,Math.max(y1,y2)+sag,x2-26,y2+4);X.strokeStyle=s.grab?'#33272f':'#4a3b36';X.lineWidth=s.grab?5:4;X.stroke();
  if(s.v>.55){X.beginPath();for(let i=0;i<=20;i++){const q=i/20,px=x1+26+(x2-x1-52)*q,py=y1+6+(y2-y1-2)*q+Math.sin(q*Math.PI)*sag+Math.sin(T*22+q*9)*3*s.v;i?X.lineTo(px,py):X.moveTo(px,py)}X.strokeStyle='#ff8fa8';X.lineWidth=2.5;X.stroke()}
  benda(x2,y2,1,()=>{if(s.imB&&s.imB.complete&&s.imB.naturalWidth)X.drawImage(s.imB,-26,-30,52,61);else{shape('M-26-30Q0-38 26-30L23 28Q0 36-23 28Z','#4dd0e1',INK,3);el(0,-30,23,6,'#d7dee3',INK,2);shape('M-24-14Q0-8 24-14','#ffd23f',null)}});
	 const telSt=s.p=='done'?'happy':s.jerk>.35?'stumble':s.grab?(s.v>.72?'pullHard':'pull'):'observe';
	 if(!catAct(telSt,catX,G,{h:205,hz:8,dir:-1,frame:s.grab?Math.floor(T*10)%4:0,rot:s.grab?-.04:0}))orang(catX,s.p=='done'?'happy':(s.grab?'focus':'idle'),{arm:s.p=='done'?1.5:s.grab?1.15:.45,head:s.p=='done'?-.25:0});
  benda(x1,y1,1,()=>{if(s.imR&&s.imR.complete&&s.imR.naturalWidth)X.drawImage(s.imR,-26,-30,52,61);else{shape('M-26-30Q0-38 26-30L23 28Q0 36-23 28Z','#ef476f',INK,3);el(0,-30,23,6,'#d7dee3',INK,2);shape('M-24-14Q0-8 24-14','#ffd23f',null)}});
  if(s.p=='play')el(x1,y1,40+Math.sin(T*5)*4,40+Math.sin(T*5)*4,null,'#ff8fa8',3); /* sorotan kaleng tetap menyala saat ditarik */
	 if(s.grab&&s.v<.8)txt('Tarik terus — kabel mulai tegang',W/2,G-190,19,'#111');
	 if(s.v>.8)txt('Suara jalan!',x2,y2-74,21,'#111');
  X.restore();bar(s.v,'Ketegangan tali','#ef476f',W/2,G-222);}},
jungkat:{help:{play:'Tap bergantian KIRI lalu KANAN di kedua ujung!'},init(){Object.assign(s,{p:'play',v:0,n:0,side:0,a:0,ta:0,bounce:0});
  try{s.im=img('assets/obj_jungkat.png')}catch(e){s.im=null}}, /* PNG dari make_objects_png.py: pivot di (450,430), dudukan di (150,58)/(750,58) */
 tap(x,side){if(s.p!='play')return;if(side==s.side){s.n++;s.v=Math.min(1,s.n/8);s.ta=side?.16:-.16;s.bounce=1;play('tap');s.side=1-s.side}else{play('creak');say('Ganti sisi! Tap '+(s.side?'KANAN':'KIRI'))}},
 up(dt){if(s.p!='play')return;s.a+=(s.ta-s.a)*Math.min(1,dt*9);if(s.bounce>0)s.bounce=Math.max(0,s.bounce-dt*2.2);if(s.n>=8)win('Naik turun terus! Kucing senang di jungkat-jungkit!')},
 draw(){bg(S[cur].bg);const cx=W*.55,a=s.a+Math.sin(s.bounce*9)*s.bounce*.05;s.focus=[cx,G-110,270];
  /* ujung papan PERSIS dari path SVG P.jungkat (digambar scale 1.4, offset -280,-406): kiri (-133,-126), kanan (133,-87) */
   const seat=(sx,sy)=>[cx+sx*Math.cos(a)-sy*Math.sin(a),G-4+sx*Math.sin(a)+sy*Math.cos(a)];
  const [lx,ly]=s.im&&s.im.complete&&s.im.naturalWidth?seat(-126,-156):seat(-81,-106);
   const [rx,ry]=s.im&&s.im.complete&&s.im.naturalWidth?seat(126,-156):seat(121,-56);
  el(cx,G+3,120,10,'#0002');
  X.save();X.translate(cx,G-4);X.rotate(a);
  if(s.im&&s.im.complete&&s.im.naturalWidth)X.drawImage(s.im,-189,-181,378,218); /* PNG obj_jungkat scale 0.42, pivot (450,430) — lebih kecil & rendah */
  else{line([[-81,-106],[121,-56]],'#b9835a',11);shape('M-21 10L21 10L0 -17Z','#8a6a4a',INK,3)}
  X.restore();
  /* knob kanan sudah termasuk di PNG obj_jungkat (pegangan ujung papan) */
  if(!drawSpr(s.bounce>.45?'lompat':'samping_duduk_kanan',s.n%4,lx,ly+4,116,a))cat(lx,ly-4,{key:'t',rot:a+.24,mood:s.p=='done'?'happy':(s.bounce>.4?'shock':'focus'),arm:.35}); /* duduk di papan, ngikut miring papan */
  const pu=1+Math.sin(T*6)*.1,txp=s.side?rx:lx-80,typ=s.side?ry-58:ly-66;
  tapIcon(txp,typ,s.side?1:-1,pu);
  bar(s.v,'Giliran','#ff8fa8',W/2,H*.36)}},
sikat:{help:{play:'Tahan layar lalu geser bolak-balik: sikat gigi benar-benar menggosok'},init(){Object.assign(s,{p:'play',v:0,lx:null,dir:1,h:false,stroke:0});},
 press(){s.h=true;s.lx=null},
 release(){s.h=false;s.lx=null},
 up(dt){if(s.p!='play')return;const px=s.tp?s.tp[0]:null;
  if(s.h&&px!=null&&s.lx!=null){const dx=px-s.lx;s.v=Math.min(1,s.v+Math.abs(dx)/W*1.55);if(Math.abs(dx)>1){const nd=dx>0?1:-1;if(nd!==s.dir){s.stroke++;play('tap')}s.dir=nd}}
  s.lx=px;if(s.v>=1)win('Gigi bersih berkilau!')},
 draw(){bg(S[cur].bg);const cx=W*.42,mx=cx+18,my=G-136;s.focus=[cx,G-130,175];
  const active=s.h&&s.p=='play';
  const fr=s.p=='done'?3:active?Math.floor(T*12)%4:0;
  if(!catAct(s.p=='done'?'cheer':active?'brush':'observe',cx,G+8,{frame:fr,h:246,dir:1}))cat(cx,G,{key:'t',len:1.3,mood:s.p=='done'?'happy':(active?'focus':'idle'),arm:active?-.85+Math.sin(T*14)*.3:.2,rot:active?Math.sin(T*14)*.04:0});
  /* Sikat benar-benar berada di mulut dan bergesek bolak-balik saat layar digeser. */
  const bx=cx+44+(active?Math.sin(T*14)*18:0),by=G-130+(active?Math.cos(T*28)*5:0);
  X.save();X.translate(bx,by);X.rotate((s.dir>0?-.25:.25)+(active?Math.sin(T*14)*.15:0));
  line([[0,0],[74,0]],'#4dd0e1',10);line([[6,0],[68,0]],'#fff4d6',3);
  for(let i=0;i<6;i++)line([[72+i*3,-2],[80+i*3,-14]],'#fff',3);
  X.restore();
  if(active)for(let i=0;i<7;i++){const q=(T*2.2+i/7)%1;el(mx-30+i*10+Math.sin(i*2.7+T*9)*8,my+10-q*56,4+q*8,4+q*8,'#ffffffcc','#9fd8e8',1.5)}
  for(let i=0;i<9;i++){if(s.v*9<=i)break;el(mx-24+(i%3)*20,my+10+((i/3)|0)*12,8,6,'#ffffff',INK,1.5)}
  if(s.p=='done')for(let i=0;i<3;i++)bintang(mx-24+i*38,my-30-((i%2)*12),14,'#ffd23f');
  bar(s.v,'Gosok gigi','#4dd0e1',W*.72,104)}}};

const benda=(x,y,k,f)=>{X.save();X.translate(x,y);X.scale(k,k);f();X.restore()};
Object.assign(MATERI,{
lingkaran:{help:{play:'Tahan layar: gelindingkan roda satu putaran'},init(){Object.assign(s,{p:'play',v:0,h:false});s.im=new Image();s.im.src='assets/ikon_lingkaran.png'},press(){s.h=true},release(){s.h=false},tap(){},
 up(dt){if(s.p=='play'&&s.h){s.v=Math.min(1,s.v+dt*.35);if(s.v>=1)win('Satu putaran = satu keliling!')}},
 draw(){bg(S[cur].bg);const r=52,x0=W*.34,L=Math.PI*2*r,x=x0+L*s.v;s.focus=[x,G-r,125];line([[x0,G],[x,G]],'#e8452f',9);const cw2=Math.max(W*.14,x-105);if(!catAct(s.h?'roll':'walk',cw2,G,{h:205,hz:s.h?9:6,dir:1}))orang(cw2,s.h?'happy':'focus');
  if(s.im&&s.im.complete&&s.im.naturalWidth&&s.im.naturalWidth){X.save();X.translate(x,G-r);X.rotate(s.v*Math.PI*2);X.drawImage(s.im,-r,-r,r*2,r*2);X.restore()}
  else benda(x,G-r,1,()=>{X.rotate(s.v*Math.PI*2);el(0,0,r-5,r-5,'#0000','#33272f',11);el(0,0,r-13,r-13,'#0000','#b9c2cc',4);for(let i=0;i<8;i++){const a=i*.785;line([[0,0],[Math.cos(a)*38,Math.sin(a)*38]],'#8b95a1',3)}el(0,0,9,9,'#ef6a12',INK,3);el(0,r-3,7,7,'#e8452f',INK,2)});
  txt('Jejak roda: '+Math.round(s.v*100)+'% keliling',W*.55,G-150,22,'#111')}},
segitiga:{help:{play:'Tap: sobek tiap sudut roti lalu jejerkan'},init(){Object.assign(s,{p:'play',n:0,v:1})},tap(){if(s.p=='play'&&s.n<3&&s.v>=1){s.n++;s.v=0;play('munch')}},
 up(dt){s.v=Math.min(1,s.v+dt*3);if(s.p=='play'&&s.n>=3&&s.v>=1)win('Tiga sudut jadi garis lurus: 180°!')},
 draw(){bg(S[cur].bg);const x=W*.55,y=G-120;s.focus=[x,y,195];if(!catAct(s.n>=3?'win':s.v<1?'point':'hold',W*.2,G,{h:205,hz:7}))orang(W*.2,s.n>=3?'happy':'focus');shape(`M${x-110} ${y+20}L${x-10} ${y-130}L${x+100} ${y+20}Q${x} ${y+38} ${x-110} ${y+20}Z`,'#f6c979','#a5641f',7);shape(`M${x-78} ${y+6}L${x-10} ${y-96}L${x+66} ${y+6}Z`,'#ffe7b0',null);
  const sudut=[[0,50],[50,110],[110,180]],asal=[[x-105,y+18],[x-10,y-125],[x+95,y+18]];for(let i=0;i<s.n;i++){const e=i==s.n-1?1-Math.pow(1-s.v,3):1,px=asal[i][0]+(x-asal[i][0])*e,py=asal[i][1]+(G-8-asal[i][1])*e,[a,b]=sudut[i];X.beginPath();X.moveTo(px,py);X.arc(px,py,52,-b*Math.PI/180,-a*Math.PI/180);X.closePath();X.fillStyle=['#e8894a','#f0a95c','#d9763c'][i];X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}}},
persegi:{help:{play:'Tap: susun cokelat baris demi baris'},init(){Object.assign(s,{p:'play',n:0,v:1})},tap(){if(s.p=='play'&&s.n<6&&s.v>=1){s.n++;s.v=0;play('boing')}},
 up(dt){s.v=Math.min(1,s.v+dt*4);if(s.p=='play'&&s.n>=6&&s.v>=1)win('6 baris × 6 kotak = 36!')},
 draw(){bg(S[cur].bg);const x=W*.5,d=27;s.focus=[x+81,G-90,185];if(!catAct(s.n>=6?'win':s.v<1?'carry':'hold',W*.2,G,{h:205,hz:7}))orang(W*.2,s.n>=6?'happy':'focus');shape(`M${x-8} ${G-6*d-8}h${6*d+16}v${6*d+16}h${-6*d-16}Z`,'#fff1cf',INK,4);
  for(let r=0;r<s.n;r++)for(let c=0;c<6;c++){const drop=r==s.n-1?(1-s.v)*-60:0,px=x+c*d,py=G-(r+1)*d+drop;shape(`M${px+2} ${py+2}h${d-4}v${d-4}h${4-d}Z`,'#8a4b2a','#4a2412',2);shape(`M${px+7} ${py+7}h${d-14}v${d-14}h${14-d}Z`,'#a9623a',null)}txt(s.n*6+' kotak',x+3*d,G-6*d-28,24,'#111')}},
siku:{help:{play:'Tap: buka sampul buku sampai tegak'},init(){Object.assign(s,{p:'play',n:0,v:0,cd:0})},tap(){if(s.p=='play'&&s.n<6&&!(s.cd>0)){s.n++;s.cd=.4;play('creak')}},
 up(dt){s.cd=Math.max(0,(s.cd||0)-dt);s.v+=(s.n*15-s.v)*Math.min(1,dt*12);if(s.p=='play'&&s.n>=6&&s.v>89)win('Tegak pas: sudut siku-siku 90°!')},
 draw(){bg(S[cur].bg);const x=W*.5,y=G-6;s.focus=[x+90,y-50,185];if(!catAct(s.n>=6?'win':'hold',W*.2,G,{h:205,hz:6}))orang(W*.2,s.n>=6?'happy':'focus');shape(`M${x} ${y-16}H${x+180}V${y}H${x}Z`,'#fff6dc',INK,3);shape(`M${x-6} ${y}H${x+186}V${y+8}H${x-6}Z`,'#2f86d6',INK,3);
  benda(x,y-16,1,()=>{X.rotate(-s.v*Math.PI/180);shape('M0-10H180Q188-5 180 2H0Z','#ef6a12',INK,4);shape('M150-10h12v12h-12Z','#ffd23f',null)});if(s.v>88)line([[x+28,y-16],[x+28,y-44],[x,y-44]],'#111',4);txt(Math.round(s.v)+'°',x+80,y-110,34,'#111')}}});

/* ---------- sistem sprite karakter lengkap (assets/spr/<aksi>/<frame>.png) ---------- */
const SPRC={};
const SPR6=new Set(['jilat_es_krim','peluk_benda','makan','minum','tiup_cium','tepuk_tangan','cilukba','mikir','angguk','geleng','marah','sedih','menguap','silang_tangan','jempol','hore']);
function sprList(name){if(!SPRC[name]){const a=[],nf=/^(belakang|samping|serong)_/.test(name)||SPR6.has(name)?6:4;for(let i=0;i<nf;i++){const im=new Image();im.src='assets/spr/'+name+'/'+i+'.png';a.push(im)}SPRC[name]=a}return SPRC[name]}
function sprFrames(name){return sprList(name).filter(im=>im.complete&&im.naturalWidth>0)}
/* Varian bulu prosedural: 16 palet filter CSS diterapkan sekali ke canvas cache per (folder,frame,palet),
   jadi 133 pose x 16 bulu = ribuan kombinasi tanpa satu file PNG baru pun. Palet dipilih deterministik
   dari indeks adegan (cur) — sama untuk semua panggilan dalam satu adegan (tidak berkedip antar-state),
   beda antar-eksperimen. o.coat pada catAct/drawSpr bisa memaksa palet tertentu (indeks 0..15). */
const SPRCOATS=[{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''},{n:'asli',f:''}];
if(typeof window!='undefined')window.CWCOATS=SPRCOATS;
const sprHash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
const sprSeed=()=>{try{return(typeof cur=='number'&&cur>=0)?cur:0}catch(e){return 0}};
const sprCoatIdx=coat=>{const n=SPRCOATS.length;return coat!=null?((coat%n)+n)%n:((sprSeed()*7)%n+n)%n};
/* Normalisasi ukuran per pose: tiap folder diukur bbox gabungan (union) semua framenya dari PNG asli
   (SPRBBOX) lalu digambar berdasar bbox itu — bukan crop tetap 240,360,560 yang memotong badan pose
   miring (terpental/dorong/gowes keluar crop) dan membuat kucing beda-beda besar antar-animasi.
   Tinggi badan semua pose dinormalisasi ke median 480px sumber (faktor dijepit 1.0..1.08: pose kecil
   di frame diperbesar ke median, pose melar (happy/lompat) tidak pernah dikecilkan supaya badan/ukuran
   utuhnya tetap sebanding pose tegak) supaya pose
   melar saat terbang tidak dipaksa), tengah bbox tepat di titik x, alas bbox di tanah. Union per
   folder (bukan per frame) supaya ukuran tidak berdenyut antar-frame dalam satu animasi. */
const SPRBBOX={
 amati_kanan:[360,444,674,909],amati_kiri:[350,444,664,909],angguk:[362,453,662,909],angkat_atas:[362,444,662,909],
 bawa_nampan_kanan:[332,448,691,915],bawa_nampan_kiri:[333,448,692,915],belakang_angkat_kanan:[389,449,643,932],belakang_angkat_kiri:[381,449,635,932],
 belakang_dorong_kanan:[411,446,734,936],belakang_dorong_kiri:[290,446,613,936],belakang_idle_kanan:[389,451,643,930],belakang_idle_kiri:[381,451,635,930],
 belakang_jalan_kanan:[389,448,643,928],belakang_jalan_kiri:[381,448,635,928],belakang_joget_kanan:[323,447,701,934],belakang_joget_kiri:[323,447,701,934],
 belakang_lambai_kanan:[384,449,708,928],belakang_lambai_kiri:[316,449,640,928],belakang_lari_kanan:[382,437,643,928],belakang_lari_kiri:[381,437,642,928],
 belakang_lompat_kanan:[363,370,660,928],belakang_lompat_kiri:[364,370,661,928],belakang_manjat_kanan:[389,412,643,865],belakang_manjat_kiri:[381,412,635,865],
 belakang_tunjuk_kanan:[385,450,744,928],belakang_tunjuk_kiri:[280,450,639,928],berhasil:[355,384,669,928],bidik_kanan:[360,452,776,913],
 bidik_kiri:[248,452,664,913],cilukba:[332,451,692,909],cuci:[362,453,662,915],dengar_kanan:[370,439,676,909],
 dengar_kiri:[348,439,654,909],dorong_kanan:[384,446,862,932],dorong_kiri:[162,446,640,932],gagal:[368,444,684,921],
 geleng:[344,443,679,909],gelinding_roda_kanan:[405,446,820,938],gelinding_roda_kiri:[204,446,619,938],gowes_kanan:[404,423,822,928],
 gowes_kiri:[202,423,620,928],hore:[298,397,727,909],idle:[362,453,663,914],jalan_kanan:[362,444,662,926],
 jalan_kiri:[362,444,662,926],jempol:[362,451,685,909],jemur_tunggu:[358,446,667,913],jilat_es_krim:[364,448,671,909],
 joget:[277,453,747,945],jungkit:[362,379,662,946],kaget:[355,424,669,909],lari_kanan:[373,432,732,937],
 lari_kiri:[292,432,651,937],lompat:[355,352,669,928],makan:[356,453,668,909],manjat_kanan:[404,368,761,902],
 manjat_kiri:[263,368,620,902],marah:[356,451,668,909],mendarat:[340,398,684,942],menguap:[335,440,689,909],
 mikir:[368,445,668,909],minum:[356,453,667,909],panas:[360,447,664,909],pegang_depan:[362,448,663,909],
 peluk_benda:[321,451,704,909],samping_angkat_kanan:[357,426,666,932],samping_angkat_kiri:[358,426,667,932],samping_bawa_kanan:[357,425,666,928],
 samping_bawa_kiri:[358,425,667,928],samping_dorong_kanan:[384,430,735,935],samping_dorong_kiri:[289,430,640,935],samping_duduk_kanan:[323,438,652,922],
 samping_duduk_kiri:[372,438,701,922],samping_idle_kanan:[344,427,666,930],samping_idle_kiri:[358,427,680,930],samping_jalan_kanan:[349,424,666,928],
 samping_jalan_kiri:[358,424,675,928],samping_lari_kanan:[369,412,727,948],samping_lari_kiri:[297,412,655,948],samping_lompat_kanan:[338,341,628,933],
 samping_lompat_kiri:[396,341,686,933],samping_ngintip_kanan:[377,427,742,933],samping_ngintip_kiri:[282,427,647,933],samping_sapu_kanan:[368,429,708,933],
 samping_sapu_kiri:[316,429,656,933],samping_tarik_kanan:[320,433,647,930],samping_tarik_kiri:[377,433,704,930],samping_tunjuk_kanan:[357,428,731,928],
 samping_tunjuk_kiri:[293,428,667,928],sapa_tap:[360,447,714,909],sapu_kanan:[347,446,715,918],sapu_kiri:[309,446,677,918],
 sedih:[359,456,664,909],senang_love:[330,442,698,915],serong_angkat_kanan:[374,449,638,932],serong_angkat_kiri:[386,449,650,932],
 serong_dorong_kanan:[401,449,734,936],serong_dorong_kiri:[290,449,623,936],serong_idle_kanan:[360,451,638,930],serong_idle_kiri:[386,451,664,930],
 serong_jalan_kanan:[360,448,638,928],serong_jalan_kiri:[386,448,664,928],serong_joget_kanan:[322,449,701,934],serong_joget_kiri:[323,449,702,934],
 serong_lambai_kanan:[374,450,708,928],serong_lambai_kiri:[316,450,650,928],serong_lari_kanan:[344,437,642,928],serong_lari_kiri:[382,437,680,928],
 serong_lompat_kanan:[363,370,660,928],serong_lompat_kiri:[364,370,661,928],serong_manjat_kanan:[355,412,638,865],serong_manjat_kiri:[386,412,669,865],
 serong_tunjuk_kanan:[374,451,744,928],serong_tunjuk_kiri:[280,451,650,928],sikat_gigi:[362,448,663,909],silang_tangan:[351,447,673,909],
 sorot_senter_kanan:[361,447,725,909],sorot_senter_kiri:[299,447,663,909],takut_petir:[350,450,673,912],tap_cepat_kanan:[362,453,752,909],
 tap_cepat_kiri:[272,453,662,909],tarik_kanan:[266,456,708,935],tarik_kiri:[316,456,758,935],tarik_tali_kanan:[337,453,672,914],
 tarik_tali_kiri:[352,453,687,914],tepuk_tangan:[313,450,711,909],terpental_kanan:[435,432,996,998],terpental_kiri:[28,432,589,998],
 tertawa:[315,440,723,918],tidur:[308,457,613,924],tiup_cium:[357,447,723,909],tuang_kanan:[362,446,713,919],
 tuang_kiri:[311,446,662,919],
};
if(typeof window!='undefined')window.CWSPRBBOX=SPRBBOX;
const SPRFIT={};
function sprFit(name){
 let f=SPRFIT[name];if(f)return f;
 const b=SPRBBOX[name];
 if(!b)f={sx:240,sy:360,sw:560,sh:560,bodyH:560,cxOff:280,botOff:549,nf:1}; /* fallback = perilaku crop lama */
 else{const P=14,x0=Math.max(0,b[0]-P),y0=Math.max(0,b[1]-P),x1=Math.min(1024,b[2]+P),y1=Math.min(1024,b[3]+P),bh=b[3]-b[1];
  let nf=480/bh;nf=Math.max(1,Math.min(1.08,nf)); /* lantai 1.0: pose ber-bbox tinggi (happy/lompat, tangan-kaki melar) tidak dikecilkan — ukuran sprite utuhnya tetap sebanding pose tegak */
  f={sx:x0,sy:y0,sw:x1-x0,sh:y1-y0,bodyH:bh,cxOff:(b[0]+b[2])/2-x0,botOff:b[3]-y0,nf}}
 SPRFIT[name]=f;return f}
const sprTintCache=new Map();
function sprTinted(im,name,fi,ci,fit){const k=name+'#'+fi+'#'+ci;let c=sprTintCache.get(k);if(c)return c;
 c=document.createElement('canvas');c.width=fit.sw;c.height=fit.sh;const cx=c.getContext('2d');const f=SPRCOATS[ci].f;if(f)try{cx.filter=f}catch(e){}
 cx.drawImage(im,fit.sx,fit.sy,fit.sw,fit.sh,0,0,fit.sw,fit.sh);
 if(sprTintCache.size>96)sprTintCache.delete(sprTintCache.keys().next().value);
 sprTintCache.set(k,c);return c}
function drawSpr(name,frame,x,yGround,h,rot,coat){const a=sprFrames(name);if(!a.length)return false;const fi=((frame%a.length)+a.length)%a.length,im=a[fi];
 const ci=sprCoatIdx(coat),fit=sprFit(name),tint=SPRCOATS[ci].f;
 const s=h*fit.nf/fit.bodyH,src=tint?sprTinted(im,name,fi,ci,fit):im;
 try{const m=X.getTransform(),hy=yGround-(fit.botOff-14)*s+h*.02;window.__catHead={x:m.a*x+m.c*hy+m.e,y:m.b*x+m.d*hy+m.f,t:T}}catch(e){}
 X.save();X.translate(x,yGround);if(rot)X.rotate(rot);
 X.drawImage(src,tint?0:fit.sx,tint?0:fit.sy,fit.sw,fit.sh,-fit.cxOff*s,-fit.botOff*s+h*.02,fit.sw*s,fit.sh*s);
 X.restore();return true} /* alas bbox di tanah (+2% h seperti anchoring lama) */
function drawSprDir(bases,frame,x,y,h,rot,coat){for(const b of [].concat(bases)){if(sprFrames(b).length)return drawSpr(b,frame,x,y,h,rot,coat)}return false}
/* Peta keadaan -> folder sprite (assets/spr). Arah kiri dibalik urutannya: varian _kiri dicoba dulu. */
const SPRSTATE={
 idle:['samping_idle_kanan','serong_idle_kanan','belakang_idle_kanan','idle','samping_idle_kiri','serong_idle_kiri','belakang_idle_kiri'],
 walk:['jalan_kanan','serong_jalan_kanan','belakang_jalan_kanan','jalan_kiri','serong_jalan_kiri','belakang_jalan_kiri'],
 run:['lari_kanan','serong_lari_kanan','belakang_lari_kanan','lari_kiri','serong_lari_kiri','belakang_lari_kiri'],
 push:['serong_dorong_kanan','samping_dorong_kanan','belakang_dorong_kanan','dorong_kanan','serong_dorong_kiri','samping_dorong_kiri','belakang_dorong_kiri','dorong_kiri'],
 pull:['tarik_tali_kanan','samping_tarik_kanan','tarik_kanan','tarik_tali_kiri','samping_tarik_kiri','tarik_kiri'],
 pullHard:['tarik_kanan','samping_tarik_kanan','tarik_tali_kanan','tarik_kiri','samping_tarik_kiri'],
 blow:['tiup_cium','panas','samping_dorong_kanan'],hold:['pegang_depan'],point:['bidik_kanan','serong_tunjuk_kanan','samping_tunjuk_kanan','belakang_tunjuk_kanan','bidik_kiri','serong_tunjuk_kiri','samping_tunjuk_kiri','belakang_tunjuk_kiri'],
 observe:['amati_kanan','samping_ngintip_kanan','dengar_kanan','amati_kiri','samping_ngintip_kiri','dengar_kiri'],pour:['tuang_kanan','tuang_kiri'],
 lift:['samping_angkat_kanan','serong_angkat_kanan','belakang_angkat_kanan','angkat_atas','samping_angkat_kiri','serong_angkat_kiri','belakang_angkat_kiri'],
 carry:['bawa_nampan_kanan','samping_bawa_kanan','bawa_nampan_kiri','samping_bawa_kiri'],
 sweep:['samping_sapu_kanan','sapu_kanan','samping_sapu_kiri','sapu_kiri'],wash:['cuci'],brush:['sikat_gigi'],
 climb:['manjat_kanan','serong_manjat_kanan','belakang_manjat_kanan','manjat_kiri','serong_manjat_kiri','belakang_manjat_kiri'],bike:['gowes_kanan'],jump:['lompat','samping_lompat_kanan','serong_lompat_kanan','belakang_lompat_kanan','samping_lompat_kiri','serong_lompat_kiri','belakang_lompat_kiri'],
 land:['mendarat','lompat'],win:['berhasil','hore','senang_love','tepuk_tangan','joget','cilukba','jempol'],happy:['senang_love','berhasil','hore','jempol','tepuk_tangan'],dance:['joget','serong_joget_kanan','belakang_joget_kanan','serong_joget_kiri','belakang_joget_kiri'],
 hurt:['gagal','sedih','marah','terpental_kiri'],shock:['kaget','takut_petir','marah'],dizzy:['terpental_kanan','gagal','geleng','terpental_kiri'],stumble:['terpental_kiri','gagal','gelinding_roda_kiri'],
 roll:['gelinding_roda_kanan','gelinding_roda_kiri'],listen:['dengar_kanan','samping_idle_kanan','serong_idle_kanan','dengar_kiri','samping_idle_kiri'],
 wait:['jemur_tunggu','menguap','tidur','idle','samping_idle_kanan'],tap:['tap_cepat_kanan','tap_cepat_kiri'],sit:['samping_duduk_kanan','samping_duduk_kiri','idle'],
flash:['sorot_senter_kanan','sorot_senter_kiri'],wave:['belakang_lambai_kanan','serong_lambai_kanan','sapa_tap','belakang_lambai_kiri','serong_lambai_kiri'],
   cheer:['hore','berhasil','tepuk_tangan','jempol'],angry:['marah','silang_tangan'],sad:['sedih','gagal'],think:['mikir','silang_tangan'],yawn:['menguap','tidur'],clap:['tepuk_tangan','hore'],crossed:['silang_tangan'],thumbs:['jempol'],nod:['angguk'],headshake:['geleng'],kiss:['tiup_cium'],lick:['jilat_es_krim'],hug:['peluk_benda'],eat:['makan'],drink:['minum'],
   sleep:['tidur','menguap'],peek:['samping_ngintip_kanan','cilukba','samping_ngintip_kiri']};
/* Rotasi folder per adegan: dulu drawSprDir selalu berhenti di folder pertama yang ada, jadi semua
   varian fallback tidak pernah terlihat. Sekarang urutan grup searah (…,kanan / …,kiri / tanpa arah)
   diputar deterministik berdasar indeks adegan + nama state — tiap eksperimen bisa memakai pose
   berbeda untuk aksi yang sama, arah hadap tetap dihormati (dir<0 membalik daftar dulu).
   o.noRot:true mematikan rotasi; o.coat:N memaksa palet bulu SPRCOATS[N]. */
function catAct(state,x,y,o={}){let list=(SPRSTATE[state]||SPRSTATE.idle).slice();
 if(o.dir<0)list.reverse();
 if(list.length>1&&o.noRot!==true){const suf=n=>/_kiri$/.test(n)?0:/_kanan$/.test(n)?1:2;const k=suf(list[0]);
  const g=list.filter(n=>suf(n)===k||suf(n)===2),r=list.filter(n=>suf(n)!==k&&suf(n)!==2);
  const off=((sprHash(state+'#'+sprSeed()))%g.length+g.length)%g.length;
  list=g.slice(off).concat(g.slice(0,off),r)}
 let fr=o.frame!=null?o.frame:Math.floor(T*(o.hz||6));
 if(o.frame==null&&SPR6.has(state)&&list.length>1){const p=2*(list.length-1);fr%=p;if(fr>list.length-1)fr=p-fr}
 return drawSprDir(list,fr,x,y+(o.lift||0),o.h||230,o.rot||0,o.coat)}
const SPRMAP={eskrim:'wait',termo:'observe',ember:'pour',kincir:'push',weker:'tap',senter:'flash',layang:'lift',jamur:'observe',kapal:'pull',prisma:'point',spons:'push',pasir:'observe',kipas:'push',baterai:'observe',sabun:'blow',karet:'pull',kunci:'pull',tali:'jump',cermin:'point',sepatu:'sit',gelas:'pour',penggaris:'listen',magnet:'pull',lup:'point',teropong:'observe',gasing:'push',yoyo:'lift',parasut:'lift',roketk:'push',banrenang:'blow',botol:'tap',sapu:'sweep',peluit:'blow'};

/* ---------- mekanik unik per prop: verb + gerak khas tiap benda ---------- */
/* --- pasir: partikel beneran — tumpukan, aliran leher, ledakan kocokan pas dibalik di tangan --- */
function sandInit(){if(!s.sand)s.sand={top:.85,bot:.15,flipT:1,flipFrom:0,rot:0,stream:[],burst:[],seed:Math.random()*10};
 const d=s.sand;if(!d.stream.length)for(let i=0;i<22;i++)d.stream.push({y:-i*2.6,x:Math.sin(i*12.9+d.seed)*3});return d}
function pasirStep(dt){const d=sandInit();
 if(s.wantFlip&&d.flipT>=1){d.flipT=0;d.flipFrom=d.rot;s.wantFlip=false;d.burst=[];
  for(let i=0;i<46;i++){const a=Math.random()*6.28,v=60+Math.random()*160;d.burst.push({x:0,y:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,life:1})}}
 if(d.flipT<1){d.flipT=Math.min(1,d.flipT+dt*1.9);const e=d.flipT*d.flipT*(3-2*d.flipT);d.rot=d.flipFrom+e*Math.PI;
  const gx=Math.sin(d.rot)*520,gy=Math.cos(d.rot)*520;
  for(const g of d.burst){g.vx+=gx*dt;g.vy+=gy*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;
   const hw=10+Math.abs(g.y)/72*42;if(Math.abs(g.x)>hw){g.x=Math.sign(g.x)*hw;g.vx*=-.45}
   if(g.y>66){g.y=66;g.vy*=-.35}if(g.y<-66){g.y=-66;g.vy*=-.35}g.life=Math.max(0,g.life-dt*.6)}}
 else d.rot=d.flipFrom;
 const odd=Math.round(d.rot/Math.PI)%2!==0,rate=.09*dt;
 if(odd){const mv=Math.min(rate,d.bot);d.bot-=mv;d.top=Math.min(1,d.top+mv)}else{const mv=Math.min(rate,d.top);d.top-=mv;d.bot=Math.min(1,d.bot+mv)}
 const topNow=odd?d.bot:d.top;
 if(d.flipT>=1){if(topNow<=.28&&!d.warned){d.warned=1;say('Pasirnya habis! Balik sekarang!',5);play('tap')}if(topNow>.42)d.warned=0}
 if(d.flipT>=1){const f=odd?-1:1;
  for(const g of d.stream){g.y+=f*dt*155;const surf=f>0?66-d.bot*58:-66+d.top*58;
   if((f>0&&g.y>=surf)||(f<0&&g.y<=surf)){g.y=0;g.x=Math.sin(T*13+g.x*7+d.seed)*2.5}}}}
function drawPasir(){const d=sandInit(),odd=Math.round(d.rot/Math.PI)%2!==0,shake=d.flipT<1?Math.sin(d.flipT*Math.PI):0;
 X.save();X.rotate(d.rot);
 shape('M-52-70L52-70L14-6L14 6L52 70L-52 70L-14 6L-14-6Z','#bfe8ff55',INK,4);
 const sandC='#e8b07a',sandD='#b97a35';
 const pile=(amt,isTop)=>{if(amt<=.02)return;
  if(isTop){const sy=-8-amt*58,hwS=13+((-6-sy)/64)*39;shape(`M${-hwS} ${sy}L${hwS} ${sy}L13 -6L-13 -6Z`,sandC,sandD,2)}
  else{const sy=66-amt*58,hwS=13+((sy-6)/64)*39;shape(`M${-hwS} ${sy}L${hwS} ${sy}L50 64L-50 64Z`,sandC,sandD,2)}};
 X.globalAlpha=1-shake*.78;
 pile(d.top,true);pile(d.bot,false);
 for(let i=0;i<34;i++){const t=((i*7.13+d.seed)%1),y1=-6-t*d.top*56;
  if(d.top>.05&&y1>-10){const hw=10+(Math.abs(y1)/70)*40;el(Math.sin(i*12.3+d.seed*3)*hw*.8+Math.sin(T*28+i*1.7)*shake*3,y1,2,2,sandD)}
  const sy2=66-d.bot*58,t2=((i*9.31+d.seed)%1),y2=sy2+t2*Math.max(2,62-sy2);
  if(d.bot>.05){const hw=13+((y2-6)/64)*39;el(Math.sin(i*9.7+d.seed*2)*hw*.85+Math.cos(T*26+i*2.1)*shake*3,y2,2,2,sandD)}}
 X.globalAlpha=1;
 if(d.flipT>=1){const f=odd?-1:1,src=odd?d.bot:d.top;
  if(src>.03)for(const g of d.stream){const gx=g.x*(1+Math.abs(g.y)/55);el(gx,g.y,2.1,3.1,sandD)}}
 for(const g of d.burst){if(g.life<=0)continue;X.globalAlpha=Math.max(0,g.life);el(g.x,g.y,2.5,3.3,sandC,sandD,1)}X.globalAlpha=1;
 shape('M-58-84h116v16h-116Z','#a9744f',INK,3);shape('M-58 68h116v16h-116Z','#a9744f',INK,3);
 line([[-52,-70],[-52,70]],INK,4);line([[52,-70],[52,70]],INK,4);
 X.restore()}
/* Object state-based dari sprite_objek_40 (assets/objekt/<folder>/state_<nama>.png):
   tiap state dipilih dari kondisi game (progress v, held, hurtT, phase). */
const OBJ40={
 eskrim:{f:'eskrim',pick:v=>v<.2?'padat':v<.45?'lembek':v<.7?'leleh1':v<.9?'leleh2':'habis'},
 termo:{f:'termometer',pick:v=>v<.35?'dingin':v<.7?'hangat':'panas'},
 ember:{f:'ember',pick:(v,s)=>s.hurtT>0?'tumpah':v<.35?'penuh':v<.75?'penuh':'kosong'},
 kincir:{f:'kincir',pick:v=>v<.15?'diam':'putar'},
 weker:{f:'weker',pick:(v,s)=>s.p=='done'?'diam':'bunyi'},
 senter:{f:'senter',pick:()=>'nyala'},
 layang:{f:'layang',pick:()=>'terbang'},
 jamur:{f:'jamur',pick:()=>'utuh'},
 kapal:{f:'kapal',pick:()=>'berlayar'},
 spons:{f:'spons',pick:v=>v<.4?'kering':'diperas'},
 sabun:{f:'sabun',pick:v=>v<.2?'batang':v<.6?'busa':'gelembung'},
 karet:{f:'karet',pick:v=>v<.6?'kendur':'tegang'},
 kunci:{f:'kunci',pick:(v,s)=>s.hurtT>0?'kilau':'diam'},
 magnet:{f:'magnet',pick:v=>v>.5?'tarik':'diam'},
 lup:{f:'lup',pick:()=>'diam'},
 gasing:{f:'gasing',pick:v=>v<.15?'diam':'putar'},
 yoyo:{f:'yoyo',pick:()=>'diam'},
 botol:{f:'botol',pick:v=>v<.25?'kosong':v<.7?'isi':'kocok'},
 sapu:{f:'sapu',pick:(v,s)=>s.held?'menyapu':'diam'},
 peluit:{f:'peluit',pick:(v,s)=>s.held?'tiup':'diam'},
};
const OBJ40_STATES={eskrim:['padat','lembek','leleh1','leleh2','habis'],termo:['dingin','hangat','panas'],ember:['penuh','kosong','tumpah'],kincir:['diam','putar'],weker:['diam','bunyi'],senter:['mati','nyala'],layang:['terbang'],jamur:['utuh'],kapal:['berlayar'],spons:['kering','diperas'],sabun:['batang','busa','gelembung'],karet:['kendur','tegang'],kunci:['diam','kilau'],magnet:['diam','tarik'],lup:['diam'],gasing:['diam','putar'],yoyo:['diam'],botol:['kosong','isi','kocok'],sapu:['diam','menyapu'],peluit:['diam','tiup']};
const mkMech=(verb,motion,label,winText,tapInc=.16,decay=.06)=>({help:{play:label},
 init(){Object.assign(s,{p:'play',v:0,held:false,n:0,side:0,lx:null,rounds:0,hits:0,cd:0,hurtT:0,gustT:3+Math.random()*2,verb,pulse:0});
  if(!s.im){try{s.im=img('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -290 400 400" width="400" height="400">${(P[s.key]||'').replace(/class="paper"/g,'stroke="#fff" stroke-width="3"')}</svg>`))}catch(e){s.im=null}} if(OBJ40[s.key]){s.obj40={};for(const st of OBJ40_STATES[s.key]||[])s.obj40[st]=img(`assets/objekt/${OBJ40[s.key].f}/state_${st}.png`)}},
 press(){s.held=true},
 release(){s.held=false;if(verb=='holdrelease'&&s.p=='play'){const z=[[.56,.85],[.60,.84],[.64,.82]][s.rounds]||[.64,.82];if(s.v>=z[0]&&s.v<=z[1]){s.rounds++;s.v=0;play('yay');if(s.rounds>=3){win(winText);return}say('Bagus! Ronde '+(s.rounds+1)+' dari 3',5)}else{s.v=0;s.hurtT=.5;play('creak');say('Lepasnya belum pas, coba lagi!')}}},
 tap(x,side){if(s.p!='play')return;
   if(verb=='tapburst'){if(s.cd>0)return;s.cd=.09;s.v=Math.min(1,s.v+tapInc);s.pulse=1;play('tap')}
   else if(verb=='alternate'){if(side==s.side){s.n++;s.v=Math.min(1,s.n/10);play('tap')}else{s.n=Math.max(0,s.n-1);s.v=Math.min(1,s.n/10);s.hurtT=.5;play('creak');say('Ganti sisi! Langkah mundur…',5)}s.side=1-s.side}
   else if(verb=='timing'){if(s.key=='pasir'){const sd=sandInit(),odd=Math.round(sd.rot/Math.PI)%2!==0,topNow=odd?sd.bot:sd.top;
    if(sd.flipT<1)return;sd.warned=0;
    if(topNow<=.3){s.hits++;s.v=s.hits/3;s.wantFlip=1;play('boing');burst(W*.44,G-160,8,['#e8b07a','#cf8a4a'],120);if(s.hits>=3)win(winText);else say('Pas habis! Balik '+s.hits+'/3',4)}
    else{s.wantFlip=1;play('creak');say('Belum habis, pasirnya masih jalan…',5)}}
   else{/* timing: penanda bergerak sin(T) dari kiri ke kanan. zona hijau = tengah (0.4–0.6 dari lebar ruler). tap sah saat penanda dalam zona */
    const phase=Math.sin(T*(2.2+s.hits*.6));/* -1..1 */const inZone=Math.abs(phase)<(.45-s.hits*.05);
    if(inZone){s.hits++;s.v=s.hits/3;play('boing');burst(W/2,H*.27,10,['#7fd6a5','#ffd23f','#fff'],120);kickFeel(.6);if(s.hits>=3)win(winText);else say('Tepat! '+s.hits+'/3',4)}else{s.hurtT=.5;play('creak');say('Meleset! Tap saat penanda MASUK zona hijau',5)}}}
   else if(verb=='hold'||verb=='drag')s.v=Math.min(1,s.v+.04)},
 up(dt){if(s.p!='play')return;if(s.key=='pasir')pasirStep(dt);s.pulse=Math.max(0,(s.pulse||0)-dt*7);s.cd=Math.max(0,(s.cd||0)-dt);s.hurtT=Math.max(0,(s.hurtT||0)-dt);
   if(verb=='hold'){s.gustT-=dt;if(s.gustT<=0){s.gustT=3+Math.random()*3;if(s.v>.25){s.v=Math.max(0,s.v-.18);s.hurtT=.6;play('whoosh');say('Angin! Tahan terus!',5)}}}
   if(verb=='hold'&&s.held)s.v=Math.min(1,s.v+dt*.26);
  else if(verb=='holdrelease'){if(s.held)s.v=Math.min(1,s.v+dt*.38);else s.v=Math.max(0,s.v-dt*.18)}
  else if(verb=='tapburst'){if(s.v>=1)win(winText);else s.v=Math.max(0,s.v-dt*decay)}
  else if(verb=='drag'){const px=s.tp?s.tp[0]:null;if(px!=null&&s.lx!=null){s.dir=px>s.lx?1:-1;s.v=Math.min(1,s.v+Math.abs(px-s.lx)/W*.9)}s.lx=px}
  if(s.v>=1&&verb!='holdrelease'&&verb!='timing')win(winText)},
 draw(){bg(S[cur].bg);const catX=s.key=='eskrim'?W*.44:(s.key=='kincir'||s.key=='kipas')?W*.40:s.key=='sabun'?W*.44:W*.26;
   const px=s.key=='pasir'?W*.44:catX+72,py=G-118; /* object dipegang kucing (depan dada/tangan), ukuran pas */el(px,G+4,80,11,'#0002');s.focus=[W/2,G/2,W]; /* hitbox seluruh canvas — klik di mana saja valid */
  /* Kucing digambar DULU agar prop muncul di depan kucing */
  {const farm2=verb=='tapburst'?-.5+Math.sin(T*16)*.45:verb=='hold'?s.held?-.85+Math.sin(T*8)*.12:-.2:verb=='drag'?-.6+(s.dir||0)*.3:verb=='timing'?Math.abs(Math.sin(T*2.2))<.45?-.15:-.95:verb=='alternate'?s.side?-.9:.9:verb=='holdrelease'?s.held?-.4-s.v*.5:-.2:-.2;const verbPose2={drag:'push',hold:'hold',holdrelease:'pull',tapburst:'tap',alternate:'push',timing:'point'};let sprSt2=s.p=='done'?(s.t<1.1?'win':'dance'):s.hurtT>0?'dizzy':(SPRMAP[s.key]||verbPose2[verb]||'hold');if(s.key=='pasir')sprSt2=(s.sand&&s.sand.flipT<1)?'tap':'hold';let frA2=0;if(verb=='tapburst')frA2=Math.floor(T*10)%4;else if(verb=='hold')frA2=s.held?Math.floor(T*9)%4:Math.min(3,Math.floor(s.v*4));else if(verb=='holdrelease')frA2=Math.min(3,Math.floor(s.v*4));else if(verb=='drag')frA2=Math.floor(T*8)%4;else if(verb=='timing')frA2=Math.abs(Math.sin(T*(2.2+s.hits*.6)))<(.45-s.hits*.05)?3:0;else if(verb=='alternate')frA2=s.side?3:0;if(s.key=='eskrim'&&s.held){sprSt2='lick';const seq=[0,1,2,3,4,5,4,3,2,1];frA2=seq[Math.floor(T*8)%10]}el(catX,G+4,72,10,'#0002');const drewSpr2=catAct(sprSt2,catX,G+8,{frame:frA2,h:200,dir:1,rot:s.hurtT>0?.15:0});if(!drewSpr2)orang(catX,s.p=='done'?'happy':(s.held?'focus':'idle'),{arm:farm2})}
  X.save();X.translate(px,py);
  const pulse=s.pulse||0;
  let rot=0,sx=1,sy=1,dx=0,dy=0;
  if(motion=='spin')rot=T*(2+s.v*12);
  else if(motion=='melt'){sy=1-s.v*.62;sx=1+s.v*.18}
  else if(motion=='sway')rot=Math.sin(T*3)*(.08+s.v*.35);
  else if(motion=='shake')rot=Math.sin(T*28)*.05*(1+s.v*2);
  else if(motion=='stretch'){sx=1+s.v*.65;sy=1-s.v*.22}
  else if(motion=='squeeze'){sx=1+s.v*.28;sy=1-s.v*.42}
  else if(motion=='float'){dy=-s.v*26+Math.sin(T*2)*5}
  else if(motion=='drift'){dy=s.v*46;dx=Math.sin(T*2.4)*14}
  else if(motion=='zoom'){const z=1+s.v*.75;sx=z;sy=z}
  else if(motion=='tilt'){rot=-s.v*.65}
  else if(motion=='bounce'){dy=-Math.abs(Math.sin(T*6))*(8+s.v*42)}
  else if(motion=='yoyo'){dy=-Math.abs(Math.sin(T*4))*(16+s.v*52)}
  else if(motion=='sail'){dx=s.v*130;dy=Math.sin(T*3)*6}
  else if(motion=='inflate'){const z=.62+s.v*.5;sx=z;sy=z}
  else if(motion=='launch'){dy=-s.v*120}
  else if(motion=='flip'){rot=Math.floor(s.v/.34+.01)*Math.PI+Math.sin(T*5)*.06}
  else if(motion=='seesaw'){rot=(s.side?1:-1)*(.08+s.v*.16)}
  else if(motion=='drip'){rot=-s.v*.4}
   else if(motion=='bubbles'&&s.key=='sabun'){const sq=1+Math.sin(T*16)*.09*s.v;sx=sq;sy=2-sq} /* busa terlihat kepencet */
  if(pulse>0){rot+=Math.sin(T*50)*pulse*.12;sx*=1+pulse*.1;sy*=1-pulse*.07}
  if(s.key=='pasir'){rot=0;sx=1;sy=1;dx=0;dy=0}X.translate(dx,dy);X.rotate(rot);X.scale(sx,sy);
  if(s.key=='pasir')drawPasir();
   else if(OBJ40[s.key]&&(()=>{const o40=OBJ40[s.key],st=o40.pick(s.v,s);s.obj40=s.obj40||{};const im40=s.obj40[st]||(s.obj40[st]=img(`assets/objekt/${o40.f}/state_${st}.png`));if(im40.complete&&im40.naturalWidth){X.drawImage(im40,-75,-80,150,150);return true}return false})()){}
   else if(s.im&&s.im.complete&&s.im.naturalWidth)X.drawImage(s.im,-75,-80,150,150);else if(OBJ[s.key])OBJ[s.key]();
  X.restore();
  if(motion=='rainbow'){X.save();X.globalAlpha=.15+s.v*.85;['#ef476f','#ff8a3d','#ffd23f','#7fd6a5','#4dd0e1'].forEach((c,i)=>line([[px-70,py-120+i*16],[px+150,py-190+i*30]],c,6));X.restore()}
  if(motion=='magnet'){for(let i=0;i<3;i++){el(px-190+s.v*114,py-70+i*45,20,7,'#c3cad1',INK,2)}}
  if(motion=='drip'&&s.v>.25)for(let i=0;i<3;i++)el(px-30+i*30,G-16-((T*40+i*14)%44),4,7,'#7fd6a5',INK,1);
  if(motion=='bubbles'&&s.v>0)for(let i=0;i<7;i++){const q=(T*.5+i/7)%1;el(px-70+i*22,py-60-q*110,5+q*7,5+q*7,'#c8f0ffcc',INK,1.5)}
  let farm;
  if(verb=='tapburst')farm=-.5+Math.sin(T*16)*.45;
  else if(verb=='hold')farm=s.held?-.85+Math.sin(T*8)*.12:-.2;
  else if(verb=='drag')farm=-.6+(s.dir||0)*.3;
  else if(verb=='timing')farm=Math.abs(Math.sin(T*2.2))<.45?-.15:-.95;
  else if(verb=='alternate')farm=s.side?-.9:.9;
  else if(verb=='holdrelease')farm=s.held?-.4-s.v*.5:-.2;
  else farm=-.2;
  const verbPose={drag:'push',hold:'hold',holdrelease:'pull',tapburst:'tap',alternate:'push',timing:'point'};
  let sprSt=s.p=='done'?(s.t<1.1?'win':'dance'):s.hurtT>0?'dizzy':(SPRMAP[s.key]||verbPose[verb]||'hold');if(s.key=='pasir')sprSt=(s.sand&&s.sand.flipT<1)?'tap':'hold';let drewSpr=false,frA=0;
   if(verb=='tapburst')frA=Math.floor(T*10)%4;
   else if(verb=='hold')frA=s.held?Math.floor(T*9)%4:Math.min(3,Math.floor(s.v*4));else if(verb=='holdrelease')frA=Math.min(3,Math.floor(s.v*4));
   else if(verb=='drag')frA=Math.floor(T*8)%4;
   else if(verb=='timing')frA=Math.abs(Math.sin(T*(2.2+s.hits*.6)))<(.45-s.hits*.05)?3:0;
   else if(verb=='alternate')frA=s.side?3:0;
   if(s.key=='eskrim'&&s.held)sprSt='lick';
   if(sprSt=='lick'){const seq=[0,1,2,3,4,5,4,3,2,1];frA=seq[Math.floor(T*8)%10]}
   /* catX sudah didefinisikan di awal draw — kucing sudah digambar sebelum prop */
   if(s.key=='pasir'&&s.sand&&s.sand.flipT<1){const sh2=Math.sin(s.sand.flipT*Math.PI);for(let i=0;i<10;i++){const px2=W*.26+64+Math.sin(T*31+i*2.4)*16*sh2,py2=G-118+Math.cos(T*27+i*1.9)*13*sh2;el(px2,py2,2.4,3.2,'#cf8a4a','#8a5a30',1)}}
	  if(verb=='timing'&&s.key!='pasir'){
    const phase=Math.sin(T*(2.2+s.hits*.6)),w=160,y=H*.22,zw=(.45-s.hits*.05);
    /* Background ruler */
    X.save();X.translate(W/2,y);
    X.fillStyle='#fff4d6';X.beginPath();X.roundRect(-w,-14,w*2,28,8);X.fill();
    X.strokeStyle='#4a3b36';X.lineWidth=3;X.stroke();
    /* Zona hijau di tengah */
    X.fillStyle='#7fd6a5';X.beginPath();X.roundRect(-zw*w,-10,zw*w*2,20,5);X.fill();
    /* Penanda merah */
    const mx=phase*w;
    X.fillStyle='#ef476f';X.beginPath();X.roundRect(mx-8,-14,16,28,4);X.fill();
    X.strokeStyle='#fff';X.lineWidth=2;X.stroke();
    X.restore();
    txt('Tap saat merah masuk HIJAU  ('+s.hits+'/3)',W/2,y-28,17,'#111')}
	   if(s.key=='pasir'){const sd=sandInit(),odd=Math.round(sd.rot/Math.PI)%2!==0,topNow=odd?sd.bot:sd.top;if(topNow<=.3&&sd.flipT>=1&&s.p=='play')txt('Habis! Balik!',W*.44,G-246,17,'#2f9e5f')}
	  if(verb=='holdrelease'){const y=H*.27,z=[[.56,.85],[.60,.84],[.64,.82]][s.rounds]||[.64,.82];ruler(W/2,y-2,260,s.v,'#ef476f',z[0],z[1]);txt('Ronde '+(s.rounds+1)+'/3',W/2,y-26,19)}
  if(verb=='tapburst'&&pulse>0)for(let i=0;i<4;i++){const a=T*9+i*1.57;el(px+Math.cos(a)*(54+pulse*20),py+Math.sin(a)*(54+pulse*20),4+pulse*4,4+pulse*4,'#ffd23f','#b98a14',1.5)}
  if(verb!='timing'&&verb!='holdrelease')bar(s.v,'Aksi','#ff8fa8',catX,G-240)}}); /* bar selalu di atas kepala kucing */
const PROP_MECH={
 eskrim:['hold','melt','Tahan: jemur es krim sampai meleleh','Es krim meleleh jadi cair!'],
 termo:['holdrelease','float','Tahan: panaskan, lepas di zona hijau','Pas! Suhu terbaca di zona hijau.'],
 ember:['hold','tilt','Tahan: tuang airnya pelan-pelan','Air dituang tanpa tumpah!'],
 kincir:['tapburst','spin','Tap cepat: putar kincir angin dengan ritme','Kincir berputar kencang!',.10,.07],
 weker:['tapburst','shake','Tap cepat berirama: ketuk untuk mematikan bunyi','Alarm berhenti. Tenang lagi!',.16,.06],
 senter:['timing','none','Tap saat sorotan pas sasaran','Pas! Cahaya mengumpul di satu titik.'],
 layang:['drag','sway','Geser: kendalikan layang-layang','Layang-layang terbang stabil!'],
 jamur:['timing','none','Tap saat jamur di tengah bidikan — dari jauh ya, jangan disentuh','Foto aman dari jauh. Jamur liar jangan dimakan!'],
 kapal:['hold','sail','Tahan: tiup layar kapal','Kapal melaju pelan di air!'],
 prisma:['drag','rainbow','Geser: belokkan cahaya jadi pelangi','Pelangi! Cahaya putih jadi warna-warni.'],
 spons:['hold','squeeze','Tahan: peras sponsnya','Airnya keluar semua!'],
 pasir:['timing','flip','Tap saat butiran habis: balik jam pasirnya','Pas! Waktu mengalir satu-satu.'],
 kipas:['tapburst','spin','Tap cepat: nyalakan kipas','Kipas berputar kencang!'],
 baterai:['hold','drip','Tahan: amati baterai bekas dari jauh','Baterai bocor ditandai untuk dibuang aman.'],
 sabun:['tapburst','bubbles','Tap berirama: tiup busa sabun','Busanya banyak dan berwarna!'],
 karet:['holdrelease','stretch','Tahan: tarik karet, lepas di zona hijau','Lepasnya pas! Karet kembali seperti semula.'],
 kunci:['alternate','shake','Tap bergantian: goyang kunci pelan-pelan','Kunci longgar, bisa ditarik keluar!'],
 tali:['tapburst','bounce','Tap berirama: lompat tali','Kamu berhasil lewat tali!'],
 cermin:['timing','none','Tap saat pantulan pas ke dinding','Pantulan pas! Cahayanya sampai ke dinding.'],
 sepatu:['alternate','none','Tap bergantian: ikat tali sepatu','Tali terikat simpul ganda!'],
 gelas:['holdrelease','tilt','Tahan: tuang pelan-pelan, lepas sebelum penuh','Tuangnya pas, tidak tumpah!'],
 penggaris:['timing','shake','Tap saat getaran pas: dengarkan bunyinya','Bunyi merambat lewat besi!'],
 magnet:['drag','magnet','Geser: dekatkan magnet ke klip besi','Klip besi menempel di magnet!'],
 lup:['hold','zoom','Tahan: fokuskan cahaya ke titik kecil','Titik panas terkumpul. Jauhkan dari kulit ya!'],
 teropong:['timing','none','Tap saat bulan di tengah bidikan','Bulan terlihat jelas dan aman diamati.'],
 gasing:['tapburst','spin','Tap cepat: putar gasingnya','Gasing berputar lama!'],
 yoyo:['tapburst','yoyo','Tap berirama: mainkan yoyo','Yoyo naik-turun dengan ritme!'],
 parasut:['drag','drift','Geser: kendalikan parasut turun pelan','Mendarat pelan dan aman!'],
 roketk:['holdrelease','launch','Tahan: pompa udara, lepas di zona hijau','Meluncur! Air pendorongnya hebat.'],
 banrenang:['hold','inflate','Tahan: tiup pelampungnya','Pelampung mengembang besar!'],
 botol:['tapburst','shake','Tap cepat berirama: kocok botolnya pelan-pelan','Gelembung kecil naik serentak. Buka jauh dari wajah ya!',.12,.06],
 sapu:['drag','tilt','Geser: sapu lantainya bersih','Lantai bersih berkilau!'],
 peluit:['hold','shake','Tahan: tiup peluitnya','Puit! Bunyinya nyaring!']};
Object.assign(MATERI,Object.fromEntries(Object.entries(PROP_MECH).map(([k,c])=>[k,mkMech(...c)])));
Object.assign(MATERI,{jamur:{help:{play:'Tahan layar: pegang jamur itu... jangan dimakan!'},
 init(){Object.assign(s,{p:'play',v:0,h:false});try{s.im=img('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -290 400 400" width="400" height="400">${(P.jamur||'').replace(/class="paper"/g,'stroke="#fff" stroke-width="3"')}</svg>`))}catch(e){s.im=null}},
 press(){if(s.p=='play')s.h=true},release(){s.h=false},tap(){},
 up(dt){if(s.p=='play'){if(s.h){s.v=Math.min(1,s.v+dt*.55);if(s.v>=1){go('sick');s.h=false;play('yow');play('creak');s.shake=10;say('PUSING… KERACUNAN!',12);burst(W*.44,G-170,14,['#9be15d','#57c84d','#ffd23f'],160)}}else s.v=Math.max(0,s.v-dt*.5)}
  else if(s.p=='sick'&&s.t>2.3)win('Jamur liar bisa beracun — jangan dipetik atau dimakan!')},
 draw(){bg(S[cur].bg);const cx=W*.44;s.focus=[W/2,G/2,W]; /* hitbox seluruh canvas — klik di mana saja */
  if(s.p=='play'){
   if(!catAct(s.h?'hold':'observe',cx,G+6,{h:240,hz:s.h?9:5,dir:1,frame:s.h?Math.floor(T*10)%4:0}))cat(cx,G,{key:'t',len:1.3,mood:s.h?'focus':'idle',arm:s.h?-.55-Math.sin(T*10)*.18:.1,rot:s.h?.06:0});
  }else{
   const sh=Math.sin(s.t*34)*Math.max(0,.5-s.t)*.08;
   if(!catAct('dizzy',cx,G+6,{h:240,hz:10,frame:Math.floor(T*12)%4,rot:sh-.18*Math.min(1,s.t)}))cat(cx,G,{key:'t',mood:s.t<.9?'pain':'dizzy',rot:sh-.22*Math.min(1,s.t),arm:.9,sy:1-Math.min(.16,s.t*.08)});
   for(let i=0;i<9;i++){const q=(s.t*1.6+i/9)%1;el(cx-62+Math.sin(i*2.1+s.t*7)*54,G-210-q*120,5+q*5,5+q*5,'#b8f28a','#3f8f2f',1.5)}
   bintang(cx-64+Math.cos(s.t*8)*46,G-236+Math.sin(s.t*8)*16,11,'#9be15d');bintang(cx+64+Math.cos(s.t*8+3.1)*46,G-236+Math.sin(s.t*8+3.1)*16,11,'#ffd23f');
   if(s.t<2)aksi('KERACUNAN!',cx,G-292,W*.7);
  }
  /* Jamur dipegang di dekat mulut saat ditahan, lalu jatuh saat keracunan. */
  const hx=cx+40,hy=G-118-Math.sin(T*3)*3;
  let mx=hx,my=hy,mrot=-.15;
  if(s.p=='sick'){const q=Math.min(1,s.t/.6);mx=hx+q*70;my=hy+q*(G-24-hy);mrot=-.15+q*1.4}
  else if(s.h){mx=cx+44+Math.sin(T*12)*5;my=G-136-Math.sin(T*12)*7}
  X.save();X.translate(mx,my);X.rotate(mrot);if(s.h){const mk=1.05;X.scale(mk,mk)}
  if(s.im&&s.im.complete&&s.im.naturalWidth)X.drawImage(s.im,-62,-86,124,124);
  else{el(0,-26,44,26,'#ef476f',INK,4);el(-14,-32,9,9,'#fff');el(16,-38,10,10,'#fff');shape('M-16-4Q0 6 16-4L20 34H-20Z','#fff4d6',INK,4)}
  X.restore();
  if(s.p=='play')bar(s.v,s.h?'Memegang jamur…':'Tahan untuk memegang','#57c84d',cx,G-252);
  else if(s.p=='sick')txt('PUSING! Jangan makan jamur liar!',W/2,G-258,24,'#b3001b')}}});
/* ---------- kapal: TARIK TALI ke dermaga — stamina, gelombang dorong balik, tali tergambar ---------- */
Object.assign(MATERI,{kapal:{help:{walk:'Kucing berjalan ke tali kapal…',play:'TAHAN untuk menarik tali kapal — lepas buat istirahat, awas gelombang!'},
 init(){Object.assign(s,{p:'walk',cx:-30,shipF:.82,stam:1,tens:0,held:false,gustT:3.2,hurtT:0,pullPh:0})},
 press(){s.held=true},release(){s.held=false},tap(){},
 up(dt){s.hurtT=Math.max(0,(s.hurtT||0)-dt);
  if(s.p=='walk'){s.cx=Math.min(W*.3,s.cx+dt*175);if(s.t%.3<dt)play('tap');if(s.cx>=W*.3){go('play');play('meow');say('Pegang talinya! Tahan layar untuk menarik',5)}return}
  if(s.p!='play')return;
  const pulling=s.held&&s.stam>0;
  if(pulling){s.stam=Math.max(0,s.stam-dt/3.2);s.tens=Math.min(1,s.tens+dt*2.4)}else{s.stam=Math.min(1,s.stam+dt*.38);s.tens=Math.max(0,s.tens-dt*1.5)}
  if(pulling&&s.tens>.15){s.shipF=Math.max(.24,s.shipF-dt*(.012+s.tens*.07));s.pullPh=(s.pullPh||0)+dt*(1.5+s.tens*2.5);if(s.t%.5<dt)play('creak')}
  s.gustT-=dt;
  if(s.gustT<=0){s.gustT=2.6+Math.random()*2.4;s.shipF=Math.min(.86,s.shipF+.022);s.hurtT=.55;s.tens=Math.max(0,s.tens-.35);play('whoosh');say('Gelombang dorong balik! Tahan talinya!',6)}
  if(s.shipF<=.245)win('Kapal sampai dermaga! Ditarik pelan-pelan, lawan gelombang.')},
 draw(){bg('#a2d2ff');const wy=G-46,sx=W*s.shipF,bobY=Math.sin(T*2.2)*7;s.focus=[(s.cx+sx)/2,G-100,Math.abs(sx-s.cx)/2+95];
  X.fillStyle='#4db8e8';X.fillRect(0,wy,W,H-wy);X.fillStyle='#8fd3f4';X.fillRect(0,wy,W,8);
  for(let i=0;i<9;i++){const wx=((i*110+T*36)%(W+120))-60;line([[wx,wy+24+(i%3)*16],[wx+44,wy+24+(i%3)*16]],'#dff6ff',5)}
  X.fillStyle='#a9744f';X.fillRect(0,wy-4,W*.2,24);line([[W*.2-6,wy-118],[W*.2-6,wy]],'#8a6a4a',7);X.fillStyle='#ef476f';X.fillRect(W*.2-6,wy-118,46,26);txt('DERMAGA',W*.1,wy-14,15);
  el(sx,wy+16,86,12,'#0002');X.save();X.translate(sx,wy+bobY-14);X.rotate(Math.sin(T*2.2)*.06-(s.tens||0)*.04);
  shape('M-84-18L84-18L58 26H-58Z','#a9744f',INK,4);shape('M0-118L62-22H0Z','#ffffff',INK,3);shape('M0-100L-52-22H0Z','#ffd6a5',INK,3);line([[30,-116],[64,-106],[30,-94]],'#ef476f',4);X.restore();
  const pawx=s.cx+54,pawy=G-116;
  X.beginPath();X.moveTo(pawx,pawy);X.quadraticCurveTo((pawx+sx-70)/2,Math.min(pawy,wy-36)+24-(s.tens||0)*8,sx-70,wy-28+bobY);X.strokeStyle='#8a6a4a';X.lineWidth=5;X.stroke();
  el(s.cx,G+4,72,10,'#0002');
  const st=s.hurtT>0?'dizzy':s.stam<=0&&s.held?'blow':s.tens>.12?'pull':s.held?'pullHard':'hold';
  if(!catAct(st,s.cx,G,{h:238,frame:st=='pull'||st=='pullHard'?Math.floor((s.pullPh||0)*4)%4:Math.floor(T*6)%4,dir:1,rot:-(s.tens||0)*.06-(st=='pull'?Math.sin((s.pullPh||0)*6.283)*.05*(s.tens||0):0)}))orang(s.cx,s.tens>.12?'focus':'idle');
  if(s.stam<.25&&s.p=='play')txt('Istirahat dulu!',s.cx+150,G-248,19);
  bar(Math.max(0,Math.min(1,1-(s.shipF-.24)/.58)),'Kapal ke dermaga','#4db8e8',s.cx,G-274)}}});

/* ---------- DEMO: panggung gag kucing, TERPISAH dari eksperimen (bukan selipan tap pertama) ---------- */
const DEMO={help:{play:'Panggung demo gag kucing — ini kartun, bukan eksperimen'},init(){Object.assign(s,{p:'play'})},press(){},release(){},tap(){},up(){},draw(){montageDraw()}};
/* ---------- mesin ---------- */
/* Adegan yang dulunya cuma gambar diam: semua sekarang punya interaksi nyata.
   Game dipilih sesuai isi adegan (lihat/jauhkan = bidik & tangkap, hindari = lompat, dll). */
const FORCE_GAME={1:'odd',2:'balance',3:'jump',4:'jump',5:'steer',8:'magnet',10:'lup',
 64:'balance',65:'pop',70:'jump',71:'steer',72:'parasut',73:'hold',76:'charge',77:'magnet',78:'domino',80:'pour'};
function pick(i){const scd=S[i];if(scd&&scd.demo)return[DEMO];
 const fg=FORCE_GAME[i];if(fg){const scx=S[i],mod=CWGAMES[fg]||MATERI[fg];
  if(mod){const title=String(scx.cap||'').replace(/^Eksperimen #\d+:\s*/,'');
   const cfg={title,obj:title.split(' ')[0],answer:title.split(' ')[0],key:fg,variant:i,target:.7,bg:scx.bg||'#bfe8ff',color:'#ef476f',lv:(scx.ls||{}).lv||'SD'};
   return[mod,fg,cfg]}}const kunci=window.CWKUNCI;window.CWKUNCI=null;const mk={'Es Batu':'esbatu','Lilin':'lilin','Gaya Hambat':'payung','Pusat Massa':'buku','Lingkaran':'lingkaran','Segitiga':'segitiga','Persegi':'persegi','Sudut Siku-siku':'siku'}[kunci];if(mk)return[MATERI[mk],mk];
 const sc0=S[i];if(sc0&&sc0.tap&&!sc0.end){try{const b0=sc0.body(),k0=Object.keys(P).find(k=>b0.includes(P[k]));if(k0&&MATERI[k0])return[MATERI[k0],k0]}catch(e){}}
 if(i==7)return[BAL];
 let g=null;try{g=window.CWpick&&window.CWpick(i)}catch(e){g=null}
 if(g&&window.CWGAMES&&window.CWGAMES[g.game])return[window.CWGAMES[g.game],g.key,g.cfg];
 const sc=S[i];if(!sc||sc.end)return null;if(i==0)return[UBI];if(i==7)return[BAL];if(i==11)return[SODA];
 const b=sc.body(),k=Object.keys(P).find(k=>b.includes(P[k]));if(!k)return null;if(MATERI[k])return[MATERI[k],k];if(OBJ[k])return[THROW,k];return k=='helm'?[BIKE,k]:k=='tangga'?[LAD,k]:[PROP,k]}
function enter(i){try{gameOn=false;const GE=document.getElementById('game');if(GE)GE.classList.remove('on');const PB=document.getElementById('playBtn');if(PB)PB.style.opacity='1';const SL=document.getElementById('scoreLbl');if(SL)SL.hidden=true}catch(e){}
 let m=null;try{m=pick(i)}catch(e){m=null}s=null;C.style.display='none';
 const stEl=document.getElementById('stage'),lpEl=document.getElementById('lpl');
 if(stEl)stEl.style.display='';if(lpEl)lpEl.style.display='';
 if(!m)return;
 try{tms.forEach(clearTimeout);ev=[];
 s={m:m[0],key:m[1],t:0,fx:[],wt:0,shake:0,word:'',cfg:m[2]||null,fresh:true};s.m.init(s.cfg||{})}catch(e){s=null;C.style.display='none';if(stEl)stEl.style.display='';if(lpEl)lpEl.style.display='';}}
function wrapText(t,x,y,max,sz){t=CWT(t);X.font=`800 ${sz}px "Baloo 2",system-ui`;let l='';for(const w of t.split(' ')){if(X.measureText(l+w).width>max){rawTxt(l.trim(),x,y,sz);y+=sz*1.25;l=''}l+=w+' '}rawTxt(l.trim(),x,y,sz)}
function ambient(){const x=W*(.5+.42*Math.sin(T*.37)),y=H*(.27+.06*Math.sin(T*1.3)),f=3+Math.abs(Math.sin(T*11))*8;
 el(x-f,y-3,f,10,'#ff8fa8',INK,2,-.4);el(x+f,y-3,f,10,'#ff8fa8',INK,2,.4);el(x,y,2.5,9,INK);
 for(let i=0;i<5;i++){const q=(T*.07+i*.21)%1;el((i*.23+.06)*W+Math.sin(T+i*2)*24,q*G,7,3.5,'#8fbf6a',null,0,T*1.4+i)}}
function step(dt){clock+=dt;
 /* Auto-lanjut: habis kartu pelajaran/tanpa menu, maju sendiri ke adegan berikut. */
 if(s&&s.p=='done'&&!s.autoAdv&&s.t>2.4&&!window.__cwDemoWon){const sh=document.getElementById('sheet');if(!(sh&&sh.style.display=='grid')){s.autoAdv=1;down=false;show(cur+1);return}}
 const msgOn=document.getElementById('msg')?.classList.contains('on');if(!s||gameOn||msgOn){if(gameOn||msgOn){C.style.display='none';const stEl=document.getElementById('stage'),lpEl=document.getElementById('lpl');if(stEl)stEl.style.display='';if(lpEl)lpEl.style.display=''}updateInstruction();return} /* game-over: canvas adegan (z5) jangan menggambar di atas kartu #msg */
 updateInstruction();
 C.style.display='block';{const stEl=document.getElementById('stage'),lpEl=document.getElementById('lpl');if(stEl)stEl.style.display='none';if(lpEl)lpEl.style.display='none'}
 const r=C.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),cw=Math.round(r.width*d),ch=Math.round(r.height*d);if(C.width!=cw||C.height!=ch){C.width=cw;C.height=ch}
 const asp=cw/ch||1.6;W=asp>1.2?500*asp:560;H=W/asp;G=H*(asp>1.2?.77:.7);
 if(!paused&&!s.fresh){if(s.beku>0){s.beku-=dt;dt=0}T+=dt;s.t+=dt;s.wt-=dt;s.shake*=Math.pow(.02,dt);CWFEEL.v*=Math.pow(.002,dt);s.m.up(dt);for(const f of s.fx){f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=(f.k=='s'?620:f.k=='u'?-40:f.k=='d'?500:0)*dt;if(f.k=='s'){f.vx*=1-dt*1.2;f.rot+=f.vr*dt;if(f.y>G-4&&f.vy>0){f.y=G-4;f.vy*=-.42;f.vx*=.72;f.vr*=.6}}}s.fx=s.fx.filter(f=>f.t>0)}
 X.setTransform(cw/W,0,0,cw/W,0,0);X.clearRect(0,0,W,H);
  const bgc=(S[cur]&&S[cur].bg)||'#bfe8ff';
  X.setTransform(1,0,0,1,0,0);X.fillStyle=bgc;X.fillRect(0,0,cw,ch);
  X.setTransform(cw/W,0,0,cw/W,0,0);
  X.save();
  if(CWFEEL.v>0.01){const cx=W/2,cy=H;X.translate(cx,cy);X.scale(1+CWFEEL.v*.05,1-CWFEEL.v*.09);X.translate(-cx,-cy)}
  X.fillStyle=bgc;X.fillRect(0,0,W,H);kamera();X.translate(Math.sin(T*70)*s.shake,Math.cos(T*55)*s.shake*.6);try{s.m.draw();if(s.m!=DEMO)ambient()}catch(e){X.fillStyle=bgc;X.fillRect(0,0,W,H)}
 /* ring fokus merah dihapus: salah sentuh kini dibalas partikel (lihat press) */
 s.fx.forEach(drawfx);X.restore();
 if(document.getElementById('sheet')?.style.display!='grid'){const a=s.at;if(a&&s.wt>0)aksi(s.word,a[0],a[1],a[2]);else if(a&&a[3])aksi(a[3],a[0],a[1],a[2]);else if(s.wt>0)aksi(s.word,W/2,G-110,190)}s.at=null;juice();if(0)wave(s.word,W/2,H*.32,Math.min(48,W/(s.word.length*.62+2))*(1+Math.max(0,s.wt-1)*1.6),'#e5484d',6);
 const csz=Math.max(16,Math.min(26,Math.round(17*W/Math.max(1,r.width))));
	 const portraitSmall=typeof matchMedia==='function'&&matchMedia('(orientation:portrait) and (max-width:720px)').matches;
	 /* Di HP instruksi utama dikelola oleh #game-instruction. Judul canvas dan
	    cloud lama sengaja disembunyikan agar tidak menimpa Menu/ID-EN. */
/* Judul canvas di atas dihapus: teksnya sering mepet/bentrok dengan teks soal & label bar */
  if(s.p=='done')guideDone();
  else{let h=s.fresh?'Ketuk untuk mulai':s.m.help[s.p];if(Array.isArray(h))h=h[s.mech];
   if(!h){const pl=s.m.help.play;h=Array.isArray(pl)?pl[s.mech]:pl}
   if(false){ /* teks instruksi HTML dihapus; canvas cloud yang menampilkan */ }
   if(h)cloud(h,W/2,Math.min(H-50,G+66),W*.86,csz,true);
   if(!portraitSmall)guide()}}
let sy0=0,t0p=0,jumpT=0,activePid=null,activeSrc=null,padCursor=[.5,.5],padPrev={};
const clamp01=v=>Math.max(0,Math.min(1,v));
function press(x,y){if(!ac)try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}ac&&ac.resume&&ac.resume();if(!s||paused)return;down=true;sy0=y*H;t0p=clock;
 s.px=x*W;s.tp=[x*W,y*H,T];if(s.fresh){s.fresh=false;s.t=0} /* 1x tap: mulai SEKALIGUS aksi pertama (tidak hangus jadi tap kosong) */
if(s.p=='done'){down=false;const sh=document.getElementById('sheet');if(sh&&sh.style.display=='grid')return;/* jangan loncati adegan saat kartu pelajaran belum muncul */if(clock-(window.__cwDoneAt||0)<1700)return;let opened=false;if(window.CWShowLesson){try{opened=CWShowLesson()}catch(e){}}if(!opened)show(cur+1);return} /* 1x tap saat done selalu lanjut: kartu pelajaran bila ada, selain itu adegan berikut */
 if(s.focus&&s.verb!=='alternate'&&s.verb!=='timing'&&!(y==0&&(x==.9||x==.1))){const dx=x*W-s.focus[0],dy=y*H-s.focus[1],R=s.focus[2]*1.25+16; /* alternate/timing: tap di mana saja sah */if(s.focus[2]<W&&dx*dx+dy*dy>R*R){burst(s.focus[0],s.focus[1],18,['#ffd23f','#ff8fa8','#ffffff','#4dd0e1'],190);play('creak');say('Sentuh bendanya dulu!',3);return}}
 try{s.m.press&&s.m.press();s.m.tap&&s.m.tap(x,x<.5?0:1,y)}catch(e){}}
function release(src){if(!down)return;if(src&&activeSrc&&src!==activeSrc)return;down=false;activeSrc=null;const pid=activePid;activePid=null;
 if(pid!=null&&C.hasPointerCapture&&C.hasPointerCapture(pid)){try{C.releasePointerCapture(pid)}catch(e){}}
 if(!s)return;try{s.m.release&&s.m.release()}catch(e){}if(s.m==BIKE&&clock-t0p<.22)BIKE.jump()}
C.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();/* TIDAK auto-fullscreen saat disentuh: fullscreen mendadak bentrok dengan gestur screenshot bawaan HP (dan mengganggu). Fullscreen hanya dari tombol layar-penuh. */if(down&&activePid!==e.pointerId)release();activePid=e.pointerId;activeSrc='pointer';try{C.setPointerCapture(e.pointerId)}catch(err){}
 const r=C.getBoundingClientRect();press((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);if(down)activePid=e.pointerId;sy0=e.clientY});
C.addEventListener('lostpointercapture',e=>{if(activePid===e.pointerId)release('pointer')});
C.addEventListener('contextmenu',e=>e.preventDefault());
document.getElementById('wrap').addEventListener('pointerdown',e=>{if(!s||e.target===C||paused)return;if(e.target.closest&&e.target.closest('button,nav,#sheet,#mn,#geoLab,#game,#msg,#quiz'))return;const r=C.getBoundingClientRect();if(!r.width)return;activeSrc='pointer';press((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)});
C.addEventListener('pointermove',e=>{if((!down&&activeSrc!=='pointer')||!s)return;if(activePid!=null&&e.pointerId!==activePid)return;if(s.m==BIKE&&sy0-e.clientY>40){sy0=e.clientY;BIKE.jump()}const r=C.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width,ny=(e.clientY-r.top)/r.height;if(s.m==SODA&&s.p=='shake'&&Math.abs(e.clientY-sy0)>16){sy0=e.clientY;SODA.kickIt(.12)}else if(s.m==THROW)THROW.drag(nx*W,ny);else if(s.m.drag)s.m.drag(nx,ny);else s.tp=[nx*W,ny*H,T]});
addEventListener('pointerup',e=>{if(activeSrc==='pointer'&&(activePid==null||e.pointerId===activePid))release('pointer')});
addEventListener('pointercancel',e=>{if(activeSrc==='pointer'&&(activePid==null||e.pointerId===activePid))release('pointer')});
addEventListener('blur',()=>{if(down&&activeSrc!=='key')release()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&down)release()});
addEventListener('keydown',e=>{if(!s||gameOn)return;const k=e.key;
 if(k=='ArrowUp'||k=='w'||k=='W'){e.preventDefault();if(s.m==BIKE)BIKE.jump();return}
 let kx=null;if(k==' '||k=='ArrowRight'||k=='d'||k=='D'||k=='Enter')kx=.9;else if(k=='ArrowLeft'||k=='a'||k=='A')kx=.1;
 if(kx!=null){e.preventDefault();if(e.repeat||down)return;activeSrc='key';press(kx,0)}});
addEventListener('keyup',e=>{if([' ','ArrowRight','ArrowLeft','Enter','a','A','d','D'].includes(e.key))release('key')});
/* Demo (tombol "?"): bot memainkan game lewat jalur press/release yang sama dengan pemain,
   jadi render-nya real dari game masing-masing. Semua tipe: tahan-lepas, tap, hold, drag,
   timing, lempar, sepeda; berhenti saat menang / popup pelajaran / menu dibuka / user klik manual. */
let demoOn=false,demoIv=null;
function demoStop(){demoOn=false;clearInterval(demoIv);demoIv=null;if(down)release();document.body.classList.remove('demo-on');const b=document.getElementById('demoBtn');if(b)b.classList.remove('on');if(s&&s.p=='done')window.__cwDemoWon=Date.now()}
function demoTick(){
  if(!demoOn)return;
  if(!s||gameOn||paused||document.getElementById('sheet')?.style.display=='grid'||document.getElementById('mn')?.style.display=='flex'||s.p=='done'){demoStop();return}
  if(s.fresh){press(.5,.45);release();return}
  const f=s.focus?[s.focus[0]/W,s.focus[1]/H]:[.5,.45],v=s.v||0,help=(s.m&&s.m.help)||{};
  if(s.m===BIKE){if(s.p=='helm'){if(!down){press(f[0],f[1]);setTimeout(()=>{if(demoOn)release()},70)}return}if(s.p=='ride'){const rk=(s.rocks||[]).find(r=>r-s.d>0&&r-s.d<120);if(!down)press(f[0],f[1]);else if(rk&&s.y<10){release();press(f[0],f[1])}}return}
  if(s.m===THROW&&s.p==='aim'){
    if(!down)press(f[0],f[1]);
    else{const pulls=[.62,.5,.74,.42,.82,.55,.68,.9,.35,1],pl=pulls[(s.tries||0)%pulls.length];THROW.drag((s.focus?s.focus[0]:W*.4)-pl*90,(s.focus?s.focus[1]:H/2)+30);release()}
    return;
  }
  if(s.cards&&s.odd!==undefined){if(!down){const q=(demoTick._odd=(demoTick._odd||0)+1)%4;press(q%2?.75:.25,q<2?.26:.76);setTimeout(()=>{if(demoOn)release()},60)}return}
  if(s.left!==undefined&&s.right!==undefined&&'turn' in s){if(!down){press(s.turn%2?.75:.25,.45);setTimeout(()=>{if(demoOn)release()},60)}return}
  if(s.m===LAD){if(!down){press(s.side?.9:.1,.5);setTimeout(()=>{if(demoOn)release()},70)}return}
  if(s.m&&s.m.drag&&s.grab!==undefined){if(!down){demoTick._telFrac=0;press(f[0],f[1])}else{const a=teleA(),b=teleB();demoTick._telFrac=Math.min(1,(demoTick._telFrac||0)+.18);const fr=demoTick._telFrac;s.m.drag((a[0]+(b[0]-a[0])*fr)/W,(a[1]+(b[1]-a[1])*fr)/H)}return}
  if(s.mech!==undefined&&s.p==='play'){if(down&&!s.held)release();if(s.mech===0){if(!down){press(f[0],f[1]);setTimeout(()=>{if(demoOn)release()},60)}return}if(s.mech===1){if(!down)press(f[0],f[1]);else if(s.v>.75)release();return}if(s.mech===2){if(!down&&Math.abs(Math.sin(s.t*2.1))<.3){press(f[0],f[1]);setTimeout(()=>{if(demoOn)release()},60)}return}return}
  let zone=null;
  if(s.m===BAL&&s.p==='blow')zone=[[.52,.82],[.58,.85],[.64,.87]][s.round]||[.64,.87];
  else if(s.verb==='holdrelease')zone=[[.56,.85],[.60,.84],[.64,.82]][s.rounds||0]||[.64,.82];
  else if(/zona hijau/.test(help.play||''))zone=('rounds' in s)?[[.56,.84],[.60,.82],[.64,.80]][s.rounds||0]||[.64,.80]:[.55,.88];
  if(zone){
    if(!s.held&&v<zone[0]-.02)press(f[0],f[1]);
    else if(s.held&&v>=zone[0]+.04)release();
    return;
  }
  if(s.verb==='drag'){if(!down)press(f[0],f[1]);s.tp=[W/2+Math.sin(T*3)*W/3,s.tp?s.tp[1]:H/2,T];return}
  if(s.verb==='timing'){
    if(s.key==='pasir'){
      const sd=sandInit(),odd=Math.round(sd.rot/Math.PI)%2!==0,topNow=odd?sd.bot:sd.top;
      if(topNow<=.3&&sd.flipT>=1&&!down){press(f[0],f[1]);setTimeout(()=>{if(demoOn)release()},60)}
      return;
    }
    const w=.45-(s.hits||0)*.05,ty=Math.max(0,(G-250)/H);
    if(Math.abs(Math.sin(T*(2.2+(s.hits||0)*.6)))<w*.85&&!down){press(f[0],ty);setTimeout(()=>{if(demoOn)release()},60)}
    return;
  }
  if(s.verb==='alternate'){if(!down){press(s.side?.9:.1,.5);setTimeout(()=>{if(demoOn)release()},70)}return}
  if(s.m===MATERI.jungkat){if(!down){press(s.side?.82:.18,.62);setTimeout(()=>{if(demoOn)release()},60)}return}
  if(s.opts&&(s.answer!==undefined||s.target!==undefined)){if(!down){const q=(demoTick._opt=(demoTick._opt||0)+1)%3;press([.17,.5,.83][q],.6);setTimeout(()=>{if(demoOn)release()},60)}return}
  if(s.word&&s.idx!==undefined){if(!down){demoTick._sp=(demoTick._sp||0)+1;press(((demoTick._sp%12)+.5)/12,.8);setTimeout(()=>{if(demoOn)release()},60)}return}
  if(s.h!==undefined&&s.tp){s.tp=[W/2+Math.sin(T*7)*W*.22,s.tp[1],T];return}
  if(s.h!==undefined||s.verb==='hold'){if(!s.h&&!s.held)press(f[0],f[1]);return}
  if(!down){press(f[0],f[1]);setTimeout(()=>{if(demoOn)release()},70)}
}
window.CWDemoToggle=btn=>{
  if(demoOn){demoStop();return}
  demoOn=true;document.body.classList.add('demo-on');if(btn)btn.classList.add('on');
  demoTick();demoIv=setInterval(demoTick,110);
};
C.addEventListener('pointerdown',()=>{if(demoOn)demoStop()},true);
/* Gamepad: A = tap/hold at focus, D-pad/left-right = side press, stick = drag while held. */
function padPress(side){
 if(side==null){const f=s.focus;const fx=f?clamp01(f[0]/W):.5,fy=f?clamp01(f[1]/H):.5;padCursor=[fx,fy];press(fx,fy)}
 else{const sx=side?.9:.1;padCursor=[sx,.5];press(sx,0)}}
function pollPad(){
 const gs=navigator.getGamepads?navigator.getGamepads():null;let gp=null;if(gs)for(const g of gs)if(g&&g.connected){gp=g;break}
 if(!gp){if(down&&activeSrc==='pad')release();padPrev={};return}
 const b=gp.buttons||[],hit=i=>!!(b[i]&&(b[i].pressed||b[i].value>.5));
 const a=hit(0)||hit(7),bl=hit(14)||hit(4),br=hit(15)||hit(5),ax=(gp.axes&&gp.axes[0])||0,ay=(gp.axes&&gp.axes[1])||0;
 if(a&&!padPrev.a){if(down&&activeSrc==='pad')release();activeSrc='pad';padPress(null)}
 if(!a&&padPrev.a&&activeSrc==='pad'){release('pad');activeSrc=null}
 if(bl&&!padPrev.bl){if(down)release();activeSrc='pad';padPress(0)}
 if(!bl&&padPrev.bl&&activeSrc==='pad'&&!a){release('pad');activeSrc=null}
 if(br&&!padPrev.br){if(down)release();activeSrc='pad';padPress(1)}
 if(!br&&padPrev.br&&activeSrc==='pad'&&!a){release('pad');activeSrc=null}
 if(down&&activeSrc==='pad'&&s&&(Math.abs(ax)>.28||Math.abs(ay)>.28)){padCursor[0]=clamp01(padCursor[0]+ax*.028);padCursor[1]=clamp01(padCursor[1]+ay*.028);
  const nx=padCursor[0],ny=padCursor[1];if(s.m==THROW)THROW.drag(nx*W,ny);else s.tp=[nx*W,ny*H,T];if(s.m.drag)s.m.drag(nx,ny)}
 padPrev={a,bl,br};
}
const base=show;show=i=>{base(i);down=false;activeSrc=null;activePid=null;enter(cur)};
enter(cur);
let last=performance.now();const loop=n=>{if(!manual){try{pollPad()}catch(e){}step(Math.min(.05,(n-last)/1000));requestAnimationFrame(loop)}last=n};requestAnimationFrame(loop);
window.CWACT={pose,X,el,line,txt,shape,grad,paw,cat,bg,bar,burst,shards,say,steam,go,win,play,img,A,TREES,sprList,sprFrames,drawSpr,drawSprDir,catAct,SPRSTATE,
 get W(){return W},get H(){return H},get G(){return G},get T(){return T},get s(){return s}};
Object.assign(window.CWACT,{UBI,BIKE,LAD,THROW,SODA,BAL,PROP});
window.ACT={play,drag:v=>THROW.drag(v),step,press,release,jump:()=>BIKE.jump(),get s(){return s},canvas:C,manual(){manual=true;log=[];clock=0},
 async audio(){const o=new OfflineAudioContext(1,Math.ceil((clock+1)*44100),44100);for(const[t,n]of log)synth(o,n,t);return Array.from((await o.startRendering()).getChannelData(0),v=>Math.max(-1,Math.min(1,v))*32767|0)}};
})();
