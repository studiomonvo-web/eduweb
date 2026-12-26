/* Lab Geometri: 4 simulasi interaktif + kucing teman lab yang bisa di-pet.
   Sprite bangun datar digenerate oleh sprites.js (window.CWSPRITES). Dimuat di lab.html setelah menu.js. */
(()=>{
const $=s=>document.querySelector(s);
const SPR=window.CWSPRITES; if(!SPR)return;
document.head.insertAdjacentHTML('beforeend',`<style>
#geoLab{position:fixed;inset:0;z-index:80;display:none;place-items:end center;background:rgba(43,33,29,.62);font-family:Nunito,system-ui,sans-serif;color:#3a2b35}
#geoLab .sheet{background:url(assets/tree_pinus.png) left 12px bottom 12px/118px auto no-repeat,url(assets/tree_bulat.png) right 12px bottom 12px/138px auto no-repeat,linear-gradient(#bfe8ff 0,#dff6ff 52%,#8fce8b 52.2%,#a9d68f 100%);border:0;border-radius:26px;width:min(600px,94vw);max-height:88vh;overflow:auto;padding:12px 16px 14px;box-shadow:none;font-family:Nunito,system-ui,sans-serif}
#geoLab h2{font-family:"Young Serif",serif;margin:2px 44px 4px;font-size:21px;text-align:center;color:#3a2b35;text-shadow:0 2px 0 rgba(255,253,244,.85)}
#geoCtx{display:table;margin:6px auto 0;background:#ffd23f;color:#3a2b35;border:3px solid #4a3b36;border-radius:999px;padding:4px 14px;font:900 12px Nunito;box-shadow:0 3px 0 #4a3b36;max-width:92%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#geoLab .sub{text-align:center;font-weight:700;opacity:.75;margin:0 0 8px;font-size:13px}
#geoTabs{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0}
#geoTabs button{background:#ffd23f;border:3px solid #4a3b36;border-radius:999px;padding:8px 16px;font:900 13px Nunito;cursor:pointer;box-shadow:0 4px 0 #4a3b36;color:#3a2b35;transition:transform .12s}
#geoTabs button:nth-child(2){background:#7fd6a5}#geoTabs button:nth-child(3){background:#4dd0e1}#geoTabs button:nth-child(4){background:#b39ddb}
#geoTabs button:active{transform:translateY(3px);box-shadow:0 1px 0 #4a3b36}
#geoTabs button.on{background:#ff8fa8;outline:3px solid #3a2b35;outline-offset:3px}
.geoTabIc svg{width:21px;height:21px;vertical-align:-5px}
#geoLab .sim{display:none}#geoLab .sim.on{display:block}
#geoLab label{font-weight:900;font-size:13px}
#geoLab input[type=range]{width:100%;accent-color:#ef476f}
#geoLab select{font:900 14px Nunito;border:3px solid #4a3b36;border-radius:999px;background:#fffdf4;padding:6px 14px}
#geoLab .go{background:#45b36b;color:#fff;border:3px solid #4a3b36;border-radius:999px;padding:10px 20px;font:900 15px Nunito;cursor:pointer;box-shadow:0 5px 0 #4a3b36}
#geoLab .go:active{transform:translateY(3px);box-shadow:0 2px 0 #4a3b36}
#geoLab .hasil{background:rgba(77,58,71,.94);color:#ffe9a8;border:3px solid #4a3b36;border-radius:999px;padding:7px 14px;text-align:center;box-shadow:0 3px 0 #4a3b36;font-size:13px;margin-top:8px;line-height:1.35}
#geoLab .hasil b{color:#fff}
#geoClose{position:absolute;top:12px;right:12px;width:42px;height:42px;border-radius:50%;background:#f04452;color:#fff;border:3px solid #4a3b36;font:900 17px Nunito;cursor:pointer;box-shadow:0 4px 0 #4a3b36}
#geoClose:active{transform:translateY(3px);box-shadow:0 1px 0 #4a3b36}
#geoStage{position:relative;background:linear-gradient(#bfe8ff 0 62%,#9cc474 62%);border:0;border-radius:20px;box-shadow:0 5px 0 rgba(0,0,0,.14);height:150px;overflow:hidden;margin-top:8px}
#geoWheel{position:absolute;bottom:26px;left:8px;width:64px;height:64px;cursor:pointer}
#ySvg{cursor:pointer}
#geoCatRow{display:flex;align-items:flex-end;gap:8px;margin-top:8px}
#geoCat{width:54px;cursor:pointer;flex:none;touch-action:manipulation}
#geoSay{background:#fffdf4;border:3px solid #4a3b36;border-radius:14px;padding:5px 10px;font-weight:900;font-size:12px;position:relative;box-shadow:0 4px 0 #4a3b36}
#geoSay:after{content:"";position:absolute;left:-11px;bottom:12px;border:6px solid transparent;border-right-color:#4a3b36}
.geoGrid{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start;margin-top:6px}
.geoGrid svg{width:min(240px,46vw);height:auto;flex:none}
</style>`);

// Tombol pembuka di nav lab (di samping tombol Kuis).
const nav=document.querySelector('nav'),qz=document.getElementById('quizBtn');
const btn=document.createElement('button'); btn.id='geoBtn'; btn.title='Lab Geometri'; btn.setAttribute('aria-label','Lab Geometri');
btn.innerHTML=`<svg viewBox="0 0 100 100" width="26" height="26">${SPR.inner('segienam','#4dd0e1',false)}</svg>`;
if(nav) nav.insertBefore(btn,qz);
btn.addEventListener('pointerdown',e=>{e.stopPropagation();try{window.ACT&&ACT.play('tap')}catch(err){}});

document.body.insertAdjacentHTML('beforeend',`<div id="geoLab"><div class="sheet" style="position:relative">
<button id="geoClose" aria-label="Tutup">✕</button>
<h2>Lab Geometri</h2>
<div id="geoCtx">Konteks: …</div>
<div id="geoTabs">
  <button type="button" data-t="guling" class="on">Guling</button>
  <button type="button" data-t="luas">Luas &amp; Keliling</button>
  <button type="button" data-t="sudut">Sudut</button>
  <button type="button" data-t="simetri">Simetri Lipat</button>
</div>

<section class="sim on" id="sim-guling">
 <label>r = <span id="gR">3</span> cm</label>
 <input type="range" id="gRange" min="1" max="5" step="0.5" value="3">
 <div id="geoStage"><div id="geoWheel"></div>
  <svg style="position:absolute;inset:auto 0 0 0;width:100%;height:26px" preserveAspectRatio="none" viewBox="0 0 600 26"><path d="M0 4H600" stroke="#4d3a47" stroke-width="5"/><path d="M20 26V10M120 26V10M220 26V10M320 26V10M420 26V10M520 26V10" stroke="#fff" stroke-width="4"/></svg>
 </div>
 <div class="hasil" id="gHasil">1 putaran = <b>K = 2πr</b></div>
</section>

<section class="sim" id="sim-luas">
 <select id="lShape">
  <option value="persegi">Persegi</option><option value="persegiPanjang">Persegi Panjang</option>
  <option value="segitiga">Segitiga</option><option value="lingkaran">Lingkaran</option></select>
 <div class="geoGrid"><svg id="lSvg" width="240" height="200" viewBox="0 0 240 200"></svg><div style="flex:1;min-width:200px">
  <label id="lLabA">Sisi a = <span id="lA">6</span> cm</label><input type="range" id="lRangeA" min="2" max="10" step="1" value="6">
  <div id="lRowB"><label id="lLabB">Sisi b = <span id="lB">4</span> cm</label><input type="range" id="lRangeB" min="2" max="10" step="1" value="4"></div>
  <div class="hasil" id="lHasil"></div>
 </div></div>
</section>

<section class="sim" id="sim-sudut">
 <label>Besar sudut = <span id="sDeg">90</span>°</label>
 <input type="range" id="sRange" min="0" max="180" step="1" value="90">
 <div class="geoGrid"><svg id="sSvg" width="260" height="200" viewBox="0 0 260 200"></svg>
 <div class="hasil" id="sHasil" style="flex:1;min-width:180px"></div></div>
</section>

<section class="sim" id="sim-simetri">
 <select id="yShape">
  <option value="lingkaran">Lingkaran</option><option value="persegi">Persegi</option>
  <option value="segitiga">Segitiga Sama Kaki</option><option value="hati">Hati</option>
  <option value="belahketupat">Belah Ketupat</option><option value="persegiPanjang">Persegi Panjang</option></select>
 <div class="geoGrid"><svg id="ySvg" width="260" height="190" viewBox="0 0 260 190"></svg>
 <div class="hasil" id="yHasil" style="flex:1;min-width:180px"></div></div>
</section>

<div id="geoCatRow"><img id="geoCat" src="assets/Cat_07_Wave.png" alt="Kucing teman lab — klik untuk mengelus">
 <div id="geoSay">Meow!</div></div>
</div></div>`);

const lab=$('#geoLab');
let lastTab='guling',iceCtx=false,ctxObj='wheel';
function sceneLow(){try{const sc=S[cur];return (((sc&&sc.cap)||'')+' '+(((sc&&sc.ls)||{}).sj||'')+' '+(((sc&&sc.ls)||{}).h||'')).toLowerCase()}catch(e){return ''}}
function shapeForScene(low){if(/es batu|es krim/.test(low))return 'persegi';if(/belah/.test(low))return 'belahketupat';if(/hati/.test(low))return 'hati';if(/persegi panjang/.test(low))return 'persegiPanjang';if(/persegi/.test(low))return 'persegi';if(/segitiga/.test(low))return 'segitiga';if(/lingkaran|bola|balon|telur/.test(low))return 'lingkaran';if(/buku|kartu/.test(low))return 'persegi';return ''}
function activeCtx(){
  const stage=document.getElementById('stage'),gameEl=document.getElementById('game');
  if(gameEl&&gameEl.classList.contains('on'))return{low:'mode main',tag:'Mode main',game:false};
  const playing=!!(window.CWACT&&window.CWACT.s&&window.CWACT.s.key&&stage&&stage.style.display==='none'&&!(gameEl&&gameEl.classList.contains('on')));
  if(playing){
    const s=window.CWACT.s,cfg=s.cfg||{},key=s.key||'';
    const help=(s.m&&s.m.help&&(s.m.help.play||''))||'';
    const low=[key,cfg.obj,cfg.title,help].filter(Boolean).join(' ').toLowerCase();
    return {low,tag:cfg.title||key,game:true}
  }
  return {low:sceneLow(),tag:(function(){try{return (S[cur]&&S[cur].cap)||''}catch(e){return ''}})(),game:false}
}
function tabForCtx(c){
  const low=c.low||'';
  if(/simetri|lipat|fold|mirror|cermin|belah/.test(low))return 'simetri';
  if(/sudut|siku|rotasi|rotate|kunci|jarum|gear|gigi|derajat|degree/.test(low))return 'sudut';
  if(/spin|putar|guling|roda|kincir|gasing|kipas|balon|telur|lingkaran/.test(low))return 'guling';
  return 'luas'
}
function setTab(t){
  lastTab=t;
  document.querySelectorAll('#geoTabs button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));
  document.querySelectorAll('.sim').forEach(x=>x.classList.toggle('on',x.id==='sim-'+t));
}
btn.onclick=()=>{
 const c=activeCtx(),low=c.low,sh=shapeForScene(low);
 iceCtx=/es batu|es krim|mencair/.test(low);ctxObj=/telur/.test(low)?'telur':/balon/.test(low)?'balon':/bola/.test(low)?'bola':'wheel';
 wheelSVG(+$('#gRange').value);
 if(sh){const ls=$('#lShape');if(ls&&[...ls.options].some(o=>o.value==sh)){ls.value=sh;luasDraw()}const ys=$('#yShape');if(ys&&[...ys.options].some(o=>o.value==sh)){ys.value=sh;simetriDraw()}}
 setTab(tabForCtx(c));
 const ctx=$('#geoCtx');if(ctx)ctx.textContent='Konteks: '+(c.tag||(c.game?'Game':'Adegan'));
 lab.style.display='grid';try{paused=true}catch(e){}};
$('#geoClose').onclick=()=>{lab.style.display='none'; try{paused=false;}catch(e){} };
lab.addEventListener('pointerdown',e=>{if(e.target===lab)$('#geoClose').click()});

// Kucing interaktif: klik = meong + hati + lompat + celetukan berganti.
const SAPA=['Meow!','Purr…','Hehe!','Aku suka ini!'];
let petN=0;
$('#geoCat').addEventListener('pointerdown',e=>{
  window.CWMEOW&&CWMEOW(); petN++;
  const r=lab.querySelector('.sheet').getBoundingClientRect();
  window.CWPETFX&&CWPETFX(lab,e.clientX-r.left+24,e.clientY-r.top-4,9);
  const cat=$('#geoCat');
  cat.animate([{transform:'scale(1.12,.86) translateY(4px)'},{transform:'scale(.92,1.14) translateY(-14px)'},{transform:'scale(1,1)'}],{duration:420,easing:'ease-out'});
  $('#geoSay').textContent=SAPA[Math.floor(Math.random()*SAPA.length)];
});

// ---- Tab ----
document.querySelectorAll('#geoTabs button').forEach(b=>b.onclick=()=>{
  setTab(b.dataset.t);
  window.CWMEOW&&CWMEOW();
});

// ---- 1. Guling Lingkaran ----
const wheel=$('#geoWheel'); let rolling=false;
function wheelSVG(r){ const px=Math.round(r*11), dia=px*2;
  wheel.style.width=wheel.style.height=dia+'px';
  if(ctxObj!='wheel'){const ink2='#3a2b45';const arts={telur:`<defs><radialGradient id="eggG" cx="35%" cy="30%" r="80%"><stop offset="0%" stop-color="#fffdf6"/><stop offset="100%" stop-color="#d9bd94"/></radialGradient></defs><path d="M50 4C63 4 71 24 70 50C69 72 61 88 50 88C39 88 31 72 30 50C29 24 37 4 50 4Z" fill="url(#eggG)" stroke="${ink2}" stroke-width="4"/><ellipse cx="41" cy="34" rx="5" ry="9" fill="#ffffff" opacity=".55" transform="rotate(-12 41 34)"/>`,balon:`<circle cx="50" cy="42" r="37" fill="#ef476f" stroke="${ink2}" stroke-width="5"/><path d="M44 78L56 78L50 90Z" fill="#c9304f" stroke="${ink2}" stroke-width="3"/><ellipse cx="36" cy="28" rx="9" ry="13" fill="#ffffff88" transform="rotate(-18 36 28)"/>`,bola:`<circle cx="50" cy="50" r="45" fill="#fff" stroke="${ink2}" stroke-width="5"/><path d="M50 5A45 45 0 0 1 50 95A60 60 0 0 0 50 5Z" fill="#ef476f" opacity=".85"/><path d="M14 22A45 45 0 0 1 86 22A70 70 0 0 0 14 22Z" fill="#ffd23f" opacity=".85"/><path d="M14 78A45 45 0 0 0 86 78A70 70 0 0 1 14 78Z" fill="#4dd0e1" opacity=".85"/>`};wheel.innerHTML=`<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block">${arts[ctxObj]||''}</svg>`;return}
  wheel.innerHTML=`<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block"><circle cx="50" cy="50" r="46" fill="#ef476f" stroke="#3a2b45" stroke-width="6"/><circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/>${[0,90,180,270].map(a=>`<path d="M50 50L${50+44*Math.cos(a*Math.PI/180)} ${50+44*Math.sin(a*Math.PI/180)}" stroke="#3a3b45" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="50" cy="50" r="11" fill="#ffd23f" stroke="#3a2b45" stroke-width="5"/><circle cx="46" cy="47" r="2.4" fill="#3a2b45"/><circle cx="54" cy="47" r="2.4" fill="#3a2b45"/></svg>`;
}
function gulingReset(){ const r=+$('#gRange').value; $('#gR').textContent=r;
  wheel.getAnimations().forEach(a=>a.cancel()); wheel.style.left='8px'; wheel.style.transform=''; wheelSVG(r);
  $('#gHasil').innerHTML=`K = 2πr ≈ <b>${(2*Math.PI*r).toFixed(1)} cm</b>`;
}
$('#gRange').oninput=gulingReset;
function gulingRoll(){
  if(rolling)return; rolling=true;
  const r=+$('#gRange').value, stage=$('#geoStage'), wheelPx=r*11;
  const maxX=stage.clientWidth-wheelPx*2-16, dist=Math.min(maxX,2*Math.PI*wheelPx), deg=dist/wheelPx*180/Math.PI;
  const inner=wheel.firstElementChild;
  wheel.animate([{left:'8px'},{left:(8+dist)+'px'}],{duration:1600,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'});
  inner.animate([{transform:'rotate(0deg)'},{transform:`rotate(${deg}deg)`}],{duration:1600,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'}).onfinish=()=>{rolling=false};
  window.CWMEOW&&CWMEOW();
  $('#gHasil').innerHTML=`<b>1 putaran!</b> Jaraknya <b>${(2*Math.PI*r).toFixed(1)} cm</b> = kelilingnya.`;
}
wheel.addEventListener('pointerdown',()=>gulingRoll());
gulingReset();

// ---- 2. Luas & Keliling ----
const U=17; // px per cm pada SVG luas
function luasDraw(){
  const sh=$('#lShape').value, a=+$('#lRangeA').value, b=+$('#lRangeB').value;
  $('#lA').textContent=a; $('#lB').textContent=b;
  $('#lRowB').style.display=(sh=='persegi'||sh=='lingkaran')?'none':'';
  $('#lLabA').firstChild.textContent=sh=='lingkaran'?'Jari-jari r = ':'Sisi a = ';
  const W=240,H=200,ox=30,oy=30; let body='',L=0,K=0,rumus='';
  let grid=''; for(let x=ox;x<=W-10;x+=U)grid+=`<path d="M${x} ${oy}V${H-24}" stroke="#0001"/>`;
  for(let y=oy;y<=H-24;y+=U)grid+=`<path d="M${ox} ${y}H${W-10}" stroke="#0001"/>`;
  const ink='#3a2b45';
  if(sh=='persegi'){ const s=a*U; body=`<rect x="${ox}" y="${oy}" width="${s}" height="${s}" rx="6" fill="${iceCtx?'#aee9ff':'#ffd23f'}" stroke="${ink}" stroke-width="4"/>`; L=a*a; K=4*a; rumus=`Luas = a × a = ${a} × ${a} = <b>${L} cm²</b><br>Keliling = 4 × a = <b>${K} cm</b>`; }
  if(sh=='persegiPanjang'){ body=`<rect x="${ox}" y="${oy+20}" width="${a*U}" height="${b*U}" rx="6" fill="#4dd0e1" stroke="${ink}" stroke-width="4"/>`; L=a*b; K=2*(a+b); rumus=`Luas = p × l = ${a} × ${b} = <b>${L} cm²</b><br>Keliling = 2(p + l) = <b>${K} cm</b>`; }
  if(sh=='segitiga'){ body=`<path d="M${ox} ${oy+b*U}L${ox+a*U/2} ${oy}L${ox+a*U} ${oy+b*U}Z" fill="#ff8fa8" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`; L=a*b/2; K=a+2*Math.hypot(a/2,b); rumus=`Luas = ½ × alas × tinggi = ½ × ${a} × ${b} = <b>${L} cm²</b><br>Keliling ≈ <b>${K.toFixed(1)} cm</b>`; }
  if(sh=='lingkaran'){ const r=a*U; body=`<circle cx="${W/2}" cy="${H/2}" r="${r}" fill="#7fd6a5" stroke="${ink}" stroke-width="4"/><path d="M${W/2} ${H/2}L${W/2+r} ${H/2}" stroke="${ink}" stroke-width="4"/><text x="${W/2+r/2}" y="${H/2-8}" font-size="16" font-weight="800" text-anchor="middle">r</text>`; L=Math.PI*a*a; K=2*Math.PI*a; rumus=`Luas = π × r² = <b>${L.toFixed(1)} cm²</b><br>Keliling = 2 × π × r = <b>${K.toFixed(1)} cm</b>`; }
  if(iceCtx&&sh=='persegi'){const s2=a*U;body+=`<ellipse cx="${ox+14}" cy="${oy+s2+10}" rx="10" ry="4" fill="#4dd0e1"/><ellipse cx="${ox+s2-18}" cy="${oy+s2+12}" rx="13" ry="4" fill="#4dd0e1"/><path d="M${ox+s2*.3} ${oy+s2}v10M${ox+s2*.62} ${oy+s2}v14" stroke="#7bdff2" stroke-width="4" stroke-linecap="round"/>`}
  $('#lSvg').innerHTML=grid+body;
  $('#lHasil').innerHTML=rumus;
}
['lShape','lRangeA','lRangeB'].forEach(id=>$('#'+id).oninput=luasDraw); luasDraw();

// ---- 3. Sudut ----
function sudutDraw(){
  const d=+$('#sRange').value; $('#sDeg').textContent=d;
  const cx=70,cy=160,R=110,a=d*Math.PI/180;
  const x2=cx+R*Math.cos(a), y2=cy-R*Math.sin(a);
  const cls=d==0?'0°':d<90?'Lancip < 90°':d==90?'Siku-siku = 90°':d<180?'Tumpul > 90°':'Lurus = 180°';
  const col=d<90?'#4dd0e1':d==90?'#45b36b':d<180?'#ffa94d':'#b39ddb';
  let ticks=''; for(let i=0;i<=180;i+=15){ const t=i*Math.PI/180; ticks+=`<path d="M${cx+(R-8)*Math.cos(t)} ${cy-(R-8)*Math.sin(t)}L${cx+R*Math.cos(t)} ${cy-R*Math.sin(t)}" stroke="#3a2b45" stroke-width="2.4"/>`; }
  const arc=`M${cx+R*.42} ${cy}A${R*.42} ${R*.42} 0 0 0 ${cx+R*.42*Math.cos(a)} ${cy-R*.42*Math.sin(a)}`;
  const ruler=d==90?`<path d="M${cx+22} ${cy}v-22h-22" fill="none" stroke="#45b36b" stroke-width="4"/>`:'';
  const ruler2=d==90?SPR.inner('persegi','#45b36b',false):'';
  $('#sSvg').innerHTML=`<path d="M${cx-R-6} ${cy}H${cx+R+14}" stroke="#3a2b45" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>${ticks}<path d="M${cx} ${cy}L${cx+R} ${cy}L${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${col}" opacity=".35"/><path d="${arc}" fill="none" stroke="${col}" stroke-width="5"/>${ruler}<path d="M${cx} ${cy}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#3a2b45" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="#3a2b45"/><text x="${cx+R*.55*Math.cos(a/2)-6}" y="${cy-R*.55*Math.sin(a/2)+6}" font-size="19" font-weight="900">${d}°</text>`;
  $('#sHasil').innerHTML=`<b>${cls}</b>`;
}
$('#sRange').oninput=sudutDraw; sudutDraw();

// ---- 4. Simetri Lipat ----
const SYM={lingkaran:['tak berhingga','Bisa dilipat ke mana saja.'],persegi:['4 garis','Tegak, mendatar, 2 diagonal.'],segitiga:['1 garis','Dari puncak ke alas.'],hati:['1 garis','Kiri = kanan.'],belahketupat:['2 garis','Lewat kedua diagonal.'],persegiPanjang:['2 garis','Tegak & mendatar saja.']};
let folded=false;
// Bangun di tengah (x 80..180), garis lipat di x=130. Terlipat = sisi kanan diganti cermin kuning (diklipping pas di garis).
function simetriPaint(){
  const sh=$('#yShape').value;
  const shape=c=>`<g transform="translate(80 45)">${SPR.inner(sh,c)}</g>`;
  $('#ySvg').innerHTML=`<defs><clipPath id="yL"><rect x="0" y="0" width="130" height="190"/></clipPath><clipPath id="yR"><rect x="130" y="0" width="130" height="190"/></clipPath></defs>`
   
   +`<g clip-path="url(#yL)">${shape('#ef476f')}</g>`
   +(folded?`<g clip-path="url(#yR)" opacity=".8"><g transform="translate(260 0) scale(-1 1)">${shape('#ffd23f')}</g></g>`:`<g clip-path="url(#yR)">${shape('#ef476f')}</g>`)
   +`<path d="M130 14V176" stroke="#ef476f" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>`;
}
function simetriDraw(){
  const sh=$('#yShape').value; folded=false; simetriPaint();
  const [n,t]=SYM[sh];
  $('#yHasil').innerHTML=`<b>${SPR.LABEL[sh]}</b> · <b>${n}</b> garis<br>${t}`;
}
$('#yShape').onchange=simetriDraw;
function lipatToggle(){
  const sh=$('#yShape').value; folded=!folded;
  simetriPaint();
  if(folded){const [n]=SYM[sh]; $('#yHasil').innerHTML=`<b>Terlipat!</b> Pas menimpa — simetri <b>${SPR.LABEL[sh]}</b>.`; window.CWMEOW&&CWMEOW();}
  else simetriDraw();
}
$('#ySvg').addEventListener('pointerdown',()=>lipatToggle());
simetriDraw();
})();
