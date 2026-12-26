/* Mindful layer — semua mini-game: napas dulu di awal, tanpa hukuman, tanpa progres turun.
   Dibungkus di luar CWGAMES (+ game yang dipasang menu langsung, mis. BAL/PROP_MECH)
   supaya berlaku untuk games.js, 50 lab (cw01-cw50), games500, dan game bawaan action.js. */
(()=>{
 if(typeof window==='undefined'||!window.CWACT)return;
 const A=window.CWACT;
 const BREATH=2.6; /* detik fase napas pembuka (ketuk = mulai lebih awal) */
 const GUARD=['v','prog','cut','score','got','n','idx','entered','hits','matched','stars','rounds','round','done','okTime','hal'];
 const OV={
  ubi:{hot:'Panas! Tunggu sebentar ya…',cool:'Tiup pelan-pelan — satu napas, satu tiupan',eat:'Makan pelan-pelan, nikmati tiap gigitan'},
  bike:{helm:'Ketuk untuk pasang helm',wear:'Pasang helm… sebentar saja',ride:'Tahan untuk mengayuh, ketuk untuk melompat!'},
  lad:{climb:'Ketuk KIRI lalu KANAN bergantian, pelan-pelan'},
  throw:{aim:'Tahan, tarik ke KIRI pelan-pelan, lalu lepas',fly:'Meluncur…',land:'Belum pas tidak apa-apa — coba lagi pelan-pelan'},
  soda:{shake:'Goyang pelan-pelan naik-turun',open:'Ketuk untuk membuka… jauhkan dari wajah ya',spray:'Air keluar… tunggu sampai habis dengan tenang'},
  prop:{play:['Ketuk untuk memberi tenaga','Tahan, lalu lepas saat tenaganya di zona hijau','Ketuk saat jarum di zona hijau']},
  blow:{play:'Tahan layar untuk meniup'},
  shake:{shake:'Ketuk pelan-pelan untuk menggoyang',open:'Ketuk untuk membuka'},
  tap:{play:'Ketuk untuk lanjut'},
  timing:{play:'Ketuk saat jarum melewati zona hijau'},
  steer:{play:'Geser pelan-pelan: tangkap ikan, lewati batu'},
  stack:{play:'Ketuk saat balok tepat di atas menara'},
  aim:{play:'Ketuk sasaran yang bergerak pelan'},
  whack:{play:'Ketuk hewan yang muncul!'},
  melt:{play:'Tahan untuk menghangatkan es!'},
  pop:{play:'Sentuh balonnya — biarkan melayang ke langit'},
  jump:{play:'Ketuk untuk melompat kecil melewati batu'},
  gear:{play:'Ketuk untuk memutar roda gigi'},
  charge:{play:'Ketuk pelan-pelan untuk mengisi baterai'},
  rhythm:{play:'Ketuk saat lingkaran kecil masuk cincin hijau'},
  candle:{play:'Tiup satu kali, satu ketukan'},
  pour:{play:'Tahan untuk menuang pelan-pelan, lepas di garis target'},
  bubbles:{play:'Sentuh gelembung pelan-pelan'},
  kite:{play:'Tahan untuk menerbangkan layang, lepas saat layang di antara dua garis hijau'},
  hold:{play:'Tahan… lepas saat bola di antara dua garis hijau!'}
 };
 const CW={
  cw01:'Ketuk untuk melompat dan kumpulkan bintang!',
  cw02:'Geser untuk menangkap benda baik, lewati yang berbahaya!',
  cw04:'Geser untuk menyetir dan ambil bintang!',
  cw24:'Ketuk tombol − dan + untuk menjaga alam tetap seimbang!'
 };
 const calm=s=>{if(!s)return;if(s.hurt>0)s.hurt=0;if(s.hurtT>0)s.hurtT=0;s.hurtMood=null};
 const snap=s=>{const o={};for(const k of GUARD)if(s&&typeof s[k]==='number')o[k]=s[k];return o};
 const restore=(s,o)=>{for(const k in o)if(typeof s[k]==='number'&&s[k]<o[k])s[k]=o[k]};
 function breathOverlay(s){
  const w=A.W,h=A.H,t=(s._mindT||0),cx=w*.5,cy=h*.46;
  const ph=t<BREATH/2,q=ph?t/(BREATH/2):(t-BREATH/2)/(BREATH/2);
  const r=30+20*Math.sin(Math.min(1,q)*Math.PI);
  for(let i=0;i<3;i++)A.el(cx,cy,r+i*22,r+i*22,'#fff8',null,0);
  A.el(cx,cy,r,r,'#fff4d6dd','#ffffffaa',3);
  A.el(cx,cy,r*.55,r*.55,'#ffd9e2aa','#ef476f66',2);
  A.txt('Ketuk untuk mulai!',cx,cy+r+96,23,'#4a3b36');
 }
 function breathDot(s){
  const T=A.T;
  A.el(A.W-24,A.H-24,7+2*Math.sin(T*1.9),7+2*Math.sin(T*1.9),'#ffffff88','#4a3b3666',2);
 }
 function wrap(key,M){
  if(!M||M._mindful)return;
  M._mindful=true;
  const help=M.help||(M.help={});
  if(!help.breathe)help.breathe='Ketuk untuk mulai!';
  if(OV[key])Object.assign(help,OV[key]);
  if(key&&key.indexOf('cw')===0){
   if(CW[key])help.play=CW[key];
  }
  const _init=M.init,_up=M.up||function(){},_draw=M.draw||function(){};
  const _tap=M.tap,_press=M.press,_release=M.release,_drag=M.drag;
  const start=s=>{if(!s)return;s._mindFrom=s.p||'play';s._mindT=0;s.p='breathe';s.t=0;calm(s)};
  const finish=s=>{if(!s||s.p!=='breathe')return;s.p=s._mindFrom||'play';s.t=0;s._mindT=BREATH};
  if(_init)M.init=function(c){_init.call(this,c);start(A.s)};
  else M.init=function(){start(A.s)};
  M.up=function(dt){const s=A.s;if(!s)return;
   if(s.p==='breathe'){s._mindT=(s._mindT||0)+dt;if(s._mindT>=BREATH)finish(s);return}
   const pre=snap(s);_up.call(this,dt);restore(s,pre);calm(s)};
  M.draw=function(){_draw.call(this);const s=A.s;if(!s)return;
   if(s.p==='breathe')breathOverlay(s);else if(s.p!=='done')breathDot(s)};
  const gate=fn=>function(){const s=A.s;if(s&&s.p==='breathe'){finish(s);return}if(fn)fn.apply(this,arguments);calm(A.s)};
  if(_tap)M.tap=gate(_tap);
  if(_press)M.press=gate(_press);
  if(_drag)M.drag=gate(_drag);
  if(_release)M.release=gate(_release);
 }
 const G=window.CWGAMES||{};
 for(const k in G)wrap(k,G[k]);
 if(A.BAL)wrap('bal',A.BAL);
 /* game yang dipasang menu/action langsung (BAL, PROP_MECH, DEMO, MATERI): bungkus saat pertama muncul */
 const poll=setInterval(()=>{
  const s=A.s;
  if(s&&s.m&&!s.m._mindful&&s.m.init&&!(s.m.help&&/demo gag/i.test(String(s.m.help.play||''))))wrap(null,s.m);
 },400);
 setTimeout(()=>clearInterval(poll),10*60*1000);
})();
