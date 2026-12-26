/* EduCatch — Lab 50 Mekanik Unik (mechanics50.js)
   Modul mandiri: TIDAK mengubah 1.710 level lama, save lama, atau games.js/action.js.
   Semua mekanik memakai kontrak yang sama:
     init(s,cfg) · update(s,dt,P,A) · draw(ctx,s,cfg,A) · hint(s,cfg,A) · win(s)
   P = pointer logis 800x500 {x,y,down,downEdge,upEdge,tap,keys}
   A = helper gambar & widget (btn, txt, cat, dragItems, ...)
   window.CW50 = registry; window.CW50_CORE dipakai QA otomatis (node/browser). */
(()=>{
'use strict';
const W=800,H=500,INK='#4a3b36';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1);
function RNG(seed){let a=(seed>>>0)||12345;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296}}
function shuffled(arr,r){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=(r()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const COATS=['','__abu','__hitam','__krem','__coklat','__belang'];
const COATNAMES=['Asli belang tiga','Abu','Hitam','Krem','Coklat','Belang baru'];
const ACCS=['','topi','syal','kacamata','busur'];
const ACCNAMES=['Polos','Topi','Syal','Kacamata','Busur'];

/* ---------- pose kucing: folder varian baru assets/spr/<pose>__<corak>/<frame>.png ---------- */
const imgCache=new Map();
function poseImg(name,frame){
  const key=name+'#'+frame; let im=imgCache.get(key);
  if(!im){ if(typeof Image==='undefined')return null;
    im=new Image(); im.src='assets/spr/'+name+'/'+frame+'.png'; imgCache.set(key,im); }
  return (im.complete&&im.naturalWidth>0)?im:null;
}
function poseFrames(name){const a=[];for(let i=0;i<6;i++){const im=poseImg(name,i);if(im)a.push(im)}return a}
/* Ikon PNG assets/lab50/*.png — digambar lewat make_lab50_icons.py (PIL/psdwrite), BUKAN emoji/geometri canvas. */
const ICONC={};
function drawIcon(ctx,name,x,y,size){
  let im=ICONC[name];
  if(!im){ if(typeof Image==='undefined')return false; im=new Image(); im.src='assets/lab50/'+name+'.png'; ICONC[name]=im; }
  if(im.complete&&im.naturalWidth){const sm=window.__cwSmallIm?window.__cwSmallIm(im,0,0,im.naturalWidth,im.naturalHeight,size,size,(ctx.canvas.width||800)/800):null;ctx.drawImage(sm||im,x-size/2,y-size/2,size,size);return true}
  return false;
}
const COATBASES=new Set(['idle','jalan_kanan','lari_kanan','lompat','mikir','hore','gagal','berhasil','tidur','makan','minum','joget']);
function drawCat(ctx,pose,x,yGround,h,t,opt){
  opt=opt||{};
  if(window.__CWCOCKATIEL){try{const _p=String(pose||'').toLowerCase();
    const _f=/tidur|sleepy|yawn/.test(_p)?'Cockatiel_08_Sleep_Zzz.gif':/hore|berhasil|happy|win|celebr/.test(_p)?'Cockatiel_15_Confetti_Cheer.gif':/gagal|cry|sad/.test(_p)?'Cockatiel_14_Cry_Tears.gif':/makan|minum|chew/.test(_p)?'Cockatiel_06_Peck_Seeds.gif':/joget|dance|disco/.test(_p)?'Cockatiel_04_Dance_Groove.gif':/lompat|jump|hop/.test(_p)?'Cockatiel_13_Surprised_Jump.gif':/mikir|think|idea/.test(_p)?'Cockatiel_17_Curious_Tilt.gif':/lari|jalan|run|walk|dash|sprint/.test(_p)?'Cockatiel_21_Wing_Flap_Excited.gif':/tiup|blow|sing/.test(_p)?'Cockatiel_02_Singing_Notes.gif':'Cockatiel_01_Idle_Blink_Breathe.gif';
    const _k='ck:'+_f;let _im=imgCache.get(_k);if(!_im){_im=new Image();_im.src='assets/Cockatiel/'+_f;imgCache.set(_k,_im)}
    if(_im.complete&&_im.naturalWidth){const _h=h,_w=_h*_im.naturalWidth/_im.naturalHeight;ctx.save();ctx.translate(x,yGround);if(opt.flip)ctx.scale(-1,1);if(opt.rot)ctx.rotate(opt.rot);ctx.drawImage(_im,-_w/2,-_h,_w,_h);ctx.restore();return true}}catch(e){}}
  const coat=COATBASES.has(pose)?(COATS[opt.coat||0]||''):'';
  if(/happy|hore|win|celebr/i.test(pose)){try{const _P=(window.CWHAPPY||[]);if(_P.length){const _pp=_P[Math.abs((opt.seed||0)+Math.floor((t||0)/1.2))%_P.length];const _src='assets/'+(_pp[2].includes('.gif')?_pp[2]:_pp[2]+'.png');const _c=(window.__cwPoseImcs||(window.__cwPoseImcs={}));if(!_c[_src]){_c[_src]=new Image();_c[_src].src=_src}const _im=_c[_src];if(_im.complete&&_im.naturalWidth){const _h=h*1.02,_w=_h*_im.naturalWidth/_im.naturalHeight;ctx.save();ctx.translate(x,yGround);if(opt.flip)ctx.scale(-1,1);if(opt.rot)ctx.rotate(opt.rot);ctx.drawImage(_im,-_w/2,-_h,_w,_h);ctx.restore();return true}}}catch(e){}}
  let frames=coat?poseFrames(pose+coat):[];
  if(!frames.length)frames=poseFrames(pose);
  const fi=frames.length?Math.floor((t||0)* (opt.fps||5))%frames.length:0;
  ctx.save(); ctx.translate(x,yGround); if(opt.flip)ctx.scale(-1,1); if(opt.rot)ctx.rotate(opt.rot);
  const im=frames[fi];
  if(im){
    const bbox=(typeof window!=='undefined'&&window.CWSPRBBOX&&window.CWSPRBBOX[pose])||[256,352,768,930];
    const sc=im.naturalWidth/1024, pad=18*sc;
    const sx=Math.max(0,bbox[0]*sc-pad), sy=Math.max(0,bbox[1]*sc-pad);
    const sw=Math.min(im.naturalWidth,bbox[2]*sc+pad)-sx, sh=Math.min(im.naturalHeight,bbox[3]*sc+pad)-sy;
    const scale=h/((bbox[3]-bbox[1])*sc);
    const _dw=sw*scale,_dh=sh*scale,_dx=-(bbox[0]*sc-sx+(bbox[2]-bbox[0])*sc/2)*scale,_dy=-((bbox[3]*sc-sy))*scale,_sm=window.__cwSmallIm?window.__cwSmallIm(im,sx,sy,sw,sh,_dw,_dh,(ctx.canvas.width||800)/800):null;
    if(_sm)ctx.drawImage(_sm,_dx,_dy,_dw,_dh);else ctx.drawImage(im,sx,sy,sw,sh,_dx,_dy,_dw,_dh);
  }
  ctx.restore();
  /* STRICT: kucing hanya sprite asli — tanpa aksesori geometri & tanpa kucing placeholder geometri. */
  return true;
}

/* ---------- helper A (dipakai semua mekanik) ----------
   GAYA WAJIB sama seperti games.js/action.js lama (strict):
   teks = tinta INK ber-stroke krem (rawTxt), tombol/kartu = kertas krem
   #fff4d6 outline tinta. Warna teks merah/kuning/hijau & tombol warna-warni DILARANG. */
/* Environment persis bg() lama: sky + awan + bukit + pohon TREES asli + tanah. Dipakai di ruang logis maupun full-canvas CWACT. */
/* Cloud + weather system shared with action.js (same puff layout and effects). */
const _ENV_CLOUD_DEFS=[
 [0,   10, .10, 1.1,  [[0,0,30,19],[34,7,22,15],[-34,9,20,13],[16,-10,16,11],[-14,-9,14,10]]],
 [290, 7,  .07, 0.85, [[0,0,22,14],[28,6,16,11],[-24,7,15,10]]],
 [560, 14, .14, 1.3,  [[0,0,36,22],[42,9,24,16],[-38,10,22,15],[20,-12,18,12],[-20,-11,16,11],[10,14,14,9]]],
 [170, 9,  .09, 0.7,  [[0,0,18,12],[22,5,13,9],[-19,6,12,9]]],
 [420, 11, .17, 1.0,  [[0,0,26,16],[32,7,18,12],[-28,8,17,11]]],
 [680, 6,  .06, 0.6,  [[0,0,16,10],[18,4,11,8],[-16,5,10,8]]],
 [100, 13, .12, 1.5,  [[0,0,40,25],[48,10,26,18],[-44,11,24,16],[22,-13,20,13],[-22,-12,18,12]]],
 [800, 8,  .08, 0.75, [[0,0,20,13],[24,5,14,10],[-20,6,13,9],[10,-8,11,8]]]
];
function _envDrawCloud(ctx,x,y,sc,puffs,alpha,body,shadow){if(window.CWJUICE&&CWJUICE.cloud)return CWJUICE.cloud(ctx,x,y,sc,puffs,alpha,body,shadow);
  ctx.save();ctx.globalAlpha=alpha*.2;ctx.fillStyle=shadow||'#7ab8d4';
  puffs.forEach(([dx,dy,rx,ry])=>{ctx.beginPath();ctx.ellipse(x+dx*sc+3,y+dy*sc+6,rx*sc,ry*sc,0,0,7);ctx.fill()});
  ctx.globalAlpha=alpha;ctx.fillStyle=body||'#fff';
  puffs.forEach(([dx,dy,rx,ry])=>{ctx.beginPath();ctx.ellipse(x+dx*sc,y+dy*sc,rx*sc,ry*sc,0,0,7);ctx.fill()});
  ctx.globalAlpha=alpha*.42;ctx.fillStyle='#ffffffcc';
  const[dx0,dy0,rx0,ry0]=puffs[0];
  ctx.beginPath();ctx.ellipse(x+dx0*sc-rx0*sc*.28,y+dy0*sc-ry0*sc*.3,rx0*sc*.44,ry0*sc*.35,-.3,0,7);ctx.fill();
  ctx.restore()}
function _envClouds(ctx,W2,H2,time,weather){
  const w=weather||'clear';
  const isStorm=w==='storm',isRainy=w==='rain'||isStorm,isWindy=w==='wind'||isStorm;
  const isCloudy=w==='cloudy'||isRainy;
  if(isCloudy){
    ctx.save();
    const g=ctx.createLinearGradient(0,0,0,H2);
    if(isStorm){g.addColorStop(0,'rgba(93,113,131,.62)');g.addColorStop(.62,'rgba(125,148,163,.34)');g.addColorStop(1,'rgba(142,163,174,0)')}
    else if(isRainy){g.addColorStop(0,'rgba(127,151,169,.48)');g.addColorStop(.62,'rgba(160,182,196,.26)');g.addColorStop(1,'rgba(169,188,199,0)')}
    else{g.addColorStop(0,'rgba(169,191,204,.3)');g.addColorStop(.62,'rgba(196,212,221,.16)');g.addColorStop(1,'rgba(200,215,222,0)')}
    ctx.fillStyle=g;ctx.fillRect(0,0,W2,H2);ctx.restore()}
  const nC=isStorm?9:isRainy?8:isCloudy?7:isWindy?7:5;
  const body=isStorm?'#a7b6c2':isRainy?'#c8d8e0':isCloudy?'#e8eef2':'#ffffff';
  const shadow=isStorm?'#5a6d7c':isRainy?'#7e97a8':'#7ab8d4';
  const alphaBase=isStorm?.9:isRainy?.82:isCloudy?.72:.88;
  const drift=isWindy?2.4:1;
  for(let i=0;i<nC;i++){
    const[phase,spd,yR,sc,puffs]=_ENV_CLOUD_DEFS[i%_ENV_CLOUD_DEFS.length];
    const wrap=W2+Math.round(80*sc)+200;
    const cx=((phase-time*spd*drift)%wrap+wrap)%wrap-Math.round(40*sc);
    const cy=H2*yR+Math.sin(time*.4+i*.9)*4*sc;
    _envDrawCloud(ctx,cx,cy,sc,puffs,alphaBase*(0.82+Math.sin(time*.3+i*1.1)*.18),body,shadow)}}
function _envHill(ctx,cx,base,w,h){
  ctx.beginPath();ctx.moveTo(cx-w,base);
  ctx.bezierCurveTo(cx-w*.58,base-h*.86,cx-w*.26,base-h,cx,base-h);
  ctx.bezierCurveTo(cx+w*.34,base-h,cx+w*.64,base-h*.58,cx+w,base);
  ctx.closePath()}
function _envParallax(ctx,W2,H2,GY,pxOff,weather,time,windAlpha){
  const w=weather||'clear';
  const windy=(w==='wind'||w==='storm'||w==='rain'),rainy=(w==='rain'||w==='storm');
  /* Layer 0 — rolling hills */
  const p0=(pxOff*.12)%(W2*.8);
  ctx.save();ctx.globalAlpha=rainy?.58:windy?.68:.78;
  for(let i=0;i<3;i++){
    const hx=((i*W2*.72-p0)%(W2*2.2)+W2*2.2)%(W2*2.2)-W2*.1;
    ctx.fillStyle=i%2?'#9cc4a4':'#b4d3b3';
    _envHill(ctx,hx,GY+18,W2*.4,H2*.24*(0.85+i*.12));ctx.fill()}
  ctx.globalAlpha=rainy?.4:.52;
  for(let i=0;i<4;i++){
    const hx=((i*W2*.55-p0*1.4)%(W2*1.9)+W2*1.9)%(W2*1.9)-W2*.08;
    ctx.fillStyle='#c2dcbb';_envHill(ctx,hx,GY+22,W2*.3,H2*.11);ctx.fill()}
  ctx.restore();
  /* Layer 1 — leafy bushes + pines */
  const p1=(pxOff*.38)%(W2*1.2);
  ctx.save();ctx.globalAlpha=rainy?.68:.88;
  for(let i=0;i<7;i++){
    const bx=((i*W2*.2-p1)%(W2*1.4)+W2*1.4)%(W2*1.4)-40,kind=i%3;
    if(kind===0){ctx.fillStyle='#5a9e68';[[-22,4,20],[0,-6,24],[20,4,19],[-8,10,17],[10,10,16]].forEach(([ox,oy,r])=>{ctx.beginPath();ctx.arc(bx+ox,GY-12+oy,r,0,7);ctx.fill()})}
    else if(kind===1){ctx.fillStyle='#4a8a58';ctx.beginPath();ctx.moveTo(bx,GY-78);ctx.quadraticCurveTo(bx+6,GY-50,bx+24,GY-18);ctx.lineTo(bx-24,GY-18);ctx.quadraticCurveTo(bx-6,GY-50,bx,GY-78);ctx.fill();ctx.beginPath();ctx.moveTo(bx-2,GY-96);ctx.quadraticCurveTo(bx+2,GY-72,bx+17,GY-50);ctx.lineTo(bx-17,GY-50);ctx.quadraticCurveTo(bx-4,GY-72,bx-2,GY-96);ctx.fill();ctx.fillStyle='#7a5a3a';ctx.fillRect(bx-5,GY-18,10,18)}
    else{ctx.fillStyle='#6fb37a';[[0,-6,22],[-18,4,17],[17,4,16]].forEach(([ox,oy,r])=>{ctx.beginPath();ctx.arc(bx+ox,GY-12+oy,r,0,7);ctx.fill()})}}
  ctx.restore();
  /* Layer 2 — swaying near grass */
  const p2=(pxOff*.75)%(W2);
  ctx.save();ctx.globalAlpha=rainy?.72:.92;
  for(let i=0;i<10;i++){
    const gx=((i*W2*.11-p2)%(W2*1.08)+W2*1.08)%(W2*1.08)-14;
    ctx.fillStyle=i%2?'#5aad5a':'#4fa44f';
    for(let b=0;b<5;b++){
      const boff=b*7-14,bh=11+b%2*8;
      const sway=Math.sin(time*(windy?3.1:1.4)+gx*.04+b*.5)*(windy?5:1.6);
      ctx.beginPath();ctx.moveTo(gx+boff,GY);ctx.quadraticCurveTo(gx+boff+(b%2?2:-2),GY-bh*.6,gx+boff+sway,GY-bh);ctx.lineTo(gx+boff+sway+3,GY-bh+2);ctx.quadraticCurveTo(gx+boff+3,GY-bh*.5,gx+boff+4,GY);ctx.closePath();ctx.fill()}}
  ctx.restore()}
function _envLeaves(ctx,W2,H2,time,alpha){
  if(alpha<.03)return;
  ctx.save();
  for(let i=0;i<14;i++){
    const sz=6+(i%4)*2.2,c=['#7ab85f','#9ccb6a','#e0a13c','#d98a3a','#6fae5c'][i%5],ph=i*1.7,spd=90+(i%5)*38;
    const lx=((((i*131+23)%900)+time*spd*(.8+alpha*.7))%(W2+120)+W2+120)%(W2+120)-60;
    const ly=52+((i*97+41)%170)+Math.sin(time*1.7+ph)*24+Math.sin(time*.75+ph*.5)*10;
    ctx.save();ctx.translate(lx,ly);ctx.rotate(time*2.6+ph);
    ctx.globalAlpha=alpha*(.55+.35*Math.sin(time*2.2+ph));
    ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-sz,0);ctx.quadraticCurveTo(0,-sz*.85,sz,0);ctx.quadraticCurveTo(0,sz*.85,-sz,0);ctx.fill();
    ctx.globalAlpha=alpha*.35;ctx.strokeStyle='#4a6b3a';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-sz,0);ctx.lineTo(sz,0);ctx.stroke();
    ctx.restore()}
  ctx.restore()}
function _envLightning(ctx,W2,H2,GY,time,stormAlpha){
  if(stormAlpha<.03)return;
  const cyc=Math.floor(time/5.6),ph=time-cyc*5.6;
  let seed=Math.sin(cyc*127.1+31.7)*43758.5453;seed=seed-Math.floor(seed);
  if(seed>.82)return;
  const strike=(ph<.05)?1:(ph<.12?.55:(ph<.24?.8:0));
  if(strike<=0)return;
  const k=stormAlpha*strike,top=H2*.06,bot=GY-Math.max(40,H2*.12);
  ctx.save();
  const grd=ctx.createLinearGradient(0,0,0,H2);
  grd.addColorStop(0,'rgba(226,240,255,'+(0.55*k)+')');
  grd.addColorStop(.55,'rgba(190,215,240,'+(0.22*k)+')');
  grd.addColorStop(1,'rgba(190,215,240,0)');
  ctx.fillStyle=grd;ctx.fillRect(0,0,W2,H2);
  if(ph<.26){
    let s2=Math.sin(cyc*57.3+seed*91.7)*43758.5453;s2=s2-Math.floor(s2);
    const bx=W2*(.12+.76*s2),pts=[];const segs=7;
    for(let i=0;i<=segs;i++){const ny=top+(bot-top)*i/segs;const off=Math.sin(cyc*13+i*2.7+seed*50)*W2*.05*(1-i/segs*.4);pts.push([Math.max(W2*.06,Math.min(W2*.94,bx+off)),ny])}
    const wb=Math.max(5,W2*.011);
    const bolt=(x0,y0,arr,wid,al,col)=>{ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=wid;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);arr.forEach(q=>ctx.lineTo(q[0],q[1]));ctx.stroke()};
    bolt(bx,top,pts,wb,.32*k,'#bfe0ff');bolt(bx,top,pts,wb*.32,.95*k,'#ffffff');
    const p1=pts[3],dir=(seed>.5?1:-1);
    bolt(p1[0],p1[1],[[p1[0]+dir*W2*.045,p1[1]+(bot-top)*.12],[p1[0]+dir*W2*.08,p1[1]+(bot-top)*.26]],wb*.45,.72*k,'#eaf6ff')}
  ctx.restore()}
function _envRain(ctx,W2,H2,GY,time,alpha,stormAlpha,windAlpha){
  _envLeaves(ctx,W2,H2,time,Math.max(windAlpha||0,(stormAlpha||0)*.7));
  _envLightning(ctx,W2,H2,GY,time,stormAlpha||0);
  if(alpha<.01)return;
  ctx.save();
  const slant=.16+(windAlpha||0)*.42;
  ctx.strokeStyle='#a9d0e4';ctx.lineCap='round';
  for(let i=0;i<70;i++){
    const spd=340+i%6*42,len=9+i%4*4;
    const ry=((((i*197+13)%500)+time*spd)%H2+H2)%H2;
    const rx=((((i*137+71)%800)+time*spd*slant)%(W2+80)+W2+80)%(W2+80)-40;
    if(ry>GY+8)continue;
    ctx.globalAlpha=alpha*(.42+((i*73)%500)/500*.36);
    ctx.lineWidth=1.1+len/30;
    ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-len*slant,ry+len);ctx.stroke()}
  ctx.globalAlpha=alpha*.36;ctx.strokeStyle='#b7d7e6';ctx.lineWidth=1.4;
  for(let i=0;i<7;i++){const rph=(time*.9+i*.5)%1,rx=W2*(.08+i*.14),rw=(10+i*4)*rph;if(rph>.04){ctx.beginPath();ctx.ellipse(rx,GY+3,rw,rw*.28,0,0,7);ctx.stroke()}}
  ctx.restore()}
/* Gua es: es menggantung terbentuk, bergoyang, lalu jatuh bebas dan pecah di lantai. */
function _envIceFall(ctx,w,h,g,time){
 const N=9;
 const ceil=x=>h*(.205+.028*Math.sin(x/w*Math.PI*2*2.6+.7)+.012*Math.sin(x/w*Math.PI*2*5.3+1.9));
 const shape=(len,wd,seed)=>{ctx.beginPath();ctx.moveTo(-wd,0);ctx.lineTo(wd,0);ctx.lineTo(wd*.42,len*.52);ctx.lineTo(0,len);ctx.lineTo(-wd*.42,len*.52);ctx.closePath();
  const gr=ctx.createLinearGradient(-wd,0,wd,len);gr.addColorStop(0,'#f4fdff');gr.addColorStop(.55,'#aee3f7');gr.addColorStop(1,'#6cb8e0');
  ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle='#4f93bd';ctx.lineWidth=1.6;ctx.lineJoin='round';ctx.stroke();
  ctx.save();ctx.globalAlpha=.75;ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1.4,wd*.26);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-wd*.42,len*.08);ctx.lineTo(-wd*.16,len*.58);ctx.stroke();ctx.restore()};
 ctx.save();
 for(let i=0;i<N;i++){
  const x=w*(.06+.104*i+((i*37)%11)/240),cy=ceil(x),len=h*(.15+((i*53)%7)/72),wd=Math.max(4,len*.125);
  const P=5.2+((i*29)%5)*.85,ph=((i*71)%100)/100*P,t=(time+ph)%P,tg=P*.24,th=P*.46;
  if(t<tg){const k=t/tg,e=1-Math.pow(1-k,3);ctx.save();ctx.translate(x,cy);shape(len*e,wd,i);ctx.restore()}
  else if(t<th){const q=(t-tg)/(th-tg),sway=Math.sin(time*1.5+i*1.7)*.022+q*q*.12*Math.sin(time*24+i*2.1);ctx.save();ctx.translate(x,cy);ctx.rotate(sway);shape(len,wd,i);ctx.restore()}
  else{const tf=t-th,v0=h*.22,grav=h*2.7,y=cy+len*.45+v0*tf+.5*grav*tf*tf,rot=tf*(1.5+((i*13)%4)*.4)*(i%2?1:-1);
   if(y<g+6){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.translate(0,-len*.45);shape(len,wd,i);ctx.restore()}
   else{const tImp=tf-Math.sqrt(Math.max(0,2*(g-cy-len)/grav));
    if(tImp>=0&&tImp<.7){const fade=1-tImp/.7;for(let k=0;k<5;k++){const dir=k%2?1:-1,dx=dir*(6+k*5)*tImp*w*.5,dy=-Math.abs(Math.sin(tImp*9+k))*h*.035*Math.exp(-tImp*3)+tImp*tImp*h*.12;
     ctx.save();ctx.globalAlpha=fade*.9;ctx.translate(x+dx,g-4-dy);ctx.rotate(dir*tImp*4+k);ctx.beginPath();ctx.moveTo(-2-k*.4,0);ctx.lineTo(0,-4-k*.6);ctx.lineTo(3+k*.4,1);ctx.closePath();ctx.fillStyle=k%2?'#cdefff':'#fff';ctx.fill();ctx.restore()}}}
  }
 }
 ctx.restore()}
function drawEnv(ctx,W2,H2,GY,time,bgColor,opts){
  /* opts: {weather, pxOff, rainAlpha, stormAlpha, windAlpha, bgId} */
  const weather=(opts&&opts.weather)||'clear';
  const pxOff=(opts&&opts.pxOff)||0;
  const rainAlpha=(opts&&opts.rainAlpha)||0;
  const stormAlpha=(opts&&opts.stormAlpha)||0;
  const windAlpha=(opts&&opts.windAlpha)||0;
  const bgId=opts&&opts.bgId;
  const bgIm=bgId&&typeof window!=='undefined'&&window.CWBGIM?window.CWBGIM(bgId):null;
  if(bgIm&&bgIm.complete&&bgIm.naturalWidth&&typeof window.CWBGCOVER==='function'){
    /* Latar ilustrasi Set 2 menutup penuh kanvas; edge gelap + garis tanah panggung tetap menjaga objek jelas. */
    window.CWBGCOVER(ctx,bgIm,W2,H2,.5);
    if(typeof window.CWBGSTAGE==='function')window.CWBGSTAGE(ctx,W2,H2,GY);
    if(bgId==='ice_cave_crystals')_envIceFall(ctx,W2,H2,GY,time);
    return}
  ctx.fillStyle=bgColor;ctx.fillRect(0,0,W2,H2);
  _envParallax(ctx,W2,H2,GY,pxOff+Math.sin(time*.05)*30,weather,time,windAlpha);
  _envClouds(ctx,W2,H2,time,weather);
  const TREES=(typeof window!=='undefined'&&window.CWACT&&window.CWACT.TREES)||[];
  [.07,.2,.8,.93].forEach((k,i)=>{const im=TREES[i%TREES.length];if(im&&im.complete&&im.naturalWidth){const sm=window.__cwSmallIm?window.__cwSmallIm(im,0,0,im.naturalWidth,im.naturalHeight,140,140,(ctx.canvas.width||800)/800):null;ctx.drawImage(sm||im,W2*k-70,GY+8-140*.922,140,140)}});
  ctx.fillStyle='#8fce8b';ctx.fillRect(0,GY,W2,H2-GY);
  _envRain(ctx,W2,H2,GY,time,rainAlpha,stormAlpha,windAlpha);
}
function isDarkHex(c){if(!c||typeof c!=='string')return false;const m=c.match(/^#([0-9a-f]{6})$/i);if(!m)return false;
  const n=parseInt(m[1],16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;return (0.299*r+0.587*g+0.114*b)<90}
const ENMAP={"Bintang #/#": "Stars #/#", "Tangkap ikan #/#": "Fish caught #/#", "Cincin #/#": "Rings #/#", "★ PUNCAK": "★ TOP", "Anak tangga #/#": "Steps #/#", "Naik!": "Up!", "Seret peti ke zona hijau": "Drag the crate to the green zone", "Angin: #": "Wind: #", "Atur angin sampai daun mendarat di bunga": "Set the wind so the leaf lands on the flower", "Angin: # ▶": "Wind: # ▶", "◀ Bola kiri (#)": "◀ Left ball (#)", "Bola kanan (#) ▶": "Right ball (#) ▶", "Kurangi": "Less", "Tahan seimbang: #.#/# dtk": "Hold balance: #.#/# s", "Ikan aman #": "Safe fish #", "Kena ubur #": "Jellyfish hits #", "Buah terkumpul #/#": "Fruit collected #/#", "Salah #": "Wrong #", "Kumpulkan: BUAH saja!": "Collect FRUIT only!", "Terpasang #/#": "Placed #/#", "Ikan": "Fish", "Ini!": "This one!", "Cocokkan bayangannya!": "Match the shadow!", "Betul! Bayangannya sama persis.": "Correct! The shadow matches.", "kosong": "empty", "Susun wajah kucing — nomor urut #–#": "Build the cat face: put # to # in order", "Bawa kucing ke ikan": "Lead the cat to the fish", "Loncat # — lanjutkan pola:": "Jump #, continue the pattern:", "Lanjutkan polanya!": "Continue the pattern!", "Betul!": "Correct!", "▼ geser · TAP lepas": "▼ slide, TAP to drop", "Balok #/#": "Blocks #/#", "MENARA MIRING!": "TOWER LEANING!", "TAP pipa untuk memutar — sambungkan sumber ke keran": "TAP pipes to rotate and connect the source to the tap", "CERMIN": "MIRROR", "TAP kotak kanan untuk mengganti warna sampai sama dengan kiri": "TAP right squares to match the left colours", "biru": "blue", "Perbedaan ditemukan #/#": "Differences found #/#", "Ketemu perbedaan #/#!": "Found difference #/#!", "KETINGGIAN TETAP": "SAME HEIGHT", "★ ZONA EMAS": "★ GOLD ZONE", "Bulan #,# m/s²": "Moon #.# m/s²", "Bumi #,# m/s²": "Earth #.# m/s²", "JATUHKAN ▼": "DROP ▼", "Gravitasi: Bumi (g=#.# m/s²)": "Gravity: Earth (g=#.# m/s²)", "Gravitasi: Bulan #,# m/s² (g=#.# m/s²)": "Gravity: Moon (g=#.# m/s²)", "Percobaan #": "Try #", "Mendarat di zona emas!": "Landed in the gold zone!", "SAKELAR: ○": "SWITCH: ○", "SAKELAR: ●": "SWITCH: ●", "KABEL: ○": "WIRE: ○", "KABEL: ●": "WIRE: ●", "Tutup semua sakelar & sambungan kabel": "Close every switch and wire", "Hujan": "Rain", "(presipitasi)": "(precipitation)", "Penampungan": "Collection", "(laut/danau)": "(sea/lake)", "Kondensasi": "Condensation", "(awan)": "(clouds)", "Evaporasi": "Evaporation", "(penguapan)": "(water vapour)", "Tahap #/#": "Stage #/#", "Bukan tahap berikutnya.": "Not the next stage.", "Benar! Tahap #/#": "Correct! Stage #/#", "Rumput": "Grass", "Kelinci": "Rabbit", "Rubah": "Fox", "Seimbang #.#/# dtk": "Balanced #.#/# s", "Logam #/#": "Metals #/#", "Air": "Water", "Soda Kue": "Baking Soda", "Lemon": "Lemon", "Garam": "Salt", "Gula": "Sugar", "ADUK": "STIR", "TUANG": "POUR", "Resep: Air + Soda Kue + Lemon": "Recipe: Water + Baking Soda + Lemon", "Tambahkan # bahan resep!": "Add the # ingredients!", "Ditambahkan: Air": "Added: Water", "Ditambahkan: Soda Kue": "Added: Baking Soda", "Ditambahkan: Lemon": "Added: Lemon", "Buih CO₂ naik": "CO₂ bubbles rise", "reaksi asam basa!": "an acid-base reaction!", "✓ Air": "✓ Water", "✓ Soda Kue": "✓ Baking Soda", "Sesuai resep!": "Just like the recipe!", "Siram #": "Water #", "Cahaya #": "Light #", "Pupuk #": "Fertiliser #", "Pertumbuhan #%": "Growth #%", "jaga semua di atas #!": "keep everything above #!", "Merkurius": "Mercury", "Bumi": "Earth", "Tap: Merkurius": "Tap: Mercury", "Tap: Venus": "Tap: Venus", "Tap: Bumi": "Tap: Earth", "Tap: Mars": "Tap: Mars", "Mulai dari yang terdekat Matahari!": "Start with the closest to the Sun!", "Benar: Merkurius!": "Correct: Mercury!", "Benar: Venus!": "Correct: Venus!", "Benar: Bumi!": "Correct: Earth!", "Semua planet berurutan dari Matahari!": "All planets in order from the Sun!", "Benda #/#: Sendok Logam": "Item #/#: Metal Spoon", "Logam": "Metal", "Menghantar panas": "Conducts heat", "Tidak menghantar": "Does not conduct", "Benda #: tebak dulu!": "Item #: guess first!", "Tebakan benar!": "Good guess!", "Mentega MELELEH": "Butter MELTS", "menghantar panas!": "it conducts heat!", "Lanjut ▶": "Next ▶", "Benda #/#: Kayu": "Item #/#: Wood", "Mentega tetap": "Butter stays solid", "tidak menghantar.": "it does not conduct.", "Benda #/#: Sendok Plastik": "Item #/#: Plastic Spoon", "Plastik": "Plastic", "Gabus": "Cork", "Baut besi": "Iron bolt", "Program kamu:": "Your program:", "➜ Blok: Maju": "➜ Block: Forward", "⌫ Hapus": "⌫ Delete", "▶ JALANKAN": "▶ RUN", "Isi # blok Maju.": "Add # Forward blocks.", "➜ Maju": "➜ Forward", "Program robot:": "Robot program:", "Susun: ➜➜➜➜ ▲▲ (# kanan, # atas)": "Build: ➜➜➜➜ ▲▲ (# right, # up)", "Output hasil": "Output result", "Selesai": "End", "Mulai": "Start", "Input angka": "Input number", "Proses hitung": "Calculate", "Sambungkan alurnya dari kiri…": "Connect the flow from the left…", "Bukan simpul itu sekarang.": "Not that node yet.", "Lanjut! #/#": "Keep going! #/#", "Target desimal: #": "Decimal target: #", "Jumlahmu: #": "Your total: #", "PERIKSA ✓": "CHECK ✓", "Gerbang AND": "AND gate", "Gerbang OR": "OR gate", "buat OUTPUT = # (lampu menyala)": "make OUTPUT = # (lamp on)", "Buat output menyala": "Turn the output on", "Benar! Output menyala!": "Correct! Output is on!", "Output masih #. Ubah A/B!": "Output is still #. Change A/B!", "Ambil sikat & pasta": "Get brush and paste", "Sikat gigi": "Brush teeth", "Oles pasta": "Add paste", "Kumur & bilas": "Rinse", "Basahi sikat": "Wet the brush", "Seret tiap langkah ke nomornya": "Drag each step to its number", "Ada yang salah! Robot tidak sampai bintang.": "Something is wrong! The robot missed the star.", "Itu bloknya! Pilih pengganti benar di bawah.": "That is the block! Pick the right one below.", "Diperbaiki! Robot berjalan…": "Fixed! The robot is moving…", "Situasi: Kucing LAPAR": "Situation: the cat is HUNGRY", "Kucing lapar": "Cat is hungry", "Kucing kenyang": "Cat is full", "Siang hari": "Daytime", "Main di luar": "Play outside", "Makan es krim": "Eat ice cream", "Beri ikan": "Give fish", "Pilih IF + THEN": "Pick IF + THEN", "Benar! Kondisi lapar benar → beri makan.": "Correct! Hungry is true → feed it.", "Situasi: Hujan deras": "Situation: heavy rain", "Hujan turun": "It is raining", "Berteduh di rumah": "Take shelter at home", "Benar! Saat hujan, berteduh melindungi dari basah.": "Correct! Shelter keeps you dry.", "Situasi: Sudah malam": "Situation: it is night", "Sudah malam": "It is night", "Tidur di kasur": "Sleep in bed", "Benar! Malam hari waktunya istirahat.": "Correct! Night is for rest.", "Tukar pasangan yang terbalik! (terurut: # < # < # < # < # < #)": "Swap the wrong pairs! (order: # < # < # < # < # < #)", "GERAKKAN ▶": "MOVE ▶", "Harta di (#,#)": "Treasure at (#,#)", "Atur X=#, Y": "#=Set X=#, Y=#", "BUAH": "FRUIT", "SAYUR": "VEGETABLE", "HEWAN": "ANIMAL", "Bayam": "Spinach", "Apel": "Apple", "Kucing": "Cat", "Pisang": "Banana", "Wortel": "Carrot", "Terpilah #/#": "Sorted #/#", "Bukan kotak itu.": "Not that box.", "Pasangan #/#": "Pairs #/#", "Letakkan beban x di kanan!": "Put x weights on the right!", "Seimbang! Timbangan pas.": "Balanced!", "Reformasi": "Reformasi 1998", "Bencana Merapi": "Merapi Eruption", "Kemerdekaan RI": "Independence", "Manusia ke Bulan": "Moon Landing", "Petunjuk: # kotak ke kanan": "Clue: # squares right", "Ikuti petunjuknya": "Follow the clue", "Bagus! Petunjuk berikutnya.": "Good! Next clue.", "Petunjuk: # kotak ke bawah": "Clue: # squares down", "Sampai di harta karun!": "You found the treasure!", "Mat": "Math", "#IPA": "#Science", "Bhs": "Lang", "Sej": "Hist", "TAP PUTAR untuk mulai": "TAP SPIN to start", "PUTAR": "SPIN", "Putar rodanya!": "Spin the wheel!", "Berputar…": "Spinning…", "Sinonim “senang”?": "Synonym of “senang” (happy)?", "Kategori: Bahasa! Jawab soalnya.": "Category: Language! Answer it.", "Benar! Kategori terjawab!": "Correct! Category done!"};
function tr(t){if(window.CWLOCALE!=='en')return t;t=String(t);const n=[],k=t.replace(/\d+/g,d=>{n.push(d);return'#'});let i=0;
 if(ENMAP[k]!==undefined)return ENMAP[k].replace(/#/g,()=>n[i++]);
 for(const[re,j]of[[/\n/,'\n'],[/\s+·\s+/,' · '],[/\s+—\s+/,': ']]){if(re.test(t))return t.split(re).map(tr).join(j)}return t}
Object.assign(ENMAP,{'Atur X=#, Y=#':'Set X=#, Y=#','Belum: putar bentuknya mental, cari yang sama!':'Not yet: rotate it in your head and find the match!'});
function makeA(ctx,P,time){
  const dark=()=>isDarkHex(P._lastBg||P._bg);
  const drawTxt=(s,x,y,size,color)=>{
    s=tr(s);
    ctx.font='700 '+size+'px "Baloo 2",system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    let fill,stroke,lw;
    if(color&&/^rgb\(/.test(color)){fill=color;stroke='#fff4d6';lw=Math.max(1.5,size*.075)}
    else if(color){const dk=isDarkHex(color);fill=dk?'#ffffff':color;stroke=INK;lw=Math.max(2,size*.16)}
    else{const dk2=dark();fill=dk2?'#fff4d6':'#ffffff';stroke=INK;lw=Math.max(2,size*(dk2?.1:.16))}
    ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.strokeText(String(s),x,y);ctx.fillStyle=fill;ctx.fillText(String(s),x,y)};
  const A={ctx,P,time,
   bg(c){ // persis bg() action.js lama. Di mode CWACT (_bg ada): adapter yang menggambar env full-canvas, di sini cukup catat warna.
     P._lastBg=P._bg||c;
     if(P._bg)return;
     drawEnv(ctx,W,H,385,time,P._lastBg);},
   ground(y,c){try{if(window.CWACT&&window.CWACT.getBg&&window.CWACT.getBg())return}catch(e){}ctx.fillStyle=c||'#8fd18b';ctx.fillRect(0,y,W,H-y)},
   txt(s,x,y,size,color,align){drawTxt(s,x,y,size,color)},
   txtW(s,x,y,size,maxW,color){ // teks membungkus sederhana, gaya sama
     ctx.font='700 '+size+'px "Baloo 2",system-ui';
     const words=String(s).split(' ');let line='',yy=y;
     for(const w of words){const test=line?line+' '+w:w; if(ctx.measureText(test).width>maxW&&line){drawTxt(line,x,yy,size);yy+=size*1.25;line=w}else line=test}
     if(line)drawTxt(line,x,yy,size); return yy+size;},
   rr(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke!==false){ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke()}},
   circ(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke!==false){ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke()}},
   line(x1,y1,x2,y2,c,w){ctx.strokeStyle=c||INK;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()},
   star(x,y,r,fill){ctx.save();ctx.translate(x,y);ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;ctx[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();ctx.fillStyle=fill||'#ffd23f';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();ctx.restore()},
   fish(x,y,s,flip){ctx.save();ctx.translate(x,y);ctx.scale((flip?-1:1)*(s||1),s||1);ctx.beginPath();ctx.moveTo(-22,0);ctx.quadraticCurveTo(-6,-15,10,-9);ctx.lineTo(24,0);ctx.lineTo(10,9);ctx.quadraticCurveTo(-6,15,-22,0);ctx.closePath();ctx.fillStyle='#7bdff2';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-7,-2,3,0,7);ctx.fill();ctx.restore()},
   heart(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s||1,s||1);ctx.beginPath();ctx.moveTo(0,14);ctx.bezierCurveTo(-24,-4,-13,-20,0,-9);ctx.bezierCurveTo(13,-20,24,-4,0,14);ctx.fillStyle='#ff5d8f';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();ctx.restore()},
   cat(pose,x,y,h,opt){return drawCat(ctx,pose,x,y,h,time,opt)},
   icon(name,x,y,size){return drawIcon(ctx,name,x,y,size)},
   tapped(x,y,w,h){return P.tap&&!P.tapUsed&&Math.abs(P.tap.x-x)<=w/2&&Math.abs(P.tap.y-y)<=h/2},
   btn(x,y,w,h,label,fn,color,fs){
     // kartu kertas krem persis card()/rr() games.js — argumen color diabaikan (dilarang tombol warna-warni)
     const hot=A.tapped(x,y,w,h);
     ctx.save(); if(hot){ctx.translate(0,3)}
     A.rr(x,y,w,h,10,hot?'#f7ecd2':'#fff4d6');
     drawTxt(String(label),x,y+(hot?3:0),fs||Math.min(19,h*0.42),'rgb(58,43,54)'); ctx.restore();
     if(hot){P.tapUsed=true; if(fn)fn();}
     return hot;
   },
   chip(x,y,w,h,label,color){A.rr(x,y,w,h,10,'#fff4d6');A.txt(label,x,y,Math.min(17,h*0.4),'rgb(58,43,54)')},
   dragItems(s,items,P2,onDrop){
     if(P.downEdge){ for(const it of items){ if(Math.abs(P.x-it.x)<=it.w/2&&Math.abs(P.y-it.y)<=it.h/2){s.drag=it; s.dx=P.x-it.x; s.dy=P.y-it.y; break} } }
     if(s.drag&&P.down){s.drag.x=clamp(P.x-s.dx,itW(s.drag),W-itW(s.drag)); s.drag.y=clamp(P.y-s.dy,itH(s.drag),H-10)}
     if(s.drag&&P.upEdge){const it=s.drag; s.drag=null; if(onDrop)onDrop(it)}
   },
  };
  function itW(it){return (it.w||60)/2} function itH(it){return (it.h||44)/2}
  // dragItems versi benar (referensi item langsung):
  A.dragItems=(s,items,onDrop)=>{
    if(P.downEdge){for(const it of items){if(it.locked)continue; if(Math.abs(P.x-it.x)<=(it.w||60)/2&&Math.abs(P.y-it.y)<=(it.h||44)/2){s.drag=it;s.dox=it.x-P.x;s.doy=it.y-P.y;break}}}
    if(s.drag){if(P.down){s.drag.x=clamp(P.x+s.dox,(s.drag.w||60)/2,W-(s.drag.w||60)/2);s.drag.y=clamp(P.y+s.doy,(s.drag.h||44)/2,H-(s.drag.h||44)/2)}
      if(P.upEdge){const it=s.drag;s.drag=null;if(onDrop)onDrop(it)}}
  };
  return A;
}
function rrPath(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,r)}

/* ---------- mesin frame bersama (browser + QA node) ---------- */
function stepFrame(ctx,mech,s,P,dt,cfg,time){
  P.tapUsed=false;
  P.downEdge=P.down&&!P._pd; P.upEdge=!P.down&&P._pd; P._pd=P.down;
  if(P.tap&&P.tap.frame!==time){/* tap hidup satu frame */}
  if(!s.over&&mech.update)mech.update(s,dt,P,makeA(ctx,P,time));
  const A=makeA(ctx,P,time);
  /* gaya cermin 2,5D: kamera miring ikut jari, pegas + guncang, bayangan, tebal benda */
  const C=s.cam||(s.cam={t:0,v:0,k:0,sc:0});
  C.v+=(((P.down?(P.x-W/2)/W*.05:0)-C.t)*120-C.v*9)*dt; C.t+=C.v*dt;
  if((s.score||0)>C.sc)C.k=1; C.sc=s.score||0; C.k=Math.max(0,C.k-dt*3);
  const B=typeof BENDA!=='undefined'?BENDA:null, flat=B&&B.draw;
  if(B&&ctx.ellipse)B.draw=function(c,key,x,y,size,...r){
    const held=P.down&&Math.hypot(P.x-x,P.y-y)<size*.6, lift=held?14:0, q=held?1.1:1;
    c.save();c.shadowColor='transparent';c.fillStyle='rgba(0,0,0,'+(held?.16:.26)+')';c.beginPath();c.ellipse(x+lift*.6,y+size*.42,size*.36,size*.09,0,0,7);c.fill();
    c.translate(x,y-lift);c.scale(q,q);c.rotate(held?C.v*.25:0);
    for(let i=3;i>0;i--){c.save();c.filter='brightness(.5)';flat.call(B,c,key,i*1.6,i*1.3,size,...r);c.restore()}
    flat.call(B,c,key,0,0,size,...r);c.restore()};
  if(ctx.transform){ctx.save();ctx.translate(W/2,H*.8);ctx.transform(1,0,C.t,1,0,0);ctx.scale(1+C.k*.025,1+C.k*.025);ctx.translate(-W/2+Math.sin(time*70)*C.k*7,-H*.8);
    ctx.shadowColor='rgba(20,10,5,.32)';ctx.shadowOffsetX=5;ctx.shadowOffsetY=8;ctx.shadowBlur=4}
  try{if(mech.draw)mech.draw(ctx,s,cfg,A)}finally{if(ctx.transform)ctx.restore();if(flat)B.draw=flat}
  if(typeof performance!=='undefined'&&ctx.arc){const F=s.fx||(s.fx=[]),add=(x,y,n,v)=>{for(let i=0;i<n;i++){const a=Math.random()*7,q=v*(.4+Math.random());F.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-v*.5,t:1,c:['#ffd23f','#ff7aa2','#4dd0e1','#7fd6a5','#fff'][i%5]})}};
   const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
   if(P.downEdge){add(P.x,P.y,10,170);buzz(10);window.RASA&&RASA.tone(520,.06,.05)}
   else if(P.down&&Math.random()<.35)add(P.x,P.y,1,60);
   if((s.score||0)>(s.fxS||0)){add(P.x,P.y,40,330);buzz(40);window.RASA&&RASA.tone(880,.18,.09);s.pop=1}s.fxS=s.score||0;
   for(const f of F){f.t-=dt*1.8;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=420*dt;if(f.t>0){ctx.globalAlpha=f.t;ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x,f.y,3+f.t*4,0,7);ctx.fill()}}
   s.fx=F.filter(f=>f.t>0).slice(-120);ctx.globalAlpha=1;
   if(s.pop>0){s.pop-=dt*1.2;A.txt(L('Mantap!','Nice!'),400,215,34+s.pop*18,'#ffd23f')}}
  P.tap=null; // tap hanya berlaku satu frame
  if(!s.over&&mech.win&&mech.win(s))s.over='win';
  return s.over;
}
const MECHS=[];
function def(d){MECHS.push(d);return d}
const CATDEF={A:'Aksi & Gerak',B:'Puzzle & Spasial',C:'Sains & Simulasi',D:'Logika & Coding',E:'Pengetahuan & Strategi'};

/* ============================================================
   KATEGORI A — AKSI & GERAK (01–10)
   ============================================================ */

/* 01 Platform Jumping — gravitasi, platform, lompat tepat waktu */
def({id:'m01',no:1,cat:'A',name:'Platform Jumping',idName:'Lompatan Platform',subject:'Fisika',grade:'SD–SMP',
 desc:'Kucing berlari, tap untuk melompat antarplatform dan ambil bintang.',
 how:'Ketuk kapan saja untuk melompat pelan. Kumpulkan bintang — jatuh tidak apa-apa, naik lagi.',
 q:'Kapan kucing harus melompat?',explain:'Melompat tepat sebelum tepi platform memanfaatkan kecepatan mendatar + gaya ke atas sesaat.',
 init(s,cfg){const r=RNG(cfg.seed||7);s.r=r;s.x=60;s.y=430;s.vy=0;s.grounded=true;s.lives=3;s.stars=0;s.cam=0;
  s.plats=[{x:-120,w:420,y:430},{x:300,w:220,y:378},{x:520,w:240,y:412},{x:760,w:220,y:352},{x:980,w:240,y:402},{x:1220,w:280,y:430}];
  s.starList=s.plats.slice(1,6).map(p=>({x:p.x+p.w/2,y:p.y-46,got:false}));s.goalX=1400;},
 update(s,dt,P){ if(P.tap&&s.grounded){s.vy=-640;s.grounded=false;try{window.CWACT&&window.CWACT.play('jump')}catch(e){}} if(P.keys&&P.keys.up&&s.grounded){s.vy=-640;s.grounded=false;try{window.CWACT&&window.CWACT.play('jump')}catch(e){}}
  s.vy+=1400*dt; s.y+=s.vy*dt; s.x+=112*dt; const prevY=s.y-s.vy*dt;
  s.grounded=false;
  for(const p of s.plats){ if(s.x>p.x&&s.x<p.x+p.w&&s.vy>=0&&prevY<=p.y+2&&s.y>=p.y){s.y=p.y;s.vy=0;s.grounded=true;s.ckpt={x:p.x+50,y:p.y}} }
  if(s.y>470){s.msg='Pelan-pelan… naik lagi dari pijakan terakhir'; const c=s.ckpt||{x:60,y:430}; s.x=c.x; s.y=c.y; s.vy=0}
  s.cam=Math.max(0,s.x-220);
  for(const st of s.starList)if(!st.got&&Math.abs(st.x-s.x)<34&&Math.abs(st.y-s.y)<46){st.got=true;s.stars++;s.score=(s.score||0)+10} },
 draw(ctx,s,cfg,A){A.bg('#bfe8ff');const cam=s.cam;
  ctx.fillStyle='#8fd18b';ctx.fillRect(0,452,W,48);
  for(const p of s.plats){const x=p.x-cam;if(x+p.w<0||x>W)continue;A.rr(x+p.w/2,p.y+14,p.w,28,8,'#c98a4b');A.rr(x+p.w/2,p.y+2,p.w,10,5,'#57b47e')}
  if(s.goalX-cam<W){A.line(s.goalX-cam,430,s.goalX-cam,350,'#8a5a2b',6);ctx.fillStyle='#ef476f';ctx.beginPath();ctx.moveTo(s.goalX-cam,350);ctx.lineTo(s.goalX-cam+34,360);ctx.lineTo(s.goalX-cam,372);ctx.fill()}
  for(const st of s.starList)if(!st.got)A.star(st.x-cam,st.y+Math.sin(A.time*3+st.x)*4,15);
  A.cat(s.vy<0?'lompat':(s.grounded?'lari_kanan':'lompat'),s.x-cam,s.y,118,{coat:s.coat,acc:s.acc});
  A.txt('Bintang '+s.stars+'/5',400,30,20); if(s.msg)A.txt(s.msg,400,58,17,'#c0392b');},
 hint(s){ // lompat bila ada tanjakan di depan (platform berikutnya lebih tinggi)
   const cur=s.plats.find(p=>s.x>p.x&&s.x<p.x+p.w); const nxt=cur?s.plats[s.plats.indexOf(cur)+1]:null;
   if(cur&&nxt&&nxt.y<cur.y-10&&nxt.x-s.x<58&&s.grounded)return{x:400,y:250,tap:true}; return{x:400,y:250};},
 win(s){return s.x>=s.goalX&&s.stars>=3||s.x>=s.goalX}});

/* 02 Obstacle Dodging — geser menghindari rintangan jatuh */
def({id:'m02',no:2,cat:'A',name:'Obstacle Dodging',idName:'Hindari Rintangan',subject:'Refleks',grade:'SD',
 desc:'Geser kucing kiri–kanan, hindari benda jatuh berbahaya dan tangkap yang baik selama 20 detik.',
 how:'Geser pelan-pelan untuk menangkap benda baik. Yang berbahaya cukup dilewati.',
 q:'Apa yang harus dilakukan saat batu makin dekat?',explain:'Geser ke ruang kosong paling aman — lihat bayangan jatuhnya batu sebelum bergerak.',
 init(s,cfg){s.x=400;s.items=[];s.t=0;s.need=6+(cfg.diff||1)*2;s.got=0;s.hit=0;s.spawn=0;
  s.dur=cfg.time||22;s.met=/meteor|hujan/i.test((cfg.title||'')+' '+(cfg.obj||''));},
 update(s,dt,P){s.t+=dt;const sp=340;
  if(P.down)s.x=clamp(P.x,50,W-50);
  if(P.keys){if(P.keys.left)s.x-=sp*dt;if(P.keys.right)s.x+=sp*dt}
  s.x=clamp(s.x,50,W-50); s.spawn-=dt;
  if(s.spawn<=0){s.spawn=Math.max(.7,.95-(s.t*.006));const bad=s.r()<.28;s.items.push({x:60+s.r()*680,y:-20,vy:85+s.r()*60,bad})}
  for(const it of s.items){it.y+=it.vy*dt;if(Math.abs(it.y-400)<34&&Math.abs(it.x-s.x)<48){it.dead=1;if(it.bad){s.hit++;s.msg=(s.met?'Meteor lewat':'Batu lewat')+' — pelan-pelan saja';s.flash=.15}else{s.got++;s.score=(s.score||0)+10}}}
  s.items=s.items.filter(i=>!i.dead&&i.y<500); s.flash=Math.max(0,(s.flash||0)-dt);},
 draw(ctx,s,cfg,A){const met=s.met;A.bg(met?(s.flash>0?'#3a2030':'#141b30'):(s.flash>0?'#ffd9d9':'#ffe9b8'));A.ground(452,met?'#24304a':undefined);
  if(met)for(let i=0;i<44;i++)A.circ((i*173+37)%800,14+(i*97)%390,1.5+(i%3)*.5,'#ffffffaa',false);
  A.cat('idle',s.x,452,120,{coat:s.coat,acc:s.acc});
  for(const it of s.items){if(it.bad){if(met){A.line([[it.x+6,it.y-14],[it.x+26,it.y-46]],'#ff9f68',5);A.line([[it.x,it.y-10],[it.x+14,it.y-38]],'#ffd23f',3);}
    ctx.fillStyle=met?'#c9584a':'#8d8a96';ctx.beginPath();ctx.moveTo(it.x-18,it.y+12);ctx.lineTo(it.x-6,it.y-16);ctx.lineTo(it.x+12,it.y-8);ctx.lineTo(it.x+18,it.y+12);ctx.closePath();ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();A.txt('!',it.x,it.y-26,16,'#ffd23f')}else if(met){const r=15;ctx.save();ctx.translate(it.x,it.y);ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;ctx[k?'lineTo':'moveTo'](Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fillStyle='#ffd23f';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();ctx.restore()}else A.fish(it.x,it.y,1)}
  A.txt((met?'Kumpulkan bintang ':'Tangkap ikan ')+s.got+'/'+s.need,400,32,19);
  A.btn(90,412,110,44,'◀',()=>s.x-=70,'#fff4d6'); A.btn(710,412,110,44,'▶',()=>s.x+=70,'#fff4d6');},
 hint(s){let tx=400,bd=1e9;for(const it of s.items){if(it.bad&&it.y>240){const d=Math.abs(it.x-s.x);if(d<bd){bd=d;tx=it.x>400?it.x-170:it.x+170}}}
   if(!tx||tx===400){const f=s.items.find(i=>!i.bad);if(f)tx=f.x} return{x:clamp(tx,60,W-60),y:400,move:true,down:true};},
 win(s){return s.got>=s.need||(s.t>=s.dur&&s.got>=Math.ceil(s.need/2))}});

/* 03 Flight Navigation — tahan untuk terbang melewati cincin */
def({id:'m03',no:3,cat:'A',name:'Flight Navigation',idName:'Terbang Lewati Cincin',subject:'Fisika',grade:'SD–SMP',
 desc:'Tahan layar untuk naik, lepas untuk turun. Lewati semua cincin awan.',
 how:'TAHAN untuk naik, lepas untuk turun. Lewati cincin tengahnya!',
 q:'Mengapa sayap bisa mengangkat burung?',explain:'Sayap membelokkan udara ke bawah; udara mendorong sayap ke atas (gaya angkat).',
 init(s,cfg){s.x=150;s.y=230;s.vy=0;s.cam=0;s.passed=0;s.rings=[];let x=420;const r=s.r;
  for(let i=0;i<6;i++){s.rings.push({x:x+i*230,y:150+r()*190,got:false});} s.goalX=x+5*230+160;},
 update(s,dt,P){const hold=P.down||(P.keys&&P.keys.up); s.vy+=980*dt; if(hold)s.vy-=1750*dt;
  s.vy=clamp(s.vy,-340,340); s.y=clamp(s.y+s.vy*dt,60,440); s.x+=95*dt; s.cam=Math.max(0,s.x-200);
  for(const rg of s.rings)if(!rg.got&&Math.abs(rg.x-s.x)<26&&Math.abs(rg.y-s.y)<52){rg.got=true;s.passed++;s.score=(s.score||0)+15}},
 draw(ctx,s,cfg,A){A.bg('#aee3ff');const cam=s.cam;
  for(let i=0;i<14;i++){const cx=((i*173-A.time*18)%(W+160)+W+160)%(W+160)-80;A.circ(cx,90+(i%4)*55,20,'#ffffffcc',false);A.circ(cx+24,96+(i%4)*55,15,'#ffffffcc',false)}
  for(const rg of s.rings){const x=rg.x-cam;A.circ(x,rg.y,44,null);ctx.strokeStyle=rg.got?'#57b47e':'#ef476f';ctx.lineWidth=9;ctx.beginPath();ctx.arc(x,rg.y,44,0,7);ctx.stroke();ctx.fillStyle='#ffffff33';ctx.beginPath();ctx.arc(x,rg.y,44,0,7);ctx.fill()}
  A.cat('lompat',s.x-cam,s.y+40,110,{rot:clamp(s.vy/1400,-.4,.4),coat:s.coat,acc:s.acc});
  A.txt('Cincin '+s.passed+'/6',400,32,20);},
 hint(s){const rg=s.rings.find(r=>!r.got);const ty=rg?rg.y:250;return{x:400,y:ty,hold:s.y>ty+12};},
 win(s){return s.passed>=6}});

/* 04 Vehicle Steering — setir kendaraan di jalan */
def({id:'m04',no:4,cat:'A',name:'Vehicle Steering',idName:'Setir Kendaraan',subject:'Geografi',grade:'SD',
 desc:'Kendarai mobil kucing di jalan berbelok, ambil rambu bintang, hindari cone.',
 how:'Geser untuk menyetir pelan-pelan. Ambil bintang dengan tenang.',
 q:'Mengapa setir diputar pelan-pelan di tikungan?',explain:'Putaran kecil yang halus menjaga mobil tetap di jalur dan aman untuk penumpang.',
 init(s,cfg){s.x=400;s.dist=0;s.items=[];s.spawn=0;s.stars=0;s.hit=0;s.need=5+(cfg.diff||1);},
 update(s,dt,P){if(P.down)s.x=clamp(P.x,140,W-140); if(P.keys){if(P.keys.left)s.x-=360*dt;if(P.keys.right)s.x+=360*dt}
  s.x=clamp(lerp(s.x,s.x,1),130,W-130); s.dist+=dt*14; s.spawn-=dt;
  if(s.spawn<=0){s.spawn=.85;const bad=s.r()<.35;s.items.push({x:170+s.r()*460,y:-30,bad,vy:115})}
  for(const it of s.items){it.y+=it.vy*dt;if(Math.abs(it.y-400)<40&&Math.abs(it.x-s.x)<52){it.dead=1;if(it.bad){s.hit++}else{s.stars++;s.score=(s.score||0)+10}}}
  s.items=s.items.filter(i=>!i.dead&&i.y<520);},
 draw(ctx,s,cfg,A){A.bg('#bfe8ff');A.ground(120,'#57b47e');
  const roadX=400,roadW=440;ctx.fillStyle='#6b6f7a';ctx.fillRect(roadX-roadW/2,120,roadW,380);ctx.fillStyle='#fff';
  for(let i=0;i<6;i++){const y=130+((A.time*160+i*80)%80);ctx.fillRect(roadX-4,y,8,34)}
  ctx.fillStyle='#f9d976';ctx.fillRect(roadX-roadW/2,120,8,380);ctx.fillRect(roadX+roadW/2-8,120,8,380);
  for(const it of s.items){if(it.bad){ctx.fillStyle='#ef476f';ctx.beginPath();ctx.moveTo(it.x,it.y-20);ctx.lineTo(it.x+15,it.y+16);ctx.lineTo(it.x-15,it.y+16);ctx.closePath();ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke()}else A.star(it.x,it.y,16)}
  // mobil
  ctx.save();ctx.translate(s.x,408);A.rr(0,0,110,42,14,'#ef476f');A.rr(-4,-26,62,30,10,'#7bdff2');A.circ(-34,24,15,'#333');A.circ(34,24,15,'#333');ctx.restore();
  A.cat('samping_duduk_kanan',s.x,392,64,{coat:s.coat,acc:s.acc});
  A.txt('Bintang '+s.stars+'/'+s.need,400,32,19);},
 hint(s){let tx=400;const bad=s.items.find(i=>i.bad&&i.y>300&&Math.abs(i.x-s.x)<150);if(bad)tx=bad.x<400?bad.x+180:bad.x-180;else{const st=s.items.find(i=>!i.bad&&i.y>250);if(st)tx=st.x}return{x:clamp(tx,150,W-150),y:400,move:true,down:true};},
 win(s){return s.stars>=s.need}});

/* 05 Climbing Challenge — panjat tangga dengan urutan pegangan benar */
def({id:'m05',no:5,cat:'A',name:'Climbing Challenge',idName:'Tantangan Memanjat',subject:'Olahraga & Urutan',grade:'SD',
 desc:'Tap pegangan yang menyala bergantian kiri–kanan untuk naik ke puncak.',
 how:'TAP pegangan yang BERCAHAYA. Kiri lalu kanan bergantian sampai puncak!',
 q:'Mengapa memanjat harus bergantian langkah?',explain:'Berpegangan bergantian menjaga keseimbangan dan tiga titik kontak dengan tangga.',
 init(s,cfg){s.step=0;s.h=0;s.targetH=9+(cfg.diff||1)*2;s.msg='';s.slip=0;},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#ffe9b8');const topY=90,botY=440,stH=(botY-topY)/s.targetH;
  ctx.strokeStyle='#8a5a2b';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(362,topY-16);ctx.lineTo(362,botY+20);ctx.moveTo(438,topY-16);ctx.lineTo(438,botY+20);ctx.stroke();
  for(let i=0;i<=s.targetH;i++){const y=botY-i*stH;A.line(362,y,438,y,'#b07a3f',7)}
  A.txt('★ PUNCAK',400,topY-34,20,'#c0392b');
  const nextSide=s.step%2===0?'L':'R';
  for(let i=Math.max(0,s.step-1);i<=Math.min(s.targetH,s.step+1);i++){
    const y=botY-i*stH-8, side=i%2===0?'L':'R', x=side==='L'?330:470, hot=(i===s.step);
    if(hot){A.circ(x,y,26,'#ffd23f');A.txt(side,x,y,20)}
    A.btn(x,y,64,52,side,()=>{ if(side===nextSide){s.step++;s.h++;s.score=(s.score||0)+8;s.msg='Naik!'}else{s.mistakes=(s.mistakes||0)+1;s.slip=Math.max(0,s.slip-0);s.msg='Bukan giliran itu — lihat yang menyala!'} },hot?'#ffd23f':'#fff4d6');
  }
  const cy=botY-s.h*stH;
  A.cat(s.step%2?'manjat_kanan':'manjat_kiri',400,cy+16,108,{coat:s.coat,acc:s.acc});
  A.ground(botY+30,'#8fd18b');
  A.txt('Anak tangga '+s.h+'/'+s.targetH+(s.msg?' · '+s.msg:''),400,32,19);},
 hint(s){const side=s.step%2===0?'L':'R';const topY=90,botY=440,stH=(botY-topY)/s.targetH;const y=botY-s.step*stH-8;return{x:side==='L'?330:470,y,tap:true};},
 win(s){return s.h>=s.targetH}});

/* 06 Pull & Drag Physics — tarik peti dengan pegas ke zona target */
def({id:'m06',no:6,cat:'A',name:'Pull & Drag Physics',idName:'Tarik & Seret',subject:'Fisika',grade:'SMP',
 desc:'Seret peti memakai tali pegas ke lingkaran hijau. Makin jauh ditarik, makin kuat!',
 how:'TAHAN peti lalu GESER ke zona hijau, lalu lepas.',
 q:'Apa yang terjadi bila peti ditarik terlalu jauh?',explain:'Tali pegas melar mengikuti hukum Hooke: makin jauh tarikan, makin besar gaya baliknya.',
 init(s,cfg){s.box={x:180,y:390,w:74,h:56,vx:0,vy:0};s.zone={x:620,y:390};s.grabbed=false;},
 update(s,dt,P){const b=s.box;
  if(P.downEdge&&Math.abs(P.x-b.x)<70&&Math.abs(P.y-b.y)<60){s.grabbed=true;s.ox=b.x-P.x;s.oy=b.y-P.y}
  if(s.grabbed&&P.down){const tx=P.x+s.ox,ty=P.y+s.oy;const fx=(tx-b.x)*14,fy=(ty-b.y)*14;b.vx+=fx*dt;b.vy+=fy*dt}
  else s.grabbed=false;
  b.vx*=Math.pow(.12,dt);b.vy*=Math.pow(.12,dt);b.x=clamp(b.x+b.vx*dt,60,W-60);b.y=clamp(b.y+b.vy*dt,90,430);
  b.y=Math.min(b.y,430); if(b.y>=430)b.vy=0;},
 draw(ctx,s,cfg,A){A.bg('#dff6ff');A.ground(432);
  A.circ(s.zone.x,s.zone.y,52,'#57b47e55');ctx.strokeStyle='#2fa45a';ctx.lineWidth=4;ctx.setLineDash([8,7]);ctx.beginPath();ctx.arc(s.zone.x,s.zone.y,52,0,7);ctx.stroke();ctx.setLineDash([]);
  if(s.grabbed&&A.P)A.line(A.P.x,A.P.y,s.box.x,s.box.y,'#ef476f',4);
  A.rr(s.box.x,s.box.y,s.box.w,s.box.h,8,'#c9803a');A.line(s.box.x-37,s.box.y,s.box.x+37,s.box.y,'#8a5a2b',6);A.txt('!',s.box.x,s.box.y+4,22,'#fff');
  A.cat('tarik_tali_kanan',s.box.x-110,432,105,{coat:s.coat,acc:s.acc});
  A.txt('Seret peti ke zona hijau',400,32,20);},
 hint(s){if(!s.grabbed)return{x:s.box.x,y:s.box.y,move:true,down:true};return{x:s.zone.x,y:s.zone.y,move:true,down:true};},
 win(s){return Math.hypot(s.box.x-s.zone.x,s.box.y-s.zone.y)<46}});

/* 07 Wind Control — atur angin menggerakkan daun ke bunga */
def({id:'m07',no:7,cat:'A',name:'Wind Control',idName:'Kendali Angin',subject:'Sains',grade:'SD–SMP',
 desc:'Atur kekuatan angin dengan tombol − / + agar daun terbang ke bunga.',
 how:'TAP − atau + untuk mengatur angin, daun akan melayang sendiri.',
 q:'Ke arah mana daun bergerak bila angin ke kanan?',explain:'Angin mendorong daun searah tiupnya; daun ringan mudah terbawa aliran udara.',
 init(s,cfg){s.wind=0;s.leaf={x:110,y:120,vy:14};s.flower={x:660,y:392};s.t=0;},
 update(s,dt,P){s.t+=dt;const l=s.leaf;l.vy+=(26-l.vy)*dt*.6;l.x+=s.wind*46*dt+Math.sin(A0time(s))*0;l.y+=l.vy*dt;
  l.x+=Math.sin(s.t*2.2)*14*dt;l.y=clamp(l.y,70,400);l.x=clamp(l.x,50,W-50);},
 draw(ctx,s,cfg,A){A.bg('#cdeffd');A.ground(430);
  for(let i=0;i<7;i++){const y=90+i*48,x=((A.time*(40+Math.abs(s.wind)*30)+i*130)%(W+120));const dir=s.wind<0?-1:1;ctx.strokeStyle='#ffffffaa';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(dir>0?x:x-70,y);ctx.quadraticCurveTo(dir>0?x+35:x-35,y-10,dir>0?x+70:x-70,y);ctx.stroke()}
  // bunga
  A.line(s.flower.x,430,s.flower.x,392,'#2fa45a',6);for(let i=0;i<6;i++){const a=i*Math.PI/3;A.circ(s.flower.x+Math.cos(a)*17,388+Math.sin(a)*13,10,'#ff8fa8')}A.circ(s.flower.x,388,10,'#ffd23f');
  ctx.save();ctx.translate(s.leaf.x,s.leaf.y);ctx.rotate(Math.sin(A.time*2)*.5);ctx.beginPath();ctx.ellipse(0,0,20,11,.5,0,7);ctx.fillStyle='#7fd6a5';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();ctx.restore();
  A.cat('tiup_cium',120,430,105,{coat:s.coat,acc:s.acc});
  A.btn(250,412,64,48,'−',()=>s.wind=clamp(s.wind-1,-5,5),'#fff4d6',26);
  A.btn(550,412,64,48,'+',()=>s.wind=clamp(s.wind+1,-5,5),'#fff4d6',26);
  A.txt('Angin: '+s.wind+(s.wind>0?' ▶':s.wind<0?' ◀':''),400,412,20);
  A.txt('Atur angin sampai daun mendarat di bunga',400,32,19);},
 hint(s){const dx=s.flower.x-s.leaf.x;const want=clamp(Math.round(dx/55),-5,5);
   if(s.wind<want)return{x:550,y:412,tap:true}; if(s.wind>want)return{x:250,y:412,tap:true}; return{x:400,y:250};},
 win(s){return Math.hypot(s.leaf.x-s.flower.x,s.leaf.y-(s.flower.y-10))<48}});
function A0time(s){return s.t||0}

/* 08 Balance Challenge — jaga jungkat-jungkit tetap seimbang */
def({id:'m08',no:8,cat:'A',name:'Balance Challenge',idName:'Tantangan Seimbang',subject:'Fisika',grade:'SD',
 desc:'Tap kiri/kanan untuk meletakkan bola sampai jungkat-jungkit datar 3 detik.',
 how:'TAP ◀ KIRI atau KANAN ▶ untuk menaruh bola di sisi itu. Jaga tetap datar!',
 q:'Kapan jungkat-jungkit akan seimbang?',explain:'Momen gaya kedua sisi harus sama: berat × jarak ke tumpuan harus seimbang.',
 init(s,cfg){s.left=1;s.right=1;s.stable=0;s.angle=0;},
 update(s,dt){const diff=s.right-s.left;s.angle=lerp(s.angle,clamp(diff*0.16,-.5,.5),.08);
  if(Math.abs(s.angle)<.06&&Math.abs(diff)<=1){s.stable+=dt;s.score=(s.score||0)+dt*4}else s.stable=Math.max(0,s.stable-dt*1.5);},
 draw(ctx,s,cfg,A){A.bg('#ffe9b8');A.ground(430);
  ctx.save();ctx.translate(400,378);ctx.rotate(s.angle);
  ctx.fillStyle='#c98a4b';ctx.fillRect(-260,-8,520,16);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(-260,-8,520,16);
  for(let i=0;i<s.left;i++)A.circ(-225+(i%3)*34,378+378-378-24-Math.floor(i/3)*30,15,'#ef476f');
  for(let i=0;i<s.right;i++)A.circ(225-(i%3)*34,-24-Math.floor(i/3)*30,15,'#4dd0e1');
  ctx.restore();
  ctx.fillStyle='#8a5a2b';ctx.beginPath();ctx.moveTo(372,430);ctx.lineTo(400,372);ctx.lineTo(428,430);ctx.closePath();ctx.fill();ctx.strokeStyle=INK;ctx.stroke();
  A.cat('jungkit',400,430,100,{rot:s.angle*.4,coat:s.coat,acc:s.acc});
  for(let i=0;i<s.left;i++){} // bola sudah di papan
  A.btn(180,412,220,48,'◀ Bola kiri ('+s.left+')',()=>{s.left=clamp(s.left+1,0,12)},'#fff4d6');
  A.btn(620,412,220,48,'Bola kanan ('+s.right+') ▶',()=>{s.right=clamp(s.right+1,0,12)},'#fff4d6');
  A.btn(400,412,120,40,'Kurangi',()=>{if(s.left>s.right)s.left--;else if(s.right>s.left)s.right--},'#ffd9d9',15);
  A.txt('Tahan seimbang: '+Math.min(3,s.stable).toFixed(1)+'/3 dtk',400,34,20);},
 hint(s){if(s.left>s.right+1)return{x:400,y:412,tap:true}; if(s.right>s.left+1)return{x:400,y:412,tap:true};
   if(Math.abs(s.left-s.right)<=1)return{x:400,y:250}; return{x:s.left<s.right?180:620,y:412,tap:true};},
 win(s){return s.stable>=3}});

/* 09 Swimming Navigation — berenang melawan arus mengambil ikan */
def({id:'m09',no:9,cat:'A',name:'Swimming Navigation',idName:'Renang & Arus',subject:'Fisika',grade:'SD–SMP',
 desc:'Tahan untuk berenang naik, lepas untuk tenggelam. Ambil ikan, hindari ubur-ubur.',
 how:'TAHAN untuk naik, lepas untuk turun. Ikuti arus biru!',
 q:'Mengapa ikan bisa naik-turun di air?',explain:'Ikan mengatur gelembung renangnya (udara di tubuhnya) sehingga daya apungnya berubah.',
 init(s,cfg){s.x=120;s.y=250;s.vy=0;s.cam=0;s.fish=[];const r=s.r;
  for(let i=0;i<7;i++)s.fish.push({x:380+i*200,y:140+r()*240,got:false,bad:i%3===1});s.goalX=1900;},
 update(s,dt,P){const hold=P.down||(P.keys&&P.keys.up);s.vy+=620*dt;if(hold)s.vy-=1150*dt;s.vy=clamp(s.vy,-260,260);
  s.y=clamp(s.y+s.vy*dt,80,420);s.x+=92*dt;s.cam=Math.max(0,s.x-190);
  for(const f of s.fish)if(!f.got&&Math.abs(f.x-s.x)<36&&Math.abs(f.y-s.y)<40){f.got=true;if(f.bad){s.hit=(s.hit||0)+1;s.mistakes=(s.mistakes||0)+1}else{s.score=(s.score||0)+12;s.got=(s.got||0)+1}}},
 draw(ctx,s,cfg,A){A.bg('#3d8bc2');const cam=s.cam;
  ctx.fillStyle='#ffffff22';for(let i=0;i<20;i++){const x=((i*97-A.time*14)%(W+40)+W+40)%(W+40)-20;A.circ(x,60+((i*53)%360),4,'#ffffff55',false)}
  ctx.strokeStyle='#7bdff2';ctx.lineWidth=5;for(let i=0;i<5;i++){const y=110+i*80;ctx.beginPath();for(let x=0;x<=W;x+=40)ctx.lineTo(x,y+Math.sin(x*.03+A.time*2+i)*8);ctx.stroke()}
  for(const f of s.fish){const x=f.x-cam;if(x<-60||x>W+60)continue;
   if(f.bad&&!f.got){A.circ(x,f.y,18,'#d9a7ff');for(let i=-1;i<=1;i++)A.line(x+i*9,f.y+14,x+i*13,f.y+34,'#b39ddb',3)}
   else if(!f.got)A.fish(x,f.y,1.15)}
  const gx=s.goalX-cam;if(gx<W+60){ctx.fillStyle='#6b4a2b';ctx.fillRect(gx,330,26,100);ctx.beginPath();ctx.arc(gx+13,330,26,Math.PI,0);ctx.fillStyle='#8a5a2b';ctx.fill();A.txt('GOA',gx+13,382,13,'#fff')}
  A.cat('lari_kanan',s.x-cam,s.y+44,104,{rot:clamp(s.vy/900,-.35,.35),coat:s.coat,acc:s.acc});
  A.txt('Ikan aman '+(s.got||0)+' · Kena ubur '+(s.hit||0),400,32,19,'#fff');},
 hint(s){const f=s.fish.find(f=>!f.got&&!f.bad);const ty=f?f.y:250;return{x:400,y:ty,hold:s.y>ty+10};},
 win(s){return s.x>=s.goalX}});

/* 10 Racing Collection — lari di 3 jalur, kumpulkan kategori yang benar */
def({id:'m10',no:10,cat:'A',name:'Racing Collection',idName:'Balap Kumpul Kategori',subject:'Matematika',grade:'SD',
 desc:'Geser kucing antar 3 jalur. Kumpulkan hanya BUAH, hindari bukan buah.',
 how:'GESER ATAS/BAWAH untuk pindah jalur. Ambil hanya buah!',
 q:'Mana yang termasuk buah?',explain:'Buah tumbuh dari bunga tanaman dan biasanya berisi biji, contohnya apel dan pisang.',
 init(s,cfg){s.lane=1;s.items=[];s.spawn=0;s.got=0;s.bad=0;s.need=6+(cfg.diff||1)*2;s.t=0;
  s.fruit=['Apel','Pisang','Jeruk','Mangga','Anggur'];s.other=['Wortel','Ikan','Bola','Buku','Topi'];},
 update(s,dt,P){s.t+=dt;
  if(P.tap){if(P.tap.y<215)s.lane=0;else if(P.tap.y>285)s.lane=2;else s.lane=1}
  if(P.down)s.lane=P.y<215?0:P.y>285?2:1;
  if(P.keys){if(P.keys.up){s.lane=Math.max(0,s.lane-1)} if(P.keys.down){s.lane=Math.min(2,s.lane+1)}}
  s.spawn-=dt;const lanesY=[150,250,350];
  if(s.spawn<=0){s.spawn=.7;const isF=s.r()<.55;const name=isF?s.fruit[(s.r()*5)|0]:s.other[(s.r()*5)|0];
   s.items.push({x:W+40,lane:(s.r()*3)|0,name,isF,vy:200})}
  for(const it of s.items){it.x-=it.vy*dt;if(Math.abs(it.x-150)<44&&it.lane===s.lane){it.dead=1;
   if(it.isF){s.got++;s.score=(s.score||0)+12}else{s.bad++;s.mistakes=(s.mistakes||0)+1;s.msg='Itu '+it.name+', bukan buah!'}}}
  s.items=s.items.filter(i=>!i.dead&&i.x>-50);},
 draw(ctx,s,cfg,A){A.bg('#ffe9b8');const lanesY=[150,250,350];
  lanesY.forEach((y,i)=>{ctx.fillStyle=i%2?'#f7d9a8':'#f3c98b';ctx.fillRect(0,y-36,W,72);ctx.fillStyle='#fff6';ctx.fillRect(0,y-2,W,4)});
  for(const it of s.items)BENDA.draw(ctx,it.name,it.x,lanesY[it.lane],62);
  A.cat('lari_kanan',150,lanesY[s.lane]+38,104,{coat:s.coat,acc:s.acc});
  A.txt('Buah terkumpul '+s.got+'/'+s.need+' · Salah '+s.bad,400,34,20);
  A.txt('Kumpulkan: BUAH saja!',400,62,18);},
 hint(s){const it=s.items.filter(i=>i.isF).sort((a,b)=>a.x-b.x)[0];if(it)return{x:300,y:[150,250,350][it.lane],move:true,down:true};return{x:400,y:250};},
 win(s){return s.got>=s.need}});

/* ============================================================
   KATEGORI B — PUZZLE & SPASIAL (11–20)
   ============================================================ */
/* helper dragSort bersama B11/B17/B41/B43/B48 */
function dragToSlots(s,P,items,slots,onDone){
  if(P.downEdge){for(const it of items){if(it.done)continue;if(Math.abs(P.x-it.x)<=(it.w||76)/2&&Math.abs(P.y-it.y)<=(it.h||48)/2){s.drag=it;s.dox=it.x-P.x;s.doy=it.y-P.y;break}}}
  if(s.drag&&P.down){s.drag.x=clamp(P.x+s.dox,40,W-40);s.drag.y=clamp(P.y+s.doy,30,H-24)}
  if(s.drag&&P.upEdge){const it=s.drag;s.drag=null;
    let best=null,bd=1e9;slots.forEach((sl,i)=>{const d=Math.hypot(it.x-sl.x,it.y-sl.y);if(d<bd){bd=d;best=i}});
    if(best!=null&&bd<95&&slots[best].id===it.id&&!slots[best].filled){it.x=slots[best].x;it.y=slots[best].y;it.done=true;slots[best].filled=true;s.placed=(s.placed||0)+1;s.score=(s.score||0)+12;if(onDone)onDone(it,best)}
    else{s.mistakes=(s.mistakes||0)+1;it.x=it.hx;it.y=it.hy;if(onDone)onDone(it,-1)}}
}

/* 11 Tangram — seret kepingan ke siluet bentuk */
def({id:'m11',no:11,cat:'B',name:'Tangram Assembly',idName:'Tangram',subject:'Geometri',grade:'SD–SMP',
 desc:'Seret 5 kepingan tangram ke tempatnya pada siluet rumah.',
 how:'GESER kepingan ke kotak bayangan yang bentuknya sama.',
 q:'Kepingan tangram yang sama bentuknya diletakkan di mana?',explain:'Setiap kepingan punya siluet pasangannya; segitiga kecil pas di sudut segitiga.',
 init(s,cfg){const slots=[{x:300,y:200,id:'sq'},{x:420,y:200,id:'tr'},{x:540,y:200,id:'tr2'},{x:360,y:320,id:'pr'},{x:500,y:320,id:'pr2'}];
  s.slots=slots;s.placed=0;
  const defs=[{id:'sq',label:'■ Persegi',x:140,y:150},{id:'tr',label:'▲ Segitiga',x:140,y:300},{id:'pr',label:'◆ Belah',x:660,y:150},{id:'tr',label:'▲ Segitiga',x:660,y:300},{id:'pr',label:'◆ Belah',x:255,y:425}];
  s.items=defs.map(d=>({...d,w:104,h:52,hx:d.x,hy:d.y}));},
 update(s,dt,P){dragToSlots(s,P,s.items,s.slots.map(sl=>({...sl,id:sl.id==='tr2'?'tr':sl.id==='pr2'?'pr':sl.id})),null);
  // samakan id slot ganda ke item: done dicek ulang di draw/win via placed
  s.slots.forEach((sl,i)=>{const it=s.items.find(x=>x.done&&Math.hypot(x.x-sl.x,x.y-sl.y)<20);sl.filled=!!it});},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  // siluet rumah bayangan
  s.slots.forEach(sl=>{ctx.save();ctx.globalAlpha=.28;ctx.fillStyle='#4a3b36';ctx.beginPath();
   if(sl.id.startsWith('tr')){ctx.moveTo(sl.x,sl.y-34);ctx.lineTo(sl.x+38,sl.y+26);ctx.lineTo(sl.x-38,sl.y+26)}
   else if(sl.id.startsWith('pr')){ctx.moveTo(sl.x,sl.y-26);ctx.lineTo(sl.x+40,sl.y);ctx.lineTo(sl.x,sl.y+26);ctx.lineTo(sl.x-40,sl.y)}
   else ctx.rect(sl.x-32,sl.y-32,64,64);ctx.closePath();ctx.fill();ctx.restore()});
  // kepingan digambar BENTUK ASLINYA (persegi/segitiga/belah) gaya sprites.js lama, bukan chip teks
  const PCOL={sq:'#ef476f',tr:'#ffd23f',pr:'#4dd0e1'};
  for(const it of s.items){
   const path=(dx,dy)=>{ctx.beginPath();
    if(it.id==='sq')ctx.rect(it.x-27+dx,it.y-27+dy,54,54);
    else if(it.id==='tr'){ctx.moveTo(it.x+dx,it.y-31+dy);ctx.lineTo(it.x+35+dx,it.y+25+dy);ctx.lineTo(it.x-35+dx,it.y+25+dy);ctx.closePath()}
    else{ctx.moveTo(it.x+dx,it.y-27+dy);ctx.lineTo(it.x+38+dx,it.y+dy);ctx.lineTo(it.x+dx,it.y+27+dy);ctx.lineTo(it.x-38+dx,it.y+dy);ctx.closePath()}};
   path(3,4);ctx.fillStyle='rgba(58,43,69,.28)';ctx.fill();
   path(0,0);ctx.fillStyle=PCOL[it.id]||'#fff4d6';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=s.drag===it?5:3.5;ctx.stroke();
   if(it.done)A.txt('✓',it.x+30,it.y-24,18);}
  A.cat('mikir',400,462,92,{coat:s.coat,acc:s.acc});
  A.txt('Terpasang '+s.placed+'/5',400,34,20);},
 hint(s){const it=s.items.find(i=>!i.done);if(!it)return{x:400,y:250};
   const sl=s.slots.find(x=>!x.filled&&(x.id===it.id||(it.id==='tr'&&x.id==='tr2')||(it.id==='pr'&&x.id==='pr2')));
   if(!s.drag||s.drag!==it)return{x:it.x,y:it.y,move:true,down:true};
   if(sl&&s.drag===it&&Math.hypot(it.x-sl.x,it.y-sl.y)<22)return{x:it.x,y:it.y,move:true,down:false};
  return{x:sl?sl.x:400,y:sl?sl.y:250,move:true,down:true};},
 win(s){return s.placed>=5}});

/* 12 Shadow Matching — cocokkan benda dengan bayangannya */
def({id:'m12',no:12,cat:'B',name:'Shadow Matching',idName:'Cocokkan Bayangan',subject:'Pengamatan',grade:'SD',
 desc:'Amati benda, tap bayangan yang bentuknya sama.',
 how:'TAP bayangan yang sama bentuknya dengan benda di kiri.',
 q:'Bagaimana cara mencocokkan bayangan dengan bendanya?',explain:'Bayangan mempertahankan bentuk benda aslinya, hanya warnanya yang gelap.',
 init(s,cfg){s.round=0;s.sets=[{obj:'Ikan',kind:'fish'},{obj:'Hati',kind:'heart'},{obj:'Bintang',kind:'star'},{obj:'Lingkaran',kind:'circ'}];
  this.pickRound(s);},
 pickRound(s){const set=s.sets[s.round%s.sets.length];s.cur=set;
  const all=['fish','heart','star','circ'].filter(k=>k!==set.kind);
  s.opts=shuffled([set.kind,all[0],all[1]],s.r);},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');
  const drawKind=(k,x,y,sc,sil)=>{ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
   if(sil){ctx.fillStyle='#4a3b36';ctx.strokeStyle='#4a3b36'}
   if(k==='fish'){ctx.beginPath();ctx.moveTo(-30,0);ctx.quadraticCurveTo(-8,-20,14,-12);ctx.lineTo(32,0);ctx.lineTo(14,12);ctx.quadraticCurveTo(-8,20,-30,0);ctx.closePath();if(!sil){ctx.fillStyle='#7bdff2';ctx.fill()}else ctx.fill();ctx.strokeStyle=sil?'#4a3b36':INK;ctx.lineWidth=3;ctx.stroke();if(!sil){ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-10,-3,4,0,7);ctx.fill()}}
   else if(k==='heart'){ctx.beginPath();ctx.moveTo(0,26);ctx.bezierCurveTo(-38,-6,-18,-32,0,-14);ctx.bezierCurveTo(18,-32,38,-6,0,26);if(sil)ctx.fill();else{ctx.fillStyle='#ff5d8f';ctx.fill();ctx.stroke()}ctx.strokeStyle=sil?'#4a3b36':INK;ctx.lineWidth=3;ctx.stroke()}
   else if(k==='star'){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?15:32;ctx[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();if(sil)ctx.fill();else{ctx.fillStyle='#ffd23f';ctx.fill()}ctx.strokeStyle=sil?'#4a3b36':INK;ctx.lineWidth=3;ctx.stroke()}
   else{A.circ(0,0,28,sil?'#4a3b36':'#4dd0e1'); if(!sil){ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke()}}
   ctx.restore()};
  A.rr(170,240,210,240,18,'#ffffff');
  drawKind(s.cur.kind,170,225,1.5,false); A.txt(s.cur.obj,170,330,21);
  s.opts.forEach((k,i)=>{const x=400+i*170;const hot=A.tapped(x,240,140,170);
   A.rr(x,240,140,170,18,hot?'#ffd23f':'#fff4d6');
   drawKind(k,x,225,1.3,true);
   A.txt('Ini!',x,345,18);
  });
  s.opts.forEach((k,i)=>{const x=400+i*170;
   A.btn(x,240,140,170,'',()=>{ if(k===s.cur.kind){s.score=(s.score||0)+15;s.round=1;s.msg='Betul! Bayangannya sama persis.'}else{s.mistakes=(s.mistakes||0)+1;s.msg='Belum — putar bentuknya mental, cari yang sama!'} },'#00000000',1);
  });
  A.txt(s.msg||'Cocokkan bayangannya!',400,36,20);},
 hint(s){const i=s.opts.indexOf(s.cur.kind);return{x:400+i*170,y:240,tap:true};},
 win(s){return s.round>=1}});

/* 13 Sliding Puzzle — geser ubin 3x3 menyusun wajah kucing */
def({id:'m13',no:13,cat:'B',name:'Sliding Puzzle',idName:'Puzzle Geser',subject:'Spasial',grade:'SD–SMP',
 desc:'TAP ubin di samping kotak kosong untuk menggesernya. Susun wajah kucing!',
 how:'TAP ubin yang bersebelahan dengan kotak kosong abu-abu.',
 q:'Ubin mana yang bisa digeser?',explain:'Hanya ubin yang bersebelahan dengan ruang kosong yang bisa meluncur mengisi ruang itu.',
 init(s,cfg){s.tiles=[0,1,2,3,4,5,6,7,8]; // 8=kekosongan, sisanya urutan benar 0..7
  let cur=s.tiles.slice(),last=-1;
  for(let i=0;i<10+(cfg.diff||1)*2;i++){const emp=cur.indexOf(8);const opts=[];const ex=emp%3,ey=(emp/3)|0;
   [[ex-1,ey],[ex+1,ey],[ex,ey-1],[ex,ey+1]].forEach(([x,y])=>{if(x>=0&&x<3&&y>=0&&y<3){const idx=y*3+x;if(idx!==last)opts.push(idx)}});
   const pick=opts[(s.r()*opts.length)|0];[cur[emp],cur[pick]]=[cur[pick],cur[emp]];last=emp;}
  s.tiles=cur;},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  const ox=250,oy=92,cell=104;
  const goal=s.tiles.every((v,i)=>v===i);
  // wajah kucing digambar per ubin: potongan grid dari satu gambar utuh
  for(let i=0;i<9;i++){const gx=i%3,gy=(i/3)|0,x=ox+gx*cell,y=oy+gy*cell,v=s.tiles[i];
   if(v===8){A.rr(x+cell/2,y+cell/2,cell-6,cell-6,12,'#cbbfae');A.txt('kosong',x+cell/2,y+cell/2,15,'#8a7a63');continue}
   const hx=v%3,hy=(v/3)|0;
   A.rr(x+cell/2,y+cell/2,cell-6,cell-6,12,'#ffd9a8');
   ctx.save();ctx.beginPath();ctx.rect(x+3,y+3,cell-6,cell-6);ctx.clip();
   // gambar wajah utuh dipotong: lingkaran kepala + telinga + mata sesuai posisi ubin asal
   ctx.translate(x+cell/2 - (hx-1)*cell, y+cell/2 - (hy-1)*cell);
   A.circ(0,4,74,'#f2a541');ctx.beginPath();ctx.moveTo(-58,-38);ctx.lineTo(-72,-92);ctx.lineTo(-22,-58);ctx.closePath();ctx.fillStyle='#f2a541';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
   ctx.beginPath();ctx.moveTo(58,-38);ctx.lineTo(72,-92);ctx.lineTo(22,-58);ctx.closePath();ctx.fill();ctx.stroke();
   A.circ(-26,-6,8,INK,false);A.circ(26,-6,8,INK,false);
   ctx.fillStyle='#ff8fa8';ctx.beginPath();ctx.moveTo(-7,16);ctx.lineTo(7,16);ctx.lineTo(0,26);ctx.closePath();ctx.fill();
   ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,26,16,.2,Math.PI-.2);ctx.stroke();
   ctx.restore();
   A.txt(String(v+1),x+18,y+18,15,'#c0392b');
   A.btn(x+cell/2,y+cell/2,cell-8,cell-8,'',()=>{
     // geser bila bersebelahan ruang kosong
     const emp=s.tiles.indexOf(8);const ex=emp%3,ey=(emp/3)|0,tx=i%3,ty=(i/3)|0;
     if(Math.abs(tx-ex)+Math.abs(ty-ey)===1){s.tiles[emp]=v;s.tiles[i]=8;s.score=(s.score||0)+2}
     else{s.mistakes=(s.mistakes||0)+1;s.msg='Itu tidak bisa digeser — pilih yang di samping kotak kosong!'}
   },'#00000000',1);
  }
  if(s.msg)A.txt(s.msg,400,44,16,'#c0392b');
  A.txt(goal?'Sempurna!':'Susun wajah kucing — nomor urut 1–8',400,436,19);},
 hint(s){ // A* (heuristik Manhattan) ke tujuan
   const goal='0,1,2,3,4,5,6,7,8';
   const start=s.tiles.join(','); if(start===goal)return{x:400,y:250};
   const manh=t=>t.reduce((a,v,i)=>v===8?a:a+Math.abs((v%3)-(i%3))+Math.abs(((v/3)|0)-((i/3)|0)),0);
   const open=[{t:s.tiles.slice(),g:0,f:manh(s.tiles),path:[]}];const best=new Map([[start,0]]);
   let guard=0;
   while(open.length&&guard++<20000){
     let bi=0;for(let i=1;i<open.length;i++)if(open[i].f<open[bi].f)bi=i;
     const cur=open.splice(bi,1)[0];const emp=cur.t.indexOf(8),ex=emp%3,ey=(emp/3)|0;
     if(cur.t.join(',')===goal){const cell=cur.path[0];const ox=250,oy=92,c2=104;return{x:ox+(cell%3)*c2+52,y:oy+((cell/3)|0)*c2+52,tap:true}}
     for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=ex+dx,ny=ey+dy;if(nx<0||nx>2||ny<0||ny>2)continue;
       const ni=ny*3+nx;const nt=cur.t.slice();[nt[emp],nt[ni]]=[nt[ni],nt[emp]];
       const k=nt.join(','),g=cur.g+1;
       if(best.has(k)&&best.get(k)<=g)continue; best.set(k,g);
       open.push({t:nt,g,f:g+manh(nt),path:[...cur.path,ni]})}
   }
   return{x:400,y:250};},
 win(s){return s.tiles.every((v,i)=>v===i)}});

/* 14 Maze Solving — labirin grid, tombol panah / geser */
function genMaze(cols,rows,r){
  const cells=Array.from({length:rows},()=>Array(cols).fill(0)); // 0 dinding,1 jalan
  const stack=[[0,0]];cells[0][0]=1;
  while(stack.length){const[x,y]=stack[stack.length-1];const opts=[];
   for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]]){const nx=x+dx,ny=y+dy;if(nx>=0&&nx<cols&&ny>=0&&ny<rows&&!cells[ny][nx])opts.push([nx,ny,dx,dy])}
   if(!opts.length){stack.pop();continue}
   const[nx,ny,dx,dy]=opts[(r()*opts.length)|0];cells[y+dy/2][x+dx/2]=1;cells[ny][nx]=1;stack.push([nx,ny])}
  return cells;
}
def({id:'m14',no:14,cat:'B',name:'Maze Solving',idName:'Selesaikan Labirin',subject:'Spasial',grade:'SD',
 desc:'Gerakkan kucing dengan panah ke ikan. Temukan jalannya!',
 how:'TAP tombol panah (atau tombol keyboard) untuk bergerak sel-sel.',
 q:'Strategi apa yang membantu keluar dari labirin?',explain:'Ikuti dinding dengan satu tangan terus-menerus, atau ingat belokan penting di persimpangan.',
 init(s,cfg){s.cols=9+(cfg.diff||1)*2;s.rows=7+(cfg.diff||1);s.maze=genMaze(s.cols*2-1,s.rows*2-1,s.r);
  s.x=0;s.y=0;s.gx=s.maze[0].length-1;s.gy=s.maze.length-1;
  s.msg='';},
 update(s,dt,P){ if(P.keys){ if(P.keys.left)this.move(s,-2,0); if(P.keys.right)this.move(s,2,0); if(P.keys.up)this.move(s,0,-2); if(P.keys.down)this.move(s,0,2); P.keys.left=P.keys.right=P.keys.up=P.keys.down=false; } },
 move(s,dx,dy){const nx=s.x+dx,ny=s.y+dy;if(nx>=0&&ny>=0&&s.maze[ny]&&s.maze[ny][nx]){s.x=nx;s.y=ny;s.score=(s.score||0)+2}else{s.mistakes=(s.mistakes||0)+1;s.msg='Buntu! Ada dinding di situ.'}},
 draw(ctx,s,cfg,A){A.bg('#dff6ff');
  const cw=Math.min(560/s.maze[0].length,250/s.maze.length), ox=400-s.maze[0].length*cw/2, oy=64;
  s.maze.forEach((row,y)=>row.forEach((c,x)=>{ctx.fillStyle=c?'#fff4d6':'#4a3b36';ctx.fillRect(ox+x*cw+1,oy+y*cw+1,cw-2,cw-2)}));
  // ikan tujuan
  const fx=ox+s.gx*cw+cw/2,fy=oy+s.gy*cw+cw/2;A.fish(fx,fy,Math.max(.5,cw/44));
  const px=ox+s.x*cw+cw/2,py=oy+s.y*cw+cw/2+cw*.32;
  A.cat('samping_jalan_kanan',px,py,Math.max(34,cw*1.7),{coat:s.coat,acc:s.acc});
  A.btn(300,404,90,52,'◀',()=>this.move(s,-2,0),'#fff4d6',24);
  A.btn(400,352,90,52,'▲',()=>this.move(s,0,-2),'#fff4d6',24);
  A.btn(500,404,90,52,'▶',()=>this.move(s,2,0),'#fff4d6',24);
  A.btn(400,404,90,52,'▼',()=>this.move(s,0,2),'#fff4d6',24);
  A.txt('Bawa kucing ke ikan'+(s.msg?' · '+s.msg:''),400,42,19);},
 hint(s){ // BFS langkah berikutnya (sel jalan)
   const key=(x,y)=>x+','+y;const prev=new Map([[key(s.x,s.y),null]]);const q=[[s.x,s.y]];
   while(q.length){const[x,y]=q.shift();if(x===s.gx&&y===s.gy)break;
     for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]]){const nx=x+dx,ny=y+dy;if(s.maze[ny]&&s.maze[ny][nx]&&!prev.has(key(nx,ny))){prev.set(key(nx,ny),[x,y]);q.push([nx,ny])}}}
   if(!prev.has(key(s.gx,s.gy)))return{x:400,y:404};
   let cur=[s.gx,s.gy];while(prev.get(key(cur[0],cur[1]))&&!(prev.get(key(cur[0],cur[1]))[0]===s.x&&prev.get(key(cur[0],cur[1]))[1]===s.y))cur=prev.get(key(cur[0],cur[1]));
   const p=prev.get(key(cur[0],cur[1]))||cur;const dx=cur[0]-p[0],dy=cur[1]-p[1];
   const cx=dx>0?500:dx<0?300:400, cy=dy>0?404:dy<0?352:404; return{x:cx,y:cy,tap:true};},
 win(s){return s.x===s.gx&&s.y===s.gy}});
function btnAct(s,A,x,y,w,h,fn){ if(A.P.tap&&!A.P.tapUsed&&Math.abs(A.P.tap.x-x)<=w/2&&Math.abs(A.P.tap.y-y)<=h/2){A.P.tapUsed=true;fn()} }

/* 15 Pattern Completion — lanjutkan pola */
def({id:'m15',no:15,cat:'B',name:'Pattern Completion',idName:'Lengkapi Pola',subject:'Matematika',grade:'SD',
 desc:'Lihat pola warna/bentuk/angka, pilih kartu berikutnya yang benar.',
 how:'TAP kartu jawaban yang melanjutkan pola.',
 q:'Apa yang harus dicari dulu pada pola?',explain:'Kenali potongan pola yang berulang, lalu ulangi potongan yang sama untuk suku berikutnya.',
 init(s,cfg){s.round=0;this.make(s);},
 make(s){const pats=[
   {seq:['●','▲','●','▲','●'],opts:['▲','●','■'],kind:'Bentuk berselang'},
   {seq:['2','4','6','8'],opts:['10','9','12'],kind:'Loncat 2'},
   {seq:['●','▲','■','●','▲'],opts:['■','●','▲'],kind:'ABCAB'},
   {seq:['5','10','15','20'],opts:['25','22','30'],kind:'Loncat 5'},
   {seq:['■','■','▲','■','■'],opts:['▲','■','●'],kind:'AABAA'}];
  let pi=(s.r()*pats.length)|0; if(pi===s._lastIdx)pi=(pi+1)%pats.length; s._lastIdx=pi; const p=pats[pi]; s.cur=p; s.opts=shuffled(p.opts,s.r);},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');
  A.txt(s.cur.kind+' — lanjutkan pola:',400,80,20);
  const n=s.cur.seq.length;
  s.cur.seq.forEach((t,i)=>{const x=110+i*104;A.chip(x,160,84,84,t,'#ffffff');});
  A.chip(110+n*104,160,84,84,'?', '#ffd23f');
  s.opts.forEach((o,i)=>{const x=220+i*180;const corr=correctNext(s.cur)===o;
   A.btn(x,320,140,90,o,()=>{
    if(corr){s.score=(s.score||0)+15;s.round=1;s.msg='Betul!'}else{s.mistakes++;s.msg='Belum tepat, perhatikan pola awalnya.'}
   },'#fff4d6',26);});
  A.txt(s.msg||'Lanjutkan polanya!',400,42,19);},
 hint(s){const corr=correctNext(s.cur);const i=s.opts.indexOf(corr);return{x:220+i*180,y:320,tap:true};},
 win(s){return s.round>=1}});
function correctNext(p){
  const {seq}=p;
  if(seq.join('').match(/^\d+$/)||seq.every(x=>/^\d+$/.test(x))){const n=seq.map(Number);const d=n[1]-n[0];return String(n[n.length-1]+d)}
  // pola berulang: cari periode terkecil
  for(let per=1;per<=3;per++){let ok=true;for(let i=per;i<seq.length;i++)if(seq[i]!==seq[i%per])ok=false;if(ok)return seq[seq.length%per]}
  return seq[seq.length-1];
}

/* 16 Block Stacking — susun balok dengan geser posisi, jaga keseimbangan */
def({id:'m16',no:16,cat:'B',name:'Block Stacking',idName:'Susun Balok',subject:'Fisika',grade:'SD',
 desc:'Geser balok ke kiri/kanan lalu lepas. Makin miring, menara bisa roboh!',
 how:'GESER untuk menggeser balok penunjuk, lepas di waktu yang tepat.',
 q:'Mengapa menara miring bisa roboh?',explain:'Bila pusat berat tumpukan melewati tepi alasnya, tumpukan kehilangan keseimbangan.',
 init(s,cfg){s.blocks=[];s.x=400;s.dir=1;s.need=6+(cfg.diff||1)*2;s.tilt=0;s.dropped=false;},
 update(s,dt,P){if(P.down)s.x=clamp(P.x,180,W-180);else{s.x+=s.dir*170*dt;if(s.x>620||s.x<180)s.dir*=-1}
  if(P.tap&&!s.dropped){s.dropped=true;const top=s.blocks.length?s.blocks[s.blocks.length-1].x:400;const off=s.x-top;
   s.blocks.push({x:s.x,c:['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ffa94d'][s.blocks.length%6]});
   s.tilt+=off*.0016; s.score=(s.score||0)+10;
   if(Math.abs(off)>120){s.mistakes++;s.msg='Jatuh miring! Coba lebih pas di tengah.';}
   setTimeout(()=>{},0); s.dropped=false;}},
 draw(ctx,s,cfg,A){A.bg('#dff6ff');A.ground(432);
  const baseY=430;s.blocks.forEach((b,i)=>{A.rr(b.x,baseY-16-i*32,150,30,7,b.c)});
  const topY=baseY-16-s.blocks.length*32;
  A.rr(s.x,topY-16,150,30,7,'#fff4d6');A.txt('▼ geser · TAP lepas',s.x,topY-38,15);
  A.circ(400,baseY-10,5,'#c0392b',false);
  ctx.save();ctx.translate(400,baseY);ctx.rotate(s.tilt);ctx.restore();
  A.cat('samping_angkat_kanan',150,432,104,{coat:s.coat,acc:s.acc});
  A.txt('Balok '+s.blocks.length+'/'+s.need+(Math.abs(s.tilt)>.16?' · MENARA MIRING!':''),400,36,19);},
 hint(s){const top=s.blocks.length?s.blocks[s.blocks.length-1].x:400;return{x:top,y:200,move:true,down:true,tap:s.blocks.length< s.need&&Math.abs(s.x-top)<30};},
 win(s){return s.blocks.length>=s.need&&Math.abs(s.tilt)<.35}});

/* 17 Jigsaw Assembly — kepingan gambar ke papan */
def({id:'m17',no:17,cat:'B',name:'Jigsaw Assembly',idName:'Susun Puzzle Gambar',subject:'Pengamatan',grade:'SD',
 desc:'Seret 6 kepingan ke papan hingga jadi gambar pemandangan.',
 how:'GESER setiap kepingan ke kotak yang cocok di papan.',
 q:'Bagaimana mengenali tempat kepingan puzzle?',explain:'Warna dan bentuk tepi kepingan harus menyambung dengan gambar di sebelahnya.',
 init(s,cfg){const pieces=[{t:'Matahari',ic:'matahari',c:'#ffd23f'},{t:'Awan',ic:'awan',c:'#ffffff'},{t:'Pohon',ic:'pohon',c:'#7fd6a5'},{t:'Rumah',ic:'rumah',c:'#ff8fa8'},{t:'Bunga',ic:'bunga',c:'#ff9f68'},{t:'Ikan',ic:'ikan',c:'#7bdff2'}];
  s.slots=pieces.map((p,i)=>({x:230+(i%3)*135,y:150+((i/3)|0)*120,id:p.t,filled:false}));
  const shuffledPieces=shuffled(pieces,s.r);
  s.items=shuffledPieces.map((p,i)=>({id:p.t,label:p.t,ic:p.ic,x:150+((i*137)%520),y:390-((i%2)*0),w:112,h:56,hx:150+((i*137)%520),hy:390,c:p.c,done:false}));
  s.items.forEach((it,i)=>{it.x=120+i*118;it.hx=it.x;it.y=392;it.hy=392});
  s.placed=0;},
 update(s,dt,P){dragToSlots(s,P,s.items,s.slots,null); s.slots.forEach(sl=>{sl.filled=s.items.some(i=>i.done&&Math.hypot(i.x-sl.x,i.y-sl.y)<30)});},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  A.rr(400,210,430,215,16,'#ffffff');
  s.slots.forEach(sl=>{A.chip(sl.x,sl.y,118,74,sl.filled?'✓':'?',sl.filled?'#57b47e':'#e6ddcb');if(!sl.filled)A.txt('',sl.x,sl.y,10)});
  // kepingan puzzle = ubin gambar asli (PNG assets/lab50), bukan emoji/chip kata
  for(const it of s.items){A.rr(it.x,it.y,it.w,it.h,10,it.c);
   A.icon(it.ic,it.x,it.y,44);
   if(it.done)A.txt('✓',it.x+it.w/2-13,it.y-it.h/2+11,16);}
  A.cat('amati_kanan',700,462,96,{coat:s.coat,acc:s.acc});
  A.txt('Terpasang '+s.placed+'/6',400,38,20);},
 hint(s){const it=s.items.find(i=>!i.done);if(!it)return{x:400,y:200};
  const sl=s.slots.find(x=>x.id===it.id);
  if(!s.drag||s.drag!==it)return{x:it.x,y:it.y,move:true,down:true};
  if(sl&&s.drag===it&&Math.hypot(it.x-sl.x,it.y-sl.y)<22)return{x:it.x,y:it.y,move:true,down:false};
  return{x:sl.x,y:sl.y,move:true,down:true};},
 win(s){return s.placed>=6}});

/* 18 Rotation Puzzle — putar pipa menyambungkan aliran */
def({id:'m18',no:18,cat:'B',name:'Rotation Puzzle',idName:'Puzzle Putaran Pipa',subject:'Logika',grade:'SMP',
 desc:'TAP pipa untuk memutarnya. Sambungkan sumber air ke keran!',
 how:'TAP tiap pipa untuk memutar 90°. Buat jalur air tersambung.',
 q:'Pipa lurus dan pipa siku harus bertemu bagaimana?',explain:'Ujung pipa harus saling berhadapan; putar sampai saluran dari sumber sampai keran lengkap.',
 init(s,cfg){ // jalur solusi: (0,1)->(1,1)->(2,1)[naik]->(2,0)->keluar; grid 4x3
  s.cols=4;s.rows=3;
  // jenis: 'S' lurus horiz, 'V' siku (kiri-atas), 'E' ujung
  const correct=[['T','E'],['H','H'],['L','L'],['T','E']];
  // bangun peta benar per sel (baris y, kolom x)
  s.solution=[ // [typeNeeded rotation 0..3]
   [null,0,1,null],
   [0,0,3,1],
   [null,null,null,null]];
  // tipe tiap sel solusi:
  s.types=[['tap','corner'],['straight',null],['corner','tap'],[null,null,null,null]];
  // sederhanakan: sel berisi {type:'H'|'V'|'C', rot} ; solusi ditentukan manual di bawah
  s.cells=[];
  // baris0: (1,0)=C rot agar terhubung bawah+kanan ; (2,0)=C bawah+kiri? kita pakai jalur: masuk kiri (0,1) -> (1,1) -> (2,1) -> naik (2,0) -> keluar atas
  const solMap={'1,0':{t:'C',r:1},'2,0':{t:'C',r:2},'0,1':{t:'S',r:1},'1,1':{t:'S',r:1},'2,1':{t:'C',r:0},'3,1':{t:'S',r:1}};
  s.solMap=solMap;
  // decoy di sel lain
  const decoy={'3,0':{t:'S',r:0},'0,0':{t:'C',r:2},'0,2':{t:'S',r:0},'1,2':{t:'C',r:3},'2,2':{t:'H',r:1},'3,2':{t:'S',r:0}};
  s.cells=[];
  for(let y=0;y<3;y++)for(let x=0;x<4;x++){
   const key=x+','+y; const base=solMap[key]||decoy[key]||{t:'S',r:0};
   const rot=solMap[key]?(base.r+1+((s.r()*3)|0))%4:base.r; // acak putaran sel solusi (pastikan salah)
   const finalRot=solMap[key]?(rot===base.r?(base.r+2)%4:rot):base.r;
   s.cells.push({x,y,t:base.t,rot:finalRot,need:base.r,sol:!!solMap[key]});
  }
  s.ok=false;},
 ports(cell){ // arah terbuka: N=0,E=1,S=2,W=3 ; rot memutar
   const base=cell.t==='S'?[3,1]:cell.t==='H'?[0,2]:[3,0]; // S lurus W-E, H lurus N-S, C siku W-N
   return base.map(d=>(d+cell.rot)%4);},
 connected(s2){ // BFS dari sumber (kiri sel 0,1 sisi W) ke keluar atas sel (2,0 sisi N)
   const at=(x,y)=>s2.cells.find(c=>c.x===x&&c.y===y);
   const start=at(0,1); if(!start||!this.ports(start).includes(3))return false;
   const seen=new Set(['0,1']);const q=[start];
   const opp={0:2,1:3,2:0,3:1};const dv=[[0,-1],[1,0],[0,1],[-1,0]];
   while(q.length){const c=q.shift();
     if(c.x===2&&c.y===0&&this.ports(c).includes(0))return true;
     for(const d of this.ports(c)){const nx=c.x+dv[d][0],ny=c.y+dv[d][1];if(nx<0||ny<0||nx>3||ny>2)continue;
       const n=at(nx,ny);if(!n||seen.has(nx+','+ny)||!this.ports(n).includes(opp[d]))continue;seen.add(nx+','+ny);q.push(n)}}
   return false;},
 update(s){ s.ok=this.connected(s); },
 draw(ctx,s,cfg,A){A.bg('#dff6ff');
  const ox=190,oy=110,cw=110,ch=104;
  ctx.fillStyle='#2fa5d8';ctx.fillRect(ox-46,oy+ch*1+ch/2-16,40,32);ctx.beginPath();ctx.moveTo(ox-26,oy+ch*1.5-16);ctx.quadraticCurveTo(ox-13,oy+ch*1.5+2,ox-26,oy+ch*1.5+12);ctx.quadraticCurveTo(ox-39,oy+ch*1.5+2,ox-26,oy+ch*1.5-16);ctx.fillStyle='#2fa5d8';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();
  ctx.strokeStyle='#5a6a78';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ox+cw*2+cw/2,oy-54);ctx.lineTo(ox+cw*2+cw/2,oy-30);ctx.lineTo(ox+cw*2+cw/2-20,oy-30);ctx.stroke();
  for(const c of s.cells){const x=ox+c.x*cw+cw/2,y=oy+c.y*ch+ch/2;
   A.rr(x,y,cw-8,ch-8,12,'#ffffff');
   ctx.save();ctx.translate(x,y);ctx.rotate(c.rot*Math.PI/2);
   ctx.strokeStyle='#c9803a';ctx.lineWidth=17;ctx.lineCap='round';ctx.beginPath();
   if(c.t==='S'){ctx.moveTo(-cw/2+6,0);ctx.lineTo(cw/2-6,0)}
   else if(c.t==='H'){ctx.moveTo(0,-ch/2+6);ctx.lineTo(0,ch/2-6)}
   else{ctx.moveTo(-cw/2+6,0);ctx.lineTo(0,0);ctx.lineTo(0,-ch/2+6)}
   ctx.stroke();ctx.restore();
   A.btn(x,y,cw-10,ch-10,'',()=>{c.rot=(c.rot+1)%4;s.score=(s.score||0)+1},'#ffffff00',1);
  }
  if(s.ok)A.txt('Air mengalir! Jalur tersambung!',400,86,21);
  else A.txt('TAP pipa untuk memutar — sambungkan sumber ke keran',400,86,18);},
 hint(s){const bad=s.cells.find(c=>c.sol&&c.rot!==c.need);if(!bad)return{x:400,y:250};
   const ox=190,oy=110,cw=110,ch=104;return{x:ox+bad.x*cw+cw/2,y:oy+bad.y*ch+ch/2,tap:true};},
 win(s){const at=(x,y)=>s.cells.find(c=>c.x===x&&c.y===y);
   // cek langsung kesesuaian rotasi sel solusi (setara connected bila semua benar)
   return s.cells.filter(c=>c.sol).every(c=>c.rot===c.need);}});

/* 19 Symmetry Drawing — gambar sisi kanan cermin dari kiri */
def({id:'m19',no:19,cat:'B',name:'Symmetry Drawing',idName:'Gambar Simetri',subject:'Geometri',grade:'SD',
 desc:'Sisi kiri berpola. TAP sel kanan untuk meniru cerminnya.',
 how:'TAP kotak kanan yang harus jadi cermin kotak kiri di baris yang sama.',
 q:'Pada gambar simetri, kotak kanan meniru apa?',explain:'Cermin vertikal membalik kiri–kanan: pola di kanan harus sama dengan pola di kiri pada baris yang sama.',
 init(s,cfg){s.cols=2;s.rows=5;s.left=[1,0,2,0,1]; // 0 kosong,1 pink,2 biru
  s.right=[0,0,0,2,0]; // satu sudah benar parsial? jadikan semua salah kecuali tidak ada
  s.right=[0,0,0,0,0];s.msg='';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#ffe9f3');
  const cols=['#ffffff','#ff8fa8','#4dd0e1'];
  A.line(400,70,400,420,'#ef476f',5);A.txt('CERMIN',400,52,16,'#ef476f');
  for(let i=0;i<5;i++){const y=120+i*62;
   ctx.fillStyle=cols[s.left[i]];ctx.fillRect(282,y-24,104,48);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(282,y-24,104,48);
   const need=s.left[i];
   A.btn(466,y,104,48,s.right[i]===0?'':'●',()=>{ s.right[i]=(s.right[i]+1)%3; s.score=(s.score||0)+2; },cols[s.right[i]],20);
   A.txt(['kosong','pink','biru'][s.right[i]],466,y+36,13,'#8a7a63');
  }
  A.txt('TAP kotak kanan untuk mengganti warna sampai sama dengan kiri',400,420,17);},
 hint(s){for(let i=0;i<5;i++)if(s.right[i]!==s.left[i])return{x:466,y:120+i*62,tap:true};return{x:400,y:250};},
 win(s){return s.left.every((v,i)=>s.right[i]===v)}});

/* 20 Spot the Difference — temukan 3 perbedaan */
def({id:'m20',no:20,cat:'B',name:'Spot the Difference',idName:'Cari Perbedaan',subject:'Pengamatan',grade:'SD',
 desc:'Dua gambar taman. TAP 3 perbedaan di antara keduanya.',
 how:'TAP langsung pada perbedaan di gambar mana saja.',
 q:'Bagaimana cara aman menemukan perbedaan?',explain:'Bandingkan bagian yang sama satu per satu — matahari, pohon, bunga — dengan tenang.',
 init(s,cfg){s.found=[false,false,false];s.mistakes=0;
  s.diffs=[{x:110,y:140},{x:130,y:330},{x:305,y:255}]; // koordinat gambar kiri sesuai gambar asli; kanan offset +410
  s.msg='';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');
  const panel=(ox,right)=>{A.rr(ox+170,240,330,300,16,'#dff6ff');
   // matahari (bedakah: kanan tanpa matahari = diff1)
   if(!right||true){A.circ(ox+90,140,26,'#ffd23f');}
   if(right){ /* matahari hilang */ ctx.fillStyle='#dff6ff';ctx.fillRect(ox+58,108,64,64);A.circ(ox+90,140,26,'#dff6ff',false)}
   // pohon
   A.rr(ox+250,300,18,90,6,'#8a5a2b');A.circ(ox+259,255,42,'#57b47e');
   // bunga (diff2: kanan bunga pink hilang -> diganti daun)
   if(!right)A.circ(ox+110,330,15,'#ff5d8f');
   else{ctx.fillStyle='#57b47e';ctx.beginPath();ctx.ellipse(ox+110,330,16,9,.5,0,7);ctx.fill()}
   A.circ(ox+110,330,6,'#ffd23f',false);
   // kupu-kupu (diff3: kanan sayap biru)
   const kx=ox+285,ky=255;A.icon(right?'kupu_biru':'kupu_pink',kx,ky,58);
   A.ground(390,'#8fd18b');
   // bintang penanda ditemukan
   s.diffs.forEach((d,i)=>{if(s.found[i]){const fx=right?d.x+410:d.x,fy=d.y;A.star(fx,fy,15,'#ffd23f')}});
  };
  panel(20,false);panel(430,true);
  s.diffs.forEach((d,i)=>{[[d.x,d.y],[d.x+410,d.y]].forEach(([x,y])=>{
   if(A.P.tap&&!A.P.tapUsed&&Math.abs(A.P.tap.x-x)<44&&Math.abs(A.P.tap.y-y)<44&&!s.found[i]){A.P.tapUsed=true;s.found[i]=true;s.score=(s.score||0)+15;s.msg='Ketemu perbedaan '+s.found.filter(Boolean).length+'/3!'}
  })});
  // tap salah umum (di panel tapi jauh dari diff) -> tidak menghukum berat, hanya pesan
  A.txt('Perbedaan ditemukan '+s.found.filter(Boolean).length+'/3'+(s.msg?' · '+s.msg:''),400,42,19);},
 hint(s){const i=s.found.findIndex(f=>!f);if(i<0)return{x:400,y:250};return{x:s.diffs[i].x,y:s.diffs[i].y,tap:true};},
 win(s){return s.found.every(Boolean)}});

/* ============================================================
   KATEGORI C — SAINS & SIMULASI (21–30)
   ============================================================ */
/* 21 Gravity Simulator — pilih gravitasi agar bola mendarat di zona */
def({id:'m21',no:21,cat:'C',name:'Gravity Simulator',idName:'Simulator Gravitasi',subject:'Fisika',grade:'SMP',
 desc:'Pilih gravitasi Bulan/Bumi/Jupiter, lalu jatuhkan bola ke zona emas.',
 how:'TAP tombol gravitasi, lalu TAP JATUHKAN. Bola jatuh mengikuti g yang dipilih.',
 q:'Di planet mana benda jatuh paling cepat?',explain:'Makin besar gravitasi planet, benda jatuh makin cepat (percepatan sebanding g).',
 init(s,cfg){s.g=9.8;s.gname='Bumi';s.ball=null;s.tries=0;const lands=[1.6,9.8,24.8].map(g=>430+70*Math.sqrt(2*260/(g*120)));s.targetX=Math.round(lands[(s.r()*3)|0]);s.msg='';s.h=190;},
 update(s,dt){if(s.ball){s.ball.vy+=s.g*120*dt;s.ball.y+=s.ball.vy*dt;s.ball.x+=70*dt;if(s.ball.y>=420){s.ball.y=420;s.resultX=s.ball.x;s.ball=null;s.tries++;
   if(Math.abs(s.resultX-s.targetX)<55){s.hitTarget=true;s.score=(s.score||0)+20;s.msg='Mendarat di zona emas!'}else{s.mistakes++;s.msg='Mendarat di x='+Math.round(s.resultX)+' — coba gravitasi lain!'}}}},
 draw(ctx,s,cfg,A){A.bg('#1f2a44');A.ground(420,'#3a4a6b');
  // platform luncur
  A.line(140,150,430,150,'#8fd18b',10);A.txt('KETINGGIAN TETAP',285,132,14,'#bfe8ff');
  ctx.fillStyle='#ffd23f';ctx.fillRect(s.targetX-55,408,110,12);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(s.targetX-55,408,110,12);
  A.txt('★ ZONA EMAS',s.targetX,394,16,'#ffd23f');
  if(s.ball)A.circ(s.ball.x,s.ball.y,15,'#5cc8ff');
  else if(s.resultX)A.circ(s.resultX,420,15,'#5cc8ff55');
  A.cat('amati_kanan',110,420,96,{coat:s.coat,acc:s.acc});
  const gs=[['Bulan 1,6 m/s²',1.6],['Bumi 9,8 m/s²',9.8],['Jupiter 24,8 m/s²',24.8]];
  gs.forEach(([label,g],i)=>{const x=220+i*170;A.btn(x,424,150,52,label,()=>{s.g=g;s.gname=label},s.g===g?'#ffd23f':'#fff4d6',15)});
  A.btn(700,424,150,52,'JATUHKAN ▼',()=>{if(!s.ball){s.ball={x:430,y:160,vy:0};s.resultX=null}},'#7bdff2',16);
  A.txt('Gravitasi: '+s.gname+' (g='+s.g+' m/s²) · Percobaan '+s.tries+(s.msg?' · '+s.msg:''),400,44,18,'#fff');},
 hint(s){ // pilih g agar waktu jatuh membuat bola terbawa ke zona: vx konstan 60 -> tidak berpengaruh; gunakan tinggi efektif lewat g: jarak tempuh mendatar saat jatuh ~ vx*sqrt(2h/g)
   // bola mulai x=430 dengan vx=60 tetap; pendaratan x = 430+60*sqrt(2*260/(g*120)) ... hitung g terbaik:
   const cands=[1.6,9.8,24.8];let best=9.8,bd=1e9;
   for(const g of cands){const land=430+70*Math.sqrt(2*260/(g*120));const d=Math.abs(land-s.targetX);if(d<bd){bd=d;best=g}}
   if(s.g!==best){const i=cands.indexOf(best);return{x:220+i*170,y:424,tap:true}}
   if(!s.ball&&!s.hitTarget)return{x:700,y:424,tap:true};
   return{x:400,y:250};},
 win(s){return !!s.hitTarget}});

/* 22 Circuit Builder — hubungkan rangkaian sampai lampu menyala */
def({id:'m22',no:22,cat:'C',name:'Circuit Builder',idName:'Bangun Rangkaian',subject:'Fisika',grade:'SD–SMP',
 desc:'TAP sakelar & sambungan kabel yang terbuka sampai lampu menyala.',
 how:'TAP semua sakelar dan sambungan sampai rangkaiannya tertutup.',
 q:'Kapan lampu menyala pada rangkaian?',explain:'Arus mengalir hanya pada rangkaian tertutup lengkap dari baterai kembali ke baterai.',
 init(s,cfg){s.sw=[false,false,false];s.wires=[false,false];s.msg='';},
 circuitOn(s){return s.sw.every(Boolean)&&s.wires.every(Boolean)},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#2b211d');
  const on=this.circuitOn(s);
  ctx.strokeStyle=on?'#ffd23f':'#8a7a63';ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(150,180);ctx.lineTo(620,180);ctx.lineTo(620,330);ctx.lineTo(150,330);ctx.lineTo(150,180);ctx.stroke();
  // baterai
  A.rr(150,255,44,64,8,on?'#ffd23f':'#8a5a2b');
  // sakelar (3 titik atas)
  s.sw.forEach((v,i)=>{const x=260+i*130;A.btn(x,180,84,52,v?'SAKELAR: ●':'SAKELAR: ○',()=>{s.sw[i]=!s.sw[i]},v?'#57b47e':'#fff4d6',13)});
  // sambungan kabel (2 titik bawah)
  s.wires.forEach((v,i)=>{const x=320+i*170;A.btn(x,330,96,52,v?'KABEL: ●':'KABEL: ○',()=>{s.wires[i]=!s.wires[i]},v?'#57b47e':'#fff4d6',13)});
  // lampu
  A.circ(690,255,38,on?'#ffd23f':'#5a4a3c');if(on)A.txt('MENYALA!',690,200,18,'#ffd23f');
  A.cat('sorot_senter_kanan',690,430,100,{coat:s.coat,acc:s.acc});
  A.txt('Tutup semua sakelar & sambungan kabel',400,44,19,'#fff4d6');},
 hint(s){const i=s.sw.findIndex(v=>!v);if(i>=0)return{x:260+i*130,y:180,tap:true};
   const j=s.wires.findIndex(v=>!v);if(j>=0)return{x:320+j*170,y:330,tap:true};return{x:400,y:250};},
 win(s){return this.circuitOn(s)}});

/* 23 Water Cycle — urutkan tahapan siklus air */
def({id:'m23',no:23,cat:'C',name:'Water Cycle Simulation',idName:'Siklus Air',subject:'Sains',grade:'SD',
 desc:'TAP tahapan siklus air berurutan: mulai dari penguapan sampai penampungan.',
 how:'TAP kartu tahapan dengan urutan yang benar.',
 q:'Apa yang terjadi setelah air menguap dari laut?',explain:'Uap naik dan mendingin menjadi awan (kondensasi), lalu jatuh sebagai hujan (presipitasi).',
 init(s,cfg){s.order=['Evaporasi\n(penguapan)','Kondensasi\n(awan)','Hujan\n(presipitasi)','Penampungan\n(laut/danau)'];
  s.shuffled=shuffled(s.order,s.r);while(s.shuffled.every((v,i)=>v===s.order[i]))s.shuffled=shuffled(s.order,s.r);
  s.step=0;s.msg='';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#aee3ff');A.ground(430,'#57b47e');
  // ilustrasi: laut + matahari + awan hujan sesuai tahap
  ctx.fillStyle='#3d8bc2';ctx.fillRect(60,360,240,70);
  A.circ(690,80,34,'#ffd23f');for(let i=0;i<8;i++){const a=i*Math.PI/4;A.line(690+Math.cos(a)*42,80+Math.sin(a)*42,690+Math.cos(a)*56,80+Math.sin(a)*56,'#ffd23f',4)}
  A.circ(400,110,42,'#ffffff');A.circ(440,100,34,'#ffffff');
  if(s.step>=1)for(let i=0;i<3;i++)A.line(410+i*26,120-(s.step>=2?0:14),400+i*26,118,'#ffffff88',3);
  if(s.step>=2)for(let i=0;i<9;i++)A.line(390+i*15,150,382+i*15,190,'#7bdff2',3);
  A.cat('amati_kanan',140,430,92,{coat:s.coat,acc:s.acc});
  s.shuffled.forEach((label,i)=>{const x=150+i*175,y=282;const done=s.order.indexOf(label)<s.step;
   A.btn(x,y,150,84,label,()=>{ if(label===s.order[s.step]){s.step++;s.score=(s.score||0)+12;s.msg='Benar! Tahap '+s.step+'/4'}else{s.mistakes++;s.msg='Bukan tahap berikutnya.'} },done?'#57b47e':'#fff4d6',15);});
  A.txt('Tahap '+s.step+'/4'+(s.msg?' · '+s.msg:''),400,44,19);},
 hint(s){const label=s.order[s.step];const i=s.shuffled.indexOf(label);return{x:150+i*175,y:282,tap:true};},
 win(s){return s.step>=4}});

/* 24 Ecosystem Simulator — jaga populasi seimbang */
def({id:'m24',no:24,cat:'C',name:'Ecosystem Simulator',idName:'Simulator Ekosistem',subject:'Biologi',grade:'SMP',
 desc:'Atur rumput, kelinci, rubah dengan tombol −/+. Jaga semua tetap hidup 12 detik.',
 how:'Ketuk −/+ pelan-pelan. Rumput→kelinci→rubah harus seimbang.',
 q:'Apa yang terjadi bila rubah terlalu banyak?',explain:'Predator berlebih memangsa semua kelinci; kelinci habis, rubah ikut kelaparan. Keseimbangan menjaga semua.',
 init(s,cfg){s.pop={rumput:50,kelinci:40,rubah:15};s.t=0;s.msg='Jaga tetap hidup!';s.okTime=0;},
 update(s,dt){s.t+=dt;const p=s.pop;
  p.rumput=clamp(p.rumput+(8-p.kelinci*.08)*dt*2,6,100);
  p.kelinci=clamp(p.kelinci+((p.rumput-45)*.012-p.rubah*.05)*dt*6,6,100);
  p.rubah=clamp(p.rubah+((p.kelinci-35)*.008-(100-p.rumput)*.002)*dt*6,4,100);
  const ok=p.rumput>25&&p.rumput<85&&p.kelinci>20&&p.kelinci<80&&p.rubah>8&&p.rubah<55;
  if(ok)s.okTime+=dt;else s.okTime=Math.max(0,s.okTime-dt*.5);
  if(p.kelinci<=8||p.rumput<=8)s.msg='Hampir habis — seimbangkan lagi pelan-pelan';},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');A.ground(430);
  const rows=[['Rumput','rumput','#57b47e',170],['Kelinci','kelinci','#a8d8ff',280],['Rubah','rubah','#ffb38a',390]];
  rows.forEach(([label,key,color,y])=>{const v=s.pop[key];
   A.txt(label,150,y,20);ctx.fillStyle='#fff';ctx.fillRect(250,y-13,320,26);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(250,y-13,320,26);
   ctx.fillStyle=color;ctx.fillRect(253,y-10,314*v/100,20);
   A.txt(Math.round(v),610,y,18);
   A.btn(665,y,44,40,'−',()=>s.pop[key]=clamp(s.pop[key]-10,0,100),'#fff4d6',20);
   A.btn(725,y,44,40,'+',()=>s.pop[key]=clamp(s.pop[key]+10,0,100),'#fff4d6',20);});
  A.cat('amati_kanan',90,455,120,{coat:s.coat,acc:s.acc});
  A.txt('Seimbang '+Math.min(12,s.okTime).toFixed(1)+'/12 dtk',400,54,20);},
 hint(s){const p=s.pop;
  if(p.kelinci<30)return{x:725,y:280,tap:true};if(p.rumput<32)return{x:725,y:170,tap:true};if(p.rubah>45)return{x:665,y:390,tap:true};
  if(p.rubah<12)return{x:725,y:390,tap:true};if(p.kelinci>70)return{x:665,y:280,tap:true};if(p.rumput>78)return{x:665,y:170,tap:true};
  return{x:400,y:250};},
 win(s){return s.okTime>=12}});

/* 25 Magnetic Field — seret magnet menarik benda logam */
def({id:'m25',no:25,cat:'C',name:'Magnetic Field Experiment',idName:'Percobaan Magnet',subject:'Fisika',grade:'SD–SMP',
 desc:'Seret magnet U dekat benda logam; benda plastik tidak tertarik. Kumpulkan logam!',
 how:'GESER magnet ke benda logam (paku, klip, baut). Plastik biarkan.',
 q:'Benda apa saja yang ditarik magnet?',explain:'Magnet menarik benda logam ferromagnetik seperti besi dan baja, bukan plastik atau kayu.',
 init(s,cfg){s.mag={x:400,y:150};s.items=[
   {x:180,y:330,label:'Paku',metal:true},{x:320,y:360,label:'Klip',metal:true},{x:470,y:330,label:'Baut',metal:true},
   {x:600,y:360,label:'Penghapus',metal:false},{x:690,y:300,label:'Sedotan',metal:false},{x:250,y:270,label:'Peniti',metal:true}];
  s.items.forEach(it=>{it.got=false});s.out=0;},
 update(s,dt,P){if(P.down&&Math.abs(P.x-s.mag.x)<90&&Math.abs(P.y-s.mag.y)<70){s.mag.x=clamp(P.x,70,W-70);s.mag.y=clamp(P.y,90,330)}
  else if(P.down){s.mag.x=clamp(P.x,70,W-70);s.mag.y=clamp(P.y,90,330)}
  if(P.keys){if(P.keys.left)s.mag.x-=320*dt;if(P.keys.right)s.mag.x+=320*dt;if(P.keys.up)s.mag.y-=320*dt;if(P.keys.down)s.mag.y+=320*dt}
  for(const it of s.items){if(it.got)continue;const d=Math.hypot(it.x-s.mag.x,(it.y)-(s.mag.y+40));
   if(d<130&&it.metal){it.x=lerp(it.x,s.mag.x+((s.out++%3)-1)*22,.2);it.y=lerp(it.y,s.mag.y+52,.2);
     if(Math.abs(it.x-s.mag.x)<36&&Math.abs(it.y-(s.mag.y+52))<30){it.got=true;s.score=(s.score||0)+15}}}},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');A.ground(430);
  // medan magnet (garis lengkung keluar masuk)
  ctx.strokeStyle='#ef476f88';ctx.lineWidth=2.5;
  for(let i=1;i<=3;i++){ctx.beginPath();ctx.arc(s.mag.x,s.mag.y,52*i,Math.PI*1.05,Math.PI*1.95);ctx.stroke();ctx.beginPath();ctx.arc(s.mag.x,s.mag.y,52*i,Math.PI*.05,Math.PI*.95);ctx.stroke()}
  BENDA.draw(ctx,'magnet',s.mag.x,s.mag.y+6,104);
  for(const it of s.items){BENDA.draw(ctx,it.label,it.x,it.y,58);if(it.got)A.txt('✓',it.x+28,it.y-18,18,'#2fa45a')}
  A.cat('amati_kanan',110,430,100,{coat:s.coat,acc:s.acc});
  const got=s.items.filter(i=>i.got).length;
  A.txt('Logam '+got+'/4',400,40,19);},
 hint(s){const it=s.items.find(i=>i.metal&&!i.got);if(!it)return{x:400,y:180,move:true,down:true};
  if(Math.hypot(s.mag.x-it.x,s.mag.y+40-it.y)<60)return{x:s.mag.x,y:s.mag.y,move:true,down:true};
  return{x:it.x,y:it.y-40,move:true,down:true};},
 win(s){return s.items.filter(i=>i.metal&&i.got).length>=4}});

/* 26 Chemical Reaction Lab — campur bahan aman sesuai resep */
def({id:'m26',no:26,cat:'C',name:'Chemical Reaction Lab',idName:'Lab Reaksi Kimia',subject:'Kimia',grade:'SMP',
 desc:'TAP bahan yang tepat ke gelas sampai campuran sesuai target resep.',
 how:'TAP bahan di rak. Resep: Air + Soda Kue + Lemon. Lalu TAP ADUK.',
 q:'Apa yang terjadi bila soda kue dicampur lemon?',explain:'Asam lemon bereaksi dengan soda kue (basa lemah) menghasilkan gelembung CO₂ — reaksi asam-basa yang aman sebagai contoh.',
 init(s,cfg){s.added=[];s.reagents=[{n:'Air',id:'air'},{n:'Soda Kue',id:'soda'},{n:'Lemon',id:'lemon'},{n:'Garam',id:'garam'},{n:'Gula',id:'gula'}];
  s.recipe=['air','soda','lemon'];s.state='mix';s.msg='Tambahkan 3 bahan resep!';},
 update(s,dt){ if(s.state==='fizz'){s.fizzT=(s.fizzT||0)+dt; if(s.fizzT>1.4)s.state='done'} },
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  // gelas
  const gx=400,gy=300;ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(gx-58,gy-90);ctx.lineTo(gx-46,gy+110);ctx.lineTo(gx+46,gy+110);ctx.lineTo(gx+58,gy-90);ctx.stroke();
  const colors={air:'#7bdff2',soda:'#ffffff',lemon:'#ffd23f',garam:'#e8ecf3',gula:'#ffd9e8'};
  s.added.forEach((id,i)=>{ctx.fillStyle=colors[id]+'cc';ctx.fillRect(gx-44,gy+110-(i+1)*34,88,30)});
  if(s.state==='fizz')for(let i=0;i<14;i++){const x=gx-30+i*5,y=gy+80-((A.time*60+i*27)%80);A.circ(x,y,4,'#ffffffcc',false)}
  if(s.state==='done')A.txt('Sesuai resep!',gx,gy-118,20);
  s.reagents.forEach((rg,i)=>{const x=120+i*145,y=118;const used=s.added.includes(rg.id);
   A.btn(x,y,128,58,used?'✓ '+rg.n:rg.n,()=>{if(!used&&s.state==='mix'){s.added.push(rg.id);s.msg='Ditambahkan: '+rg.n}},used?'#57b47e':'#fff4d6',15);});
  A.btn(300,408,170,54,'ADUK',()=>{ if(s.state!=='mix')return;
    const ok=s.recipe.every(r=>s.added.includes(r))&&s.added.length===3;
    if(ok){s.state='fizz';s.fizzT=0;s.msg='Buih CO₂ naik — reaksi asam basa!'}
    else{s.mistakes++;s.msg='Belum sesuai resep. Tuang semua & coba lagi.';s.added=[]}},'#fff4d6',17);
  A.btn(510,408,170,54,'TUANG',()=>{if(s.state==='mix')s.added=[]},'#ffd9d9',17);
  A.cat('mikir',120,430,100,{coat:s.coat,acc:s.acc});
  A.txt('Resep: Air + Soda Kue + Lemon — '+s.msg,400,44,18);},
 hint(s){if(s.state!=='mix'){return{x:400,y:250}}
  const need=s.recipe.find(r=>!s.added.includes(r));
  if(!need||s.added.length>=3)return{x:300,y:408,tap:true};
  const i=s.reagents.findIndex(r=>r.id===need);return{x:120+i*145,y:118,tap:true};},
 win(s){return s.state==='done'}});

/* 27 Plant Growth — siram, cahaya, pupuk untuk tumbuh */
def({id:'m27',no:27,cat:'C',name:'Plant Growth Simulator',idName:'Pertumbuhan Tanaman',subject:'Biologi',grade:'SD',
 desc:'TAP Siram/Cahaya/Pupuk yang paling rendah. Tumbuhkan sampai berbunga!',
 how:'TAP tombol yang angkanya paling kecil. Semua harus seimbang.',
 q:'Apa saja yang dibutuhkan tumbuhan untuk tumbuh?',explain:'Tanaman butuh air, cahaya untuk fotosintesis, dan unsur hara (pupuk) dari tanah.',
 init(s,cfg){s.stats={air:30,cahaya:30,pupuk:30};s.growth=0;s.t=0;},
 update(s,dt){s.t+=dt;
  s.stats.air=clamp(s.stats.air-dt*3.2,0,100);s.stats.cahaya=clamp(s.stats.cahaya-dt*2.2,0,100);s.stats.pupuk=clamp(s.stats.pupuk-dt*1.6,0,100);
  const avg=(s.stats.air+s.stats.cahaya+s.stats.pupuk)/3;const min=Math.min(s.stats.air,s.stats.cahaya,s.stats.pupuk);
  if(min>45)s.growth+=dt*(avg/55); },
 draw(ctx,s,cfg,A){A.bg('#dff6ff');A.ground(430,'#8a5a2b');
  const hgt=30+s.growth*22;
  A.line(400,430,400,430-hgt,'#2fa45a',7);
  const leaves=Math.min(6,1+((s.growth*2)|0));
  for(let i=0;i<leaves;i++){const y=430-hgt+ i*14,dir=i%2?1:-1;ctx.beginPath();ctx.ellipse(400+dir*22,y,20,9,dir*.6,0,7);ctx.fillStyle='#57b47e';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke()}
  if(s.growth>=4){for(let i=0;i<6;i++){const a=i*Math.PI/3;A.circ(400+Math.cos(a)*17,430-hgt-8+Math.sin(a)*12,10,'#ff8fa8')}A.circ(400,430-hgt-8,9,'#ffd23f')}
  else A.circ(400,430-hgt-4,10,'#7fd6a5');
  const btns=[['Siram','air',170],['Cahaya','cahaya',400],['Pupuk','pupuk',630]];
  btns.forEach(([label,key,x])=>{const v=s.stats[key];
   ctx.fillStyle='#fff';ctx.fillRect(x-70,396,140,12);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(x-70,396,140,12);
   ctx.fillStyle=v<35?'#ef476f':'#57b47e';ctx.fillRect(x-68,398,136*v/100,8);
   A.btn(x,424,150,44,label+' '+Math.round(v),()=>s.stats[key]=clamp(s.stats[key]+22,0,100),v<35?'#ffd23f':'#fff4d6',15);});
  A.cat('siram_kanan' in {}?'siram_kanan':'amati_kanan',120,430,96,{coat:s.coat,acc:s.acc});
  A.txt('Pertumbuhan '+Math.round(s.growth/4*100)+'% — jaga semua di atas 45!',400,40,19);},
 hint(s){const ks=['air','cahaya','pupuk'];const k=ks.sort((a,b)=>s.stats[a]-s.stats[b])[0];
   const x=k==='air'?170:k==='cahaya'?400:630;return{x,y:424,tap:true};},
 win(s){return s.growth>=4}});

/* 28 Solar System Explorer — tap planet dalam urutan dari Matahari (planet bergerak!) */
def({id:'m28',no:28,cat:'C',name:'Solar System Explorer',idName:'Jelajah Tata Surya',subject:'Astronomi',grade:'SD–SMP',
 desc:'Planet terus bergerak mengelilingi Matahari. TAP planet sesuai urutan aba-aba!',
 how:'TAP planet yang diminta di orbitalnya (bergerak!). Urutan dari Matahari.',
 q:'Planet apa yang paling dekat dengan Matahari?',explain:'Merkurius adalah planet terdekat; urutan dari Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus.',
 init(s,cfg){s.planets=[{n:'Merkurius',c:'#b8a99a',r:64,sp:1.1},{n:'Venus',c:'#ffd23f',r:104,sp:.8},{n:'Bumi',c:'#4dd0ff',r:144,sp:.6},{n:'Mars',c:'#ff8a5c',r:184,sp:.45}];
  s.round=0;s.order=[0,1,2,3];s.expect=0;s.msg='Mulai dari yang terdekat Matahari!';s.t0=0;},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#141b30');
  for(let i=0;i<50;i++)A.circ((i*167)%800,(i*97)%500,1.6,'#ffffff88',false);
  const cx=400,cy=250;
  A.circ(cx,cy,30,'#ffd23f');
  s.planets.forEach((p,i)=>{ctx.strokeStyle='#ffffff44';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,p.r,0,7);ctx.stroke();
   const a=A.time*p.sp*0.55+i*1.1;p.x=cx+Math.cos(a)*p.r;p.y=cy+Math.sin(a)*p.r*.72;
   A.circ(p.x,p.y,p.r>150?17:13,p.c);A.txt(p.n,p.x,p.y-26,14,'#fff');
   A.btn(p.x,p.y,p.r>150?52:44,p.r>150?52:44,'',()=>{
     if(i===s.order[s.expect]){s.expect++;s.score=(s.score||0)+15;s.msg='Benar: '+p.n+'!';
       if(s.expect>=4){s.round=2;s.expect=0;s.msg='Semua planet berurutan dari Matahari!'}}
     else{s.mistakes++;s.msg='Itu '+p.n+'. Yang diminta: '+s.planets[s.order[s.expect]].n+'!'}
   },'#ffffff00',1);
  });
  A.txt('Tap: '+s.planets[s.order[s.expect]].n+'  ·  '+s.msg,400,40,18,'#fff');},
 hint(s){const p=s.planets[s.order[s.expect]];return{x:p.x||400,y:p.y||250,tap:true};},
 win(s){return s.round>=2}});

/* 29 Heat Transfer — prediksi penghantar panas lalu buktikan */
def({id:'m29',no:29,cat:'C',name:'Heat Transfer Experiment',idName:'Percobaan Panas',subject:'Fisika',grade:'SMP',
 desc:'Tebak mana yang menghantar panas, lalu lihat mentega meleleh sebagai bukti.',
 how:'TAP benda, lalu TAP tebakanmu: Menghantar / Tidak. 3 benda.',
 q:'Mengapa sendok logam terasa panas di sup?',explain:'Logam menghantar kalor dengan cepat (konduktor); kayu dan plastik lambat (isolator).',
 init(s,cfg){s.items=[{n:'Sendok Logam',cond:true},{n:'Kayu',cond:false},{n:'Sendok Plastik',cond:false}];
  s.idx=0;s.phase='predict';s.msg='Benda 1: tebak dulu!';s.round=0;},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#2b211d');
  if(s.idx>=s.items.length)return;
  const it=s.items[s.idx];
  A.txt('Benda '+(s.idx+1)+'/3: '+it.n,400,90,24,'#fff4d6');
  // api + benda
  ctx.fillStyle='#ff8a3c';ctx.beginPath();ctx.moveTo(340,380);ctx.quadraticCurveTo(400,250,460,380);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(370,380);ctx.quadraticCurveTo(400,300,430,380);ctx.closePath();ctx.fill();
  A.rr(470,300,120,22,10,it.cond?'#c0c8d4':'#c98a4b');A.txt(it.n.split(' ')[1]||'',530,300,14);
  // mentega di ujung bila fase observe
  if(s.phase==='observe'){const melt=it.cond?0.85:0.08;A.rr(575,282,26,16,6,'#ffe9a8');ctx.fillStyle='#ffe9a8cc';ctx.beginPath();ctx.ellipse(588,302+melt*28,14,5+melt*4,0,0,7);ctx.fill();
   A.txt(it.cond?'Mentega MELELEH — menghantar panas!':'Mentega tetap — tidak menghantar.',400,180,19,'#ffd23f')}
  if(s.phase==='predict'){
   A.btn(260,418,250,58,'Menghantar panas',()=>this.guess(s,true),'#ffd9a8',17);
   A.btn(540,418,250,58,'Tidak menghantar',()=>this.guess(s,false),'#bfe8ff',17);
  } else {
   A.btn(400,418,260,58,'Lanjut ▶',()=>{s.idx++;s.phase='predict';if(s.idx>=3)s.round=3},'#57b47e',18);
  }
  A.cat('panas',140,430,100,{coat:s.coat,acc:s.acc});
  A.txt(s.msg,400,44,18,'#fff4d6');},
 guess(s,v){const it=s.items[s.idx];s.phase='observe';
   if(v===it.cond){s.score=(s.score||0)+15;s.msg='Tebakan benar!'}else{s.mistakes++;s.msg='Tebakan meleset — lihat buktinya.'}},
 hint(s){if(s.phase==='predict'){return{x:s.items[s.idx].cond?260:540,y:418,tap:true}}return{x:400,y:418,tap:true};},
 win(s){return s.idx>=3}});

/* 30 Density Experiment — prediksi terapung/tenggelam lalu uji */
def({id:'m30',no:30,cat:'C',name:'Density Experiment',idName:'Percobaan Massa Jenis',subject:'Fisika',grade:'SMP',
 desc:'Masukkan benda ke air dan amati mana yang terapung atau tenggelam.',
 how:'Seret benda ke dalam air.',
 q:'Kapan benda terapung di air?',explain:'Benda terapung bila massa jenisnya lebih kecil dari air (1 g/cm³); lebih besar berarti tenggelam.',
 init(s,cfg){s.items=[['gabus','Gabus',.2,'0,2',170,64],['baut','Baut besi',7.8,'7,8',270,70],['styrofoam','Styrofoam',.05,'0,05',375,66]].map(([k,n,rho,t,x,h])=>({k,n,rho,t,h,hx:x,x,y:362,vy:0,a:0,wet:0,seen:false}));
  s.hold=null;s.fx=[];s.wave=0;s.t=0;s.msg='';},
 update(s,dt,P){s.t+=dt;s.wave*=Math.pow(.2,dt);const R=window.RASA,SURF=235;
  if(P.downEdge||(P.down&&!s.hold&&!s.was))s.hold=s.items.find(i=>Math.abs(P.x-i.x)<48&&Math.abs(P.y-i.y)<48)||null;s.was=P.down;if(!P.down)s.hold=null;
  for(const it of s.items){const inX=it.x>440&&it.x<750;
   if(s.hold===it){const nx=clamp(P.x,40,760),ny=clamp(P.y,70,440-it.h/2);it.a=clamp((nx-it.x)*.03,-.5,.5);it.x=nx;it.y=ny;it.vy=0}
   else if(inX){it.x=clamp(it.x,440+it.h/2,750-it.h/2);for(let n=0;n<4;n++){const d=dt/4,f=clamp((it.y+it.h*.4-SURF)/(it.h*.8),0,1);it.vy+=900*(1-f/it.rho)*d;it.vy*=1-(f?3.5:0)*d;it.y+=it.vy*d;
       if(it.y>440-it.h*.55){if(it.vy>60&&R){R.tone(90,.14,.12,'sine');R.buzz(25)}it.y=440-it.h*.55;it.vy=0}}
     it.a=it.rho<1?Math.sin(s.t*2.4+it.h)*.07:it.a*.9}
   else{it.x=lerp(it.x,it.hx,.15);it.y=lerp(it.y,362,.15);it.a*=.8}
   const wet=it.x>440&&it.x<750&&it.y+it.h*.3>SURF;
   if(wet&&!it.wet){const v=Math.min(1,Math.abs(it.vy)/400+.35);s.wave=14*v;R&&(R.hiss(1400,.25,.14*v),R.buzz(14));for(let i=0;i<22*v;i++)s.fx.push({x:it.x+(Math.random()-.5)*it.h,y:SURF,vx:(Math.random()-.5)*220,vy:-120-Math.random()*260*v,r:2+Math.random()*3,l:.8})}
   if(wet&&it.rho>1&&it.y<430-it.h*.55&&Math.random()<.5)s.fx.push({x:it.x+(Math.random()-.5)*30,y:it.y-it.h*.3,vx:0,vy:-70,r:2+Math.random()*4,l:.9,b:1});
   it.wet=wet?it.wet+dt:0;
   if(!it.seen&&it.wet>1.6&&s.hold!==it){it.seen=true;s.score=(s.score||0)+15;s.msg='ρ '+it.t+(it.rho<1?' < 1, terapung':' > 1, tenggelam');R&&R.tone(880,.2,.07)}}
  s.fx=s.fx.filter(p=>(p.l-=dt)>0);for(const p of s.fx){if(!p.b)p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.b&&p.y<SURF)p.l=0}},
 draw(ctx,s,cfg,A){A.bg('#dff6ff');const SURF=235,rise=s.items.reduce((n,i)=>n+(i.wet?5*Math.min(i.rho,1):0),0);
  const wy=x=>SURF-rise+Math.sin(x*.05+s.t*5)*(1.2+s.wave*.6);
  const water=()=>{ctx.beginPath();ctx.moveTo(440,wy(440));for(let x=450;x<=750;x+=10)ctx.lineTo(x,wy(x));ctx.lineTo(750,440);ctx.lineTo(440,440);ctx.closePath()};
  const g=ctx.createLinearGradient(0,SURF,0,440);g.addColorStop(0,'#8fe0f4');g.addColorStop(1,'#2a93c4');
  ctx.fillStyle='#ffffff55';ctx.fillRect(440,160,310,280);water();ctx.fillStyle=g;ctx.fill();
  for(const it of s.items){ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.a);
   if(!it.wet){ctx.fillStyle='rgba(40,25,30,.18)';ctx.beginPath();ctx.ellipse(0,it.h*.46,it.h*.5,8,0,0,7);ctx.fill()}
   BENDA.draw(ctx,it.k,0,0,it.h*1.15);ctx.restore();if(it.x<440&&s.hold!==it)A.txt(it.n,it.hx,408,14)}
  water();ctx.fillStyle='rgba(70,180,220,.28)';ctx.fill();
  ctx.beginPath();for(let x=440;x<=750;x+=10)ctx.lineTo(x,wy(x));ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
  for(const p of s.fx){ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=p.b?'#ffffffaa':'#bdefff';ctx.fill()}
  ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(440,155);ctx.lineTo(440,443);ctx.lineTo(750,443);ctx.lineTo(750,155);ctx.stroke();
  ctx.fillStyle='#ffffff66';ctx.fillRect(452,170,10,250);ctx.fillRect(468,170,4,250);
  A.cat('amati_kanan',70,430,96,{coat:s.coat,acc:s.acc});},
 hint(s){const it=s.items.find(i=>!i.seen);if(!it)return{x:600,y:120};if(it.x>440)return{x:it.x,y:it.y};return s.hold===it?{x:600,y:180,move:true,down:true}:{x:it.x,y:it.y,move:true,down:true}},
 win(s){return s.items.every(i=>i.seen)}});

/* ============================================================
   KATEGORI D — LOGIKA, CODING & BERPIKIR KOMPUTASI (31–40)
   ============================================================ */
/* 31 Block Programming — susun blok, robot/kucing berjalan */
def({id:'m31',no:31,cat:'D',name:'Block Programming',idName:'Program Blok',subject:'Informatika',grade:'SD',
 desc:'Klik blok [Maju] sebanyak langkah ke ikan, lalu tekan JALANKAN.',
 how:'TAP blok Maju untuk menambah program, lalu TAP ▶ JALANKAN.',
 q:'Mengapa program dijalankan dari atas ke bawah?',explain:'Komputer menjalankan perintah satu per satu sesuai urutan blok dari paling atas.',
 init(s,cfg){s.prog=[];s.state='build';s.pos=0;s.t=0;s.fishAt=4;s.wallAt=-1;if(this._x===undefined){} s.msg='Isi 4 blok Maju.';},
 update(s,dt){if(s.state==='run'){s.t+=dt;const target=s.prog.length;const steps=Math.floor(s.t*2.2);
   s.pos=Math.min(target,steps);
   if(s.t>0.6&&s.pos>=target){s.state= s.pos>=s.fishAt?'win':'fail'; if(s.state==='fail')s.msg='Berhenti sebelum ikan! Tambah blok Maju.'}}},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');A.ground(400);
  // lintasan 6 kotak
  for(let i=0;i<6;i++){const x=110+i*105;A.rr(x,320,92,72,12,'#ffffff');A.txt(String(i+1),x,392,18,'#8a7a63')}
  A.fish(110+4*105,320,1.2);
  const cx=110+s.pos*105; A.cat('samping_jalan_kanan',cx,360,92,{coat:s.coat,acc:s.acc});
  // program
  A.txt('Program kamu:',150,110,19);
  s.prog.forEach((b,i)=>{A.btn(170,150+i*46,190,38,'➜ Maju',()=>{ if(s.state==='build'){s.prog.splice(i,1)} },'#7bdff2',16)});
  A.btn(520,140,210,56,'➜ Blok: Maju',()=>{if(s.state==='build'&&s.prog.length<6)s.prog.push('maju')},'#7bdff2',17);
  A.btn(690,140,150,56,'⌫ Hapus',()=>{if(s.state==='build')s.prog.pop()},'#ffd9d9',16);
  A.btn(400,416,240,56,'▶ JALANKAN',()=>{if(s.state==='build'&&s.prog.length){s.state='run';s.t=0;s.pos=0}},'#57b47e',19);
  A.txt(s.msg||'',400,52,18);},
 hint(s){if(s.state==='build'){ if(s.prog.length<4)return{x:520,y:140,tap:true}; return{x:400,y:416,tap:true} }
   if(s.state==='fail'){s.prog=[];s.state='build';return{x:520,y:140,tap:true}} return{x:400,y:250};},
 win(s){return s.state==='win'||s.pos>=4&&s.state!=='build'}});

/* 32 Robot Path Programming — program arah panah robot grid */
def({id:'m32',no:32,cat:'D',name:'Robot Path Programming',idName:'Program Jalur Robot',subject:'Informatika',grade:'SD–SMP',
 desc:'Susun panah untuk robot: kanan, kanan, atas, kanan menuju bintang.',
 how:'TAP panah untuk menambahnya ke program, lalu JALANKAN robot.',
 q:'Apa bedanya perintah relatif dan mutlak?',explain:'Perintah panah di sini mutlak: ➜ selalu ke kanan dari layar, tidak tergantung arah robot sebelumnya.',
 init(s,cfg){s.grid=5;s.rx=0;s.ry=2;s.gx=4;s.gy=0;s.prog=[];s.state='build';s.t=0;
  s.solution=['R','R','R','R','U','U'];s.msg='Susun: ➜➜➜➜ ▲▲ (4 kanan, 2 atas)';},
 update(s,dt){if(s.state==='run'){s.t+=dt;const idx=Math.floor(s.t*2);const upto=Math.min(s.prog.length,idx);
   let x=0,y=2;for(let i=0;i<upto;i++){const c=s.prog[i];if(c==='R')x++;if(c==='U')y--;if(c==='L')x--;if(c==='D')y++}
   s.rx=x;s.ry=y;
   if(idx>=s.prog.length){s.state=(x===s.gx&&y===s.gy)?'win':'fail';if(s.state==='fail')s.msg='Robot berhenti di ('+x+','+y+'). Cek panahnya!'}}},
 draw(ctx,s,cfg,A){A.bg('#eef3ff');
  const ox=180,oy=170,cw=86;
  for(let y=0;y<5;y++)for(let x=0;x<5;x++){A.rr(ox+x*cw,oy+y*cw,cw-6,cw-6,10,(x===4&&y===0)?'#ffd23f':'#ffffff')}
  A.txt('★',ox+4*cw,oy,34);
  const px=ox+s.rx*cw,py=oy+s.ry*cw;
  ctx.save();ctx.translate(px,py);ctx.fillStyle='#4dd0e1';ctx.fillRect(-22,-16,44,32);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(-22,-16,44,32);A.circ(-9,-8,4,INK,false);A.circ(9,-8,4,INK,false);ctx.restore();
  A.txt('Program robot:',610,120,18);
  s.prog.forEach((c,i)=>{A.chip(610,150+i*42,110,34,c==='R'?'➜':c==='U'?'▲':c==='L'?'◀':'▼','#bfe8ff')});
  const pal=[['◀','L'],['▲','U'],['▼','D'],['➜','R']];
  pal.forEach(([label,c],i)=>{const x=300+i*64;A.btn(x,416,56,48,label,()=>{if(s.state==='build'&&s.prog.length<8)s.prog.push(c)},'#fff4d6',22)});
  A.btn(690,416,150,48,'▶ JALANKAN',()=>{if(s.state==='build'&&s.prog.length){s.state='run';s.t=0}},'#57b47e',16);
  A.btn(120,416,120,48,'⌫ Hapus',()=>{if(s.state==='build')s.prog.pop()},'#ffd9d9',16);
  A.cat('mikir',90,432,96,{coat:s.coat,acc:s.acc});
  A.txt(s.msg||'',400,44,18);},
 hint(s){if(s.state==='build'){ if(s.prog.length<s.solution.length){const c=s.solution[s.prog.length];const i=['L','U','D','R'].indexOf(c);return{x:300+i*64,y:416,tap:true}}
   return{x:690,y:416,tap:true}}
  if(s.state==='fail'){s.prog=[];s.state='build';s.rx=0;s.ry=2;return{x:300+3*64,y:416,tap:true}} return{x:400,y:200};},
 win(s){return s.state==='win'}});

/* 33 Flowchart Builder — urutkan simpul flowchart */
def({id:'m33',no:33,cat:'D',name:'Flowchart Builder',idName:'Bangun Flowchart',subject:'Informatika',grade:'SMP',
 desc:'TAP simpul flowchart berurutan: Mulai → Input → Proses → Output → Selesai.',
 how:'TAP kartu simpul sesuai urutan alur program.',
 q:'Mengapa flowchart digambar dengan panah?',explain:'Panah menunjukkan arah eksekusi: dari Mulai mengalir ke input, proses, output, lalu Selesai.',
 init(s,cfg){s.order=['Mulai','Input angka','Proses hitung','Output hasil','Selesai'];
  s.shuffled=shuffled(s.order,s.r);while(s.shuffled.every((v,i)=>v===s.order[i]))s.shuffled=shuffled(s.order,s.r);
  s.step=0;s.msg='';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');
  s.shuffled.forEach((label,i)=>{const x=170+i*135,y=210;const done=s.order.indexOf(label)<s.step;
   ctx.save();ctx.translate(x,y);ctx.beginPath();
   if(label.includes('Input')||label.includes('Output'))ctx.rect(-58,-34,116,68);
   else if(label.includes('Proses')){ctx.moveTo(-58,0);ctx.lineTo(-30,-34);ctx.lineTo(58,-34);ctx.lineTo(30,34);ctx.lineTo(-58,34);ctx.closePath()}
   else{ctx.ellipse(0,0,62,36,0,0,7)}
   ctx.fillStyle=done?'#57b47e':'#fff';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();ctx.restore();
   A.txt(label,x,y,15);
   A.btn(x,y,124,72,'',()=>{ if(label===s.order[s.step]){s.step++;s.score=(s.score||0)+12;s.msg='Lanjut! '+s.step+'/5'}else{s.mistakes++;s.msg='Bukan simpul itu sekarang.'} },'#ffffff00',1);
   if(i<4)A.txt('⬌',x+67,y,20,'#8a7a63');
  });
  A.txt('Sambungkan alurnya dari kiri…'+(s.msg?' · '+s.msg:''),400,80,19);
  A.cat('mikir',400,430,100,{coat:s.coat,acc:s.acc});},
 hint(s){const label=s.order[s.step];return{x:170+s.shuffled.indexOf(label)*135,y:210,tap:true};},
 win(s){return s.step>=5}});

/* 34 Binary Converter — nyalakan bit agar jumlahnya = target */
def({id:'m34',no:34,cat:'D',name:'Binary Converter',idName:'Konversi Biner',subject:'Informatika',grade:'SMP–SMA',
 desc:'Nyalakan lampu bit (16,8,4,2,1) agar jumlahnya sama dengan angka target.',
 how:'TAP lampu bit untuk menyalakan/memadamkannya, lalu TAP PERIKSA.',
 q:'Berapa nilai bit ke-3 dari kanan pada biner?',explain:'Nilai bit dari kanan: 1,2,4,8,16,… bit ke-3 bernilai 4. Jumlahkan bit yang menyala.',
 init(s,cfg){s.bits=[false,false,false,false,false];s.vals=[16,8,4,2,1];s.target=9+((s.r()*14)|0);s.msg='';},
 sum(s){return s.bits.reduce((a,b,i)=>a+(b?s.vals[i]:0),0)},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#141b30');
  A.txt('Target desimal: '+s.target,400,80,30,'#ffd23f');
  s.vals.forEach((v,i)=>{const x=170+i*115;A.btn(x,200,92,92,s.bits[i]?'●':'○',()=>{s.bits[i]=!s.bits[i]},s.bits[i]?'#ffd23f':'#3a4566',30);
   A.txt(String(v),x,268,20,'#fff');A.txt('2^'+(4-i),x,292,14,'#9db4d8')});
  A.txt('Jumlahmu: '+this.sum(s),400,340,26,'#fff');
  A.btn(400,410,240,56,'PERIKSA ✓',()=>{ if(this.sum(s)===s.target){s.done=true;s.score=(s.score||0)+20}else{s.mistakes++;s.msg='Jumlahmu '+this.sum(s)+', target '+s.target+'. Sesuaikan bitnya!'} },'#57b47e',19);
  A.cat('mikir',110,430,100,{coat:s.coat,acc:s.acc});
  if(s.msg)A.txt(s.msg,400,368,16);},
 hint(s){ // bit yang harus beda dari target biner
   let rem=s.target;const need=s.vals.map(v=>{const on=rem>=v;if(on)rem-=v;return on});
   for(let i=0;i<5;i++)if(s.bits[i]!==need[i])return{x:170+i*115,y:200,tap:true};
   return{x:400,y:410,tap:true};},
 win(s){return !!s.done}});

/* 35 Logic Gate Puzzle — atur input gerbang logika */
def({id:'m35',no:35,cat:'D',name:'Logic Gate Puzzle',idName:'Puzzle Gerbang Logika',subject:'Informatika',grade:'SMA',
 desc:'Pilih input A & B agar OUTPUT gerbang menyala sesuai target.',
 how:'TAP sakelar A dan B. Output dihitung dari gerbang yang dipilih.',
 q:'Kapan output gerbang AND bernilai 1?',explain:'AND memberi 1 hanya bila SEMUA input 1. OR cukup satu input 1. NOT membalik input tunggal.',
 init(s,cfg){s.gates=['AND','OR','NOT'];s.round=0;s.A=false;s.B=false;s.msg='';},
 out(s){const g=s.gates[s.round];return g==='AND'?(s.A&&s.B):g==='OR'?(s.A||s.B):(!s.A)},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#eef3ff');
  if(s.round>=s.gates.length)return;
  const g=s.gates[s.round];
  A.txt('Gerbang '+g+' — buat OUTPUT = 1 (lampu menyala)',400,70,23);
  const o=this.out(s);
  // gerbang gambar
  ctx.save();ctx.translate(400,230);ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=3;
  ctx.beginPath();if(g==='AND'){ctx.rect(-60,-55,70,110);ctx.arc(10,0,55,-Math.PI/2,Math.PI/2);ctx.closePath()}
  else if(g==='OR'){ctx.moveTo(-70,-55);ctx.quadraticCurveTo(40,-40,70,0);ctx.quadraticCurveTo(40,40,-70,55);ctx.quadraticCurveTo(-30,0,-70,-55);ctx.closePath()}
  else{ctx.moveTo(-60,-55);ctx.lineTo(40,-55);ctx.arc(40,0,55,-Math.PI/2,Math.PI/2);ctx.lineTo(-60,55);ctx.closePath()}
  ctx.fill();ctx.stroke();A.txt(g,0,0,22);ctx.restore();
  A.line(340,190,320,190,'#ef476f',5);A.line(340,270,320,270,'#4dd0e1',5);A.line(470,230,560,230,'#57b47e',5);
  A.btn(230,190,110,52,'A: '+(s.A?'1 ●':'0 ○'),()=>s.A=!s.A,s.A?'#57b47e':'#fff4d6',18);
  A.btn(230,270,110,52,'B: '+(s.B?'1 ●':'0 ○'),()=>s.B=!s.B,s.B?'#57b47e':'#fff4d6',18);
  A.circ(625,230,42,o?'#ffd23f':'#cbbfae');A.txt(o?'●':'○',625,230,28);
  A.txt('OUTPUT: '+(o?'1':'0'),625,300,20,o?'#2fa45a':'#c0392b');
  A.btn(400,400,260,56,'PERIKSA ✓',()=>{ if(this.out(s)===true){s.round=1;s.score=(s.score||0)+18;s.A=false;s.B=false;s.msg='Benar! Output menyala!'}else{s.mistakes++;s.msg='Output masih 0. Ubah A/B!'} },'#57b47e',19);
  A.cat('mikir',110,430,100,{coat:s.coat,acc:s.acc});
  A.txt(s.msg||'Buat output menyala',400,44,18);},
 hint(s){const g=s.gates[s.round];
   const need={AND:[true,true],OR:[true,false],NOT:[false,false]}[g];
   if(s.A!==need[0])return{x:230,y:190,tap:true};
   if(g!=='NOT'&&s.B!==need[1])return{x:230,y:270,tap:true};
   return{x:400,y:400,tap:true};},
 win(s){return s.round>=s.gates.length}});

/* 36 Algorithm Sequencing — urutkan langkah menyikat gigi */
def({id:'m36',no:36,cat:'D',name:'Algorithm Sequencing',idName:'Urutkan Algoritma',subject:'Informatika',grade:'SD',
 desc:'Seret kartu langkah ke nomor urutan yang benar.',
 how:'GESER kartu ke kotak bernomor 1–5.',
 q:'Mengapa urutan langkah penting dalam algoritma?',explain:'Langkah yang tertukar membuat hasil salah — komputer mengikuti urutan persis seperti tertulis.',
 init(s,cfg){s.order=['Ambil sikat & pasta','Basahi sikat','Oles pasta','Sikat gigi','Kumur & bilas'];
  const shuffledSteps=shuffled(s.order,s.r);while(shuffledSteps.every((v,i)=>v===s.order[i]))shuffledSteps.reverse();
  s.items=shuffledSteps.map((label,i)=>({id:label,label,x:400,y:150+i*62,w:300,h:48,hx:400,hy:150+i*62,done:false}));
  // posisikan tersebar agar seret jelas: dua kolom
  s.items.forEach((it,i)=>{it.x=210+(i%2)*380;it.y=150+((i/2)|0)*86;it.hx=it.x;it.hy=it.y});
  s.slots=s.order.map((label,i)=>({x:400,y:120+i*64,id:label,filled:false}));
  s.placed=0;},
 update(s,dt,P){dragToSlots(s,P,s.items,s.slots,null);},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  s.slots.forEach((sl,i)=>{A.rr(400,sl.y,330,54,12,sl.filled?'#57b47e':'#ffffff');A.txt(String(i+1),255,sl.y,20,'#c0392b');if(!sl.filled)A.txt('····',400,sl.y,20,'#b8a98f')});
  for(const it of s.items)A.chip(it.x,it.y,it.w,it.h,it.label,it.done?'#57b47e':'#fff4d6');
  A.cat('sikat_gigi',700,430,96,{coat:s.coat,acc:s.acc});
  A.txt('Seret tiap langkah ke nomornya',400,42,19);},
 hint(s){const it=s.items.find(i=>!i.done);if(!it)return{x:400,y:250};
  const sl=s.slots.find(x=>x.id===it.id);
  if(it.x===sl.x&&it.y===sl.y)return{x:400,y:250};
  if(!s.drag||s.drag!==it)return{x:it.x,y:it.y,move:true,down:true};
  if(sl&&s.drag===it&&Math.hypot(it.x-sl.x,it.y-sl.y)<22)return{x:it.x,y:it.y,move:true,down:false};
  return{x:sl.x,y:sl.y,move:true,down:true};},
 win(s){return s.placed>=5}});

/* 37 Debugging Challenge — temukan & perbaiki blok yang salah */
def({id:'m37',no:37,cat:'D',name:'Debugging Challenge',idName:'Tantangan Debugging',subject:'Informatika',grade:'SD–SMP',
 desc:'TAP blok yang salah, lalu TAP pengganti yang benar. Jalankan ulang sampai berhasil!',
 how:'1) TAP blok merah yang salah. 2) TAP panah pengganti yang benar.',
 q:'Bagaimana cara menemukan bug pada program?',explain:'Jalankan langkah demi langkah (telusuri), bandingkan posisi robot dengan seharusnya, perbaiki perintahnya.',
 init(s,cfg){s.prog=[{a:'➜',ok:true},{a:'➜',ok:true},{a:'▼',ok:false},{a:'➜',ok:true}]; // seharusnya ▲ di langkah 3
  s.selected=-1;s.state='find';s.rx=0;s.ry=2;s.msg='Ada yang salah! Robot tidak sampai bintang.';s.t=0;},
 update(s,dt){if(s.state==='run'){s.t+=dt;const idx=Math.min(s.prog.length,Math.floor(s.t*2));
   let x=0,y=2;for(let i=0;i<idx;i++){const a=s.prog[i].a;if(a==='➜')x++;if(a==='▲')y--;if(a==='▼')y++}
   s.rx=x;s.ry=y;
   if(idx>=s.prog.length){s.state=(x===3&&y===1)?'win':'fail';if(s.state==='fail'){s.fail=true;s.msg='Masih salah! Telusuri lagi.';s.state='find';s.prog[2]={a:'▼',ok:false}}}}},
 draw(ctx,s,cfg,A){A.bg('#ffe9b8');
  const ox=180,oy=180,cw=86;
  for(let y=0;y<4;y++)for(let x=0;x<4;x++)A.rr(ox+x*cw,oy+y*cw,cw-6,cw-6,10,(x===3&&y===1)?'#ffd23f':'#ffffff');
  ctx.save();ctx.translate(ox+s.rx*cw,oy+s.ry*cw);ctx.fillStyle='#4dd0e1';ctx.fillRect(-22,-16,44,32);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(-22,-16,44,32);ctx.restore();
  s.prog.forEach((b,i)=>{const x=620,y=150+i*56;const wrong=!b.ok&&s.selected!==i;const sel=s.selected===i;
   A.btn(x,y,130,44,(i+1)+'. '+b.a,()=>{ if(s.state==='find'){ if(!b.ok){s.selected=i;s.msg='Itu bloknya! Pilih pengganti benar di bawah.'}else{s.mistakes++;s.msg='Blok itu benar. Cari yang lain.'} } },sel?'#ffd23f':wrong?'#ffd9d9':'#fff4d6',17);});
  if(s.selected>=0){
   [['▲',true],['➜',false],['▼',false]].forEach(([a,ok],i)=>{const x=520+i*90;
    A.btn(x,420,76,48,a,()=>{ const idx=s.selected; s.prog[idx]={a,ok}; s.selected=-1;
      if(ok){s.state='run';s.t=0;s.msg='Diperbaiki! Robot berjalan…'}else{s.mistakes++;s.prog[idx]={a:'▼',ok:false};s.msg='Pengganti itu juga salah.'} },'#7bdff2',22);});
  }
  A.cat('mikir',110,430,100,{coat:s.coat,acc:s.acc});
  A.txt(s.msg,400,52,17);},
 hint(s){if(s.selected<0){const i=s.prog.findIndex(b=>!b.ok);return{x:620,y:150+i*56,tap:true}}
   return{x:520,y:420,tap:true};},
 win(s){return s.state==='win'}});

/* 38 Conditional Logic — buat aturan IF/ELSE yang cocok */
def({id:'m38',no:38,cat:'D',name:'Conditional Logic',idName:'Logika Bersyarat',subject:'Informatika',grade:'SD–SMP',
 desc:'Pilih kondisi IF dan aksi THEN yang cocok untuk situasi kucing.',
 how:'TAP 1 kartu IF dan 1 kartu THEN, lalu PERIKSA.',
 q:'Apa fungsi kata IF pada program?',explain:'IF menjalankan aksi hanya bila kondisi benar; ELSE menjadi pilihan bila kondisi salah.',
 init(s,cfg){s.scenarios=[
   {scene:'Kucing LAPAR',if:'Kucing lapar',then:'Beri ikan',explain:'Kondisi lapar benar → beri makan.'},
   {scene:'Hujan deras',if:'Hujan turun',then:'Berteduh di rumah',explain:'Saat hujan, berteduh melindungi dari basah.'},
   {scene:'Sudah malam',if:'Sudah malam',then:'Tidur di kasur',explain:'Malam hari waktunya istirahat.'}];
  s.round=0;s.pickIf=null;s.pickThen=null;s.msg='';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#eef3ff');
  if(s.round>=s.scenarios.length)return;
  const sc=s.scenarios[s.round];
  A.txt('Situasi: '+sc.scene,400,80,24);
  A.cat('mikir',400,190,110,{coat:s.coat,acc:s.acc});
  A.txt('IF',180,250,22,'#ef476f');A.txt('THEN',620,250,22,'#2fa45a');
  const ifs=[sc.if,'Kucing kenyang','Siang hari'];const thens=[sc.then,'Main di luar','Makan es krim'];
  // urutan opsi tetap tapi posisi beda tiap skenario (rotasi)
  const ifOpts=ifs.map((v,i)=>ifs[(i+s.round)%3]); const thOpts=thens.map((v,i)=>thens[(i+s.round+1)%3]);
  ifOpts.forEach((label,i)=>{const y=300+i*56;A.btn(200,y,240,44,label,()=>s.pickIf=label,s.pickIf===label?'#ffd23f':'#fff4d6',16)});
  thOpts.forEach((label,i)=>{const y=300+i*56;A.btn(600,y,240,44,label,()=>s.pickThen=label,s.pickThen===label?'#ffd23f':'#fff4d6',16)});
  A.btn(400,424,220,46,'PERIKSA ✓',()=>{ if(s.pickIf===sc.if&&s.pickThen===sc.then){s.round++;s.score=(s.score||0)+18;s.pickIf=s.pickThen=null;s.msg='Benar! '+sc.explain}else if(s.pickIf&&s.pickThen){s.mistakes++;s.msg='Pasangan belum cocok untuk situasi ini.'} },'#57b47e',17);
  A.txt('Pilih IF + THEN'+(s.msg?' · '+s.msg:''),400,42,18);},
 hint(s){const sc=s.scenarios[s.round];const thens=[sc.then,'Main di luar','Makan es krim'];
 const thOpts=thens.map((v,i)=>thens[(i+s.round+1)%3]);
 if(!s.pickIf||s.pickIf!==sc.if){const ifs=[sc.if,'Kucing kenyang','Siang hari'];const ifOpts=ifs.map((v,i)=>ifs[(i+s.round)%3]);return{x:200,y:300+ifOpts.indexOf(sc.if)*56,tap:true}}
 if(!s.pickThen||s.pickThen!==sc.then)return{x:600,y:300+thOpts.indexOf(sc.then)*56,tap:true};
 return{x:400,y:424,tap:true};},
 win(s){return s.round>=s.scenarios.length}});

/* 39 Sorting Algorithm — bubble sort: tap pasangan terbalik untuk menukar */
def({id:'m39',no:39,cat:'D',name:'Sorting Algorithm',idName:'Algoritma Pengurutan',subject:'Informatika',grade:'SMP',
 desc:'TAP dua batang bersebelahan yang terbalik untuk menukarnya sampai urut naik.',
 how:'TAP batang yang lebih besar lalu tetangganya, atau TAP pasangan terbalik (kanan lebih kecil).',
 q:'Apa ide dasar bubble sort?',explain:'Bubble sort berulang kali membandingkan tetangga dan menukar yang terbalik; nilai kecil “menggelembung” ke depan.',
 init(s,cfg){s.vals=shuffled([3,9,5,12,7,1],s.r);while(s.vals.every((v,i,a)=>i===0||a[i-1]<v))s.vals=shuffled(this===0?[3,9,5,12,7,1]:[3,9,5,12,7,1],s.r);
  s.sel=-1;s.msg='Tukar pasangan yang terbalik!';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  s.vals.forEach((v,i)=>{const x=180+i*92,h=v*16,bx=x;
   ctx.fillStyle=s.sel===i?'#ffd23f':'#4dd0e1';ctx.fillRect(bx-30,430-h,60,h);ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.strokeRect(bx-30,430-h,60,h);
   A.txt(String(v),bx,430-h-14,20);});
  // tombol tukar bersebelahan (sederhana & jelas):
  for(let i=0;i<s.vals.length-1;i++){const x=180+i*92+46;
   ctx.fillStyle='#ffffff00';ctx.fillRect(x-20,300,40,80);
   A.txt('⇄',x,318,18,'#8a7a63');
   A.btn(x,330,40,90,'',()=>{ [s.vals[i],s.vals[i+1]]=[s.vals[i+1],s.vals[i]]; s.score=(s.score||0)+3; s.sel=-1 },'#ffffff00',1);}
  // perbaiki bug tukar pada klik batang: klik batang kedua menukar dengan _tmpVal
  A.txt(s.msg+' (terurut: '+s.vals.join(' < ')+')',400,46,17);},
 hint(s){for(let i=0;i<s.vals.length-1;i++)if(s.vals[i]>s.vals[i+1])return{x:180+i*92+46,y:330,tap:true};return{x:400,y:250};},
 win(s){return s.vals.every((v,i,a)=>i===0||a[i-1]<=v)}});

/* 40 Coordinate Navigation — gerakkan dengan koordinat X,Y */
def({id:'m40',no:40,cat:'D',name:'Coordinate Navigation',idName:'Navigasi Koordinat',subject:'Matematika',grade:'SD–SMP',
 desc:'Atur X dan Y dengan tombol, lalu GERAKKAN kucing ke bintang harta.',
 how:'TAP −/+ untuk X dan Y, lalu TAP GERAKKAN!',
 q:'Koordinat (3,2) artinya apa?',explain:'(x,y): x langkah ke kanan, y langkah ke atas dari titik asal (0,0) di kiri-bawah.',
 init(s,cfg){s.gx=1+((s.r()*4)|0);s.gy=1+((s.r()*3)|0);s.x=0;s.y=0;s.px=0;s.py=0;s.msg='Atur X='+s.gx+', Y='+s.gy;},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#eef3ff');
  const ox=170,oy=150,cw=86;
  for(let gy=0;gy<4;gy++)for(let gx=0;gx<5;gx++){const x=ox+gx*cw,y=oy+(3-gy)*cw;
   A.rr(x,y,cw-6,cw-6,10,'#ffffff');A.txt(gx+','+gy,x,y+cw/2-8,13,'#8a7a63')}
  A.star(ox+s.gx*cw,oy+(3-s.gy)*cw,18);
  const px=ox+s.px*cw,py=oy+(3-s.py)*cw+cw/2;
  A.cat('samping_jalan_kanan',px,py,76,{coat:s.coat,acc:s.acc});
  A.line(ox-cw*.4,oy+3*cw+cw/2,ox+5*cw,oy+3*cw+cw/2,'#ef476f',3);A.txt('X →',ox+5*cw+30,oy+3*cw+cw/2,16,'#ef476f');
  A.line(ox-cw*.4,oy+3*cw+cw/2,ox-cw*.4,oy-20,'#2fa45a',3);A.txt('Y ↑',ox-cw*.4,oy-38,16,'#2fa45a');
  A.btn(660,180,170,50,'X = '+s.x+'  [−]',()=>{},'#fff4d6',16);
  A.btn(660,230,80,44,'X −',()=>s.x=clamp(s.x-1,0,4),'#fff4d6',16);
  A.btn(745,230,80,44,'X +',()=>s.x=clamp(s.x+1,0,4),'#fff4d6',16);
  A.btn(660,300,170,50,'Y = '+s.y+'  [−]',()=>{},'#fff4d6',16);
  A.btn(660,350,80,44,'Y −',()=>s.y=clamp(s.y-1,0,3),'#fff4d6',16);
  A.btn(745,350,80,44,'Y +',()=>s.y=clamp(s.y+1,0,3),'#fff4d6',16);
  A.btn(660,404,170,52,'GERAKKAN ▶',()=>{s.px=s.x;s.py=s.y;
   if(s.px===s.gx&&s.py===s.gy){s.done=true;s.score=(s.score||0)+20}else{s.mistakes++;s.msg='Di ('+s.px+','+s.py+'). Target ('+s.gx+','+s.gy+')!'}},'#57b47e',17);
  A.txt('Harta di ('+s.gx+','+s.gy+')'+(s.msg?' · '+s.msg:''),400,46,19);},
 hint(s){if(s.x<s.gx)return{x:745,y:230,tap:true};if(s.x>s.gx)return{x:660,y:230,tap:true};
   if(s.y<s.gy)return{x:745,y:350,tap:true};if(s.y>s.gy)return{x:660,y:350,tap:true};
   return{x:660,y:404,tap:true};},
 win(s){return !!s.done}});

/* ============================================================
   KATEGORI E — PENGETAHUAN, STRATEGI & TANTANGAN (41–50)
   ============================================================ */
/* 41 Category Sorting — seret benda ke kelompoknya */
def({id:'m41',no:41,cat:'E',name:'Category Sorting',idName:'Pilahkan Kategori',subject:'Pengetahuan Umum',grade:'SD',
 desc:'Seret benda ke kotak kategori yang benar: Buah / Sayur / Hewan.',
 how:'GESER benda ke kotaknya.',
 q:'Mengapa wortel bukan buah?',explain:'Wortel adalah akar sayuran yang dipanen; buah tumbuh dari bunga dan berisi biji.',
 init(s,cfg){s.bins=[{x:170,y:170,id:'buah',label:'BUAH',ic:'apel'},{x:400,y:170,id:'sayur',label:'SAYUR',ic:'wortel'},{x:630,y:170,id:'hewan',label:'HEWAN',ic:'ikan'}];
  s.bins.forEach(b=>b.filled=false);
  const data=[['Apel','buah'],['Wortel','sayur'],['Ikan','hewan'],['Pisang','buah'],['Bayam','sayur'],['Kucing','hewan']];
  const sh=shuffled(data,s.r);
  s.items=sh.map(([label,id],i)=>({id,label,x:170+(i%3)*230,y:330+((i/3)|0)*80,w:170,h:54,hx:170+(i%3)*230,hy:330+((i/3)|0)*80,done:false}));
  s.placed=0;},
 update(s,dt,P){ // kustom: cocok per bin (dragToSlots mengasumsikan 1 item per slot) -> logika sendiri
   if(P.downEdge){for(const it of s.items){if(it.done)continue;if(Math.abs(P.x-it.x)<=it.w/2&&Math.abs(P.y-it.y)<=it.h/2){s.drag=it;s.dox=it.x-P.x;s.doy=it.y-P.y;break}}}
   if(s.drag&&P.down){s.drag.x=clamp(P.x+s.dox,60,W-60);s.drag.y=clamp(P.y+s.doy,30,H-24)}
   if(s.drag&&P.upEdge){const it=s.drag;s.drag=null;const bin=s.bins.find(b=>Math.abs(it.x-b.x)<105&&Math.abs(it.y-b.y)<85);
     if(bin&&bin.id===it.id){it.done=true;it.x=bin.x;it.y=bin.y+70+((s._binCount||(s._binCount={}))[bin.id]=(s._binCount[bin.id]||0)+1)*0+ (bin._n=((bin._n||0)+1),bin._n*0); // posisi diatur di draw via doneOrder
       it.y=bin.y+64; s.placed++; s.score=(s.score||0)+12}
     else{s.mistakes++;it.x=it.hx;it.y=it.hy;s.msg='Bukan kotak itu.'}}},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');
  s.bins.forEach(b=>{A.rr(b.x,b.y,200,150,16,'#ffffff');A.icon(b.ic,b.x-56,b.y-58,36);A.txt(b.label,b.x+16,b.y-58,20)});
  const EM41={Apel:'apel',Pisang:'pisang',Wortel:'wortel',Bayam:'daun',Ikan:'ikan',Kucing:'kucing'};
  for(const it of s.items){BENDA.draw(ctx,it.label==='Bayam'?'daun':it.label,it.x,it.y,64)||A.txt(it.label,it.x,it.y,17);
   }
  A.cat('amati_kanan',700,462,90,{coat:s.coat,acc:s.acc});
  A.txt('Terpilah '+s.placed+'/6'+(s.msg?' · '+s.msg:''),400,42,19);},
 hint(s){const it=s.items.find(i=>!i.done);if(!it)return{x:400,y:200};
  const bin=s.bins.find(b=>b.id===it.id);
  if(!s.drag||s.drag!==it)return{x:it.x,y:it.y,move:true,down:true};
  if(s.drag===it&&Math.hypot(it.x-bin.x,it.y-bin.y)<26)return{x:it.x,y:it.y,move:true,down:false};
  return{x:bin.x,y:bin.y,move:true,down:true};},
 win(s){return s.placed>=6}});

/* 42 Memory Matching — kartu ingatan */
def({id:'m42',no:42,cat:'E',name:'Memory Matching',idName:'Pasangan Memori',subject:'Pengamatan',grade:'SD',
 desc:'Balik kartu dua-dua. Ingat posisinya, temukan semua pasangan!',
 how:'TAP kartu untuk membaliknya. Dua kartu sama = sepasang.',
 q:'Strategi apa yang membantu permainan memori?',explain:'Sebutkan posisi kartu dalam hati; kartu yang sudah terlihat diingat agar pasangan cepat ketemu.',
 init(s,cfg){const syms=['ikan','bintang','apel','balon','bunga','paw'];
  s.deck=shuffled([...syms,...syms],s.r).map(sym=>({sym,up:false,matched:false}));
  s.flip=[];s.seen={};s.matches=0;s.lockT=0;},
 update(s,dt){ if(s.lockT>0)s.lockT-=dt;
  if(s.lockT<=0&&s.flip.length===2){const[a,b]=s.flip;
   if(s.deck[a].sym===s.deck[b].sym){s.deck[a].matched=true;s.deck[b].matched=true;s.matches++;s.score=(s.score||0)+15}
   else{s.deck[a].up=false;s.deck[b].up=false;s.mistakes++}
   s.flip=[];}},
 draw(ctx,s,cfg,A){A.bg('#ffe9f3');
  s.deck.forEach((c,i)=>{const x=170+(i%4)*150,y=140+((i/4)|0)*130;
   A.btn(x,y,124,104,'',()=>{ if(!c.up&&!c.matched&&s.flip.length<2&&s.lockT<=0){c.up=true;s.seen[c.sym]=s.seen[c.sym]||[];s.seen[c.sym].push(i);s.flip.push(i);if(s.flip.length===2)s.lockT=.65} },'#fff4d6',34);
    if(c.up||c.matched)A.icon(c.sym,x,y,60); else A.txt('?',x,y,30);});
  A.cat('mikir',90,430,96,{coat:s.coat,acc:s.acc});
  A.txt('Pasangan '+s.matches+'/6',400,48,20);},
 hint(s){ // memori sempurna dari seen: selalu buka kartu yang belum pernah dilihat
   const seenIdx=new Set();for(const k in s.seen)s.seen[k].forEach(i=>seenIdx.add(i));
   const unmatched=s.deck.map((c,i)=>({c,i})).filter(o=>!o.c.matched&&!o.c.up);
   const pickIdx=o=>({x:170+(o.i%4)*150,y:140+((o.i/4)|0)*130,tap:true});
   if(s.flip.length===1){const first=s.deck[s.flip[0]].sym;
     const seenPos=(s.seen[first]||[]).find(i=>i!==s.flip[0]&&!s.deck[i].matched&&!s.deck[i].up);
     if(seenPos!=null)return pickIdx({i:seenPos});
     const fresh=unmatched.find(o=>!seenIdx.has(o.i));
     if(fresh)return pickIdx(fresh);
     const other=unmatched.find(o=>o.i!==s.flip[0]);
     if(other)return pickIdx(other);}
   const fresh=unmatched.find(o=>!seenIdx.has(o.i));
   if(fresh)return pickIdx(fresh);
   if(unmatched.length)return pickIdx(unmatched[0]);
   return{x:400,y:250};},
 win(s){return s.matches>=6}});

/* 43 Drag and Label — tempel label pada diagram tumbuhan */
def({id:'m43',no:43,cat:'E',name:'Drag and Label',idName:'Tarik & Beri Label',subject:'Biologi',grade:'SD–SMP',
 desc:'Susun tanaman dari bagian-bagiannya.',
 how:'GESER bagian tanaman ke tempatnya.',
 q:'Bagian tanaman mana yang membuat makanan?',explain:'Daun membuat makanan lewat fotosintesis dengan bantuan cahaya matahari.',
 init(s,cfg){s.slots=[{x:335,y:260,id:'daun',filled:false},{x:400,y:125,id:'bunga',filled:false},{x:400,y:390,id:'akar',filled:false},{x:400,y:245,id:'batang',filled:false}];
  const labels=[['Daun','daun'],['Bunga','bunga'],['Akar','akar'],['Batang','batang']];
  const sh=shuffled(labels,s.r);
  s.items=sh.map(([label,id],i)=>({id,label,x:[200,620,230,590][i],y:[150,160,330,320][i],w:100,h:100,hx:[200,620,230,590][i],hy:[150,160,330,320][i],done:false}));
  s.placed=0;},
 update(s,dt,P){dragToSlots(s,P,s.items,s.slots,null);},
 draw(ctx,s,cfg,A){A.bg('#e8f5e9');
  const t=performance.now()/1000,all=s.placed>=4,KEY={daun:'daunhijau',batang:'batang',akar:'akar',bunga:'bunga'},SZ={daun:130,batang:200,akar:130,bunga:105};
  ctx.fillStyle='#a9744f';ctx.fillRect(0,350,800,150);ctx.fillStyle='#57b47e';ctx.fillRect(0,344,800,10);
  if(all){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(660,100,38+Math.sin(t*4)*3,0,7);ctx.fill()}
  s.slots.forEach(sl=>{if(!sl.filled){ctx.globalAlpha=.18;BENDA.draw(ctx,KEY[sl.id],sl.x,sl.y,SZ[sl.id]);ctx.globalAlpha=1}});
  for(const id of ['akar','batang','daun','bunga']){const it=s.items.find(i=>i.id===id),sway=it.done?(id==='akar'?0:Math.sin(t*2+(id==='bunga'?1:0))*(all?.08:.03)):Math.sin(t*3+it.hx)*.06;
   ctx.save();ctx.translate(it.x,it.y);ctx.rotate(sway);BENDA.draw(ctx,KEY[id],0,0,it.done||s.drag===it?SZ[id]:SZ[id]*.75);ctx.restore()}
  A.cat('amati_kanan',90,462,92,{coat:s.coat,acc:s.acc});},
 hint(s){const it=s.items.find(i=>!i.done);if(!it)return{x:400,y:250};
  const sl=s.slots.find(x=>x.id===it.id);
  if(!s.drag||s.drag!==it)return{x:it.x,y:it.y,move:true,down:true};
  if(sl&&s.drag===it&&Math.hypot(it.x-sl.x,it.y-sl.y)<22)return{x:it.x,y:it.y,move:true,down:false};
  return{x:sl.x,y:sl.y,move:true,down:true};},
 win(s){return s.placed>=4}});

const EN=window.CWLOCALE==='en', L=(a,b)=>EN?b:a;
const KUL={};
function kul(ctx,n,x,y,w,a=1){let im=KUL[n];if(!im){im=KUL[n]=new Image();im.src='/assets/kuliner/'+n+'.png'}
 if(!im.complete||!im.naturalWidth||a<=0)return;const h=w*im.naturalHeight/im.naturalWidth;ctx.save();ctx.globalAlpha=Math.min(1,a);ctx.drawImage(im,x-w/2,y-h/2,w,h);ctx.restore()}
function meter(ctx,x,y,w,v,lo,hi){ctx.fillStyle='#3b2a24';ctx.fillRect(x,y,w,14);ctx.fillStyle='#57b47e';ctx.fillRect(x+w*lo,y,w*(hi-lo),14);ctx.fillStyle='#fff';ctx.fillRect(x+w*clamp(v,0,1)-3,y-4,6,22)}
function level(v,lo,hi){return v<lo*.45?[L('Mentah','Raw'),'#8fd3ff']:v<lo?[L('Setengah matang','Half done'),'#ffd23f']:v<=hi?[L('Matang pas','Just right'),'#7fd6a5']:[L('Gosong','Burnt'),'#ff6b6b']}
function puff(ctx,x,y,t,n,c){ctx.fillStyle=c;for(let i=0;i<n;i++){const q=(t*.7+i/n)%1;ctx.globalAlpha=(1-q)*.6;ctx.beginPath();ctx.arc(x+Math.sin(i*5+q*6)*30,y-q*90,5+q*14,0,7);ctx.fill()}ctx.globalAlpha=1}
def({id:'m44',no:44,cat:'E',name:'Fish Grill Quiz',idName:L(L('Pancing & Ikan Bakar','Catch & Grill'),'Catch & Grill'),subject:'Matematika',grade:'SD',
 desc:L(L('Pancing terus bakar.','Catch it, then grill it.'),'Catch it, then grill it.'),
 how:L(L('Pancing, kipas, balik.','Fish, fan, flip.'),'Fish, fan, flip.'),
 q:L(L('Ikan mana yang menunjukkan 7 + 5?','Which fish shows 7 + 5?'),'Which fish shows 7 + 5?'),explain:L(L('Jumlahkan 7 dan 5: 7→8→9→10→11→12. Jawabannya 12.','Add 7 and 5: 7→8→9→10→11→12. The answer is 12.'),'Add 7 and 5: 7→8→9→10→11→12. The answer is 12.'),
 init(s,cfg){s.qs=[{q:'7 + 5 = ?',opts:['11','12','13'],a:'12'},{q:L(L('Ibu kota Indonesia?','Capital of Indonesia?'),'Capital of Indonesia?'),opts:['Bandung','Jakarta','Surabaya'],a:'Jakarta'},{q:L(L('Biru + kuning = warna?','Blue + yellow = ?'),'Blue + yellow = ?'),opts:[L('Ungu','Purple'),L('Hijau','Green'),L('Oranye','Orange')],a:L(L('Hijau','Green'),'Green')}];
  s.round=0;s.hookX=400;s.hold=0;s.msg='';s.grill=false;s.heat=0;s.side=0;s.d=[0,0];s.flip=0;this.make(s);},
 make(s){const q=s.qs[s.round];s.opts=shuffled(q.opts,s.r);s.fishes=s.opts.map((label,i)=>({label,x:200+i*210,y:300+((i%2)*60),ph:i*2.1,caught:false}))},
 update(s,dt,P){if(s.grill){s.flip=Math.max(0,s.flip-dt*3);s.fan=P.down&&P.y>380;
   if(P.down&&P.y>380)s.heat=Math.min(1,s.heat+dt*1.4);else s.heat=Math.max(0,s.heat-dt*.25);
   if(P.downEdge&&P.y<=380){s.side^=1;s.flip=1;window.RASA&&RASA.hiss(3000,.3,.15)}
   s.d[s.side]+=dt*s.heat*.22;if(s.d[s.side]>1){s.d[s.side]=.3;s.mistakes++;s.msg=L('Yah, gosong!','Oh no, burnt!')}
   if(s.d.every(v=>v>=.65&&v<=.9))s.done=true;return}
  if(P.down)s.hookX=clamp(P.x,80,W-80);
  if(P.keys){if(P.keys.left)s.hookX-=340*dt;if(P.keys.right)s.hookX+=340*dt}
  const f=s.fishes.find(f=>f.label===s.qs[s.round].a);
  const near=f&&Math.abs(s.hookX-f.x)<46;
  s.near=!!near;
  if(P.down&&near){s.hold+=dt;if(s.hold>0.9){f.caught=true;s.score=(s.score||0)+18;s.round++;s.hold=0;
    if(s.round<3)this.make(s); else{s.grill=true;s.msg=''}}}
  else s.hold=Math.max(0,s.hold-dt);},
 draw(ctx,s,cfg,A){if(s.grill){A.bg('#2b2440');const t=A.time,v=s.d[s.side];
   ctx.fillStyle='#7a3b22';ctx.fillRect(130,190,540,170);ctx.fillStyle='#24140f';ctx.fillRect(148,202,504,146);
   for(let k=0;k<60;k++){const g=s.heat*(.6+.4*Math.sin(t*6+k*2.3));ctx.fillStyle=`rgb(${60+195*g|0},${25+90*g*g|0},20)`;ctx.beginPath();ctx.arc(165+(k*83)%470,218+(k*47)%115,11,0,7);ctx.fill()}
   ctx.strokeStyle='#b8b8b8';ctx.lineWidth=4;for(let x=170;x<650;x+=34){ctx.beginPath();ctx.moveTo(x,196);ctx.lineTo(x,354);ctx.stroke()}
   ctx.save();ctx.translate(400,265);ctx.scale(1,Math.max(.08,Math.abs(1-s.flip*2)));kul(ctx,'ikan',0,0,390);kul(ctx,'ikanbakar',0,0,390,v/.7);
   if(v>.9){ctx.filter='brightness(.35)';kul(ctx,'ikanbakar',0,0,390,(v-.9)*10);ctx.filter='none'}ctx.restore();
   if(s.heat>.15)puff(ctx,400,210,t,9,'#e8e0d8');
   A.txt(L('Bakar ikannya!','Grill the fish!'),400,52,28,'#fff');
   [0,1].forEach(n=>{A.txt(L('Sisi ','Side ')+(n+1),235+n*330,88,16,'#fff');const sc=Math.min(1,Math.max(.25,s.d[n]/.75));kul(ctx,'torch',235+n*330,120,60*sc);const lv=level(s.d[n],.65,.9);A.txt(lv[0],235+n*330,150,15,lv[1])});
   const Ti=30+Math.min(1,(s.d[0]+s.d[1])/1.3)*33;A.txt(Math.round(Ti)+L('°C   Kalor ','°C   Heat ')+(300*3.5*Math.round(Ti-30)/1000).toFixed(1)+' kJ',400,178,16,'#fff');
   A.txt(s.msg||(v>.9?L('Balik!','Flip it!'):v>.65?L('Wanginya!','Smells great!'):''),400,155,18,'#ffd23f');
   ctx.fillStyle=s.heat>.5?'#ff6b2c':'#c0512f';ctx.fillRect(250,400,300,70);A.txt(L('Tahan buat kipas','Hold to fan'),400,436,22,'#fff');
   A.txt(L('Tap ikan buat balik','Tap the fish to flip'),400,385,16,'#fff');/* kucing mengipas: lengan berputar di bahu, kipas ada di genggaman */
   A.cat('amati_kanan',88,372,150,{coat:s.coat,acc:s.acc});
   const fur={'__abu':'#b9bcc4','__hitam':'#45434a','__krem':'#f3dcb4','__coklat':'#a8744f'}[s.coat]||'#fbf4ea', ang=s.fan?Math.sin(t*15)*.6-.15:Math.sin(t*2)*.06+.25;
   ctx.save();ctx.translate(102,312);ctx.rotate(ang);ctx.lineCap='round';
   const limb=(w,c)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(24,18,50,0);ctx.stroke()};
   limb(21,INK);limb(16,fur);
   ctx.strokeStyle='#8a5a2b';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(52,6);ctx.lineTo(68,-22);ctx.stroke();
   ctx.save();ctx.translate(68,-22);ctx.rotate(.5-(s.fan?Math.cos(t*15)*.35:0));
   ctx.fillStyle='#e9c46a';ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,52,-2.35,-.8);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle='#a9742f';ctx.lineWidth=2;for(let a=-2.2;a<-.85;a+=.27){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*49,Math.sin(a)*49);ctx.stroke()}ctx.restore();
   ctx.fillStyle=fur;ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.arc(52,2,11,0,7);ctx.fill();ctx.stroke();ctx.restore();
   if(s.fan){ctx.strokeStyle='#ffffffaa';ctx.lineWidth=3;for(let i=0;i<5;i++){const q=(t*2.2+i/5)%1,x=165+q*190,y=250+i*20;ctx.globalAlpha=1-q;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+18,y-7,x+38,y);ctx.stroke()}
     for(let i=0;i<14;i++){const q=(t*1.4+i/14)%1;ctx.globalAlpha=1-q;A.circ(200+(i*71)%400+q*40,300-q*130,3*(1-q)+1,i%2?'#ffb020':'#ff6b2c')}ctx.globalAlpha=1}
   return}
  A.bg('#2e7fb8');
  ctx.fillStyle='#1d5f8f';ctx.fillRect(0,420,W,80);
  const q=s.qs[Math.min(2,s.round)];
  A.txt(L('Pertanyaan: ','Question: ')+q.q,400,66,24);
  // jembatan + kucing
  ctx.fillStyle='#8a5a2b';ctx.fillRect(0,150,W,16);
  A.cat('bidik_kanan',s.hookX,166,86,{coat:s.coat,acc:s.acc});
  // tali + kail
  const hookY=200+(s.near?90:40)+(s.hold||0)*40;
  ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(s.hookX,166);ctx.lineTo(s.hookX,hookY);ctx.stroke();
  A.circ(s.hookX,hookY,7,'#ffd23f');
  if(s.hold>0){ctx.fillStyle='#57b47e';ctx.fillRect(s.hookX-24,hookY-16,48*s.hold,8)}
  s.fishes.forEach((f,i)=>{const fx=f.x+Math.sin(A.time*1.3+f.ph)*18,fy=f.y+Math.cos(A.time*1.7+f.ph)*8;f.dx=fx;f.dy=fy;
   ctx.save();ctx.translate(fx,fy);ctx.rotate(Math.sin(A.time*6+f.ph)*.07);if(Math.abs(s.hookX-f.x)<46)ctx.scale(1.12,1.12);kul(ctx,'ikan',0,0,160);ctx.restore();A.txt(f.label,fx+6,fy+4,26,'#fff');
   for(let n=0;n<3;n++){const q=(A.time*.6+n/3+i*.2)%1;ctx.strokeStyle='#ffffff99';ctx.lineWidth=2;ctx.beginPath();ctx.arc(fx-62-Math.sin(q*9)*5,fy-q*60,3+n,0,7);ctx.stroke()}});
  },
 hint(s){if(s.grill){if(s.heat<.6)return{x:400,y:435,down:true};const v=s.d[s.side],o=s.d[s.side^1];if((v>=.7&&o<.65)||v>.88)return{x:400,y:265,tap:true};return{x:400,y:435,down:true}}const f=s.fishes.find(f=>f.label===s.qs[Math.min(2,s.round)].a);return{x:f?(f.dx||f.x):400,y:300,move:true,down:true};},
 win(s){return !!s.done}});

/* 45 Recipe Sequencing — tap bahan berurutan membangun burger */
def({id:'m45',no:45,cat:'E',name:'Recipe Sequencing',idName:'Urutkan Resep',subject:'Keterampilan Hidup',grade:'SD',
 desc:'TAP bahan dari bawah ke atas sesuai resep burger.',
 how:'TAP bahan berikutnya yang benar: roti bawah dulu!',
 q:'Mengapa urutan resep penting?',explain:'Bahan harus diletakkan dari bawah ke atas supaya burger utuh dan tidak berantakan.',
 init(s,cfg){s.order=['Roti bawah','Daging','Keju','Selada','Tomat','Roti atas'];
  s.placed=[];s.step=0;s.msg='Mulai dari roti bawah!';},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');A.ground(430);
  const key=l=>l.toLowerCase().replace(' ',''),now=performance.now();s.drop=s.drop||[];
  ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(370,420,150,20,0,0,7);ctx.fill();ctx.stroke();
  s.placed.forEach((l,i)=>{const t=(now-(s.drop[i]||(s.drop[i]=now)))/1000,y=398-i*23-Math.max(0,.3-t)*700,q=t>.3&&t<.7?Math.sin((t-.3)*24)*(.7-t)*.3:0;
   ctx.save();ctx.translate(370,y);ctx.scale(1+q,1-q);BENDA.draw(ctx,key(l),0,0,i===4?170:200);ctx.restore()});
  A.cat('makan',120,430,104,{coat:s.coat,acc:s.acc});
  [...s.order].reverse().forEach((l,i)=>{const x=560+(i%2)*150,y=150+((i/2)|0)*84,done=s.placed.includes(l),bad=now-(s.bad&&s.bad[l]||0)<400;
   if(!done)BENDA.draw(ctx,key(l),x+(bad?Math.sin(now/25)*9:0),y+Math.sin(now/400+i)*3,112);
   if(!done&&A.tapped(x,y,138,70)){if(l===s.order[s.step]){s.placed.push(l);s.step++;s.score=(s.score||0)+10;window.RASA&&RASA.tone(300+s.step*90,.12,.09)}
     else{s.mistakes++;(s.bad||(s.bad={}))[l]=now;window.RASA&&RASA.tone(120,.15,.1,'square')}}});},
 hint(s){const next=s.order[s.step];const avail=[...s.order].reverse();const i=avail.indexOf(next);
  return{x:560+(i%2)*150,y:150+((i/2)|0)*84,tap:true};},
 win(s){return s.placed.length>=6}});

/* 46 Fraction Cutting — potong lingkaran jadi pecahan target */
def({id:'m46',no:46,cat:'E',name:L(L('Dimsum Mentai','Mentai Dim Sum'),'Mentai Dim Sum'),idName:L(L('Dimsum Mentai','Mentai Dim Sum'),'Mentai Dim Sum'),subject:'IPA & Matematika',grade:'SD–SMP',
 desc:L(L('Kukus, oles, torch, sikat.','Steam, sauce, torch, serve.'),'Steam, sauce, torch, serve.'),
 how:L(L('Tahan, geser, tap.','Hold, swipe, tap.'),'Hold, swipe, tap.'),
 q:L(L('Mengapa saus mentai jadi kecokelatan saat di-torch?','Why does mentai sauce brown under a torch?'),'Why does mentai sauce brown under a torch?'),explain:L(L('Kalor bikin suhu naik, Q = m·c·ΔT. Dimsum ayam matang di 74°C','Heat raises temperature, Q = m·c·ΔT. Chicken dim sum is cooked at 74°C'),'Heat raises temperature, Q = m·c·ΔT. Chicken dim sum is cooked at 74°C'),
   init(s){s.ph=0;s.T=30;s.msg='';s.heating=false;s.p=[0,1,2,3].map(i=>({x:145+i*170,y:275,sauce:0,b:0,pick:false}));s.last=null},
 update(s,dt,P){const R=window.RASA,near=p=>Math.hypot(P.x-p.x,P.y-p.y)<75;
  if(s.ph===0){s.heating=!!P.down;if(P.down){s.T+=dt*18;if(s.T>95){s.T=55;s.mistakes++;s.msg=L('Alot! Ulang.','Too chewy! Again.')}}
    else if(s.T>=74){s.ph=1;s.msg='';R&&R.tone(880,.2,.1)}else s.T=Math.max(30,s.T-dt*6)}
  else if(s.ph===1){if(P.down&&s.last){const m=Math.hypot(P.x-s.last.x,P.y-s.last.y);s.p.forEach(p=>{if(near(p))p.sauce=Math.min(1,p.sauce+m/220)})}
    s.last=P.down?{x:P.x,y:P.y}:null;if(s.p.every(p=>p.sauce>=1)&&!P.down)s.ph=2}
  else if(s.ph===2){s.fire=P.down?{x:P.x,y:P.y}:null;if(P.down)s.p.forEach(p=>{if(near(p)){p.b+=dt*.7;if(p.b>1.35){p.b=0;s.mistakes++;s.msg=L('Gosong! Gerakin torchnya.','Burnt! Keep the torch moving.')}}});
    if(!P.down&&s.p.every(p=>p.b>=.7)){s.ph=3;s.msg=''}}
  else{s.fire=null;if(P.downEdge){s.p.forEach(p=>{if(near(p))p.pick=!p.pick});
    if(P.y>390&&Math.abs(P.x-400)<120){if(s.p.filter(p=>p.pick).length===3){s.done=true;s.score=(s.score||0)+60}else{s.mistakes++;s.msg=L('Hitung lagi!','Count again!')}}}}},
 draw(ctx,s,cfg,A){A.bg('#5b2b33');const t=A.time,cnt=s.p.filter(p=>p.pick).length;
  ctx.fillStyle='#b9824f';ctx.fillRect(45,185,710,180);ctx.fillStyle='#8a5a2b';for(let x=55;x<750;x+=44)ctx.fillRect(x,190,4,170);
  s.p.forEach((p,i)=>{const y=p.y-(p.pick?30:0);kul(ctx,'dimsum',p.x,y,172);kul(ctx,'saus',p.x,y,172,p.sauce);kul(ctx,'toast',p.x,y,172,p.b/.8);kul(ctx,'gosong',p.x,y,172,(p.b-1)*3);
   if(s.ph===0&&s.T>55)puff(ctx,p.x,y-30,t+i*.3,5,'#fff');
   if(s.ph===2){const sc=Math.min(1,Math.max(.25,p.b/.7));kul(ctx,'torch',p.x,380,52*sc);const lv=level(p.b,.7,1);A.txt(lv[0],p.x,408,14,lv[1])}
   if(s.ph===3){const lv=level(p.b,.7,1);A.txt(lv[0],p.x,378,14,lv[1])}
   if(p.pick)A.txt('✓',p.x,y-90,34,'#7fd6a5')});
  A.txt([L('Kukus dulu','Steam first'),L('Oles sausnya','Spread the sauce'),'Torch!',L('Ambil 3/4','Take 3/4')][s.ph],400,52,30,'#fff');
  A.txt(s.msg||(s.ph===3?cnt+'/4':''),400,96,20,'#ffd23f');
  if(s.ph===0){const useLit=(s.T>40)||(s.heating);
   A.txt(Math.round(s.T)+'°C',400,140,34,'#fff');
   kul(ctx,useLit?'kompor':'kompor_off',400,432,420);
   if(s.T>50){const a=Math.min(.55,(s.T-50)/90);ctx.save();ctx.globalAlpha=a;const g=ctx.createRadialGradient(400,420,8,400,420,120);g.addColorStop(0,'rgba(255,150,60,.9)');g.addColorStop(1,'rgba(255,150,60,0)');ctx.fillStyle=g;ctx.fillRect(240,340,320,180);ctx.restore()}
   const dT=Math.round(s.T)-30;A.txt(s.T<50?L('Mentah','Raw'):s.T<74?L('Belum matang','Not cooked yet'):L(L('Matang','Cooked'),'Cooked'),400,174,18,s.T<74?'#ffd23f':'#7fd6a5');
   A.txt(L('Kalor ','Heat ')+(.35*dT).toFixed(1)+' kJ',400,394,18,'#fff');A.txt(L('Tahan, lepas pas matang','Hold, release when cooked'),400,465,18,'#fff')}
  if(s.ph===3){ctx.fillStyle=cnt===3?'#57b47e':'#8d6e63';ctx.fillRect(280,400,240,60);A.txt(L('SAJIKAN','SERVE'),400,431,24,'#fff')}
  if(s.fire){const{x,y}=s.fire;for(let k=0;k<14;k++){const q=(t*3+k/14)%1;ctx.globalAlpha=1-q;A.circ(x+Math.sin(k*9+t*20)*12*q,y-60+q*65,5+12*q,q<.35?'#6fc3ff':q<.7?'#ffd23f':'#ff6b2c')}ctx.globalAlpha=1;ctx.fillStyle='#cfd5da';ctx.fillRect(x-14,y-120,28,55)}
  if(s.ph===2)A.txt(L('Torch asli? Ajak orang dewasa','Real torch? Ask an adult'),400,480,13,'#fff')},
 hint(s){if(s.ph===0)return{x:400,y:432,down:s.T<78};if(s.ph===1){const p=s.p.find(p=>p.sauce<1);return p?{x:p.x+Math.sin(performance.now()/90)*55,y:p.y,move:true,down:true}:{x:400,y:420,down:false}}
  if(s.ph===2){const p=s.p.find(p=>p.b<.75);return p?{x:p.x,y:p.y,move:true,down:true}:{x:400,y:150,down:false}}
  const c=s.p.filter(p=>p.pick).length;return c<3?{x:s.p.find(p=>!p.pick).x,y:275,tap:true}:{x:400,y:430,tap:true}},
 win(s){return !!s.done}});

def({id:'m47',no:47,cat:'E',name:L('Dim Sum Scale','Dim Sum Scale'),idName:L('Timbangan Dimsum','Dim Sum Scale'),subject:'Matematika',grade:'SMP',
 desc:L('Isi nampan kiri sampai seimbang.','Fill the left tray until it balances.'),
 how:L('Seret dimsum ke nampan kiri sampai seimbang.','Drag dim sum onto the left tray until it balances.'),
 q:L('Bila x + 3 = 7, berapa x?','If x + 3 = 7, what is x?'),explain:L('x = 7 − 3 = 4. Seimbang berarti kedua sisi sama berat.','x = 7 − 3 = 4. Balanced means both sides weigh the same.'),
 init(s){s.rounds=[[3,7],[2,9],[5,11]];s.round=0;s.right=0;s.a=0;s.va=0;s.hold=0;s.carry=null},
 spot(s,side,i){const cx=side?590:210,y=270+(side?-1:1)*s.a*190;return{x:cx-96+(i%5)*48+((i/5)|0)*16,y:y-12-((i/5)|0)*30}},
 update(s,dt,P){if(s.round>2)return;const[k,total]=s.rounds[s.round],diff=total-k-s.right;
  const d=Math.min(dt,.03);s.va+=((Math.max(-5,Math.min(5,diff))*.03-s.a)*60-s.va*6)*d;s.a+=s.va*d;
  if(P.downEdge){if(Math.hypot(P.x-400,P.y-432)<60)s.carry={from:0,x:P.x,y:P.y};
    else for(let i=s.right-1;i>=0;i--){const q=this.spot(s,0,k+i);if(Math.hypot(P.x-q.x,P.y-q.y)<32){s.right--;s.carry={from:1,x:P.x,y:P.y};break}}}
  if(s.carry){if(P.down){s.carry.px=P.x;s.carry.py=P.y}
    else{const c=s.carry,x=c.px??c.x,y=c.py??c.y,still=Math.hypot(x-c.x,y-c.y)<15;s.carry=null;
      if(still?!c.from:(x<400&&y<370)){s.right=Math.min(10,s.right+1);window.RASA&&RASA.tone(240+s.right*30,.1,.1)}}}
  s.hold=diff===0&&!s.carry?s.hold+dt:0;
  if(s.hold>1.1){s.round++;s.score=(s.score||0)+20;s.right=0;s.hold=0;window.RASA&&RASA.tone(880,.25,.1)}},
 draw(ctx,s,cfg,A){A.bg('#70401f');kul(ctx,'meja',400,250,880);
  const[k,total]=s.rounds[Math.min(2,s.round)],ly=270+s.a*190,ry=270-s.a*190;
  const brass=(x0,x1)=>{const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#6e4a12');g.addColorStop(.4,'#ffe7a0');g.addColorStop(1,'#8a5f18');return g};
  ctx.fillStyle=brass(378,422);ctx.beginPath();ctx.moveTo(392,122);ctx.lineTo(408,122);ctx.lineTo(424,372);ctx.lineTo(376,372);ctx.fill();
  ctx.beginPath();ctx.ellipse(400,374,66,14,0,0,7);ctx.fill();
  ctx.lineCap='round';ctx.strokeStyle='#5a3b0e';ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(210,ly-150);ctx.lineTo(590,ry-150);ctx.stroke();ctx.strokeStyle='#e3b552';ctx.lineWidth=8;ctx.stroke();
  for(const[x,y]of[[210,ly],[590,ry]]){ctx.strokeStyle='#d9ac4c';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-134,y);ctx.lineTo(x,y-150);ctx.lineTo(x+134,y);ctx.stroke();kul(ctx,'nampan',x,y+6,290)}
  A.circ(400,(ly+ry)/2-150,13,'#e3b552');
  for(const[side,n]of[[0,k+s.right],[1,total]])for(let i=n-1;i>=0;i--){const q=this.spot(s,side,i);kul(ctx,'dimsum',q.x,q.y,58);if(!side&&i>=k){kul(ctx,'saus',q.x,q.y,58);kul(ctx,'toast',q.x,q.y,58)}}
  A.txt('x + '+k+' = '+total,400,58,46,'#fff3d6');
  A.txt(s.hold>0?'x = '+s.right:'x ?',210,ly+62,28,s.hold>0?'#b8f08a':'#ffe7a0');
  kul(ctx,'nampan',400,450,150);for(const[dx,dy]of[[-26,0],[26,2],[0,-14]]){kul(ctx,'dimsum',400+dx,434+dy,60);kul(ctx,'saus',400+dx,434+dy,60)}
  if(s.right===0&&s.round===0)A.txt(L('Seret ke kiri','Drag to the left'),550,440,18,'#fff3d6');
  if(s.carry){const x=s.carry.px??s.carry.x,y=s.carry.py??s.carry.y;kul(ctx,'dimsum',x,y-14,76);kul(ctx,'saus',x,y-14,76);kul(ctx,'toast',x,y-14,76)}
  A.cat('mikir',80,478,100,{coat:s.coat,acc:s.acc})},
 hint(s){const[k,total]=s.rounds[Math.min(2,s.round)],need=total-k;
  if(s.right<need)return{x:400,y:432,tap:true};if(s.right>need){const q=this.spot(s,0,k+s.right-1);return{x:q.x,y:q.y,tap:true}}return{x:400,y:150,down:false}},
 win(s){return s.round>=3}});

/* 48 Timeline Ordering — seret peristiwa ke garis waktu */
def({id:'m48',no:48,cat:'E',name:'Timeline Ordering',idName:'Urutkan Garis Waktu',subject:'Sejarah',grade:'SMP',
 desc:'Seret gambar peristiwa ke urutan tahun yang benar pada garis waktu.',
 how:'GESER gambar ke posisi tahun yang tepat (kiri = paling lama).',
 q:'Peristiwa apa yang paling dulu terjadi?',explain:'Tahun yang lebih kecil berarti lebih dulu; garis waktu diurutkan dari yang terlama ke terbaru.',
 init(s,cfg){s.events=[{y:1945,t:'Kemerdekaan RI'},{y:1969,t:'Manusia ke Bulan'},{y:1998,t:'Reformasi'},{y:2010,t:'Bencana Merapi'}];
  const ordered=s.rounds0=s.events.slice().sort((a,b)=>a.y-b.y);
  s.order=ordered.map(e=>e.t);
  const sh=shuffled(s.order,s.r);while(sh.every((v,i)=>v===s.order[i]))sh.reverse();
  s.items=sh.map((label,i)=>({id:label,label,x:[230,370,510,630][i],y:350,w:120,h:120,hx:[230,370,510,630][i],hy:350,done:false}));
  s.slots=s.order.map((label,i)=>({x:170+i*155,y:135,id:label,filled:false}));
  s.placed=0;},
 update(s,dt,P){dragToSlots(s,P,s.items,s.slots,null);},
 draw(ctx,s,cfg,A){A.bg('#fff4d6');
  A.line(90,190,720,190,'#8a5a2b',5);A.line(90,190,720,190,'#8a5a2b',5);
  const years=[1945,1969,1998,2010];
  const art={'Kemerdekaan RI':'bendera','Manusia ke Bulan':'roket','Reformasi':'gedung','Bencana Merapi':'gunung'},t=A.time;
  s.slots.forEach((sl,i)=>{A.circ(sl.x,190,11,sl.filled?'#57b47e':'#ef476f');A.txt(String(years[i]),sl.x,224,18,'#c0392b')});
  for(const it of s.items){const k=art[it.label],on=it.done;let dy=0,r=0;if(on&&k==='roket')dy=Math.sin(t*5)*5-4;if(k==='bendera')r=Math.sin(t*3)*.05;
   ctx.save();ctx.translate(it.x,it.y+dy);ctx.rotate(r);BENDA.draw(ctx,k,0,0,s.drag===it?118:96);ctx.restore();
   if(on&&(k==='roket'||k==='gunung'))for(let n=0;n<6;n++){const q=(t*1.3+n/6)%1,up=k==='gunung';A.circ(it.x+Math.sin(n*7+q*4)*(up?26:8)*q,up?it.y-18-q*42:it.y+44+q*24,6*(1-q)+1,n%2?'#ffb020':'#ff6b2c')}
   A.txt(it.label,it.x,on?252:it.y+68,13)}
  A.cat('amati_kanan',80,420,90,{coat:s.coat,acc:s.acc});
  },
 hint(s){const it=s.items.find(i=>!i.done);if(!it)return{x:400,y:200};
  const sl=s.slots.find(x=>x.id===it.id);
  if(!s.drag||s.drag!==it)return{x:it.x,y:it.y,move:true,down:true};
  if(sl&&s.drag===it&&Math.hypot(it.x-sl.x,it.y-sl.y)<22)return{x:it.x,y:it.y,move:true,down:false};
  return{x:sl.x,y:sl.y,move:true,down:true};},
 win(s){return s.placed>=4}});

/* 49 Map Treasure Hunt — ikuti petunjuk peta ke harta karun */
def({id:'m49',no:49,cat:'E',name:'Map Treasure Hunt',idName:'Berburu Harta di Peta',subject:'Geografi',grade:'SD–SMP',
 desc:'Baca petunjuk arah dan tap kotak berikutnya sampai kapal kucing sampai ke pulau harta.',
 how:'TAP kotak di sebelah kucing sesuai petunjuk (mis. “2 ke kanan”).',
 q:'Arah mata angin: utara itu ke mana?',explain:'Pada peta umum: utara ke atas, selatan ke bawah, timur ke kanan, barat ke kiri.',
 init(s,cfg){s.rounds=[{steps:[['R',2],['D',1],['R',1]]},{steps:[['U',1],['R',2],['D',2]]}];
  s.round=0;s.stepIdx=0;s.doneSteps=0;s.px=1;s.py=1;s.msg='';this._initRound&&0;},
 roundData(s){return s.rounds[s.round]},
 update(s){},
 draw(ctx,s,cfg,A){A.bg('#bfe8ff');
  const ox=200,oy=142,cw=82;
  for(let y=0;y<4;y++)for(let x=0;x<5;x++){const cx=ox+x*cw,cy=oy+y*cw;
   ctx.fillStyle='#8fd18b';ctx.fillRect(cx-cw/2+3,cy-cw/2+3,cw-6,cw-6);ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.strokeRect(cx-cw/2+3,cy-cw/2+3,cw-6,cw-6)}
  // pohon & harta
  A.icon('pohon',ox+0,oy+0,54);A.icon('berlian',ox+4*cw-0,oy+3*cw,50);
  // kucing di sel saat ini
  A.cat('samping_jalan_kanan',ox+s.px*cw,oy+s.py*cw+cw*.36,72,{coat:s.coat,acc:s.acc});
    const rd=s.rounds[Math.min(1,s.round)];const cur=rd.steps[s.stepIdx];
  const dirName={R:'kanan',L:'kiri',U:'atas',D:'bawah'}[cur[0]];
  A.txt('Petunjuk: '+cur[1]+' kotak ke '+dirName,400,84,19);
  // tombol tap sel: klik sel tetangga yang benar
  const targets={R:[s.px+1,s.py],L:[s.px-1,s.py],U:[s.px,s.py-1],D:[s.px,s.py+1]}[cur[0]];
  [[targets[0],targets[1]]].forEach(([tx,ty])=>{const cx=ox+tx*cw,cy=oy+ty*cw;
   ctx.strokeStyle='#ef476f';ctx.lineWidth=4;ctx.setLineDash([6,5]);ctx.strokeRect(cx-cw/2+5,cy-cw/2+5,cw-10,cw-10);ctx.setLineDash([]);
   A.btn(cx,cy,cw-8,cw-8,'',()=>{ s.px=tx;s.py=ty;s.score=(s.score||0)+8;cur[1]--;
     if(cur[1]<=0){s.stepIdx++;if(s.stepIdx>=rd.steps.length){s.round=2;s.stepIdx=0;s.msg='Sampai di harta karun!'}
       else s.msg='Bagus! Petunjuk berikutnya.'} },'#ffffff00',1);});
  A.txt(s.msg||'Ikuti petunjuknya',400,46,18);},
 hint(s){const rd=s.rounds[Math.min(1,s.round)];const cur=rd.steps[s.stepIdx];if(!cur)return{x:400,y:250};
  const ox=200,oy=142,cw=82;const t={R:[s.px+1,s.py],L:[s.px-1,s.py],U:[s.px,s.py-1],D:[s.px,s.py+1]}[cur[0]];
  return{x:ox+t[0]*cw,y:oy+t[1]*cw,tap:true};},
 win(s){return s.round>=2}});

/* 50 Random Challenge Wheel — roda tantangan acak */
def({id:'m50',no:50,cat:'E',name:'Random Challenge Wheel',idName:'Roda Tantangan Acak',subject:'Umum',grade:'SD–SMA',
 desc:'Putar roda, jawab soal kategori yang terpilih!',
 how:'TAP PUTAR, tunggu berhenti, TAP jawaban benar.',
 q:'Planet terbesar di tata surya?',explain:'Jupiter terbesar — Jupiter sangat besar sehingga semua planet lain bisa muat di dalamnya.',
 init(s,cfg){s.spin=0;s.vel=0;s.spinning=false;s.result=null;s.round=0;s.shown=null;s.msg='Putar rodanya!';
  s.bank=[{c:'Matematika',q:'9 × 3 = ?',opts:['21','27','36'],a:'27'},
   {c:'Sains',q:'Planet terbesar?',opts:['Mars','Jupiter','Venus'],a:'Jupiter'},
   {c:'Bahasa',q:'Sinonim “senang”?',opts:['Sedih','Gembira','Marah'],a:'Gembira'},
   {c:'Sejarah',q:'Kemerdekaan RI tahun?',opts:['1945','1950','1969'],a:'1945'}];},
 update(s,dt){if(s.spinning){s.spin+=s.vel*dt;s.vel*=Math.pow(.25,dt);
   if(s.vel<.25){s.spinning=false;const cats=['Matematika','Sains','Bahasa','Sejarah'];const idx=((Math.floor((s.spin%(Math.PI*2))/(Math.PI/2))%4)+4)%4;
     s.result=cats[idx];const pool=s.bank.filter(q=>q.c===s.result);s.shown=pool[(s.r()*pool.length)|0];s.opts=shuffled(s.shown.opts,s.r);s.msg='Kategori: '+s.result+'! Jawab soalnya.'}}},
 draw(ctx,s,cfg,A){A.bg('#ffe9f3');
  const cx=230,cy=250,R=130;
  const cols=['#ff8fa8','#ffd23f','#7fd6a5','#4dd0e1'];const labels=['Mat','#IPA','Bhs','Sej'];
  const cats=['Matematika','Sains','Bahasa','Sejarah'];
  for(let i=0;i<4;i++){const a0=s.spin+i*Math.PI/2,a1=a0+Math.PI/2;
   ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0,a1);ctx.closePath();ctx.fillStyle=cols[i];ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.stroke();
   const am=(a0+a1)/2;A.txt(labels[i],cx+Math.cos(am)*R*.62,cy+Math.sin(am)*R*.62,17,'#fff');}
  A.circ(cx,cy,26,'#fff');A.txt('★',cx,cy,22,'#ef476f');
  ctx.fillStyle='#ef476f';ctx.beginPath();ctx.moveTo(cx-14,cy-R-16);ctx.lineTo(cx+14,cy-R-16);ctx.lineTo(cx,cy-R+8);ctx.closePath();ctx.fill();
  if(s.shown&&!s.spinning){A.txt(s.shown.q,590,116,23);
   s.opts.forEach((o,i)=>{const y=230+i*62;A.btn(590,y,300,50,o,()=>{
     if(o===s.shown.a){s.round=1;s.score=(s.score||0)+18;s.shown=null;s.msg='Benar! Kategori terjawab!'}
     else{s.mistakes++;s.msg='Bukan itu. Coba lagi ya!'} },'#fff4d6',19)});}
  else A.txt(s.spinning?'Berputar…':'TAP PUTAR untuk mulai',590,250,18);
  A.btn(590,404,240,56,'PUTAR',()=>{if(!s.spinning&&!s.shown){s.spinning=true;s.vel=9+s.r()*5}},'#ef476f',19);
  A.cat('joget',230,452,96,{coat:s.coat,acc:s.acc});
  A.txt(s.msg,400,44,19);},
 hint(s){if(s.shown&&!s.spinning){const i=s.opts.indexOf(s.shown.a);return{x:590,y:230+i*62,tap:true}}
  if(!s.spinning)return{x:590,y:404,tap:true};return{x:400,y:250};},
 win(s){return s.round>=1}});

window.CW50={mechanics:MECHS,byId:id=>MECHS.find(m=>m.id===id),cats:CATDEF,coats:COATS,coatNames:COATNAMES,accs:ACCS,accNames:ACCNAMES};
window.CW50_CORE={stepFrame,MECHS,makeA,drawCat,W,H};
/* ============================================================
   INTEGRASI CWACT — alur sama seperti games.js:
   menu SD/SMP/SMA -> kartu pelajaran -> mini-game di kanvas CWACT,
   bg mengikuti bg adegan (scene), kucing memakai pose + varian folder spr.
   Setiap mekanik didaftarkan ke window.CWGAMES sebagai 'cw01'..'cw50'.
   ============================================================ */
(function registerCWACT(){
  if(typeof window==='undefined'||typeof document==='undefined')return;
  const Acur=window.CWACT; if(!Acur||!window.CWGAMES)return;
  function adapterFor(mech){
    const key='cw'+String(mech.no).padStart(2,'0');
    return {
      help:{play:mech.how},
      _key:key,
      init(cfg){
        const st=Acur.s; if(!st)return;
        cfg=cfg||{};
        const lv=cfg.lv||'SD'; const diff=cfg.diff||(lv==='SMA'?3:lv==='SMP'?2:1);
        const seed=((cfg.variant||0)*31+mech.no*131+diff*17+7)>>>0||7;
        const r=RNG(seed*2654435761>>>0||seed+1);
        const s50={coat:seed%COATS.length,acc:ACCS[seed%ACCS.length],score:0,mistakes:0,msg:'',r};
        const cfg2={seed,diff,time:0,bg:cfg.bg||'#bfe8ff',title:cfg.title||mech.idName,lv,obj:cfg.obj||mech.idName};
        mech.init(s50,cfg2);
        s50.coat=seed%COATS.length; s50.acc=ACCS[seed%ACCS.length];
        st.cw50={mech,s50,cfg:cfg2,P:{x:400,y:250,down:false,tap:null,keys:{},_pd:false,tapUsed:false,_bg:cfg.bg||null},tapQ:[],done:false,lastMsg:''};
        st.p='play';
      },
      _cur(){return Acur.s&&Acur.s.cw50},
      _map(nx,ny){const cw=Acur.W||800,ch=Acur.H||500;const sc=Math.min(cw/800,ch/500);const ox=(cw-800*sc)/2,oy=(ch-500*sc)/2;
        return{x:clamp((nx*cw-ox)/sc,0,800),y:clamp((ny*ch-oy)/sc,0,500)}},
      press(){const c=this._cur();if(c)c.P.down=true},
      release(){const c=this._cur();if(c)c.P.down=false},
      tap(x,side,y){const c=this._cur();if(!c)return;const p=this._map(x,y);c.P.x=p.x;c.P.y=p.y;c.P.down=true;c.tapQ.push(p)},
      drag(nx,ny){const c=this._cur();if(!c)return;const p=this._map(nx,ny);c.P.x=p.x;c.P.y=p.y;c.P.down=true},
      up(dt){
        const c=this._cur(); if(!c||!Acur.s||Acur.s.p!='play')return;
        const P=c.P;
        P.tapUsed=false;
        P.downEdge=P.down&&!P._pd; P.upEdge=!P.down&&P._pd; P._pd=P.down;
        P.tap=c.tapQ.length?c.tapQ[0]:null;
        if(P.tap){P.x=P.tap.x;P.y=P.tap.y}
        const A50=makeA(Acur.X,P,Acur.T);
        if(c.mech.update)c.mech.update(c.s50,dt,P,A50);
        if(c.s50.over==='lose'&&!c.done){
          Acur.say('Pelan-pelan — lanjut lagi ya',6);
          const coat=c.s50.coat,acc=c.s50.acc,score=c.s50.score||0;
          c.mech.init(c.s50,c.cfg); c.s50.coat=coat;c.s50.acc=acc;c.s50.score=score;c.s50.mistakes=0;c.s50.over=null;
        }
        if(c.s50.msg&&c.s50.msg!==c.lastMsg){c.lastMsg=c.s50.msg; try{Acur.say(c.s50.msg,0)}catch(e){}}
      },
      draw(){
        const c=this._cur(); if(!c)return;
        const ctx=Acur.X,P=c.P;
        const cw=Acur.W||800,ch=Acur.H||500;
        const sc=Math.min(cw/800,ch/500),ox=(cw-800*sc)/2,oy=(ch-500*sc)/2;
        ctx.save();
        // tanpa zoom kamera: gambar & zona tap selaras
        const Gc=Acur.G||ch*.77;
        // environment FULL-CANVAS persis bg() lama (ukuran sama seperti game ubi) — bukan letterbox polos
        const env=Acur.getEnv?Acur.getEnv():null;
        drawEnv(ctx,cw,ch,Gc,Acur.T,c.cfg&&c.cfg.bg||'#bfe8ff',{
          weather:(env&&env.weather)||'clear',pxOff:(env&&env.pxOff)||0,
          rainAlpha:(env&&env.rain)||0,stormAlpha:(env&&env.storm)||0,windAlpha:(env&&env.wind)||0,
          bgId:Acur.getBg?Acur.getBg():null});
        ctx.translate(ox,oy);ctx.scale(sc,sc);
        P.tapUsed=false;
        P.tap=c.tapQ.length?c.tapQ[0]:null;
        if(P.tap){P.x=P.tap.x;P.y=P.tap.y}
        const A50=makeA(ctx,P,Acur.T);
        // Setelah MENANG: jangan gambar mekanik/kucing lagi di belakang popup pelajaran (popup harus bersih)
        if(!c.done&&Acur.s.p=='play'){ try{c.mech.draw(ctx,c.s50,c.cfg,A50)}catch(e){} }
        ctx.restore();
        if(P.tap){c.tapQ.shift();P.tap=null}
        if(!c.done&&!Acur.s.fresh&&Acur.s.p=='play'&&c.mech.win&&c.mech.win(c.s50)){
          c.done=true;
          const first=c.mech.explain?c.mech.explain.split('.')[0]+'.':'Tantangan selesai!';
          try{Acur.win('Hebat! '+first)}catch(e){}
        }
      }
    };
  }
  for(const mech of MECHS){ try{window.CWGAMES['cw'+String(mech.no).padStart(2,'0')]=adapterFor(mech)}catch(e){} }
  window.CW50.adapters=true;
  /* Teruskan diff/time guru dari payload level ke cfg adapter. */
  try{
    const prevPick=window.CWpick;
    window.CWpick=i=>{
      const a=window.CW500_ACTIVE;
      const r=prevPick?prevPick(i):null;
      // Judul level HARUS sama dengan isinya: payload Lab 50 yang aktif selalu dimenangkan untuk scene-nya,
      // tidak peduli jalur masuknya (menu/peta/challenge) — tidak jatuh ke tebakan judul adegan.
      if(a&&a.scene===i&&a.g&&String(a.g).indexOf('cw')===0){
        if(r&&r.game===a.g){ r.cfg.diff=a.diff; r.cfg.time=a.time||0; return r; }
        return {game:a.g,key:a.key||'benda',cfg:{title:a.title,obj:a.o,answer:a.ans,key:a.key||'',variant:a.variant,target:a.target,bg:a.bg,color:a.color,lv:a.lv,diff:a.diff,time:a.time||0}};
      }
      if(r&&a&&r.game&&String(r.game).indexOf('cw')===0){ r.cfg.diff=a.diff; r.cfg.time=a.time||0; }
      return r;
    };
  }catch(e){}

  /* Level Lab 50 digabung ke DB SD/SMP/SMA di menu.js (slot [9] = payload ini).
     games500.js CWpick meneruskan payload -> CWGAMES['cwXX'] -> adapter di atas. */
  try{
    const Sarr=(typeof S!=='undefined'&&Array.isArray(S))?S:[];
    const FORCED=new Set([4,5,8,10,64,65,70,71,72,73,76,77]); // kunci FORCE_GAME di pick() action.js
    const poolFor=lv=>{let pool=Sarr.map((s,i)=>i).filter(i=>(((Sarr[i].ls||{}).lv===lv)&&!Sarr[i].end&&!Sarr[i].tap&&!Sarr[i].demo&&!FORCED.has(i))); // hindari adegan yg mendahului CWpick
      if(lv==='GEOMETRI')pool=Sarr.map((s,i)=>i).filter(i=>i>=50&&i<=61&&Sarr[i]&&!Sarr[i].end);
      if(!pool.length)pool=Sarr.map((s,i)=>i).filter(i=>!Sarr[i].end&&!Sarr[i].tap&&!Sarr[i].demo&&!FORCED.has(i));
      return pool.length?pool:[0]};
    const PAL50=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68','#ff8fa8','#45b36b'];
    const teacher=(()=>{try{return JSON.parse(localStorage.getItem('cw50_teacher_v1')||'{}')}catch(e){return{}}})();
    const levels=[];
    const pools={SD:poolFor('SD'),SMP:poolFor('SMP'),SMA:poolFor('SMA')};
    const STOP50=new Set('untuk,dengan,adalah,yang,dan,dari,ini,itu,pada,oleh,sebagai,karena,sebuah,bisa,juga,lebih,sampai,ketika,saat,agar,tidak,sudah,akan,dalam,atas,bawah,antara,hanya,saja,lagi,baru,main,demi'.split(','));
    const _cnt50={};
    const sceneText50=i=>{const sc=Sarr[i]||{},ls=sc.ls||{};return ((sc.cap||'')+' '+(ls.h||'')+' '+(ls.t||'')+' '+(ls.sj||'')).toLowerCase()};
    const pickScene50=(m,seq,pool)=>{const lt=((m.idName||'')+' '+(m.desc||'')+' '+(m.how||'')+' '+(m.explain||'')+' '+(m.subject||'')+' '+(m.q||'')).toLowerCase();const words=lt.split(/[^a-z]+/).filter(w=>w.length>3&&!STOP50.has(w));const off=(seq*7)%pool.length;let best=-1,bestSc=-1e9;
     for(let k=0;k<pool.length;k++){const i=pool[(off+k)%pool.length],st=sceneText50(i);let sc2=-(_cnt50[i]||0)*3;for(const w of words)if(st.includes(w))sc2++;if(sc2>bestSc){bestSc=sc2;best=i;if(sc2>=6)break}}
     if(best<0)best=pool[off];_cnt50[best]=(_cnt50[best]||0)+1;return best};
    let seq=0;
    for(const lv of ['SD','SMP','SMA']){
      MECHS.forEach(m=>{
        seq++;
        const t=teacher[m.id]||{};
        const scene=pickScene50(m,seq,pools[lv]);
        // Format kartu pelajaran LAMA (lesson()): a=jawaban PENDEK (heading), i=inti ilmu (body),
        // c=kalimat contoh, sj=rumus/subjek, s=aman. Heading panjang/dobel = ketutup kucing popup.
        const sentences=(m.explain||m.desc||'').split('. ').map(x=>x.replace(/\.$/,''));
        levels.push({
          id:'cw'+String(m.no).padStart(2,'0'),lv,
          title:'Lab 50 · '+(t.title||m.idName)+' ('+lv+')',
          q:t.q||m.q||('Apa inti permainan '+(m.idName)+' ini?'),
          a:'Berhasil!',w:'Belum tepat — baca kartunya, coba lagi ya.',
          sj:t.subject||m.subject,i:m.explain||m.desc,
          c:(sentences[1]||sentences[0]||m.how)+'.',s:'Simulasi ini aman. Jangan tiru percobaan berbahaya di rumah tanpa guru.',
          g:'cw'+String(m.no).padStart(2,'0'),o:m.idName,ans:m.idName,key:'',
          scene,variant:9000+m.no*131+(lv==='SMA'?300:lv==='SMP'?200:100),
          target:.7,bg:(Sarr[scene]&&Sarr[scene].bg)||'#bfe8ff',color:PAL50[m.no%PAL50.length],
          diff:t.diff||(lv==='SMA'?3:lv==='SMP'?2:1),time:t.time||0
        });
      });
    }
    window.CW50LEVELS=levels;
  }catch(e){/* level lama tetap aman bila S belum ada */}
})();

})();
