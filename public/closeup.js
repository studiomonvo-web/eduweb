/* Tampilan close-up + eksperimen hands-on + voiceover. Cermin tidak diubah. */
(()=>{const A=window.CWACT;if(!A||!A.MATERI)return;const X=A.X,INK='#4a3b36',PI=Math.PI;
const L=(i,e)=>window.CWLOCALE==='en'?e:i,S=()=>A.s,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const fr=()=>{const w=A.W*.8-75,k=Math.min(w/760,(A.H-115)/355);return{k,x:A.W*.2+(w-760*k)/2,y:62-30*k+Math.max(0,(A.H-115-355*k)/2)}};
const scene=(bgc,title,done,nocat)=>{A.bg(bgc||'#bfe8ff');const h=Math.min(230,A.H*.52);nocat||A.catAct(done?'win':'observe',A.W*.11,A.G,{h,hz:5,dir:1});const f=fr();X.save();X.translate(f.x,f.y);X.scale(f.k,f.k);
 X.font='800 24px "Baloo 2",system-ui';X.textAlign='center';X.textBaseline='middle';X.lineWidth=6;X.strokeStyle='#fff';X.strokeText(title,380,30);X.fillStyle=INK;X.fillText(title,380,30)};
const hand=(x,y)=>{X.save();X.translate(x,y+Math.sin(A.T*8)*4);dot(0,0,20,'#ffffff99');path([[6,8],[30,40]],INK,18);path([[6,8],[30,40]],'#ffcfa8',12);X.restore()};
const slow=d=>{const t=performance.now()/1000;if(t-(d.last||0)<1.05)return true;d.last=t;return false};
const P=(x,y)=>{const f=fr();return[(x*A.W-f.x)/f.k,(y*A.H-f.y)/f.k]};
const box=(x,y,w,h,f,r=14,lw=4)=>{X.beginPath();X.roundRect(x,y,w,h,r);X.fillStyle=f;X.fill();if(lw){X.lineWidth=lw;X.strokeStyle=INK;X.stroke()}};
const T=(t,x,y,z=18,c=INK)=>{X.font=`800 ${z}px "Baloo 2",system-ui`;X.textAlign='center';X.textBaseline='middle';if(c===INK){X.lineWidth=4;X.lineJoin='round';X.strokeStyle='#fff';X.strokeText(t,x,y)}X.fillStyle=c;X.fillText(t,x,y)};
const dot=(x,y,r,f,lw=3)=>{X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=f;X.fill();if(lw){X.lineWidth=lw;X.strokeStyle=INK;X.stroke()}};
const path=(p,c,w,close,fill)=>{if(!p.length)return;X.beginPath();p.forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));if(close)X.closePath();if(fill){X.fillStyle=fill;X.fill()}X.lineWidth=w;X.strokeStyle=c;X.lineJoin=X.lineCap='round';X.stroke()};
const say=t=>A.say(t),hit=(p,x,y,w,h)=>p[0]>=x&&p[0]<=x+w&&p[1]>=y&&p[1]<=y+h;
const R=()=>window.RASA||{tone(){},hiss(){},buzz(){},calm:()=>true};
const emit=(x,y,c,n=8,v=140,g=420,r=4)=>{const s=S();if(!s||R().calm())return;const q=s.q||(s.q=[]);for(let i=0;i<n&&q.length<160;i++){const a=Math.random()*7,k=v*(.3+Math.random());q.push({x,y,vx:Math.cos(a)*k,vy:Math.sin(a)*k-v*.5,g,c,r:r*(.5+Math.random()),l:.4+Math.random()*.4})}};
function game(o){const m={rasa:!!o.feel,help:{get play(){return L(...o.help)}},
 init(c){const s=S();Object.assign(s,{p:'play',held:false,d:{}});o.init(s.d,c||s.cfg||{})},
 tap(x,side,y){const s=S();if(s.p!='play'||!y)return;s.held=true;o.down&&o.down(s.d,P(x,y))},
 drag(x,y){const s=S();if(s.p=='play'&&s.held&&o.move)o.move(s.d,P(x,y))},
 release(){const s=S();s.held=false;s.p=='play'&&o.end&&o.end(s.d)},
 up(dt){const s=S();s.p=='play'&&o.tick&&o.tick(s.d,dt,s.held);o.feel&&o.feel(s.d,dt,s.held);
   s.q=(s.q||[]).filter(p=>(p.l-=dt)>0);for(const p of s.q){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}},
 demo(d){o.demo&&o.demo(d,m)},
 draw(){const s=S();s.focus=[A.W/2,A.G/2,A.W*3];scene(s.cfg&&s.cfg.bg,L(...o.title),s.p=='done',o.nocat);o.draw(s.d,s);for(const p of s.q||[]){X.globalAlpha=Math.min(1,p.l*3);dot(p.x,p.y,p.r,p.c,0)}X.globalAlpha=1;s.d.hand&&hand(...s.d.hand);X.restore()}};return m}
const win=(i,e)=>A.win(L(i,e));
/* ---- tali sepatu: urutan panah, lalu uji lari ---- */
const DIR=['→','↑','←','↓'],PAD=[[682,200],[636,154],[590,200],[636,246]],COL=['#ff8fa8','#ffd23f','#7bdff2','#7fd6a5'];
const rand=n=>Array.from({length:n},()=>Math.random()*4|0);
const pic=src=>{const i=new Image();i.src=(location.pathname.startsWith('/en')?'/':'')+src;return i},draw1=(i,...a)=>i.complete&&i.naturalWidth&&X.drawImage(i,...a);
const SHOE=['awal','silang','tarik','pita'].map(n=>pic('assets/objekt/sepatu/state_'+n+'.png')),WHEEL=pic('assets/ikon_lingkaran.png');
const shoe=d=>game({title:['Ikat tali sepatu','Tie the shoelaces'],help:['Tekan panah sesuai urutan, lalu uji simpulnya dengan lari.','Press the arrows in order, then test the knot by running.'],
 init(d){Object.assign(d,{seq:rand(5),i:0,step:0,knot:1,test:0,bad:0})},
 key(d,n){if(d.test>0||d.step>=3)return;if(n!==d.seq[d.i]){d.bad=.4;d.i=0;A.play('creak');say(L('Ulangi urutannya dari awal, pelan-pelan.','Start the sequence again, slowly.'));return}
  A.play('pop');if(++d.i<d.seq.length)return;d.i=0;d.step++;d.seq=rand(4+d.knot);if(d.step==3){d.test=3;say(L('Sekarang kita uji. Ayo lari!','Now let us test it. Run!'))}else say(d.step==1?L('Talinya sudah disilang. Lanjut!','Laces crossed. Keep going!'):L('Bagus, sekarang buat pita.','Great, now make the bow.'))},
 demo(d,m){if(d.test>0||slow(d))return;const n=d.seq[d.i];d.hand=PAD[n];this.key(d,n)},
 down(d,p){PAD.forEach((q,n)=>dist(p,q)<30&&this.key(d,n));d.seq.forEach((v,i)=>{const bx=380+(i-(d.seq.length-1)/2)*56;if(dist(p,[bx,352])<30)this.key(d,v)})},
 tick(d,dt){d.bad-=dt;if(d.test<=0)return;d.test-=dt;if(d.test>0)return;if(d.knot==1){d.knot=2;d.step=1;d.seq=rand(6);say(L('Simpul tunggal lepas saat lari. Coba ikat simpul ganda.','The single knot came loose. Try a double knot.'))}else win('Simpul ganda tetap kuat saat dipakai lari!','The double knot stays tied while running!')},
 feel(d,dt){const k=d.step*99+d.i;if(k!==d.k){if(d.k!==undefined){R().hiss(2500,.12,.08);R().buzz(12);emit(380,352,'#fff4d6',10)}d.k=k}
  if(d.test>0){d.ft=(d.ft||0)-dt;if(d.ft<=0){d.ft=.22;d.foot=!d.foot;R().tone(d.foot?110:90,.09,.09,'sine');emit(d.foot?150:410,285,'#d8b98a',7,90,200,6)}}},
 draw(d){const run=d.test>0,t=A.T*14;
  for(const[i,cx]of[[0,150],[1,410]]){const y=run?Math.max(0,Math.sin(t+i*PI))*-26:0,loose=run&&d.knot==1&&d.test<1.8;X.save();X.translate(cx,y);if(i)X.scale(-1,1);
   box(-52,70,56,100,'#ffcfa8',14);box(-55,128,62,50,'#fff',8);path([[-52,142],[4,142]],'#ef476f',7);
   draw1(SHOE[loose?0:d.step],-135,108,270,177);
   if(loose)for(const g of[-1,1])path([[-10,150],[g*55-10,200],[g*80+Math.sin(t/3)*8,270]],'#fff4d6',7);
   if(d.knot==2&&d.step>2)dot(-22,142,9,'#ffd23f');X.restore()}
  PAD.forEach((q,n)=>{dot(q[0],q[1],28,COL[n]);T(DIR[n],q[0],q[1],28)});
  box(40,328,680,48,d.bad>0?'#ffb3c1':'#ffd23f',24);d.seq.forEach((n,i)=>{const x=380+(i-(d.seq.length-1)/2)*56;dot(x,352,19,i<d.i?'#7fd6a5':'#fff');T(DIR[n],x,352,22)});
  T((d.knot==1?L('Percobaan 1: simpul tunggal','Trial 1: single knot'):L('Percobaan 2: simpul ganda','Trial 2: double knot')),380,68,19)}});
const sh=shoe();sh.pads=1;A.MATERI.sepatu=sh;
addEventListener('keydown',e=>{const n=['ArrowRight','ArrowUp','ArrowLeft','ArrowDown'].indexOf(e.key),s=S();if(n<0||!s||!s.m||!s.m.pads||s.p!='play'||e.repeat)return;e.preventDefault();e.stopImmediatePropagation();
 const d=s.d,q=PAD[n],f=fr();s.m.tap((f.x+q[0]*f.k)/A.W,0,(f.y+q[1]*f.k)/A.H);s.held=false},true);
/* ---- kaca pembesar: jarak, ukuran lensa, bahan ---- */
const IMG=['kertas_hitam','kertas_putih','daun_kering'].map(n=>{const i=new Image();i.src=(location.pathname.startsWith('/en')?'/':'')+'assets/lab_lup/'+n+'.png';return i});
const MAT=[['Kertas hitam','Black paper','#4b4650',1],['Kertas putih','White paper','#fff',.4],['Daun kering','Dry leaf','#c99a55',.75]];
A.MATERI.lup=game({title:['Lab kaca pembesar','Magnifying glass lab'],help:['Geser lensa naik turun, ganti lensa dan bahan. Cari titik paling panas.','Drag the lens, change lens and material. Find the hottest spot.'],
 init(d){Object.assign(d,{y:130,r:52,m:0,h:0,drag:0,done:{},ox:0,mark:[]})},
 demo(d){d.r=68;if(d.done[d.m]&&!slow(d))d.m=(d.m+1)%3;d.y+=(200-d.y)*.3;d.hand=[490,d.y+30]},
 down(d,p){[36,52,68].forEach((r,i)=>{if(hit(p,30,110+i*52,110,44)){d.r=r;d.h=0}});MAT.forEach((_,i)=>{if(hit(p,600,110+i*52,130,44)){d.m=i;d.h=0}});d.drag=p[0]>170&&p[0]<580},
 move(d,p){if(!d.drag)return;d.y=Math.max(90,Math.min(290,p[1]));const nx=Math.max(-90,Math.min(90,p[0]-380));d.h=Math.max(0,d.h-Math.abs(nx-d.ox)*.004);d.ox=nx},
 feel(d,dt){if(d.m!==d.pm){d.mark=[];d.pm=d.m}const X0=380+d.ox;d.ft=(d.ft||0)-dt;if(d.h<=.3||d.ft>0)return;d.ft=.2-d.h*.14;
  R().hiss(3500+Math.random()*4000,.05+d.h*.06,d.h*.07);const l=d.mark[d.mark.length-1];if(!l||Math.abs(l[0]-X0)>5){d.mark.push([X0,2+d.h*5]);d.mark.length>60&&d.mark.shift()}else l[1]=Math.min(12,l[1]+.5);
  if(d.h>.65){emit(X0,330,Math.random()<.5?'#ff8a1f':'#ffd23f',2,70,-120,3.5);R().buzz(4)}},
 tick(d,dt){const f=Math.max(0,1-Math.abs(330-d.y-130)/80);d.h=Math.max(0,Math.min(1,d.h+dt*(f>.8?f*MAT[d.m][3]*d.r/90:-.4)));
  if(d.h>=1&&!d.done[d.m]){d.done[d.m]=1;A.play('sparkle');const n=Object.keys(d.done).length;if(n>=2)win('Lensa besar dan warna gelap lebih cepat panas. Jangan arahkan ke kulit!','Bigger lenses and dark colours heat faster. Never aim it at skin!');else say(L('Berasap! Sekarang coba bahan lain dan bandingkan.','Smoke! Now try another material and compare.'))}},
 draw(d){const mt=MAT[d.m],spot=5+Math.abs(200-d.y)*d.r/130;dot(215,90,26,'#ffd23f');
  const im=IMG[d.m];im.complete&&im.naturalWidth&&X.drawImage(im,180,270,400,150);for(const[mx,mr]of d.mark){X.beginPath();X.ellipse(mx,338,mr,mr*.4,0,0,7);X.fillStyle='rgba(60,28,8,.7)';X.fill()}X.save();X.translate(d.ox,0);if(d.h>.3){X.beginPath();X.ellipse(380,338,(d.h-.3)*34,(d.h-.3)*12,0,0,7);X.fillStyle='rgba(40,18,6,.85)';X.fill()}path([[380-d.r,d.y],[380,330],[380+d.r,d.y]],'#ffc933',3,0,'#ffe06688');
  X.beginPath();X.ellipse(380,336,spot,Math.max(3,spot/4),0,0,7);X.fillStyle=spot<14?'#fff6a0':'#ffd23f99';X.fill();
  X.beginPath();X.ellipse(380,d.y,d.r,d.r*.3,0,0,7);X.fillStyle='#bfe8ffaa';X.fill();X.lineWidth=8;X.strokeStyle=INK;X.stroke();path([[380+d.r,d.y],[430+d.r,d.y+30]],'#a9744f',12);
  if(d.h>.6)for(let i=0;i<4;i++){const q=(A.T+i/4)%1;dot(380+Math.sin(q*9+i)*10,325-q*80,5+q*9,`rgba(130,130,130,${1-q})`,0)}
  if(d.h>=1&&d.m!==1){const w=Math.sin(A.T*23)*4;path([[368,336],[374+w,312],[380,322],[386-w,300],[393,336]],'#e8590c',3,1,'#ffb020')}
  X.restore();
  const LENS_ICO=['🔍','🔎','🔬'];
  const LENS_LBL=[['Lensa kecil','Small lens'],['Lensa sedang','Medium lens'],['Lensa besar','Big lens']];
  LENS_LBL.forEach((n,i)=>{const sel=d.r==36+i*16;box(30,110+i*52,110,44,sel?'#ffd23f':'#fff');X.font='20px serif';X.textAlign='center';X.textBaseline='middle';X.fillText(LENS_ICO[i],55,132+i*52);T(L(...n),91,132+i*52,13)});
  const MAT_ICO=['⬛','⬜','🍂'];
  MAT.forEach((m,i)=>{box(600,110+i*52,130,44,d.m==i?'#ffd23f':'#fff');X.font='20px serif';X.textAlign='center';X.textBaseline='middle';X.fillText(MAT_ICO[i],627,132+i*52);T((d.done[i]?'✓ ':'')+L(m[0],m[1]),679,132+i*52,13)});
  box(230,58,300,20,'#fff',10,3);if(d.h>0)box(230,58,300*d.h,20,'#ef476f',10,0);T(L('Panas','Heat'),565,69,15)}});
/* ---- roda: diameter vs keliling ---- */
A.MATERI.lingkaran=game({title:['Gelindingkan roda','Roll the wheel'],help:['Pilih ukuran roda, lalu geser ke kanan satu putaran penuh.','Pick a wheel size, then drag it one full turn.'],
 init(d){Object.assign(d,{D:2,x:0,log:{}})},
 demo(d){const c=2*PI*d.D*22;if(d.log[d.D]&&!slow(d)){d.D=d.D%4+1;if(d.D<2)d.D=2;d.x=0}else if(!d.log[d.D]){this.move(d,[110+Math.min(c,d.x+24),250]);d.hand=[110+d.x,312-d.D*22]}},
 down(d,p){[2,3,4].forEach((n,i)=>{const mx=180+40+i*150,wr=n*7+2,wy=52-wr-6;if(Math.hypot(p[0]-mx,p[1]-wy)<wr+8||(p[0]>mx-18&&p[0]<mx+18&&p[1]>52&&p[1]<52+36+16)){d.D=n;d.x=0}})},
 move(d,p){const r=d.D*22,c=2*PI*r;if(p[1]<120)return;d.x=Math.max(d.x,Math.min(c,p[0]-110,d.x+30));if(d.x>=c-1&&!d.log[d.D]){d.log[d.D]=1;A.play('sparkle');if(Object.keys(d.log).length>=2)win('Keliling selalu sekitar 3,14 kali diameter!','The circumference is always about 3.14 times the diameter!');else say(L('Satu putaran selesai. Coba ukuran lain.','One full turn. Try another size.'))}},
 nocat:1,
 feel(d){const n=Math.floor(d.x/44);if(n!==d.n){if(n>d.n){R().tone(360+n*45,.08,.07);R().buzz(8);emit(110+n*44,314,'#d8b98a',8,90)}d.n=n}},
 draw(d){const r=d.D*22,x=110+d.x,y=312-r;
  /* ── Pilihan diameter: ruler strip, bukan kotak ── */
  const rulerX=180,rulerY=52,rulerW=380,rulerH=36,rr2=6;
  /* Track ruler */
  X.save();
  X.fillStyle='#2d201a';X.beginPath();X.roundRect(rulerX,rulerY,rulerW,rulerH,rr2);X.fill();
  /* Tick marks tiap 10px */
  X.strokeStyle='rgba(255,245,220,.28)';X.lineWidth=1;
  for(let tx=rulerX+10;tx<rulerX+rulerW-4;tx+=10){const tall=tx%50<1;X.beginPath();X.moveTo(tx,rulerY+rulerH-(tall?16:9));X.lineTo(tx,rulerY+rulerH-3);X.stroke()}
  /* Tiga pilihan diameter sebagai titik/marker di ruler */
  [2,3,4].forEach((n,i)=>{
   const sel=d.D===n;
   const mx=rulerX+40+i*150;
   /* Garis vertikal tebal penanda posisi */
   X.strokeStyle=sel?'#ffd23f':'rgba(255,245,220,.45)';X.lineWidth=sel?3:1.5;
   X.beginPath();X.moveTo(mx,rulerY+2);X.lineTo(mx,rulerY+rulerH-2);X.stroke();
   /* Lingkaran roda mini di atas ruler */
   const wr=n*7+2,wy=rulerY-wr-6;
   X.beginPath();X.arc(mx,wy,wr,0,6.283);
   X.fillStyle=sel?'#ffd23f':'#5a3d2b';X.fill();
   X.strokeStyle=sel?'#b8860b':'rgba(255,245,220,.5)';X.lineWidth=sel?2.5:1.5;X.stroke();
   /* Jari-jari roda (3 buah) */
   X.strokeStyle=sel?'rgba(0,0,0,.35)':'rgba(255,245,220,.3)';X.lineWidth=1.2;
   for(let s2=0;s2<3;s2++){const a2=s2*2.094;X.beginPath();X.moveTo(mx,wy);X.lineTo(mx+Math.cos(a2)*wr*.75,wy+Math.sin(a2)*wr*.75);X.stroke()}
   /* Label d=n di bawah ruler */
   X.font='800 13px "Baloo 2",system-ui';X.textAlign='center';X.textBaseline='top';
   X.fillStyle=sel?'#ffd23f':'rgba(255,245,220,.55)';
   X.fillText('d='+n,mx,rulerY+rulerH+4);
  });
  X.restore();
  path([[60,316],[720,316]],INK,5);path([[110,316],[x,316]],'#ef476f',10);for(let i=0;i<=13;i++){path([[110+i*44,308],[110+i*44,324]],INK,3);T(i,110+i*44,336,12)}
  A.catAct('roll',x-r-55,316,{h:165,hz:d.x?8:2,dir:1});X.save();X.translate(x,y);X.rotate(d.x/r);draw1(WHEEL,-r,-r,r*2,r*2);X.restore();path([[x,316],[x,306]],'#ef476f',8);
  Object.keys(d.log).forEach((n,i)=>T(`d ${n}  →  K ≈ ${(n*3.14).toFixed(2)}`,200+i*190,345,18));T(L('Panjang jejak: ','Track length: ')+(d.x/44).toFixed(2),380,372,17)}});
/* ---- segitiga: tarik titik sudut ---- */
const ang=(p,i)=>{const a=p[i],b=p[(i+1)%3],c=p[(i+2)%3],u=Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(c[1]-a[1],c[0]-a[0]);return Math.abs(Math.atan2(Math.sin(u),Math.cos(u)))*180/PI};
const KIND=[['Lancip','Acute'],['Siku-siku','Right'],['Tumpul','Obtuse']];
A.MATERI.segitiga=game({title:['Bentuk segitigamu','Shape your triangle'],help:['Tarik titik sudut. Buat segitiga lancip, siku-siku, dan tumpul.','Drag the corners. Make acute, right and obtuse triangles.'],
 init(d){Object.assign(d,{p:[[180,320],[560,320],[340,120]],g:-1,got:{}})},
 demo(d){if(slow(d))return;const n=[0,1,2].find(k=>!d.got[k]);if(n===undefined)return;d.p=[[180,320],[560,320],[[340,80],[180,120],[80,200]][n]];d.hand=d.p[2];this.end(d)},
 down(d,p){d.g=d.p.findIndex(q=>dist(p,q)<36)},
 move(d,p){if(d.g>=0)d.p[d.g]=[Math.max(40,Math.min(560,Math.round(p[0]/20)*20)),Math.max(80,Math.min(360,Math.round(p[1]/20)*20))]},
 end(d){const a=[0,1,2].map(i=>ang(d.p,i)),m=Math.max(...a);if(Math.min(...a)<12)return;const k=Math.abs(m-90)<4?1:m<90?0:2;if(!d.got[k]){d.got[k]=1;A.play('sparkle');say(L('Ketemu segitiga '+KIND[k][0]+'. Jumlah sudutnya tetap 180 derajat.','You made a '+KIND[k][1]+' triangle. The angles still add to 180 degrees.'))}if(Object.keys(d.got).length>=3)win('Bentuk apa pun, jumlah sudut segitiga 180 derajat!','Any triangle adds up to 180 degrees!')},
 feel(d){const k=d.p.join();if(k!==d.k){if(d.k){const q=d.p[Math.max(0,d.g)];R().tone(300+ang(d.p,Math.max(0,d.g))*4,.05,.05);R().buzz(5);emit(q[0],q[1],'#ffe7b0',4,80)}d.k=k}},
 draw(d){path(d.p,'#c9803a',24,1,'#ffe7b0');path(d.p,'#ffe7b0',7,1);let from=PI;[0,1,2].forEach(i=>{const q=d.p[i],u=d.p[(i+1)%3],v=d.p[(i+2)%3],a1=Math.atan2(u[1]-q[1],u[0]-q[0]),a2=Math.atan2(v[1]-q[1],v[0]-q[0]),w=ang(d.p,i)*PI/180,ccw=Math.sin(a2-a1)<0;
   for(const[cx,cy,s0,s1,rr]of[[q[0],q[1],ccw?a2:a1,ccw?a1:a2,44],[80,340,from,from+w,62]]){X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,rr,s0,s1);X.closePath();X.fillStyle=COL[i];X.fill();X.lineWidth=3;X.strokeStyle=INK;X.stroke()}from+=w});[0,1,2].forEach(i=>{if(Math.round(ang(d.p,i))!==90)return;const q=d.p[i],u=[1,2].map(j=>{const b=d.p[(i+j)%3],l=dist(q,b);return[(b[0]-q[0])/l*48,(b[1]-q[1])/l*48]});path([[q[0]+u[0][0],q[1]+u[0][1]],[q[0]+u[0][0]+u[1][0],q[1]+u[0][1]+u[1][1]],[q[0]+u[1][0],q[1]+u[1][1]]],INK,4)});const a=[0,1,2].map(i=>Math.round(ang(d.p,i)));a[2]=180-a[0]-a[1];d.p.forEach((q,i)=>{dot(q[0],q[1],22,COL[i+1]);T(a[i]+'°',q[0],q[1],14)});
  T(a.join('° + ')+'° = 180°',310,66,19);KIND.forEach((k,i)=>{box(600,110+i*60,130,46,d.got[i]?'#7fd6a5':'#fff');T((d.got[i]?'✓ ':'')+L(...k),665,133+i*60,16)})}});
/* ---- persegi: bangun luas target ---- */
A.MATERI.persegi=game({title:['Bangun persegi','Build a square'],help:['Tarik pojok kuning sampai luasnya sesuai misi.','Drag the yellow corner to reach the target area.'],
 init(d){Object.assign(d,{n:1,t:0,g:0})},
 demo(d){if(slow(d))return;d.n=[3,5,6][d.t];d.hand=[180+d.n*40,90+d.n*40];this.end(d)},
 down(d,p){d.g=dist(p,[180+d.n*40,90+d.n*40])<40},
 move(d,p){if(d.g)d.n=Math.max(1,Math.min(7,Math.round((p[0]+p[1]-270)/80)))},
 end(d){if(d.n*d.n!=[9,25,36][d.t])return;A.play('sparkle');if(++d.t>=3){d.t=2;win('Luas persegi adalah sisi kali sisi!','Area of a square is side times side!')}else say(L('Pas! Misi berikutnya.','Correct! Next mission.'))},
 feel(d){if(d.n!==d.pn){if(d.pn){R().tone(220+d.n*90,.1,.08,'square');R().buzz(10);for(let i=0;i<Math.max(d.n,d.pn);i++){emit(200+i*40,90+d.n*40,'#a9623a',3,90);emit(180+d.n*40,110+i*40,'#a9623a',3,90)}}d.pn=d.n}},
 draw(d){for(let i=0;i<7;i++)for(let j=0;j<7;j++){const x=180+i*40,y=90+j*40,on=i<d.n&&j<d.n;box(x+1,y+1,38,38,on?'#8a4b2a':'#fff1cf',6,2);if(on){box(x+7,y+7,26,26,'#a9623a',4,0);path([[x+11,y+13],[x+22,y+11]],'#d99a6c',4)}}dot(180+d.n*40,90+d.n*40,17,'#ffd23f');
  T(L('Misi: luas ','Target area ')+[9,25,36][d.t],610,150,24);T(`${d.n} × ${d.n} = ${d.n*d.n}`,610,210,30)}});
/* ---- siku: putar lengan ---- */
const AIMS=[[90,'siku-siku','right'],[45,'lancip 45°','acute 45°'],[135,'tumpul 135°','obtuse 135°'],[180,'lurus','straight']];
A.MATERI.siku=game({title:['Buka sudutnya','Open the angle'],help:['Putar sampul merah sampai sudutnya sesuai misi, lalu lepas.','Turn the red cover to match the target, then let go.'],
 init(d){Object.assign(d,{a:20,t:0})},
 demo(d){if(slow(d))return;d.a=AIMS[d.t][0];d.hand=[380+Math.cos(d.a*PI/180)*210,320-Math.sin(d.a*PI/180)*210];this.end(d)},
 move(d,p){d.a=Math.max(0,Math.min(180,Math.round(Math.atan2(320-p[1],p[0]-380)*36/PI)*5))},
 end(d){if(d.a!==AIMS[d.t][0])return;A.play('sparkle');if(++d.t>=4){d.t=3;win('Sudut siku-siku 90 derajat, lurus 180 derajat!','A right angle is 90 degrees, a straight one 180!')}else say(L('Tepat! Lanjut ke sudut berikutnya.','Exactly! On to the next angle.'))},
 feel(d){if(d.a!==d.pa){if(d.pa!==undefined){const big=d.a%45===0;R().tone(big?880:240+d.a*3,big?.14:.03,big?.09:.04);R().buzz(big?18:3);const r=d.a*PI/180;big&&emit(380+Math.cos(r)*210,320-Math.sin(r)*210,'#ffd23f',14)}d.pa=d.a}},
 draw(d){const r=d.a*PI/180,e=[380+Math.cos(r)*210,320-Math.sin(r)*210];X.beginPath();X.moveTo(380,320);X.arc(380,320,80,-r,0);X.fillStyle='#ffd23f';X.fill();box(372,318,250,30,'#fff',6);box(372,342,258,14,'#4db8e8',6);X.save();X.translate(380,320);X.rotate(-r);box(-6,-14,236,22,'#ef476f',8);box(60,-10,90,10,'#ffd23f',4,2);X.restore();dot(...e,20,'#ffd23f');
  T(d.a+'°',310,290,30);T(L('Misi: sudut ','Target: ')+L(AIMS[d.t][1],AIMS[d.t][2]),180,90,22)}});
/* ---- pengganti kartu 3 pilihan: gambar bentuk / eja nama benda ---- */
const poly=(n,r=120,a=-PI/2)=>Array.from({length:n},(_,i)=>[380+Math.cos(a+i*2*PI/n)*r,215+Math.sin(a+i*2*PI/n)*r]);
const SHP={'lingkaran':poly(12),'segitiga':poly(3,140),'persegi':poly(4,135,-3*PI/4),'persegi panjang':[[230,135],[530,135],[530,295],[230,295]],'segi lima':poly(5),'segi enam':poly(6),'segi delapan':poly(8),
 'bintang':poly(10).map((p,i)=>i%2?[380+(p[0]-380)*.45,215+(p[1]-215)*.45]:p),'belah ketupat':[[380,90],[470,215],[380,340],[290,215]],'hati':[[380,160],[440,105],[500,150],[470,240],[380,330],[290,240],[260,150],[320,105]],'setengah lingkaran':poly(12,140,PI).slice(0,7)};
function build(shadow){return game({title:shadow?['Jiplak bayangannya','Trace the shadow']:['Bikin sendiri','Make it yourself'],help:['Tarik garis melewati titik bernomor, atau ketuk huruf berurutan.','Draw through the numbered dots, or tap the letters in order.'],
 init(d,c){const names=Object.keys(SHP);let a=String(c.answer||c.obj||'').toLowerCase();if(shadow||!a)a=names[((c.variant||0)*2+1)%names.length];d.name=a;d.pts=SHP[a];d.i=0;
  if(!d.pts){d.w=a.replace(/[^a-z]/g,'').slice(0,9).toUpperCase();d.l=[...d.w].map((ch,i)=>({ch,o:(i*5+3)%11})).sort((x,y)=>x.o-y.o)}},
 demo(d){if(slow(d))return;if(d.pts){d.hand=d.pts[d.i%d.pts.length];return this.go(d,d.hand)}const i=d.l.findIndex(t=>!t.u&&t.ch===d.w[d.i]);if(i<0)return;d.hand=[380+(i-(d.l.length-1)/2)*74,290];this.down(d,d.hand)},
 go(d,p){if(!d.pts)return;const n=d.pts.length;if(dist(p,d.pts[d.i%n])<30){d.i++;A.play('pop');if(d.i>n)win('Bentuknya jadi! Kamu menggambarnya sendiri.','Shape complete! You drew it yourself.')}},
 down(d,p){if(d.pts)return this.go(d,p);d.l.forEach((t,i)=>{if(!t.u&&dist(p,[380+(i-(d.l.length-1)/2)*74,290])<34){if(t.ch===d.w[d.i]){t.u=1;d.i++;A.play('pop');if(d.i>=d.w.length)win('Ejaannya benar!','You spelled it right!')}else{A.play('creak');say(L('Belum, cari huruf berikutnya.','Not yet, find the next letter.'))}}})},
 move(d,p){this.go(d,p)},
 feel(d){if(d.i!==d.pi){if(d.pi!==undefined&&d.i){const q=d.pts?d.pts[(d.i-1)%d.pts.length]:[380+(d.i-1-(d.w.length-1)/2)*60,204];R().tone(380+d.i*55,.16,.08);R().buzz(12);emit(q[0],q[1],'#ffd23f',14,170)}d.pi=d.i}},
 draw(d){if(d.pts){const n=d.pts.length;if(shadow)path(d.pts,'#8a7f8a',3,1,'#8a7f8a66');const done=Array.from({length:d.i},(_,i)=>d.pts[i%n]);path(done,'#c9304f',11);path(done,'#ff8fa8',4);
    d.pts.forEach((q,i)=>{const R=i==d.i%n?25+Math.sin(A.T*8)*3:19;path(Array.from({length:10},(_,k)=>{const a=-PI/2+k*PI/5,m=k%2?R*.55:R;return[q[0]+Math.cos(a)*m,q[1]+Math.sin(a)*m]}),INK,3,1,i<d.i?'#7fd6a5':i==d.i%n?'#ffd23f':'#fff');T(i+1,q[0],q[1],14)});if(d.i&&d.i<=n){const q=done[done.length-1];dot(q[0]+30,q[1]+22,17,'#ef476f');for(let k=-1;k<2;k++)path([[q[0]+18,q[1]+22+k*7],[q[0]+42,q[1]+16+k*7]],'#ff8fa8',3)}T(shadow?L('Bentuk apa ini?','What shape is this?'):d.name,120,80,22)}
  else{T(L('Eja nama benda ini','Spell this object'),380,90,22);T(d.name,380,135,16,'#9b8f8f');[...d.w].forEach((ch,i)=>{const x=380+(i-(d.w.length-1)/2)*60;box(x-25,175,50,56,'#fff');if(i<d.i)T(ch,x,204,30)});
    d.l.forEach((t,i)=>{if(!t.u){const x=380+(i-(d.l.length-1)/2)*74;dot(x,290,32,'#ffd23f');T(t.ch,x,292,28)}})}}})}
if(window.CWGAMES){CWGAMES.match=build(false);CWGAMES.shadow=build(true)}

/* ---- papan aksi juicy untuk level yang tadinya cuma ketuk-ketuk ---- */
const STAT={baterai:['Amankan baterai bocor','Secure the leaking battery'],kunci:['Longgarkan kunci','Loosen the key'],weker:['Matikan weker','Stop the alarm clock'],kipas:['Nyalakan kipas','Power up the fan'],sabun:['Bikin busa','Make bubbles'],gasing:['Putar gasing','Spin the top'],yoyo:['Mainkan yoyo','Play the yo-yo'],botol:['Kocok botol','Shake the bottle'],sapu:['Sapu lantai','Sweep the floor'],peluit:['Tiup peluit','Blow the whistle'],kincir:['Putar kincir','Spin the pinwheel'],tali:['Lompat tali','Jump rope']};
function board(){const m={pads:1,help:{get play(){return L('Tekan panah sesuai urutan. Makin beruntun, makin tinggi skornya!','Press the arrows in order. Longer streaks score more!')}},
 init(){const s=S(),k=s.key;Object.assign(s,{p:'play',held:false,d:{seq:rand(4),i:0,r:0,sc:0,c:0,t:0,j:0,bad:0,fx:[]}});
  let im=new Image();const svg=window.CWP&&window.CWP[k];im.onerror=()=>{im.onerror=null;if(svg)im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -290 400 400" width="400" height="400">${svg.replace(/class="paper"/g,'stroke="#4a3b36" stroke-width="5"')}</svg>`)};im.src='assets/objekt/'+k+'/state_diam.png';s.d.im=im},
 key(d,n){if(d.r>=3)return;if(n!==d.seq[d.i]){d.c=0;d.i=0;d.bad=.35;A.play('creak');return}
  d.c++;d.sc+=100+d.c*10;d.j=1;A.play('pop');for(let i=0;i<10;i++){const a=i*.628;d.fx.push({x:300,y:190,vx:Math.cos(a)*260,vy:Math.sin(a)*260,l:.6,c:COL[i%4]})}
  if(++d.i<d.seq.length)return;d.i=0;d.r++;A.play('sparkle');d.fx.push({x:300,y:110,vx:0,vy:-40,l:1.2,t:L(['MANTAP!','KEREN!','JUARA!'][d.r-1],['NICE!','GREAT!','AWESOME!'][d.r-1])});
  if(d.r>=3)win('Berhasil! Kamu teliti mengikuti urutan.','Done! You followed every step carefully.');else{d.seq=rand(4+d.r);say(L('Mantap! Ronde berikutnya.','Great! Next round.'))}},
 tap(x,side,y){const s=S();if(s.p!='play'||!y)return;const p=P(x,y),d=s.d;PAD.forEach((q,n)=>dist(p,q)<30&&m.key(d,n));d.seq.forEach((v,i)=>{const bx=380+(i-(d.seq.length-1)/2)*56;if(dist(p,[bx,342])<30)m.key(d,v)})},
 demo(d){if(slow(d))return;m.key(d,d.seq[d.i])},
 release(){},up(dt){const d=S().d;if(S().p=='play')d.t+=dt;d.j=Math.max(0,d.j-dt*4);d.bad-=dt;d.fx=d.fx.filter(f=>(f.l-=dt)>0);d.fx.forEach(f=>{f.x+=f.vx*dt;f.y+=f.vy*dt})},
 draw(){const s=S(),d=s.d;s.focus=[A.W/2,A.G/2,A.W*3];const n=STAT[s.key];scene(s.cfg&&s.cfg.bg,(s.cfg&&s.cfg.title)||(n?L(...n):L('Ayo beraksi','Action time')),s.p=='done');
  T(L('Waktu ','Time ')+Math.floor(d.t)+'s',110,70,18);T(L('Skor ','Score ')+d.sc,400,70,20);if(d.c>2)T('Combo x'+d.c,400,96,18,'#d6336c');
  X.save();X.translate(300,195);X.rotate(Math.sin(A.T*3)*.04+d.j*.18*(d.c%2?1:-1));X.scale(1+d.j*.2,1-d.j*.1);if(d.im.complete&&d.im.naturalWidth){const h=200*d.im.naturalHeight/d.im.naturalWidth||200;X.drawImage(d.im,-100,-h/2,200,h)}else dot(0,0,70,'#7bdff2',5);X.restore();
  PAD.forEach((q,i)=>{dot(q[0],q[1]+5,28,INK,0);dot(q[0],q[1],28,COL[i]);T(DIR[i],q[0],q[1],28)});
  box(40,314,680,56,d.bad>0?'#ffb3c1':'#ffd23f',28);d.seq.forEach((v,i)=>{const x=380+(i-(d.seq.length-1)/2)*56,cur=i==d.i;dot(x,342,cur?23+Math.sin(A.T*9)*2:19,i<d.i?'#7fd6a5':'#fff');T(DIR[v],x,342,22)});
  d.fx.forEach(p=>p.t?T(p.t,p.x,p.y,42,'#d6336c'):dot(p.x,p.y,8*p.l+2,p.c,2));X.restore()}};return m}
const B=board();Object.keys(STAT).forEach(k=>A.MATERI[k]=B);if(A.PROP){Object.assign(A.PROP,B);delete A.PROP.drag}
})();
