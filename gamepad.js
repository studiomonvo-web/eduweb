/* Mode gamepad hidup: benda sesuai eksperimen (es MELELEH, balon pecah, dst), kucing berakting, tombol terkunci sebelum siap. */
(()=>{
const SEL='#snd,#playBtn,#geoBtn,#fsBtn,#prev,#next';
/* ---------- 1. tombol terkunci (abu-abu gradien) sampai semuanya siap ---------- */
const st=document.createElement('style');
st.textContent=`body.kunci :is(${SEL}){pointer-events:none!important;cursor:not-allowed!important;filter:grayscale(1) brightness(.9);opacity:.85}
body.kunci :is(#snd,#playBtn,#geoBtn,#fsBtn){position:relative}
body.kunci :is(#snd,#playBtn,#geoBtn,#fsBtn)::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,#f2f2f2,#8a8a8a 60%,#5d5d5d);mix-blend-mode:multiply;opacity:.9;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
#snd{--m:url(assets/btn_snd.png)}#playBtn{--m:url(assets/btn_playBtn.png)}#geoBtn{--m:url(assets/btn_geoBtn.png)}#fsBtn{--m:url(assets/btn_fsBtn.png)}
#game{z-index:5}#game.on{background:linear-gradient(var(--gb,#bfe8ff) 0 68%,#8fce8b 68% 69.5%,#7fc57b 69.5%)!important}body:has(#game.on) :is(#stage,#lpl){visibility:hidden}:is(#snd,#playBtn,#geoBtn,#fsBtn){z-index:30}
.gfx{position:absolute;pointer-events:none;z-index:30}
.gth{position:absolute;width:54px;height:54px;left:-6px;top:-6px;pointer-events:none;transform-origin:50% 65%;user-select:none}`;
document.head.append(st);
document.body.classList.add('kunci');
const lock=()=>document.body.classList.contains('kunci');
['pointerdown','pointerup','click','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,e=>{
 if(!lock())return;const b=e.target.closest&&e.target.closest(SEL);if(b||(ev=='keydown'&&(e.key==' '||e.key=='Enter')&&document.activeElement&&document.activeElement.matches&&document.activeElement.matches(SEL))){e.preventDefault();e.stopImmediatePropagation()}},true));
const imgs=['Face_Walk','Face_Hold','Body_Throw','Arm','Cat_05_Run_Right','Cat_09_Walk','Cat_07_Wave','btn_snd','btn_playBtn','btn_geoBtn','btn_fsBtn'].map(n=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src='assets/'+n+'.png'}));
Promise.all([new Promise(r=>document.readyState=='complete'?r():addEventListener('load',r)),document.fonts?document.fonts.ready:0,...imgs]).then(()=>setTimeout(()=>{
 document.body.classList.remove('kunci');document.querySelectorAll(SEL).forEach(b=>b.removeAttribute('aria-disabled'))},900));
document.querySelectorAll(SEL).forEach(b=>b.setAttribute('aria-disabled','true'));

/* ---------- 2. tema benda per eksperimen ---------- */
const TH={
 es:{ic:'ic_es',w:'PRANG!',col:['#dff6ff','#9ed8f5','#fff','#7fc3e8'],melt:1,trail:'#8fd3f4'},
 lilin:{ic:'ic_lilin',w:'CRAK!',col:['#fff1cf','#e8a13a','#ffd23f'],trail:'#ffd9a8'},
 balon:{ic:'ic_balon',w:'DOR!',col:['#ef476f','#ff8fa8','#d9345c','#ffc1d0'],pulse:1},
 soda:{ic:'ic_soda',w:'PSSSH!',col:['#7fdcf5','#1f6f9e','#ffd23f','#e9fbff'],trail:'#e9fbff'},
 telur:{ic:'ic_telur',w:'CEPLOK!',col:['#fffdf6','#ffd23f','#f29b00','#d9bd94'],trail:'#ffe27a'},
 ubi:{ic:'ic_ubi',w:'PANAS!',col:['#ff8a3d','#b0513a','#ffd23f'],trail:'#fff'},
 bola:{ic:'ic_bola',w:'TAK!',col:['#ff9a7a','#b92f45','#fff1dc'],spin:1},
 payung:{ic:'ic_payung',w:'WUSSS!',col:['#ff5d6c','#ffd1d6','#7a4a2b'],spin:1},
 buku:{ic:'ic_buku',w:'BRUK!',col:['#2f86d6','#fff6dc','#ffd23f'],spin:1},
 sepeda:{ic:'ic_sepeda',w:'GUBRAK!',col:['#ef476f','#8d8a96','#fff'],spin:1},
 tangga:{ic:'ic_tangga',w:'BRAK!',col:['#a9825c','#8a6a4a','#c79a6b'],spin:1},
 pesawat:{ic:'ic_pesawat',w:'WUSH!',col:['#fff','#c5d6e4','#e9f1f7'],spin:1}};
const themeNow=()=>{let c='';try{c=(S[cur].cap||'').toLowerCase()}catch(e){}
 const k=[['es batu','es'],['mencair','es'],['lilin','lilin'],['balon','balon'],['soda','soda'],['telur','telur'],['ubi','ubi'],['bola','bola'],['payung','payung'],['buku','buku'],['sepeda','sepeda'],['tangga','tangga'],['pesawat','pesawat']].find(([w])=>c.includes(w));return k?TH[k[1]]:null};
const rnd=(a,b)=>a+Math.random()*(b-a);
const fx=(css,html='')=>{const d=document.createElement('div');d.className='gfx';d.style.cssText+=css;d.innerHTML=html;gameEl.appendChild(d);return d};
function shatter(x,y,th){const col=th?th.col:['#ef476f','#ff8fa8','#d9345c'];
 for(let i=0;i<18;i++){const s=rnd(8,17),d=fx(`left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${col[i%col.length]};clip-path:polygon(0 100%,100% 30%,30% 0);filter:drop-shadow(0 0 1.5px #4a3b36)`);
  const a=rnd(-3.1,0),v=rnd(90,260),dx=Math.cos(a)*v,dy=Math.sin(a)*v,r=rnd(-540,540),g=rnd(150,260);
  d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx*.55}px,${dy*.55-20}px) rotate(${r*.5}deg)`,opacity:1,offset:.4},{transform:`translate(${dx}px,${dy+g}px) rotate(${r}deg)`,opacity:0}],{duration:rnd(700,1200),easing:'cubic-bezier(.2,.6,.5,1)'}).onfinish=()=>d.remove()}
 const ring=fx(`left:${x-8}px;top:${y-8}px;width:16px;height:16px;border:5px solid #fff;border-radius:50%`);ring.animate([{transform:'scale(1)',opacity:.95},{transform:'scale(9)',opacity:0}],{duration:420,easing:'ease-out'}).onfinish=()=>ring.remove();
 gameEl.animate([{transform:'translate(0,0)'},{transform:'translate(-9px,5px)'},{transform:'translate(8px,-6px)'},{transform:'translate(-5px,-3px)'},{transform:'translate(0,0)'}],{duration:320});
 if(th&&th.w){const wx=Math.min(Math.max(x,70),Math.max(140,gameEl.clientWidth-70));const w=fx(`left:${wx}px;top:${Math.max(34,y-30)}px;font:800 26px 'Baloo 2',system-ui;color:#fff;-webkit-text-stroke:5px #4a3b36;paint-order:stroke fill;white-space:nowrap;margin-left:-50px`,th.w);w.animate([{transform:'scale(.3) rotate(-8deg)',opacity:0},{transform:'scale(1.25) rotate(4deg)',opacity:1,offset:.25},{transform:'scale(1) translateY(-34px)',opacity:0}],{duration:900}).onfinish=()=>w.remove()}}
function puddle(x,y,s=1){const p=fx(`left:${x-24*s}px;top:${y-4}px;width:${48*s}px;height:${14*s}px;border-radius:50%;background:radial-gradient(#cdeeff,#8fd3f4);border:3px solid #5aa9cf;opacity:.9`);
 p.animate([{transform:'scale(.2)',opacity:.95},{transform:'scale(1)',opacity:.9,offset:.2},{transform:'scale(1.05)',opacity:0}],{duration:3200}).onfinish=()=>p.remove()}
function puff(x,y,c,r=7){const p=fx(`left:${x-r}px;top:${y-r}px;width:${r*2}px;height:${r*2}px;border-radius:50%;background:${c};opacity:.8`);
 p.animate([{transform:'translate(0,0) scale(.6)',opacity:.8},{transform:`translate(${rnd(-14,14)}px,${rnd(-46,-18)}px) scale(1.6)`,opacity:0}],{duration:rnd(450,800)}).onfinish=()=>p.remove()}

/* ---------- 3. hook loop ---------- */
const _g=gLoop;let lastN=0,lpx=0,lpy=0,tick=0,kb=0,kbDir=1,prevScore=0,prevSpd=0,skid=0;
gLoop=function(now){
 const dt=Math.min(.05,(now-(lastN||now))/1000);lastN=now;
 const hz=items.filter(i=>i.kind=='haz'),sc0=gScore;
 hz.forEach(h=>h.pre=[h.x,h.y]);
 _g(now);
 if(!gameOn)return;
 const th=themeNow();try{gameEl.style.setProperty('--gb',S[cur].bg)}catch(e){}
 // benda bertema: ganti ikon, bereaksi
 items.forEach(it=>{if(it.kind!='haz')return;
  if(th&&!it.th){it.th={life:1,pvx:it.vx,sq:0,t:rnd(0,6),ph:rnd(0,6),dr:0};it.el.innerHTML=`<img class="gth" src="assets/${th.ic}.png" alt="">`}
  const T=it.th;if(!T)return;T.t+=dt;
  if(Math.sign(it.vx)!=Math.sign(T.pvx)||(it.y<=70||it.y>=gameEl.clientHeight-30)){if(Math.abs(T.sq)<.05)T.sq=.35}T.pvx=it.vx;T.sq*=Math.pow(.004,dt);
  // menjauh pelan dari kucing (reaktif)
  const dx=it.x-px,dy=it.y-py,d=Math.hypot(dx,dy);if(d<130&&d>1){it.vx+=dx/d*90*dt;it.vy+=dy/d*90*dt;const sp=Math.hypot(it.vx,it.vy);if(sp>95){it.vx*=95/sp;it.vy*=95/sp}}
  let s=1,r=Math.sin(T.t*5+T.ph)*6;
  if(th.melt){T.life-=dt*.055;s=.38+.62*T.life;T.dr+=dt;if(T.dr>.28){T.dr=0;puff(it.x+20,it.y+34,th.trail,4);if(Math.random()<.5)puddle(it.x+20,it.y+44,.5+T.life*.5)}
   if(T.life<.18){puddle(it.x+20,it.y+40,1.3);puff(it.x+20,it.y+20,'#fff',9);it.el.remove();items=items.filter(x=>x!==it);spawn('haz');return}}
  if(th.pulse)s=1+Math.sin(T.t*4)*.08+Math.max(0,.5-d/260)*.2;
  if(th.spin)r=T.t*140%360;
  if(th.trail&&!th.melt&&Math.random()<dt*5)puff(it.x+20,it.y+10,th.trail,5);
  it.el.firstChild.style.transform=`rotate(${r}deg) scale(${(s*(1+T.sq)).toFixed(3)},${(s*(1-T.sq)).toFixed(3)})`});
 // tabrakan (item hilang dari daftar tapi bukan karena meleleh) -> pecah!
 hz.forEach(h=>{if(!items.includes(h)&&h.th&&h.th.life>=.18||(!items.includes(h)&&!h.th)){const x=h.pre[0]+20,y=h.pre[1]+20;shatter(x,y,th);kb=.55;kbDir=Math.sign(px-x)||1;dizzyUntil=performance.now()+950;petT=0}});
 if(gScore<prevScore)prevScore=gScore;if(gScore>prevScore){petT=performance.now();prevScore=gScore}
 // kucing berakting
 const vx=(px-lpx)/(dt||.016),vy=(py-lpy)/(dt||.016),spd=Math.hypot(vx,vy)/330;lpx=px;lpy=py;
 if(prevSpd>.6&&spd<.1)skid=.25;prevSpd=spd;skid=Math.max(0,skid-dt);
 if(spd>.4){tick+=dt;if(tick>.11){tick=0;puff(px,py-4,'#fff6dc',6)}}
 let hop=0,rot=Math.max(-1,Math.min(1,vx/330))*9*face,sx=1,sy=1;
 if(spd>.1){hop=-Math.abs(Math.sin(now/70))*8*spd;sx=1+Math.sin(now/70)*.03;sy=1-Math.sin(now/70)*.04}
 if(skid>0){sx=1+skid*.5;sy=1-skid*.4}
 if(kb>0){kb-=dt;px+=kbDir*420*(kb/.55)*dt;hop-=Math.sin((1-kb/.55)*Math.PI)*44;rot=-kbDir*face*(1-kb/.55)*28;sx=1-.15*(kb/.55);sy=1+.12*(kb/.55)}
 const pa=(performance.now()-petT)/1000,pk=pa<.6?Math.sin(Math.min(1,pa/.6)*Math.PI):0,dz=performance.now()<dizzyUntil?Math.sin(now/38)*13:0;
 gCat.style.transform=`translate(-50%,-100%) translateY(${(hop-pk*26).toFixed(1)}px) scaleX(${face}) rotate(${(rot+dz).toFixed(1)}deg) scale(${(sx*(1+pk*.12)).toFixed(3)},${(sy*(1-pk*.06)).toFixed(3)})`;
};
gameEl.addEventListener('pointerdown',e=>{if(!gameOn||e.target.closest('#joy,button'))return;const r=gameEl.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 const h=items.find(i=>i.kind=='haz'&&Math.hypot(i.x+20-x,i.y+20-y)<48);if(!h)return;
 shatter(h.x+20,h.y+20,themeNow());h.el.remove();items=items.filter(i=>i!==h);spawn('haz');gScore++;tapTX=null;e.stopImmediatePropagation()},true);
const _s=startGame;startGame=function(){prevScore=0;kb=0;lastN=0;_s()};
})();
