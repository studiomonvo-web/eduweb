/* juice.js: rasa main tambahan. Tidak mengubah layout/desain: hanya efek sementara. */
(()=>{
const C=['#ef476f','#ff8a3d','#ffd23f','#7fd6a5','#4dd0e1','#6aa8ff','#b39ddb'];
const en=()=>/^en/.test(document.documentElement.lang)||location.pathname.includes('/en');
const ALL=window.CWCATPOSES||[];
window.CWHAPPY=ALL.filter(p=>!/cry|angry|shock|scared|sneeze|dizzy|storm|stuck|slip|dazed|gasp|yawn|sleepy|shrug|tangled|sad|hot_day/i.test(p[0]));
const cache={},img=n=>cache[n]||(cache[n]=Object.assign(new Image(),{src:(document.querySelector('script[src*="juice.js"]').src.replace(/juice\.js.*$/,''))+'assets/'+(n.includes('.gif')?n:n+'.png')}));
const ok=i=>i.complete&&i.naturalWidth;
const cat=(x,n,px,py,h,rot=0,flip=false)=>{const i=img(n);if(!ok(i))return;const w=h*i.width/i.height;x.save();x.translate(px,py);x.rotate(rot);if(flip)x.scale(-1,1);x.drawImage(i,-w/2,-h*.85,w,h);x.restore()};
const muted=()=>window.CWACT&&CWACT.isMute&&CWACT.isMute();

/* Tombol koleksi kucing di sebelah ID/EN: isinya cuma gambar kucing + angka x/20,
   style sama tombol bahasa (#langSw). Klik = tampilkan toast kucing terakhir. */
const dexLoad=()=>{try{return JSON.parse(localStorage.getItem('cw_catdex'))||[]}catch(e){return[]}};
let catDexBtn=null,lastCat=null;
function catDexUI(p){
 if(!ALL.length)return;
 if(!catDexBtn){
  catDexBtn=document.createElement('button');catDexBtn.id='catDexBtn';catDexBtn.type='button';
  catDexBtn.innerHTML='<img alt=""><span></span>';
  const st=document.createElement('style');st.id='catDexStyle';
  st.textContent='#langSw button#catDexBtn{display:inline-flex;align-items:center;gap:4px;padding:2px 9px 2px 3px;min-width:0}'
   +'#catDexBtn img{height:22px;width:auto;display:block}'
   +'#catDexBtn.pop{animation:catDexPop .45s ease}'
   +'@keyframes catDexPop{35%{transform:scale(1.22)}}'
   +'@media(max-width:560px){#catDexBtn img{height:18px}#langSw button#catDexBtn{padding:2px 7px 2px 2px;gap:3px}}';
  document.head.appendChild(st);
  catDexBtn.addEventListener('pointerdown',e=>e.stopPropagation());
  catDexBtn.onclick=e=>{e.preventDefault();e.stopPropagation();
   const dex=dexLoad(),pose=lastCat||ALL.find(q=>q[0]===dex[dex.length-1]);
   if(pose){const i=img(pose[2]),show=()=>add({k:'toast',img:pose[2],a:en()?'Cat collection':'Koleksi kucing',b:dex.length+'/'+ALL.length+(en()?' collected':' terkumpul'),life:2.5});ok(i)?show():i.onload=show}
   else if(ALL[0])add({k:'toast',img:ALL[0][2],a:en()?'No cats yet':'Belum ada kucing',b:en()?'Win a game first!':'Menang dulu ya!',life:2.5})};
  const mount=()=>{const sw=document.getElementById('langSw');if(!sw)return false;sw.insertBefore(catDexBtn,sw.firstChild);return true};
  if(!mount()){const mo=new MutationObserver(()=>{if(mount())mo.disconnect()});mo.observe(document.documentElement,{childList:true,subtree:true})}
 }
 const dex=dexLoad(),pose=p||ALL.find(q=>q[0]===dex[dex.length-1])||ALL[0];
 if(pose){lastCat=pose;catDexBtn.querySelector('img').src=img(pose[2]).src}
 catDexBtn.querySelector('span').textContent=dex.length+'/'+ALL.length;
 catDexBtn.title=(en()?'Cat collection: ':'Koleksi kucing: ')+dex.length+'/'+ALL.length;
 catDexBtn.setAttribute('aria-label',(en()?'Cat collection: ':'Koleksi kucing: ')+dex.length+'/'+ALL.length);
}
if(ALL.length)catDexUI();
const note=()=>{};

/* Misi pelangi: kucing menggambar pelangi warna demi warna mengikuti geseran. */
let lastBand=0;
function rainbow(x,v,px,py,T,W){
 const R=Math.min(170,W*.24),cx=Math.min(W-R-24,px+150),cy=py+70,n=5,p=v*n,cur=Math.min(n-1,p|0),f=v>=1?1:p-cur;
 x.save();x.lineCap=x.lineJoin='round';
 for(let i=0;i<=cur;i++){const k=i<cur?1:f;if(k<=0)continue;x.beginPath();x.arc(cx,cy,R-i*15,Math.PI,Math.PI*(1+k));x.strokeStyle=C[i];x.lineWidth=13;x.stroke()}
 const a=Math.PI*(1+f),r=R-cur*15,tx=cx+Math.cos(a)*r,ty=cy+Math.sin(a)*r;
 if(v<1){for(let i=0;i<5;i++){const q=(T*1.6+i/5)%1;x.fillStyle=C[cur];x.globalAlpha=1-q;x.beginPath();x.arc(tx+Math.cos(i*2.4)*q*28,ty+Math.sin(i*2.4)*q*28,4*(1-q)+1,0,7);x.fill()}x.globalAlpha=1;
  cat(x,'Cat_137_Giant_Pencil',tx,ty+8,96,Math.sin(T*14)*.07)}
 else cat(x,'Cat_83_Trophy_Winner',cx,cy-R+8+Math.sin(T*5)*5,100);
 x.font='800 18px "Baloo 2",system-ui';x.textAlign='center';x.lineWidth=5;x.strokeStyle='#4a3b36';x.fillStyle='#fff';
 const t=v>=1?(en()?'Rainbow complete!':'Pelangi selesai!'):(en()?'Cat mission: colour ':'Misi kucing: warna ')+(cur+1)+'/'+n;
 x.strokeText(t,cx,cy-R-92);x.fillText(t,cx,cy-R-92);x.restore();
 const band=v>=1?n:cur;if(band>lastBand)note(520*Math.pow(1.122,band),0,.2);lastBand=band;
}

/* Lapisan efek di atas layar, tidak menangkap sentuhan. */
const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99999';
document.body.appendChild(cv);const g=cv.getContext('2d');
	const lowPower=!!(window.__CW_LOWPOWER||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||(navigator.connection&&navigator.connection.saveData));
	const fit=()=>{const d=lowPower?1:Math.min(2,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;g.setTransform(d,0,0,d,0,0)};fit();addEventListener('resize',fit);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Twinkle ambient langka: debu cahaya melayang, bukan hujan partikel. */
if(0)setInterval(()=>{for(let i=0;i<3;i++)add({k:'spark',x:40+Math.random()*(innerWidth-80),y:40+Math.random()*(innerHeight-80),sz:5+Math.random()*8,rot:Math.random()*3,life:.7+Math.random()*.5,col:['#ffffff','#ffd9ec','#fff3b0'][i%3]})},2800);
let fx=[],run=false,last=0;
const add=o=>{if(calm&&o.k!='toast')return;o.t=0;fx.push(o);if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}};
function tick(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;g.clearRect(0,0,innerWidth,innerHeight);
 fx=fx.filter(o=>(o.t+=dt)<o.life);
 for(const o of fx){const q=o.t/o.life;g.save();g.lineJoin='round';g.globalAlpha=Math.min(1,(1-q)*3);
  if(o.k=='paw'){g.translate(o.x,o.y);g.rotate(o.a+Math.PI/2);g.fillStyle=['#ff8fa8','#ffb3c4','#ef6a8a'][C.indexOf(o.c)%3];for(const [a,b,r] of [[0,3,6],[-7,-5,3],[0,-8,3],[7,-5,3]]){g.beginPath();g.arc(a,b,r,0,7);g.fill()}}
  else if(o.k=='ring'){g.strokeStyle=o.c;g.lineWidth=4*(1-q);g.beginPath();g.arc(o.x,o.y,8+q*34,0,7);g.stroke()}
  else if(o.k=='bit'){g.translate(o.x+o.vx*o.t,o.y+o.vy*o.t+450*o.t*o.t);g.rotate(o.t*o.s);g.fillStyle=o.c;g.fillRect(-4,-7,8,14)}
  else if(o.k=='text'){g.font='800 '+(o.sz*(1+Math.max(0,.15-o.t)*3))+'px "Baloo 2",system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#4a3b36';g.fillStyle=o.c;g.strokeText(o.s,o.x,o.y-q*40);g.fillText(o.s,o.x,o.y-q*40)}
  else if(o.k=='spark'){const sc=Math.sin(Math.min(1,q)*Math.PI),r=o.sz*sc;if(r>0.5){g.translate(o.x,o.y);g.rotate(o.rot+q*1.2);g.fillStyle=o.col||'#ffffff';g.beginPath();for(let i=0;i<8;i++){const rr2=i%2?r*.3:r,aa=i*Math.PI/4;i?g.lineTo(Math.cos(aa)*rr2,Math.sin(aa)*rr2):g.moveTo(Math.cos(aa)*rr2,Math.sin(aa)*rr2)}g.closePath();g.fill()}}
   else if(o.k=='paint'){const P=o.p,m=Math.max(2,Math.ceil(P.length*Math.min(1,o.t/1.3)));g.lineCap=g.lineJoin='round';g.lineWidth=5;
   C.forEach((c,i)=>{g.strokeStyle=c;g.beginPath();for(let j=0;j<m&&j<P.length;j++)g[j?'lineTo':'moveTo'](P[j][0],P[j][1]+(i-3)*5);g.stroke()});
   const e=P[Math.min(P.length,m)-1],b=P[Math.max(0,m-4)];if(o.t<1.5)cat(g,'Cat_52_Sprint_Dash',e[0],e[1]-6,92,0,e[0]<b[0])}
  else if(o.k=='toast'){const up=Math.min(1,o.t*5,(o.life-o.t)*5),w=Math.min(208,innerWidth-24),X0=12,y=innerHeight-up*68;g.globalAlpha=up;
   g.save();g.translate(X0+w/2,y+27);g.rotate(-.018);const hw=w/2,hh=27;
    const P=[[-hw+12,-hh+1.5],[0,-hh-1],[hw-12,-hh+2],[hw+1,-hh+16],[hw-1.5,0],[hw+1.5,hh-16],[hw-12,hh-1.5],[0,hh+2],[-hw+12,hh-1],[-hw-1.5,hh-16],[-hw+1,0],[-hw-1,-hh+16]];
    const paper=()=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
    g.save();g.translate(3,5);paper();g.fillStyle='rgba(58,32,48,.16)';g.fill();g.restore();
    g.beginPath();g.moveTo(-hw+36,hh-3);g.lineTo(-hw+48,hh+10);g.lineTo(-hw+60,hh-3);g.closePath();g.fillStyle='#fff8e6';g.fill();g.lineWidth=3;g.strokeStyle='#3a2030';g.stroke();
    paper();g.fillStyle='#fff8e6';g.fill();g.lineWidth=3;g.strokeStyle='#3a2030';g.stroke();
    g.fillStyle='rgba(255,179,196,.85)';
    g.save();g.translate(-hw+22,-hh+2);g.rotate(-.55);g.fillRect(-21,-5,42,11);g.restore();
    g.save();g.translate(hw-22,-hh+2);g.rotate(.55);g.fillRect(-21,-5,42,11);g.restore();
    cat(g,o.img,-hw+33,20,46);
   g.fillStyle='#3a2030';g.font='800 16px "Baloo 2",system-ui';g.textBaseline='middle';g.fillText(o.a,-hw+64,2);g.restore()}
  g.restore()}
 if(fx.length)requestAnimationFrame(tick);else{run=false;g.clearRect(0,0,innerWidth,innerHeight)}}

/* Jejak cakar pelangi, combo ketukan, dan misi "gambar pelangi" di dalam area permainan. */
let path=null,len=0,step=0,ci=0,combo=0,tapAt=0,paintAt=-1e4;
const inGame=e=>e.target&&e.target.tagName=='CANVAS';
addEventListener('pointerdown',e=>{if(!inGame(e))return;const x=e.clientX,y=e.clientY,now=performance.now();path=[[x,y]];len=step=0;
 combo=now-tapAt<450?combo+1:1;tapAt=now;
 if(0){note(440*Math.pow(1.06,Math.min(combo,18)));add({k:'text',s:'x'+combo,x,y:y-30,c:C[combo%7],sz:22,life:.6})}},true);
/* Ledakan sparkle kecil tiap tombol DOM ditekan. */
addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest&&e.target.closest('button');if(!b)return;const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;for(let i=0;i<6;i++)add({k:'spark',x:cx+(Math.random()-.5)*r.width*.9,y:cy+(Math.random()-.5)*r.height*.9,sz:5+Math.random()*7,rot:Math.random()*3,life:.5+Math.random()*.3,col:C[i%3]})},true);
addEventListener('pointermove',e=>{if(!path)return;const x=e.clientX,y=e.clientY,[a,b]=path[path.length-1],d=Math.hypot(x-a,y-b);if(d<6)return;path.push([x,y]);len+=d;step+=d;if(path.length>160)path.shift();
 if(step>30){step=0;add({k:'paw',x,y,a:Math.atan2(y-b,x-a),c:C[ci++%7],life:.7})}},true);
const end=()=>{const now=performance.now();if(path&&len>320&&now-paintAt>7000){paintAt=now;add({k:'paint',p:path,life:2.2});[0,1,2,3,4].forEach(i=>note(523*Math.pow(1.122,i),i*.09))}path=null};
addEventListener('pointerup',end,true);addEventListener('pointercancel',end,true);

/* Menang: confetti + koleksi kucing baru dari semua variasi. */
let winAt=-1e4;
function win(){const now=performance.now();if(now-winAt<1500)return;winAt=now;

 if(!ALL.length)return;const dex=dexLoad();
 const rest=ALL.filter(p=>!dex.includes(p[0])),p=(rest.length?rest:ALL)[Math.random()*(rest.length||ALL.length)|0];
 if(rest.length){dex.push(p[0]);try{localStorage.setItem('cw_catdex',JSON.stringify(dex))}catch(e){}}
 catDexUI(p);if(catDexBtn){catDexBtn.classList.remove('pop');void catDexBtn.offsetWidth;catDexBtn.classList.add('pop')}
 }
window.CWJUICE={rainbow,win,cat};
})();

/* Mekanik bersama: target cakar emas + sorakan tiap tahap. Berlaku di semua game pada mesin utama. */
(()=>{
const J=window.CWJUICE,A=()=>window.CWACT;
const kind=s=>window.CWGAMES&&s.m===CWGAMES.blow&&/balon/i.test((s.cfg||{}).title+' '+(s.cfg||{}).obj)?'tap':['tapburst','alternate','drag'].includes(s.verb)?s.verb:(window.CWGAMES&&s.m===CWGAMES.tap?'tap':'');
const st=s=>s.jz||(s.jz={t:null,next:.5,side:1,streak:0,stage:0,count:0,pop:null});
const EN={'Kena!':'Hit!','Ayo, sepertiga!':'One third!','Dikit lagi!':'Almost there!','Mantap!':'Great!','Keren!':'Cool!','Lanjut!':'Keep going!'};
const pop=(z,text,x,y)=>z.pop={text:/\/en/.test(location.pathname)||/^en/.test(document.documentElement.lang)?EN[text]||text:text,x,y,t:0};
function collect(s,z,k){const t=z.t;z.t=null;z.next=.45;z.streak++;s.v+=k=='tap'?.06*(s.goal||1):.08;
 if(k=='alternate'){s.n+=1}if(k!='tap')s.v=Math.min(1,s.v);
 A().burst(t.x,t.y,14,['#ffd23f','#ff8fa8','#7fd6a5','#fff'],200);A().play('boing');pop(z,(z.streak>1?'Combo x'+z.streak:'Kena!'),t.x,t.y-40)}
J.hit=()=>{};
J.game=(X,s,T,W,H,dt)=>{J.splashes&&J.splashes(X,dt);if(!s||s.p!='play'||s.fresh)return;const z=st(s),k=kind(s);
 const f=s.focus&&s.focus[2]<W?s.focus:[W/2,H*.58,110];
 if(0){if(!z.t&&(z.next-=dt)<=0){z.side*=-1;const r=Math.min(f[2],130);
   z.t=k=='drag'?{x:f[0]+z.side*(r+50),y:f[1],age:0}:{x:f[0]+(k=='alternate'?z.side:Math.random()*2-1)*r*.6,y:f[1]+(Math.random()-.5)*r*.7,age:0}}
  const t=z.t;if(t){t.age+=dt;const R=26+Math.sin(T*8)*3;
   X.save();X.translate(t.x,t.y);X.fillStyle='#ff8fa8';X.strokeStyle='#3a2030';X.lineWidth=3;
   if(/balon/i.test((s.cfg||{}).title+' '+(s.cfg||{}).obj)){X.beginPath();X.ellipse(0,0,R*.85,R*1.05,0,0,7);X.fill();X.stroke();X.beginPath();X.moveTo(0,R);X.quadraticCurveTo(10,R+16,0,R+30);X.stroke()}
   else for(const [a,b,r] of [[0,6,13],[-15,-9,6],[0,-15,6],[15,-9,6]]){X.beginPath();X.arc(a,b,r*R/26,0,7);X.fill();X.stroke()}
   X.beginPath();X.arc(0,0,R+10,-1.57,-1.57+6.28*Math.max(0,1-t.age/2.4));X.strokeStyle='#fff8e6';X.lineWidth=4;X.stroke();X.restore();
   if(k=='drag'&&s.tp&&Math.hypot(s.tp[0]-t.x,s.tp[1]-t.y)<52)collect(s,z,k);else if(t.age>2.4){z.t=null;z.next=.3;z.streak=0}}
  const stage=Math.floor(Math.min(.99,s.v/(s.goal||1))*3);
  if(stage>z.stage){z.stage=stage;pop(z,stage==1?'Ayo, sepertiga!':'Dikit lagi!',f[0],f[1]-110);z.cheer=1.2}}
 else{const c=s.hits||s.rounds||s.n||0;if(c>z.count&&c<13){pop(z,['Mantap!','Keren!','Lanjut!'][c%3],f[0],f[1]-110);z.cheer=1;A().burst(f[0],f[1],16,['#ffd23f','#ff8fa8','#4dd0e1','#7fd6a5'],210)}z.count=c}
 if(z.cheer>0){z.cheer-=dt;J.cat(X,'Cat_81_Cheerleader_Pompoms',Math.max(70,f[0]-170),H*.82-Math.abs(Math.sin(T*9))*26,110)}
 const p=z.pop;if(p&&(p.t+=dt)<.9){X.save();X.globalAlpha=Math.min(1,(.9-p.t)*4);X.font='800 26px "Baloo 2",system-ui';X.textAlign='center';X.lineJoin='round';X.lineWidth=6;X.strokeStyle='#4a3b36';X.fillStyle='#fff8e6';X.strokeText(p.text,p.x,p.y-p.t*30);X.fillText(p.text,p.x,p.y-p.t*30);X.restore()}};
})();

/* Bentuk sesuai judul, kucing penggambar, dan balon interaktif. */
addEventListener('DOMContentLoaded',()=>{
const J=window.CWJUICE,G=window.CWGAMES;if(!G)return;
const RB=['#ef476f','#ff8a3d','#ffd23f','#7fd6a5','#4dd0e1','#b39ddb'],A=()=>window.CWACT;
const title=s=>[s.cfg&&s.cfg.title,s.cfg&&s.cfg.obj,s.cfg&&s.cfg.answer].join(' ');
const NAMES=['Setengah Lingkaran','Persegi Panjang','Belah Ketupat','Segi Delapan','Segi Enam','Segi Lima','Segitiga','Persegi','Lingkaran','Bintang','Hati'];
const shapeOf=s=>NAMES.find(n=>title(s).toLowerCase().includes(n.toLowerCase()));
function pts(n){const poly=(k,r=1)=>Array.from({length:k},(_,i)=>{const a=-1.5708+i*6.2832/k,q=typeof r=='function'?r(i):r;return[Math.cos(a)*q,Math.sin(a)*q]});
 let v=n=='Bintang'?poly(10,i=>i%2?.45:1):n=='Segitiga'?poly(3):n=='Segi Lima'?poly(5):n=='Segi Enam'?poly(6):n=='Segi Delapan'?poly(8):n=='Belah Ketupat'?[[0,-1],[.65,0],[0,1],[-.65,0]]:n=='Persegi'?[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]]:n=='Persegi Panjang'?[[-1.25,-.7],[1.25,-.7],[1.25,.7],[-1.25,.7]]:n=='Lingkaran'?poly(36):n=='Setengah Lingkaran'?Array.from({length:19},(_,i)=>[Math.cos(3.1416+i*3.1416/18),Math.sin(3.1416+i*3.1416/18)+.4]):
 Array.from({length:36},(_,i)=>{const t=i*6.2832/36;return[Math.sin(t)**3,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16]});
 const out=[];v.forEach((a,i)=>{const b=v[(i+1)%v.length],m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*9);for(let k=0;k<m;k++)out.push([a[0]+(b[0]-a[0])*k/m,a[1]+(b[1]-a[1])*k/m])});out.push(out[0]);return out}
const path=(X,p,cx,cy,r)=>{X.beginPath();p.forEach(([x,y],i)=>X[i?'lineTo':'moveTo'](cx+x*r,cy+y*r))};

const T=G.trace;
if(T){const o={...T};
 const geo=s=>{const W=A().W,H=A().H;return{W,H,cx:W*.54,cy:H*.53,r:Math.min(H*.26,W*.2),p:s.sp||(s.sp=pts(s.sn))}};
 const move=(s,x,y)=>{const g=geo(s);let moved=0;while(s.i<g.p.length&&moved<6){const [a,b]=g.p[s.i];if(Math.hypot(x*g.W-g.cx-a*g.r,y*g.H-g.cy-b*g.r)>46)break;s.i++;moved++}
  if(moved){s.prog=s.v=s.i/g.p.length;if(s.i%6<moved)A().play('tap');if(s.i>=g.p.length)A().win(s.sn+' selesai digambar!')}};
 T.init=function(c){o.init.call(this,c);const s=A().s;s.sn=shapeOf({cfg:c||s.cfg});s.i=0;s.sp=null};
 T.tap=function(x,side,y){const s=A().s;if(!s.sn)return o.tap.call(this,x,side,y);if(s.p=='play')move(s,x,y)};
 T.drag=function(x,y){const s=A().s;if(!s.sn)return o.drag.call(this,x,y);if(s.p=='play'&&s.dragging)move(s,x,y)};
 T.draw=function(){const s=A().s;if(!s.sn)return o.draw.call(this);const {cx,cy,r,p}=geo(s),X=A().X;A().bg('#e0f7fa');s.focus=null;
  X.save();X.lineCap=X.lineJoin='round';X.setLineDash([2,16]);X.lineWidth=8;X.strokeStyle='#3a2030';path(X,p,cx,cy,r);X.stroke();X.setLineDash([]);X.lineWidth=14;
  for(let i=1;i<s.i;i++){X.strokeStyle=RB[(i/p.length*6)|0];X.beginPath();X.moveTo(cx+p[i-1][0]*r,cy+p[i-1][1]*r);X.lineTo(cx+p[i][0]*r,cy+p[i][1]*r);X.stroke()}
  const [a,b]=p[Math.min(s.i,p.length-1)],x=cx+a*r,y=cy+b*r;X.beginPath();X.arc(x,y,13+Math.sin(A().T*7)*3,0,7);X.fillStyle='#ff8fa8';X.fill();X.lineWidth=3;X.strokeStyle='#3a2030';X.stroke();
  J.cat(X,'Cat_137_Giant_Pencil',x+26,y+4,96,Math.sin(A().T*12)*(s.dragging?.09:.02));X.restore();
  A().txt('Gambar '+s.sn+': ikuti titik merah muda',cx,cy-r*1.28-14,20,'#3a2030')}}

for(const [k,dx,dy] of [['tap',.68,170],['blow',.7,155]]){const m=G[k];if(!m)continue;const draw=m.draw;
 m.draw=function(){const s=A().s,X=A().X,W=A().W,H=A().H,Gd=A().G,v=Math.min(1,s.v/(s.goal||1));
  if(k=='blow'&&/balon/i.test(title(s))){A().bg('#bfe8ff');const done=s.p=='done',x=W*.5,y=Gd-(done?Math.min(170,s.t*110):v*24),n=done?'Cat_45_Balloon_Lift':v<.34?'Cat_157_Balloon_A_Blow':'Cat_158_Balloon_B_Big';
   J.cat(X,n,x+Math.sin(A().T*2)*8,y,200+v*90,s.held?Math.sin(A().T*25)*.03*v:0);A().bar(v,'Tiup',RB[0],x,Gd-330);return}
  draw.call(this);const n=shapeOf(s);if(!n)return;const cx=W*dx,cy=Gd-dy;
  X.save();X.translate(cx,cy);X.rotate(k=='tap'?A().T*v*5:Math.sin(A().T*3)*.1);X.lineJoin='round';path(X,pts(n),0,0,70+v*14);X.fillStyle=RB[Math.min(5,v*6|0)];X.fill();X.lineWidth=5;X.strokeStyle='#3a2030';X.stroke();X.restore()}}
});

/* Coding: blok menempel sendiri ke tumpukan terdekat. */
window.CWMAGNET=(C,x,y)=>{let best=null,d=90;for(const st of C.children){const r=st.getBoundingClientRect(),q=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(q<d){d=q;best=st}}return best};

/* Sprite awan, gelembung, dan air dengan volume (cahaya, bayangan, tepi lembut). */
(()=>{
const J=window.CWJUICE,cache={},TAU=6.2832;
function cloudSprite(body,shade,v){const key=body+shade+v;if(cache[key])return cache[key];
 const c=document.createElement('canvas');c.width=440;c.height=240;const x=c.getContext('2d');let n=v*97+13;const r=()=>(n=(n*75+74)%65537)/65537;
 const P=[];for(let i=0;i<11;i++){const t=i/10,h=Math.sin(t*3.1416);P.push([70+t*300+(r()-.5)*18,165-h*(38+r()*42),28+h*30+r()*14])}
 for(let i=0;i<8;i++)P.push([95+i*36,168+r()*5,27+r()*8]);
 x.fillStyle=body;P.forEach(([a,b,R])=>{x.beginPath();x.arc(a,b,R,0,TAU);x.fill()});
 x.globalCompositeOperation='source-atop';
 P.forEach(([a,b,R])=>{const g=x.createRadialGradient(a-R*.35,b-R*.45,R*.1,a,b,R*1.05);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(255,255,255,.25)');g.addColorStop(.86,'rgba(255,255,255,0)');g.addColorStop(1,shade+'55');x.fillStyle=g;x.beginPath();x.arc(a,b,R,0,TAU);x.fill()});
 const g=x.createLinearGradient(0,105,0,205);g.addColorStop(0,shade+'00');g.addColorStop(1,shade+'cc');x.fillStyle=g;x.fillRect(0,0,440,240);
 const out=document.createElement('canvas');out.width=440;out.height=240;const o=out.getContext('2d');o.filter='blur(1.6px)';o.drawImage(c,0,0);return cache[key]=out}
J.cloud=(x,cx,cy,sc,puffs,alpha,body,shade)=>{let l=1e9,r=-1e9;puffs.forEach(([dx,,rx])=>{l=Math.min(l,dx-rx);r=Math.max(r,dx+rx)});
 const w=(r-l)*sc*1.25,h=w*240/440;x.save();x.globalAlpha=alpha;x.drawImage(cloudSprite(body||'#ffffff',shade||'#7ab8d4',(puffs.length+Math.round(Math.abs(l)))%5),cx+(l+r)/2*sc-w/2,cy-h*.62,w,h);x.restore()};

J.bubble=(x,cx,cy,R,k=1,seed=0)=>{const one=(a,b,r)=>{x.save();x.translate(a,b);x.scale(k,1);
  const g=x.createRadialGradient(-r*.2,-r*.25,r*.1,0,0,r);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.7,'rgba(190,235,255,.28)');g.addColorStop(.9,'rgba(160,210,255,.65)');g.addColorStop(1,'rgba(255,255,255,.95)');
  x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.lineCap='round';x.lineWidth=Math.max(1,r*.09);
  [['rgba(255,143,168,.8)',.2,1.5],['rgba(179,157,219,.8)',2.2,3.3],['rgba(127,214,165,.8)',4,4.8]].forEach(([c,s,e])=>{x.strokeStyle=c;x.beginPath();x.arc(0,0,r*.86,s+seed,e+seed);x.stroke()});
  x.fillStyle='#fff';x.beginPath();x.ellipse(-r*.36,-r*.42,r*.26,r*.15,-.7,0,TAU);x.fill();x.beginPath();x.arc(r*.38,r*.4,r*.08,0,TAU);x.fill();x.restore()};
 one(cx,cy,R);if(R>9){one(cx+R*.85,cy+R*.45,R*.38);one(cx-R*.8,cy+R*.62,R*.27)}};

const water=(x,r)=>{const g=x.createLinearGradient(0,-r*2,0,r);g.addColorStop(0,'#e8fbff');g.addColorStop(.55,'#7bdff2');g.addColorStop(1,'#2ba6cf');return g};
J.drop=(x,f,a)=>{const r=f.r*1.15,len=1+Math.min(1.6,Math.hypot(f.vx,f.vy)/220);x.save();x.translate(f.x,f.y);x.rotate(Math.atan2(f.vy,f.vx)-1.5708);x.globalAlpha=Math.min(1,a*1.6);
 x.fillStyle=water(x,r);x.beginPath();x.moveTo(0,-r*len*1.5);x.bezierCurveTo(r*.3,-r*len*.6,r,-r*.4,r,0);x.arc(0,0,r,0,3.1416);x.bezierCurveTo(-r,-r*.4,-r*.3,-r*len*.6,0,-r*len*1.5);x.fill();
 x.fillStyle='#ffffffdd';x.beginPath();x.ellipse(-r*.35,-r*.1,r*.22,r*.42,.3,0,TAU);x.fill();x.restore()};

const SP=[];J.splash=()=>{};
J.splashes=(X,dt)=>{for(let i=SP.length-1;i>=0;i--){const s=SP[i];s.t+=dt;const q=s.t/.7;if(q>=1){SP.splice(i,1);continue}
 const h=Math.sin(Math.min(1,q*1.25)*3.1416)*70,w=28+q*55;X.save();X.translate(s.x,s.y);X.globalAlpha=1-q*q;
 X.strokeStyle='#bfeeff';for(let k=0;k<3;k++){X.lineWidth=4*(1-q);X.beginPath();X.ellipse(0,4,w*(1+k*.45),(w*(1+k*.45))*.2,0,0,TAU);X.stroke()}
 X.fillStyle=water(X,h*.6+1);X.beginPath();X.moveTo(-w,2);const tips=[.5,.95,.65,1.15,.6,.9,.45];
 tips.forEach((m,k)=>{const a=-w+(k+.5)*w*2/7,lean=a*.55;X.quadraticCurveTo(a-w/10,-h*.18,a+lean*q,-h*m);X.quadraticCurveTo(a+w/12,-h*.18,a+w/7,-h*.12)});
 X.quadraticCurveTo(w,0,w,2);X.quadraticCurveTo(0,w*.4,-w,2);X.fill();
 tips.forEach((m,k)=>{const a=(-w+(k+.5)*w*2/7)*(1+q*.9);X.beginPath();X.arc(a,-h*m-10-q*14,4.5*(1-q)+1,0,TAU);X.fill()});X.restore()}};
})();
