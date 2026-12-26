/* ukur badan kucing di dalam PNG supaya semua gambar tampil setinggi sama */
window.CWFIT=(()=>{const M=new Map();return(im,t)=>{let m=M.get(im.src);if(!m){m={f:1,b:1};try{const n=96,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,n,n);const d=x.getImageData(0,0,n,n).data;let a=n,z=0;for(let y=0;y<n;y++)for(let i=0;i<n;i++)if(d[(y*n+i)*4+3]>40){a=Math.min(a,y);z=y+1}if(z>a)m={f:(z-a)/n,b:z/n}}catch(e){}M.set(im.src,m)}return{h:t/m.f,b:m.b}}})();
/* Kucing 2,5D interaktif untuk semua game. Hanya efek; layout & desain tidak diubah. */
(()=>{
const EN=/\/en(\/|$)/.test(location.pathname),RE=/Cat_|\/spr\//i;
const calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches;
const now=()=>performance.now(),cl=(v,m)=>Math.max(-m,Math.min(m,v));
let px=innerWidth/2,py=innerHeight/2,held=null,prev=now(),bond=0,inHook=false;
try{bond=+localStorage.getItem('cwBond')||0}catch(e){}
const act=new Map(),imgs=new Set(),fx=[];
const get=k=>{let a=act.get(k);if(!a)act.set(k,a={x:0,y:0,vx:0,vy:0,s:0,vs:0,j:0,vj:0,f:0,n:0,pet:0,box:null,seen:0});return a};
const cv=document.createElement('canvas'),g=cv.getContext('2d');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99998';
const buzz=(ms,p)=>{try{navigator.vibrate&&navigator.userActivation?.hasBeenActive&&navigator.vibrate(ms);for(const q of navigator.getGamepads())q?.vibrationActuator?.playEffect('dual-rumble',{duration:ms*3,strongMagnitude:p,weakMagnitude:p})}catch(e){}};
const burst=(x,y,ch,n)=>{return;for(let i=0;i<n&&fx.length<80;i++)fx.push({x,y,vx:(Math.random()-.5)*220,vy:-80-Math.random()*180,t:1,ch,z:13+Math.random()*13})};
const say=(x,y,t)=>0&&fx.push({x,y,vx:0,vy:-35,t:1.4,ch:t,z:17,txt:1});
function react(a,x,y){
 const k=a.n++%4;bond++;try{localStorage.setItem('cwBond',bond)}catch(e){}
 a.vs+=5;
 if(k==1)a.vj+=430; if(k==2)a.vj+=300; if(k==3)a.vx+=(Math.random()<.5?-1:1)*420;
 burst(x,y,['✦','♥','★','♪'][k],7);buzz(25,.4);window.CWMEOW?.();
 if(bond%5==0){say(x,y-40,(EN?'Friendship Lv ':'Akrab Lv ')+(bond/5+1));burst(x,y,'★',18);buzz(80,1)}
}
function step(a,dt){
 const h=held&&held.a===a,R=v=>130*Math.tanh(v/150),tx=h?R(px-held.x):0,ty=h?R(py-held.y):0,K=h?480:170,C=h?26:7;
 a.vx+=((tx-a.x)*K-a.vx*C)*dt;a.x+=a.vx*dt;a.vy+=((ty-a.y)*K-a.vy*C)*dt;a.y+=a.vy*dt;
 a.g=(a.g||0)+((h?1:0)-(a.g||0))*Math.min(1,dt*(h?18:7));
 if(h)a.up=1;else if(a.up&&a.g<.12){a.up=0;window.CWSFX?.('thud');window.ACT?.canvas?.animate([{translate:'0 0'},{translate:'0 5px'},{translate:'0 -3px'},{translate:'0 0'}],{duration:180});buzz(22,.6);const b=a.box;if(b)burst((b.l+b.r)/2,b.b,'•',8)}
 a.vs+=(-a.s*220-a.vs*12)*dt;a.s=cl(a.s+a.vs*dt,.3);
 a.vj-=1300*dt;a.j+=a.vj*dt;if(a.j<0){if(a.vj<-200){a.vs+=3;buzz(10,.2)}a.j=0;a.vj=0}
 a.f=Math.max(0,a.f-dt*1.7);
}
/* hasil: geser, loncat, miring mengikuti kursor, gepeng-melar, putar 2,5D */
function pose(a,cx,cy){
 const b=Math.sin(now()/380)*.012,lean=cl((px-cx)/innerWidth*14,6);
 const turn=a.f?Math.cos((1-a.f)*6.283):1, st=cl(a.s,.06);
 const G=a.g||0,z=1+.12*G;return{dx:a.x,dy:a.y-a.j-18*G,r:lean+a.x*.1+cl(a.vx*.02,16),sx:z,sy:z};
}
const inBox=(b,x,y)=>b&&x>b.l&&x<b.r&&y>b.t&&y<b.b;
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;if(calm())return;
 const area=a=>(a.box.r-a.box.l)*(a.box.b-a.box.t),a=[...act.values()].filter(a=>now()-a.seen<200&&inBox(a.box,px,py)).sort((m,n)=>area(m)-area(n))[0];
 if(a){held={a,x:px,y:py};react(a,px,py);window.CWSFX?.('grab')}},true);
addEventListener('pointermove',e=>{const d=Math.hypot(e.clientX-px,e.clientY-py);px=e.clientX;py=e.clientY;if(calm())return;
 for(const[,a]of act)if(now()-a.seen<200&&inBox(a.box,px,py)){a.pet+=d;a.vx+=cl(e.movementX||0,30)*5;if(a.pet>220){a.pet=0;a.vs+=1.5;burst(px,py,'♥',3);say(px,py-30,'prrr~');buzz(15,.2)}}},true);
for(const ev of['pointerup','pointercancel','blur'])addEventListener(ev,()=>held=null,true);
/* kucing di kanvas */
function canvasCat(X,key,x,y,w,h,draw){
 const c=X.canvas,R=c.getBoundingClientRect();if(!R.width||calm())return draw();
 const m=X.getTransform(),P=new DOMPoint(x,y).matrixTransform(m),k=R.width/c.width;
 const sx=R.left+P.x*k,sy=R.top+P.y*k,hh=h*Math.hypot(m.c,m.d)*k,ww=w*Math.hypot(m.a,m.b)*k;
 const a=get(key);a.seen=now();a.box={l:sx-ww/2,r:sx+ww/2,t:sy-hh,b:sy};
 const p=pose(a,sx,sy),u=1/(Math.hypot(m.a,m.b)*k||1),q=1/(1+(a.j+(a.g||0)*40)/90);
 X.save();X.fillStyle='rgba(30,15,50,.2)';X.beginPath();X.ellipse(x-cl((px-sx)/40,9),y,w*.34*q,w*.07*q,0,0,6.283);X.fill();
 X.translate(x+p.dx*u,y+p.dy*u);X.rotate(p.r*Math.PI/180);X.scale(p.sx,p.sy);X.translate(-x,-y);
 try{return draw()}finally{X.restore()}
}
const H0=window.CWHIDUP;
if(H0)window.CWHIDUP=(X,x,y,draw)=>canvasCat(X,'act'+Math.round(x/160),x,y,150,190,()=>{inHook=true;try{return H0(X,x,y,draw)}finally{inHook=false}});
const D0=CanvasRenderingContext2D.prototype.drawImage;
const lock=(X,im,r)=>{const n=r.length==8,sw=n?r[2]:im.naturalWidth||im.width,sh=n?r[3]:im.naturalHeight||im.height,[x,y,w,h]=n?r.slice(4):[r[0],r[1],r[2]??sw,r[3]??sh];
 const m=X.getTransform(),q=Math.hypot(m.a,m.b)*w/(Math.hypot(m.c,m.d)*h)/(im.ar||sw/sh),k=Math.sqrt(q);
 if(!(Math.abs(q-1)>.005))return D0.call(X,im,...r);
 X.save();X.translate(x+w/2,y+h);X.scale(1/k,k);X.translate(-x-w/2,-y-h);D0.call(X,im,...r);X.restore()};
CanvasRenderingContext2D.prototype.drawImage=function(im,...r){
 const src=im&&im.src;
 if(src&&RE.test(src)&&this.canvas.isConnected){
  const[x,y,w,h]=r.length==8?r.slice(4):[r[0],r[1],r[2]??im.width,r[3]??im.height];
  if(inHook||h<40)return lock(this,im,r);
  return canvasCat(this,src.replace(/\/\d+\.png.*/,'')+Math.round(x/120),x+w/2,y+h,w,h,()=>lock(this,im,r));
 }
 if(inHook||!src||!(RE.test(src)||/assets\/(?!bg)/.test(src))||!this.canvas.isConnected)return D0.call(this,im,...r);
 const[x,y,w,h]=r.length==8?r.slice(4):[r[0],r[1],r[2]??im.width,r[3]??im.height];
 if(h<40||(!RE.test(src)&&(h>this.canvas.height*.6||w>this.canvas.width*.7)))return D0.call(this,im,...r);
 return canvasCat(this,src.replace(/\/\d+\.png.*/,'')+Math.round(x/120),x+w/2,y+h,w,h,()=>D0.call(this,im,...r));
};
/* kucing berupa gambar HTML */
const scan=()=>{document.querySelectorAll('img').forEach(i=>{if(RE.test(i.src))imgs.add(i)});for(const i of imgs)if(!i.isConnected){imgs.delete(i);act.delete(i)}};
setInterval(scan,600);
function frame(t){
 const dt=Math.min(.033,Math.max(0,(t-prev)/1000));prev=t;
 for(const i of imgs){
  const R=i.getBoundingClientRect();
  if(calm()||R.height<60||R.bottom<0||R.top>innerHeight){i.style.translate=i.style.rotate=i.style.scale='';continue}
  const a=get(i);a.seen=t;a.box={l:R.left,r:R.right,t:R.top,b:R.bottom};
  const p=pose(a,R.left+R.width/2,R.top+R.height/2);
  i.style.translate=p.dx+'px '+p.dy+'px';i.style.rotate=p.r+'deg';i.style.scale=p.sx+' '+p.sy;
 }
 for(const[k,a]of act){step(a,dt);if(t-a.seen>5000)act.delete(k)}
 const d=devicePixelRatio||1;if(cv.width!=innerWidth*d||cv.height!=innerHeight*d){cv.width=innerWidth*d;cv.height=innerHeight*d}
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,innerWidth,innerHeight);g.textAlign='center';
 for(let i=fx.length;i--;){const o=fx[i];o.t-=dt;if(o.t<=0){fx.splice(i,1);continue}
  if(!o.txt)o.vy+=380*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;g.globalAlpha=Math.min(1,o.t*2);g.font=`bold ${o.z}px system-ui`;
  g.lineWidth=4;g.strokeStyle='#3a2b45';g.strokeText(o.ch,o.x,o.y);g.fillStyle=o.ch=='♥'?'#ff6b95':'#ffd23f';g.fillText(o.ch,o.x,o.y)}
 g.globalAlpha=1;requestAnimationFrame(frame);
}
const start=()=>{const X=window.ACT&&ACT.canvas&&ACT.canvas.getContext('2d');if(X)delete X.drawImage;document.body.appendChild(cv);scan();requestAnimationFrame(frame)};
document.body?start():addEventListener('DOMContentLoaded',start);
})();

/* ===== Lapisan 2: dunia & objek reaktif, seret-lepas coding ===== */
(()=>{
const calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,m)=>Math.max(-m,Math.min(m,v));
const cv=document.createElement('canvas'),g=cv.getContext('2d');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99997';
let d=null,trail=[],rings=[],stars=[],sk=0,vs=0,lv=0,st=null,prev=performance.now(),combo=0,last=0,word=null;
let theme=0;const boom=(x,y,n)=>{return;rings.push({x,y,t:0});const th=theme++%5;for(let i=0;i<n&&stars.length<90;i++){const a=Math.random()*6.28,s=80+Math.random()*260;stars.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-120,t:1,c:['#ffd23f','#ff6b95','#4dd0e1','#7fd6a5'][i%4],r:3+Math.random()*5,th,a:Math.random()*6})}};
addEventListener('pointerdown',e=>{if(calm())return;const t=performance.now();combo=t-last<700?combo+1:1;last=t;
 d={x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,h:t};boom(d.x,d.y,6+Math.min(12,combo));
 if(0)word={t:1,s:'COMBO x'+combo,x:d.x,y:d.y-50};
 e.target.closest?.('button,.th,.cw-block')?.animate([{scale:'.86 .8'},{scale:'1.1 1.14'},{scale:'1'}],{duration:280})},true);
addEventListener('pointermove',e=>{if(!d)return;vs+=cl(e.clientX-d.cx,40)*.0006;d.cx=e.clientX;d.cy=e.clientY;0},{capture:true,passive:true});
for(const ev of['pointerup','pointercancel'])addEventListener(ev,()=>{if(d&&Math.hypot(d.cx-d.x,d.cy-d.y)>50){boom(d.cx,d.cy,26);window.CWSFX?.('snap');vs-=cl(d.cx-d.x,200)*.0004}d=null},true);
/* kamera 2,5D: seluruh adegan kanvas ikut miring saat ditarik */
const G=window.CWGF;
if(G){const pre=G.pre;G.pre=function(X,s,W,H){const r=pre.apply(this,arguments);if(!calm()&&Math.abs(sk)>.001){X.translate(W/2,H*.8);X.transform(1,0,sk,1,0,0);X.translate(-W/2,-H*.8)}return r}}
function frame(t){
 const dt=Math.min(.033,Math.max(0,(t-prev)/1000));prev=t;vs+=(-sk*150-vs*10)*dt;sk=cl(sk+vs*dt,.035);
 const s=window.ACT&&ACT.s;
 if(s!==st){if(s&&!calm())ACT.canvas.animate([{clipPath:'circle(0% at 50% 55%)',scale:'1.12'},{clipPath:'circle(120% at 50% 55%)',scale:'1'}],{duration:520,easing:'cubic-bezier(.3,.7,.2,1)'});st=s;lv=s?.v||0}else if(s&&(s.v||0)>lv+.001){const R=ACT.canvas.getBoundingClientRect();
  if(Math.floor(s.v*4)>Math.floor(lv*4)&&R.width){ACT.canvas.animate([{scale:'1'},{scale:'1.045',offset:.3},{scale:'1'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});0&&{t:1.2,s:['Bagus!','Mantap!','Keren!','Sempurna!'][Math.min(3,Math.floor(s.v*4)-1)],x:R.left+R.width/2,y:R.top+R.height*.3}}lv=s.v}
 else if(s)lv=s.v||0;
 const q=devicePixelRatio||1;if(cv.width!=innerWidth*q||cv.height!=innerHeight*q){cv.width=innerWidth*q;cv.height=innerHeight*q}
 g.setTransform(q,0,0,q,0,0);g.clearRect(0,0,innerWidth,innerHeight);g.lineCap='round';
 const line=(a,b,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()};
 for(let i=1;i<trail.length;i++)line(trail[i-1],trail[i],`rgba(255,255,255,${trail[i].t*2})`,trail[i].t*30);
 trail=trail.filter(o=>(o.t-=dt)>0);
 if(d){const o={x:d.cx,y:d.cy},len=Math.hypot(d.cx-d.x,d.cy-d.y),h=Math.min(1,(t-d.h)/1200);
  const T=Math.min(1,len/260),k=len/28|0;
  if(k!==d.k){if(d.k!==undefined){window.CWSFX?.('tick',T);try{navigator.vibrate&&navigator.vibrate(5+T*12)}catch(e){}}d.k=k}
  if(len>20){const sag=(1-T)*40,w=Math.sin(t/25)*T*T*5,mx=(d.x+o.x)/2+w,my=(d.y+o.y)/2+sag+w;
   for(const[c,l]of[['#3a2b45aa',13-T*6],[`hsl(${48-T*48} 100% 62%)`,8-T*4]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(d.x,d.y);g.quadraticCurveTo(mx,my,o.x,o.y);g.stroke()}
   g.fillStyle='#fff';g.beginPath();g.arc(d.x,d.y,7,0,6.283);g.fill()}
  const sq=Math.max(0,1-(t-d.h)/160);g.fillStyle='#ffffff55';for(let n=0;n<4;n++){const an=-2.5+n*.62,rr=25+sq*22;g.beginPath();g.arc(d.cx+Math.cos(an)*rr,d.cy+Math.sin(an)*rr,7,0,6.283);g.fill()}
  g.strokeStyle='#ffd23fbb';g.lineWidth=5;g.beginPath();g.arc(d.cx,d.cy,34,-1.57,-1.57+h*6.283);g.stroke()}
 for(const o of rings){o.t+=dt*2.2;g.strokeStyle=`rgba(255,255,255,${Math.max(0,1-o.t)*.8})`;g.lineWidth=5*(1-o.t)+1;g.beginPath();g.ellipse(o.x,o.y,10+o.t*80,(10+o.t*80)*.45,0,0,6.283);g.stroke()}
 rings=rings.filter(o=>o.t<1);
 for(const o of stars){o.t-=dt*1.4;o.vy+=600*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;g.fillStyle=o.c;g.globalAlpha=Math.max(0,o.t);o.a+=dt*7;
  if(o.th==0){g.beginPath();g.arc(o.x,o.y,o.r,0,6.283);g.fill()}
  else if(o.th==1){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillRect(-o.r,-o.r*.5,o.r*2.4,o.r);g.restore()}
  else if(o.th==2){g.strokeStyle=o.c;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,o.r*1.6,0,6.283);g.stroke()}
  else{g.font=o.r*4+'px system-ui';g.textAlign='center';g.fillText(o.th==3?'★':'♥',o.x,o.y)}}
 stars=stars.filter(o=>o.t>0);g.globalAlpha=1;
 if(word&&(word.t-=dt)>0){g.font=`900 ${26+Math.max(0,word.t-.8)*40}px system-ui`;g.textAlign='center';g.lineWidth=6;g.strokeStyle='#3a2b45';g.strokeText(word.s,word.x,word.y);g.fillStyle='#ffd23f';g.fillText(word.s,word.x,word.y)}
 requestAnimationFrame(frame)}
const go=()=>{document.body.appendChild(cv);requestAnimationFrame(frame)};document.body?go():addEventListener('DOMContentLoaded',go);
/* seret-lepas teka-teki coding */
window.CWDRAG=(root,box,prog,max,render,busy)=>{
 box.style.touchAction='none';root.querySelectorAll('.cw-dir').forEach(b=>b.style.touchAction='none');
 root.addEventListener('pointerdown',e=>{const src=e.target.closest('.cw-dir,.cw-block');if(!src||busy())return;
  const sx=e.clientX,sy=e.clientY,from=src.classList.contains('cw-block')?+src.dataset.i:-1;let gh=null;
  const mv=m=>{if(!gh){if(Math.hypot(m.clientX-sx,m.clientY-sy)<7)return;gh=src.cloneNode(true);
     gh.style.cssText+=`;position:fixed;left:0;top:0;margin:0;width:${src.offsetWidth}px;pointer-events:none;z-index:99990;will-change:transform`;(src.closest('.cw-coding')||root).appendChild(gh)}
    gh.style.transform='none';const o=gh.getBoundingClientRect();gh.style.transform=`translate3d(${m.clientX-o.left-o.width/2}px,${m.clientY-o.top-o.height/2}px,0) rotate(${cl((m.clientX-sx)/12,10)}deg) scale(1.15)`};
  const up=m=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!gh)return;gh.remove();
    const kill=c=>{c.stopPropagation();c.preventDefault()};addEventListener('click',kill,{capture:true,once:true});setTimeout(()=>removeEventListener('click',kill,true),60);
    if(m.type=='pointercancel')return;const R=box.getBoundingClientRect(),over=m.clientX>R.left-20&&m.clientX<R.right+20&&m.clientY>R.top-30&&m.clientY<R.bottom+30;
    let at=[...box.querySelectorAll('.cw-block')].findIndex(b=>{const r=b.getBoundingClientRect();return m.clientY<r.bottom&&m.clientX<r.left+r.width/2});if(at<0)at=prog.length;
    if(from>=0){const[it]=prog.splice(from,1);if(over)prog.splice(at>from?at-1:at,0,it)}else if(over&&prog.length<max)prog.splice(at,0,{d:src.dataset.d,n:1});
    render();boom(m.clientX,m.clientY,10)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)})};
})();

window.CWSFX=(()=>{let A;const N=[523,587,659,784,880];return(type,v=0)=>{if(window.CWMute||window.__focusMode||!navigator.userActivation?.hasBeenActive)return;try{A=A||new(window.AudioContext||window.webkitAudioContext)();A.resume();
 const [f,to,d,w,vol]={grab:[N[Math.random()*5|0],1.9,.09,'sine',.12],tick:[180+v*700,1.1,.035,'triangle',.07],snap:[760,.25,.22,'sawtooth',.07],thud:[150,.4,.14,'sine',.2]}[type];
 const o=A.createOscillator(),q=A.createGain(),t=A.currentTime;o.type=w;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*to,t+d);q.gain.setValueAtTime(vol,t);q.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(q).connect(A.destination);o.start(t);o.stop(t+d)}catch(e){}}})();

(()=>{const s=document.createElement('style');s.textContent=`html body #home#home{width:38px!important;height:38px!important;min-width:38px!important;min-height:38px!important;padding:0!important;border-radius:50%!important;top:calc(2px + env(safe-area-inset-top,0px))!important;left:8px!important}
html body #home .in{display:flex!important;align-items:center;justify-content:center;width:100%;height:100%;padding:0!important;font-size:0!important}
html body #home .in::after{content:'';width:21px;height:21px;background:#fff;-webkit-mask:var(--h) center/contain no-repeat;mask:var(--h) center/contain no-repeat;--h:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3 2 12h3v9h5v-6h4v6h5v-9h3z'/%3E%3C/svg%3E")}`;
document.head.appendChild(s)})();
/* paksa bentuk ikon: style lama lebih spesifik */
setInterval(()=>{const h=document.getElementById('home');if(!h)return;const i=h.querySelector('.in');
 const put=(el,o)=>{for(const k in o)if(el.style.getPropertyValue(k)!==o[k])el.style.setProperty(k,o[k],'important')};
 put(h,{width:'38px',height:'38px','min-width':'38px','min-height':'38px',padding:'0px','border-radius':'50%',top:'2px',left:'8px'});
 if(i){put(i,{'font-size':'0px',padding:'0px',width:'100%',height:'100%',display:'flex','align-items':'center','justify-content':'center'});if(!h.ariaLabel)h.ariaLabel='Menu'}},300);
/* skor bintang digeser supaya tidak tertimpa ikon rumah */
(()=>{const s=document.createElement('style');s.textContent='html body #gScore#gScore{display:inline-block;translate:48px 0}';document.head.appendChild(s)})();
