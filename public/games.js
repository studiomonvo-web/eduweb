/* Cat Ways — perpustakaan mini-game untuk menu 50 eksperimen per jenjang.
   Dipakai lewat window.CWGAME_CFG yang dipasang menu.js sebelum show().
   Semua game memakai kanvas + helper dari action.js (window.CWACT). */
(()=>{
const A=window.CWACT; if(!A)return;
const X=A.X, INK='#4a3b36';
const ST=()=>A.s, CFG=()=>A.s.cfg||{};
const W=()=>A.W, H=()=>A.H, G=()=>A.G, T=()=>A.T;
let CP=null;
const kc=(x,g,o)=>{CP=[x,g,o]};
const bg=c=>A.bg(c||CFG().bg||'#bfe8ff');
const col=()=>CFG().color||'#ef476f';
const obj=()=>CFG().obj||'benda';
const win=t=>A.win(t||'Hebat!');
const say=(t,sh=0)=>A.say(t,sh);
const play=n=>A.play(n);
const go=p=>A.go(p);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const rr=(x,y,w,h,r,f,st=INK,lw=3)=>{const P=(dx,dy)=>`M${x+dx-w/2+r} ${y+dy-h/2}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
 if(w<320&&h<200&&w>24&&h>24){const d=window.CW25&&CW25.sunk&&CW25.sunk(x,y,w,h)?5:0;A.shape(P(9,12),'#00000022',null,0);for(let k=7;k>d;k-=2){A.shape(P(k*.6,k),f,st,lw);A.shape(P(k*.6,k),'#00000055',null,0)}A.shape(P(d*.6,d),f,st,lw)}else A.shape(P(0,0),f,st,lw)};
const star=(x,y,r,f='#ffd23f')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*q)+' '+(y+Math.sin(a)*q)}A.shape(d+'Z',f,INK,2.5)};
const fish=(x,y,s=1)=>{X.save();X.translate(x,y);X.scale(s,s);A.shape('M-22 0Q-8-16 12-10L26 0L12 10Q-8 16-22 0Z','#7bdff2',INK,3);A.el(-8,-3,3,3,INK);X.restore()};
const rock=(x,y,s=1)=>{const im=A.img&&A.img('assets/objekt/batu/state.png');if(im&&im.complete&&im.naturalWidth){const w=64*s,h=46*s;X.save();X.translate(x,y);X.drawImage(im,-w/2,-h+10*s,w,h);X.restore();return}A.shape(`M${x-22*s} ${y+10*s}l${4*s}-${16*s} ${10*s}-${9*s} ${6*s}-${6*s} ${14*s} ${3*s}l${8*s} ${13*s}l${-4*s} ${9*s}Z`,'#8d8a96',INK,3);A.shape(`M${x-18*s} ${y-6*s}l${10*s}-${9*s} ${8*s} ${6*s}l${-8*s} ${9*s}Z`,'#b3b0ba',null);A.shape(`M${x+8*s} ${y-3*s}l${14*s} ${5*s}l${-3*s} ${11*s}l${-12*s} ${-4*s}Z`,'#6d6a76',null);A.line([[x-8*s,y-2*s],[x-2*s,y+5*s],[x+3*s,y+3*s]],'#4a3b36',2)};
const card=(x,y,w,h,f,label,fs=14)=>{rr(x,y,w,h,10,f);if(label)A.txt(label,x,y+fs*.36,fs,'rgb(58,43,54)')};

/* 1. TIUP — tahan pelan-pelan, isi bar sampai target. */
const BLOW={
 help:{play:'Tahan layar untuk meniup pelan-pelan, ikuti napas'},
 init(c){Object.assign(ST(),{p:'play',v:0,held:false,puff:0,goal:Math.max(.6,c.target||1)})},
 press(){const s=ST();if(s.p=='play')s.held=true},
 release(){ST().held=false},
 tap(){const s=ST();if(s.p!='play')return;s.v=Math.min(1.25,s.v+.05);s.puff=.24;play('blow')},
 up(dt){const s=ST();s.puff-=dt;if(s.p=='play'&&s.held){s.v=Math.min(1.25,s.v+dt*.3);s.puff=.16}if(s.p=='play'&&s.v>=s.goal)win('Tiupan pas! '+obj()+' aman.')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.7,oy=g-155,v=Math.min(1.25,s.v/(s.goal||1));bg();
  kc(cx,g,{key:'h',mood:s.held?'blow':s.v>s.goal*.78?'happy':'focus',arm:-1.25});
  if(/balon/i.test(obj())){A.el(ox,oy,22+52*v,24+58*v,'#ef476f',INK,4);A.el(ox-10,oy-24,8,10,'#fff8');A.line([[ox,oy+24+58*v],[ox,oy+80+58*v]],INK,3)}
  else if(/lilin/i.test(obj())){A.el(ox,oy+54,17,48,'#fff4d6',INK,3);const f=6+8*(1-Math.min(1,v));A.el(ox,oy-4,6,f,'#ffb703','#e8590c',2);if(v>.7)A.steam(ox,oy-12,2)}
  else if(/sabun|busa/i.test(obj())){for(let i=0;i<6;i++)A.sabun(ox+Math.sin(T()*1.4+i)*34,oy+Math.cos(T()*1.1+i)*30,9+i*2.8)}
  else if(/ubi/i.test(obj())){A.el(ox,oy+10,42,34,'#e8b07a',INK,4);A.el(ox-8,oy+4,7,6,'#a8584a',null,0);A.steam(ox,oy-20,2)}
  else if(/payung/i.test(obj())){X.save();X.translate(ox,oy+20);X.rotate((1-Math.min(1,v))*(.6+Math.sin(T()*9)*.12));A.line([[0,-50],[0,62],[-14,70]],INK,6);A.shape('M-72-20Q0-112 72-20Q48-36 24-20Q0-36-24-20Q-48-36-72-20Z','#ef476f',INK,4);X.restore()}
  else {const a=T()*4;for(let i=0;i<4;i++){const q=a+i*1.57;A.line([[ox,oy],[ox+Math.cos(q)*54,oy+Math.sin(q)*54]],i%2?'#ffd23f':'#ef476f',12)}A.el(ox,oy,9,9,'#fff',INK,2)}
  if(s.puff>0)for(let i=0;i<3;i++)A.el(cx+62+i*24,g-168+i*7,11,9,'#ffffffaa');
  A.bar(s.v/(s.goal||1),'Tiupan',col(),cx,g-265)}};

/* 2. KOCOK — tap/geser sampai penuh, lalu buka. */
const SHAKE={
 help:{shake:'Ketuk pelan-pelan untuk menggoyang lembut',open:'Ketuk untuk membuka'},
 init(c){Object.assign(ST(),{p:'shake',v:0,kick:0,a:.2,goal:Math.max(.7,c.target||1)})},
 tap(){const s=ST();if(s.p=='shake'){s.v+=.06;s.kick=.2;play('tap')}else if(s.p=='open'){go('spray');play('hiss');say('PSSSHH!',10)}},
 up(dt){const s=ST();s.kick-=dt;if(s.p=='shake'&&s.v>=s.goal){go('open');play('creak')}if(s.p=='spray'&&s.t>1.5)win('Soda siap dibuka!')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.68,oy=g-135;bg();
  kc(cx,g,{key:'t',mood:s.p=='spray'?'pain':s.p=='open'?'shock':s.p=='done'?'happy':s.hurt>0?'dizzy':'focus',arm:s.p=='spray'?-.5:.1,rot:s.kick>0?Math.sin(T()*30)*.04:0});
  X.save();X.translate(ox,oy);X.rotate(s.p=='spray'?-.55:s.kick>0?Math.sin(T()*34)*.22:0);
  A.shape('M-24-58H24L29 46a10 10 0 0 1-10 10H-19a10 10 0 0 1-10-10Z','#ef476f',INK,4);
  A.el(0,-60,22,5,'#d7dee3',INK,2);A.shape('M-24-16Q0-6 24-16L24 6Q0 16-24 6Z','#ffd23f',null);A.txt('SODA',0,22,11);X.restore();
  if(s.p=='spray')for(let i=0;i<40;i++){const q=(s.t*2+i/40)%1,px=ox+Math.sin(i*2.3)*40*q,py=oy-60-(G()-100)*q-Math.sin(q*3.14)*(60+i%4*10);A.el(px,py,3+i%4,4+i%5,'#e9fbffdd','#7cc4e0',1)}
  A.bar(s.v/(s.goal||1),'Gelembung',col(),cx,g-265)}};

/* 3. SEIRAMA NAPAS — ketukan pelan-pelan memutar kincir/gasing/roket. */
const TAP={
 help:{play:'Ketuk seirama napas — tidak usah cepat'},
 init(c){Object.assign(ST(),{p:'play',v:0,goal:Math.max(.6,c.target||1)})},
 tap(){const s=ST();if(s.p!='play')return;if(T()-(s.lt||-9)<.34)return;s.lt=T();s.v+=.15;play('tap')},
 up(dt){const s=ST();if(s.p!='play')return;if(s.v>=s.goal)win('Muter terus!')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.68,oy=g-170,v=Math.min(1,s.v/(s.goal||1));bg();
  kc(cx,g,{key:'h',mood:s.v>s.goal*.8?'happy':'focus',arm:-1.05});
  if(/roket/i.test(obj())){const rim=A.img&&A.img('assets/sp_roket.png');if(rim&&rim.complete&&rim.naturalWidth){const rh=150,rw=rh*(rim.width/rim.height);X.save();X.translate(ox,oy+25);X.rotate(Math.sin(T()*v*10)*.04);X.drawImage(rim,-rw/2,-rh/2,rw,rh);X.restore();if(v>.08)A.line([[ox,oy+95],[ox,oy+100+v*36]],'#ffb703',7)}else{A.shape(`M${ox-26} ${oy+70}Q${ox} ${oy-50} ${ox+26} ${oy+70}Z`,'#fff',INK,4);A.shape(`M${ox-26} ${oy+70}Q${ox} ${oy-50} ${ox+26} ${oy+70}Z`,'#ef476f',null);A.el(ox,oy+10,10,10,'#7fd0ff',INK,3);A.line([[ox,oy+70],[ox,oy+100]],'#ffb703',8)}}
  else if(/gasing/i.test(obj())){X.save();X.translate(ox,oy+30);X.rotate(T()*v*18);A.shape('M-54-30Q0-4 54-30L12 44Q0 58-12 44Z','#ef476f',INK,4);A.el(0,-30,54,16,'#ffd23f',INK,3);X.restore()}
  else {const a=T()*v*16;for(let i=0;i<6;i++){const q=a+i*1.047;A.line([[ox,oy],[ox+Math.cos(q)*66,oy+Math.sin(q)*66]],i%2?'#ffd23f':'#7bdff2',14)}A.el(ox,oy,14,14,'#fff',INK,3)}
  for(let i=0;i<4;i++){const q=(T()*1.3+i/4)%1;A.el(cx+50+q*70,g-140-q*70,4,4,'#fff8')}
  A.bar(s.v/(s.goal||1),'Tenaga',col(),cx,g-265)}};

/* 4. TAHAN — tahan sampai jarum di zona hijau, lalu lepas. */
const HOLD={
 help:{play:'Tahan layar sampai bola masuk di antara dua garis hijau, lalu lepas!'},
 init(){Object.assign(ST(),{p:'play',v:0,held:false,rounds:0})},
 press(){const s=ST();if(s.p=='play')s.held=true},
 release(){const s=ST();if(s.p!='play'||!s.held)return;s.held=false;const hz=[.50,.90];
  if(s.v>=hz[0]&&s.v<=hz[1]){play('bell');win('Pas! Lepas di zona hijau.')}
  else{const kurang=s.v<hz[0];s.v=0;play('tap');say(kurang?'Belum sampai garis hijau — tahan lagi ya':'Kelewat jauh — lepas tepat di antara dua garis hijau')}},
 up(dt){const s=ST();if(s.p!='play')return;if(s.held)s.v=Math.min(1,s.v+dt*.45);else s.v=Math.max(0,s.v-dt*.6)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32;bg();
  kc(cx,g,{key:'t',mood:s.p=='done'?'happy':s.held?'focus':'idle',arm:s.held?-1.15:.1,rot:s.held?-.08:0,sy:s.held?1-s.v*.06:1});
  const hz=[.50,.90];
  const tx0=w*.47,tx1=w*.84,ty=g-150,tw=tx1-tx0,bx=tx0+s.v*tw;
  const inZ=s.held&&s.v>=hz[0]&&s.v<=hz[1];
  /* tali dari cakar kucing ke bola */
  A.line([[cx+50,g-120],[bx,ty]],'#ef476f',7);A.line([[cx+50,g-120],[bx,ty]],'#fff',2);
  /* lintasan bola */
  rr((tx0+tx1)/2,ty,tw,20,10,'#fff8e8',INK,3);
  /* zona hijau di antara dua garis hijau */
  X.save();X.fillStyle='#2fa45a44';X.beginPath();X.roundRect(tx0+hz[0]*tw,ty-12,(hz[1]-hz[0])*tw,24,8);X.fill();X.restore();
  A.line([[tx0+hz[0]*tw,ty-26],[tx0+hz[0]*tw,ty+26]],'#2fa45a',7);
  A.line([[tx0+hz[1]*tw,ty-26],[tx0+hz[1]*tw,ty+26]],'#2fa45a',7);
  s.focus=[bx,ty,70];
  if(inZ)A.el(bx,ty,24+3*Math.sin(T()*10),24+3*Math.sin(T()*10),'#2fa45a33','#2fa45a',3);
  A.el(bx,ty,15+s.v*3,15+s.v*3,inZ?'#2fa45a':'#ffd23f',INK,3);
  A.el(bx-6-s.v*2,ty-6-s.v*2,4,4,'#ffffff',null,0);
  /* status di atas lintasan (tidak tertutup kucing) */
  
  A.txt(inZ?'LEPAS sekarang!':(s.held?'Tahan terus…':(s.v>0?'Tahan lagi…':'Tekan & tahan')),tx0+tw/2,ty+48,17,inZ?'#1d7a3a':'#3a2b35');
  }};

/* 5. WAKTU — tap saat jarum di zona hijau. */
const TIMING={
 help:{play:'Tap saat jarum di zona hijau!'},
 init(){Object.assign(ST(),{p:'play',v:0,hits:0})},
  tap(x,side,py){const s=ST();if(s.p!='play')return;if(Math.abs((py||0)-(G()-250)/H())>.1){say('Tap jarumnya di atas!',4);return}const q=Math.sin(T()*(1.4+s.hits*.35));if(Math.abs(q)<.5-s.hits*.06){s.hits++;play('boing');win('Tepat! Jarum pas di zona hijau.')}else{play('tap');say('Belum pas — tunggu jarumnya pelan-pelan')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,y=g-250,q=Math.sin(T()*(1.4+(s.hits||0)*.35));s.focus=[w*.68,y,Math.max(115,w*.17)];bg();
  kc(cx,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const zw=.5-(s.hits||0)*.06;A.ruler(w*.68,y,w*.36,(q+1)/2,'#ef476f',(1-zw)/2,(1+zw)/2);A.txt('Tap saat jarum di hijau',w*.68,y-34,19,'#3a2b35');
  ;
  ;
  }};

/* 6. ARAH — geser kiri/kanan menangkap benda baik, hindari batu. */
const STEER={
 help:{play:'Geser pelan-pelan: tangkap yang baik, lewati batu'},
 init(c){Object.assign(ST(),{p:'play',x:W()/2,items:[],spawn:.4,score:0,bad:0,goal:6,got:0})},
 drag(px){const s=ST();if(s.p=='play')s.x=clamp(px*W(),70,W()-70)},
 tap(x){const s=ST();if(s.p=='play')s.x=clamp(x*W(),70,W()-70)},
 up(dt){const s=ST();if(s.p!='play')return;s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.spawn-=dt;if(s.spawn<=0){s.spawn=1.05;const bad=Math.random()<.25;let _sx=rnd(80,W()-80);for(let _try=0;_try<6&&s.items.some(it=>Math.abs(it.x-_sx)<68&&it.y<100);_try++)_sx=rnd(80,W()-80);s.items.push({x:_sx,y:-30,vy:rnd(65,100),bad})}
  for(const it of s.items){it.y+=it.vy*dt;if(it.y>G()-20){it.dead=1;if(!it.bad&&Math.abs(it.x-s.x)<58){s.score++;s.got++;play('boing');A.burst(it.x,G()-40,10,['#7bdff2','#fff'],140);s.cheer=.35}else if(it.bad&&Math.abs(it.x-s.x)<55){play('tap');say('Batu lewat — pelan-pelan saja',6)}}}
  s.items=s.items.filter(i=>!i.dead&&i.y<G()+40);
  if(s.score>=s.goal)win('Tangkapan mantap!');
  else if(s.got>=14)win('Latihan selesai, hati-hati batu!')},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();
  A.el(w/2,g+5,w*.42,12,'#0002');
  kc(s.x,g,{key:'t',mood:s.bad?'dizzy':'focus',arm:-.8});
  A.el(s.x,g-120,38,18,'#e8b07a',INK,3);
  for(const it of s.items){if(it.bad)rock(it.x,it.y,1);else fish(it.x,it.y,1.1)}
  A.bar(s.score/s.goal,'Tangkap',col(),w*.5,g-300)}};

/* 7. SUSUN — tap untuk menjatuhkan balok, susun setinggi target. */
const STACK={
 help:{play:'Tap saat balok di atas menara!'},
 init(c){Object.assign(ST(),{p:'play',blocks:[],cur:W()/2,dir:1,n:0,goal:6,miss:0})},
 tap(){const s=ST();if(s.p!='play')return;const top=s.blocks.length?s.blocks[s.blocks.length-1].x:W()/2;
  if(Math.abs(s.cur-top)<66){s.blocks.push({x:s.cur,c:['#ef476f','#ffd23f','#7bdff2','#7fd6a5','#b39ddb','#ffa94d'][s.n%6]});s.n++;s.cheer=.4;play('tap')}
  else{play('tap');say('Miring sedikit — ketuk lagi saat tepat di atasnya')}
  if(s.n>=s.goal)win('Menara kokoh!')},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.cur+=s.dir*dt*(50+s.n*4);if(s.cur>W()-90){s.cur=W()-90;s.dir=-1}if(s.cur<90){s.cur=90;s.dir=1}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(90,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-.7});
  const bw=96,bh=27,bx=w*.58;
  for(let i=0;i<s.blocks.length;i++){const b=s.blocks[i];rr(b.x,g-14-i*bh,bw,bh,7,b.c,INK,3)}
  rr(s.cur,g-14-s.n*bh,bw,bh,7,'#fff6dc',INK,3);A.txt('▼',s.cur,g-42-s.n*bh,20,'#e5484d');
  A.line([[w*.58-bw/2-40,g+4],[w*.58+bw/2+40,g+4]],'#0003',4);
  A.bar(s.n/s.goal,'Susun',col(),w*.5,g-300)}};

/* 8. COCOK — pilih benda/bentuk yang benar dari 3 kartu. */
const SHAPES=['Lingkaran','Segitiga','Persegi','Persegi Panjang','Segi Lima','Segi Enam','Segi Delapan','Bintang','Belah Ketupat','Hati','Setengah Lingkaran'];
const drawShape=(name,x,y,r,c)=>{
 const n=name.toLowerCase();
 if(n.includes('lingkaran')&&!n.includes('setengah')){A.el(x,y,r,r,c,INK,3);A.el(x,y,r*.55,r*.55,'#fff6',null,0)}
 else if(n.includes('setengah')){X.beginPath();X.arc(x,y,r,Math.PI,0);X.closePath();X.fillStyle=c;X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke();A.line([[x-r,y],[x+r,y]],INK,3)}
 else if(n.includes('segitiga')){A.shape(`M${x} ${y-r}L${x+r} ${y+r*.75}H${x-r}Z`,c,INK,3)}
 else if(n.includes('persegi panjang')){rr(x,y,r*1.7,r*1.05,5,c)}
 else if(n.includes('persegi')){rr(x,y,r*1.45,r*1.45,4,c)}
 else if(n.includes('lima')){let d='';for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;d+=(i?'L':'M')+(x+Math.cos(a)*r)+' '+(y+Math.sin(a)*r)}A.shape(d+'Z',c,INK,3)}
 else if(n.includes('enam')){let d='';for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;d+=(i?'L':'M')+(x+Math.cos(a)*r)+' '+(y+Math.sin(a)*r)}A.shape(d+'Z',c,INK,3)}
 else if(n.includes('delapan')){let d='';for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4;d+=(i?'L':'M')+(x+Math.cos(a)*r)+' '+(y+Math.sin(a)*r)}A.shape(d+'Z',c,INK,3)}
 else if(n.includes('bintang'))star(x,y,r,c);
 else if(n.includes('belah')){A.shape(`M${x} ${y-r}L${x+r*.72} ${y}L${x} ${y+r}L${x-r*.72} ${y}Z`,c,INK,3)}
 else if(n.includes('hati')){A.shape(`M${x} ${y+r*.8}C${x-r*1.4} ${y-r*.1} ${x-r*.6} ${y-r*1.1} ${x} ${y-r*.35}C${x+r*.6} ${y-r*1.1} ${x+r*1.4} ${y-r*.1} ${x} ${y+r*.8}Z`,c,INK,3)}
 else A.txt(name.slice(0,10),x,y+5,14,'#3a2b35');
};
const MATCH={
 help:{play:'Tap kartu jawaban yang benar'},
 init(c){const s=ST();const isShape=SHAPES.some(x=>x.toLowerCase()===String(c.answer||c.obj).toLowerCase());
  const ans=String(c.answer||c.obj), pool=isShape?SHAPES:['Balon','Soda','Tangga','Sepeda','Buku','Gelas','Kunci','Senter','Baterai','Jamur','Sepatu','Kipas','Sapu','Peluit','Tali','Karet','Spons','Kincir','Gasing','Yoyo','Parasut','Roket','Kapal','Layang','Ember','Weker','Telepon','Kartu','Labirin','Lingkaran','Segitiga','Persegi'];
  const wrongs=pool.filter(x=>x.toLowerCase()!==ans.toLowerCase());const o=[ans,wrongs[(c.variant||0)%wrongs.length],wrongs[((c.variant||0)+7)%wrongs.length]];
  for(let i=o.length-1;i>0;i--){const j=((c.variant||0)+i*3)%(i+1);[o[i],o[j]]=[o[j],o[i]]}
  Object.assign(s,{p:'play',opts:o,answer:ans,isShape,got:0})},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.answer){play('boing');win('Cocok! '+s.answer)}else{play('tap');say('Bukan yang itu — lihat gambarnya pelan-pelan')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.16,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.2});
  A.txt('Mana '+s.answer+'?',w*.5,h*.25,Math.min(28,w*.05),'#ffffff');
  const cw=Math.min(150,w*.24),gap=w*.03,y=g-150;
  s.opts.forEach((o,i)=>{const x=w*.5+(i-1)*(cw+gap);card(x,y,cw,120,'#fff6dc',null);
   if(s.isShape)drawShape(o,x,y-8,34,['#ef476f','#7bdff2','#ffd23f'][i%3]);
   else{A.el(x,y-16,28,28,['#ef476f','#7bdff2','#ffd23f'][i%3],INK,3);A.txt(o.slice(0,9),x,y+42,13,'rgb(58,43,54)')}});
  }};

/* 9. TIMBANG — tap kiri/kanan menambah beban sampai seimbang. */
const BALANCE={
 help:{play:'Ketuk ◀ kiri / ▶ kanan sampai timbangan seimbang'},
 init(){Object.assign(ST(),{p:'play',left:0,right:0,turn:0})},
 tap(x){const s=ST();if(s.p!='play')return;if(x<.5)s.left++;else s.right++;s.turn++;play('tap');
  if(s.left===s.right&&s.left>0)win('Seimbang!');else if(s.turn>=10)say('Masih miring — tambah sisi yang lebih ringan')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.55,cy=g-180,tilt=clamp((s.right-s.left)*.12,-.35,.35);bg();
  kc(w*.16,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.line([[cx,cy+30],[cx,g]],INK,10);A.el(cx,g+2,50,10,'#0002');
  X.save();X.translate(cx,cy);X.rotate(tilt);
  A.line([[-110,0],[110,0]],INK,8);A.el(-110,0,7,7,INK);A.el(110,0,7,7,INK);
  A.line([[-110,0],[-110,34]],INK,4);A.line([[110,0],[110,34]],INK,4);
  A.shape('M-150 34H-70L-82 62H-138Z','#ffd23f',INK,3);A.shape('M70 34H150L138 62H82Z','#ffd23f',INK,3);
  for(let i=0;i<s.left;i++)A.el(-110+(i%3)*16-16,26-(i/3|0)*14,12,10,'#ef476f',INK,2);
  for(let i=0;i<s.right;i++)A.el(110+(i%3)*16-16,26-(i/3|0)*14,12,10,'#7bdff2',INK,2);
  X.restore();A.txt(s.left+'  =  '+s.right,cx,cy-60,22,'#3a2b35');
  }};

/* 10. SOROT — tap sasaran yang bergerak. */
const AIM={
 help:{play:'Ketuk sasaran yang bergerak pelan'},
 init(c){Object.assign(ST(),{p:'play',targets:[],score:0,goal:6,spawn:0})},
 tap(x,side,py){const s=ST();if(s.p!='play')return;const px=x*W(),pyy=(py||0)*H();let hit=null;
  for(const t of s.targets){if(Math.hypot(t.x-px,t.y-pyy)<54){hit=t;break}}
  if(hit){s.targets=s.targets.filter(t=>t!==hit);s.score++;play('boing');s.cheer=.4;A.burst(hit.x,hit.y,10,['#ffd23f','#fff'],150)}else{play('tap');say('Belum kena — bidik pelan-pelan')}
  if(s.score>=s.goal)win('Sorotan tepat!')},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.spawn-=dt;
  if(s.spawn<=0){s.spawn=1.0;let _nx=rnd(W()*.55,W()*.9),_ny=rnd(H()*.25,H()*.6);for(let _try=0;_try<6&&s.targets.some(t=>Math.hypot(t.x-_nx,t.y-_ny)<95);_try++){_nx=rnd(W()*.55,W()*.9);_ny=rnd(H()*.25,H()*.6)}s.targets.push({x:_nx,y:_ny,vx:rnd(-32,32),vy:rnd(-22,22),r:rnd(30,40)})}
  for(const t of s.targets){t.x+=t.vx*dt;t.y+=t.vy*dt;if(t.x<W()*.5||t.x>W()*.94)t.vx*=-1;if(t.y<H()*.2||t.y>H()*.65)t.vy*=-1}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.18,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.25});
  for(const t of s.targets){const _g=X.createRadialGradient(t.x,t.y,0,t.x,t.y,t.r*1.9);_g.addColorStop(0,'rgba(255,214,64,.5)');_g.addColorStop(1,'rgba(255,190,40,0)');X.fillStyle=_g;X.beginPath();X.arc(t.x,t.y,t.r*1.9,0,7);X.fill();A.line([[w*.22,g-180],[t.x,t.y]],'#ffe06688',7);star(t.x,t.y,t.r,'#ffd23f')}
  A.bar(s.score/s.goal,'Sorot',col(),w*.5,g-300)}};

/* 11. TUANG — tahan untuk menuang sampai garis target, lalu lepas. */
const POUR={
 help:{play:'Tahan untuk menuang pelan-pelan, lepas di garis target'},
 init(c){Object.assign(ST(),{p:'play',v:0,pouring:false,goal:clamp(c.target||.8,.55,.9)})},
 press(){const s=ST();if(s.p=='play'){s.pouring=true;s._pourT=0;play('pour')}},
 release(){const s=ST();if(s.p!='play')return;s.pouring=false;if(s.v>0)play('plop');if(s.v>=s.goal&&s.v<=1)win('Tuangan pas!');else if(s.v>0){say(s.v<s.goal?'Belum penuh — tuang sedikit lagi pelan-pelan':'Hampir tumpah — gelasnya sudah penuh, berhenti dulu')}},
 up(dt){const s=ST();if(s.p!='play')return;if(s.pouring){s.v=Math.min(1,s.v+dt*.42);s._pourT=(s._pourT||0)-dt;if(s._pourT<=0){s._pourT=1.5;play('pour')}}if(s.v>1.02){s.v=1;s.pouring=false;say('Hampir tumpah! Tuang pelan-pelan ya')}},
 draw(){const s=ST(),w=W(),h=H(),g=G(),ox=w*.68,cx=ox-118,oy=g-120;bg();
  kc(cx,g,{key:'h',mood:s.pouring?'focus':'idle',arm:s.pouring?-1.3:-.8});
  X.save();X.translate(ox,oy);X.rotate(s.pouring?.55:0);A.shape('M-34-54H34L26 44H-26Z','#7bdff2',INK,4);A.el(0,-56,28,6,'#fff',INK,2);X.restore();
  const lvl=g-18-s.v*150;A.shape(`M${ox-34} ${g}H${ox+34}L${ox+28} ${lvl}H${ox-28}Z`,'#4dd0e1aa',null);A.line([[ox-40,g-18-s.goal*150],[ox+40,g-18-s.goal*150]],'#e5484d',3);
  if(s.pouring)A.line([[ox-6,oy-30],[ox-10,g-30]],'#7bdff2',7);
  A.bar(s.v,'Isi',col(),cx,g-265)}};

/* 12. PUTAR — tap untuk memutar kunci sampai pas dengan tanda. */
const ROTATE={
 help:{play:'Ketuk pelan-pelan untuk memutar sampai pas tanda merah'},
 init(c){Object.assign(ST(),{p:'play',a:0,target:((c.variant||0)%6+1)*Math.PI/3})},
 tap(){const s=ST();if(s.p!='play')return;s.a+=Math.PI/6;play('tap');
  if(Math.abs(Math.atan2(Math.sin(s.a-s.target),Math.cos(s.a-s.target)))<.3)win('Kunci pas!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.62,cy=g-170;bg();kc(w*.18,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.el(cx,cy,86,86,'#fff6dc',INK,4);A.el(cx,cy,66,66,'#e8dcc0',INK,3);
  const ta=-Math.PI/2+s.target;A.line([[cx+Math.cos(ta)*58,cy+Math.sin(ta)*58],[cx+Math.cos(ta)*84,cy+Math.sin(ta)*84]],'#e5484d',9);
  X.save();X.translate(cx,cy);X.rotate(s.a);A.shape('M-9-58H9V8H28V26H9V58H-9Z','#b08d2f',INK,4);A.el(0,-58,20,20,'#d9b84a',INK,3);X.restore();
  A.txt('Putar kunci',cx,cy+108,18,'#3a2b35');
  }};

/* 13. POTONG — geser bolak-balik mengikuti garis putus-putus. */
const CUT={
 help:{play:'Geser pelan-pelan di atas garis untuk memotong'},
 init(){Object.assign(ST(),{p:'play',cut:0,dragging:false,last:0})},
 press(){const s=ST();if(s.p=='play'){s.dragging=true;s.last=s.px||0}},
 release(){const s=ST();if(s.p=='play')s.dragging=false},
 drag(px){const s=ST();if(s.p!='play'||!s.dragging)return;const q=px*W(),d=Math.abs(q-s.last);s.last=q;s.cut=Math.min(1,s.cut+d/(W()*.55));if(s.cut>=1)win('Potongan rapi!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),y=g-150,x0=w*.3,x1=w*.72;bg();kc(w*.16,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-.9});
  A.shape(`M${x0-40} ${y-70}H${x1+40}V${y+70}H${x0-40}Z`,'#fff6dc',INK,4);
  X.setLineDash([8,7]);A.line([[x0,y],[x1,y]],'#e5484d',4);X.setLineDash([]);
  A.line([[x0,y],[x0+(x1-x0)*s.cut,y]],'#57b47e',10);
  const sx=x0+(x1-x0)*s.cut;A.el(sx,y-26,15,15,'#cfd8dc',INK,3);A.el(sx,y+26,15,15,'#cfd8dc',INK,3);
  A.txt('X',sx,y+7,28,'#3a2b35');
  A.bar(s.cut,'Potong',col(),w*.5,g-300)}};

/* 14. MEMORI — balik kartu, cocokkan pasangan. */
const MEMORY={
 help:{play:'Ketuk dua kartu pelan-pelan untuk mencari pasangan'},
 init(c){const syms=['★','●','▲','■','♥','◆'];const deck=[];
  for(let i=0;i<6;i++){deck.push({sym:syms[i],c:['#ef476f','#4dd0e1','#ffd23f','#7fd6a5','#b39ddb','#ffa94d'][i]});deck.push({sym:syms[i],c:['#ef476f','#4dd0e1','#ffd23f','#7fd6a5','#b39ddb','#ffa94d'][i]})}
  for(let i=deck.length-1;i>0;i--){const j=((c.variant||0)+i*5)%(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}
  deck.forEach(d=>{d.open=false;d.done=false});
  Object.assign(ST(),{p:'play',cards:deck,open:[],matched:0,wait:0})},
 tap(x,side,py){const s=ST();if(s.p!='play'||s.wait>0)return;const w=W(),h=H(),x0=w*.2,x1=w*.8,y0=h*.34,y1=h*.84;
  const cw=(x1-x0)/4,ch=(y1-y0)/3;const px=x*w,pyy=(py||0)*h;const col=Math.floor((px-x0)/cw),row=Math.floor((pyy-y0)/ch);
  if(col<0||col>3||row<0||row>2)return;const i=row*4+col,cd=s.cards[i];if(!cd||cd.open||cd.done)return;
  cd.open=true;s.open.push(i);play('tap');
  if(s.open.length===2){const [a,b]=s.open;if(s.cards[a].sym===s.cards[b].sym){s.cards[a].done=s.cards[b].done=true;s.matched++;s.open=[];s.cheer=.5;play('boing');if(s.matched>=6)win('Semua pasangan ketemu!')}else s.wait=1.5}},
 up(dt){const s=ST();s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.wait>0){s.wait-=dt;if(s.wait<=0){s.open.forEach(i=>s.cards[i].open=false);s.open=[]}}},
 draw(){const s=ST(),w=W(),h=H();bg();kc(w*.08,h*.9,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const x0=w*.2,x1=w*.8,y0=h*.34,y1=h*.84,cw=(x1-x0)/4,ch=(y1-y0)/3;
  for(let i=0;i<12;i++){const c=s.cards[i],cx=x0+(i%4+.5)*cw,cy=y0+((i/4|0)+.5)*ch,show=c.open||c.done;
   card(cx,cy,cw-10,ch-10,show?'#fff':c.done?'#d8f5d0':'#5a4652',null);
   if(show)A.txt(c.sym,cx,cy+8,Math.min(30,cw*.5),c.c);else A.txt('?',cx,cy+8,22,'#fff')}
  A.bar(s.matched/6,'Memori',col(),w*.5,h*.2)}};

/* 15. LABIRIN — tap panah untuk membawa kucing ke ikan. */
const MAZE={
 help:{play:'Ketuk panah ◀ ▲ ▼ ▶ untuk jalan ke ikan'},
 init(){Object.assign(ST(),{p:'play',gx:0,gy:0,goal:[4,3],grid:[[0,0,0,1,0],[1,1,0,1,0],[0,0,0,0,0],[0,1,1,1,0]]})},
 tap(x,side,py){const s=ST();if(s.p!='play')return;const w=W(),g=G(),cx=w*.5,cy=g-72,px=x*w,pyy=(py||0)*H();
  const btns=[[cx-54,cy,'left'],[cx+54,cy,'right'],[cx,cy-46,'up'],[cx,cy+46,'down']];let dir=null;
  for(const[bx,by,d]of btns)if(Math.hypot(px-bx,pyy-by)<34)dir=d;
  if(!dir)return;let nx=s.gx,ny=s.gy;
  if(dir=='left')nx--;else if(dir=='right')nx++;else if(dir=='up')ny--;else ny++;
  if(nx<0||ny<0||nx>4||ny>3||s.grid[ny][nx]){play('tap');say('Dinding — coba arah lain pelan-pelan');return}
  s.gx=nx;s.gy=ny;play('tap');if(nx==s.goal[0]&&ny==s.goal[1])win('Sampai tujuan!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cell=Math.min(w*.13,h*.15),ox=w*.5-2.5*cell,oy=h*.3;bg();
  for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=ox+(c+.5)*cell,y=oy+(r+.5)*cell;
   if(s.grid[r][c]){rr(x,y,cell-4,cell-4,6,'#5a4652');A.txt('✕',x,y+6,cell*.3,'#fff6dc')}
   else{rr(x,y,cell-4,cell-4,6,'#fff6dc');A.txt('·',x,y+6,cell*.28,'#b7a99a')}}
  const fx=ox+(s.goal[0]+.5)*cell,fy=oy+(s.goal[1]+.5)*cell;fish(fx,fy,1.1);
  const cx=ox+(s.gx+.5)*cell,cy=oy+(s.gy+.5)*cell;A.cat(cx,cy+cell*.32,{key:'w',mood:'happy',sx:.6,sy:.6});
  const bx=w*.5,by=g-72;A.el(bx,by,112,44,'#0002');
  [[-54,0,'◀'],[54,0,'▶'],[0,-46,'▲'],[0,46,'▼']].forEach(([dx,dy,t])=>{A.el(bx+dx,by+dy,24,24,'#ffd23f',INK,3);A.txt(t,bx+dx,by+dy+8,18,'#3a2b35')});
  }};

/* ===== 21–35: mini-game tambahan (semua pemaaf, cukup tap/geser) ===== */
const MELT={help:{play:'Tahan layar untuk menghangatkan es pelan-pelan'},
 init(c){Object.assign(ST(),{p:'play',v:0,held:false,goal:Math.max(.7,c.target||1),puff:0,drips:[]})},
 press(){const s=ST();if(s.p=='play')s.held=true},
 release(){ST().held=false},
 tap(){const s=ST();if(s.p!='play')return;s.v=Math.min(1,s.v+.05);s.puff=.25;s.drips.push({dx:rnd(-32,32),t:0});play('tap');if(s.v>=s.goal)win('Es mencair!')},
 up(dt){const s=ST();s.puff=Math.max(0,(s.puff||0)-dt);if(s.p=='play'&&s.held){s.v=Math.min(1,s.v+dt*.17);s.puff=.12;if(Math.random()<dt*2)s.drips.push({dx:rnd(-32,32),t:0})}for(const d of s.drips)d.t+=dt*1.7;s.drips=s.drips.filter(d=>d.t<1);if(s.p=='play'&&s.v>=s.goal)win('Es mencair!')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=Math.min(1,s.v/s.goal);bg('#dff6ff');kc(w*.24,g,{key:'t',mood:s.held?'blow':s.v>s.goal*.78?'happy':'focus',arm:-1.35});
  const ox=w*.68,baseY=g-30,topY=baseY-(128*(1-v*.74)+8),halfW=56*(1-v*.42),sag=v*26;
  A.shape(`M${ox-halfW} ${baseY}L${ox-halfW*.55} ${topY+34}Q${ox} ${topY-sag} ${ox+halfW*.55} ${topY+34}L${ox+halfW} ${baseY}Z`,'#bde8ff',INK,4);
  A.el(ox-halfW*.3,topY+52,7,13,'#fffd');A.line([[ox-halfW*.15,topY+30],[ox-halfW*.05,baseY-8]],'#ffffff99',4);
  for(const d of s.drips){const y=topY+44+(baseY+6-(topY+44))*d.t,dx=d.dx*(1-d.t*.4);A.el(ox+dx,y,4,9,'#7bdff2',null,0)}
  if(s.puff>0)for(let i=0;i<3;i++)A.el(ox-30+i*30,topY+58,5,10,'#aee9ff');
  A.el(ox,baseY+22,36+v*88,11+v*3,'#4dd0e1aa');
  A.bar(v,'Leleh',col(),w*.5,g-300)}};

const BUBBLES={help:{play:'Sentuh gelembung pelan-pelan, biarkan naik'},
 init(){Object.assign(ST(),{p:'play',b:[],score:0,goal:6,sp:0})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H();let hit=false;
  for(const b of s.b){if(!b.dead&&Math.hypot(b.x-px,b.y-py)<b.r+24){b.dead=true;hit=true;s.cheer=.4;A.burst(b.x,b.y,10,['#bde8ff','#fff','#7bdff2'],140);break}}
  if(hit){s.score++;play('bubble');if(s.score>=s.goal)win('Gelembung pecah semua!')}else play('tap')},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.sp-=dt;if(s.sp<=0&&s.b.length<6){s.sp=.95;s.b.push({x:rnd(W()*.32,W()*.92),y:H()*.88,r:rnd(18,30),vy:rnd(32,58)})}
  for(const b of s.b)b.y-=b.vy*dt;s.b=s.b.filter(b=>!b.dead&&b.y>-40)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.18,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.2});
  s.b.forEach((b,i)=>{if(b.dead)return;if(A.sabun)A.sabun(b.x,b.y,b.r,1+Math.sin(i*1.7)*.1,i%2?'#bde8ffcc':'#ffe6f0cc',INK,3,i*1.9);else{A.el(b.x,b.y,b.r,b.r,i%2?'#bde8ffcc':'#ffe6f0cc',INK,3);A.el(b.x-b.r*.3,b.y-b.r*.35,b.r*.25,b.r*.2,'#fff')}});
  A.bar(s.score/s.goal,'Gelembung',col(),w*.5,g-300)}};

const WHACK={help:{play:'Ketuk hewan yang muncul — sapa dengan lembut'},
 init(c){const s=ST();s.p='play';s.score=0;s.goal=6;s.cur=-1;s.tm=.25;s.pos=[];
  for(let r=0;r<2;r++)for(let i=0;i<3;i++)s.pos.push({x:W()*(.34+i*.2),y:G()-120+r*72})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H();if(s.cur<0)return;const q=s.pos[s.cur];
  if(Math.hypot(q.x-px,q.y-py)<56){s.score++;s.cur=-1;s.tm=.35;play('boing');s.cheer=.4;A.burst(q.x,q.y,10,['#ffd23f','#fff'],150);if(s.score>=s.goal)win('Semua hewan tersapa!')}else{play('tap');say('Di lubang lain!',4)}},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.tm-=dt;if(s.tm<=0){s.cur=(s.cur+1+Math.floor(rnd(0,3)))%6;s.tm=3.2}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#d8f3dc');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.2});
  s.pos.forEach((q,i)=>{A.el(q.x,g-50,46,16,'#6b4f3a',INK,3);A.el(q.x,g-54,34,11,'#3e2f24',null,0);
   if(i===s.cur){const bob=Math.sin(T()*9)*4;A.el(q.x,q.y+bob-6,25,23,'#c98f65',INK,3);A.el(q.x-12,q.y+bob-27,8,9,'#c98f65',INK,2);A.el(q.x+12,q.y+bob-27,8,9,'#c98f65',INK,2);A.el(q.x-8,q.y+bob-11,4,5,'#1d1412');A.el(q.x+8,q.y+bob-11,4,5,'#1d1412');A.el(q.x,q.y+bob+3,6,4,'#ff8fa8',INK,1.5)}});
  A.bar(s.score/s.goal,'Sapa',col(),w*.5,g-300)}};

const SIMON={help:{show:'Lihat urutan warnanya…',play:'Tap warna sesuai urutan!'},
 init(c){const s=ST(),v=c.variant||0;s.p='show';s.seq=[v%4,(v+2)%4,(v+1)%4,(v+3)%4];s.entered=0;s.step=-1;s.cols=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5']},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const i=(x>.5?1:0)+((y||0)>.55?2:0);if(i===s.seq[s.entered]){s.step=i;s.entered++;play('tap');if(s.entered>=s.seq.length)win('Urutan lengkap!')}else{play('tap');say('Urutan itu belum — lihat lagi, ulangi pelan-pelan')}},
 up(dt){const s=ST();if(s.p=='show'&&s.t>3.6){s.p='play';s.t=0;s.entered=0;s.step=-1}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const cx=w*.62,cy=h*.47,r=Math.min(w*.15,h*.18);const lit=s.p=='show'?s.seq[Math.min(3,Math.floor(s.t/.85))]:(s.step>=0&&s.t<.25?s.step:-1);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx,dy],i)=>{const on=lit===i;A.el(cx+dx*r,cy+dy*r*.78,on?r*.7:r*.58,on?r*.58:r*.46,s.cols[i],INK,4);if(on)A.el(cx+dx*r,cy+dy*r*.78,r*.38,r*.28,'#fff6')});
  A.txt(s.p=='show'?'Lihat urutan…':'Ulangi urutannya!',cx,cy,20,'#3a2b35');
  A.bar(s.entered/s.seq.length,'Urutan',col(),w*.5,g-300)}};

const pathY=nx=>.52+Math.sin(nx*9)*.14;
const TRACE={help:{play:'Tekan lalu geser pelan-pelan mengikuti garis!'},
 init(){Object.assign(ST(),{p:'play',prog:0,dragging:false,mk:.1})},
 press(){const s=ST();if(s.p=='play')s.dragging=true},
 release(){ST().dragging=false},
 tap(x,side,y){const s=ST();if(s.p!='play')return;if(Math.abs((y||0)-pathY(x))<.3){s.mk=Math.max(s.mk,x);s.prog=clamp((s.mk-.1)/.8,0,1);if(s.prog>=.97)win('Garis diikuti!')}},
 drag(x,y){const s=ST();if(s.p!='play'||!s.dragging)return;if(Math.abs((y||0)-pathY(x))<.32){s.mk=Math.max(s.mk,x);s.prog=clamp((s.mk-.1)/.8,0,1);play('tap');if(s.prog>=.97)win('Garis diikuti!')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.09,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.0});
  const pts=[];for(let k=0;k<=30;k++){const nx=.1+k/30*.8;pts.push([nx*w,pathY(nx)*h])}
  X.save();X.lineCap='round';X.lineJoin='round';X.beginPath();pts.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.strokeStyle='#c8b8a8';X.lineWidth=20;X.stroke();
  X.beginPath();let started=false;pts.forEach(([x,y],i)=>{if(i/30<=s.prog){if(!started){X.moveTo(x,y);started=true}else X.lineTo(x,y)}});X.strokeStyle=col();X.lineWidth=10;X.stroke();X.restore();
  const mx=s.mk*w,my=pathY(s.mk)*h;A.el(mx,my,18,18,'#fff',INK,3);A.el(mx,my,8,8,'#ef476f',INK,2);
  A.txt('Mulai',w*.1,h*.24,16,'#3a2b35');A.txt('Selesai',w*.92,h*.24,16,'#3a2b35');
  A.bar(s.prog,'Garis',col(),w*.5,g-300)}};

const countGeo=()=>{const w=W(),h=H(),g=G();return{w,h,g,cw:Math.min(140,w*.23),gap:w*.025,qy:g-165}};
const countDots=()=>{const s=ST(),q=countGeo(),out=[];for(let i=0;i<3;i++){const qx=q.w*.58+(i-1)*(q.cw+q.gap);for(let k=0;k<s.opts[i];k++)out.push({i,k,x:qx-q.cw*.28+(k%3)*q.cw*.28,y:q.qy-34+Math.floor(k/3)*40})}return out};
const COUNT={help:{play:'Cari kartu berisi titik yang diminta. Ketuk titiknya satu per satu untuk menghitung!'},
 init(c){const s=ST(),v=c.variant||0;const t=3+v%4;s.p='play';s.t=t;let o=[t,(t%7)+1,t>2?t-1:t+2];if(new Set(o).size<3)o=[t,t+1,t+2];
  for(let i=2;i>0;i--){const j=(v+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}s.opts=o;s.mk=o.map(()=>[])},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H();
  for(const d of countDots()){if(s.mk[d.i][d.k])continue;if(Math.hypot(px-d.x,py-d.y)<24){s.mk[d.i][d.k]=true;const n=s.mk[d.i].filter(Boolean).length;play('tap');A.burst(d.x,d.y,5,['#ffd23f','#fff'],110);
    if(n>=s.opts[d.i]){if(s.opts[d.i]===s.t)win('Tepat! Kartu ini '+s.t+' titik. Hitunganmu pas!');else say('Kartu ini '+s.opts[d.i]+' titik. Cari kartu yang '+s.t+' titik ya',6)}
    else say('Bagus, '+n+' titik terhitung',2);return}}
  say('Ketuk titiknya satu per satu untuk menghitung',3)},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const q=countGeo(),ty=Math.max(46,Math.min(h*.22,q.qy-105));A.txt('Cari kartu berisi '+s.t+' titik — ketuk titiknya satu per satu',w*.58,ty,Math.min(24,w*.034),'#3a2b35');
  for(let i=0;i<3;i++){const qx=w*.58+(i-1)*(q.cw+q.gap);card(qx,q.qy,q.cw,140,'#fff',null);
   for(let k=0;k<s.opts[i];k++){const dx=qx-q.cw*.28+(k%3)*q.cw*.28,dy=q.qy-34+Math.floor(k/3)*40,on=s.mk[i]&&s.mk[i][k];A.el(dx,dy,12,12,on?'#45b36b':(i===0?'#ef476f':i===1?'#4dd0e1':'#ffd23f'),INK,2);if(on)A.line([[dx-5,dy],[dx-1,dy+4],[dx+6,dy-4]],'#fff',3)}
   const n=(s.mk[i]||[]).filter(Boolean).length;if(n)A.txt(n+'/'+s.opts[i],qx,q.qy+54,15,'#1d7a3a')}
  }};

const apple=(x,y,r=18)=>{A.el(x,y+2,r,r,'#ef476f',INK,3);A.line([[x,y-r+2],[x+5,y-r-8]],'#6b4a2e',3);A.el(x+10,y-r-6,9,5,'#57b47e',INK,2);A.el(x-r*.35,y-r*.2,4,5,'#ffffffaa',null,0)};
const sumApples=(total,w,h,g)=>{const pts=[],cols=3,sx=w*.33,sy=Math.max(96,g-235);for(let k=0;k<total;k++)pts.push({x:sx+(k%cols)*64,y:sy+Math.floor(k/cols)*58});return pts};
const SUM={help:{play:'Ketuk semua apel untuk memindahkannya ke keranjang. Lihat jumlah totalnya!'},
 init(c){const s=ST(),v=c.variant||0;s.a=2+v%5;s.b=2+(v*3)%4;s.ans=s.a+s.b;Object.assign(s,{p:'play',got:0,taken:[],fly:[]});for(let k=0;k<s.ans;k++)s.taken[k]=false},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const w=W(),h=H(),px=x*w,py=(y||0)*h,pts=sumApples(s.ans,w,h,G());let hit=-1;
  for(let k=0;k<pts.length;k++){if(s.taken[k])continue;if(Math.hypot(px-pts[k].x,py-pts[k].y)<34){hit=k;break}}
  if(hit<0){say('Ketuk apelnya satu per satu untuk memindahkan ke keranjang',3);return}s.taken[hit]=true;s.fly.push({k:hit,t:0});play('tap')},
 up(dt){const s=ST();if(s.p!='play')return;for(const f of s.fly)f.t+=dt/.42;while(s.fly.length&&s.fly[0].t>=1){s.fly.shift();s.got++;play('boing');if(s.got>=s.ans)win(s.a+' + '+s.b+' = '+s.ans+'! Semua apel masuk keranjang.')}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Pindahkan semua apel ke keranjang: '+s.a+' + '+s.b+' = ?',w*.55,Math.max(44,h*.15),Math.min(23,w*.033),'#3a2b35');
  const bx=w*.74,by=g-110,pts=sumApples(s.ans,w,h,g);
  for(let k=0;k<pts.length;k++){if(s.taken[k])continue;apple(pts[k].x,pts[k].y)}
  A.shape(`M${bx-64} ${by-8}L${bx-50} ${by+58}H${bx+50}L${bx+64} ${by-8}Z`,'#d9a05a',INK,4);A.el(bx,by,74,14,'#c98a52',INK,4);
  for(let i=-1;i<=1;i++)A.line([[bx+i*26,by+4],[bx+i*20,by+50]],'#b97d3e',3);
  A.el(bx,by+4+(s.got%4)*7,30,9,'#ef476f',INK,2);
  for(const f of s.fly){const p=pts[f.k],q=Math.min(1,f.t),ex=1-Math.pow(1-q,2);apple(p.x+(bx-p.x)*ex,p.y+(by-24-p.y)*ex-Math.sin(ex*Math.PI)*70)}
  A.txt('Keranjang: '+s.got+'/'+s.ans,bx,by+86,17,'#3a2b35');A.bar(s.got/s.ans,'Apel',col(),w*.5,g-300)}};

const patternGeo=()=>{const w=W(),h=H(),g=G(),sq=Math.min(w*.1,h*.14);const seqY=Math.max(120,h*.33),potY=g-120;return{w,h,g,sq,seqY,potY,slotX:w*.55+2*sq*1.25,beadX:i=>w*.55+(i-2)*sq*1.25,potX:i=>w*.55+(i-1)*Math.max(96,sq*1.9)}};
const PATTERN={help:{play:'Tarik warna yang benar ke kotak kosong untuk melanjutkan pola!'},
 init(c){const s=ST(),v=c.variant||0;const a=v%4,b=(v+1)%4,d=(v+2)%4;s.cols=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5'];s.seq=[a,b,a,b];s.ans=a;s.opts=[a,b,d];if(new Set(s.opts).size<3)s.opts=[a,b,(a+3)%4];Object.assign(s,{p:'play',hold:-1,hx:0,hy:0,moved:false})},
 drag(nx,ny){const s=ST();if(s.p!='play'||s.hold<0)return;s.hx=nx*W();s.hy=ny*H();s.moved=true},
 release(){const s=ST();if(s.p!='play'||s.hold<0)return;const q=patternGeo();
  if(Math.hypot(s.hx-q.slotX,s.hy-q.seqY)<q.sq*.95){if(s.opts[s.hold]===s.ans){play('boing');win('Pola pas! Warna berikutnya benar.')}else{play('tap');say('Belum cocok — lihat urutan warnanya lagi ya',5)}s.hold=-1;return}
  if(s.moved)s.hold=-1},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const q=patternGeo(),px=x*q.w,py=(y||0)*q.h;
  if(s.hold>=0){if(Math.hypot(px-q.slotX,py-q.seqY)<q.sq*.95){if(s.opts[s.hold]===s.ans){play('boing');win('Pola pas! Warna berikutnya benar.')}else{play('tap');say('Belum cocok — lihat urutan warnanya lagi ya',5)}s.hold=-1;return}s.hold=-1}
  for(let i=0;i<3;i++){if(Math.hypot(px-q.potX(i),py-q.potY)<44){s.hold=i;s.hx=px;s.hy=py;s.moved=false;play('tap');return}}
  say('Tarik warna ke kotak kosong untuk melanjutkan pola',3)},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});const q=patternGeo();
  A.txt('Lanjutkan polanya — tarik warna ke kotak kosong',w*.55,Math.max(44,h*.14),Math.min(22,w*.032),'#3a2b35');
  A.line([[q.beadX(0)-20,q.seqY],[q.slotX+10,q.seqY]],'#d8c3a5',3);
  s.seq.forEach((c,i)=>{A.el(q.beadX(i),q.seqY,q.sq*.5,q.sq*.5,s.cols[c],INK,3);A.el(q.beadX(i)-q.sq*.16,q.seqY-q.sq*.16,q.sq*.12,q.sq*.12,'#ffffff88',null,0)});
  X.save();X.setLineDash([8,6]);X.lineWidth=3;X.strokeStyle='#ef476f';X.beginPath();X.arc(q.slotX,q.seqY,q.sq*.55,0,7);X.stroke();X.restore();A.txt('?',q.slotX,q.seqY+q.sq*.18,q.sq*.55,'#3a2b35');
  for(let i=0;i<3;i++){const on=s.hold===i,px=q.potX(i),py=q.potY+(on?-8:0);A.el(px,py,40,36,'#fff',INK,3);A.el(px,py,26,24,s.cols[s.opts[i]],INK,3);A.el(px-9,py-8,7,6,'#ffffff99',null,0);if(on&&!s.moved)A.txt('tarik ke atas',px,py-54,13,'#6f6666')}
  if(s.hold>=0){A.el(s.hx,s.hy,s.sq*.55,s.sq*.55,s.cols[s.opts[s.hold]],INK,3);A.el(s.hx-s.sq*.18,s.hy-s.sq*.18,s.sq*.13,s.sq*.13,'#ffffff99',null,0)}
 }};

const SORT={help:{play:'Tarik bola warna ke kotak yang warnanya sama!'},
 init(c){const s=ST();Object.assign(s,{p:'play',score:0,goal:5,cols:['#ef476f','#ffd23f','#4dd0e1'],cur:(c.variant||0)%3,hold:false,hx:0,hy:0,moved:false})},
 drag(nx,ny){const s=ST();if(s.p!='play'||!s.hold)return;s.hx=nx*W();s.hy=ny*H();s.moved=true},
 release(){const s=ST();if(s.p!='play'||!s.hold)return;const w=W(),h=H(),g=G();s.hold=false;if(!s.moved)return;
  for(let i=0;i<3;i++){const bx=w*(.28+i*.27),by=g-105;if(Math.abs(s.hx-bx)<Math.min(110,w*.15)&&Math.abs(s.hy-by)<80){
   if(i===s.cur){s.score++;play('boing');A.burst(bx,by-10,10,['#ffd23f','#fff'],120);s.cheer=.4;if(s.score>=s.goal)win('Sortir rapi! Semua warna masuk kotak.');else s.cur=(s.cur+1+(s.score%2))%3}else{play('tap');say('Kotaknya beda warna — samakan dengan bolanya ya',5)}return}}},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const w=W(),h=H(),px=x*w,py=(y||0)*h;
  if(Math.hypot(px-w*.55,py-h*.33)<52){s.hold=true;s.hx=px;s.hy=py;s.moved=false;play('tap');say('Tarik bola warnanya ke kotak yang sama',2);return}
  say('Tarik bola warnanya ke kotak yang sama',3)},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.14,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Pilih kotak yang warnanya sama — tarik bolanya',w*.55,Math.max(44,h*.13),Math.min(21,w*.031),'#ffffff');
  if(!s.hold){const bx=w*.55,by=h*.33;A.el(bx,by,42,42,s.cols[s.cur],INK,4);A.el(bx-13,by-13,10,10,'#ffffff88',null,0)}
  for(let i=0;i<3;i++){const bx=w*(.28+i*.27),by=g-105;rr(bx,by,Math.min(140,w*.2),96,10,'#fff',INK,4);A.el(bx,by-18,30,24,s.cols[i],INK,3);A.txt('Kotak '+(i+1),bx,by+30,13,'rgb(58,43,54)')}
  if(s.hold){A.el(s.hx,s.hy,44,44,s.cols[s.cur],INK,4);A.el(s.hx-14,s.hy-14,10,10,'#ffffff88',null,0)}
  A.bar(s.score/s.goal,'Sortir',col(),w*.5,g-300)}};

const recycleGeo=()=>{const w=W(),h=H(),g=G();return{w,h,g,ix:w*.55,iy:h*.32,bw:Math.min(190,w*.34),by:g-115,L:w*.28,R:w*.72}};
const recycleDrop=(q,px,py)=>{const s=ST(),overL=Math.abs(px-q.L)<q.bw*.6&&Math.abs(py-q.by)<90,overR=Math.abs(px-q.R)<q.bw*.6&&Math.abs(py-q.by)<90;if(!overL&&!overR)return false;
  const pick=overL?'r':'t',it=s.items[s.i%s.items.length];
  if(pick===it[1]){s.score++;s.i++;play('boing');A.burst(pick==='r'?q.L:q.R,q.by-10,10,['#ffd23f','#fff'],120);if(s.score>=s.goal)win('Buang sampah benar! Semua terpilah.')}else{play('tap');say('Lihat bendanya lagi: bisa didaur ulang?',5)}return true};
const RECYCLE={help:{play:'Seret bendanya ke kotak DAUR ULANG atau SAMPAH yang benar!'},
 init(){const s=ST();Object.assign(s,{p:'play',score:0,goal:5,i:0,hold:false,hx:0,hy:0,moved:false,items:[['botol','r'],['puntung','t'],['kertas','r'],['sisa makanan','t'],['kaleng','r'],['plastik','r'],['daun','t']]})},
 drag(nx,ny){const s=ST();if(s.p!='play'||!s.hold)return;s.hx=nx*W();s.hy=ny*H();s.moved=true},
 release(){const s=ST();if(s.p!='play'||!s.hold)return;const q=recycleGeo();s.hold=false;if(!s.moved)return;if(!recycleDrop(q,s.hx,s.hy))say('Jatuhkan bendanya tepat di kotak DAUR ULANG atau SAMPAH',4)},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const q=recycleGeo(),px=x*q.w,py=(y||0)*q.h;
  if(s.th)return;
  const bin=Math.abs(py-q.by)<90&&(Math.abs(px-q.L)<q.bw*.6?q.L:Math.abs(px-q.R)<q.bw*.6?q.R:0);
  if(bin&&window.CW25){s.hold=false;CW25.toss(s,{x:q.ix,y:q.iy},{x:q.w*.14+70,y:q.g-115},{x:bin,y:q.by},()=>recycleDrop(q,bin,q.by));return}
  if(s.hold){s.hold=false;if(recycleDrop(q,px,py))return}
  if(recycleDrop(q,px,py))return;
  if(Math.hypot(px-q.ix,py-q.iy)<85){s.hold=true;s.hx=px;s.hy=py;s.moved=false;play('tap');return}
  say('Seret bendanya ke kotak DAUR ULANG atau SAMPAH',3)},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e8f5e9');kc(w*.14,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});const q=recycleGeo();
  const it=s.items[s.i%s.items.length],X=window.CWACT.X,bs=Math.min(150,q.bw*.95);
  for(const[n,x,t,c]of[['tonghijau',q.L,'DAUR ULANG','#1e4d33'],['tongmerah',q.R,'SAMPAH','#8c1f3d']]){BENDA.draw(window.CWACT.X,n,x,q.by-8,bs);A.txt(t,x,q.by+bs/2+10,15,c)}
  const f=s.th&&window.CW25?CW25.fly(s,X,g):null;
  if(f)BENDA.draw(window.CWACT.X,it[0],f.x,f.y,70);
  else BENDA.draw(window.CWACT.X,it[0],s.hold?s.hx:q.ix,s.hold?s.hy:q.iy,s.hold?104:92);
  A.bar(s.score/s.goal,'Pilah',col(),w*.5,g-300)}};

const oddGeo=()=>{const w=W(),h=H(),g=G();const cw=Math.min(170,w*.28),ch=Math.min(130,h*.24),cy=Math.max(h*.45,g-235);return{w,h,g,cw,ch,pos:i=>({x:w*.55+((i%2)-.5)*cw*1.15,y:cy+((i/2|0)-.5)*ch*1.15})}};
const ODD={help:{play:'Ketuk tiga bentuk yang SAMA untuk mengumpulkannya. Sisakan yang berbeda!'},
 init(c){const s=ST(),v=c.variant||0;const base=SHAPES[(v*3)%SHAPES.length],diff=SHAPES[(v*3+4)%SHAPES.length];s.cards=[base,base,base,base];s.odd=v%4;s.cards[s.odd]=diff;s.p='play';s.removed=[false,false,false,false];s.count=0},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const q=oddGeo(),px=x*q.w,py=(y||0)*q.h;
  for(let i=0;i<4;i++){const p=q.pos(i);if(Math.abs(px-p.x)<q.cw*.5&&Math.abs(py-p.y)<q.ch*.5){if(s.removed[i])return;
   if(i===s.odd){play('tap');say('Yang ini berbeda — biarkan di tempat ya',4);return}
   s.removed[i]=true;s.count++;play('boing');A.burst(p.x,p.y,8,['#ffd23f','#fff'],120);if(s.count>=3)win('Ketemu yang beda! Tiga yang sama sudah dikumpulkan.')}}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});const q=oddGeo();
  A.txt('Kumpulkan tiga bentuk yang SAMA — sisakan yang berbeda',w*.55,Math.max(44,h*.13),Math.min(20,w*.031),'#ffffff');
  for(let i=0;i<4;i++){const p=q.pos(i);if(s.removed[i]){X.save();X.setLineDash([7,6]);X.lineWidth=3;X.strokeStyle='#c8b8a8';X.beginPath();X.arc(p.x,p.y,q.ch*.34,0,7);X.stroke();X.restore();A.txt('dikumpulkan',p.x,p.y+6,13,'#9b8f8f');continue}
   card(p.x,p.y,q.cw,q.ch,'#fff',null);drawShapeProd(s.cards[i],p.x,p.y,Math.min(q.cw,q.ch)*.28,['#ef476f','#4dd0e1','#ffd23f','#7fd6a5'][i])}
  A.bar(s.count/3,'Kumpul',col(),w*.5,g-300)}};
function drawShapeProd(name,x,y,r,c){return drawShape(name,x,y,r,c)}

const shadowGeo=()=>{const w=W(),h=H(),g=G();const cw=Math.min(145,w*.24),gap=w*.03;return{w,h,g,cw,gap,topX:w*.55,topY:Math.max(120,h*.33),optX:i=>w*.55+(i-1)*(cw+gap),optY:g-160}};
const shadowDrop=(q,px,py)=>{const s=ST();for(let i=0;i<3;i++){if(Math.abs(px-q.optX(i))<q.cw*.6&&Math.abs(py-q.optY)<85){if(s.opts[i]===s.target){play('boing');win('Bayangan cocok!');return true}play('tap');say('Belum cocok — lihat bentuknya lagi ya',5);return true}}return false};
const SHADOW={help:{play:'Tarik bentuk kuning ke bayangan yang cocok dengan bentuknya!'},
 init(c){const s=ST(),v=c.variant||0;const target=SHAPES[(v*2+1)%SHAPES.length];let o=[target,SHAPES[(v*2+4)%SHAPES.length],SHAPES[(v*2+7)%SHAPES.length]];if(new Set(o).size<3)o=[target,SHAPES[(v+2)%SHAPES.length],SHAPES[(v+5)%SHAPES.length]];
  for(let i=2;i>0;i--){const j=(v+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}s.target=target;s.opts=o;s.p='play';Object.assign(s,{hold:false,hx:0,hy:0,moved:false})},
 drag(nx,ny){const s=ST();if(s.p!='play'||!s.hold)return;s.hx=nx*W();s.hy=ny*H();s.moved=true},
 release(){const s=ST();if(s.p!='play'||!s.hold)return;const q=shadowGeo();if(!s.moved){s.hold=false;return}const hit=shadowDrop(q,s.hx,s.hy);s.hold=false;if(!hit)say('Jatuhkan bentuknya tepat di atas bayangan',4)},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const q=shadowGeo(),px=x*q.w,py=(y||0)*q.h;
  if(s.hold){s.hold=false;if(shadowDrop(q,px,py))return}
  if(Math.hypot(px-q.topX,py-q.topY)<Math.min(q.w*.12,90)){s.hold=true;s.hx=px;s.hy=py;s.moved=false;play('tap');say('Tarik bentuk kuning ke bayangannya yang sama',2);return}
  say('Tarik bentuk kuning ke bayangannya yang sama',3)},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});const q=shadowGeo();
  A.txt('Cocokkan bentuk dengan bayangannya — tarik bentuk kuning',w*.55,Math.max(44,h*.13),Math.min(20,w*.031),'#ffffff');
  for(let i=0;i<3;i++){const qx=q.optX(i),qy=q.optY;card(qx,qy,q.cw,130,'#fff',null);drawShapeProd(s.opts[i],qx,qy,Math.min(q.cw,130)*.32,'#4a3b36')}
  const px=s.hold?s.hx:q.topX,py=s.hold?s.hy:q.topY;drawShapeProd(s.target,px,py,Math.min(w*.09,h*.1),'#ffd23f');
  if(!s.hold){X.save();X.setLineDash([7,6]);X.lineWidth=3;X.strokeStyle='#ef476f';X.beginPath();X.arc(q.topX,q.topY,Math.min(w*.11,h*.12),0,7);X.stroke();X.restore()}
  }};

const SPELL={help:{play:'Tap huruf sesuai urutan!'},
 init(c){const s=ST(),v=c.variant||0;const WS=['UBI','BOLA','SODA','BUKU','TALI','KUNCI'];s.word=WS[v%WS.length];s.idx=0;s.letters=s.word.split('');
  for(let i=s.letters.length-1;i>0;i--){const j=(v+i*3)%(i+1);[s.letters[i],s.letters[j]]=[s.letters[j],s.letters[i]]}s.p='play'},
 tap(x){const s=ST();if(s.p!='play')return;const n=s.letters.length,i=clamp(Math.floor(x*n),0,n-1);if(s.letters[i]===s.word[s.idx]){s.idx++;play('tap');if(s.idx>=s.word.length)win('Ejaan benar: '+s.word+'!')}else{play('tap');say('Coba huruf lain, pelan-pelan — lihat kata di atas')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Susun kata:',w*.55,h*.14,20,'#ffffff');const word=s.word,bw=Math.min(56,w*.1);
  for(let i=0;i<word.length;i++){const qx=w*.55+(i-(word.length-1)/2)*bw*1.15;card(qx,h*.29,bw*.9,bw,'#fff',i<s.idx?word[i]:'_',22)}
  const n=s.letters.length,lw=Math.min(90,(w*.74)/n);for(let i=0;i<n;i++){const qx=w*.55+(i-(n-1)/2)*lw*1.08,qy=g-160;card(qx,qy,lw-8,84,'#fff',s.letters[i],34)}
  A.bar(s.idx/word.length,'Eja',col(),w*.5,g-300)}};

const labelGeo=()=>{const w=W(),h=H(),g=G();return{w,h,g,sx:w*.55,sy:h*.37,sr:Math.min(w*.11,h*.145),ty:g-118,spread:Math.min(185,w*.27)}};
const labelHome=i=>{const q=labelGeo();return{x:q.sx+(i-1)*q.spread,y:q.ty}};
const GEO_SIDES={'Segitiga':3,'Persegi':4,'Persegi Panjang':4,'Segi Lima':5,'Segi Enam':6,'Segi Delapan':8,'Belah Ketupat':4};
const GEO_SYM={'Lingkaran':360,'Segitiga':120,'Persegi':90,'Persegi Panjang':180,'Segi Lima':72,'Segi Enam':60,'Segi Delapan':45,'Bintang':72,'Belah Ketupat':180,'Hati':360,'Setengah Lingkaran':360};
const geoRotOK=(name,rot,goal)=>{const per=GEO_SYM[name]||360;let d=((rot-goal)%per+per)%per;return d<1||per-d<1};
const geoDrawRot=(name,x,y,r,c,deg)=>{if(!deg){drawShapeProd(name,x,y,r,c);return}X.save();X.translate(x,y);X.rotate(deg*Math.PI/180);X.translate(-x,-y);drawShapeProd(name,x,y,r,c);X.restore()};
const labelTryPlace=s=>{if(s.hold<0||s.done)return;const q=labelGeo(),p=s.pieces[s.hold];s.hold=-1;s.moved=false;const d=Math.hypot(p.x-q.sx,p.y-q.sy);
 if(d<q.sr*1.15&&p.name===s.ans){
  if(s.mission===1&&!geoRotOK(p.name,p.rot||0,s.frameRot)){p.ret={x0:p.x,y0:p.y,t0:performance.now()};play('tap');say('Bentuknya benar — putar dulu sampai pas dengan bingkainya',5);return}
  s.done=true;p.x=q.sx;p.y=q.sy;p.ret=null;play('boing');win((window.CWLOCALE==='en'?"It's a ":'Bentuk ')+s.ans+'!');return}
 p.ret={x0:p.x,y0:p.y,t0:performance.now()};if(d<q.sr*1.7){play('tap');say('Itu '+p.name+' — seret bentuk yang sama dengan bingkai ya')}};
const LABEL={help:{play:'Seret bentuk yang cocok ke bingkainya!'},
 init(c){const s=ST(),v=c.variant||0;const ans=SHAPES[(v*3+2)%SHAPES.length];let o=[ans,SHAPES[(v*3+5)%SHAPES.length],SHAPES[(v*3+8)%SHAPES.length]];if(new Set(o).size<3)o=[ans,SHAPES[(v+1)%SHAPES.length],SHAPES[(v+4)%SHAPES.length]];
  for(let i=2;i>0;i--){const j=(v+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}s.ans=ans;s.opts=o;
  s.mission=v%4;if(s.mission===2&&!GEO_SIDES[ans])s.mission=3;
  s.frameRot=[45,90,135,180,225,270,315][v%7];
  const sides=GEO_SIDES[ans];let wrongs=[3,4,5,6,8].filter(n=>n!==sides);s.sideOpts=[sides,wrongs[v%wrongs.length],wrongs[(v+1)%wrongs.length],wrongs[(v+3)%wrongs.length]];
  for(let i=3;i>0;i--){const j=(v+i*2)%(i+1);[s.sideOpts[i],s.sideOpts[j]]=[s.sideOpts[j],s.sideOpts[i]]}
  s.pieces=o.map(name=>({name,x:0,y:0,ret:null,init:false,rot:name===ans&&s.mission===1?(s.frameRot+90*((v%3)+1))%360:(v*45)%360}));s.hold=-1;s.moved=false;s.done=false;s.p='play'},
 tap(x,side,y){const s=ST();if(s.p!='play'||s.done)return;const q=labelGeo(),px=x*q.w,py=(y||0)*q.h;
  if(s.th)return;
  if(s.mission===2){const cw=Math.min(120,q.w*.2),gap=q.w*.04,gy=q.g-118;for(let i=0;i<4;i++){const cx=q.w*.55+(i-1.5)*(cw+gap);if(Math.abs(px-cx)<cw*.5&&Math.abs(py-gy)<52){if(s.sideOpts[i]===GEO_SIDES[s.ans]){play('boing');win(s.ans+' punya '+GEO_SIDES[s.ans]+' sisi!')}else{play('tap');say('Hitung lagi sisinya ya — pelan-pelan',4)}return}}return}
  if(s.mission===3){const i=s.pieces.findIndex(pp=>pp.init&&Math.hypot(px-pp.x,py-pp.y)<q.sr*1.35);if(i>=0){if(s.pieces[i].name===s.ans){play('boing');win((window.CWLOCALE==='en'?"It's a ":'Bentuk ')+s.ans+'!')}else{play('tap');say('Itu '+s.pieces[i].name+' — cari yang diminta di atas ya',4)}}return}
  if(s.mission===1){const bx=q.w*.86,by=q.g-52;if(Math.hypot(px-bx,py-by)<62){const pi=s.hold>=0?s.hold:s.pieces.findIndex(pp=>pp.name===s.ans);if(pi>=0){s.pieces[pi].rot=((s.pieces[pi].rot||0)+45)%360;play('tap')}return}}
  if(s.hold>=0){const p=s.pieces[s.hold];
   if(Math.hypot(px-q.sx,py-q.sy)<q.sr*1.35){p.x=px;p.y=py;labelTryPlace(s);return}
   const j=s.pieces.findIndex((pp,i)=>i!==s.hold&&pp.init&&Math.hypot(px-pp.x,py-pp.y)<q.sr*1.3);
   if(j>=0){s.hold=j;s.moved=false;play('tap')}return}
  const i=s.pieces.findIndex(pp=>pp.init&&Math.hypot(px-pp.x,py-pp.y)<q.sr*1.3);
  if(i>=0){s.hold=i;s.moved=false;s.pieces[i].ret=null;play('tap')}},
 drag(nx,ny){const s=ST();if(s.p!='play'||s.done||s.mission>=2||s.hold<0)return;const q=labelGeo(),p=s.pieces[s.hold];const tx=nx*q.w,ty=ny*q.h;if(Math.hypot(tx-p.x,ty-p.y)>4)s.moved=true;p.x=tx;p.y=ty;p.ret=null},
 release(){const s=ST();if(s.p!='play'||s.hold<0||s.mission>=2||s.th)return;if(s.moved){labelTryPlace(s);return}
  const q=labelGeo(),p=s.pieces[s.hold];if(!window.CW25)return;CW25.toss(s,{x:p.x,y:p.y},{x:q.w*.1+62,y:q.g-115},{x:q.sx,y:q.sy},()=>{p.x=q.sx;p.y=q.sy;labelTryPlace(s)})},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const q=labelGeo(),pf=s.ans.includes('Panjang')?.72:1;
  if(s.th&&window.CW25){const p=s.pieces[s.hold],f=CW25.fly(s,window.CWACT.X,g);if(f&&p){p.x=f.x;p.y=f.y}}
  const banner=s.mission===2?('Berapa sisi '+s.ans+'?'):s.mission===3?('Ketuk bentuk: '+s.ans+'!'):s.mission===1?'Putar bentuknya sampai pas dengan bingkainya!':'Seret bentuk yang cocok ke bingkainya!';
  A.txt(banner,q.sx,h*.16,21,'#ffffff');
  if(s.mission===2){
   drawShapeProd(s.ans,q.sx,q.sy,q.sr*1.15,'#ffd23f');
   X.save();X.setLineDash([9,8]);X.lineWidth=3;X.strokeStyle='#ef476f';X.beginPath();X.arc(q.sx,q.sy,q.sr*1.45,0,7);X.stroke();X.restore();
   const cw=Math.min(120,w*.2),gap=w*.04,gy=g-118;
   for(let i=0;i<4;i++){const cx=w*.55+(i-1.5)*(cw+gap);card(cx,gy,cw,84,'#fff',String(s.sideOpts[i]),30)}
   A.txt('Hitung sisinya pelan-pelan ya',q.sx,gy+72,16,'#ffffff');
   return;
  }
  if(s.mission!==3){
   if(s.mission===1){X.save();X.globalAlpha=.32;geoDrawRot(s.ans,q.sx,q.sy,q.sr*pf,'#f7ecd2',s.frameRot);X.restore();
    const ta=(s.frameRot-90)*Math.PI/180;X.save();X.lineWidth=5;X.strokeStyle='#ef476f';X.beginPath();X.moveTo(q.sx+Math.cos(ta)*q.sr*1.32,q.sy+Math.sin(ta)*q.sr*1.32);X.lineTo(q.sx+Math.cos(ta)*q.sr*1.62,q.sy+Math.sin(ta)*q.sr*1.62);X.stroke();X.restore()}
   else drawShapeProd(s.ans,q.sx,q.sy,q.sr*pf,'#f7ecd2');
   X.save();X.setLineDash([9,8]);X.lineWidth=3;X.strokeStyle='#ef476f';X.beginPath();X.arc(q.sx,q.sy,q.sr*1.32,0,7);X.stroke();X.restore();
   if(s.hold>=0){X.save();X.globalAlpha=.22+.1*Math.sin(performance.now()/220);geoDrawRot(s.ans,q.sx,q.sy,q.sr*pf,'#ef476f',s.mission===1?s.frameRot:0);X.restore()}
   if(s.mission===1){const bx=w*.86,by=g-52,pu=1+Math.sin(performance.now()/300)*.05;X.save();X.translate(bx,by);X.scale(pu,pu);rr(0,0,118,52,14,'#57b47e',INK,3);A.txt('PUTAR',0,6,18,'#ffffff');X.restore()}
  }
  const PCOL=['#ef476f','#ffd23f','#4dd0e1'];
  (s.pieces||[]).forEach((p,i)=>{const hm=labelHome(i);if(!p.init){p.x=hm.x;p.y=hm.y;p.init=true}
   if(p.ret){const k=Math.min(1,(performance.now()-p.ret.t0)/350),e=1-Math.pow(1-k,3);p.x=p.ret.x0+(hm.x-p.ret.x0)*e;p.y=p.ret.y0+(hm.y-p.ret.y0)*e;if(k>=1)p.ret=null}
   const bob=(s.hold===i||p.ret)?0:Math.sin(performance.now()/450+i*2.1)*4,yy=p.y+bob,pr=q.sr*(s.hold===i?1.08:.95)*(p.name.includes('Panjang')?.72:1);
   A.el(p.x,yy+pr*.82,pr*.75,9,'#3a2b3522',null,0);geoDrawRot(p.name,p.x,yy,pr,PCOL[i%3],s.mission===1?(p.rot||0):0);
   if(s.hold===i){X.save();X.setLineDash([6,6]);X.lineWidth=2.5;X.strokeStyle='#ef476f';X.beginPath();X.arc(p.x,yy,pr*1.24,0,7);X.stroke();X.restore()}});
 }};

const colorOpts=s=>{const rest=[0,1,2,3,4].filter(k=>k!==s.cur);const st=(s.variant+s.score)%4;const pick=[rest[st%4],rest[(st+1)%4],rest[(st+2)%4]];const o=[s.cur,...pick];
  for(let i=3;i>0;i--){const j=(s.variant+s.score+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o};
const colorGeo=()=>{const w=W(),h=H(),g=G();return{w,h,g,cx:w*.55,cy:Math.max(120,h*.34),pots:[0,1,2,3].map(i=>({x:w*(.28+i*.16),y:g-110}))}};
const colorPour=(q,idx)=>{const s=ST();if(s.opts[idx]===s.cur){s.score++;play('boing');A.burst(q.cx,q.cy,12,['#ffd23f','#fff',s.cols[s.cur]],140);if(s.score>=s.goal)win('Warna pas semua!');else{s.cur=(s.cur+1+s.score)%5;s.opts=colorOpts(s)}}else{play('tap');say('Warnanya belum sama — lihat contoh di gelas ya',5)}s.hold=-1};
const COLORFIX={help:{play:'Tarik cat yang warnanya sama ke gelas contoh!'},
 init(c){const s=ST();s.p='play';s.variant=c.variant||0;s.cols=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb'];s.score=0;s.goal=4;s.cur=s.variant%5;s.opts=colorOpts(s);Object.assign(s,{hold:-1,hx:0,hy:0,moved:false})},
 drag(nx,ny){const s=ST();if(s.p!='play'||s.hold<0)return;s.hx=nx*W();s.hy=ny*H();s.moved=true},
 release(){const s=ST();if(s.p!='play'||s.hold<0)return;const q=colorGeo();if(!s.moved)return;if(Math.hypot(s.hx-q.cx,s.hy-q.cy)<q.w*.12)colorPour(q,s.hold);else s.hold=-1},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const q=colorGeo(),px=x*q.w,py=(y||0)*q.h;
  if(s.hold>=0){if(Math.hypot(px-q.cx,py-q.cy)<q.w*.12){colorPour(q,s.hold);return}s.hold=-1}
  for(let i=0;i<4;i++){if(Math.hypot(px-q.pots[i].x,py-q.pots[i].y)<44){s.hold=i;s.hx=px;s.hy=py;s.moved=false;play('tap');return}}
  say('Tarik cat yang warnanya sama ke gelas contoh',3)},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});const q=colorGeo();
  A.txt('Tuang cat ke gelas — warnanya harus sama dengan contoh',w*.55,Math.max(44,h*.13),Math.min(20,w*.031),'#ffffff');
  A.el(q.cx,q.cy,q.w*.085,q.w*.085,'#fff',INK,4);A.el(q.cx,q.cy-4,q.w*.065,q.w*.065,s.cols[s.cur],null,0);A.el(q.cx-q.w*.025,q.cy-q.w*.04,q.w*.014,q.w*.012,'#ffffff99',null,0);A.txt('contoh',q.cx,q.cy+q.w*.13,15,'#3a2b35');
  for(let i=0;i<4;i++){const p=q.pots[i],on=s.hold===i;A.el(p.x,p.y+(on?-8:0),40,36,'#fff',INK,3);A.el(p.x,p.y+(on?-8:0),27,25,s.cols[s.opts[i]],INK,3);A.el(p.x-9,p.y+(on?-15:-6),7,6,'#ffffff99',null,0)}
  if(s.hold>=0){A.el(s.hx,s.hy,30,28,s.cols[s.opts[s.hold]],INK,3);A.el(s.hx-10,s.hy-9,7,6,'#ffffff99',null,0)}
  A.bar(s.score/s.goal,'Warna',col(),w*.5,g-300)}};

const BRIDGE={help:{play:'Tap untuk memasang papan jembatan!'},
 init(){Object.assign(ST(),{p:'play',n:0,goal:5})},
 tap(){const s=ST();if(s.p!='play')return;s.n++;play('tap');A.burst(W()*.55,G()-120,6);if(s.n>=s.goal)win('Jembatan jadi!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#dff6ff');kc(w*.15,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.shape(`M0 ${g+60}V${g-70}H${w*.36}L${w*.4} ${g+60}Z`,'#8fbf8a',INK,4);A.shape(`M${w} ${g+60}V${g-70}H${w*.64}L${w*.6} ${g+60}Z`,'#8fbf8a',INK,4);
  for(let i=0;i<s.n;i++){const qx=w*(.41+i*.04),qy=g-80;rr(qx,qy,w*.07,26,4,'#d8a05a',INK,3)}
  A.txt('Jurang',w*.5,g-110,18,'#3a2b35');A.bar(s.n/s.goal,'Jembatan',col(),w*.5,g-300)}};

const KEYPAD={help:{play:'Tap angka sesuai kode!'},
 init(c){const s=ST(),v=c.variant||0;s.code=[1+v%9,1+(v*3+2)%9,1+(v*5+4)%9];s.idx=0;s.p='play'},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const w=W(),h=H(),cx=w*.58,cy=h*.54,sz=Math.min(w*.13,h*.17);
  const px=x*w,py=(y||0)*h,col=Math.floor((px-(cx-1.5*sz))/sz),row=Math.floor((py-(cy-1.5*sz))/sz);if(col<0||col>2||row<0||row>2)return;
  const d=row*3+col+1;if(d===s.code[s.idx]){s.idx++;play('tap');if(s.idx>=s.code.length)win('Kode benar!')}else{play('tap');say('Coba angka lain — kode ada di atas ya')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Kode: '+s.code.join(' '),w*.58,h*.16,22,'#ffffff');const cx=w*.58,cy=h*.54,sz=Math.min(w*.13,h*.17);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const bx=cx+(c-1)*sz,by=cy+(r-1)*sz;rr(bx,by,sz-8,sz-8,10,'#fff',INK,3);A.txt(String(r*3+c+1),bx,by+8,Math.min(26,sz*.36),'rgb(58,43,54)')}
  A.bar(s.idx/s.code.length,'Kode',col(),w*.5,g-300)}};

const CLOCK={help:{play:'Tap untuk memutar jarum ke angka hijau!'},
 init(c){const s=ST(),v=c.variant||0;s.target=1+v%11;s.a=0;s.p='play'},
 tap(){const s=ST();if(s.p!='play')return;s.a=(s.a+1)%12;play('tap');if(s.a===s.target)win('Jam tepat!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.58,cy=h*.47,R=Math.min(w*.17,h*.27);bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.el(cx,cy,R+8,R+8,'#fff',INK,5);
  for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6;A.line([[cx+Math.cos(a)*R*.82,cy+Math.sin(a)*R*.82],[cx+Math.cos(a)*R*.94,cy+Math.sin(a)*R*.94]],i===s.target?'#45b36b':'#b7a99a',i===s.target?8:3)}
  const ta=-Math.PI/2+s.target*Math.PI/6;A.el(cx+Math.cos(ta)*R*.78,cy+Math.sin(ta)*R*.78,11,11,'#45b36b',INK,2);
  const a=-Math.PI/2+s.a*Math.PI/6;A.line([[cx,cy],[cx+Math.cos(a)*R*.72,cy+Math.sin(a)*R*.72]],'#e5484d',7);A.el(cx,cy,9,9,'#4a3b36');
  }};

const KITE={help:{play:'Tahan untuk menerbangkan layang pelan-pelan, lepas saat layang di antara dua garis hijau!'},
 init(){Object.assign(ST(),{p:'play',v:0,held:false})},
 press(){const s=ST();if(s.p=='play')s.held=true},
 release(){const s=ST();if(s.p!='play'||!s.held)return;s.held=false;if(s.v>=.48&&s.v<=.94)win('Layang terbang pas!');else{const tinggi=s.v>.94;s.v=0;play('tap');say(tinggi?'Kelewat tinggi — lepas tepat di antara dua garis hijau':'Belum sampai garis hijau — tahan sedikit lagi')}},
 up(dt){const s=ST();if(s.p!='play')return;if(s.held)s.v=Math.min(1,s.v+dt*.4);else s.v=Math.max(0,s.v-dt*.6)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#bfe8ff');kc(w*.24,g,{key:'h',mood:s.held?'focus':'idle',arm:s.held?-1.35:-.4});
  const kx=w*.68,ky=g-110-s.v*170,sw=Math.sin(T()*4)*14;
  /* zona hijau digambar tepat di ketinggian layang yang menang (v .48 s/d .94) */
  const zyT=g-110-.94*170,zyB=g-110-.48*170,zx0=w*.54,zx1=w*.85,inZ=s.v>=.48&&s.v<=.94;
  A.shape(`M${zx0} ${zyT}H${zx1}V${zyB}H${zx0}Z`,'#57b47e44',null);
  A.line([[zx0,zyT],[zx1,zyT]],'#2fa45a',5);A.line([[zx0,zyB],[zx1,zyB]],'#2fa45a',5);
  A.line([[w*.24+20,g-110],[kx+sw*.4,ky+40]],'#8a6a4a',2);A.line([[kx+sw-34,ky],[kx+sw,ky-26],[kx+sw+34,ky],[kx+sw,ky+40]],'#ffe06680',2);
  A.shape(`M${kx+sw} ${ky-30}L${kx+sw+40} ${ky-2}L${kx+sw} ${ky+42}L${kx+sw-40} ${ky-2}Z`,'#ef476f',INK,3);A.line([[kx+sw,ky-30],[kx+sw,ky+42]],'#ffd23f',3);A.line([[kx+sw-40,ky-2],[kx+sw+40,ky-2]],'#ffd23f',3);
  A.txt(inZ?'LEPAS sekarang!':(s.held?'Tahan terus…':'Tekan & tahan'),(zx0+zx1)/2,zyT-16,17,inZ?'#1d7a3a':'#3a2b35');
  A.bar(s.v,'Layang',col(),w*.5,g-300)}};

const PLANT={help:{play:'Ketuk pelan-pelan untuk menyiram tanaman'},
 init(){Object.assign(ST(),{p:'play',v:0,goal:6,puff:0})},
 tap(){const s=ST();if(s.p!='play')return;s.v++;s.puff=.2;play('tap');A.burst(W()*.62,G()-150,6);if(s.v>=s.goal)win('Tanaman subur!')},
 up(dt){ST().puff=Math.max(0,(ST().puff||0)-dt)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=Math.min(1,s.v/s.goal);bg('#dff6ff');kc(w*.24,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const px=w*.66,py=g-20;rr(px,py,110,70,10,'#d98b5f',INK,4);A.el(px,py-36,60,12,'#8a5a3a',INK,3);
  const stH=20+v*150;A.line([[px,py-40],[px,py-40-stH]],'#45b36b',10);
  for(let i=0;i<Math.ceil(v*4);i++){const yy=py-60-i*34,side=i%2?1:-1;A.el(px+side*28,yy,26,12,side>0?'#7fd6a5':'#57b47e',INK,3)}
  if(v>.85)A.el(px,py-45-stH,24,24,'#ff8fa8',INK,3);
  A.el(px-70,py-70+Math.sin(T()*6)*5,24,16,'#4dd0e1',INK,3);A.line([[px-88,py-78],[px-104,py-96]],'#4dd0e1',7);
  A.bar(s.v/s.goal,'Siram',col(),w*.5,g-300)}};

const MAGNET={help:{play:'Geser jari ke kanan pelan-pelan untuk menarik benda ke magnet!'},
 init(){Object.assign(ST(),{p:'play',prog:0,lx:null})},
 tap(x){const s=ST();if(s.p!='play')return;s.prog=Math.min(1,s.prog+(x>.5?.16:.07));play('tap');if(s.prog>=.95)win('Benda tertarik magnet!')},
 drag(x){const s=ST();if(s.p!='play')return;if(s.lx!=null)s.prog=Math.min(1,s.prog+Math.max(0,x-s.lx)*1.4);s.lx=x;play('tap');if(s.prog>=.95)win('Benda tertarik magnet!')},
  up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const mx=w*.82,my=g-150;A.shape(`M${mx-34} ${my+60}V${my}a42 42 0 0 1 84 0V${my+60}H${mx+24}V${my}a24 24 0 0 0-48 0V${my+60}Z`,'#ef476f',INK,4);
  A.txt('MAGNET',mx,my+86,15,'#3a2b35');
  const ox=w*.24+(w*.5)*s.prog,oy=g-150;card(ox,oy,Math.min(150,w*.24),74,'#fff',obj().slice(0,12),16);
  A.line([[ox+60,oy],[mx-44,oy]],'#ffd23f88',5);
  A.bar(s.prog,'Tarik',col(),w*.5,g-300)}};

const GEAR={help:{play:'Ketuk seirama napas untuk memutar roda gigi'},
 init(){Object.assign(ST(),{p:'play',v:0})},
 tap(){const s=ST();if(s.p!='play')return;if(T()-(s.lt||-9)<.3)return;s.lt=T();s.v=Math.min(1,s.v+.12);play('tap');if(s.v>=1)win('Roda gigi berputar!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=s.v;bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const gear=(cx,cy,r,c,dir)=>{const a=T()*v*16*dir;A.el(cx,cy,r,r,c,INK,4);for(let i=0;i<10;i++){const q=a+i*Math.PI/5;A.line([[cx+Math.cos(q)*r*.85,cy+Math.sin(q)*r*.85],[cx+Math.cos(q)*r*1.16,cy+Math.sin(q)*r*1.16]],c,12)}A.el(cx,cy,r*.28,r*.28,'#fff6dc',INK,3)};
  gear(w*.56,h*.42,Math.min(w*.11,h*.17),'#ef476f',1);gear(w*.72,h*.55,Math.min(w*.08,h*.13),'#4dd0e1',-1);gear(w*.42,h*.58,Math.min(w*.075,h*.12),'#ffd23f',-1);
  A.bar(s.v,'Gigi',col(),w*.5,g-300)}};

const CIRCUIT={help:{play:'Tap semua sakelar sampai lampu menyala!'},
 init(){Object.assign(ST(),{p:'play',on:[false,false,false]})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const w=W(),h=H();for(let i=0;i<3;i++){const sx=w*(.3+i*.15),sy=h*.58;if(Math.hypot(x*w-sx,(y||0)*h-sy)<48&&!s.on[i]){s.on[i]=true;play('tap');if(s.on.every(Boolean))win('Lampu menyala!')}}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),n=s.on.filter(Boolean).length;bg('#e0f7fa');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const bx=w*.68,by=h*.32;A.el(bx,by,44,48,n===3?'#ffd23f':'#c9ced6',INK,4);A.shape(`M${bx-16} ${by+42}h32v22h-32Z`,'#8a98a5',INK,3);
  if(n===3)for(let i=0;i<6;i++){const q=T()*2+i*1.05;A.line([[bx+Math.cos(q)*60,by+Math.sin(q)*60],[bx+Math.cos(q)*80,by+Math.sin(q)*80]],'#ffd23f',5)}
  for(let i=0;i<3;i++){const sx=w*(.3+i*.15),sy=h*.58;A.line([[sx,sy+34],[sx,h*.58+70],[bx-20,h*.58+70],[bx,by+64]],s.on[i]?'#45b36b':'#b7a99a',5);
   rr(sx,sy,54,54,10,s.on[i]?'#7fd6a5':'#fff',INK,3);A.el(sx,sy+(s.on[i]?-10:10),12,12,s.on[i]?'#45b36b':'#b7a99a',INK,2);A.txt(String(i+1),sx,sy+38,12,'#3a2b35')}
  A.bar(n/3,'Lampu',col(),w*.5,g-300)}};

const VALVE={help:{play:'Ketuk ◀ / ▶ di bawah untuk menyambung pipa!'},
 init(c){const s=ST(),v=c.variant||0;s.ang=((v%3)+1);s.p='play'},
 tap(x,side,y){const s=ST();if(s.p!='play')return;if((y||0)*H()<H()*.55)return;s.ang=(s.ang+(x<.5?-1:1)+4)%4;play('tap');if(s.ang===0)win('Pipa tersambung!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.58,cy=h*.4,R=Math.min(w*.1,h*.16);bg('#e8f5e9');kc(w*.12,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.line([[cx,cy+R*2.6],[cx,g-40]],'#8a98a5',22);A.line([[cx-R*2.6,cy],[cx-70,cy]],'#8a98a5',22);
  X.save();X.translate(cx,cy);X.rotate(s.ang*Math.PI/2);A.el(0,0,R,R,R*.55,'#4dd0e1',INK,4);A.shape(`M${-R*.4} 0H${-R*2.6}V50H${R*2.6}V0H${R*.4}Z`,'#8a98a5',INK,4);A.el(0,0,R*.28,R*.28,'#fff',INK,3);X.restore();
  const by=g-110;A.el(w*.32,by,42,34,'#ffd23f',INK,4);A.txt('◀',w*.32,by+9,28,'#3a2b35');A.el(w*.68,by+6,42,34,'#ffd23f',INK,4);A.txt('▶',w*.68,by+15,28,'#3a2b35');
  }};

const RHYTHM={help:{play:'Ketuk mengikuti napas — lingkaran kecil masuk cincin hijau!'},
 init(){Object.assign(ST(),{p:'play'})},
 tap(x,side,py){const s=ST();if(s.p!='play')return;const cx=W()*.58,cy=H()*.45,RR=Math.min(W()*.16,H()*.26);if(Math.hypot(x*W()-cx,(py||0)*H()-cy)>RR+45){say('Tap cincinnya!',4);return}const q=.5+.5*Math.sin(T()*(1.5+(s.hits||0)*.3));if(q>.42&&q<.95){s.hits=(s.hits||0)+1;play('boing');if(s.hits>=3)win('Tepat irama 3 kali!');else say('Pas! '+s.hits+'/3',4)}else{play('tap');say('Sabar… ketuk saat lingkaran kecil di cincin hijau')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.58,cy=h*.45,R=Math.min(w*.16,h*.26),q=.5+.5*Math.sin(T()*(1.5+(s.hits||0)*.3));bg('#fff4d6');A.txt('Pas '+(s.hits||0)+'/3',cx,cy-R-24,20,'#3a2b35');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.el(cx,cy,R,R,'#fff',INK,4);A.el(cx,cy,R*.86,R*.86,'#57b47e55',null);A.el(cx,cy,R*.68,R*.68,'#fff',INK,2);A.el(cx,cy,R*(.42+q*.5),R*(.42+q*.5),'#ef476f',INK,4);
  }};

const CHARGE={help:{play:'Ketuk pelan-pelan untuk mengisi baterai sampai penuh'},
 init(){Object.assign(ST(),{p:'play',v:0,goal:.86})},
 tap(){const s=ST();if(s.p!='play')return;if(T()-(s.lt||-9)<.28)return;s.lt=T();s.v=Math.min(1.05,s.v+.11);play('tap');if(s.v>=s.goal)win('Baterai penuh!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=Math.min(1,s.v/s.goal);bg('#e8f5e9');kc(w*.14,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const bx=w*.58,by=h*.46,bw=Math.min(120,w*.16),bh=Math.min(220,h*.42);rr(bx,by,bw+16,bh+16,18,'#fff',INK,5);rr(bx,by-bh/2-18,bw*.38,26,8,'#4a3b36',INK,4);
  const fh=bh*Math.min(1,v);rr(bx,by+bh/2-fh/2,bw-12,fh,10,v>.7?'#45b36b':'#ffd23f',INK,2);A.txt('!',bx,by+10,32,'#3a2b35');
  A.bar(v,'Daya',col(),w*.5,g-300)}};

const TIDY={help:{play:'Ketuk barang-barang itu pelan-pelan sampai rapi'},
 init(){const s=ST();s.p='play';s.items=[];for(let i=0;i<6;i++)s.items.push({x:W()*(.32+(i%3)*.19),y:H()*(.38+(i/3|0)*.19),c:['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68'][i],done:false});s.done=0},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H();const it=s.items.find(o=>!o.done&&Math.hypot(o.x-px,o.y-py)<64);if(it){it.done=true;s.done++;play('boing');A.burst(it.x,it.y,8);if(s.done>=6)win('Semua rapi!')}else play('tap')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  s.items.forEach(it=>{if(it.done)return;rr(it.x,it.y,46,46,10,it.c,INK,3);A.el(it.x-8,it.y-8,6,6,'#fff8')});
  const bx=w*.82,by=g-100;rr(bx,by,Math.min(150,w*.2),120,14,'#d8a05a',INK,4);A.txt('KOTAK',bx,by+8,16,'#3a2b35');
  A.bar(s.done/6,'Rapi',col(),w*.5,g-300)}};

const FEED={help:{play:'Ketuk pelan-pelan untuk memberi ikan ke kucing'},
 init(){Object.assign(ST(),{p:'play',n:0,goal:5,fish:[]})},
 tap(){const s=ST();if(s.p!='play')return;s.n++;s.fish.push({t:0});play('boing');if(s.n>=s.goal)win('Kucing kenyang!')},
 up(dt){const s=ST();for(const f of s.fish)f.t+=dt*1.8;s.fish=s.fish.filter(f=>f.t<1)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#dff6ff');kc(w*.5,g,{key:'t',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-.9});
  const mx=w*.5-19,my=g-125;for(const f of s.fish){const q=Math.min(1,f.t),fx=w*.88+(mx-w*.88)*q,fy=h*.22+(my-h*.22)*q-Math.sin(q*Math.PI)*60;fish(fx,fy,1.1)}
  A.el(w*.74,g-30,46,16,'#ffd23f',INK,3);A.txt('ikan',w*.74,g-28,14,'#3a2b35');
  A.bar(s.n/s.goal,'Ikan',col(),w*.5,g-300)}};

/* Lompat Batu — tanah natural: rumput bergelombang + serbuk tanah (butiran, gumpalan, kerikil). */
function soilGrain(s,w,h,g){
  if(s._soil&&s._soilW===w&&s._soilH===h&&s._soilG===g)return s._soil;
  let seed=987654321;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const top=g-38;
  const cols=['#7a5a3a','#8a6a4a','#9c7a52','#6b4c30','#a98359','#5d4330','#b59066','#84603f'];
  const grains=[],clods=[],pebbles=[],tufts=[];
  const n=Math.max(160,Math.round(w*0.75));
  for(let i=0;i<n;i++){
    const y=top+6+Math.pow(rnd(),1.2)*(h-top-4);
    const sz=1+rnd()*2.2;
    grains.push({x:rnd()*w,y,rx:sz*(.8+rnd()*.7),ry:sz*(.55+rnd()*.5),c:cols[(rnd()*cols.length)|0],a:.5+rnd()*.42,r:rnd()*3});
  }
  for(let i=0;i<Math.round(w/42);i++)clods.push({x:rnd()*w,y:top+9+rnd()*(h-top-11),r:3+rnd()*4.5,c:cols[(rnd()*5)|0]});
  for(let i=0;i<Math.round(w/95);i++)pebbles.push({x:rnd()*w,y:top+10+rnd()*(h-top-14),r:2.4+rnd()*2.6,c:['#b9b2a4','#d6cdb9','#9d9282'][(rnd()*3)|0]});
  for(let x=10;x<w;x+=18+rnd()*22)tufts.push([x,8+rnd()*11,3+rnd()*4]);
  s._soil={grains,clods,pebbles,tufts};s._soilW=w;s._soilH=h;s._soilG=g;
  return s._soil;
}
function drawSoilGround(s,w,h,g){
  const soil=soilGrain(s,w,h,g),top=g-39;
  X.save();
  /* badan tanah dengan tepi rumput bergelombang */
  X.beginPath();X.moveTo(0,top);
  for(let x=0;x<=w+12;x+=12)X.lineTo(x,top+Math.sin(x*.05)*2.2+Math.sin(x*.13+1.4)*1.1);
  X.lineTo(w,h);X.lineTo(0,h);X.closePath();
  const gr=X.createLinearGradient(0,top,0,h);
  gr.addColorStop(0,'#9b764d');gr.addColorStop(.22,'#8a6a4a');gr.addColorStop(1,'#6a4e34');
  X.fillStyle=gr;X.fill();
  /* tudung rumput di tepi atas */
  X.beginPath();X.moveTo(0,top);
  for(let x=0;x<=w+12;x+=12)X.lineTo(x,top+Math.sin(x*.05)*2.2+Math.sin(x*.13+1.4)*1.1);
  for(let x=w;x>=0;x-=12)X.lineTo(x,top+10+Math.sin(x*.07+2)*1.8);
  X.closePath();X.fillStyle='#7fb85c';X.fill();
  X.strokeStyle='#5f9a48';X.lineWidth=1.6;X.beginPath();
  for(let x=0;x<=w+12;x+=12){const y=top+Math.sin(x*.05)*2.2+Math.sin(x*.13+1.4)*1.1;if(x===0)X.moveTo(x,y);else X.lineTo(x,y)}
  X.stroke();
  /* rumpun rumput kecil yang bergoyang */
  for(const[gx,gh2,gw]of soil.tufts){
    X.fillStyle='#5aad5a';X.beginPath();X.moveTo(gx-gw,g-38);
    X.quadraticCurveTo(gx-gw*.5,g-38-gh2*.6,gx-gw*.3+Math.sin(T()*2+gx*.05)*1.5,g-38-gh2);
    X.quadraticCurveTo(gx+gw*.1,g-38-gh2*.4,gx+gw*.5,g-38);
    X.closePath();X.fill();
  }
  /* serbuk tanah: butiran halus, gumpalan, kerikil */
  for(const q of soil.grains){X.globalAlpha=q.a;X.fillStyle=q.c;X.beginPath();X.ellipse(q.x,q.y,q.rx,q.ry,q.r,0,7);X.fill()}
  X.globalAlpha=1;
  for(const c of soil.clods){X.fillStyle=c.c;X.beginPath();X.ellipse(c.x,c.y,c.r,c.r*.7,.2,0,7);X.fill()}
  for(const p of soil.pebbles){X.fillStyle=p.c;X.beginPath();X.ellipse(p.x,p.y,p.r,p.r*.72,-.25,0,7);X.fill()}
  /* debu tanah yang beterbangan saat lompat / mendarat */
  for(const d of (s.dust||[])){
    const a=Math.max(0,Math.min(1,d.t/d.life));
    X.globalAlpha=a*.9;X.fillStyle=d.c;
    X.beginPath();X.ellipse(d.x,d.y,d.r*(1.2-a*.4),d.r*(.8-a*.3),d.rot||0,0,7);X.fill();
  }
  X.restore();
}
function soilPuff(s,x,y,n){
  for(let i=0;i<n;i++){
    const a=Math.PI+Math.random()*Math.PI,v=40+Math.random()*105;
    s.dust.push({x:x+(Math.random()-.5)*28,y:y-2-Math.random()*6,vx:Math.cos(a)*v*.6,vy:Math.sin(a)*v*.55-30,r:1.6+Math.random()*2.6,t:.42+Math.random()*.28,life:.7,c:['#c9a878','#a98359','#8a6a4a','#e0c49a','#7a5a3a'][i%5],rot:Math.random()*3});
  }
}
const JUMP={help:{play:'Ketuk untuk melompat kecil melewati batu — tidak usah buru-buru'},
 init(){Object.assign(ST(),{p:'play',score:0,goal:3,x:.92,jumpT:0,resolved:false,dust:[]})},
 tap(){const s=ST();if(s.p!='play')return;if(!s.jumpT&&s.x>.05&&s.x<.62){s.jumpT=.001;s._air=true;play('jump');soilPuff(s,W()*.24,G()-40,5)}else if(!s.jumpT)say('Tunggu rintangan dekat!',4)},
 up(dt){const s=ST();if(s.p!='play')return;
  if(s.jumpT>0){s.jumpT+=dt;if(s.jumpT>.95){s.jumpT=0;if(s._air){s._air=false;soilPuff(s,W()*.24,G()-40,8)}}}
  for(const d of s.dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=300*dt;d.vx*=.985;d.t-=dt}
  if(s.dust.length)s.dust=s.dust.filter(d=>d.t>0);
  if(!s.resolved)s.x-=dt*.19;
  if(!s.resolved&&s.x<.27){s.resolved=true;if(s.jumpT>0){s.score++;play('boing');s.cheer=.4;A.burst(W()*.24,G()-90,10,['#ffd23f','#fff'],150);if(s.score>=s.goal){win('Lompatan mulus!');return}s.x=.92;s.jumpT=0;s.resolved=false}else{play('tap');say('Tidak apa-apa — batu dilewati pelan-pelan',4);s.x=.92;s.resolved=false}}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#dff6ff');
  drawSoilGround(s,w,h,g);
  const jy=s.jumpT>0?Math.sin(Math.min(1,s.jumpT/.95)*Math.PI)*130:0;
  kc(w*.24,g-jy,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:s.jumpT>0?-1.6:-.6});
  const ox=s.x*w;rock(ox,g-40,1.2);A.txt('Lompat!',w*.5,h*.15,20,'#3a2b35');
  A.bar(s.score/s.goal,'Lompat',col(),w*.5,g-300)}};

const POP={help:{play:'Sentuh balonnya — biarkan melayang ke langit'},
 init(c){const s=ST(),v=Math.abs(+c.variant||0);s.p='play';s.n=0;s.b=[];for(let i=0;i<6;i++)s.b.push({x:W()*(.34+(i%3)*.26),y:H()*(.34+(i/3|0)*.24),c:['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68'][(i+v)%6],dead:false,ph:i})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H();let hit=null;
  for(const b of s.b){if(b.dead)continue;const by=b.y+Math.sin(T()*2.2+b.ph)*10;if(Math.hypot(b.x-px,by-py)<50){hit=b;break}}
  if(hit){hit.dead=true;s.n++;play('boing');A.burst(hit.x,hit.y,8,['#ffffff','#ffd9e2'],90);s.cheer=.5;if(s.n>=6)win('Balon melayang ke langit!')}else play('tap')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  s.b.forEach(b=>{if(b.dead)return;const by=b.y+Math.sin(T()*2.2+b.ph)*10;A.line([[b.x,by+34],[b.x+Math.sin(T()*3+b.ph)*8,by+74]],'#8a6a4a',2);A.el(b.x,by,28,34,b.c,INK,3);A.el(b.x-9,by-12,7,11,'#fff6')});
  A.bar(s.n/6,'Balon',col(),w*.5,g-300)}};

const DOMINO={help:{play:'Ketuk untuk menjatuhkan domino, lalu lihat beruntun!'},
 init(){Object.assign(ST(),{p:'play',started:false,n:0})},
 tap(){const s=ST();if(s.p!='play')return;if(!s.started){s.started=true;s.n=0;play('tap')}},
 up(dt){const s=ST();if(s.p!='play'||!s.started)return;s.n=Math.min(6,s.n+dt*2.8);if(s.n>=6)win('Domino roboh beruntun!')},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  for(let i=0;i<6;i++){const x=w*(.3+i*.1),fall=clamp(s.n-i,0,1);X.save();X.translate(x,g-20);X.rotate(fall*1.25);rr(0,-84,30,84,6,i%2?'#4dd0e1':'#ef476f',INK,3);A.line([[0,-42],[30,-42]],'#fff',3);X.restore()}
  A.txt(s.started?'Wuuush…':'Tap untuk mulai',w*.55,h*.16,20,'#3a2b35');A.bar(s.n/6,'Domino',col(),w*.5,g-300)}};

const CANDLE={help:{play:'Tiup pelan-pelan — satu ketukan, satu napas'},
 init(){Object.assign(ST(),{p:'play',v:0,out:false,puff:0})},
 tap(){const s=ST();if(s.p!='play')return;s.v=Math.min(6,s.v+1);s.puff=.3;play('blow');if(s.v>=6){s.out=true;s.v=6;play('hiss');win('Api padam — aman!')}},
 up(dt){const s=ST();s.puff=Math.max(0,(s.puff||0)-dt);/* api tetap menyala sampai ditiup pelan-pelan */},
 draw(){const s=ST(),w=W(),h=H(),g=G(),px=w*.62,py=g-120;bg('#ffd9a8');kc(w*.26,g,{key:'h',mood:s.out?'happy':s.puff>0?'blow':'focus',arm:-1.35});
  A.shape(`M${px-13} ${py+46}h26l-4 54h-18Z`,'#fff4d6',INK,3);A.el(px,py+54,13,6,'#f7e7c8',INK,2);
  const f=Math.max(0,1-s.v/6),fl=f>0?6+f*16:0;
  if(f>0){A.el(px,py+6,fl,fl*1.5,'#ffb703','#e8590c',2);A.el(px,py+12,fl*.45,fl*.8,'#fff3b0',null,0)}
  if(s.out){A.steam(px,py-6,2);for(let i=0;i<3;i++)A.el(px+Math.sin(T()*1.4+i*2)*16,py-18-i*9,4,7,'#cfd8dcaa')}
  if(s.puff>0)for(let i=0;i<4;i++)A.el(w*.26+58+i*20,g-176-i*5,9,7,'#ffffffaa');A.bar(s.v/6,'Tiupan',col(),w*.26,g-255)}};
/* 48. PANTUL — geser tongkat, pantulkan bola sampai balok habis. */
const BREAK={help:{play:'Geser tongkatnya — pantulkan bola sampai semua balok habis'},
 init(){Object.assign(ST(),{p:'play',px:.5,bx:.5,by:.62,vx:.22,vy:-.35,score:0});const s=ST();s.bricks=[];for(let r2=0;r2<3;r2++)for(let c2=0;c2<7;c2++)s.bricks.push({x:.18+c2*.11,y:.17+r2*.075,dead:false,c:['#ef476f','#ffd23f','#4dd0e1'][r2]})},
 drag(nx){const s=ST();s.px=clamp(nx,.08,.92)},
 tap(x){const s=ST();s.px=clamp(x,.08,.92)},
 up(dt){const s=ST();if(s.p!='play')return;const w=W(),h=H(),g=G();s.bx+=s.vx*dt;s.by+=s.vy*dt;
  if(s.bx<.03||s.bx>.97)s.vx*=-1;if(s.by<.06)s.vy*=-1;
  const py2=g-46,pw2=w*.2;
  if(s.vy>0&&s.by*h>py2-16&&s.by*h<py2+18&&Math.abs(s.bx*w-s.px*w)<pw2/2){const _m=Math.hypot(s.vx,s.vy)||1,_t=.42;s.vx=(s.vx/_m+((s.bx-s.px)*1.6))*_t;s.vy=-Math.abs(s.vy/_m*_t);const _m2=Math.hypot(s.vx,s.vy)||1;s.vx=s.vx/_m2*_t;s.vy=s.vy/_m2*_t;if(s.vy>0)s.vy=-Math.abs(s.vy);play('tap')}
  for(const b of s.bricks){if(b.dead)continue;if(Math.abs(s.bx-b.x)<.055&&Math.abs(s.by-b.y)<.05){b.dead=true;s.vy*=-1;s.score++;play('boing');A.burst(s.bx*w,s.by*h,5,[b.c,'#fff'],90);break}}
  if(s.by>1.02){s.bx=s.px;s.by=.62;s.vx=.2;s.vy=-.35;play('tap');say('Bola jatuh — pantulkan lagi pelan-pelan',4)}
  if(s.bricks.every(b=>b.dead))win('Semua balok runtuh!')},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.16,g,{key:'h',mood:s.p=='done'?'happy':'focus',arm:-1.1});
  s.bricks.forEach(b=>{if(!b.dead)rr(b.x*w,b.y*h,w*.095,h*.045,5,b.c,INK,2)});
  rr(s.px*w,g-46,w*.2,14,7,'#ef476f',INK,3);
  A.el(s.bx*w,s.by*h,11,11,'#ffd23f',INK,3);
  A.txt('Balok tersisa '+s.bricks.filter(b=>!b.dead).length,w*.5,h*.1,19,'#3a2b35')}};
const GAMES={blow:BLOW,shake:SHAKE,tap:TAP,hold:HOLD,timing:TIMING,steer:STEER,stack:STACK,match:MATCH,balance:BALANCE,aim:AIM,pour:POUR,rotate:ROTATE,cut:CUT,memory:MEMORY,maze:MAZE,
 ubi:A.UBI,bike:A.BIKE,lad:A.LAD,throw:A.THROW,soda:A.SODA,prop:A.PROP,
 melt:MELT,bubbles:BUBBLES,whack:WHACK,simon:SIMON,trace:TRACE,count:COUNT,sum:SUM,pattern:PATTERN,sort:SORT,recycle:RECYCLE,odd:ODD,shadow:SHADOW,
 spell:SPELL,label:LABEL,colorfix:COLORFIX,bridge:BRIDGE,keypad:KEYPAD,clock:CLOCK,kite:KITE,plant:PLANT,magnet:MAGNET,gear:GEAR,circuit:CIRCUIT,valve:VALVE,rhythm:RHYTHM,charge:CHARGE,tidy:TIDY,feed:FEED,jump:JUMP,pop:POP,domino:DOMINO,candle:CANDLE,break:BREAK};
/* kucing mendatangi benda dan menyentuhnya pakai cakar. [x,y,radius,menetap,tiup] */
const FOC=new Map([
[BLOW,(s,w,h,g)=>[w*.7,g-155,45,1,1,'oval']],[MELT,(s,w,h,g)=>[w*.68,g-90,45,1,1,'rect']],
[SHAKE,(s,w,h,g)=>[w*.68,g-125,28,1,'rect']],[TAP,(s,w,h,g)=>[w*.68,g-150,58,1,'rect']],
[POUR,(s,w,h,g)=>[w*.68,g-125,32,1,'rect']],[PLANT,(s,w,h,g)=>[w*.66-70,g-90,22,1]],
[ROTATE,(s,w,h,g)=>[w*.62,g-170,40,1]],[CUT,(s,w,h,g)=>[w*.3+w*.42*s.cut,g-140,14,1,'tri']],
[CHARGE,(s,w,h)=>[w*.58,h*.5,Math.min(60,w*.08),1]],[GEAR,(s,w,h)=>[w*.42,h*.58,w*.07,1,'gear']],
[MAGNET,(s,w,h,g)=>[w*.24+w*.5*s.prog,g-150,Math.min(75,w*.12),1]],
[TRACE,(s,w,h)=>[(s.mk||.1)*w,pathY(s.mk||.1)*h,16,1,'oval']],
[CANDLE,(s,w,h,g)=>[w*.62,g-110,14,1,1,'flame']],[DOMINO,(s,w,h,g)=>[w*.3,g-85,14,1]],
[VALVE,(s,w,h)=>[w*.58,h*.4,Math.min(w*.1,h*.16),0,'gear']],
[STACK,(s,w,h,g)=>[s.cur,g-14-s.n*27,44,0]],
[BRIDGE,(s,w,h,g)=>[w*(.41+s.n*.04),g-80,14,0]]]);
let last=0;
/* Highlight objek fokus: outline kuning mengikuti bentuk objek (bukan ring bulat). */
function focPath(x,y,r,shape,t0){
 const X=A.X;X.save();X.translate(x,y);X.lineJoin='round';X.lineCap='round';
 const pass=(lw,st)=>{X.lineWidth=lw;X.strokeStyle=st;X.beginPath();
  if(shape=='gear'){const rot=t0*.7;for(let i=0;i<16;i++){const a=rot+i/16*Math.PI*2,rr=i%2?r*.74:r;const px=Math.cos(a)*rr,py=Math.sin(a)*rr;i?X.lineTo(px,py):X.moveTo(px,py)}X.closePath()}
  else if(shape=='tri'){X.moveTo(0,-r*1.05);X.lineTo(r*.92,r*.75);X.lineTo(-r*.92,r*.75);X.closePath()}
  else if(shape=='flame'){X.moveTo(0,-r*1.15);X.quadraticCurveTo(r*.85,-r*.1,r*.55,r*.55);X.quadraticCurveTo(r*.3,r*1.02,0,r*1.02);X.quadraticCurveTo(-r*.3,r*1.02,-r*.55,r*.55);X.quadraticCurveTo(-r*.85,-r*.1,0,-r*1.15)}
  else if(shape=='oval'){X.ellipse(0,0,r*.85,r*1.08,0,0,7)}
  else{X.roundRect(-r*1.08,-r*.88,r*2.16,r*1.76,r*.3)}
  X.stroke()};
 pass(10,'rgba(255,210,63,.35)');pass(5,'#ffd23f');X.restore()}
const _tintCache=new WeakMap();
function tintOf(im){let t=_tintCache.get(im);if(t)return t;const c=document.createElement('canvas');c.width=im.width||im.naturalWidth||0;c.height=im.height||im.naturalHeight||0;if(!c.width||!c.height)return null;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#ffd23f';g.fillRect(0,0,c.width,c.height);_tintCache.set(im,c);return c}
function silhouetteFor(rec,focT){if(!rec||!rec.length)return null;let best=null,bd=1e9;for(const r of rec){const im=r.im;if(!im||!(im.width||im.naturalWidth))continue;if(im.naturalWidth>=1000)continue;const a=r.a;let cx2,cy2,dw,dh;if(a.length>=8){cx2=a[4]+a[6]/2;cy2=a[5]+a[7]/2;dw=a[6];dh=a[7]}else if(a.length>=4){cx2=a[0]+a[2]/2;cy2=a[1]+a[3]/2;dw=a[2];dh=a[3]}else continue;if(dw>=700||dh>=700)continue;const d=Math.hypot(cx2-focT[0],cy2-focT[1]);if(d<bd){bd=d;best=r}}return best&&bd<focT[2]*1.6?best:null}
function focTint(rec,pu,t0){const X=A.X,t=tintOf(rec.im);if(!t)return false;X.save();try{X.setTransform(rec.m)}catch(e){}X.globalAlpha=.45+.25*Math.sin(t0*4);const a=rec.a;let cx2,cy2;if(a.length>=8){cx2=a[4]+a[6]/2;cy2=a[5]+a[7]/2}else{cx2=a[0]+a[2]/2;cy2=a[1]+a[3]/2}X.translate(cx2,cy2);X.scale(1.07*pu,1.07*pu);X.translate(-cx2,-cy2);X.drawImage(t,...a);X.restore();return true}
function hand(M,_rec){if(!CP)return;const s=ST(),[hx,g,o]=CP;CP=null;const w=W(),h=H(),t0=T(),dt=Math.min(.05,Math.max(0,t0-last));last=t0;
 const age=s.tp?t0-s.tp[2]:9,sc=.82,L=60*sc,free=M===STEER||M===HOLD||M===KITE||M===MEMORY||M===JUMP||M===FEED;
 let t=FOC.has(M)?FOC.get(M)(s,w,h,g):null;const focT=t;if(!t&&!free&&age<.8)t=[s.tp[0],s.tp[1],10];s.focus=t&&t[3]!==undefined?[t[0],t[1],t[2]+85]:null;if(focT&&s.p!='done'){const _tp=s.tp,_hit=_tp&&age<.8&&Math.hypot(_tp[0]-focT[0],_tp[1]-focT[1])<focT[2]+45;if(!_hit){const pu=1+Math.sin(t0*4)*.08;const _sil=silhouetteFor(_rec,focT);if(!(_sil&&focTint(_sil,pu,t0)))focPath(focT[0],focT[1],(focT[2]+16)*pu,focT[5],t0)}} /* fallback tap-terakhir hanya untuk animasi lengan; tidak menolak tap di tempat lain */
 let x=hx,y=g,a=free?(o.arm??.9):.9,len=1,dir=1;
 if(t&&(t[3]||age<.8)&&s.p!='done'){dir=t[0]<150?-1:1;
  if(t[4]){x=t[0]-t[2]-95}else{const dy=t[1]-(g-116*sc),lift=Math.max(-150,Math.min(0,dy+.7*L)),r=dy-lift;
   len=Math.max(1,Math.min(1.5,Math.abs(r)/L));a=Math.asin(clamp(r/(L*len),-.9,.9));y=g+lift;
   x=t[0]-dir*(t[2]*.7+30*sc+Math.cos(a)*L*len)+(age<.15?dir*8:0)}}
 x=clamp(x,55,w-55);const c=s.kc||(s.kc={x:hx,y:g}),k=1-Math.exp(-dt*14),far=Math.abs(x-c.x);c.x+=(x-c.x)*k;c.y+=(y-c.y)*k;try{const m=X.getTransform(),hy2=c.y-185;window.__catHead={x:m.a*c.x+m.c*hy2+m.e,y:m.b*c.x+m.d*hy2+m.f,t:t0}}catch(e){}
 const busy=t&&(t[3]||age<.8),done=s.p=='done',air=c.y<g-12;
 if(c.air&&!air)c.land=t0;c.air=air;const sq=t0-(c.land??-9)<.22?Math.sin((t0-c.land)/.22*Math.PI)*.12:0;
 if(age<.05&&s.seen!=s.tp[2]&&busy){s.seen=s.tp[2];A.burst(s.tp[0],s.tp[1],6,['#fff','#ffd23f'],90)}
 /* tanpa ring tap */
 const look=busy?.11*dir:Math.sin(t0*.37)*.14;
 const walk=done?Math.abs(Math.sin(t0*7))*30:far>10?Math.abs(Math.sin(t0*16))*9:!busy&&t0%5<.45?Math.sin(t0%5/.45*Math.PI)*18:0;A.el(c.x,g+4,55,8,'#0002');
 const oy=c.y-walk,blow=t&&t[4],tap=age<.6&&busy,n=CFG().obj||'';
/* Karakter mini-game pakai sprite kucing bervariasi (assets/spr). Kalau belum termuat,
   otomatis jatuh ke gambar prosedural lama supaya tidak pernah kosong. */
const SP=A.drawSpr,SPh=238,sprN=(nm,y,rot2,fr)=>SP?SP(nm,fr==null?Math.floor(t0*6):fr,c.x,y,SPh,rot2||0):false;
 /* Rotasi pose per adegan untuk jalur sprN langsung (di luar catAct): menang/lari/angkat berganti folder
    tiap eksperimen, bukan selalu folder yang sama. Bulu mengikuti SPRCOATS berdasar cur (action.js). */
 const sd=(typeof cur=='number'&&cur>=0)?cur:0;
 const WINV=['berhasil','hore','tepuk_tangan','joget','senang_love','cilukba'],LIFTV=['angkat_atas','samping_angkat_kanan','serong_angkat_kanan','belakang_angkat_kanan'];
 const RUNR=['lari_kanan','serong_lari_kanan','belakang_lari_kanan'],RUNL=['lari_kiri','serong_lari_kiri','belakang_lari_kiri'];
 const winSpr=WINV[((sd%6)+6)%6],liftSpr=LIFTV[((sd%4)+4)%4],runSpr=(dirL=>dirL?RUNL[((sd%3)+3)%3]:RUNR[((sd%3)+3)%3]);
 let fly=0;if(M===KITE&&s.v>.2)fly=s.v*110;if(done&&/balon|parasut|roket|pesawat|layang/i.test(n))fly=Math.min(150,(s.fl=(s.fl||0)+dt*90));
 if(fly){if(!sprN(liftSpr,g-fly,Math.sin(t0*2.2)*.16,Math.floor(t0*7)%6))A.pose(c.x+Math.sin(t0*2.2)*16,g-fly-Math.sin(t0*4)*8,done?'jump':'up',{rot:Math.sin(t0*2.2)*.16});return}
 if(done){const j=Math.abs(Math.sin(t0*6));let _drew=false;try{const _P=(window.CWHAPPY||[]);if(_P.length){const _pp=_P[Math.abs(sd*7+Math.floor(t0/1.2))%_P.length];const _im=A.img('assets/'+_pp[2]+'.png');if(_im&&_im.complete&&_im.width){const _h=210,_w=_h*_im.width/_im.height;X.save();X.translate(c.x,g-j*48);X.rotate(Math.sin(t0*3)*.05);X.drawImage(_im,-_w/2,-_h,_w,_h);X.restore();_drew=true}}}catch(e){}if(!_drew){if(!sprN(winSpr,g-j*48,0,Math.floor(t0*7)%6))A.pose(c.x,g-j*70,'jump',{sx:1-j*.06+(j<.2?.12:0),sy:1+j*.08-(j<.2?.14:0)})}return}
 if(M===JUMP){if(s.jumpT>0){if(!sprN('lompat',c.y,0,Math.floor(t0*9)%4))A.pose(c.x,c.y,'jump',{sy:1.08,sx:.94,rot:(s.jumpT-.45)*.35})}else{const ny=g-Math.abs(Math.sin(t0*10))*14;if(!sprN(runSpr(x<c.x),ny,0,Math.floor(t0*14)%6))A.pose(c.x,ny,'run',{rot:Math.sin(t0*10)*.06})}return}
 if(far>26||(M===STEER&&far>5)){if(!sprN(runSpr(x<c.x),oy,0,Math.floor(t0*13)%6))A.pose(c.x,oy,'run',{flip:x<c.x,rot:Math.sin(t0*16)*.09});return}
 if(c.y-y>22){if(!sprN('lompat',c.y,0,Math.floor(t0*7)%4))A.pose(c.x,c.y,'jump',{sy:1.14,sx:.9,flip:dir<0});return}
 let ex={},arm=a;
 if(blow){const q=tap?age/.6:(t0*.55)%1,hirup=q<.35,v=Math.sin((hirup?q/.35:(q-.35)/.65)*Math.PI);
  ex={rot:hirup?-.2*v:.22*v,sy:sc*(hirup?1+.1*v:1-.07*v),sx:sc*(hirup?1-.03*v:1+.05*v),mood:hirup?'shock':'blow'};
  if(!hirup){const mx=c.x+26,my=g-118,end=t[0]-t[2];for(let i=0;i<4;i++){const p=(t0*2.4+i/4)%1,px=mx+(end-mx)*p,py=my+(t[1]-my)*p+(i-1.5)*12*p;A.line([[px,py],[px+10+p*14,py-3],[px+18+p*18,py+2]],'#ffffff',4)}}}
 else if(M===SHAKE&&tap)ex={rot:Math.sin(t0*34)*.14};
 else if(M===HOLD&&s.held)ex={rot:-.22+Math.sin(t0*30)*.025,sy:sc*.9,mood:'pain'};
 else if(M===MAGNET&&tap)ex={rot:.24*dir,sx:sc*1.06};
 else if(M===CHARGE&&tap)arm=a+Math.sin(t0*28)*.55;
 else if(tap&&age<.14){arm=a-1.3*(1-age/.14);ex={rot:-.12*dir}}
 const sea=(ex.mood||o.mood);let sprState=sea=='happy'?'happy':sea=='shock'?'shock':sea=='dizzy'?'dizzy':sea=='pain'||sea=='blow'?'blow':'idle';
  if(s.hurt>0)sprState='dizzy';
  else if(blow)sprState='blow';
  else if(M===POUR||M===FEED)sprState='pour';
  else if(M===MAGNET)sprState='pull';
  else if(M===HOLD)sprState=s.held?'pull':'hold';
  else if(M===AIM)sprState=/senter/i.test(n)?'flash':'point';
  else if(M===SHAKE||M===TAP||M===CHARGE||M===GEAR||M===ROTATE||M===CIRCUIT||M===WHACK||M===VALVE||M===KEYPAD||M===CLOCK||M===SORT||M===RECYCLE||M===ODD||M===COLORFIX||M===TIDY||M===SIMON)sprState='tap';
  else if(M===STACK||M===PLANT||M===KITE)sprState='lift';
  else if(M===BRIDGE)sprState='push';
  else if(M===CUT||M===STEER)sprState='hold';
  else if(M===TRACE)sprState='walk';
  else if(M===BALANCE||M===MEMORY||M===MATCH||M===COUNT||M===SUM||M===PATTERN||M===SHADOW||M===LABEL||M===SPELL||M===MAZE)sprState='observe';
  else if(M===CANDLE||M===MELT||M===BUBBLES)sprState='blow';
  else if(M===POP||M===DOMINO||M===TIMING||M===RHYTHM)sprState='point';
  const drewA=A.catAct?A.catAct(sprState,c.x,oy,{dir,hz:tap?11:6,rot:ex.rot||0,h:205}):false;
  if(!drewA)A.cat(c.x,oy,{...o,key:'t',flip:dir<0,arm,len,head:look,mood:done?'happy':o.mood,sx:sc*(o.sx||1)*(1+sq),sy:sc*(o.sy||1)*(1-sq),rot:walk?Math.sin(t0*16)*.07:(age<.2?.07*dir:o.rot||0),...ex})}
const seen=new Set();
for(const M of [BLOW,SHAKE,TAP,HOLD,TIMING,STEER,STACK,MATCH,BALANCE,AIM,POUR,ROTATE,CUT,MEMORY,MAZE,MELT,BUBBLES,WHACK,SIMON,TRACE,COUNT,SUM,PATTERN,SORT,RECYCLE,ODD,SHADOW,SPELL,LABEL,COLORFIX,BRIDGE,KEYPAD,CLOCK,KITE,PLANT,MAGNET,GEAR,CIRCUIT,VALVE,RHYTHM,CHARGE,TIDY,FEED,JUMP,POP,DOMINO,CANDLE,BREAK]){const d=M.draw;M.draw=function(){CP=null;const _rec=[];const _orig=A.X.drawImage;try{A.X.drawImage=function(im,...rest){try{_rec.push({im,a:rest,m:A.X.getTransform()})}catch(e){}return _orig.apply(A.X,[im,...rest])}}catch(e){}try{d.call(this)}finally{try{A.X.drawImage=_orig}catch(e){}}hand(M,_rec)}}
window.CWGAMES=GAMES;
const GAME_ORDER=['ubi','blow','melt','throw','soda','timing','hold','tap','aim','pour','rotate','cut','steer','stack','match','balance','memory','maze','bike','lad',
 'bubbles','whack','simon','trace','count','sum','pattern','sort','recycle','odd','shadow','spell','label','colorfix','bridge','keypad','clock','kite','plant','magnet','gear','circuit','valve','rhythm','charge','tidy','feed','jump','pop','domino','break'];
window.CWGAME_ORDER=GAME_ORDER;

/* Pilih mini-game + konfigurasi unik untuk tiap adegan/eksperimen menu. */
const PAL=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68','#ff8fa8','#45b36b'];
const FALLBACK=['blow','shake','tap','hold','timing','steer','stack','match','balance','aim','pour','rotate','cut','memory','maze','bike','lad'];
const ACTION_POOL=['blow','shake','tap','hold','timing','steer','stack','balance','aim','pour','rotate','cut','memory','maze','bike','lad','melt','bubbles','whack','trace','bridge','kite','plant','magnet','gear','circuit','valve','rhythm','charge','tidy','feed','jump','pop','domino','break'];
const RULES=[
 [/lilin|api/, 'candle'],
 [/ubi/, 'ubi'],
 [/sepeda|helm|skateboard/, 'bike'],
 [/tangga/, 'lad'],
 [/es krim|es batu|mencair|meleleh/, 'melt'],
 [/telur|pesawat|lempar/, 'throw'],
 [/balon|peluit|tiup|hembus/, 'blow'],
 [/soda|kocok|kaleng/, 'shake'],
 [/senter|teropong|lup|cermin|prisma|mata/, 'aim'],
 [/timbang|jungkat|seimbang|gajah/, 'balance'],
 [/jam pasir|weker|waktu|detik|berbunyi|berdering/, 'timing'],
 [/kincir|gasing|yoyo|roket|baling|bianglala|putar|karet|tali/, 'tap'],
 [/busa|gelembung/, 'bubbles'],
 [/ember|menuang|tuang|gelas|botol|pelampung|spons|sabun/, 'pour'],
 [/buku|menara|susun|balok/, 'stack'],
 [/kunci/, 'rotate'],
 [/kertas|potong|gunting|sapu|menyapu/, 'cut'],
 [/kartu|ingat|memori/, 'memory'],
 [/labirin|rute/, 'maze'],
 [/payung|layang|parasut|bola pantai|meriam|confetti|chairlift|tangkap|ikan/, 'steer'],
 [/sampah|daur ulang/, 'recycle'],
 [/warna/, 'colorfix'],
 [/pola|deret|urutan warna/, 'pattern'],
 [/titik|jumlah benda|menghitung benda/, 'count'],
 [/hitung|jumlah|tambah|angka/, 'sum'],
 [/huruf|kata|eja/, 'spell'],
 [/kode|pin/, 'keypad'],
 [/jarum jam|pukul/, 'clock']
];
const SHAPES_=SHAPES.concat(['Sudut Siku-siku']);
const clean=s=>(s||'').replace(/^Eksperimen #\d+:\s*/,'').replace(/^Level \d+:\s*/,'').replace(/\s*variasi\s*\d+\s*$/i,'').trim();
function propKeyOf(sc,low){
 const b=sc.body?sc.body():'';const keys=Object.keys(P).filter(k=>b.includes(P[k]));
 if(!keys.length)return '';
 const named=keys.find(k=>{const nm=String((window.PROP_NAME&&PROP_NAME[k])||'').toLowerCase();return nm&&low.includes(nm)});
 return named||keys[0];
}
const HINTS=[['es krim','es krim'],['es batu','es batu'],['ubi','ubi'],['balon','balon'],['telur','telur'],['soda','soda'],['lilin','lilin'],['tangga','tangga'],['sepeda','sepeda'],['helm','helm'],['senter','senter'],['ember','ember air'],['kincir','kincir angin'],['weker','weker'],['jam pasir','jam pasir'],['jamur','jamur liar'],['telepon','telepon kaleng'],['spons','spons'],['sabun','busa sabun'],['karet','karet gelang'],['tali','tali'],['kunci','kunci'],['sepatu','sepatu'],['gelas','gelas'],['buku','buku'],['gajah','gajah'],['teropong','teropong'],['gasing','gasing'],['yoyo','yoyo'],['pelampung','pelampung'],['peluit','peluit'],['sapu','sapu'],['payung','payung'],['layang','layang-layang'],['prisma','prisma'],['magnet','magnet'],['kaca pembesar','kaca pembesar'],['roket','roket'],['bola','bola'],['ayunan','ayunan'],['bianglala','bianglala'],['confetti','meriam confetti'],['timbang','timbangan'],['chairlift','chairlift'],['skateboard','skateboard'],['kipas','kipas angin'],['baterai','baterai'],['cermin','cermin'],['sikat','sikat gigi'],['penggaris','penggaris'],['termometer','termometer'],['lup','kaca pembesar']];
function CWpick(i){
 const sc=S[i];if(!sc||sc.end)return null;
 const title=clean(sc.cap),low=title.toLowerCase(),lv=(sc.ls||{}).lv||'SD';
 let game='';for(const[re,g]of RULES)if(re.test(low)){game=g;break}
 let key=propKeyOf(sc,low);
 let objName=(window.PROP_NAME&&key&&PROP_NAME[key])||'';
 if(!objName){const h=HINTS.find(([re])=>low.includes(re));if(h)objName=h[1]}
 let ans=objName;
 const sh=SHAPES_.find(x=>low.includes(x.toLowerCase()))||(/sudut siku/.test(low)?'Sudut Siku-siku':'');
 if(sh){ans=sh;if(!game)game=['match','label','odd','shadow'][i%4]}
 /* Tanpa rule yang cocok dgn judul -> null. action.js lalu memakai PROP,
    yang menggambar prop asli adegan ini (bukan game acak benda lain). */
 if(!game)return null;
 /* Game khusus-objek hanya jalan kalau objek adegan cocok; selain itu null -> PROP. */
 if(game=='shake'&&!/soda/i.test(objName))return null;
 if(game=='pop'&&!/balon/i.test(objName))return null;
 if(game=='blow'&&!/balon|lilin|sabun|busa|ubi|payung/i.test(objName))return null;
 if(game=='candle'&&!/lilin/i.test(objName))return null;
 if(game=='throw'&&!['bola','telur','pesawat','esbatu'].includes(key))return null;
 if(game=='ubi'&&key&&key!='ubi')return null;
 if(game=='ubi')objName='ubi';
 if(game=='melt'&&!/es krim|es batu|esbatu/i.test(String(objName)+' '+key))return null;
 if(game=='tap'&&!/kincir|gasing|roket|baling|bianglala/i.test(String(objName)+' '+low))return null;
 if(game=='bubbles'&&!/sabun|busa/i.test(String(objName)+' '+low))return null;
 if(game=='steer'&&!/ikan|tangkap/i.test(low))return null;
 if(game=='cut'&&!/kertas|potong|gunting/i.test(low))return null;
 if(!objName){const m=title.replace(/^(makan|meniup|memutar|menyapu|menatap|melompat|menyikat|membawa|berlomba|naik|di|ke)\s+/i,'').split(/[,\s—]/);objName=m.slice(0,2).join(' ')||title.slice(0,16)}
 if(!ans)ans=objName;
 const cfg={title,obj:objName,answer:ans,key,variant:i,target:.62+(i%4)*.08,bg:sc.bg||'#bfe8ff',color:PAL[i%PAL.length],lv};
 return {game,key:key||'benda',cfg};
}
window.CWpick=CWpick;
})();


