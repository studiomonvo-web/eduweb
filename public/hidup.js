/* "Nyawa" untuk semua game kanvas: kucing bernapas & bereaksi, kupu-kupu, debu cahaya, sentuhan, pesta menang. Layout tetap. */
(()=>{
const G0=window.CWGF;if(!G0)return;
let px=.5,py=.5,hop=0,cur=null,won=false,T=0,prev=0,rip=[],conf=[],fly={x:0,y:0,vx:0,vy:0};
const calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches;
window.CWHOP=()=>Math.sin(hop*Math.PI)*22;
/* tombol glossy ala game: hanya yang punya latar, ikon gambar cukup diberi bayangan */
document.head.insertAdjacentHTML('beforeend','<style>button{filter:saturate(1.12) drop-shadow(0 3px 0 #0003)}button:active{translate:0 3px;filter:brightness(1.08)}button.cwg{box-shadow:inset 0 11px 9px -5px #ffffffb0,inset 0 -7px 8px -3px #0004,0 4px 0 #0003!important;text-shadow:0 1px 2px #0005}</style>');
setInterval(()=>document.querySelectorAll('button:not(.cwg)').forEach(b=>{const k=getComputedStyle(b);if(k.backgroundImage.includes('gradient')||!/rgba\(.*, 0\)|transparent/.test(k.backgroundColor))b.classList.add('cwg')}),900);
window.CWHIDUP=(X,x,y,draw)=>{if(calm())return draw();
 const W=X.canvas.width,t=performance.now()/1000,m=X.getTransform(),sx=(m.a*x+m.c*y+m.e)/W;
 const b=Math.sin(t*2.6)*.018,j=Math.sin(hop*Math.PI),joy=won?Math.abs(Math.sin(t*7))*26:0;
 X.save();X.translate(x,y-j*22-joy);X.rotate(Math.max(-.05,Math.min(.05,(px-sx)*.1)));X.scale(1-b-j*.05,1+b+j*.08);X.translate(-x,-y);
 try{return draw()}finally{X.restore()}};
addEventListener('pointerdown',e=>{const c=window.ACT&&ACT.canvas;if(!c||e.target!==c)return;const r=c.getBoundingClientRect();
 /* Hop hanya sekali per landing: jangan reset hop kalau masih di udara */
 if(hop<0.15){hop=1}
 rip.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,t:0})},true);
addEventListener('pointermove',e=>{const c=window.ACT&&ACT.canvas;if(!c)return;const r=c.getBoundingClientRect();if(r.width){px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height}},true);
window.CWGF={pre:G0.pre,
 post(X,s,W,H){G0.post(X,s,W,H);const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;T+=dt;hop=Math.max(0,hop-dt*3);
  if(s!==cur){cur=s;won=false;conf=[];rip=[];fly={x:W*.85,y:H*.3,vx:0,vy:0}}
  if(calm())return;
  X.save();X.setTransform(X.canvas.width/W,0,0,X.canvas.width/W,0,0);
  if(s.p=='done'&&!won){won=true;for(let i=0;i<90;i++)conf.push({x:W/2,y:H*.45,vx:(Math.random()-.5)*520,vy:-150-Math.random()*380,z:.4+Math.random()*1.2,a:Math.random()*6,c:['#ff5d7a','#ffd23f','#3ecf8e','#3ba7ff','#a675ff'][i%5]})}
  if(s.p!='done')won=false;
  /* debu cahaya, tiga lapis kedalaman */
  for(let i=0;i<24;i++){const z=1+i%3,x=((i*137+T*7*z+(px-.5)*-14*z)%W+W)%W,y=(i*89+Math.sin(T*.6+i)*18)%(H*.85);X.fillStyle=`rgba(255,250,215,${.16+.14*Math.sin(T*2+i)})`;X.beginPath();X.arc(x,y,z*1.1,0,6.283);X.fill()}
  /* kupu-kupu: terbang sendiri, penasaran mendekati jari */
  const near=rip.length>0,tx=near?px*W:W*(.5+.4*Math.sin(T*.31)),ty=near?py*H-40:H*(.3+.14*Math.sin(T*.83));
  fly.vx+=((tx-fly.x)*1.6-fly.vx*1.4)*dt;fly.vy+=((ty-fly.y)*1.6-fly.vy*1.4)*dt;fly.x+=fly.vx*dt;fly.y+=fly.vy*dt+Math.sin(T*9)*.6;
  const f=Math.abs(Math.sin(T*16))*.85+.15;X.save();X.translate(fly.x,fly.y);X.rotate(Math.max(-.5,Math.min(.5,fly.vx*.004)));
  for(const d of[-1,1]){X.fillStyle='#ff9f43';X.beginPath();X.ellipse(d*8*f,-4,8*f,9,d*.5,0,6.283);X.fill();X.fillStyle='#ffd23f';X.beginPath();X.ellipse(d*6*f,5,5.5*f,6,-d*.5,0,6.283);X.fill()}
  X.fillStyle='#4a3326';X.beginPath();X.ellipse(0,0,2,10,0,0,6.283);X.fill();X.restore();
  for(const o of rip){o.t+=dt;for(const k of[0,.12]){const q=(o.t-k)*2;if(q>0&&q<1){X.strokeStyle=`rgba(255,255,255,${1-q})`;X.lineWidth=4*(1-q)+1;X.beginPath();X.ellipse(o.x*W,o.y*H,8+q*46,(8+q*46)*.55,0,0,6.283);X.stroke()}}}
  rip=rip.filter(o=>o.t<.8);
  for(const o of conf){o.vy+=420*dt;o.vx*=1-dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=dt*8;X.save();X.translate(o.x,o.y);X.rotate(o.a*.4);X.scale(o.z,o.z*Math.abs(Math.cos(o.a)));X.fillStyle=o.c;X.fillRect(-6,-4,12,8);X.restore()}
  conf=conf.filter(o=>o.y<H+20);X.restore()}};
})();
