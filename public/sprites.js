/* CWSPRITES: sprite geometri KERTAS-POTONG hasil generate (SVG prosedural).
   Gaya mengikuti props asli Cat Ways: warna FLAT, outline tinta tebal, bayangan kertas
   tergeser satu warna lebih gelap, detail garis gambar-tangan — TANPA gradasi halus,
   tanpa sparkle, tanpa wajah di bangunnya (bangun adalah benda, bukan karakter;
   karakter hanya kucing). Sudut poligon digoyang ±3% deterministik supaya terasa
   dipotong tangan, bukan vektor AI yang sempurna.
   Dipakai di: menu Pelajaran, Lab Geometri (geom.js), MODE MAIN (item bonus),
   dan adegan geometri di lab.html.
   Juga menyediakan CWMEOW() suara meong sintetis bersama untuk kucing interaktif. */
window.CWSPRITES=(()=>{
const INK='#3a2b45';
const COLORS=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#ff8fa8','#b39ddb','#ffa94d','#6aa8ff'];
const poly=(n,r=34,cx=50,cy=50,rot=-90)=>Array.from({length:n},(_,i)=>{const a=(rot+i*360/n)*Math.PI/180,rr=r*(1+0.03*Math.sin(i*7.3+1.7));return `${(cx+rr*Math.cos(a)).toFixed(1)} ${(cy+rr*Math.sin(a)).toFixed(1)}`}).join(' ');
const star=(r=36,r2=15,cx=50,cy=50)=>Array.from({length:10},(_,i)=>{const a=(-90+i*36)*Math.PI/180,r_= (i%2?r2:r)*(1+0.05*Math.sin(i*5.1+0.6));return `${(cx+r_*Math.cos(a)).toFixed(1)},${(cy+r_*Math.sin(a)).toFixed(1)}`}).join(' ');
function sh(name,f){
  switch(name){
    case 'lingkaran': return `<circle cx="50" cy="49" r="34" fill="${f}"/>`;
    case 'persegi': return `<path d="M18 18L82 15L85 82L16 84Z" fill="${f}"/>`;
    case 'persegiPanjang': return `<path d="M11 28L89 25L91 72L9 74Z" fill="${f}"/>`;
    case 'segitiga': return `<path d="M50 13L87 80H14Z" fill="${f}"/>`;
    case 'segilima': return `<polygon points="${poly(5)}" fill="${f}"/>`;
    case 'segienam': return `<polygon points="${poly(6)}" fill="${f}"/>`;
    case 'segidelapan': return `<polygon points="${poly(8,34,50,50,-67.5)}" fill="${f}"/>`;
    case 'belahketupat': return `<path d="M50 10L87 50L49 90L14 49Z" fill="${f}"/>`;
    case 'bintang': return `<polygon points="${star()}" fill="${f}"/>`;
    case 'hati': return `<path d="M50 86C20 62 12 40 22 26C31 13 48 17 50 30C52 17 69 13 78 26C88 40 80 62 50 86Z" fill="${f}"/>`;
    case 'setengahLingkaran': return `<path d="M14 72A36 36 0 0 1 86 72Z" fill="${f}"/>`;
    default: return `<circle cx="50" cy="49" r="34" fill="${f}"/>`;
  }
}
const SHAPE={}; ['lingkaran','persegi','persegiPanjang','segitiga','segilima','segienam','segidelapan','belahketupat','bintang','hati','setengahLingkaran'].forEach(n=>SHAPE[n]=c=>sh(n,c));
const LABEL={lingkaran:'Lingkaran',persegi:'Persegi',persegiPanjang:'Persegi Panjang',segitiga:'Segitiga',segilima:'Segi Lima',segienam:'Segi Enam',segidelapan:'Segi Delapan',belahketupat:'Belah Ketupat',bintang:'Bintang',hati:'Hati',setengahLingkaran:'Setengah Lingkaran'};
const BOT={setengahLingkaran:80,persegiPanjang:79,hati:92};
const mix=(hex,toward,t)=>{const a=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)),b=[1,3,5].map(i=>parseInt(toward.slice(i,i+2),16));return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dots=(pts,r=2.4,c=INK,o=.4)=>{const n=pts.match(/-?\d+(?:\.\d+)?/g)||[];let s='';for(let i=0;i<n.length-1;i+=2)s+=`<circle cx="${n[i]}" cy="${n[i+1]}" r="${r}" fill="${c}" opacity="${o}"/>`;return s};
function detail(name){
  const W=`stroke="#ffffff" stroke-width="3" fill="none" opacity=".5"`,D=`stroke="#ffffff" stroke-width="3" fill="none" stroke-dasharray="6 5" opacity=".6"`;
  switch(name){
    case 'lingkaran': return `<circle cx="50" cy="49" r="23" ${W}/><path d="M50 49L82 49" stroke="${INK}" stroke-width="3" opacity=".28" stroke-linecap="round"/><circle cx="50" cy="49" r="3" fill="${INK}" opacity=".35"/>`;
    case 'persegi': return `<rect x="26" y="26" width="48" height="48" rx="6" ${W}/>${dots('24,24 76,24 24,76 76,76')}`;
    case 'persegiPanjang': return `<rect x="19" y="35" width="62" height="30" rx="6" ${W}/>${dots('21,37 79,37 21,63 79,63',2.2)}`;
    case 'segitiga': return `<path d="M50 18V78" ${D}/>${dots('50,24 23,73 77,73')}`;
    case 'segilima': return `<polygon points="${poly(5,19)}" ${W}/>${dots(poly(5))}`;
    case 'segienam': return `<polygon points="${poly(6,19)}" ${W}/>${dots(poly(6))}`;
    case 'segidelapan': return `<polygon points="${poly(8,20,50,50,-67.5)}" ${W}/>${dots(poly(8,34,50,50,-67.5))}`;
    case 'belahketupat': return `<path d="M50 15V85M19 50H81" ${D}/>`;
    case 'bintang': return `<polygon points="${poly(5,15)}" ${W}/>${dots(poly(5,33))}`;
    case 'hati': return `<circle cx="35" cy="30" r="4" fill="#fff" opacity=".5"/><circle cx="65" cy="30" r="4" fill="#fff" opacity=".5"/>`;
    case 'setengahLingkaran': return `<path d="M14 72H86" stroke="${INK}" stroke-width="4" opacity=".45"/><path d="M32 72v-8M50 72v-11M68 72v-8" stroke="${INK}" stroke-width="3" opacity=".4" stroke-linecap="round"/>`;
    default: return '';
  }
}
/* Isi SVG 100x100: bayangan tanah + lapisan kertas kedua (lebih gelap, tergeser) +
   badan flat beroutline tinta + tambalan kilau kertas datar di klip badan + detail gambar. */
function inner(name,color,face=true){
  const c=color||COLORS[0],by=BOT[name]||89,g='cwc'+(++window.__cwuid||(window.__cwuid=1));
  return `<defs><clipPath id="${g}">${sh(name,'#000')}</clipPath></defs>`
   +`<ellipse cx="50" cy="${by}" rx="30" ry="5.5" fill="rgba(0,0,0,.14)"/>`
   +`<g transform="translate(3.5 4.5)">${sh(name,mix(c,INK,.22))}</g>`
   +`<g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round">${sh(name,c)}</g>`
   +`<g clip-path="url(#${g})"><path d="M20 80Q14 36 35 18Q45 11 49 22Q34 42 31 76Z" fill="${mix(c,'#ffffff',.38)}" opacity=".55"/>${detail(name)}</g>`;
}
const svg=(name,color,face=true,cls='')=>`<svg ${cls?`class="${cls}"`:''} viewBox="0 0 100 100" role="img" aria-label="${LABEL[name]||name}">${inner(name,color,face)}</svg>`;
// Versi untuk adegan lab.html: sprite digambar di sekitar titik asal (tanah di y=0), gaya sama seperti P{} lama.
const prop=(name,color)=>`<g transform="translate(-85 -182) scale(1.7)">${inner(name,color)}</g>`;
const afterProp=(name,color,label)=>`<g transform="translate(-85 -182) scale(1.7) rotate(24 50 50)">${inner(name,color,false)}</g><text y="-196" font-size="21" font-weight="800" text-anchor="middle" fill="#4a3b36" style="paint-order:stroke;stroke:#fff4d6;stroke-width:6px">${label}</text>`;
return {SHAPE,LABEL,COLORS,inner,svg,prop,afterProp,poly,star};
})();
// Suara meong bersama (dipakai editor, lab, dan Lab Geometri). Satu AudioContext dipakai ulang.
window.CWMEOW=(()=>{let ac=null;return()=>{if(window.CWMute!==false)return;try{
  ac=ac||new (window.AudioContext||window.webkitAudioContext)(); if(ac.state=='suspended')ac.resume();
  const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
  o.type='sine'; o.frequency.setValueAtTime(470,t);
  o.frequency.exponentialRampToValueAtTime(860,t+.13);
  o.frequency.exponentialRampToValueAtTime(430,t+.38);
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.14,t+.06);
  g.gain.exponentialRampToValueAtTime(.001,t+.42);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t+.45);
}catch(e){}}})();
// Hati beterbangan untuk konteks DOM (editor app.js, MODE MAIN, Lab Geometri).
window.CWPETFX=(host,x,y,n=3)=>{ if(!host||!host.appendChild)return; const cols=['#ffd23f','#fff3c4','#ffb3c8','#ffffff'];
 n=Math.min(n,3); for(let i=0;i<n;i++){ if(window.__petLive>=8)break; window.__petLive=(window.__petLive||0)+1;
  const s=document.createElement('span'); s.textContent='✦';
  s.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;font-size:'+(14+Math.random()*14)+'px;color:'+cols[i%4]+';pointer-events:none;z-index:60';
  host.appendChild(s); const dx=(Math.random()*2-1)*70, dy=-(40+Math.random()*70), dur=750+Math.random()*400;
  s.animate([{transform:'translate(0,0) scale(.5)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(1.25) rotate('+((Math.random()*2-1)*40)+'deg)',opacity:0}],{duration:dur,easing:'ease-out',fill:'forwards'});
  setTimeout(()=>{s.remove();window.__petLive=Math.max(0,(window.__petLive||1)-1)},dur+40); } };
