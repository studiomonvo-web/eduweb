/* Juice global: partikel fisika, gelombang sentuh, punch & shake kamera, confetti saat menang */
(()=>{const C=document.createElement('canvas'),x=C.getContext('2d');C.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9000';document.body.appendChild(C);
const size=()=>{C.width=innerWidth;C.height=innerHeight};size();addEventListener('resize',size);
const COL=['#ffd23f','#ff5d8f','#4dd0e1','#7fd6a5','#ffffff'],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let p=[],rings=[],was='',last=performance.now();
const stage=()=>window.ACT&&ACT.canvas,menu=()=>{const m=document.getElementById('mn');return m&&m.style.display==='flex'};
const punch=()=>{};
const burst=(X,Y,n,v,conf)=>{for(let i=0;i<n&&p.length<220;i++){const a=Math.random()*6.28,s=v*(.4+Math.random());p.push({x:X,y:Y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(conf?320:80),r:4+Math.random()*(conf?6:4),a,w:(Math.random()-.5)*12,l:conf?1.8:.55,c:COL[i%5],q:conf})}};
addEventListener('pointerdown',e=>{if(e.target!==stage()||menu())return;burst(e.clientX,e.clientY,9,220);rings.push({x:e.clientX,y:e.clientY,t:0});punch(.008)},true);
(function loop(n){const dt=Math.min(.05,(n-last)/1000||0);last=n;requestAnimationFrame(loop);
 const s=window.ACT&&ACT.s,st=s&&!menu()?s.p:'';if(st==='done'&&was&&was!=='done'){punch(.04,9);burst(innerWidth*.25,innerHeight*.6,60,380,1);burst(innerWidth*.75,innerHeight*.6,60,380,1)}was=st;
 x.clearRect(0,0,C.width,C.height);
 rings=rings.filter(r=>(r.t+=dt)<.3);for(const r of rings){x.globalAlpha=1-r.t/.3;x.strokeStyle='#fff';x.lineWidth=5*(1-r.t/.3);x.beginPath();x.arc(r.x,r.y,10+r.t*180,0,7);x.stroke()}
 p=p.filter(q=>(q.l-=dt)>0);for(const q of p){q.vy+=900*dt;q.vx*=1-dt*1.5;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.w*dt;x.globalAlpha=Math.min(1,q.l*3);x.fillStyle=q.c;x.save();x.translate(q.x,q.y);x.rotate(q.a);if(q.q)x.fillRect(-q.r,-q.r/2,q.r*2,q.r*(.4+Math.abs(Math.sin(q.a*2))));else{x.beginPath();x.arc(0,0,q.r*q.l*1.8,0,7);x.fill()}x.restore()}
 x.globalAlpha=1})(last);
})();
