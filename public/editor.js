(function(){
document.head.insertAdjacentHTML('beforeend','<style>#edStage>canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#ed .vb{display:inline-flex;align-items:center;gap:3px;background:var(--c);color:#fff;border-radius:8px;padding:2px 5px;box-shadow:inset 0 -3px 0 #0003;font:800 10px/1.1 Nunito,system-ui;white-space:nowrap;touch-action:none;cursor:grab}#ed .vb .vbi{display:grid;place-items:center;width:18px;height:18px;flex:none}#ed .vb .vbi svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}#ed .vb .vbl{white-space:nowrap}#ed .vb .vs{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:22px;background:#fff;border-radius:5px;padding:0 2px;color:#3a2b35}#ed .vb .vs input,#ed .vb .vs select{width:34px;border:0;background:transparent;font:800 11px Nunito,system-ui;color:#3a2b35;text-align:center}#ed .vb .vs input[type=color]{width:22px;height:20px;padding:0;border:0;background:none}#ed .vb .vs input[type=checkbox]{width:16px;height:16px}#ed .body.else{margin-left:14px;border-left:3px dashed #0003}#ed .b .vs{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}#ed .b .vs input,#ed .b .vs select{width:44px}</style>');
const $=s=>document.querySelector(s),ic=d=>`<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const I={flag:'M6 21V4h12l-3 4 3 4H6',tap:'M9 11V5a2 2 0 014 0v6l5 2-2 8H10l-5-7z',bump:'M3 12h6M21 12h-6M12 4v4M12 16v4M9 9l3 3-3 3',get:'M3 6h18v12H3zM3 6l9 7 9-7',send:'M3 11l18-8-6 18-3-7z',
right:'M4 12h15M13 5l7 7-7 7',left:'M20 12H5M11 5l-7 7 7 7',up:'M12 20V5M5 11l7-7 7 7',down:'M12 4v15M5 13l7 7 7-7',cw:'M20 12a8 8 0 11-3-6M17 2v5h-5',ccw:'M4 12a8 8 0 103-6M7 2v5h5',hop:'M3 19C6 2 18 2 21 19M16 16l5 3 2-6',home:'M3 11l9-8 9 8M6 10v10h12V10',
say:'M4 4h16v12H11l-5 5v-5H4z',grow:'M12 5v14M5 12h14',shrink:'M5 12h14',size:'M5 5h14v14H5z',hide:'M3 3l18 18M4 12c4-7 12-7 16 0',show:'M2 12c5-9 15-9 20 0-5 9-15 9-20 0zM12 10v4',
pop:'M4 9h4l6-5v16l-6-5H4zM18 9q3 3 0 6',rec:'M12 3v10M6 11q6 9 12 0M12 17v4',wait:'M12 7v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18',stop:'M6 6h12v12H6z',speed:'M4 6l8 6-8 6zM13 6l8 6-8 6z',repeat:'M17 3l4 4-4 4M3 12V7h18M7 21l-4-4 4-4M21 12v5H3',
end:'M7 4v16M17 4v16',forever:'M7 8c7 0 3 8 10 8s3-8 0-8-3 8-10 8-7-8 0-8',page:'M6 3h9l4 4v14H6zM9 13h7M13 10l3 3-3 3',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',grid:'M4 4h16v16H4zM4 12h16M12 4v16',text:'M5 6V4h14v2M12 4v16',reset:'M4 12a8 8 0 103-6M7 2v5h5',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6'};
const CAT=[['#e8b400',['flag:Mulai','tap:Disentuh','bump:Tabrak','get:Terima','send:Kirim']],['#3b8fe8',['right:Kanan','left:Kiri','up:Naik','down:Turun','cw:Putar','ccw:Balik','hop:Lompat','home:Pulang','glide:Menggeser','goto:Pindah','setx:Atur X','changex:Ubah X','sety:Atur Y','changey:Ubah Y']],['#9b5fd0',['say:Ucap','grow:Besar','shrink:Kecil','size:Normal','hide:Sembunyi','show:Muncul','think:Pikiran','ghost:Transparan','bright:Terang','backdrop:Latar','nextbg:Latar Brugibu']],['#45b36b',['pop:Pop','rec:Rekaman']],['#f7931e',['wait:Tunggu','stop:Stop','speed:Laju','repeat:Ulangi','ifelse:Jika Jika Tidak','repeatuntil:Ulangi Sampai','waituntil:Tunggu Sampai','stopall:Hentikan Semua']],['#e5484d',['end:Selesai','forever:Selamanya','page:Halaman']],['#d9531e',['setv:Atur','addv:Tambah','sayv:Sebut']],['#1f9e90',['if:Jika','until:Sampai','touch:Kena','ask:Tanya']],['#6c5ce7',['add:tambah','sub:kurang','mul:kali','div:bagi','mod:sisa','rand:acak','round:bulatkan','abs:mutlak','join:gabung','letter:huruf','length:panjang','contains:mengandung','gt:lebih dari','lt:kurang dari','eq:sama','and:dan','or:atau','not:tidak']],['#00b894',['keyq:Tombol?','mousedown:Kursor?','mousex:X Kursor','mousey:Y Kursor','timer:Waktu','answer:Jawaban','touching:Menyentuh?']],['#e17055',['stamp:Tandai','setcolor:Warna Pen','changecolor:Ubah Warna','erase:Hapus Coretan','resettimer:Reset Waktu']],['#d63031',['broadcast:Kirim','broadcastwait:Kirim+Tunggu','recv:Saat Menerima']]];
CAT[0][1].push('key:Tombol');CAT[1][1].push('random:Acak');
Object.assign(I,{key:'M3 7h18v10H3zM7 14h10',random:'M4 7h4l8 10h4M4 17h4l8-10h4',setv:'M5 9h14M5 15h14',addv:'M7 12h10M12 7v10',sayv:I.say,if:'M12 3l9 9-9 9-9-9z',until:I.repeat,touch:I.bump,ask:'M9 9q0-4 3-4t3 3q0 2-3 4v2M12 18v1'});
Object.assign(I,{
 add:'M4 18h16M9 6v12M15 6v12',sub:'M4 18h16M7 12h14',mul:'M6 6l12 12M18 6L6 18',div:'M6 8h12M6 16h12M9 8v.01M15 16v.01',mod:'M7 7l10 10M17 7L7 17M5 12h14',
 rand:'M12 3a9 9 0 100 18 9 9 0 000-18zm0 4v5l3 2',round:'M12 3a9 9 0 100 18 9 9 0 000-18zm0 4v5',abs:'M4 12h16M8 8l4-4 4 4M8 16l4 4 4-4',
 join:'M4 8h16M4 16h16',letter:'M5 6h14M5 12h14M5 18h14',length:'M5 6h14M5 12h14M5 18h14',contains:'M4 7h16v10H4zM8 12h8',
 gt:'M6 6l10 6-10 6',lt:'M18 6L8 12l10 6',eq:'M6 7h12M6 17h12',and:'M4 8h16M4 16h16M8 8v8M16 8v8',or:'M4 8h16M4 16h16M12 4v16',not:'M12 4v16M5 8l14 8',
 keyq:'M4 7h16v10H4zM8 14h8',mousedown:'M5 8l14 8-5 1-5-5-4 4-2-4z',mousex:'M4 16h16M8 12V8m4 8V4m4 8v-4',mousey:'M4 8h16M8 12V8m4 8V4m4 8v-4',
 timer:'M12 4v8l5 3M12 3a9 9 0 100 18 9 9 0 000-18z',answer:'M6 4h12v12l-6 4-6-4z',touching:'M4 12h16M12 4v16',
 stamp:'M12 3l8 8-8 8-8-8z',setcolor:'M12 3a9 9 0 000 18c2 0 3-1 3-2 0-1-1-2-1-3 0-2 2-3 2-5a5 5 0 00-4-5z',erase:'M5 15l10-10 5 5-10 10z',
 broadcast:'M4 12l16-8-6 16-3-7z',broadcastwait:'M4 12l16-8-6 16-3-7zM4 12v8',recv:'M4 12l16-8-6 16-3-7z',
 glide:'M4 20C8 8 16 8 20 4',goto:'M4 16L16 4M10 4h6v6',setx:'M4 8h16M8 4v8m4 0v8m4-8v8',changex:'M4 8h16M8 4v8m4 0v8m4-8v8',
 sety:'M4 8h16M8 4v8m4 0v8m4-8v8',changey:'M4 8h16M8 4v8m4 0v8m4-8v8',think:'M12 12a4 4 0 100-8 4 4 0 000 8zm-6 6a3 3 0 003 3',
 ghost:'M12 3a9 9 0 100 18 9 9 0 000-18zm0 4v6',bright:'M12 4v16M4 12h16',backdrop:'M4 5h16v14H4zM4 10h16',nextbg:'M4 5h16v14H4zM14 8l4 2-4 2',
 ifelse:'M12 3l9 9-9 9-9-9z',repeatuntil:'M17 3l4 4-4 4M3 12V7h18M7 21l-4-4 4-4M21 12v5H3',waituntil:'M12 7v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18',
 stopall:'M6 6h12v12H6zM4 4h16v16H4z',resettimer:'M12 4v8l5 3M12 3a9 9 0 100 18 9 9 0 000-18z',
 clear:'M6 3h9l4 4v14H6zM9 7v12M15 7v12M9 11h6M9 15h6',export:'M12 3v12m0 0l-4-4m4 4l4-4M4 19h16',import:'M12 21V9m0 0l-4 4m4-4l4 4M4 5h16'
});
const BOX=['repeat','if','until','touch','ifelse','repeatuntil','waituntil'],DIR={left:'Kiri',right:'Kanan',up:'Atas',down:'Bawah'};
let V={skor:0};try{V=JSON.parse(localStorage.cwv)}catch(e){}
const keepV=()=>{try{localStorage.cwv=JSON.stringify(V)}catch(e){}};
['skor','langkah','poin','bintang'].forEach(k=>{if(!(k in V))V[k]=0}); /* variabel bawaan utk level coding */
const KEYS=['right','left','up','down','space','enter','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
const VALBL=new Set(['add','sub','mul','div','mod','rand','round','abs','join','letter','length','contains','gt','lt','eq','and','or','not','keyq','mousedown','mousex','mousey','timer','answer','touching']);
const VINS={
 add:{x:{t:'num',d:0},y:{t:'num',d:0}},sub:{x:{t:'num',d:0},y:{t:'num',d:0}},mul:{x:{t:'num',d:0},y:{t:'num',d:0}},
 div:{x:{t:'num',d:1},y:{t:'num',d:0}},mod:{x:{t:'num',d:0},y:{t:'num',d:1}},rand:{x:{t:'num',d:1},y:{t:'num',d:10}},
 round:{x:{t:'num',d:0}},abs:{x:{t:'num',d:0}},join:{x:{t:'str',d:''},y:{t:'str',d:''}},
 letter:{x:{t:'num',d:1},y:{t:'str',d:''}},length:{x:{t:'str',d:''}},contains:{x:{t:'str',d:''},y:{t:'str',d:''}},
 gt:{x:{t:'num',d:0},y:{t:'num',d:0}},lt:{x:{t:'num',d:0},y:{t:'num',d:0}},eq:{x:{t:'num',d:0},y:{t:'num',d:0}},
 and:{x:{t:'bool',d:0},y:{t:'bool',d:0}},or:{x:{t:'bool',d:0},y:{t:'bool',d:0}},not:{x:{t:'bool',d:0}},
 keyq:{x:{t:'key',d:'right'}},touching:{x:{t:'target',d:'tepi'}}
};
const isVal=b=>!!(b&&typeof b==='object'&&!Array.isArray(b)&&DEF[b.t]&&VALBL.has(b.t));
const newVal=t=>{const b={t},spec=VINS[t]||{};for(const k in spec)b[k]=spec[k].d;return b};
const mouse={x:0,y:0,down:false},keysDown=new Set();let timerStart=performance.now();
function evalVal(b){const g=val;switch(b.t){
 case 'add':return (+g(b.x))+(+g(b.y));
 case 'sub':return (+g(b.x))-(+g(b.y));
 case 'mul':return (+g(b.x))*(+g(b.y));
 case 'div':return (+g(b.x))/(+g(b.y)||1);
 case 'mod':return (+g(b.x))%(+g(b.y)||1);
 case 'rand':return Math.floor(g(b.x)+Math.random()*(g(b.y)-g(b.x)+1));
 case 'round':return Math.round(+g(b.x));
 case 'abs':return Math.abs(+g(b.x));
 case 'join':return String(g(b.x))+String(g(b.y));
 case 'letter':{const s=String(g(b.y)),i=Math.floor(+g(b.x))-1;return s[i]??''}
 case 'length':return String(g(b.x)).length;
 case 'contains':return String(g(b.x)).includes(String(g(b.y)));
 case 'gt':return +g(b.x)>+g(b.y);
 case 'lt':return +g(b.x)<+g(b.y);
 case 'eq':return g(b.x)==g(b.y);
 case 'and':return !!(g(b.x)&&g(b.y));
 case 'or':return !!(g(b.x)||g(b.y));
 case 'not':return !g(b.x);
 case 'keyq':return keysDown.has(b.x||'right');
 case 'mousedown':return mouse.down;
 case 'mousex':return mouse.x;
 case 'mousey':return mouse.y;
 case 'timer':return (performance.now()-timerStart)/1000;
 case 'answer':return V.jawaban??'';
 case 'touching':return touching(b.x||'tepi');
 default:return 0};
}
function val(v){if(isVal(v))return evalVal(v);if(Object.hasOwn(V,v))return V[v];const m=/^(-?\d+)\.\.(-?\d+)$/.exec(v);if(m)return +m[1]+Math.floor(Math.random()*(m[2]-m[1]+1));return v!==''&&!isNaN(v)?+v:v}
function test(b){const a=V[b.v||Object.keys(V)[0]],x=val(b.x??10);return b.o=='>'?+a>+x:b.o=='<'?+a<+x:b.o=='>='?+a>=+x:b.o=='<='?+a<=+x:b.o=='!='?a!=x:a==x}
function touching(w){const c=cur();if(w=='tepi')return c.x<1||c.x>18||c.y<1||c.y>13;return page().c.some(o=>o!=c&&o.k==w&&Math.abs(o.x-c.x)<2&&Math.abs(o.y-c.y)<2)}
function mon(){const m=$('#mon');if(m)m.textContent=Object.entries(V).map(([k,v])=>k+': '+v).join('\n')}
const DEF={};CAT.forEach(([c,l])=>l.forEach(s=>{const[t,n]=s.split(':');DEF[t]={c,n,value:VALBL.has(t)}}));
const NUM={right:1,left:1,up:1,down:1,cw:1,ccw:1,hop:2,grow:2,shrink:2,wait:10,repeat:4},MSG=['Merah','Jingga','Kuning','Hijau','Biru','Ungu'];
const svg=b=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${b}</svg>`);
const eye=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/><circle cx="${x+2}" cy="${y}" r="3.5"/>`;
const ART={Kucing:'assets/Cat_09_Walk.png',Lambai:'assets/Cat_07_Wave.png',Lari:'assets/Cat_05_Run_Right.png',
Katak:'assets/sp_katak.png',Burung:'assets/sp_burung.png',Ikan:'assets/sp_ikan.png',Roket:'assets/sp_roket.png',Mobil:'assets/sp_mobil.png'};
if(window.__CWCOCKATIEL){ART.Kucing='assets/Cockatiel/Cockatiel_01_Idle_Blink_Breathe.gif';ART.Lambai='assets/Cockatiel/Cockatiel_09_Wave_Hello.gif';ART.Lari='assets/Cockatiel/Cockatiel_21_Wing_Flap_Excited.gif'}
const TARGETS=['tepi',...Object.keys(ART)];
const tree=(x,y)=>`<image href="assets/tree_${x<200?'bulat':'apel'}.png" x="${x-36}" y="${y-42}" width="72" height="72"/>`; /* pohon PNG assets/tree_*.png (make_trees.py) */
const scene=(a,b,x='')=>`<svg viewBox="0 0 400 300" preserveAspectRatio="none"><path fill="${a}" d="M0 0h400v300H0z"/><path fill="${b}" d="M0 210q100-45 200-10t200-15v115H0z"/>${x}</svg>`;
const BG=[scene('#bfe3ef','#8fbf78',tree(50,170)+tree(350,160)),scene('#27305c','#6a6f86','<g fill="#fff6b0"><circle cx="330" cy="55" r="22"/><circle cx="70" cy="40" r="3"/><circle cx="160" cy="90" r="3"/></g>'),scene('#8fd0e8','#2f86b5','<circle cx="60" cy="55" r="26" fill="#ffc933"/>'),scene('#f6dfae','#c98f55','<path d="M250 200l55-110 55 110z" fill="#a9704a"/>'),scene('#fff','#fff'),'<img src="assets/peta_landscape_preview.png" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">',...(window.CWBGS||[]).map(b=>`<image href="assets/bg2/${b.id}.webp" x="0" y="0" width="400" height="300" preserveAspectRatio="xMidYMid slice"/>`)];
const mkc=(k,x=10,y=9)=>({k,x,y,hx:x,hy:y,s:[]}),mkp=()=>({bg:0,text:'',c:[mkc('Kucing')]}); /* default: bg scene pertama (siang hari, bukan peta menu) */
let P;try{P=JSON.parse(localStorage.cw)}catch(e){}P=P||[mkp()];
/* Migrasi: bg:5 (peta menu) tidak valid untuk scene editor — reset ke bg:0 */
try{P.forEach(p=>{if(p.bg===5)p.bg=0})}catch(e){}
try{if(new URLSearchParams(location.search).has('cwclear')){localStorage.removeItem('cw');localStorage.removeItem('cwv');P=[mkp()];V={skor:0,langkah:0,poin:0,bintang:0}}}catch(e){}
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
const live=c=>c.v||(c.v={r:0,z:1,h:0,m:'',sp:2,d:0,g:0,b:0,pc:'#ff0000'});
const clean=(k,v)=>['v','el','on','again'].includes(k)?undefined:v;
function store(){try{localStorage.cw=JSON.stringify(P,clean)}catch(e){}}
function draw(c){if(!c.el)return;const v=live(c),e=c.el;e.style.left=c.x*5+2.5+'%';e.style.top=c.y*6.667+3.3+'%';e.style.display=v.h?'none':'';e.style.transition=`left ${v.d}ms linear,top ${v.d}ms linear`;e.firstChild.style.cssText=`rotate:${v.r}deg;scale:${v.z};opacity:${1-(v.g||0)};filter:brightness(${1+(v.b||0)/100});transition:.2s`;e.lastChild.textContent=v.m;e.lastChild.hidden=!v.m}
function stage(){const S=$('#edStage'),p=page();S.innerHTML=BG[p.bg]+'<canvas id="penCanvas" width="400" height="300"></canvas>'+(grid?'<div class="grid"></div>':'')+'<div class="txt"></div>';S.querySelector('.txt').textContent=p.text;
 const pc=$('#penCanvas');if(pc){const x=pc.getContext('2d');x.clearRect(0,0,400,300)}
 p.c.forEach((c,i)=>{const e=c.el=document.createElement('div');e.className='sp';e.innerHTML=`<img src="${ART[c.k]}" alt="${c.k}"><div class="say"></div>`;S.append(e);draw(c);
 e.onpointerdown=ev=>{ev.preventDefault();let moved=0;const r=S.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY;
 onpointermove=m=>{if(Math.hypot(m.clientX-sx,m.clientY-sy)<8&&!moved)return;moved=1;live(c).d=0;c.x=c.hx=Math.max(0,Math.min(19,(m.clientX-r.left)/r.width*20|0));c.y=c.hy=Math.max(0,Math.min(14,(m.clientY-r.top)/r.height*15|0));draw(c)};
 onpointerup=()=>{onpointermove=onpointerup=null;ci=i;if(!moved){petCat(c);fire('tap',c)}ui()}}})
 S.insertAdjacentHTML('beforeend','<pre id="mon"></pre>');mon();
 if(p.c.some(c=>(c.s||[]).some(st=>st.b?.[0]?.t=='key'))){const k=document.createElement('div');k.className='keys';Object.keys(DIR).forEach(d=>{const x=document.createElement('button');x.innerHTML=ic(I[d]);x.ariaLabel=DIR[d];x.onclick=()=>fire('key',null,d);k.append(x)});S.append(k)}}
function penStamp(c){const cv=$('#penCanvas');if(!cv)return;const x=cv.getContext('2d'),cx=(c.x+.5)*20,cy=(c.y+.5)*20;x.save();x.fillStyle=live(c).pc||'#ff0000';x.beginPath();x.arc(cx,cy,12,0,7);x.fill();x.restore();
 const img=new Image();img.onload=()=>{const x2=cv.getContext('2d');x2.save();x2.globalAlpha=1;x2.drawImage(img,cx-22,cy-22,44,44);x2.restore()};img.src=ART[c.k]||''}
function penErase(){const cv=$('#penCanvas');if(cv)cv.getContext('2d').clearRect(0,0,400,300)}
function shiftColor(hex,n){const m=/^#?([0-9a-f]{6})$/i.exec(hex||'');if(!m)return hex;let r=parseInt(m[1].slice(0,2),16)/255,g=parseInt(m[1].slice(2,4),16)/255,b=parseInt(m[1].slice(4,6),16)/255;const max=Math.max(r,g,b),min=Math.min(r,g,b),l=(max+min)/2;let h=0,s=0;if(max!==min){const d=max-min;s=l>.5?d/(2-max-min):d/(max+min);if(max==r)h=(g-b)/d+(g<b?6:0);else if(max==g)h=(b-r)/d+2;else h=(r-g)/d+4;h/=6}const hh=(h*360+n)%360;function hue2rgb(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p}const q=l<.5?l*(1+s):l+s-l,l2=2*l-q;const nr=hue2rgb(l2,q,hh/360),ng=hue2rgb(l2,q,hh/360+1/3),nb=hue2rgb(l2,q,hh/360+2/3);return '#'+[nr,ng,nb].map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('')}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function pop(){ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(700,t);o.frequency.exponentialRampToValueAtTime(150,t+.12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.16)}
const SAPA=['Meow! Halo!','Hehe, geli!','Purr… purr…','Ayo main lagi!','Klik dua kali = aku berputar!','Kamu teman terbaikku!'];
function petCat(c){const v=live(c);if(window.CWMEOW)CWMEOW();
 const S=$('#edStage');if(S&&window.CWPETFX){const r=S.getBoundingClientRect();window.CWPETFX(S,(c.x*5+2.5)/100*r.width,(c.y*6.667+3.3)/100*r.height,8)}
 const ph=SAPA[Math.random()*SAPA.length|0];v.m=ph;draw(c);clearTimeout(c._petT);c._petT=setTimeout(()=>{if(v.m==ph){v.m='';draw(c)}},1900);
 const now=performance.now(),dbl=now-(c._pet||0)<380;c._pet=now;const img=c.el&&c.el.firstChild;if(img)img.animate(dbl?[{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-36px) rotate(180deg)'},{transform:'translateY(0) rotate(360deg)'}]:[{transform:'scale(1.15,.8)'},{transform:'scale(.9,1.15) translateY(-16px)'},{transform:'scale(1,1)'}],{duration:dbl?550:420,easing:'ease-out'});}
function fire(t,who,msg){const jobs=[];(who?[who]:page().c).forEach(c=>c.s.forEach(s=>{const h=s.b[0];if(h&&h.t==t&&(t!='get'||(h.n||0)==msg)&&(t!='recv'||(h.n||0)==msg)&&(t!='key'||(h.k||'right')==msg))jobs.push(exec(c,s))}));return Promise.all(jobs)}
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
else if(t=='say'){v.m=String(val(b.x)??'Halo!');draw(c);await sleep(1600);v.m='';draw(c)}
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
 else if(t=='glide'){const tx=Math.max(0,Math.min(19,+val(b.x))),ty=Math.max(0,Math.min(14,+val(b.y))),dur=Math.max(1,+val(b.t))*1000,sx=c.x,sy=c.y;for(let i=1;i<=10;i++){if(dead(id))return;const e=i/10;c.x=sx+(tx-sx)*e;c.y=sy+(ty-sy)*e;draw(c);await sleep(dur/10)}c.x=tx;c.y=ty;draw(c);bump(c)}
 else if(t=='goto'){c.x=Math.max(0,Math.min(19,+val(b.x)));c.y=Math.max(0,Math.min(14,+val(b.y)));draw(c);bump(c)}
 else if(t=='setx'){c.x=Math.max(0,Math.min(19,+val(b.x)));draw(c);bump(c)}
 else if(t=='changex'){c.x=(c.x+(+val(b.x))+20)%20;draw(c);bump(c)}
 else if(t=='sety'){c.y=Math.max(0,Math.min(14,+val(b.y)));draw(c);bump(c)}
 else if(t=='changey'){c.y=(c.y+(+val(b.y))+15)%15;draw(c);bump(c)}
 else if(t=='think'){v.m=String(val(b.x)??'...');draw(c);await sleep(1600);v.m='';draw(c)}
 else if(t=='ghost'){v.g=Math.max(0,Math.min(100,+val(b.x)))/100;draw(c);await sleep(ms)}
 else if(t=='bright'){v.b=Math.max(0,Math.min(100,+val(b.x)));draw(c);await sleep(ms)}
 else if(t=='backdrop'){page().bg=+(b.n??0);stage();await sleep(ms)}
 else if(t=='nextbg'){page().bg=(page().bg+1)%BG.length;stage();await sleep(ms)}
 else if(t=='stopall'){halt();run++;await sleep(ms)}
 else if(t=='stamp'){penStamp(c);await sleep(ms)}
 else if(t=='setcolor'){live(c).pc=b.x||'#ff0000';await sleep(ms)}
 else if(t=='changecolor'){live(c).pc=shiftColor(live(c).pc||'#ff0000',+val(b.x));await sleep(ms)}
 else if(t=='erase'){penErase();await sleep(ms)}
 else if(t=='resettimer'){timerStart=performance.now();await sleep(ms)}
 else if(t=='broadcast'){fire('recv',null,b.n||0);await sleep(ms)}
 else if(t=='broadcastwait'){await fire('recv',null,b.n||0);await sleep(ms)}
 else if(t=='ifelse'){await body(c,b,id)}
 else if(t=='repeatuntil'){for(let i=0;i<500&&!test(b)&&!dead(id);i++)await body(c,b,id)}
 else if(t=='waituntil'){for(let i=0;i<500&&!test(b)&&!dead(id);i++){await sleep(100);if(dead(id))return}}
 else await sleep(30);
 b.el?.classList.remove('run')}
 async function body(c,b,id){const l=b.t=='ifelse'?(test(b)?b.c:b.el)||[]:b.c||[];for(const k of l)if(!dead(id))await step(c,k,id);await sleep(20)}
function bump(a){page().c.forEach(o=>{if(o!=a&&!live(o).h&&!live(a).h&&Math.abs(o.x-a.x)<2&&Math.abs(o.y-a.y)<2){fire('bump',a);fire('bump',o)}})}
function halt(){run++;page().c.forEach(c=>{c.s.forEach(s=>s.on=0);live(c).m=''});document.querySelectorAll('.run').forEach(e=>e.classList.remove('run'))}
function reset(){halt();page().c.forEach(c=>{c.x=c.hx;c.y=c.hy;c.v=0});stage()}
function vblock(b,inPal){const D=DEF[b.t];if(!D)return document.createElement('div');const d=document.createElement('div');d.className='vb'+(inPal?' pal':'');d.style.setProperty('--c',D.c);d.innerHTML=`<span class="vbi">${ic(I[b.t])}</span><span class="vbl">${D.n}</span>`;const spec=VINS[b.t]||{};
 for(const k in spec){const s=document.createElement('div');s.className='vs';s.dataset.key=k;const cur=b[k],des=spec[k];if(!des)continue;
  if(isVal(cur))s.append(vblock(cur,false));
  else{let f;
   if(des.t=='bool'){f=document.createElement('input');f.type='checkbox';f.checked=!!cur;}
   else if(des.t=='color'){f=document.createElement('input');f.type='color';f.value=cur||des.d||'#ff0000';}
   else if(des.t=='key'||des.t=='target'){f=document.createElement('select');const items=des.t=='key'?KEYS:TARGETS;f.innerHTML=items.map(v=>`<option value="${v}">${v}</option>`).join('');f.value=String(cur??des.d);}
   else {f=document.createElement('input');f.type='number';f.value=cur??des.d;}
   f.dataset.key=k;f.oninput=f.onchange=()=>{b[k]=des.t=='bool'?f.checked:(des.t=='num'?+f.value:f.value);store()};s.append(f);
  }
  d.append(s)}
 d.data=b;return d}
function block(b,inPal){const D=DEF[b.t];if(!D)return document.createElement('div');if(D.value)return vblock(b,inPal);const d=document.createElement('div');d.className='b'+(BOX.includes(b.t)&&!inPal?' rep':'');d.style.setProperty('--c',D.c);d.innerHTML=`<div style="display:grid;place-items:center">${ic(I[b.t])}${D.n}</div>`;b.el=inPal?null:d;d.data=b;
 if(!inPal){const box=d.firstChild;
 const add=(key,def,list)=>{if(isVal(b[key])){box.append(block(b[key],false));return}const f=document.createElement(list?'select':'input');if(list)f.innerHTML=list.map(([v,n])=>`<option value="${v}">${n}</option>`).join('');f.value=b[key]??def;f.dataset.key=key;f.onpointerdown=f.onclick=e=>e.stopPropagation();f.oninput=()=>{b[key]=list&&key=='n'?+f.value:f.value;store()};box.append(f)};
 const vars=Object.keys(V).map(k=>[k,k]),t=b.t;
 if(t in NUM)add('n',NUM[t]);if(t=='say')add('x','Halo!');if(t=='ask')add('x','Siapa namamu?');
 if(t=='get'||t=='send')add('n',0,MSG.map((m,i)=>[i,m]));if(t=='page')add('n',0,P.map((_,i)=>[i,i+1]));if(t=='speed')add('n',2,[[1,'Pelan'],[2,'Sedang'],[3,'Cepat']]);
 if(['setv','addv','sayv','if','until','ifelse','repeatuntil','waituntil'].includes(t))add('v',vars[0][0],vars);
 if(t=='if'||t=='until'||t=='ifelse'||t=='repeatuntil'||t=='waituntil')add('o','=',[['=','='],['>','&gt;'],['<','&lt;'],['>=','&gt;='],['<=','&lt;='],['!=','!=']]);
 if(['setv','addv','if','until','ifelse','repeatuntil','waituntil'].includes(t))add('x',t=='addv'?1:t=='setv'?0:t=='ifelse'?10:10);
 if(t=='key')add('k','right',KEYS.map(k=>[k,k]));if(t=='touch')add('w','tepi',[['tepi','Tepi'],...Object.keys(ART).map(k=>[k,k])]);
 if(t=='glide'){add('x',0);add('y',0);add('t',1)}
 if(t=='goto'){add('x',0);add('y',0)}
 if(t=='setx')add('x',0);if(t=='changex')add('x',10);if(t=='sety')add('y',0);if(t=='changey')add('y',10);
 if(t=='think')add('x','...');if(t=='ghost')add('x',0);if(t=='bright')add('x',0);
 if(t=='backdrop')add('n',0,P.map((_,i)=>[i,'Latar '+(i+1)]));
 if(t=='setcolor'){const f=document.createElement('input');f.type='color';f.value=b.x||'#ff0000';f.dataset.key='x';f.oninput=()=>{b.x=f.value;store()};box.append(f)}
 if(t=='changecolor')add('x',10);
 if(t=='broadcast'||t=='broadcastwait'||t=='recv')add('n',0,MSG.map((m,i)=>[i,m]));
 if(BOX.includes(b.t)){const body=document.createElement('div');body.className='body';body.list=b.c=b.c||[];b.c.forEach(k=>body.append(block(k)));d.append(body);if(b.t=='ifelse'){const el=document.createElement('div');el.className='body else';el.list=b.el=b.el||[];b.el.forEach(k=>el.append(block(k)));d.append(el)}}}
 return d}
function nearCode(C,x,y,pad){const r=C.getBoundingClientRect();return x>r.left-pad&&x<r.right+pad&&y>r.top-pad&&y<r.bottom+pad}
function freeSpot(gw,gh){const C=$('#code'),rects=[...C.children].map(s=>({x:s.offsetLeft,y:s.offsetTop,w:s.offsetWidth,h:s.offsetHeight}));const busy=(x,y)=>rects.some(q=>x<q.x+q.w+6&&x+gw+6>q.x&&y<q.y+q.h+6&&y+gh+6>q.y);for(let y=0;y<1600;y+=GY)for(let x=0;x<900;x+=GX){if(!busy(x,y))return{x,y}}return{x:0,y:0}}
function placeStack(take,px,py,gw,gh){const C=$('#code'),r=C.getBoundingClientRect();if(!nearCode(C,px,py,80))return false;
 const mg=window.CWMAGNET&&!['flag','tap','bump','get','key'].includes(take[0].t)&&CWMAGNET(C,px,py),under=document.elementFromPoint(px,py);if(mg&&!(under&&under.closest('.stack'))){mg.list.push(...take);return true}
 const qx=Math.min(Math.max(px,r.left+4),r.right-4),qy=Math.min(Math.max(py,r.top+4),r.bottom-4);
 const hit=document.elementFromPoint(qx,qy);if(!hit||!C.contains(hit))return false;
 let t=hit.closest('.body')||hit.closest('.stack');
 if(t){const i=[...t.children].filter(x=>{const q=x.getBoundingClientRect();return q.top+q.height/2<qy}).length;t.list.splice(i,0,...take);return true}
 const ox=qx-r.left+C.scrollLeft,oy=qy-r.top+C.scrollTop,gx0=Math.round((ox-gw/2)/GX),gy0=Math.round((oy-gh/2)/GY);
 const rects=[...C.children].map(s=>({x:s.offsetLeft,y:s.offsetTop,w:s.offsetWidth,h:s.offsetHeight}));
 const busy=(x,y)=>rects.some(q=>x<q.x+q.w+6&&x+gw+6>q.x&&y<q.y+q.h+6&&y+gh+6>q.y);
 let best=null;for(let dx=-12;dx<=12;dx++)for(let dy=-12;dy<=12;dy++){const x=Math.max(0,(gx0+dx)*GX),y=Math.max(0,(gy0+dy)*GY);if(busy(x,y))continue;const dd=dx*dx+dy*dy;if(!best||dd<best.d)best={x,y,d:dd}}
 if(!best)best={x:Math.max(0,gx0*GX),y:Math.max(0,gy0*GY)};
 cur().s.push({x:best.x,y:best.y,b:take});return true}
function drag(e,el){e.preventDefault();e.stopPropagation();const sx=e.clientX,sy=e.clientY,inPal=el.parentNode.id=='pal',box=el.parentNode,C=$('#code');let g=null,take=null,gr=null,isVal=inPal&&DEF[el.data.t].value;
 let q=0,last=null,lx=sx,tl=0;const move=e=>{last=e;if(!q)q=requestAnimationFrame(step)};const step=()=>{q=0;const m=last,dx=m.clientX-sx,dy=m.clientY-sy;if(!g){if(Math.hypot(dx,dy)<7)return;
  g=document.createElement('div');g.className='ghost';
  if(inPal){if(isVal)take=newVal(el.data.t);else take=[JSON.parse(JSON.stringify({t:el.data.t}))];g.append(el.cloneNode(true))}
  else{const i=box.list.indexOf(el.data);if(i<0)return;take=box.list.splice(i);[...box.children].slice(i).forEach(x=>g.append(x))}
  document.body.append(g);gr=g.getBoundingClientRect()}
  tl=tl*.7+Math.max(-12,Math.min(12,m.clientX-lx))*.3;lx=m.clientX;Object.assign(g.style,{left:'0px',top:'0px',willChange:'transform',pointerEvents:'none',transform:`translate3d(${m.clientX-28}px,${m.clientY-30}px,0) rotate(${tl}deg) scale(1.08)`,filter:'drop-shadow(0 10px 6px #0004)'});g.classList.toggle('out',!nearCode(C,m.clientX,m.clientY,80));[...C.children].forEach(x=>x.style.filter='');const n=!isVal&&window.CWMAGNET&&!['flag','tap','bump','get','key'].includes(take[0].t)&&CWMAGNET(C,m.clientX,m.clientY);if(n)n.style.filter='drop-shadow(0 0 9px #ff8fa8)'};
 const up=m=>{if(q){cancelAnimationFrame(q);q=0;if(g){last=m;step()}}removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  if(!g){
   if(inPal){if(isVal)return;const nb={t:el.data.t},w=el.offsetWidth||58,h=el.offsetHeight||58,sp=freeSpot(w,h);cur().s.push({x:sp.x,y:sp.y,b:[nb]});code();store();return}
   const st=cur().s.find(s=>s.el&&s.el.contains(el));if(st){halt();exec(cur(),st)}return}
  g.remove();
  const hit=document.elementFromPoint(m.clientX,m.clientY);
  const slot=hit&&hit.closest('.vs');
  const input=hit&&hit.closest('input,select');
  if(isVal){
   const owner=slot?slot.closest('.b,.vb'):input?input.closest('.b'):null;
   const key=slot?slot.dataset.key:(input&&input.dataset.key);
   if(owner&&key&&owner.data){owner.data[key]=take;code();store();return}
   const hint=document.createElement('div');hint.textContent='Seret blok nilai ke dalam input';hint.style.cssText='position:fixed;left:50%;top:20%;transform:translateX(-50%);background:transparent;color:#fff;padding:0;z-index:9600;font:800 13px Nunito;text-shadow:0 2px 0 rgba(25,16,38,.75),1.5px 0 0 rgba(25,16,38,.75),-1.5px 0 0 rgba(25,16,38,.75),0 -1.5px 0 rgba(25,16,38,.75)';document.body.append(hint);setTimeout(()=>hint.remove(),1200);return;
  }
  const w=Math.max(40,gr?gr.width:el.offsetWidth||58),h=Math.max(40,gr?gr.height:el.offsetHeight||58);
  placeStack(take,m.clientX,m.clientY,w,h);
  cur().s=cur().s.filter(s=>s.b.length);code();store();$('#code').lastElementChild?.animate([{scale:'1.18 .82'},{scale:'.94 1.08'},{scale:'1'}],{duration:260})};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
function code(){const C=$('#code');C.innerHTML='';cur().s.forEach(s=>{s.x=Math.max(0,Math.round(s.x/GX)*GX);s.y=Math.max(0,Math.round(s.y/GY)*GY);const d=s.el=document.createElement('div');d.className='stack';d.list=s.b;d.style.left=s.x+'px';d.style.top=s.y+'px';s.b.forEach(b=>d.append(block(b)));C.append(d)});C.onpointerdown=e=>{const b=e.target.closest('.b');if(b)drag(e,b)}}
function btn(to,d,label,fn,col){const b=document.createElement('button');b.className='r';b.title=b.ariaLabel=label;b.innerHTML=ic(d);if(col)b.style.cssText=`background:${col};color:#fff`;b.onclick=fn;$(to).append(b);return b}
function thumb(to,html,on,pick,del){const d=document.createElement('div');d.className='th'+(on?' on':'');d.innerHTML=html;d.onclick=pick;if(del){const x=document.createElement('span');x.className='x';x.textContent='×';x.onclick=e=>{e.stopPropagation();halt();del();store();ui()};d.append(x)}$(to).append(d)}
function choose(items,done){const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:#000a;display:flex;flex-wrap:wrap;gap:12px;align-content:center;justify-content:center;padding:20px;z-index:9500';items.forEach((h,i)=>{const b=document.createElement('button');b.style.cssText='width:100px;height:80px;border-radius:14px;background:#fff;overflow:hidden';b.innerHTML=h;b.onclick=()=>{done(i);o.remove();store();ui()};o.append(b)});o.onclick=e=>e.target==o&&o.remove();document.body.append(o)}
function pal(){$('#pal').innerHTML='';CAT[cat][1].forEach(s=>{const d=block({t:s.split(':')[0]},1);d.onpointerdown=e=>drag(e,d);$('#pal').append(d)});if(cat==6){const f=document.createElement('input'),n=document.createElement('button');f.placeholder='nama variabel';f.className='new';n.textContent='Buat';n.className='new';n.onclick=()=>{const k=f.value.trim().replace(/[<>"&]/g,'');if(k&&!Object.hasOwn(V,k)){V[k]=0;keepV();ui()}};$('#pal').prepend(f,n)}} /* palet saja: ganti kategori tidak membangun ulang panggung/workspace */
function clearPages(){if(!confirm('Kosongkan semua blok di semua halaman? Karakter akan tetap.'))return;P.forEach(p=>p.c.forEach(c=>c.s=[]));halt();code();store();ui()}
function exportProject(){const f=new Blob([JSON.stringify(P,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='eduweb-coding.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function importProject(){const f=document.createElement('input');f.type='file';f.accept='application/json';f.onclick=e=>e.stopPropagation();f.onchange=()=>{const file=f.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{P=JSON.parse(r.result);halt();ci=0;pg=0;ui();store()}catch(e){alert('File tidak valid')}};r.readAsText(file)};f.click()}
function ui(){['#top','#chars','#pages','#cats','#pal'].forEach(s=>$(s).innerHTML='');const p=page();
const head=document.createElement('div');head.className='row';head.id='head';$('#top').append(head);
btn('#head',I.home,'Peta',()=>{halt();$('#ed').style.display='none';$('#mn').style.display='flex'});
btn('#head',I.full,'Layar penuh',()=>{$('#ed').firstElementChild.parentNode.classList.toggle('big');document.body.id=document.body.id?'':'full'}); /* layar penuh: di sebelah tombol Peta */
const mid=document.createElement('div');mid.className='row hide';mid.id='tools';$('#top').append(mid);
btn('#tools',I.grid,'Kotak',()=>{grid^=1;stage()});
btn('#tools',I.show,'Latar',()=>choose(BG,i=>p.bg=i));
btn('#tools',I.text,'Judul adegan',()=>{const f=document.createElement('input');f.value=p.text;f.placeholder='Judul';f.style.cssText='position:fixed;top:64px;left:20%;width:60%;padding:10px;border-radius:12px;z-index:9500';document.body.append(f);f.focus();f.onkeydown=e=>e.key=='Enter'&&f.blur();f.onblur=()=>{p.text=f.value;f.remove();store();stage()}});
const mic=btn('#tools',I.rec,'Rekam suara',async()=>{if(rec)return rec.stop();try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),c=cur(),d=[];rec=new MediaRecorder(st);rec.ondataavailable=e=>d.push(e.data);rec.onstop=()=>{const f=new FileReader();f.onload=()=>{c.a=f.result;store()};f.readAsDataURL(new Blob(d,{type:rec.mimeType}));st.getTracks().forEach(t=>t.stop());rec=null;mic.style.background=''};rec.start();mic.style.background='#f04452'}catch(e){mic.title='Mikrofon tidak bisa dipakai';mic.style.opacity=.4}});
const go=document.createElement('div');go.className='row';go.id='go';$('#top').append(go);
btn('#go',I.reset,'Ulang posisi',reset);btn('#go',I.stop,'Berhenti',halt,'#e5484d');btn('#go',I.trash,'Bersihkan',()=>{cur().s=[];halt();code();store()},'#f7931e');btn('#go',I.clear,'Kosongkan halaman',clearPages,'#ff5d8f');btn('#go',I.export,'Ekspor',exportProject,'#2fa45a');btn('#go',I.import,'Impor',importProject,'#3b8fe8');btn('#go',I.flag,'Jalankan',()=>{halt();fire('flag')},'#2fa45a');
/* tombol Example dihapus */
if(exMode){const fb=btn('#go',I.flag,'Isi blok contoh',()=>{const ex=EXAMPLES[exMode.idx];if(!ex)return;halt();cur().c[0].s=[{x:GX,y:GY,b:JSON.parse(JSON.stringify(ex.sol||[]))}];code();store();ui()},'#3b8fe8');fb.style.width='auto';fb.style.padding='0 14px';fb.style.borderRadius='999px';fb.innerHTML=ic(I.flag)+'<span style="font-size:12px;font-weight:700">Isi contoh</span>'}
p.c.forEach((c,i)=>thumb('#chars',`<img src="${ART[c.k]}" alt="${c.k}">`,i==ci,()=>{ci=i;document.querySelectorAll('#chars .th').forEach((t,j)=>t.classList.toggle('on',j==ci));code()},p.c.length>1&&i==ci&&(()=>{p.c.splice(i,1);ci=0})));
thumb('#chars',ic(I.grow),0,()=>choose(Object.values(ART).map(a=>`<img src="${a}" style="width:80px;height:70px;object-fit:contain">`),i=>{p.c.push(mkc(Object.keys(ART)[i],4+p.c.length*3%14));ci=p.c.length-1}));
/* Panel halaman gaya Scratch: tiap kartu memperlihatkan latar adegan + nomor. */
{const t=document.createElement('div');t.className='sideTitle';t.textContent=(window.CWT||(x=>x))('Adegan');$('#pages').append(t)}
P.forEach((q,i)=>thumb('#pages',`<div class="pthumb">${BG[q.bg]||BG[0]}</div><b>${i+1}</b>`,i==pg,()=>{halt();pg=i;ci=0;ui()},P.length>1&&i==pg&&(()=>{P.splice(i,1);pg=0;ci=0})));
if(P.length<4){thumb('#pages',ic(I.grow),0,()=>{halt();P.push(mkp());pg=P.length-1;ci=0;store();ui()});$('#pages').lastElementChild?.classList.add('add')}
CAT.forEach(([col],i)=>{const b=document.createElement('button');b.style.setProperty('--c',col);b.className=i==cat?'on':'';b.textContent=['Pemicu','Gerak','Tampilan','Suara','Kendali','Akhir','Variabel','Logika','Operator','Sensor','Pen','Kirim'][i];b.onclick=()=>{cat=i;document.querySelectorAll('#cats button').forEach((x,j)=>x.classList.toggle('on',j==i));pal()};$('#cats').append(b)});
pal();
stage();code()}
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;const k=e.key.length==1?e.key.toLowerCase():e.key==' '?'space':e.key;keysDown.add(k);if($('#ed').style.display=='flex'){e.preventDefault();fire('key',null,k)}});
addEventListener('keyup',e=>{keysDown.delete(e.key.length==1?e.key.toLowerCase():e.key==' '?'space':e.key)});
addEventListener('mousemove',e=>{const S=$('#edStage');if(!S)return;const r=S.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*20;mouse.y=(e.clientY-r.top)/r.height*15});
addEventListener('mousedown',()=>mouse.down=true);addEventListener('mouseup',()=>mouse.down=false);
window.CWOpenEditor=function(){var e=document.querySelector("#ed");var cp=document.getElementById('catInfoPop');if(cp)cp.hidden=true;e.style.display="flex";ui()};
})();
