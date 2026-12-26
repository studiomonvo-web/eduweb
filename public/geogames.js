/* Level Geometry = 5 game arcade asli (tanpa kuis). Dipasang lewat siklus game action.js. */
(()=>{
const A=window.CWACT,TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a);
const NAMES=['lingkaran','persegi','segitiga','persegipanjang','segilima','segienam','bintang','belahketupat','hati','setengah','segidelapan','siku'];
const LABEL=['Lingkaran','Persegi','Segitiga','Persegi Panjang','Segi Lima','Segi Enam','Bintang','Belah Ketupat','Hati','Setengah Lingkaran','Segi Delapan','Siku-siku'];
const MAP=[3,1,2,9,0,4,5,6,7,8,10,11];
const COL=['#ff5d7a','#ffb020','#3ecf8e','#3ba7ff','#a675ff','#ff7a3d'];
const POSE={run:'Cat_05_Run_Right',ninja:'Cat_18_Ninja_Stars',throw:'Cat_58_Throw_Ball',walk:'Cat_09_Walk',wave:'Cat_07_Wave',yay:'Cat_08_Jump_Cheer'},IM={};for(const k in POSE){IM[k]=new Image();IM[k].src='assets/'+POSE[k]+'.png'}
/* kucing ikon EduCatch hadir di tiap game; bersorak saat menang */
function kucing(p,x,foot,sz=Math.min(150,A.H*.24),flip){const done=S().p=='done',im=IM[done?'yay':p];if(!im.complete||!im.naturalWidth)return;const c=X(),bob=done?-Math.abs(Math.sin(A.T*7))*16:Math.sin(A.T*3)*2;c.save();c.translate(x,foot+bob);if(flip)c.scale(-1,1);c.drawImage(im,-sz/2,-sz*.94,sz,sz);c.restore()}
const X=()=>A.X,S=()=>A.s,g=()=>A.s.g;
const EAR=[[.55,.62],[.52,.66],[.34,.34],[.75,.5],[.48,.55],[.52,.68],[.32,.34],[.34,.58],[.68,.5],[.56,.16],[.55,.72],[.34,.36,-.4]];
function shape(k,x,y,r,c,rot=0,face=true){const c2=X();c2.save();c2.translate(x,y);c2.rotate(rot);c2.lineJoin='round';
 if(face){const[ex,ey,o=0]=EAR[k];for(const d of[-1,1]){const bx=(o+d*ex)*r,by=-ey*r;const ear=(q,f)=>{c2.beginPath();c2.moveTo(bx-r*.32*q,by+r*.18);c2.lineTo(bx+d*r*.14,by-r*.58*q);c2.lineTo(bx+r*.32*q,by+r*.18);c2.closePath();c2.fillStyle=f;c2.fill()};ear(1,c);c2.lineWidth=3.5;c2.strokeStyle='#4a3b36';c2.stroke();ear(.5,'#ffc1d0')}}
 c2.beginPath();
 const poly=(n,a0=-Math.PI/2,ri)=>{const m=ri?n*2:n;for(let i=0;i<m;i++){const a=a0+i*TAU/m,q=ri&&i%2?r*ri:r;c2[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}c2.closePath()};
 const n=NAMES[k];
 if(n=='lingkaran')c2.arc(0,0,r,0,TAU);else if(n=='persegi')c2.rect(-r*.82,-r*.82,r*1.64,r*1.64);else if(n=='persegipanjang')c2.rect(-r*1.15,-r*.68,r*2.3,r*1.36);
 else if(n=='segitiga')poly(3);else if(n=='segilima')poly(5);else if(n=='segienam')poly(6,0);else if(n=='segidelapan')poly(8,Math.PI/8);else if(n=='bintang')poly(5,-Math.PI/2,.5);
 else if(n=='belahketupat'){c2.moveTo(0,-r*1.15);c2.lineTo(r*.75,0);c2.lineTo(0,r*1.15);c2.lineTo(-r*.75,0);c2.closePath()}
 else if(n=='hati'){c2.moveTo(0,r*.9);c2.bezierCurveTo(-r*1.7,-r*.25,-r*.7,-r*1.35,0,-r*.4);c2.bezierCurveTo(r*.7,-r*1.35,r*1.7,-r*.25,0,r*.9)}
 else if(n=='setengah'){c2.arc(0,r*.4,r,Math.PI,TAU);c2.closePath()}else{c2.moveTo(-r*.8,-r*.9);c2.lineTo(-r*.8,r*.8);c2.lineTo(r*.9,r*.8);c2.closePath()}
 c2.fillStyle=c;c2.fill();c2.lineWidth=3.5;c2.lineJoin='round';c2.strokeStyle='#4a3b36';c2.stroke();
 if(face){c2.fillStyle='#fff';c2.globalAlpha=.45;c2.beginPath();c2.arc(-r*.28,-r*.32,r*.13,0,TAU);c2.fill();c2.globalAlpha=1;c2.fillStyle='#3a2b35';for(const d of[-.22,.22]){c2.beginPath();c2.arc(d*r,r*.08,r*.085,0,TAU);c2.fill()}c2.fillStyle='#ff6f91';c2.beginPath();c2.moveTo(-r*.08,r*.2);c2.lineTo(r*.08,r*.2);c2.lineTo(0,r*.29);c2.fill();c2.lineWidth=2;c2.lineCap='round';c2.beginPath();c2.arc(-r*.09,r*.3,r*.09,0,2.7);c2.moveTo(r*.18,r*.3);c2.arc(r*.09,r*.3,r*.09,0,2.7);
 for(const d of[-1,1])for(const q of[0,1]){c2.moveTo(d*r*.36,r*(.18+q*.14));c2.lineTo(d*r*.68,r*(.12+q*.24))}c2.stroke()}
 c2.restore()}
function text(t,x,y,sz,c='#fff'){const c2=X();c2.font=`900 ${sz}px "Baloo 2",system-ui`;c2.textAlign='center';c2.lineWidth=5;c2.strokeStyle='#4a3b36';c2.strokeText(t,x,y);c2.fillStyle=c;c2.fillText(t,x,y)}
function hud(){const G=g();shape(G.k,A.W/2-92,A.H*.19,15,'#ffd23f',0,false);text(`${LABEL[G.k]}  ${Math.min(G.score,G.goal)}/${G.goal}`,A.W/2+14,A.H*.19+7,19)}
const boom=(x,y,c)=>A.burst(x,y,14,[c,'#fff','#ffd23f'],170);
function score(x,y,c){const G=g();G.score++;boom(x,y,c);A.play('boing');if(G.score>=G.goal)A.win(`Hebat! Level ${LABEL[G.k]} selesai`)}
function benang(x,y,r){const c=X();c.save();c.translate(x,y);c.rotate(A.T*6);c.fillStyle='#ff5d7a';c.strokeStyle='#4a3b36';c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.stroke();c.strokeStyle='#ffd1dc';c.lineWidth=1.8;for(const a of[0,1,2]){c.beginPath();c.ellipse(0,0,r*.82,r*.3,a*1.05,0,TAU);c.stroke()}c.restore()}
const other=k=>(k+1+(Math.random()*11|0))%12;
const ground=()=>{const c=X();c.fillStyle='#7fc57b';c.fillRect(0,A.G+20,A.W,A.H);c.fillStyle='#8a6a48';c.fillRect(0,A.G+32,A.W,A.H)};
function game(help,setup,up,draw,extra={}){const ready=()=>{const s=S();if(!s.g.ready||s.g.w!==Math.round(A.W)){Object.assign(s.g,{ready:1,w:Math.round(A.W)});setup(s.g)}};
 return{help:{play:help},init(c){const s=S();s.p='play';try{A.setWeather('clear')}catch(e){}s.g={k:c.k,lv:c.lv,score:0,goal:8}},
  up(dt){if(S().p!='play')return;ready();up(g(),dt)},draw(){ready();A.bg('#cfeefa');draw(g());hud()},drag(nx,ny){S().tp=[nx*A.W,ny*A.H,A.T];extra.drag&&extra.drag(g())},press(){ready();extra.press&&extra.press(g())},release(){extra.release&&extra.release(g())}}}
const tx=()=>S().tp?S().tp[0]:A.W/2,ty=()=>S().tp?S().tp[1]:A.H/2;

/* 1. Breakout */
const breakout=game('Geser kucing, pantulkan benang, kumpulkan semua teman',G=>{G.pad=A.W/2;const n=Math.min(7,Math.floor(A.W/58));G.br=[];for(let r=0;r<3;r++)for(let i=0;i<n;i++)G.br.push({x:(A.W-n*58)/2+29+i*58,y:A.H*.25+r*46,c:COL[(r+i)%6]});G.goal=G.br.length;G.score=0;G.b={x:A.W/2,y:A.G-130,vx:150,vy:-(290+G.lv%40*3)}},
 (G,dt)=>{const b=G.b,pw=Math.max(62,100-G.lv%40);G.pad+=(tx()-G.pad)*Math.min(1,dt*18);b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<12||b.x>A.W-12){b.vx*=-1;b.x=Math.max(12,Math.min(A.W-12,b.x))}if(b.y<A.H*.21){b.vy=Math.abs(b.vy)}
  if(b.vy>0&&b.y>A.G-72&&b.y<A.G-46&&Math.abs(b.x-G.pad)<pw/2+10){b.vy=-Math.abs(b.vy);b.vx=(b.x-G.pad)*6;A.play('tap')}
  if(b.y>A.G+10){Object.assign(b,{x:G.pad,y:A.G-130,vy:-Math.abs(b.vy),vx:R(-120,120)});A.play('creak')}
  const i=G.br.findIndex(q=>Math.hypot(q.x-b.x,q.y-b.y)<32);if(i>=0){const q=G.br.splice(i,1)[0];b.vy*=-1;score(q.x,q.y,q.c)}},
 G=>{kucing(Math.abs(tx()-G.pad)>8?'run':'wave',G.pad,A.G+26,80,tx()<G.pad-8);G.br.forEach(q=>shape(G.k,q.x,q.y,21,q.c));const c=X(),pw=Math.max(62,100-G.lv%40);c.fillStyle='#4a3b36';c.beginPath();c.roundRect(G.pad-pw/2,A.G-60,pw,18,9);c.fill();benang(G.b.x,G.b.y,13)});

/* 2. Ninja iris */
const slice=game('Usap untuk menangkap teman berbentuk sama, yang lain jangan',G=>{G.it=[];G.t=0;G.trail=[];G.goal=10},
 (G,dt)=>{G.t-=dt;if(G.t<=0){G.t=Math.max(.42,.8-G.lv%40*.01);const good=Math.random()<.65;G.it.push({x:R(50,A.W-50),y:A.G+40,vx:R(-55,55),vy:-R(.9,1.05)*Math.sqrt(1400*(A.G-A.H*.28)),good,k:good?G.k:other(G.k),c:COL[Math.random()*6|0],r:0})}
  G.it.forEach(o=>{o.vy+=700*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=dt*2});G.it=G.it.filter(o=>o.y<A.G+70);G.trail=G.trail.filter(p=>A.T-p[2]<.14)},
 G=>{kucing('ninja',Math.max(70,A.W*.14),A.G+30);G.it.forEach(o=>shape(o.k,o.x,o.y,30,o.c,o.r));const c=X();if(G.trail.length>1){c.beginPath();G.trail.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.strokeStyle='#fff';c.lineWidth=7;c.lineCap='round';c.stroke()}},
 {press:G=>{G.trail=[];cut(G)},drag:G=>{if(S().p!='play'||!G.it)return;G.trail.push([tx(),ty(),A.T]);cut(G)}});
function cut(G){if(S().p!='play')return;for(let i=G.it.length-1;i>=0;i--){const o=G.it[i];if(Math.hypot(o.x-tx(),o.y-ty())<36){G.it.splice(i,1);if(o.good)score(o.x,o.y,o.c);else{G.score=Math.max(0,G.score-1);boom(o.x,o.y,'#555');S().shake=8;A.play('creak')}}}}

/* 3. Lari & lompat ala geometry dash */
const dash=game('Ketuk untuk lompat (bisa dua kali), ambil bentuk, hindari duri',G=>{G.y=A.G+20;G.vy=0;G.j=0;G.ob=[];G.t=.6;G.sc=0},
 (G,dt)=>{const sp=230+G.lv%40*3,fl=A.G+20;G.sc+=sp*dt;G.vy+=1800*dt;G.y+=G.vy*dt;if(G.y>=fl){G.y=fl;G.vy=0;G.j=0}
  G.t-=dt;if(G.t<=0){G.t=R(.85,1.3);const spike=Math.random()<.45;G.ob.push({x:A.W+40,spike,y:spike?fl:fl-R(30,140),c:COL[Math.random()*6|0]})}
  const px=A.W*.22;for(let i=G.ob.length-1;i>=0;i--){const o=G.ob[i];o.x-=sp*dt;if(o.spike){if(!o.hit&&Math.abs(o.x-px)<26&&G.y>fl-26){o.hit=1;G.score=Math.max(0,G.score-1);S().shake=10;boom(px,G.y-20,'#e5484d');A.play('creak')}}else if(Math.hypot(o.x-px,o.y-(G.y-28))<40){G.ob.splice(i,1);score(o.x,o.y,o.c);continue}if(o.x<-40)G.ob.splice(i,1)}},
 G=>{const c=X();c.fillStyle='#fff8';for(let x=-(G.sc%70);x<A.W;x+=70)c.fillRect(x,A.G+23,34,6);G.ob.forEach(o=>o.spike?shape(2,o.x,o.y-12,24,'#e5484d',0,false):shape(G.k,o.x,o.y,22,o.c,Math.sin(A.T*4+o.x/60)*.3));
  kucing('run',A.W*.22,G.y,100)},
 {press:G=>{if(G.j<2){G.vy=-640;G.j++;A.play('tap')}}});

/* 4. Ketapel */
const sling=game('Tarik ke belakang lalu lepas, tembak semua sasaran',G=>{G.ax=A.W*.18;G.ay=A.G-70;G.shot=null;G.aim=null;G.tg=[];G.goal=6;G.score=0;for(let i=0;i<6;i++)G.tg.push({x:A.W*(.58+(i%2)*.24),y:A.G-30-(i/2|0)*Math.min(110,A.H*.14),p:i,c:COL[i]})},
 (G,dt)=>{G.tg.forEach(t=>t.ox=Math.sin(A.T*(1+G.lv%5*.25)+t.p)*26);const b=G.shot;if(!b)return;b.vy+=800*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=dt*8;
  for(let i=G.tg.length-1;i>=0;i--){const t=G.tg[i];if(Math.hypot(t.x+t.ox-b.x,t.y-b.y)<46){G.tg.splice(i,1);score(b.x,b.y,t.c)}}if(b.y>A.G+20||b.x>A.W+40||b.x<-40)G.shot=null},
 G=>{const c=X(),p=G.aim?[G.ax+G.aim[0],G.ay+G.aim[1]]:[G.ax,G.ay];c.strokeStyle='#6b4e33';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(G.ax,A.G+20);c.lineTo(G.ax,G.ay+8);c.stroke();
  kucing('throw',Math.max(46,G.ax-40),A.G+24,100);G.tg.forEach(t=>shape(G.k,t.x+(t.ox||0),t.y,28,t.c));
  if(G.aim){let x=p[0],y=p[1],vx=-G.aim[0]*8,vy=-G.aim[1]*8;c.fillStyle='#fff';for(let i=0;i<14;i++){x+=vx*.05;vy+=40;y+=vy*.05;c.beginPath();c.arc(x,y,4,0,TAU);c.fill()}}
  const b=G.shot;b?shape(G.k,b.x,b.y,20,'#ffd23f',b.r):shape(G.k,p[0],p[1],20,'#ffd23f')},
 {press:G=>{G.sx=tx();G.sy=ty();if(!G.shot)G.aim=[0,0]},drag:G=>{if(!G.aim)return;const dx=tx()-G.sx,dy=ty()-G.sy,d=Math.hypot(dx,dy),m=Math.min(1,100/(d||1));G.aim=[dx*m,dy*m]},
  release:G=>{const a=G.aim;G.aim=null;if(a&&Math.hypot(...a)>15&&!G.shot){G.shot={x:G.ax+a[0],y:G.ay+a[1],vx:-a[0]*8,vy:-a[1]*8,r:0};A.play('boing')}}});

/* 5. Tumpuk menara */
const stack=game('Ketuk untuk menjatuhkan, susun menara setinggi mungkin',G=>{G.st=[{x:A.W/2}];G.cur={x:60,d:1,y:0,fall:false};G.score=0;G.goal=8},
 (G,dt)=>{const c=G.cur,h=46,cam=Math.max(0,G.st.length-5)*h,top=A.G-(G.st.length)*h+cam;if(!c.fall){c.x+=c.d*(170+G.score*18+G.lv%20*3)*dt;if(c.x>A.W-45){c.d=-1}if(c.x<45){c.d=1}c.y=A.H*.3}else{c.vy+=1600*dt;c.y+=c.vy*dt;if(c.y>=top){const last=G.st[G.st.length-1];
    if(Math.abs(c.x-last.x)<44){G.st.push({x:c.x});score(c.x,top,'#3ecf8e')}else{boom(c.x,top,'#e5484d');S().shake=8;A.play('creak')}G.cur={x:45,d:1,y:A.H*.3,fall:false}}}},
 G=>{kucing('wave',Math.max(70,A.W*.14),A.G+28);const h=46,cam=Math.max(0,G.st.length-5)*h;G.st.forEach((b,i)=>{const y=A.G-i*h+cam;if(y<A.G+40)shape(1,b.x,y,28,COL[i%6])});shape(G.k,G.cur.x,G.cur.y,28,'#ffd23f')},
 {press:G=>{if(!G.cur.fall){G.cur.fall=true;G.cur.vy=0}}});

const GAMES=[breakout,slice,dash,sling,stack];
window.CWGEOPICK=()=>{const v=window.CWGEO_ACTIVE;if(!v)return null;const k=MAP[v.n%12];return[GAMES[v.g],'gx_'+v.g,{k,lv:v.n}]};
})();
