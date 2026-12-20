(function(){
const $=s=>document.querySelector(s),ic=d=>`<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const I={flag:'M6 21V4h12l-3 4 3 4H6',tap:'M9 11V5a2 2 0 014 0v6l5 2-2 8H10l-5-7z',bump:'M3 12h6M21 12h-6M12 4v4M12 16v4M9 9l3 3-3 3',get:'M3 6h18v12H3zM3 6l9 7 9-7',send:'M3 11l18-8-6 18-3-7z',
right:'M4 12h15M13 5l7 7-7 7',left:'M20 12H5M11 5l-7 7 7 7',up:'M12 20V5M5 11l7-7 7 7',down:'M12 4v15M5 13l7 7 7-7',cw:'M20 12a8 8 0 11-3-6M17 2v5h-5',ccw:'M4 12a8 8 0 103-6M7 2v5h5',hop:'M3 19C6 2 18 2 21 19M16 16l5 3 2-6',home:'M3 11l9-8 9 8M6 10v10h12V10',
say:'M4 4h16v12H11l-5 5v-5H4z',grow:'M12 5v14M5 12h14',shrink:'M5 12h14',size:'M5 5h14v14H5z',hide:'M3 3l18 18M4 12c4-7 12-7 16 0',show:'M2 12c5-9 15-9 20 0-5 9-15 9-20 0zM12 10v4',
pop:'M4 9h4l6-5v16l-6-5H4zM18 9q3 3 0 6',rec:'M12 3v10M6 11q6 9 12 0M12 17v4',wait:'M12 7v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18',stop:'M6 6h12v12H6z',speed:'M4 6l8 6-8 6zM13 6l8 6-8 6z',repeat:'M17 3l4 4-4 4M3 12V7h18M7 21l-4-4 4-4M21 12v5H3',
end:'M7 4v16M17 4v16',forever:'M7 8c7 0 3 8 10 8s3-8 0-8-3 8-10 8-7-8 0-8',page:'M6 3h9l4 4v14H6zM9 13h7M13 10l3 3-3 3',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',grid:'M4 4h16v16H4zM4 12h16M12 4v16',text:'M5 6V4h14v2M12 4v16',reset:'M4 12a8 8 0 103-6M7 2v5h5',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6'};
const CAT=[['#e8b400',['flag:Mulai','tap:Disentuh','bump:Tabrak','get:Terima','send:Kirim']],['#3b8fe8',['right:Kanan','left:Kiri','up:Naik','down:Turun','cw:Putar','ccw:Balik','hop:Lompat','home:Pulang']],['#9b5fd0',['say:Ucap','grow:Besar','shrink:Kecil','size:Normal','hide:Sembunyi','show:Muncul']],['#45b36b',['pop:Pop','rec:Rekaman']],['#f7931e',['wait:Tunggu','stop:Stop','speed:Laju','repeat:Ulang']],['#e5484d',['end:Selesai','forever:Selamanya','page:Halaman']],['#d9531e',['setv:Atur','addv:Tambah','sayv:Sebut']],['#1f9e90',['if:Jika','until:Sampai','touch:Kena','ask:Tanya']]];
CAT[0][1].push('key:Tombol');CAT[1][1].push('random:Acak');
Object.assign(I,{key:'M3 7h18v10H3zM7 14h10',random:'M4 7h4l8 10h4M4 17h4l8-10h4',setv:'M5 9h14M5 15h14',addv:'M7 12h10M12 7v10',sayv:I.say,if:'M12 3l9 9-9 9-9-9z',until:I.repeat,touch:I.bump,ask:'M9 9q0-4 3-4t3 3q0 2-3 4v2M12 18v1'});
const BOX=['repeat','if','until','touch'],DIR={left:'Kiri',right:'Kanan',up:'Atas',down:'Bawah'};
let V={skor:0};try{V=JSON.parse(localStorage.cwv)}catch(e){}
const keepV=()=>{try{localStorage.cwv=JSON.stringify(V)}catch(e){}};
['skor','langkah','poin','bintang'].forEach(k=>{if(!(k in V))V[k]=0}); /* variabel bawaan utk level coding */
const val=s=>{if(Object.hasOwn(V,s))return V[s];const m=/^(-?\d+)\.\.(-?\d+)$/.exec(s);if(m)return +m[1]+Math.floor(Math.random()*(m[2]-m[1]+1));return s!==''&&!isNaN(s)?+s:s};
const test=b=>{const a=V[b.v||Object.keys(V)[0]],x=val(b.x??10);return b.o=='>'?+a>+x:b.o=='<'?+a<+x:a==x};
function mon(){const m=$('#mon');if(m)m.textContent=Object.entries(V).map(([k,v])=>k+': '+v).join('\n')}
const DEF={};CAT.forEach(([c,l])=>l.forEach(s=>{const[t,n]=s.split(':');DEF[t]={c,n}}));
const NUM={right:1,left:1,up:1,down:1,cw:1,ccw:1,hop:2,grow:2,shrink:2,wait:10,repeat:4},MSG=['Merah','Jingga','Kuning','Hijau','Biru','Ungu'];
const svg=b=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${b}</svg>`);
const eye=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/><circle cx="${x+2}" cy="${y}" r="3.5"/>`;
const ART={Kucing:'assets/Cat_09_Walk.png',Lambai:'assets/Cat_07_Wave.png',Lari:'assets/Cat_05_Run_Right.png',
Katak:'assets/sp_katak.png',Burung:'assets/sp_burung.png',Ikan:'assets/sp_ikan.png',Roket:'assets/sp_roket.png',Mobil:'assets/sp_mobil.png'};
const tree=(x,y)=>`<image href="assets/tree_${x<200?'bulat':'apel'}.png" x="${x-36}" y="${y-42}" width="72" height="72"/>`; /* pohon PNG assets/tree_*.png (make_trees.py) */
const scene=(a,b,x='')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="none"><path fill="${a}" d="M0 0h400v300H0z"/><path fill="${b}" d="M0 210q100-45 200-10t200-15v115H0z"/>${x}</svg>`;
const BG=[scene('#bfe3ef','#8fbf78',tree(50,170)+tree(350,160)),scene('#27305c','#6a6f86','<g fill="#fff6b0"><circle cx="330" cy="55" r="22"/><circle cx="70" cy="40" r="3"/><circle cx="160" cy="90" r="3"/></g>'),scene('#8fd0e8','#2f86b5','<circle cx="60" cy="55" r="26" fill="#ffc933"/>'),scene('#f6dfae','#c98f55','<path d="M250 200l55-110 55 110z" fill="#a9704a"/>'),scene('#fff','#fff'),'<img src="assets/peta_landscape_preview.png" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'];
const mkc=(k,x=10,y=9)=>({k,x,y,hx:x,hy:y,s:[]}),mkp=()=>({bg:0,text:'',c:[mkc('Kucing')]}); /* default: bg scene pertama (siang hari, bukan peta menu) */
let P;try{P=JSON.parse(localStorage.cw)}catch(e){}P=P||[mkp()];
/* Migrasi: bg:5 (peta menu) tidak valid untuk scene editor — reset ke bg:0 */
try{P.forEach(p=>{if(p.bg===5)p.bg=0})}catch(e){}
/* 100 level coding siap main (UI sama): sequence, repeat/loop, variabel, campuran.
   Selesai = kucing sampai di target (+ syarat variabel bila ada). */
function genLevelsgoal(){
  const TGT=['Roket','Ikan','Burung','Katak','Mobil'],out=[];
  let seed=987654321;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
  for(let i=0;i<100;i++){
    const r=(i/10)|0,t=i%10,tn=TGT[i%5];
    let sx=2+(rnd()*4|0),sy=3+(rnd()*8|0),dx=0,dy=0,txt='',gv=null;let sol=[{t:'flag'}];
    if(t==0){dx=2+r+(rnd()*2|0);txt=`Level ${i+1}: Jalan ke kanan ${dx} langkah menuju ${tn}!`;sol.push({t:'right',n:dx})}
    else if(t==1){dy=-(2+(r%4));txt=`Level ${i+1}: Naik ${-dy} langkah ke ${tn}!`;sol.push({t:'up',n:-dy})}
    else if(t==2){dy=2+(r%4);txt=`Level ${i+1}: Turun ${dy} langkah ke ${tn}!`;sol.push({t:'down',n:dy})}
    else if(t==3){dx=3+r;dy=-(1+(r%3));txt=`Level ${i+1}: Kanan ${dx} lalu naik ${-dy} ke ${tn}!`;sol.push({t:'right',n:dx},{t:'up',n:-dy})}
    else if(t==4){dx=6+r;txt=`Level ${i+1}: Kanan jauh! Pakai blok Ulangi (repeat) biar hemat blok menuju ${tn}!`;sol.push({t:'repeat',n:dx,c:[{t:'right',n:1}]})}
    else if(t==5){const k=2+(r%3);dx=k;dy=-k;txt=`Level ${i+1}: Tangga! Ulangi [Kanan, Naik] sebanyak ${k} kali ke ${tn}!`;sol.push({t:'repeat',n:k,c:[{t:'right',n:1},{t:'up',n:1}]})}
    else if(t==6){dx=3+(r%4);const nv=3+r;gv={skor:nv};txt=`Level ${i+1}: Atur variabel skor=${nv}, lalu jalan ke ${tn}!`;sol.push({t:'setv',v:'skor',x:nv},{t:'right',n:dx})}
    else if(t==7){dx=4+(r%3);const nv=4+r;gv={langkah:nv};txt=`Level ${i+1}: Isi variabel langkah=${nv}, lalu jalan ke ${tn}!`;sol.push({t:'setv',v:'langkah',x:nv},{t:'right',n:dx})}
    else if(t==8){dx=5+(r%3);dy=-(2+(r%2));txt=`Level ${i+1}: Jalur campuran ke ${tn} — bebas, yang penting sampai!`;sol.push({t:'right',n:dx},{t:'up',n:-dy})}
    else{dx=-(2+(r%4));sx=14+(rnd()*3|0);txt=`Level ${i+1}: Ke kiri ${-dx} langkah ke ${tn}!`;sol.push({t:'left',n:-dx})}
    const gx=(sx+dx+20)%20,gy=(sy+dy+15)%15;
    out.push({bg:5,text:txt,goal:{x:gx,y:gy,...(gv?{v:gv}:{})},sol,c:[mkc('Kucing',sx,sy),mkc(tn,gx,gy)]});
  }
  return out;
}
const EXAMPLES=genLevelsgoal(); /* 100 contoh game coding — TIDAK dimasukkan ke scene user */
try{P=P.filter(p=>!p.goal);if(!P.length)P=[mkp()];localStorage.cwLv100='2'}catch(e){} /* halaman contoh tidak pernah terbawa sebagai scene user */
let exMode=null;
function loadExample(i){
  if(!exMode)exMode={backup:P[pg],idx:i};else exMode.idx=i;
  P[pg]=JSON.parse(JSON.stringify(EXAMPLES[i]));ci=0;halt();ui();
}
function closeExample(){if(!exMode)return;P[pg]=exMode.backup;exMode=null;ci=0;ui()}
function openExamples(){
  if(exMode){closeExample();return}
  const o=document.createElement('div');o.id='exChoose';o.style.cssText='position:fixed;inset:0;background:#000a;z-index:9500;overflow:auto;padding:18px';
  o.innerHTML='<div style="max-width:920px;margin:0 auto"><div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:10px"><h2 style="color:#fff;text-align:center;font-family:Fredoka,sans-serif;margin:0">100 Contoh Game Coding</h2><button id="exClose" style="border:0;border-radius:999px;padding:8px 16px;background:#fff;color:#3a2b35;font-weight:800">Tutup</button></div><div id="exGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px"></div></div>';
  document.body.append(o);
  o.querySelector('#exClose').onclick=()=>o.remove();const grid=o.querySelector('#exGrid');
  EXAMPLES.forEach((lv,i)=>{const b=document.createElement('button');b.className='glossy-btn gb-sm';b.dataset.theme='pink';b.innerHTML=`<span>${i+1}. ${lv.text.replace(/^Level \d+: /,'')}</span>`;b.style.cssText='white-space:normal;text-align:left;justify-content:flex-start';b.onclick=()=>{o.remove();loadExample(i)};grid.append(b)});
  o.onclick=e=>{if(e.target==o)o.remove()};
}
let pg=0,ci=0,cat=1,grid=0,run=0,rec=null,ac;
const GX=72,GY=68;
const page=()=>P[pg],cur=()=>page().c[ci];
const live=c=>c.v||(c.v={r:0,z:1,h:0,m:'',sp:2,d:0});
const clean=(k,v)=>['v','el','on','again'].includes(k)?undefined:v;
function store(){try{localStorage.cw=JSON.stringify(P,clean)}catch(e){}}
function draw(c){if(!c.el)return;const v=live(c),e=c.el;e.style.left=c.x*5+2.5+'%';e.style.top=c.y*6.667+3.3+'%';e.style.display=v.h?'none':'';e.style.transition=`left ${v.d}ms linear,top ${v.d}ms linear`;e.firstChild.style.cssText=`rotate:${v.r}deg;scale:${v.z};transition:.2s`;e.lastChild.textContent=v.m;e.lastChild.hidden=!v.m}
function stage(){const S=$('#edStage'),p=page();S.innerHTML=BG[p.bg]+(grid?'<div class="grid"></div>':'')+'<div class="txt"></div>';S.querySelector('.txt').textContent=p.text;
p.c.forEach((c,i)=>{const e=c.el=document.createElement('div');e.className='sp';e.innerHTML=`<img src="${ART[c.k]}" alt="${c.k}"><div class="say"></div>`;S.append(e);draw(c);
e.onpointerdown=ev=>{ev.preventDefault();let moved=0;const r=S.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY;
onpointermove=m=>{if(Math.hypot(m.clientX-sx,m.clientY-sy)<8&&!moved)return;moved=1;live(c).d=0;c.x=c.hx=Math.max(0,Math.min(19,(m.clientX-r.left)/r.width*20|0));c.y=c.hy=Math.max(0,Math.min(14,(m.clientY-r.top)/r.height*15|0));draw(c)};
onpointerup=()=>{onpointermove=onpointerup=null;ci=i;if(!moved){petCat(c);fire('tap',c)}ui()}}})
S.insertAdjacentHTML('beforeend','<pre id="mon"></pre>');mon();
if(p.c.some(c=>(c.s||[]).some(st=>st.b[0]?.t=='key'))){const k=document.createElement('div');k.className='keys';Object.keys(DIR).forEach(d=>{const x=document.createElement('button');x.innerHTML=ic(I[d]);x.ariaLabel=DIR[d];x.onclick=()=>fire('key',null,d);k.append(x)});S.append(k)}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function pop(){ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(700,t);o.frequency.exponentialRampToValueAtTime(150,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.16)}
const SAPA=['Meow! Halo!','Hehe, geli!','Purr… purr…','Ayo main lagi!','Klik dua kali = aku berputar!','Kamu teman terbaikku!'];
function petCat(c){const v=live(c);if(window.CWMEOW)CWMEOW();
 const S=$('#edStage');if(S&&window.CWPETFX){const r=S.getBoundingClientRect();window.CWPETFX(S,(c.x*5+2.5)/100*r.width,(c.y*6.667+3.3)/100*r.height,8)}
 const ph=SAPA[Math.random()*SAPA.length|0];v.m=ph;draw(c);clearTimeout(c._petT);c._petT=setTimeout(()=>{if(v.m==ph){v.m='';draw(c)}},1900);
 const now=performance.now(),dbl=now-(c._pet||0)<380;c._pet=now;const img=c.el&&c.el.firstChild;if(img)img.animate(dbl?[{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-36px) rotate(180deg)'},{transform:'translateY(0) rotate(360deg)'}]:[{transform:'scale(1.15,.8)'},{transform:'scale(.9,1.15) translateY(-16px)'},{transform:'scale(1,1)'}],{duration:dbl?550:420,easing:'ease-out'});}
function fire(t,who,msg){const jobs=[];(who?[who]:page().c).forEach(c=>c.s.forEach(s=>{const h=s.b[0];if(h&&h.t==t&&(t!='get'||(h.n||0)==msg)&&(t!='key'||(h.k||'right')==msg))jobs.push(exec(c,s))}));return Promise.all(jobs)}
async function exec(c,s){if(s.on)return;const id=s.on={run,c};await seq(c,s.b,id);if(s.on==id)s.on=0;
 if(s.again&&id.run==run){s.again=0;exec(c,s);return}
 const g=page().goal;
 if(g&&c.k=='Kucing'&&c.x==g.x&&c.y==g.y&&(!g.v||Object.entries(g.v).every(([k,v])=>+V[k]>=v))){
   const vv=live(c);vv.m='Hebat!';draw(c);pop();
   setTimeout(()=>{if(exMode){const ni=exMode.idx+1;if(ni<EXAMPLES.length){exMode.idx=ni;P[pg]=JSON.parse(JSON.stringify(EXAMPLES[ni]));ci=0;ui()}else closeExample()}else if(pg<P.length-1){pg++;ci=0;ui()}},1200);
 }}
const dead=id=>id.run!=run||id.kill;
async function seq(c,list,id){for(const b of list){if(dead(id))return;await step(c,b,id)}
if(list.at(-1)?.t=='forever'&&!dead(id)){await sleep(30);return seq(c,list,id)}}
async function step(c,b,id){const v=live(c),t=b.t,n=t in NUM?Math.max(0,Math.min(99,+val(b.n??NUM[t])||0)):b.n??0,ms=[0,420,220,90][v.sp];b.el?.classList.add('run');v.d=ms;
const dir={right:[1,0],left:[-1,0],up:[0,-1],down:[0,1]}[t];
if(dir)for(let i=0;i<n&&!dead(id);i++){c.x=(c.x+dir[0]+20)%20;c.y=(c.y+dir[1]+15)%15;draw(c);await sleep(ms);bump(c)}
else if(t=='cw'||t=='ccw'){v.r+=(t=='cw'?30:-30)*n;draw(c);await sleep(ms*n/2)}
else if(t=='hop'){const y=c.y;c.y=Math.max(0,y-n);draw(c);await sleep(ms);bump(c);c.y=y;draw(c);await sleep(ms)}
else if(t=='home'){c.x=c.hx;c.y=c.hy;draw(c);await sleep(ms);bump(c)}
else if(t=='say'){v.m=b.x??'Halo!';draw(c);await sleep(1600);v.m='';draw(c)}
else if(t=='grow'||t=='shrink'||t=='size'){v.z=t=='size'?1:Math.max(.3,Math.min(3,v.z+(t=='grow'?.1:-.1)*n));draw(c);await sleep(ms)}
else if(t=='hide'||t=='show'){v.h=t=='hide';draw(c);await sleep(ms)}
else if(t=='pop'){pop();await sleep(200)}
else if(t=='rec'){if(c.a){const a=new Audio(c.a);a.play();await new Promise(r=>{a.onended=r;setTimeout(r,5000)})}}
else if(t=='wait')await sleep(n*100);
else if(t=='speed'){v.sp=+(b.n??2)}
else if(t=='stop'){c.s.forEach(s=>s.on&&s.on!=id&&(s.on.kill=1,s.on=0))}
else if(t=='repeat')for(let i=0;i<n&&!dead(id);i++)await body(c,b,id);
else if(t=='if'){if(test(b))await body(c,b,id)}
else if(t=='until')for(let i=0;i<500&&!test(b)&&!dead(id);i++)await body(c,b,id);
else if(t=='touch'){const w=b.w||'tepi';if(w=='tepi'?c.x<1||c.x>18||c.y<1||c.y>13:page().c.some(o=>o!=c&&o.k==w&&Math.abs(o.x-c.x)<2&&Math.abs(o.y-c.y)<2))await body(c,b,id)}
else if(t=='setv'||t=='addv'){const k=b.v||Object.keys(V)[0],x=val(b.x??1);V[k]=t=='setv'?x:(+V[k]||0)+(+x||0);keepV();mon();await sleep(60)}
else if(t=='sayv'){v.m=String(V[b.v||Object.keys(V)[0]]);draw(c);await sleep(1400);v.m='';draw(c)}
else if(t=='random'){c.x=Math.random()*20|0;c.y=Math.random()*15|0;draw(c);await sleep(ms);bump(c)}
else if(t=='ask'){const f=document.createElement('input');f.className='ask';f.placeholder=b.x||'Siapa namamu?';$('#edStage').append(f);f.focus();await new Promise(r=>{f.onkeydown=e=>e.key=='Enter'&&r();const w=setInterval(()=>{if(dead(id)){clearInterval(w);r()}},200)});V.jawaban=f.value;f.remove();keepV();mon()}
else if(t=='send')await fire('get',null,b.n||0);
else if(t=='page'){const to=+(b.n??0);if(P[to]){halt();pg=to;ci=0;ui();fire('flag')}}
else await sleep(30);
b.el?.classList.remove('run')}
async function body(c,b,id){for(const k of b.c||[])if(!dead(id))await step(c,k,id);await sleep(20)}
function bump(a){page().c.forEach(o=>{if(o!=a&&!live(o).h&&!live(a).h&&Math.abs(o.x-a.x)<2&&Math.abs(o.y-a.y)<2){fire('bump',a);fire('bump',o)}})}
function halt(){run++;page().c.forEach(c=>{c.s.forEach(s=>s.on=0);live(c).m=''});document.querySelectorAll('.run').forEach(e=>e.classList.remove('run'))}
function reset(){halt();page().c.forEach(c=>{c.x=c.hx;c.y=c.hy;c.v=0});stage()}
function block(b,inPal){const d=document.createElement('div'),D=DEF[b.t];d.className='b'+(BOX.includes(b.t)&&!inPal?' rep':'');d.style.setProperty('--c',D.c);d.innerHTML=`<div style="display:grid;place-items:center">${ic(I[b.t])}${D.n}</div>`;b.el=inPal?null:d;d.data=b;
if(!inPal){const box=d.firstChild;
const add=(key,def,list)=>{const f=document.createElement(list?'select':'input');if(list)f.innerHTML=list.map(([v,n])=>`<option value="${v}">${n}</option>`).join('');f.value=b[key]??def;f.onpointerdown=f.onclick=e=>e.stopPropagation();f.oninput=()=>{b[key]=list&&key=='n'?+f.value:f.value;store()};box.append(f)};
const vars=Object.keys(V).map(k=>[k,k]),t=b.t;
if(t in NUM)add('n',NUM[t]);if(t=='say')add('x','Halo!');if(t=='ask')add('x','Siapa namamu?');
if(t=='get'||t=='send')add('n',0,MSG.map((m,i)=>[i,m]));if(t=='page')add('n',0,P.map((_,i)=>[i,i+1]));if(t=='speed')add('n',2,[[1,'Pelan'],[2,'Sedang'],[3,'Cepat']]);
if(['setv','addv','sayv','if','until'].includes(t))add('v',vars[0][0],vars);
if(t=='if'||t=='until')add('o','=',[['=','='],['>','&gt;'],['<','&lt;']]);
if(['setv','addv','if','until'].includes(t))add('x',t=='addv'?1:t=='setv'?0:10);
if(t=='key')add('k','right',Object.entries(DIR));if(t=='touch')add('w','tepi',[['tepi','Tepi'],...Object.keys(ART).map(k=>[k,k])]);
if(BOX.includes(t)){const body=document.createElement('div');body.className='body';body.list=b.c=b.c||[];b.c.forEach(k=>body.append(block(k)));d.append(body)}}
return d}
function nearCode(C,x,y,pad){const r=C.getBoundingClientRect();return x>r.left-pad&&x<r.right+pad&&y>r.top-pad&&y<r.bottom+pad}
function freeSpot(gw,gh){const C=$('#code'),rects=[...C.children].map(s=>({x:s.offsetLeft,y:s.offsetTop,w:s.offsetWidth,h:s.offsetHeight}));const busy=(x,y)=>rects.some(q=>x<q.x+q.w+6&&x+gw+6>q.x&&y<q.y+q.h+6&&y+gh+6>q.y);for(let y=0;y<1600;y+=GY)for(let x=0;x<900;x+=GX){if(!busy(x,y))return{x,y}}return{x:0,y:0}}
function placeStack(take,px,py,gw,gh){const C=$('#code'),r=C.getBoundingClientRect();if(!nearCode(C,px,py,36))return false;
 const qx=Math.min(Math.max(px,r.left+4),r.right-4),qy=Math.min(Math.max(py,r.top+4),r.bottom-4);
 const hit=document.elementFromPoint(qx,qy);if(!hit||!C.contains(hit))return false;
 let t=hit.closest('.body')||hit.closest('.stack');
 if(t){const i=[...t.children].filter(x=>{const q=x.getBoundingClientRect();return q.left+q.width/2<qx}).length;t.list.splice(i,0,...take);return true}
 const ox=qx-r.left+C.scrollLeft,oy=qy-r.top+C.scrollTop,gx0=Math.round((ox-gw/2)/GX),gy0=Math.round((oy-gh/2)/GY);
 const rects=[...C.children].map(s=>({x:s.offsetLeft,y:s.offsetTop,w:s.offsetWidth,h:s.offsetHeight}));
 const busy=(x,y)=>rects.some(q=>x<q.x+q.w+6&&x+gw+6>q.x&&y<q.y+q.h+6&&y+gh+6>q.y);
 let best=null;for(let dx=-12;dx<=12;dx++)for(let dy=-12;dy<=12;dy++){const x=Math.max(0,(gx0+dx)*GX),y=Math.max(0,(gy0+dy)*GY);if(busy(x,y))continue;const dd=dx*dx+dy*dy;if(!best||dd<best.d)best={x,y,d:dd}}
 if(!best)best={x:Math.max(0,gx0*GX),y:Math.max(0,gy0*GY)};
 cur().s.push({x:best.x,y:best.y,b:take});return true}
function drag(e,el){e.preventDefault();e.stopPropagation();const sx=e.clientX,sy=e.clientY,inPal=el.parentNode.id=='pal',box=el.parentNode,C=$('#code');let g=null,take=null,gr=null;
const move=m=>{const dx=m.clientX-sx,dy=m.clientY-sy;if(!g){if(Math.hypot(dx,dy)<7)return;
 g=document.createElement('div');g.className='ghost';
 if(inPal){take=[JSON.parse(JSON.stringify({t:el.data.t}))];g.append(el.cloneNode(true))}
 else{const i=box.list.indexOf(el.data);if(i<0)return;take=box.list.splice(i);[...box.children].slice(i).forEach(x=>g.append(x))}
 document.body.append(g);gr=g.getBoundingClientRect()}
 g.style.left=(m.clientX-28)+'px';g.style.top=(m.clientY-30)+'px';g.classList.toggle('out',!nearCode(C,m.clientX,m.clientY,36))};
const up=m=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
 if(!g){
  if(inPal){const nb={t:el.data.t},w=el.offsetWidth||58,h=el.offsetHeight||58,sp=freeSpot(w,h);cur().s.push({x:sp.x,y:sp.y,b:[nb]});code();store();return}
  const st=cur().s.find(s=>s.el&&s.el.contains(el));if(st){halt();exec(cur(),st)}return}
 g.remove();const w=Math.max(40,gr?gr.width:el.offsetWidth||58),h=Math.max(40,gr?gr.height:el.offsetHeight||58);
 placeStack(take,m.clientX,m.clientY,w,h);
 cur().s=cur().s.filter(s=>s.b.length);code();store()};
addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
function code(){const C=$('#code');C.innerHTML='';cur().s.forEach(s=>{s.x=Math.max(0,Math.round(s.x/GX)*GX);s.y=Math.max(0,Math.round(s.y/GY)*GY);const d=s.el=document.createElement('div');d.className='stack';d.list=s.b;d.style.left=s.x+'px';d.style.top=s.y+'px';s.b.forEach(b=>d.append(block(b)));C.append(d)});C.onpointerdown=e=>{const b=e.target.closest('.b');if(b)drag(e,b)}}
function btn(to,d,label,fn,col){const b=document.createElement('button');b.className='r';b.title=b.ariaLabel=label;b.innerHTML=ic(d);if(col)b.style.cssText=`background:${col};color:#fff`;b.onclick=fn;$(to).append(b);return b}
function thumb(to,html,on,pick,del){const d=document.createElement('div');d.className='th'+(on?' on':'');d.innerHTML=html;d.onclick=pick;if(del){const x=document.createElement('span');x.className='x';x.textContent='×';x.onclick=e=>{e.stopPropagation();halt();del();store();ui()};d.append(x)}$(to).append(d)}
function choose(items,done){const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:#000a;display:flex;flex-wrap:wrap;gap:12px;align-content:center;justify-content:center;padding:20px;z-index:9500';items.forEach((h,i)=>{const b=document.createElement('button');b.style.cssText='width:100px;height:80px;border-radius:14px;background:#fff;overflow:hidden';b.innerHTML=h;b.onclick=()=>{done(i);o.remove();store();ui()};o.append(b)});o.onclick=e=>e.target==o&&o.remove();document.body.append(o)}
function pal(){$('#pal').innerHTML='';CAT[cat][1].forEach(s=>{const d=block({t:s.split(':')[0]},1);d.onpointerdown=e=>drag(e,d);$('#pal').append(d)});if(cat==6){const f=document.createElement('input'),n=document.createElement('button');f.placeholder='nama variabel';f.className='new';n.textContent='Buat';n.className='new';n.onclick=()=>{const k=f.value.trim().replace(/[<>"&]/g,'');if(k&&!Object.hasOwn(V,k)){V[k]=0;keepV();ui()}};$('#pal').prepend(f,n)}} /* palet saja: ganti kategori tidak membangun ulang panggung/workspace */
function ui(){['#top','#chars','#pages','#cats','#pal'].forEach(s=>$(s).innerHTML='');const p=page();
btn('#top',I.home,'Peta',()=>{halt();$('#ed').style.display='none';$('#mn').style.display='flex'});
const mid=document.createElement('div');mid.className='row hide';mid.id='tools';$('#top').append(mid);
btn('#tools',I.grid,'Kotak',()=>{grid^=1;stage()});
btn('#tools',I.show,'Latar',()=>choose(BG,i=>p.bg=i));
btn('#tools',I.text,'Judul adegan',()=>{const f=document.createElement('input');f.value=p.text;f.placeholder='Judul';f.style.cssText='position:fixed;top:64px;left:20%;width:60%;padding:10px;border-radius:12px;z-index:9500';document.body.append(f);f.focus();f.onkeydown=e=>e.key=='Enter'&&f.blur();f.onblur=()=>{p.text=f.value;f.remove();store();stage()}});
const mic=btn('#tools',I.rec,'Rekam suara',async()=>{if(rec)return rec.stop();try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),c=cur(),d=[];rec=new MediaRecorder(st);rec.ondataavailable=e=>d.push(e.data);rec.onstop=()=>{const f=new FileReader();f.onload=()=>{c.a=f.result;store()};f.readAsDataURL(new Blob(d,{type:rec.mimeType}));st.getTracks().forEach(t=>t.stop());rec=null;mic.style.background=''};rec.start();mic.style.background='#f04452'}catch(e){mic.title='Mikrofon tidak bisa dipakai';mic.style.opacity=.4}});
const go=document.createElement('div');go.className='row';go.id='go';$('#top').append(go);
btn('#go',I.full,'Layar penuh',()=>{$('#ed').firstElementChild.parentNode.classList.toggle('big');document.body.id=document.body.id?'':'full'});
btn('#go',I.reset,'Ulang posisi',reset);btn('#go',I.stop,'Berhenti',halt,'#e5484d');btn('#go',I.trash,'Bersihkan',()=>{cur().s=[];halt();code();store()},'#f7931e');btn('#go',I.flag,'Jalankan',()=>{halt();fire('flag')},'#2fa45a');
const exBtn=btn('#go',I.page,'Example',openExamples,'#ff5d8f');exBtn.style.width='auto';exBtn.style.padding='0 14px';exBtn.style.borderRadius='999px';exBtn.innerHTML=ic(I.page)+'<span style="font-size:12px;font-weight:700">Example</span>';
if(exMode){const fb=btn('#go',I.flag,'Isi blok contoh',()=>{const ex=EXAMPLES[exMode.idx];if(!ex)return;halt();cur().c[0].s=[{x:GX,y:GY,b:JSON.parse(JSON.stringify(ex.sol||[]))}];code();store();ui()},'#3b8fe8');fb.style.width='auto';fb.style.padding='0 14px';fb.style.borderRadius='999px';fb.innerHTML=ic(I.flag)+'<span style="font-size:12px;font-weight:700">Isi contoh</span>'}
p.c.forEach((c,i)=>thumb('#chars',`<img src="${ART[c.k]}" alt="${c.k}">`,i==ci,()=>{ci=i;document.querySelectorAll('#chars .th').forEach((t,j)=>t.classList.toggle('on',j==ci));code()},p.c.length>1&&i==ci&&(()=>{p.c.splice(i,1);ci=0})));
thumb('#chars',ic(I.grow),0,()=>choose(Object.values(ART).map(a=>`<img src="${a}" style="width:80px;height:70px;object-fit:contain">`),i=>{p.c.push(mkc(Object.keys(ART)[i],4+p.c.length*3%14));ci=p.c.length-1}));
P.forEach((q,i)=>thumb('#pages',`<b>${i+1}</b>`,i==pg,()=>{halt();pg=i;ci=0;ui()},P.length>1&&i==pg&&(()=>{P.splice(i,1);pg=0;ci=0})));
if(P.length<4)thumb('#pages',ic(I.grow),0,()=>{halt();P.push(mkp());pg=P.length-1;ci=0;store();ui()});
CAT.forEach(([col],i)=>{const b=document.createElement('button');b.style.setProperty('--c',col);b.className=i==cat?'on':'';b.textContent=['Pemicu','Gerak','Tampilan','Suara','Kendali','Akhir','Variabel','Logika'][i];b.onclick=()=>{cat=i;document.querySelectorAll('#cats button').forEach((x,j)=>x.classList.toggle('on',j==i));pal()};$('#cats').append(b)});
pal();
stage();code()}
addEventListener('keydown',e=>{const d=e.key.startsWith('Arrow')&&e.key.slice(5).toLowerCase();if(d&&$('#ed').style.display=='flex'&&e.target.tagName!='INPUT'){e.preventDefault();fire('key',null,d)}});
window.CWOpenEditor=function(){var e=document.querySelector("#ed");var cp=document.getElementById('catInfoPop');if(cp)cp.hidden=true;e.style.display="flex";ui()};
})();
