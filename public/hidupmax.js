/* Lapisan "hidup" untuk semua eksperimen CWACT (SD, SMP, SMA): napas kamera, guncang, riak sentuh, serpihan cahaya. */
(()=>{const G=window.CWGF;if(!G)return;
let tap=0,combo=0,trail=[],down=false,k=0,last=0,cur=null,R=[],px=0,py=0;
const calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('pointerdown',e=>{const c=window.ACT&&ACT.canvas;if(!c||e.target!==c)return;const r=c.getBoundingClientRect();
 down=true;k=1;px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;R.push({x:px,y:py,t:0});const n=performance.now();combo=n-tap<700?combo+1:1;tap=n;trail=[];
 try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}},true);
addEventListener('pointermove',e=>{const c=window.ACT&&ACT.canvas;if(!down||!c)return;const r=c.getBoundingClientRect();trail.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,t:1});if(trail.length>24)trail.shift()},true);
addEventListener('pointerup',()=>down=false,true);addEventListener('pointercancel',()=>down=false,true);
window.CWGF=Object.assign({},G,{
 pre(X,s,w,h){G.pre(X,s,w,h);if(calm())return;const t=performance.now()/1000,z=1+Math.sin(t*1.6)*.005+k*.018;
  X.translate(w/2,h*.75);X.scale(z,z);X.translate(-w/2+Math.sin(t*60)*k*3,-h*.75)},
 post(X,s,w,h){G.post(X,s,w,h);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;k=Math.max(0,k-dt*5);
  if(s!==cur){cur=s;R=[]}if(calm())return;const t=now/1000;
  X.save();X.setTransform(X.canvas.width/w,0,0,X.canvas.width/w,0,0);
  for(let i=0;i<16;i++){const q=(t*(.03+(i%5)*.008)+i*.137)%1;X.globalAlpha=Math.sin(q*Math.PI)*.55;X.fillStyle='#fff6c8';X.beginPath();X.arc((i*.618%1)*w+Math.sin(t+i)*18,h*(.9-q*.75),1.5+i%3,0,7);X.fill()}
  for(const r of R){r.t+=dt*2.2;X.globalAlpha=Math.max(0,1-r.t);X.strokeStyle='#fff';X.lineWidth=4;X.beginPath();X.arc(r.x*w,r.y*h,8+r.t*48,0,7);X.stroke()}
  R=R.filter(r=>r.t<1);
  X.lineCap='round';X.strokeStyle='#ffe66d';for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];b.t-=dt*3;if(b.t<=0)continue;X.globalAlpha=b.t;X.lineWidth=12*b.t;X.beginPath();X.moveTo(a.x*w,a.y*h);X.lineTo(b.x*w,b.y*h);X.stroke()}
  if(combo>2&&now-tap<700){X.globalAlpha=1;X.font='800 30px "Baloo 2",system-ui';X.textAlign='center';X.lineWidth=5;X.strokeStyle='#4a3b36';X.fillStyle='#ffe66d';X.strokeText('x'+combo,px*w,py*h-40);X.fillText('x'+combo,px*w,py*h-40)}X.restore()}});
})();
