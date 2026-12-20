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
const rr=(x,y,w,h,r,f,st=INK,lw=3)=>{A.shape(`M${x-w/2+r} ${y-h/2}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`,f,st,lw)};
const star=(x,y,r,f='#ffd23f')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*q)+' '+(y+Math.sin(a)*q)}A.shape(d+'Z',f,INK,2.5)};
const fish=(x,y,s=1)=>{X.save();X.translate(x,y);X.scale(s,s);A.shape('M-22 0Q-8-16 12-10L26 0L12 10Q-8 16-22 0Z','#7bdff2',INK,3);A.el(-8,-3,3,3,INK);X.restore()};
const rock=(x,y,s=1)=>{A.shape(`M${x-20*s} ${y+12*s}l${6*s}-${18*s} ${12*s}-${8*s} ${14*s} ${5*s}l${7*s} ${14*s}Z`,'#8d8a96',INK,3)};
const card=(x,y,w,h,f,label,fs=14)=>{rr(x,y,w,h,10,f);if(label)A.txt(label,x,y+fs*.36,fs,'#3a2b35')};

/* 1. TIUP — tap cepat, isi bar sampai target. */
const BLOW={
 help:{play:'Tap cepat untuk meniup'},
 init(c){Object.assign(ST(),{p:'play',v:0,puff:0,goal:Math.max(.6,c.target||1)})},
 tap(){const s=ST();if(s.p!='play'||s.puff>.07)return;s.puff=.24;s.v+=.11;play('blow')},
 up(dt){const s=ST();s.puff-=dt;if(s.p=='play'&&s.v>=s.goal)win('Tiupan pas! '+obj()+' aman.')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.7,oy=g-155,v=Math.min(1.25,s.v/(s.goal||1));bg();
  kc(cx,g,{key:'h',mood:s.puff>0?'blow':s.v>s.goal*.78?'shock':s.hurt>0?'dizzy':'focus',arm:-1.25});
  if(/balon/i.test(obj())){A.el(ox,oy,22+52*v,24+58*v,'#ef476f',INK,4);A.el(ox-10,oy-24,8,10,'#fff8');A.line([[ox,oy+24+58*v],[ox,oy+80+58*v]],INK,3)}
  else if(/lilin/i.test(obj())){A.el(ox,oy+54,17,48,'#fff4d6',INK,3);const f=6+8*(1-Math.min(1,v));A.el(ox,oy-4,6,f,'#ffb703','#e8590c',2);if(v>.7)A.steam(ox,oy-12,2)}
  else if(/sabun|busa/i.test(obj())){for(let i=0;i<6;i++)A.el(ox+Math.sin(T()*1.4+i)*34,oy+Math.cos(T()*1.1+i)*30,7+i*2.4,7+i*2.4,'#c8f0ffcc',INK,1.5)}
  else if(/ubi/i.test(obj())){A.el(ox,oy+10,42,34,'#e8b07a',INK,4);A.el(ox-8,oy+4,7,6,'#a8584a',null,0);A.steam(ox,oy-20,2)}
  else if(/payung/i.test(obj())){X.save();X.translate(ox,oy+20);X.rotate((1-Math.min(1,v))*(.6+Math.sin(T()*9)*.12));A.line([[0,-50],[0,62],[-14,70]],INK,6);A.shape('M-72-20Q0-112 72-20Q48-36 24-20Q0-36-24-20Q-48-36-72-20Z','#ef476f',INK,4);X.restore()}
  else {const a=T()*4;for(let i=0;i<4;i++){const q=a+i*1.57;A.line([[ox,oy],[ox+Math.cos(q)*54,oy+Math.sin(q)*54]],i%2?'#ffd23f':'#ef476f',12)}A.el(ox,oy,9,9,'#fff',INK,2)}
  if(s.puff>0)for(let i=0;i<3;i++)A.el(cx+62+i*24,g-168+i*7,11,9,'#ffffffaa');
  A.bar(s.v/(s.goal||1),'Tiupan',col(),cx,g-265)}};

/* 2. KOCOK — tap/geser sampai penuh, lalu buka. */
const SHAKE={
 help:{shake:'Tap cepat untuk mengocok',open:'Tap untuk membuka!'},
 init(c){Object.assign(ST(),{p:'shake',v:0,kick:0,a:.2,goal:Math.max(.7,c.target||1)})},
 tap(){const s=ST();if(s.p=='shake'){s.v+=.09;s.kick=.2;play('tap')}else if(s.p=='open'){go('spray');play('hiss');say('PSSSHH!',10)}},
 up(dt){const s=ST();s.kick-=dt;if(s.p=='shake'&&s.v>=s.goal){go('open');play('creak')}if(s.p=='spray'&&s.t>1.5)win('Soda siap dibuka!')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.68,oy=g-135;bg();
  kc(cx,g,{key:'t',mood:s.p=='spray'?'pain':s.p=='open'?'shock':s.p=='done'?'happy':s.hurt>0?'dizzy':'focus',arm:s.p=='spray'?-.5:.1,rot:s.kick>0?Math.sin(T()*30)*.04:0});
  X.save();X.translate(ox,oy);X.rotate(s.p=='spray'?-.55:s.kick>0?Math.sin(T()*34)*.5:0);
  A.shape('M-24-58H24L29 46a10 10 0 0 1-10 10H-19a10 10 0 0 1-10-10Z','#ef476f',INK,4);
  A.el(0,-60,22,5,'#d7dee3',INK,2);A.shape('M-24-16Q0-6 24-16L24 6Q0 16-24 6Z','#ffd23f',null);A.txt('SODA',0,22,11);X.restore();
  if(s.p=='spray')for(let i=0;i<40;i++){const q=(s.t*2+i/40)%1,px=ox+Math.sin(i*2.3)*40*q,py=oy-60-(G()-100)*q-Math.sin(q*3.14)*(60+i%4*10);A.el(px,py,3+i%4,4+i%5,'#e9fbffdd','#7cc4e0',1)}
  A.bar(s.v/(s.goal||1),'Gelembung',col(),cx,g-265)}};

/* 3. TAP CEPAT — tap berkali-kali memutar kincir/gasing/roket. */
const TAP={
 help:{play:'Tap cepat berkali-kali!'},
 init(c){Object.assign(ST(),{p:'play',v:0,goal:Math.max(.6,c.target||1)})},
 tap(){const s=ST();if(s.p!='play')return;if(T()-(s.lt||-9)<.1)return;s.lt=T();s.v+=.11;play('tap')},
 up(dt){const s=ST();if(s.p!='play')return;s.v=Math.max(0,s.v-dt*.09);if(s.v>=s.goal)win('Muter terus!')},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.68,oy=g-170,v=Math.min(1,s.v/(s.goal||1));bg();
  kc(cx,g,{key:'h',mood:s.v>s.goal*.8?'happy':'focus',arm:-1.05});
  if(/roket/i.test(obj())){A.shape(`M${ox-26} ${oy+70}Q${ox} ${oy-50} ${ox+26} ${oy+70}Z`,'#fff',INK,4);A.shape(`M${ox-26} ${oy+70}Q${ox} ${oy-50} ${ox+26} ${oy+70}Z`,'#ef476f',null);A.el(ox,oy+10,10,10,'#7fd0ff',INK,3);A.line([[ox,oy+70],[ox,oy+100]],'#ffb703',8)}
  else if(/gasing/i.test(obj())){X.save();X.translate(ox,oy+30);X.rotate(T()*v*18);A.shape('M-54-30Q0-4 54-30L12 44Q0 58-12 44Z','#ef476f',INK,4);A.el(0,-30,54,16,'#ffd23f',INK,3);X.restore()}
  else {const a=T()*v*16;for(let i=0;i<6;i++){const q=a+i*1.047;A.line([[ox,oy],[ox+Math.cos(q)*66,oy+Math.sin(q)*66]],i%2?'#ffd23f':'#7bdff2',14)}A.el(ox,oy,14,14,'#fff',INK,3)}
  for(let i=0;i<4;i++){const q=(T()*1.3+i/4)%1;A.el(cx+50+q*70,g-140-q*70,4,4,'#fff8')}
  A.bar(s.v/(s.goal||1),'Tenaga',col(),cx,g-265)}};

/* 4. TAHAN — tahan sampai jarum di zona hijau, lalu lepas. */
const HOLD={
 help:{play:'Tahan… lepas saat bar di zona hijau! 3 ronde'},
  init(){Object.assign(ST(),{p:'play',v:0,held:false,rounds:0})},
 press(){const s=ST();if(s.p=='play')s.held=true},
 release(){const s=ST();if(s.p!='play'||!s.held)return;s.held=false;const hz=[[.56,.84],[.60,.82],[.64,.80]][s.rounds]||[.64,.80];if(s.v>=hz[0]&&s.v<=hz[1]){s.rounds++;s.v=0;play('yay');if(s.rounds>=3)win('Pas 3 ronde! Lepas di zona hijau makin presisi.');else{say('Bagus! Ronde '+(s.rounds+1)+' dari 3, zona menyempit',5)}}else{s.v=0;play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Kurang pas, coba lagi!')}},
 up(dt){const s=ST();if(s.p!='play')return;if(s.held)s.v=Math.min(1,s.v+dt*.45);else s.v=Math.max(0,s.v-dt*.3)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.7,oy=g-150;bg();
  kc(cx,g,{key:'t',mood:s.held?'focus':'idle',arm:s.held?-.9:.1,rot:s.held?-.12:0,sy:s.held?1-s.v*.1:1});
  A.line([[cx+50,g-120],[ox,oy]],'#ef476f',9);A.line([[cx+50,g-120],[ox,oy]],'#fff',3);A.el(ox,oy,18,18,'#ffd23f',INK,3);
  A.line([[cx+50,g-120],[cx+50+s.v*120,g-120-s.v*40]],'#ef476f',7);const hz=[[.56,.84],[.60,.82],[.64,.80]][s.rounds||0]||[.64,.80];A.line([[cx+50+hz[0]*120,g-138],[cx+50+hz[0]*120,g-102]],'#2fa45a',7);A.line([[cx+50+hz[1]*120,g-138],[cx+50+hz[1]*120,g-102]],'#2fa45a',7);A.txt('Ronde '+((s.rounds||0)+1)+'/3: lepas di antara dua garis hijau',cx+60,g-158,17,'#3a2b35');
  }};

/* 5. WAKTU — tap saat jarum di zona hijau. */
const TIMING={
 help:{play:'Tap saat jarum di zona hijau!'},
 init(){Object.assign(ST(),{p:'play',v:0,hits:0})},
  tap(x,side,py){const s=ST();if(s.p!='play')return;if(Math.abs((py||0)-(G()-250)/H())>.1){say('Tap jarumnya di atas!',4);return}const q=Math.sin(T()*(2.1+s.hits*.7));if(Math.abs(q)<.4-s.hits*.05){s.hits++;play('boing');if(s.hits>=3)win('Tepat 3 kali! Jarumnya makin cepat.');else say('Pas! '+s.hits+'/3, sekali lagi lebih cepat',4)}else{s.v++;play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Meleset! Tap pas jarum di hijau')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,y=g-250,q=Math.sin(T()*(2.1+(s.hits||0)*.7));bg();
  kc(cx,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.line([[w*.5,y],[w*.86,y]],'#fff4d6',22);const zw=.4-(s.hits||0)*.05;A.line([[w*.5+(1-zw)/2*w*.36,y],[w*.5+(1+zw)/2*w*.36,y]],'#57b47e',22);A.txt('Pas '+(s.hits||0)+'/3',w*.68,y-34,19,'#3a2b35');
  for(let i=0;i<=12;i++){const tx=w*.5+i*(w*.36)/12;A.line([[tx,y-12],[tx,y-4]],'rgba(74,59,54,.5)',2)}
  const nx=w*.5+(q+1)/2*w*.36;A.el(nx,y-16,7,12,'#e5484d',INK,2);A.el(nx,y+16,7,12,'#e5484d',INK,2);
  }};

/* 6. ARAH — geser kiri/kanan menangkap benda baik, hindari batu. */
const STEER={
 help:{play:'Geser kiri/kanan: tangkap yang baik, hindari batu'},
 init(c){Object.assign(ST(),{p:'play',x:W()/2,items:[],spawn:.4,score:0,bad:0,goal:6,got:0})},
 drag(px){const s=ST();if(s.p=='play')s.x=clamp(px*W(),70,W()-70)},
 tap(x){const s=ST();if(s.p=='play')s.x=clamp(x*W(),70,W()-70)},
 up(dt){const s=ST();if(s.p!='play')return;s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.spawn-=dt;if(s.spawn<=0){s.spawn=.55;const bad=Math.random()<.32;s.items.push({x:rnd(80,W()-80),y:-30,vy:rnd(120,180),bad})}
  for(const it of s.items){it.y+=it.vy*dt;if(it.y>G()-20){it.dead=1;if(!it.bad&&Math.abs(it.x-s.x)<58){s.score++;s.got++;play('boing');A.burst(it.x,G()-40,10,['#7bdff2','#fff'],140);s.cheer=.35}else if(it.bad&&Math.abs(it.x-s.x)<55){s.bad++;s.hurt=.6;play('bonk');say('Awas batu!',8)}}}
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
  if(Math.abs(s.cur-top)<48){s.blocks.push({x:s.cur,c:['#ef476f','#ffd23f','#7bdff2','#7fd6a5','#b39ddb','#ffa94d'][s.n%6]});s.n++;s.cheer=.4;play('tap')}
  else{s.miss++;play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Miring!');if(s.miss>=3){s.miss=0}}
  if(s.n>=s.goal)win('Menara kokoh!')},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.cur+=s.dir*dt*(90+s.n*8);if(s.cur>W()-90){s.cur=W()-90;s.dir=-1}if(s.cur<90){s.cur=90;s.dir=1}},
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
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.answer){play('boing');win('Cocok! '+s.answer)}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Bukan itu, coba lagi')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.16,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.2});
  A.txt('Mana '+s.answer+'?',w*.5,h*.25,Math.min(28,w*.05),'#3a2b35');
  const cw=Math.min(150,w*.24),gap=w*.03,y=g-150;
  s.opts.forEach((o,i)=>{const x=w*.5+(i-1)*(cw+gap);card(x,y,cw,120,'#fff6dc',null);
   if(s.isShape)drawShape(o,x,y-8,34,['#ef476f','#7bdff2','#ffd23f'][i%3]);
   else{A.el(x,y-16,28,28,['#ef476f','#7bdff2','#ffd23f'][i%3],INK,3);A.txt(o.slice(0,9),x,y+42,13,'#3a2b35')}});
  }};

/* 9. TIMBANG — tap kiri/kanan menambah beban sampai seimbang. */
const BALANCE={
 help:{play:'Ketuk ◀ kiri / ▶ kanan sampai timbangan seimbang'},
 init(){Object.assign(ST(),{p:'play',left:0,right:0,turn:0})},
 tap(x){const s=ST();if(s.p!='play')return;if(x<.5)s.left++;else s.right++;s.turn++;play('tap');
  if(s.left===s.right&&s.left>0)win('Seimbang!');else if(s.turn>=8){s.left=0;s.right=0;s.turn=0;say('Belum seimbang, ulangi')}},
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
 help:{play:'Tap sasaran yang bergerak!'},
 init(c){Object.assign(ST(),{p:'play',targets:[],score:0,goal:6,spawn:0})},
 tap(x,side,py){const s=ST();if(s.p!='play')return;const px=x*W(),pyy=(py||0)*H;let hit=null;
  for(const t of s.targets){if(Math.hypot(t.x-px,t.y-pyy)<46){hit=t;break}}
  if(hit){s.targets=s.targets.filter(t=>t!==hit);s.score++;play('boing');s.cheer=.4;A.burst(hit.x,hit.y,10,['#ffd23f','#fff'],150)}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Meleset')}
  if(s.score>=s.goal)win('Sorotan tepat!')},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.spawn-=dt;
  if(s.spawn<=0){s.spawn=.65;s.targets.push({x:rnd(W()*.55,W()*.9),y:rnd(H()*.25,H()*.6),vx:rnd(-70,70),vy:rnd(-40,40),r:rnd(22,30)})}
  for(const t of s.targets){t.x+=t.vx*dt;t.y+=t.vy*dt;if(t.x<W()*.5||t.x>W()*.94)t.vx*=-1;if(t.y<H()*.2||t.y>H()*.65)t.vy*=-1}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.18,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.25});
  for(const t of s.targets){A.line([[w*.22,g-180],[t.x,t.y]],'#ffe06688',7);star(t.x,t.y,t.r,'#ffd23f')}
  A.bar(s.score/s.goal,'Sorot',col(),w*.5,g-300)}};

/* 11. TUANG — tahan untuk menuang sampai garis target, lalu lepas. */
const POUR={
 help:{play:'Tahan untuk menuang, lepas di garis target'},
 init(c){Object.assign(ST(),{p:'play',v:0,pouring:false,goal:clamp(c.target||.8,.55,.9)})},
 press(){const s=ST();if(s.p=='play')s.pouring=true},
 release(){const s=ST();if(s.p!='play')return;s.pouring=false;if(s.v>=s.goal&&s.v<=1)win('Tuangan pas!');else if(s.v>0){say(s.v<s.goal?'Belum penuh':'Kelewat!');if(s.v>.98){s.v=0}}},
 up(dt){const s=ST();if(s.p!='play')return;if(s.pouring)s.v=Math.min(1,s.v+dt*.42);if(s.v>1.02){s.v=0;s.pouring=false;say('Tumpah!')}},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.32,ox=w*.68,oy=g-120;bg();
  kc(cx,g,{key:'h',mood:s.pouring?'focus':'idle',arm:s.pouring?-1.3:-.8});
  X.save();X.translate(ox,oy);X.rotate(s.pouring?.55:0);A.shape('M-34-54H34L26 44H-26Z','#7bdff2',INK,4);A.el(0,-56,28,6,'#fff',INK,2);X.restore();
  const lvl=g-18-s.v*150;A.shape(`M${ox-34} ${g}H${ox+34}L${ox+28} ${lvl}H${ox-28}Z`,'#4dd0e1aa',null);A.line([[ox-40,g-18-s.goal*150],[ox+40,g-18-s.goal*150]],'#e5484d',3);
  if(s.pouring)A.line([[ox-6,oy-30],[ox-10,g-30]],'#7bdff2',7);
  A.bar(s.v,'Isi',col(),cx,g-265)}};

/* 12. PUTAR — tap untuk memutar kunci sampai pas dengan tanda. */
const ROTATE={
 help:{play:'Tap untuk memutar, pas kan dengan tanda merah'},
 init(c){Object.assign(ST(),{p:'play',a:0,target:((c.variant||0)%6+1)*Math.PI/3})},
 tap(){const s=ST();if(s.p!='play')return;s.a+=Math.PI/6;play('tap');
  if(Math.abs(Math.atan2(Math.sin(s.a-s.target),Math.cos(s.a-s.target)))<.24)win('Kunci pas!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.62,cy=g-170;bg();kc(w*.18,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.el(cx,cy,86,86,'#fff6dc',INK,4);A.el(cx,cy,66,66,'#e8dcc0',INK,3);
  const ta=-Math.PI/2+s.target;A.line([[cx+Math.cos(ta)*58,cy+Math.sin(ta)*58],[cx+Math.cos(ta)*84,cy+Math.sin(ta)*84]],'#e5484d',9);
  X.save();X.translate(cx,cy);X.rotate(s.a);A.shape('M-9-58H9V8H28V26H9V58H-9Z','#b08d2f',INK,4);A.el(0,-58,20,20,'#d9b84a',INK,3);X.restore();
  A.txt('Putar kunci',cx,cy+108,18,'#3a2b35');
  }};

/* 13. POTONG — geser bolak-balik mengikuti garis putus-putus. */
const CUT={
 help:{play:'Geser di atas garis untuk memotong'},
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
 help:{play:'Tap dua kartu untuk mencari pasangan'},
 init(c){const syms=['★','●','▲','■','♥','◆'];const deck=[];
  for(let i=0;i<6;i++){deck.push({sym:syms[i],c:['#ef476f','#4dd0e1','#ffd23f','#7fd6a5','#b39ddb','#ffa94d'][i]});deck.push({sym:syms[i],c:['#ef476f','#4dd0e1','#ffd23f','#7fd6a5','#b39ddb','#ffa94d'][i]})}
  for(let i=deck.length-1;i>0;i--){const j=((c.variant||0)+i*5)%(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}
  deck.forEach(d=>{d.open=false;d.done=false});
  Object.assign(ST(),{p:'play',cards:deck,open:[],matched:0,wait:0})},
 tap(x,side,py){const s=ST();if(s.p!='play'||s.wait>0)return;const w=W(),h=H(),x0=w*.2,x1=w*.8,y0=h*.34,y1=h*.84;
  const cw=(x1-x0)/4,ch=(y1-y0)/3;const px=x*w,pyy=(py||0)*h;const col=Math.floor((px-x0)/cw),row=Math.floor((pyy-y0)/ch);
  if(col<0||col>3||row<0||row>2)return;const i=row*4+col,cd=s.cards[i];if(!cd||cd.open||cd.done)return;
  cd.open=true;s.open.push(i);play('tap');
  if(s.open.length===2){const [a,b]=s.open;if(s.cards[a].sym===s.cards[b].sym){s.cards[a].done=s.cards[b].done=true;s.matched++;s.open=[];s.cheer=.5;play('boing');if(s.matched>=6)win('Semua pasangan ketemu!')}else s.wait=.8}},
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
 tap(x,side,py){const s=ST();if(s.p!='play')return;const w=W(),g=G(),cx=w*.5,cy=g-72,px=x*w,pyy=(py||0)*H;
  const btns=[[cx-54,cy,'left'],[cx+54,cy,'right'],[cx,cy-46,'up'],[cx,cy+46,'down']];let dir=null;
  for(const[bx,by,d]of btns)if(Math.hypot(px-bx,pyy-by)<34)dir=d;
  if(!dir)return;let nx=s.gx,ny=s.gy;
  if(dir=='left')nx--;else if(dir=='right')nx++;else if(dir=='up')ny--;else ny++;
  if(nx<0||ny<0||nx>4||ny>3||s.grid[ny][nx]){play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Nabrak dinding!');return}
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
const MELT={help:{play:'Tap cepat untuk melelehkan es!'},
 init(c){Object.assign(ST(),{p:'play',v:0,goal:Math.max(.7,c.target||1),puff:0,drips:[]})},
 tap(){const s=ST();if(s.p!='play')return;s.v=Math.min(1,s.v+.15);s.puff=.25;s.drips.push({dx:rnd(-32,32),t:0});play('tap');if(s.v>=s.goal)win('Es mencair!')},
 up(dt){const s=ST();s.puff=Math.max(0,(s.puff||0)-dt);for(const d of s.drips)d.t+=dt*1.7;s.drips=s.drips.filter(d=>d.t<1)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=Math.min(1,s.v/s.goal);bg('#dff6ff');kc(w*.24,g,{key:'t',mood:s.puff>0?'blow':s.v>s.goal*.78?'shock':s.hurt>0?'dizzy':'focus',arm:-1.35});
  const ox=w*.68,baseY=g-30,topY=baseY-(128*(1-v*.74)+8),halfW=56*(1-v*.42),sag=v*26;
  A.shape(`M${ox-halfW} ${baseY}L${ox-halfW*.55} ${topY+34}Q${ox} ${topY-sag} ${ox+halfW*.55} ${topY+34}L${ox+halfW} ${baseY}Z`,'#bde8ff',INK,4);
  A.el(ox-halfW*.3,topY+52,7,13,'#fffd');A.line([[ox-halfW*.15,topY+30],[ox-halfW*.05,baseY-8]],'#ffffff99',4);
  for(const d of s.drips){const y=topY+44+(baseY+6-(topY+44))*d.t,dx=d.dx*(1-d.t*.4);A.el(ox+dx,y,4,9,'#7bdff2',null,0)}
  if(s.puff>0)for(let i=0;i<3;i++)A.el(ox-30+i*30,topY+58,5,10,'#aee9ff');
  A.el(ox,baseY+22,36+v*88,11+v*3,'#4dd0e1aa');
  A.bar(v,'Leleh',col(),w*.5,g-300)}};

const BUBBLES={help:{play:'Tap gelembung untuk memecahkannya!'},
 init(){Object.assign(ST(),{p:'play',b:[],score:0,goal:6,sp:0})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H;let hit=false;
  for(const b of s.b){if(!b.dead&&Math.hypot(b.x-px,b.y-py)<b.r+24){b.dead=true;hit=true;s.cheer=.4;A.burst(b.x,b.y,10,['#bde8ff','#fff','#7bdff2'],140);break}}
  if(hit){s.score++;play('boing');if(s.score>=s.goal)win('Gelembung pecah semua!')}else play('tap')},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.sp-=dt;if(s.sp<=0&&s.b.length<6){s.sp=.42;s.b.push({x:rnd(W()*.32,W()*.92),y:H*.88,r:rnd(18,30),vy:rnd(55,95)})}
  for(const b of s.b)b.y-=b.vy*dt;s.b=s.b.filter(b=>!b.dead&&b.y>-40)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg();kc(w*.18,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.2});
  s.b.forEach((b,i)=>{if(b.dead)return;A.el(b.x,b.y,b.r,b.r,i%2?'#bde8ffcc':'#ffe6f0cc',INK,3);A.el(b.x-b.r*.3,b.y-b.r*.35,b.r*.25,b.r*.2,'#fff')});
  A.bar(s.score/s.goal,'Gelembung',col(),w*.5,g-300)}};

const WHACK={help:{play:'Tap hewan yang muncul dari lubang!'},
 init(c){const s=ST();s.p='play';s.score=0;s.goal=6;s.cur=-1;s.tm=.25;s.pos=[];
  for(let r=0;r<2;r++)for(let i=0;i<3;i++)s.pos.push({x:W()*(.34+i*.2),y:G()-120+r*72})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H;if(s.cur<0)return;const q=s.pos[s.cur];
  if(Math.hypot(q.x-px,q.y-py)<56){s.score++;s.cur=-1;s.tm=.35;play('boing');s.cheer=.4;A.burst(q.x,q.y,10,['#ffd23f','#fff'],150);if(s.score>=s.goal)win('Babat habis!')}else{play('tap');say('Di lubang lain!',4)}},
 up(dt){const s=ST();s.hurt=Math.max(0,(s.hurt||0)-dt);s.cheer=Math.max(0,(s.cheer||0)-dt);if(s.p!='play')return;s.tm-=dt;if(s.tm<=0){s.cur=(s.cur+1+Math.floor(rnd(0,3)))%6;s.tm=1.15}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#d8f3dc');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.2});
  s.pos.forEach((q,i)=>{A.el(q.x,g-50,46,16,'#6b4f3a',INK,3);A.el(q.x,g-54,34,11,'#3e2f24',null,0);
   if(i===s.cur){const bob=Math.sin(T*9)*4;A.el(q.x,q.y+bob-6,25,23,'#c98f65',INK,3);A.el(q.x-12,q.y+bob-27,8,9,'#c98f65',INK,2);A.el(q.x+12,q.y+bob-27,8,9,'#c98f65',INK,2);A.el(q.x-8,q.y+bob-11,4,5,'#1d1412');A.el(q.x+8,q.y+bob-11,4,5,'#1d1412');A.el(q.x,q.y+bob+3,6,4,'#ff8fa8',INK,1.5)}});
  A.bar(s.score/s.goal,'Palu',col(),w*.5,g-300)}};

const SIMON={help:{show:'Lihat urutan warnanya…',play:'Tap warna sesuai urutan!'},
 init(c){const s=ST(),v=c.variant||0;s.p='show';s.seq=[v%4,(v+2)%4,(v+1)%4,(v+3)%4];s.entered=0;s.step=-1;s.cols=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5']},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const i=(x>.5?1:0)+((y||0)>.55?2:0);if(i===s.seq[s.entered]){s.step=i;s.entered++;play('tap');if(s.entered>=s.seq.length)win('Urutan lengkap!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Coba lagi, pelan-pelan')}},
 up(dt){const s=ST();if(s.p=='show'&&s.t>2.9){s.p='play';s.t=0;s.entered=0;s.step=-1}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const cx=w*.62,cy=h*.47,r=Math.min(w*.15,h*.18);const lit=s.p=='show'?s.seq[Math.min(3,Math.floor(s.t/.68))]:(s.step>=0&&s.t<.25?s.step:-1);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx,dy],i)=>{const on=lit===i;A.el(cx+dx*r,cy+dy*r*.78,on?r*.7:r*.58,on?r*.58:r*.46,s.cols[i],INK,4);if(on)A.el(cx+dx*r,cy+dy*r*.78,r*.38,r*.28,'#fff6')});
  A.txt(s.p=='show'?'Lihat urutan…':'Ulangi urutannya!',cx,cy,20,'#3a2b35');
  A.bar(s.entered/s.seq.length,'Urutan',col(),w*.5,g-300)}};

const pathY=nx=>.52+Math.sin(nx*9)*.14;
const TRACE={help:{play:'Tekan lalu geser mengikuti garis!'},
 init(){Object.assign(ST(),{p:'play',prog:0,dragging:false,mk:.1})},
 press(){const s=ST();if(s.p=='play')s.dragging=true},
 release(){ST().dragging=false},
 tap(x,side,y){const s=ST();if(s.p!='play')return;if(Math.abs((y||0)-pathY(x))<.22){s.mk=Math.max(s.mk,x);s.prog=clamp((s.mk-.1)/.8,0,1);if(s.prog>=.97)win('Garis diikuti!')}},
 drag(x,y){const s=ST();if(s.p!='play'||!s.dragging)return;if(Math.abs((y||0)-pathY(x))<.24){s.mk=Math.max(s.mk,x);s.prog=clamp((s.mk-.1)/.8,0,1);play('tap');if(s.prog>=.97)win('Garis diikuti!')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.09,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.0});
  const pts=[];for(let k=0;k<=30;k++){const nx=.1+k/30*.8;pts.push([nx*w,pathY(nx)*h])}
  X.save();X.lineCap='round';X.lineJoin='round';X.beginPath();pts.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.strokeStyle='#c8b8a8';X.lineWidth=20;X.stroke();
  X.beginPath();let started=false;pts.forEach(([x,y],i)=>{if(i/30<=s.prog){if(!started){X.moveTo(x,y);started=true}else X.lineTo(x,y)}});X.strokeStyle=col();X.lineWidth=10;X.stroke();X.restore();
  const mx=s.mk*w,my=pathY(s.mk)*h;A.el(mx,my,18,18,'#fff',INK,3);A.el(mx,my,8,8,'#ef476f',INK,2);
  A.txt('Mulai',w*.1,h*.24,16,'#3a2b35');A.txt('Selesai',w*.92,h*.24,16,'#3a2b35');
  A.bar(s.prog,'Garis',col(),w*.5,g-300)}};

const COUNT={help:{play:'Tap kartu dengan jumlah titik yang benar!'},
 init(c){const s=ST(),v=c.variant||0;const t=3+v%4;s.p='play';s.t=t;let o=[t,(t%7)+1,t>2?t-1:t+2];if(new Set(o).size<3)o=[t,t+1,t+2];
  for(let i=2;i>0;i--){const j=(v+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}s.opts=o},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.t){play('boing');win('Hitungan tepat!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Hitung lagi, ya')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Mana '+s.t+' titik?',w*.58,h*.27,26,'#3a2b35');const cw=Math.min(140,w*.23),gap=w*.025;
  for(let i=0;i<3;i++){const qx=w*.58+(i-1)*(cw+gap),qy=g-165;card(qx,qy,cw,140,'#fff',null);
   for(let k=0;k<s.opts[i];k++){const px=qx-cw*.28+(k%3)*cw*.28,py=qy-34+Math.floor(k/3)*40;A.el(px,py,11,11,i===0?'#ef476f':i===1?'#4dd0e1':'#ffd23f',INK,2)}}
  }};

const SUM={help:{play:'Tap jawaban yang benar!'},
 init(c){const s=ST(),v=c.variant||0;s.a=2+v%5;s.b=2+(v*3)%4;s.ans=s.a+s.b;let o=[s.ans,s.ans+1,s.ans-1];if(v%2)o=[s.ans+2,s.ans,s.ans-1];s.p='play';s.opts=o},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.ans){play('boing');win('Jawaban tepat!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Coba hitung lagi, ya')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt(s.a+' + '+s.b+' = ?',w*.58,h*.27,30,'#3a2b35');const cw=Math.min(130,w*.22),gap=w*.03;
  for(let i=0;i<3;i++){const qx=w*.58+(i-1)*(cw+gap),qy=g-165;card(qx,qy,cw,130,'#fff',null);A.txt(String(s.opts[i]),qx,qy+16,48,'#3a2b35')}
  }};

const PATTERN={help:{play:'Tap warna yang melanjutkan pola!'},
 init(c){const s=ST(),v=c.variant||0;const a=v%4,b=(v+1)%4,d=(v+2)%4;s.cols=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5'];s.seq=[a,b,a,b];s.ans=a;s.opts=[a,b,d];if(new Set(s.opts).size<3)s.opts=[a,b,(a+3)%4];s.p='play'},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.ans){play('boing');win('Pola pas!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Perhatikan polanya lagi')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Lanjutkan polanya!',w*.55,h*.25,24,'#3a2b35');const sq=Math.min(w*.1,h*.14),y=h*.37;
  s.seq.forEach((c,i)=>{const x=w*.55+(i-2)*sq*1.25;A.el(x,y,sq*.5,sq*.5,s.cols[c],INK,3)});
  A.el(w*.55+2*sq*1.25,y,sq*.42,sq*.42,'#fff6dc',INK,3);A.txt('?',w*.55+2*sq*1.25,y+9,22,'#3a2b35');
  for(let i=0;i<3;i++){const qx=w*.55+(i-1)*sq*1.9,qy=g-150;card(qx,qy,sq*1.2,sq*1.2,'#fff',null);A.el(qx,qy,sq*.38,sq*.38,s.cols[s.opts[i]],INK,3)}
  }};

const SORT={help:{play:'Tap kotak warna yang sesuai!'},
 init(c){const s=ST();s.p='play';s.score=0;s.goal=5;s.cols=['#ef476f','#ffd23f','#4dd0e1'];s.cur=(c.variant||0)%3},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(i===s.cur){s.score++;play('boing');s.cheer=.4;A.burst(W()*.5,G()-190,10,['#ffd23f','#fff'],140);if(s.score>=s.goal)win('Sortir rapi!');else s.cur=(s.cur+1+(s.score%2))%3}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Bukan kotak itu')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.14,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Warna ini masuk kotak mana?',w*.55,h*.15,19,'#3a2b35');A.el(w*.55,h*.33,42,42,s.cols[s.cur],INK,4);A.el(w*.55-13,h*.33-13,10,10,'#fff6');
  for(let i=0;i<3;i++){const bx=w*(.28+i*.27),by=g-105;rr(bx,by,Math.min(140,w*.2),96,10,'#fff',INK,4);A.el(bx,by-18,30,24,s.cols[i],INK,3);A.txt('Kotak '+(i+1),bx,by+30,13,'#3a2b35')}
  A.bar(s.score/s.goal,'Sortir',col(),w*.5,g-300)}};

const RECYCLE={help:{play:'Tap DAUR ULANG atau SAMPAH yang tepat!'},
 init(){const s=ST();s.p='play';s.score=0;s.goal=5;s.i=0;s.items=[['botol','r'],['puntung','t'],['kertas','r'],['sisa makanan','t'],['kaleng','r'],['plastik','r'],['daun','t']]},
 tap(x){const s=ST();if(s.p!='play')return;const it=s.items[s.i%s.items.length];const pick=x<.5?'r':'t';if(pick===it[1]){s.score++;s.i++;play('boing');if(s.score>=s.goal)win('Buang sampah benar!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Lihat jenis bendanya lagi')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e8f5e9');kc(w*.14,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const it=s.items[s.i%s.items.length];A.txt('Ini apa?',w*.55,h*.15,20,'#3a2b35');card(w*.55,h*.32,230,86,'#fff',it[0],22);
  const by=g-115;rr(w*.28,by,Math.min(190,w*.34),96,12,'#7fd6a5',INK,4);A.txt('DAUR ULANG',w*.28,by+10,18,'#1e4d33');rr(w*.72,by,Math.min(190,w*.34),96,12,'#ef476f',INK,4);A.txt('SAMPAH',w*.72,by+10,20,'#fff');
  A.bar(s.score/s.goal,'Pilah',col(),w*.5,g-300)}};

const ODD={help:{play:'Tap bentuk yang berbeda!'},
 init(c){const s=ST(),v=c.variant||0;const base=SHAPES[(v*3)%SHAPES.length],diff=SHAPES[(v*3+4)%SHAPES.length];s.cards=[base,base,base,base];s.odd=v%4;s.cards[s.odd]=diff;s.p='play'},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const i=(x>.5?1:0)+((y||0)>.52?2:0);if(i===s.odd){play('boing');win('Ketemu yang beda!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Itu sama, cari lagi')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Mana yang berbeda?',w*.55,h*.22,24,'#3a2b35');const cw=Math.min(170,w*.28),ch=Math.min(130,h*.24);
  for(let i=0;i<4;i++){const qx=w*.55+((i%2)-.5)*cw*1.15,qy=h*.42+((i/2|0)-.5)*ch*1.15;card(qx,qy,cw,ch,'#fff',null);
   const d=drawShapeProd(s.cards[i],qx,qy,Math.min(cw,ch)*.28,['#ef476f','#4dd0e1','#ffd23f','#7fd6a5'][i]);}
  }};
function drawShapeProd(name,x,y,r,c){return drawShape(name,x,y,r,c)}

const SHADOW={help:{play:'Tap bayangan yang cocok dengan bentuknya!'},
 init(c){const s=ST(),v=c.variant||0;const target=SHAPES[(v*2+1)%SHAPES.length];let o=[target,SHAPES[(v*2+4)%SHAPES.length],SHAPES[(v*2+7)%SHAPES.length]];if(new Set(o).size<3)o=[target,SHAPES[(v+2)%SHAPES.length],SHAPES[(v+5)%SHAPES.length]];
  for(let i=2;i>0;i--){const j=(v+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}s.target=target;s.opts=o;s.p='play'},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.target){play('boing');win('Bayangan cocok!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Belum cocok, lihat bentuknya')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Mana bayangan '+s.target+'?',w*.55,h*.24,24,'#3a2b35');drawShapeProd(s.target,w*.55,h*.33,Math.min(w*.09,h*.1),'#ffd23f');
  const cw=Math.min(145,w*.24),gap=w*.03;for(let i=0;i<3;i++){const qx=w*.55+(i-1)*(cw+gap),qy=g-160;card(qx,qy,cw,130,'#fff',null);drawShapeProd(s.opts[i],qx,qy,Math.min(cw,130)*.32,'#4a3b36')}
  }};

const SPELL={help:{play:'Tap huruf sesuai urutan!'},
 init(c){const s=ST(),v=c.variant||0;const WS=['UBI','BOLA','SODA','BUKU','TALI','KUNCI'];s.word=WS[v%WS.length];s.idx=0;s.letters=s.word.split('');
  for(let i=s.letters.length-1;i>0;i--){const j=(v+i*3)%(i+1);[s.letters[i],s.letters[j]]=[s.letters[j],s.letters[i]]}s.p='play'},
 tap(x){const s=ST();if(s.p!='play')return;const n=s.letters.length,i=clamp(Math.floor(x*n),0,n-1);if(s.letters[i]===s.word[s.idx]){s.idx++;play('tap');if(s.idx>=s.word.length)win('Ejaan benar: '+s.word+'!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Coba huruf lain')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Susun kata:',w*.55,h*.14,20,'#3a2b35');const word=s.word,bw=Math.min(56,w*.1);
  for(let i=0;i<word.length;i++){const qx=w*.55+(i-(word.length-1)/2)*bw*1.15;card(qx,h*.29,bw*.9,bw,'#fff',i<s.idx?word[i]:'_',22)}
  const n=s.letters.length,lw=Math.min(90,(w*.74)/n);for(let i=0;i<n;i++){const qx=w*.55+(i-(n-1)/2)*lw*1.08,qy=g-160;card(qx,qy,lw-8,84,'#fff',s.letters[i],34)}
  A.bar(s.idx/word.length,'Eja',col(),w*.5,g-300)}};

const LABEL={help:{play:'Tap nama bentuk yang benar!'},
 init(c){const s=ST(),v=c.variant||0;const ans=SHAPES[(v*3+2)%SHAPES.length];let o=[ans,SHAPES[(v*3+5)%SHAPES.length],SHAPES[(v*3+8)%SHAPES.length]];if(new Set(o).size<3)o=[ans,SHAPES[(v+1)%SHAPES.length],SHAPES[(v+4)%SHAPES.length]];
  for(let i=2;i>0;i--){const j=(v+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}s.ans=ans;s.opts=o;s.p='play'},
 tap(x){const s=ST();if(s.p!='play')return;const i=x<.34?0:x<.67?1:2;if(s.opts[i]===s.ans){play('boing');win('Label benar!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Bukan itu namanya')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Bentuk apa ini?',w*.55,h*.23,24,'#3a2b35');drawShapeProd(s.ans,w*.55,h*.34,Math.min(w*.11,h*.12),'#ffd23f');
  const cw=Math.min(180,w*.27),gap=w*.03;for(let i=0;i<3;i++){const qx=w*.55+(i-1)*(cw+gap),qy=g-160;card(qx,qy,cw,84,'#fff',s.opts[i],s.opts[i].length>12?13:16)}
  }};

const colorOpts=s=>{const rest=[0,1,2,3,4].filter(k=>k!==s.cur);const st=(s.variant+s.score)%4;const pick=[rest[st%4],rest[(st+1)%4],rest[(st+2)%4]];const o=[s.cur,...pick];
  for(let i=3;i>0;i--){const j=(s.variant+s.score+i)%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o};
const COLORFIX={help:{play:'Tap warna yang sama dengan contoh!'},
 init(c){const s=ST();s.p='play';s.variant=c.variant||0;s.cols=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb'];s.score=0;s.goal=4;s.cur=s.variant%5;s.opts=colorOpts(s)},
 tap(x,side,y){const s=ST();if(s.p!='play')return;if((y||0)*H<H*.5)return;const i=clamp(Math.floor(x*4),0,3);if(s.opts[i]===s.cur){s.score++;play('boing');if(s.score>=s.goal)win('Warna pas semua!');else{s.cur=(s.cur+1+s.score)%5;s.opts=colorOpts(s)}}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Warnanya belum sama')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Mana warna ini?',w*.55,h*.15,21,'#3a2b35');A.el(w*.55,h*.34,52,52,s.cols[s.cur],INK,4);A.el(w*.55-16,h*.34-16,12,12,'#fff6');
  for(let i=0;i<4;i++){const bx=w*(.28+i*.16),by=g-110;A.el(bx,by,34,34,s.cols[s.opts[i]],INK,4);A.el(bx-10,by-10,8,8,'#fff6')}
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
  const d=row*3+col+1;if(d===s.code[s.idx]){s.idx++;play('tap');if(s.idx>=s.code.length)win('Kode benar!')}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Coba angka lain, pertama')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.1,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.txt('Kode: '+s.code.join(' '),w*.58,h*.16,22,'#3a2b35');const cx=w*.58,cy=h*.54,sz=Math.min(w*.13,h*.17);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const bx=cx+(c-1)*sz,by=cy+(r-1)*sz;rr(bx,by,sz-8,sz-8,10,'#fff',INK,3);A.txt(String(r*3+c+1),bx,by+8,Math.min(26,sz*.36),'#3a2b35')}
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

const KITE={help:{play:'Tahan untuk menerbangkan layang-layang, lepas di zona hijau!'},
 init(){Object.assign(ST(),{p:'play',v:0,held:false})},
 press(){const s=ST();if(s.p=='play')s.held=true},
 release(){const s=ST();if(s.p!='play'||!s.held)return;s.held=false;if(s.v>=.55&&s.v<=.88)win('Layang terbang pas!');else{s.v=0;play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Kurang pas, coba lagi')}},
 up(dt){const s=ST();if(s.p!='play')return;if(s.held)s.v=Math.min(1,s.v+dt*.4);else s.v=Math.max(0,s.v-dt*.35)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#bfe8ff');kc(w*.24,g,{key:'h',mood:s.held?'focus':'idle',arm:s.held?-1.35:-.4});
  const kx=w*.68,ky=g-110-s.v*170,sw=Math.sin(T*4)*14;
  A.line([[w*.24+20,g-110],[kx+sw*.4,ky+40]],'#8a6a4a',2);A.line([[kx+sw-34,ky],[kx+sw,ky-26],[kx+sw+34,ky],[kx+sw,ky+40]],'#ffe06680',2);
  A.shape(`M${kx+sw} ${ky-30}L${kx+sw+40} ${ky-2}L${kx+sw} ${ky+42}L${kx+sw-40} ${ky-2}Z`,'#ef476f',INK,3);A.line([[kx+sw,ky-30],[kx+sw,ky+42]],'#ffd23f',3);A.line([[kx+sw-40,ky-2],[kx+sw+40,ky-2]],'#ffd23f',3);
  A.line([[w*.52,g-232],[w*.9,g-232]],'#57b47e55',56);
  A.bar(s.v,'Layang',col(),w*.5,g-300)}};

const PLANT={help:{play:'Tap untuk menyiram tanaman!'},
 init(){Object.assign(ST(),{p:'play',v:0,goal:6,puff:0})},
 tap(){const s=ST();if(s.p!='play')return;s.v++;s.puff=.2;play('tap');A.burst(W()*.62,G()-150,6);if(s.v>=s.goal)win('Tanaman subur!')},
 up(dt){ST().puff=Math.max(0,(ST().puff||0)-dt)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=Math.min(1,s.v/s.goal);bg('#dff6ff');kc(w*.24,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const px=w*.66,py=g-20;rr(px,py,110,70,10,'#d98b5f',INK,4);A.el(px,py-36,60,12,'#8a5a3a',INK,3);
  const stH=20+v*150;A.line([[px,py-40],[px,py-40-stH]],'#45b36b',10);
  for(let i=0;i<Math.ceil(v*4);i++){const yy=py-60-i*34,side=i%2?1:-1;A.el(px+side*28,yy,26,12,side>0?'#7fd6a5':'#57b47e',INK,3)}
  if(v>.85)A.el(px,py-45-stH,24,24,'#ff8fa8',INK,3);
  A.el(px-70,py-70+Math.sin(T*6)*5,24,16,'#4dd0e1',INK,3);A.line([[px-88,py-78],[px-104,py-96]],'#4dd0e1',7);
  A.bar(s.v/s.goal,'Siram',col(),w*.5,g-300)}};

const MAGNET={help:{play:'Geser/lipat jari ke kanan untuk menarik benda ke magnet!'},
 init(){Object.assign(ST(),{p:'play',prog:0,lx:null})},
 tap(x){const s=ST();if(s.p!='play')return;s.prog=Math.min(1,s.prog+(x>.5?.16:.07));play('tap');if(s.prog>=.95)win('Benda tertarik magnet!')},
 drag(x){const s=ST();if(s.p!='play')return;if(s.lx!=null)s.prog=Math.min(1,s.prog+Math.max(0,x-s.lx)*1.4);s.lx=x;play('tap');if(s.prog>=.95)win('Benda tertarik magnet!')},
  up(dt){const s=ST();if(s.p=='play')s.prog=Math.max(0,s.prog-dt*.015)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#e0f7fa');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const mx=w*.82,my=g-150;A.shape(`M${mx-34} ${my+60}V${my}a42 42 0 0 1 84 0V${my+60}H${mx+24}V${my}a24 24 0 0 0-48 0V${my+60}Z`,'#ef476f',INK,4);
  A.txt('MAGNET',mx,my+86,15,'#3a2b35');
  const ox=w*.24+(w*.5)*s.prog,oy=g-150;card(ox,oy,Math.min(150,w*.24),74,'#fff',obj().slice(0,12),16);
  A.line([[ox+60,oy],[mx-44,oy]],'#ffd23f88',5);
  A.bar(s.prog,'Tarik',col(),w*.5,g-300)}};

const GEAR={help:{play:'Tap cepat untuk memutar roda gigi!'},
 init(){Object.assign(ST(),{p:'play',v:0})},
 tap(){const s=ST();if(s.p!='play')return;if(T()-(s.lt||-9)<.13)return;s.lt=T();s.v=Math.min(1,s.v+.1);play('tap');if(s.v>=1)win('Roda gigi berputar!')},
 up(dt){const s=ST();if(s.p=='play'&&s.v<1)s.v=Math.max(0,s.v-dt*.035)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=s.v;bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const gear=(cx,cy,r,c,dir)=>{const a=T*v*16*dir;A.el(cx,cy,r,r,c,INK,4);for(let i=0;i<10;i++){const q=a+i*Math.PI/5;A.line([[cx+Math.cos(q)*r*.85,cy+Math.sin(q)*r*.85],[cx+Math.cos(q)*r*1.16,cy+Math.sin(q)*r*1.16]],c,12)}A.el(cx,cy,r*.28,r*.28,'#fff6dc',INK,3)};
  gear(w*.56,h*.42,Math.min(w*.11,h*.17),'#ef476f',1);gear(w*.72,h*.55,Math.min(w*.08,h*.13),'#4dd0e1',-1);gear(w*.42,h*.58,Math.min(w*.075,h*.12),'#ffd23f',-1);
  A.bar(s.v,'Gigi',col(),w*.5,g-300)}};

const CIRCUIT={help:{play:'Tap semua sakelar sampai lampu menyala!'},
 init(){Object.assign(ST(),{p:'play',on:[false,false,false]})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const w=W(),h=H();for(let i=0;i<3;i++){const sx=w*(.3+i*.15),sy=h*.58;if(Math.hypot(x*w-sx,(y||0)*h-sy)<48&&!s.on[i]){s.on[i]=true;play('tap');if(s.on.every(Boolean))win('Lampu menyala!')}}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),n=s.on.filter(Boolean).length;bg('#e0f7fa');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const bx=w*.68,by=h*.32;A.el(bx,by,44,48,n===3?'#ffd23f':'#c9ced6',INK,4);A.shape(`M${bx-16} ${by+42}h32v22h-32Z`,'#8a98a5',INK,3);
  if(n===3)for(let i=0;i<6;i++){const q=T*2+i*1.05;A.line([[bx+Math.cos(q)*60,by+Math.sin(q)*60],[bx+Math.cos(q)*80,by+Math.sin(q)*80]],'#ffd23f',5)}
  for(let i=0;i<3;i++){const sx=w*(.3+i*.15),sy=h*.58;A.line([[sx,sy+34],[sx,h*.58+70],[bx-20,h*.58+70],[bx,by+64]],s.on[i]?'#45b36b':'#b7a99a',5);
   rr(sx,sy,54,54,10,s.on[i]?'#7fd6a5':'#fff',INK,3);A.el(sx,sy+(s.on[i]?-10:10),12,12,s.on[i]?'#45b36b':'#b7a99a',INK,2);A.txt(String(i+1),sx,sy+38,12,'#3a2b35')}
  A.bar(n/3,'Lampu',col(),w*.5,g-300)}};

const VALVE={help:{play:'Ketuk ◀ / ▶ di bawah untuk menyambung pipa!'},
 init(c){const s=ST(),v=c.variant||0;s.ang=((v%3)+1);s.p='play'},
 tap(x,side,y){const s=ST();if(s.p!='play')return;if((y||0)*H<H*.55)return;s.ang=(s.ang+(x<.5?-1:1)+4)%4;play('tap');if(s.ang===0)win('Pipa tersambung!')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.58,cy=h*.4,R=Math.min(w*.1,h*.16);bg('#e8f5e9');kc(w*.12,g,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.line([[cx,cy+R*2.6],[cx,g-40]],'#8a98a5',22);A.line([[cx-R*2.6,cy],[cx-70,cy]],'#8a98a5',22);
  X.save();X.translate(cx,cy);X.rotate(s.ang*Math.PI/2);A.el(0,0,R,R,R*.55,'#4dd0e1',INK,4);A.shape(`M${-R*.4} 0H${-R*2.6}V50H${R*2.6}V0H${R*.4}Z`,'#8a98a5',INK,4);A.el(0,0,R*.28,R*.28,'#fff',INK,3);X.restore();
  const by=g-110;A.el(w*.32,by,42,34,'#ffd23f',INK,4);A.txt('◀',w*.32,by+9,28,'#3a2b35');A.el(w*.68,by+6,42,34,'#ffd23f',INK,4);A.txt('▶',w*.68,by+15,28,'#3a2b35');
  }};

const RHYTHM={help:{play:'Tap saat lingkaran kecil masuk cincin hijau!'},
 init(){Object.assign(ST(),{p:'play'})},
 tap(x,side,py){const s=ST();if(s.p!='play')return;const cx=W()*.58,cy=H()*.45,RR=Math.min(W()*.16,H()*.26);if(Math.hypot(x*W()-cx,(py||0)*H()-cy)>RR+45){say('Tap cincinnya!',4);return}const q=.5+.5*Math.sin(T*(2.2+(s.hits||0)*.5));if(q>.55&&q<.9){s.hits=(s.hits||0)+1;play('boing');if(s.hits>=3)win('Tepat irama 3 kali!');else say('Pas! '+s.hits+'/3',4)}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Sabar… tap saat di cincin hijau')}},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G(),cx=w*.58,cy=h*.45,R=Math.min(w*.16,h*.26),q=.5+.5*Math.sin(T*(2.2+(s.hits||0)*.5));bg('#fff4d6');A.txt('Pas '+(s.hits||0)+'/3',cx,cy-R-24,20,'#3a2b35');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  A.el(cx,cy,R,R,'#fff',INK,4);A.el(cx,cy,R*.86,R*.86,'#57b47e55',null);A.el(cx,cy,R*.68,R*.68,'#fff',INK,2);A.el(cx,cy,R*(.42+q*.5),R*(.42+q*.5),'#ef476f',INK,4);
  }};

const CHARGE={help:{play:'Tap cepat untuk mengisi baterai sampai penuh!'},
 init(){Object.assign(ST(),{p:'play',v:0,goal:.86})},
 tap(){const s=ST();if(s.p!='play')return;if(T()-(s.lt||-9)<.13)return;s.lt=T();s.v=Math.min(1.05,s.v+.1);play('tap');if(s.v>=s.goal)win('Baterai penuh!')},
 up(dt){const s=ST();if(s.p=='play'&&s.v<s.goal)s.v=Math.max(0,s.v-dt*.04)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),v=Math.min(1,s.v/s.goal);bg('#e8f5e9');kc(w*.14,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  const bx=w*.58,by=h*.46,bw=Math.min(120,w*.16),bh=Math.min(220,h*.42);rr(bx,by,bw+16,bh+16,18,'#fff',INK,5);rr(bx,by-bh/2-18,bw*.38,26,8,'#4a3b36',INK,4);
  const fh=bh*Math.min(1,v);rr(bx,by+bh/2-fh/2,bw-12,fh,10,v>.7?'#45b36b':'#ffd23f',INK,2);A.txt('!',bx,by+10,32,'#3a2b35');
  A.bar(v,'Daya',col(),w*.5,g-300)}};

const TIDY={help:{play:'Tap semua barang berserakan!'},
 init(){const s=ST();s.p='play';s.items=[];for(let i=0;i<6;i++)s.items.push({x:W()*(.32+(i%3)*.19),y:H*(.38+(i/3|0)*.19),c:['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68'][i],done:false});s.done=0},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H;const it=s.items.find(o=>!o.done&&Math.hypot(o.x-px,o.y-py)<64);if(it){it.done=true;s.done++;play('boing');A.burst(it.x,it.y,8);if(s.done>=6)win('Semua rapi!')}else play('tap')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  s.items.forEach(it=>{if(it.done)return;rr(it.x,it.y,46,46,10,it.c,INK,3);A.el(it.x-8,it.y-8,6,6,'#fff8')});
  const bx=w*.82,by=g-100;rr(bx,by,Math.min(150,w*.2),120,14,'#d8a05a',INK,4);A.txt('KOTAK',bx,by+8,16,'#3a2b35');
  A.bar(s.done/6,'Rapi',col(),w*.5,g-300)}};

const FEED={help:{play:'Tap untuk memberi ikan ke kucing!'},
 init(){Object.assign(ST(),{p:'play',n:0,goal:5,fish:[]})},
 tap(){const s=ST();if(s.p!='play')return;s.n++;s.fish.push({t:0});play('boing');if(s.n>=s.goal)win('Kucing kenyang!')},
 up(dt){const s=ST();for(const f of s.fish)f.t+=dt*1.8;s.fish=s.fish.filter(f=>f.t<1)},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#dff6ff');kc(w*.5,g,{key:'t',mood:s.p=='done'?'happy':s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-.9});
  const mx=w*.5-19,my=g-125;for(const f of s.fish){const q=Math.min(1,f.t),fx=w*.88+(mx-w*.88)*q,fy=h*.22+(my-h*.22)*q-Math.sin(q*Math.PI)*60;fish(fx,fy,1.1)}
  A.el(w*.74,g-30,46,16,'#ffd23f',INK,3);A.txt('ikan',w*.74,g-28,14,'#3a2b35');
  A.bar(s.n/s.goal,'Ikan',col(),w*.5,g-300)}};

const JUMP={help:{play:'Tap saat rintangan dekat kucing untuk melompat!'},
 init(){Object.assign(ST(),{p:'play',score:0,goal:3,x:.92,jumpT:0,resolved:false})},
 tap(){const s=ST();if(s.p!='play')return;if(!s.jumpT&&s.x>.1&&s.x<.5){s.jumpT=.001;play('boing')}else if(!s.jumpT)say('Tunggu rintangan dekat!',4)},
 up(dt){const s=ST();if(s.p!='play')return;if(s.jumpT>0){s.jumpT+=dt;if(s.jumpT>.95)s.jumpT=0}
  if(!s.resolved)s.x-=dt*.32;
  if(!s.resolved&&s.x<.27){s.resolved=true;if(s.jumpT>0){s.score++;play('boing');s.cheer=.4;A.burst(W()*.24,G()-90,10,['#ffd23f','#fff'],150);if(s.score>=s.goal){win('Lompatan mulus!');return}s.x=.92;s.jumpT=0;s.resolved=false}else{play('creak');s.hurt=.5;s.hurtMood='dizzy';say('Tap saat rintangan dekat!',4);s.x=.92;s.resolved=false}}},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#dff6ff');A.line([[0,g-40],[w,g-40]],'#8fbf8a',30);A.el(w*.5,g-58,110,10,'#8a6a4a',INK,3);
  const jy=s.jumpT>0?Math.sin(Math.min(1,s.jumpT/.95)*Math.PI)*130:0;
  kc(w*.24,g-jy,{key:'t',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:s.jumpT>0?-1.6:-.6});
  const ox=s.x*w;rock(ox,g-40,1.2);A.txt('Lompat!',w*.5,h*.15,20,'#3a2b35');
  A.bar(s.score/s.goal,'Lompat',col(),w*.5,g-300)}};

const POP={help:{play:'Tap semua balon untuk meletuskannya!'},
 init(c){const s=ST(),v=c.variant||0;s.p='play';s.n=0;s.b=[];for(let i=0;i<6;i++)s.b.push({x:W()*(.34+(i%3)*.26),y:H*(.34+(i/3|0)*.24),c:['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68'][(i+v)%6],dead:false,ph:i})},
 tap(x,side,y){const s=ST();if(s.p!='play')return;const px=x*W(),py=(y||0)*H;let hit=null;
  for(const b of s.b){if(b.dead)continue;const by=b.y+Math.sin(T*2.2+b.ph)*10;if(Math.hypot(b.x-px,by-py)<50){hit=b;break}}
  if(hit){hit.dead=true;s.n++;play('boing');A.shards(hit.x,hit.y,12,hit.c);s.cheer=.5;if(s.n>=6)win('Balon meletus semua!')}else play('tap')},
 up(){},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.12,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  s.b.forEach(b=>{if(b.dead)return;const by=b.y+Math.sin(T*2.2+b.ph)*10;A.line([[b.x,by+34],[b.x+Math.sin(T*3+b.ph)*8,by+74]],'#8a6a4a',2);A.el(b.x,by,28,34,b.c,INK,3);A.el(b.x-9,by-12,7,11,'#fff6')});
  A.bar(s.n/6,'Balon',col(),w*.5,g-300)}};

const DOMINO={help:{play:'Tap untuk menjatuhkan domino!'},
 init(){Object.assign(ST(),{p:'play',started:false,n:0})},
 tap(){const s=ST();if(s.p!='play')return;if(!s.started){s.started=true;s.n=0;play('tap')}},
 up(dt){const s=ST();if(s.p!='play'||!s.started)return;s.n=Math.min(6,s.n+dt*2.8);if(s.n>=6)win('Domino roboh beruntun!')},
 draw(){const s=ST(),w=W(),h=H(),g=G();bg('#fff4d6');kc(w*.1,g,{key:'h',mood:s.hurt>0?'dizzy':s.cheer>0?'happy':'focus',arm:-1.1});
  for(let i=0;i<6;i++){const x=w*(.3+i*.1),fall=clamp(s.n-i,0,1);X.save();X.translate(x,g-20);X.rotate(fall*1.25);rr(0,-84,30,84,6,i%2?'#4dd0e1':'#ef476f',INK,3);A.line([[0,-42],[30,-42]],'#fff',3);X.restore()}
  A.txt(s.started?'Wuuush…':'Tap untuk mulai',w*.55,h*.16,20,'#3a2b35');A.bar(s.n/6,'Domino',col(),w*.5,g-300)}};

const CANDLE={help:{play:'Tap untuk meniup lilinnya sampai padam'},
 init(){Object.assign(ST(),{p:'play',v:0,out:false,puff:0})},
 tap(){const s=ST();if(s.p!='play')return;s.v=Math.min(6,s.v+1);s.puff=.3;play('blow');if(s.v>=6){s.out=true;s.v=6;play('hiss');win('Api padam — aman!')}},
 up(dt){const s=ST();s.puff=Math.max(0,(s.puff||0)-dt);if(s.p=='play'&&s.puff<=0)s.v=Math.max(0,s.v-dt*.9)},
 draw(){const s=ST(),w=W(),h=H(),g=G(),px=w*.62,py=g-120;bg('#ffd9a8');kc(w*.26,g,{key:'h',mood:s.out?'happy':s.puff>0?'blow':'focus',arm:-1.35});
  A.shape(`M${px-13} ${py+46}h26l-4 54h-18Z`,'#fff4d6',INK,3);A.el(px,py+54,13,6,'#f7e7c8',INK,2);
  const f=Math.max(0,1-s.v/6),fl=f>0?6+f*16:0;
  if(f>0){A.el(px,py+6,fl,fl*1.5,'#ffb703','#e8590c',2);A.el(px,py+12,fl*.45,fl*.8,'#fff3b0',null,0)}
  if(s.out){A.steam(px,py-6,2);for(let i=0;i<3;i++)A.el(px+Math.sin(T*1.4+i*2)*16,py-18-i*9,4,7,'#cfd8dcaa')}
  if(s.puff>0)for(let i=0;i<4;i++)A.el(w*.26+58+i*20,g-176-i*5,9,7,'#ffffffaa');A.bar(s.v/6,'Tiupan',col(),w*.26,g-255)}};
const GAMES={blow:BLOW,shake:SHAKE,tap:TAP,hold:HOLD,timing:TIMING,steer:STEER,stack:STACK,match:MATCH,balance:BALANCE,aim:AIM,pour:POUR,rotate:ROTATE,cut:CUT,memory:MEMORY,maze:MAZE,
 ubi:A.UBI,bike:A.BIKE,lad:A.LAD,throw:A.THROW,soda:A.SODA,prop:A.PROP,
 melt:MELT,bubbles:BUBBLES,whack:WHACK,simon:SIMON,trace:TRACE,count:COUNT,sum:SUM,pattern:PATTERN,sort:SORT,recycle:RECYCLE,odd:ODD,shadow:SHADOW,
 spell:SPELL,label:LABEL,colorfix:COLORFIX,bridge:BRIDGE,keypad:KEYPAD,clock:CLOCK,kite:KITE,plant:PLANT,magnet:MAGNET,gear:GEAR,circuit:CIRCUIT,valve:VALVE,rhythm:RHYTHM,charge:CHARGE,tidy:TIDY,feed:FEED,jump:JUMP,pop:POP,domino:DOMINO,candle:CANDLE};
/* kucing mendatangi benda dan menyentuhnya pakai cakar. [x,y,radius,menetap,tiup] */
const FOC=new Map([
[BLOW,(s,w,h,g)=>[w*.7,g-155,45,1,1]],[MELT,(s,w,h,g)=>[w*.68,g-90,45,1,1]],
[SHAKE,(s,w,h,g)=>[w*.68,g-125,28,1]],[TAP,(s,w,h,g)=>[w*.68,g-150,58,1]],
[POUR,(s,w,h,g)=>[w*.68,g-125,32,1]],[PLANT,(s,w,h,g)=>[w*.66-70,g-90,22,1]],
[ROTATE,(s,w,h,g)=>[w*.62,g-170,40,1]],[CUT,(s,w,h,g)=>[w*.3+w*.42*s.cut,g-140,14,1]],
[CHARGE,(s,w,h)=>[w*.58,h*.5,Math.min(60,w*.08),1]],[GEAR,(s,w,h)=>[w*.42,h*.58,w*.07,1]],
[MAGNET,(s,w,h,g)=>[w*.24+w*.5*s.prog,g-150,Math.min(75,w*.12),1]],
[TRACE,(s,w,h)=>[(s.mk||.1)*w,pathY(s.mk||.1)*h,16,1]],
[CANDLE,(s,w,h,g)=>[w*.62,g-110,14,1,1]],[DOMINO,(s,w,h,g)=>[w*.3,g-85,14,1]],
[VALVE,(s,w,h)=>[w*.58,h*.4,Math.min(w*.1,h*.16),0]],
[STACK,(s,w,h,g)=>[s.cur,g-14-s.n*27,44,0]],
[BRIDGE,(s,w,h,g)=>[w*(.41+s.n*.04),g-80,14,0]]]);
let last=0;
function hand(M){if(!CP)return;const s=ST(),[hx,g,o]=CP;CP=null;const w=W(),h=H(),t0=T(),dt=Math.min(.05,Math.max(0,t0-last));last=t0;
 const age=s.tp?t0-s.tp[2]:9,sc=.82,L=60*sc,free=M===STEER||M===HOLD||M===KITE||M===MEMORY||M===JUMP||M===FEED;
 let t=FOC.has(M)?FOC.get(M)(s,w,h,g):null;if(!t&&!free&&age<.8)t=[s.tp[0],s.tp[1],10];s.focus=t&&t[3]!==undefined?[t[0],t[1],t[2]+85]:null; /* fallback tap-terakhir hanya untuk animasi lengan; tidak menolak tap di tempat lain */
 let x=hx,y=g,a=free?(o.arm??.9):.9,len=1,dir=1;
 if(t&&(t[3]||age<.8)&&s.p!='done'){dir=t[0]<150?-1:1;
  if(t[4]){x=t[0]-t[2]-95}else{const dy=t[1]-(g-116*sc),lift=Math.max(-150,Math.min(0,dy+.7*L)),r=dy-lift;
   len=Math.max(1,Math.min(1.5,Math.abs(r)/L));a=Math.asin(clamp(r/(L*len),-.9,.9));y=g+lift;
   x=t[0]-dir*(t[2]*.7+30*sc+Math.cos(a)*L*len)+(age<.15?dir*8:0)}}
 x=clamp(x,55,w-55);const c=s.kc||(s.kc={x:hx,y:g}),k=1-Math.exp(-dt*14),far=Math.abs(x-c.x);c.x+=(x-c.x)*k;c.y+=(y-c.y)*k;
 const busy=t&&(t[3]||age<.8),done=s.p=='done',air=c.y<g-12;
 if(c.air&&!air)c.land=t0;c.air=air;const sq=t0-(c.land??-9)<.22?Math.sin((t0-c.land)/.22*Math.PI)*.12:0;
 if(age<.05&&s.seen!=s.tp[2]&&busy){s.seen=s.tp[2];A.burst(s.tp[0],s.tp[1],6,['#fff','#ffd23f'],90)}
 if(age<.35&&busy)A.el(s.tp[0],s.tp[1],12+age*90,12+age*90,null,'#fff',5*(1-age/.35));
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
 if(done){const j=Math.abs(Math.sin(t0*6));if(!sprN(winSpr,g-j*48,0,Math.floor(t0*7)%6))A.pose(c.x,g-j*70,'jump',{sx:1-j*.06+(j<.2?.12:0),sy:1+j*.08-(j<.2?.14:0)});return}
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
for(const M of [BLOW,SHAKE,TAP,HOLD,TIMING,STEER,STACK,MATCH,BALANCE,AIM,POUR,ROTATE,CUT,MEMORY,MAZE,MELT,BUBBLES,WHACK,SIMON,TRACE,COUNT,SUM,PATTERN,SORT,RECYCLE,ODD,SHADOW,SPELL,LABEL,COLORFIX,BRIDGE,KEYPAD,CLOCK,KITE,PLANT,MAGNET,GEAR,CIRCUIT,VALVE,RHYTHM,CHARGE,TIDY,FEED,JUMP,POP,DOMINO,CANDLE]){const d=M.draw;M.draw=function(){CP=null;d.call(this);hand(M)}}
window.CWGAMES=GAMES;
const GAME_ORDER=['ubi','blow','melt','throw','soda','timing','hold','tap','aim','pour','rotate','cut','steer','stack','match','balance','memory','maze','bike','lad',
 'bubbles','whack','simon','trace','count','sum','pattern','sort','recycle','odd','shadow','spell','label','colorfix','bridge','keypad','clock','kite','plant','magnet','gear','circuit','valve','rhythm','charge','tidy','feed','jump','pop','domino'];
window.CWGAME_ORDER=GAME_ORDER;

/* Pilih mini-game + konfigurasi unik untuk tiap adegan/eksperimen menu. */
const PAL=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68','#ff8fa8','#45b36b'];
const FALLBACK=['blow','shake','tap','hold','timing','steer','stack','match','balance','aim','pour','rotate','cut','memory','maze','bike','lad'];
const ACTION_POOL=['blow','shake','tap','hold','timing','steer','stack','balance','aim','pour','rotate','cut','memory','maze','bike','lad','melt','bubbles','whack','trace','bridge','kite','plant','magnet','gear','circuit','valve','rhythm','charge','tidy','feed','jump','pop','domino'];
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


