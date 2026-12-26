/* Game feel untuk semua game di mesin aksi. Hanya efek sementara: layout & desain tetap. */
(()=>{
const COL=['#ff5d7a','#ffd23f','#3ecf8e','#3ba7ff','#a675ff','#fff'],calm=()=>window.__focusMode||matchMedia('(prefers-reduced-motion:reduce)').matches;
let ac,last=null,p=[],rings=[],pops=[],t=0,shake=0,punch=0,flash=0,held=null,tick=0,combo=0,comboT=0,step=0,wasDone=false,prev=performance.now();
const note=()=>{};
const spray=()=>{};
const pop=(x,y,w)=>{pops.length=0;pops.push({x,y,w,t:.8})};
const C=()=>window.ACT&&ACT.canvas;
addEventListener('pointerdown',e=>{const c=C();if(!c||e.target!==c||!ACT.s)return;const r=c.getBoundingClientRect();held={px:(e.clientX-r.left)/r.width,py:(e.clientY-r.top)/r.height,t:0,fresh:true};
 combo=comboT>0?Math.min(12,combo+1):0;comboT=.9;punch=.5;note(330*Math.pow(1.06,combo*2))},true);
addEventListener('pointermove',e=>{const c=C();if(!held||!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(Math.hypot(x-held.px,y-held.py)>.012)held.moved=true;held.px=x;held.py=y},true);
const up=()=>{if(held&&held.t>.35){punch=1;note(520,0,.18);held.release=true}else held=null};
addEventListener('pointerup',up,true);addEventListener('pointercancel',()=>held=null,true);

window.CWGF={
 /* sebelum menggambar: getar & dorongan kamera */
 pre(X,s,W,H){const now=performance.now(),dt=Math.min(.05,(now-prev)/1000);prev=now;this.dt=dt;
  if(s!==last){last=s;p=[];rings=[];pops=[];held=null;step=Math.floor(Math.min(.99,s.v||0)*4);wasDone=false;shake=punch=flash=0}
  shake=Math.max(shake*Math.pow(.004,dt),Math.min(9,(s.shake||0)*2.5));punch*=Math.pow(.001,dt);flash=Math.max(0,flash-dt*2.5);comboT-=dt;
  if(calm())return;const z=1+punch*.018;X.translate(W/2,H*.6);X.scale(z,z);X.translate(-W/2,-H*.6)},
 /* sesudah menggambar: partikel, cincin, tulisan, confetti */
 post(X,s,W,H){const dt=this.dt||.016;t+=dt;
  if(held){const x=held.px*W,y=held.py*H;if(held.fresh){held.fresh=false;spray(x,y,6,110)}
   if(held.release){spray(x,y,18,240);held=null}
   else{held.t+=dt;if(held.moved&&Math.random()<dt*40)spray(x,y,1,45,80);
    if(0&&held.t>.25&&!held.moved&&!String(s.key).startsWith("gx_")){const q=Math.min(1,(held.t-.25)/1.4);X.lineCap='round';X.lineWidth=7;X.strokeStyle='#fff9';X.beginPath();X.arc(x,y,34,0,6.283);X.stroke();X.strokeStyle='#ffd23f';X.beginPath();X.arc(x,y,34,-1.57,-1.57+q*6.283);X.stroke();
     if((tick-=dt)<0&&q<1){tick=.14;note(260+q*420,0,.06,.035)}}}}
  /* tonggak progres */
  const q=s.p=='done'?0:Math.floor(Math.min(.99,s.v||0)*4);
  if(q>step){if(s.n===undefined)pop(W/2,H*.38,['Bagus!','Mantap!','Dikit lagi!'][q-1]);spray(W/2,H*.4,16,220);punch=1;s.beku=.05;[0,1,2].forEach(i=>note(440*Math.pow(1.25,i+q-1),i*.06))}
  step=q;
  if(s.p=='done'&&!wasDone){wasDone=true;punch=1.6;shake=6;[523,659,784,1047].forEach((f,i)=>note(f,i*.09,.22,.08));for(const k of[.2,.5,.8])spray(W*k,H*.35,30,330,420);pop(W/2,H*.3,'HEBAT!')}
  for(const o of rings){o.t-=dt;X.globalAlpha=Math.max(0,o.t*2.5);X.lineWidth=4;X.strokeStyle='#fff';X.beginPath();X.arc(o.x,o.y,12+(.45-o.t)*120,0,6.283);X.stroke()}
  X.globalAlpha=1;for(const o of p){o.t-=dt;o.vy+=o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=dt*9;X.globalAlpha=Math.max(0,Math.min(1,o.t*2.5));X.fillStyle=o.c;X.save();X.translate(o.x,o.y);X.rotate(o.a);X.fillRect(-o.r,-o.r*.6,o.r*2,o.r*1.2);X.restore()}
  for(const o of pops){o.t-=dt;const k=Math.min(1,(.8-o.t)*7);X.globalAlpha=Math.max(0,Math.min(1,o.t*3));X.font=`900 ${Math.round(34*(.5+k*.5+Math.sin(k*3.14)*.25))}px "Baloo 2",system-ui`;X.textAlign='center';X.lineWidth=7;X.lineJoin='round';X.strokeStyle='#4a3b36';const y=o.y-(.8-o.t)*40;X.strokeText(o.w,o.x,y);X.fillStyle='#ffd23f';X.fillText(o.w,o.x,y)}
  if(flash>0){X.globalAlpha=flash*.6;X.fillStyle='#fff';X.fillRect(0,0,W,H)}
  X.globalAlpha=1;p=p.filter(o=>o.t>0);rings=rings.filter(o=>o.t>0);pops=pops.filter(o=>o.t>0)}
};
})();
