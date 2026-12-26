/* Rasa sentuh untuk semua game: bunyi, getar, jejak jari. Tanpa teks, tanpa ubah layout. */
(()=>{let ac,nz,held=null,trail=[],prev=0;
const off=()=>window.CWACT&&CWACT.isMute&&CWACT.isMute(),calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches;
const audio=()=>{if(off())return null;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
const env=(a,node,v,d)=>{const g=a.createGain();g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);node.connect(g);g.connect(a.destination);node.start();node.stop(a.currentTime+d)};
const tone=(f,d=.07,v=.05,type='triangle')=>{const a=audio();if(!a)return;const o=a.createOscillator();o.type=type;o.frequency.value=f;env(a,o,v,d)};
const hiss=(f=5000,d=.08,v=.05)=>{const a=audio();if(!a)return;if(!nz){nz=a.createBuffer(1,a.sampleRate*.3,a.sampleRate);const c=nz.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const s=a.createBufferSource(),q=a.createBiquadFilter();s.buffer=nz;q.type='bandpass';q.frequency.value=f;s.connect(q);const g=a.createGain();g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);q.connect(g);g.connect(a.destination);s.start();s.stop(a.currentTime+d)};
const buzz=n=>{try{!calm()&&navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
window.RASA={tone,hiss,buzz,calm};
/* benda (gambar) yang disentuh ikut membal; serpihannya mengambil warna benda itu */
let tp=null,crumbs=[];
const spot=e=>{const c=e.target,r=c.getBoundingClientRect();return{c,x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height}};
const shed=(e,n)=>{if(calm()||e.target.tagName!=='CANVAS')return;try{const p=spot(e),g=p.c.getContext('2d');if(!g)return;const q=g.getImageData(p.x|0,p.y|0,1,1).data;if(!q[3])return;
 for(let i=0;i<n&&crumbs.length<120;i++){const a=Math.random()*7,v=60+Math.random()*170,k=.75+Math.random()*.5;crumbs.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-150,a,w:Math.random()*14-7,r:3+Math.random()*4,l:.35+Math.random()*.35,c:`rgb(${q[0]*k|0},${q[1]*k|0},${q[2]*k|0})`})}}catch(err){}};
addEventListener('pointerdown',e=>{if(!e.target.closest)return;if(e.target.tagName==='CANVAS'){tp={...spot(e),t:performance.now()};shed(e,9)}else if(e.target.closest('button,[role=button]')){tone(659,.06,.05);setTimeout(()=>tone(988,.09,.05),70);buzz(6)}},true);
let moved=0;addEventListener('pointermove',e=>{if(!e.buttons||e.target.tagName!=='CANVAS')return;tp={...spot(e),t:performance.now()};moved+=Math.abs(e.movementX)+Math.abs(e.movementY);if(moved>26){moved=0;shed(e,3)}},true);
window.RASA.draw=(X,orig,im,a)=>{const plain=()=>orig.apply(X,[im,...a]);if(!tp||tp.c!==X.canvas||calm())return plain();const age=(performance.now()-tp.t)/1000;if(age>.5)return plain();
 const [x0,y0,w,h]=a.length===8?a.slice(4):a.length===4?a:[a[0],a[1],im.width,im.height],m=X.getTransform(),q=m.inverse().transformPoint({x:tp.x,y:tp.y});
 if(q.x<Math.min(x0,x0+w)||q.x>Math.max(x0,x0+w)||q.y<Math.min(y0,y0+h)||q.y>Math.max(y0,y0+h)||Math.abs(w*h*(m.a*m.d-m.b*m.c))>X.canvas.width*X.canvas.height*.2)return plain();
 const k=Math.sin(age*32)*(1-age*2)*.11,cx=x0+w/2,by=y0+h;X.save();X.translate(cx,by);X.scale(1+k,1-k);X.translate(-cx,-by);plain();X.restore()};
const C=document.createElement('canvas'),x=C.getContext('2d');C.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8999';document.body.appendChild(C);
const size=()=>{C.width=innerWidth;C.height=innerHeight};size();addEventListener('resize',size);
const inGame=e=>window.ACT&&ACT.s&&e.target===ACT.canvas,own=()=>ACT.s&&ACT.s.m&&ACT.s.m.rasa;
addEventListener('pointerdown',e=>{if(!inGame(e))return;held={x:e.clientX,y:e.clientY,run:0};tone(190,.09,.07,'sine');buzz(8)},true);
addEventListener('pointermove',e=>{if(!held)return;const step=Math.hypot(e.clientX-held.x,e.clientY-held.y);held.x=e.clientX;held.y=e.clientY;held.run+=step;
 if(!calm())trail.push({x:e.clientX,y:e.clientY,l:.28});if(held.run>34){held.run=0;if(!own()){tone(320+(1-e.clientY/innerHeight)*420,.04,.025);buzz(3)}}},true);
const up=()=>{if(held){tone(420,.06,.035,'sine');held=null}};addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
(function loop(n){const dt=Math.min(.05,(n-prev)/1000||0);prev=n;requestAnimationFrame(loop);x.clearRect(0,0,C.width,C.height);trail=trail.filter(t=>(t.l-=dt)>0);crumbs=crumbs.filter(q=>(q.l-=dt)>0);for(const q of crumbs){q.vy+=800*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.w*dt;x.fillStyle=q.c;x.globalAlpha=Math.min(1,q.l*4);x.beginPath();x.ellipse(q.x,q.y,q.r,q.r*.55,q.a,0,7);x.fill()}x.globalAlpha=1;
 for(const t of trail){x.beginPath();x.arc(t.x,t.y,t.l*26,0,7);x.fillStyle=`rgba(255,255,255,${t.l*1.6})`;x.fill()}})(0);
/* Backsound playful untuk game anak: melodi pentatonik lembut yang loop. */
let _musicOn=false,_musicTimer=null,_musicIdx=0;
const _musicNotes=[523,659,784,659,523,587,659,523,587,659,784,880,784,659,587,523,659,784,880,784,659,523,587,523];
function _startMusic(){if(_musicOn)return;_musicOn=true;_musicIdx=0;
 const step=()=>{if(!_musicOn)return;
  if(!off()){const a=audio();if(a){const f=_musicNotes[_musicIdx%_musicNotes.length];if(f>0)tone(f,0.18,0.03,'sine')}}
  _musicIdx++;_musicTimer=setTimeout(step,210)};
 step();}
function _stopMusic(){_musicOn=false;if(_musicTimer){clearTimeout(_musicTimer);_musicTimer=null}}
addEventListener('pointerdown',()=>{if(!_musicOn)_startMusic()},{once:true});
window.RASA.startMusic=_startMusic;window.RASA.stopMusic=_stopMusic;
})();
