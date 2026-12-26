/* Tombol samping bergaya logo EduCatch, kartu hasil, dan respons tekan. */
(()=>{
const G='#3a2030',O='#ef6a12',B='#14789a';
const ikon=(warna,isi)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect x='3' y='6' width='58' height='56' rx='19' fill='${G}'/><rect x='6' y='5' width='52' height='50' rx='16' fill='${warna}' stroke='#fff8e6' stroke-width='4'/><path d='M13 19q4-8 14-8' fill='none' stroke='#fff' stroke-opacity='.45' stroke-width='4' stroke-linecap='round'/><g fill='#fff8e6' stroke='${G}' stroke-width='3' stroke-linejoin='round' stroke-linecap='round'>${isi}</g></svg>`)}")`;
const spk="<path d='M16 25h8l11-9v28l-11-9h-8z'/>";
const set={snd:ikon(O,spk+"<path d='M41 23q7 7 0 14M46 18q12 12 0 24' fill='none' stroke='#fff8e6' stroke-width='4'/>"),
 playBtn:ikon(B,`<path d='M21 21h22c9 0 13 22 6 23-5 1-7-7-10-7H25c-3 0-5 8-10 7-7-1-3-23 6-23z'/><path d='M22 26v8M18 30h8' fill='none'/><circle cx='39' cy='28' r='2.5' fill='${O}'/><circle cx='45' cy='32' r='2.5' fill='${O}'/>`),
 geoBtn:ikon(O,"<path d='M31 12l17 9-17 9-17-9z'/><path d='M14 21l17 9v19l-17-9z' fill='#ffd23f'/><path d='M48 21l-17 9v19l17-9z' fill='#7fd0e8'/>"),
 fsBtn:ikon(B,"<path d='M14 14h13v6h-7v7h-6zM50 14v13h-6v-7h-7v-6zM14 46V33h6v7h7v6zM50 46H37v-6h7v-7h6z'/>")};
const bintang=c=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 4l8 17 19 3-14 13 4 19-17-9-17 9 4-19L5 24l19-3z' fill='${c}' stroke='${G}' stroke-width='4' stroke-linejoin='round'/></svg>`)}")`;
const svg=(v,i)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${v}' preserveAspectRatio='none'>${i}</svg>`)}")`;
const telinga=svg('0 0 92 76',"<path d='M6 72Q4 14 20 5Q34 0 84 52Z' fill='#f3b183' stroke='#a85a45' stroke-width='4' stroke-linejoin='round'/><path d='M19 56Q17 25 26 21Q36 21 60 46Z' fill='#ff8fa3'/>");
const pita=svg('0 0 290 66',"<path d='M2 20h46v42H2l15-21zM288 20h-46v42h46l-15-21z' fill='#2591c4' stroke='#155a80' stroke-width='3' stroke-linejoin='round'/><path d='M30 6Q145-3 260 6v46Q145 43 30 52z' fill='#45c1f0' stroke='#155a80' stroke-width='3' stroke-linejoin='round'/><path d='M38 13Q145 5 252 13' fill='none' stroke='#a5e8ff' stroke-width='4' stroke-linecap='round'/>");
const S='html body #sheet#sheet#sheet',H=S+' .ehasil';
let css=Object.entries(set).map(([id,u])=>`html body #${id}#${id}{width:54px!important;height:54px!important;background:${u} center/100% no-repeat!important;border:0!important;box-shadow:none!important;border-radius:0!important;transition:transform .3s ease-out}html body #${id}#${id}>*{display:none!important}html body #${id}#${id}:active{transform:scale(.93);transition-duration:.18s}`).join('');
css+=`html body #snd#snd.mati{filter:grayscale(1) brightness(.8)}
${S}:has(.ehasil){background:#2a1a30a8!important;place-items:center!important}
@font-face{font-family:Lilita;src:url(assets/lilita.woff2) format('woff2')}
${H}{position:relative;box-sizing:border-box;width:min(430px,86vw);margin:46px auto 6px;padding:30px 24px 14px;background:#ffe9bd!important;border:0!important;border-radius:0!important;box-shadow:none!important;animation:muncul .5s ease-out both}
${H}::before,${H}::after{content:'';position:absolute;z-index:-1;top:-44px;width:92px;height:76px;background:${telinga} center/100% no-repeat}
${H}::before{left:6px}${H}::after{right:6px;scale:-1 1}
${H} *{font-family:Lilita,'Baloo 2',sans-serif!important;font-weight:400!important;-webkit-text-stroke:0!important;color:#8a4a35!important;letter-spacing:.3px}
${H} .pita{position:absolute;left:50%;top:-36px;translate:-50% 0;width:290px;height:66px;line-height:52px;font-size:33px;text-align:center;background:${pita} center/100% 100% no-repeat!important;color:#fff!important;text-shadow:0 3px 0 #1b6f9c!important}
${H} p{font-size:15px;line-height:1.35;margin:4px 0!important}
${H} .nilai{font-size:18px;color:#c2541f!important}
${H} .isiteks{max-height:25vh;overflow:auto;background:#fff5d9!important;border-radius:16px!important;box-shadow:inset 0 3px 0 #efce95!important;padding:4px 12px}
${H} .rumus{font-size:19px;color:#1b6f9c!important}
${H} [hidden]{display:none}
${H} .aksi{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:10px}
${H} .aksi button,${H} .x{cursor:pointer;transition:translate .25s ease-out,box-shadow .25s ease-out;color:#fff!important;border:3px solid #fff6da!important;border-radius:30px!important;text-shadow:0 2px 0 #0005!important}
${H} .aksi button{font-size:18px;padding:5px 16px}
${H} .biru,${H} .tanya{background:linear-gradient(#7fdcff 0 45%,#35b6ee 45%)!important;box-shadow:0 5px 0 #1b6f9c!important}
${H} .aksi .merah{font-size:25px;padding:5px 30px;background:linear-gradient(#ff8a5c 0 45%,#f4502a 45%)!important;box-shadow:0 5px 0 #a82a14!important}
${H} .x{position:absolute;right:-20px;top:4px;width:40px;height:40px;background:#ffc22e!important;box-shadow:0 4px 0 #b87400!important;font-size:22px}
${H} .x::before{content:'×'}
${H} button:active{translate:0 2px;box-shadow:none!important}
${H} .bintang{position:static;margin:4px 0 0;display:flex;justify-content:center;gap:6px}
${H} .bintang i{width:40px;height:40px;background:${bintang('#c9b99a')} center/contain no-repeat!important}
${H} .bintang i:nth-child(2){translate:0 -10px;scale:1.18}
${H} .bintang i.isi{background-image:${bintang('#ffd23f')}!important;animation:pop .55s var(--d) ease-out both}
@keyframes muncul{from{opacity:0;transform:translateY(12px)}}@keyframes pop{from{opacity:0;transform:scale(.5)}}`;
/* MINDFUL: popup hasil & tombol samping diam total untuk pengguna reduced-motion. */
css+='@media (prefers-reduced-motion:reduce){html body #sheet .ehasil,html body #sheet .ehasil *{animation:none!important}html body #snd,html body #playBtn,html body #geoBtn,html body #fsBtn{transition:none!important}}';
const st=document.createElement('style');st.textContent=css;document.head.append(st);
document.addEventListener('click',e=>{const b=e.target.closest('#snd,#playBtn,#geoBtn,#fsBtn');if(!b)return;if(b.id=='snd')b.classList.toggle('mati');else window.ACT&&ACT.play('tap')},true);
})();
/* Bingkai pop-up hasil: gambar kucing dari pemilik game. */
(()=>{const H='html body #sheet#sheet#sheet .ehasil',st=document.createElement('style');
st.textContent=`${H}{width:min(500px,92vw,calc(74dvh * 1.231));aspect-ratio:799/649;margin:0 auto;padding:11% 10% 4% 7%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:url(assets/popup_kucing.png) center/100% 100% no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;text-align:center}
${H}::before,${H}::after{display:none}
${H} .pita{position:static;translate:none;width:250px;height:46px;line-height:35px;font-size:25px;flex:none}
${H} .x{right:9%;top:25%;width:36px;height:36px}
${H} .bintang{margin:0;flex:none}
${H} .bintang i{width:27px;height:27px}
${H} .nilai{font-size:14px;line-height:1.2;margin:0!important}
${H} .isiteks p{font-size:13.5px;line-height:1.25;margin:2px 0!important}
${H} .isiteks .rumus{font-size:16px}
${H} .isiteks{max-height:96px;min-height:0;overflow:auto;background:transparent!important;box-shadow:none!important;width:100%}
${H} .aksi{margin-top:4px;flex:none}
${H} .aksi .biru,${H} .aksi .tanya{background:#35aee0!important}
${H} .aksi .merah{background:#f4603a!important}`;
document.head.append(st)})();
/* Teks hitam, bintang besar beranimasi, tombol berekor. */
(()=>{const H='html body #sheet#sheet#sheet .ehasil',st=document.createElement('style');
const ekor=c=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 44'><g fill='none' stroke-linecap='round'><path d='M2 36C20 42 29 33 25 22S22 5 32 7' stroke='#8a4632' stroke-width='11'/><path d='M2 36C20 42 29 33 25 22S22 5 32 7' stroke='${c}' stroke-width='6'/></g></svg>`)}")`;
st.textContent=`${H} *{color:#111!important;text-shadow:none!important}
${H} .bintang{margin:10px 0 8px;gap:12px;align-items:center;min-height:66px}
${H} .bintang i{width:52px;height:52px}
${H} .bintang i:nth-child(2){scale:1.3}
${H} .bintang i.isi{animation:pop .55s var(--d) ease-out both,goyang 3.6s calc(var(--d) + .8s) ease-in-out infinite}
@keyframes goyang{50%{transform:translateY(-3px) rotate(3deg)}}
${H} .aksi{gap:30px;padding-right:12px}
${H} .aksi button{position:relative;border:3px solid #8a4632!important;box-shadow:0 4px 0 #8a4632!important}
${H} .aksi .biru,${H} .aksi .tanya{background:#ffd9a8!important}
${H} .aksi .merah{background:#ff9d76!important}
${H} .aksi button::after{content:'';position:absolute;z-index:-1;left:calc(100% - 9px);bottom:-3px;width:30px;height:37px;background:${ekor('#ffb477')} center/100% no-repeat;transform-origin:10% 85%;animation:kibas 2.8s ease-in-out infinite alternate}
${H} .aksi .merah::after{background-image:${ekor('#ff9d76')}}
${H} .aksi button{isolation:auto}
@keyframes kibas{from{transform:rotate(-4deg)}to{transform:rotate(6deg)}}
${H} .x{background:#ffd9a8!important;border-color:#8a4632!important;box-shadow:0 3px 0 #8a4632!important}`;
document.head.append(st)})();
(()=>{const H='html body #sheet#sheet#sheet#sheet .ehasil',st=document.createElement('style');
st.textContent=`${H} *{color:#111!important;text-shadow:none!important}${H} .aksi button::after{z-index:0;left:calc(100% - 4px)}`;document.head.append(st)})();
/* Tombol samping bergambar kucing (aset dari pemilik game). */
{const st=document.createElement('style');st.textContent=['snd','playBtn','geoBtn','fsBtn'].map(i=>`html body #${i}#${i}#${i}{width:66px!important;height:58px!important;background:url(assets/btn_${i}.png) center/contain no-repeat!important}`).join('');document.head.append(st)}
document.body.classList.add('siap');
/* Label hijau jadi krem bertulisan hitam; kartu memantul seperti tween Godot. */
{const st=document.createElement('style');st.textContent=`html body #sheet#sheet#sheet .card>.awan::after{background:#fff1cf!important;color:#111!important;-webkit-text-stroke:0!important;text-shadow:none!important}
html body #sheet#sheet#sheet .ehasil{animation:lenting .5s ease-out both}
@keyframes lenting{from{transform:translateY(12px);opacity:0}}`;document.head.append(st)}
/* Kartu kucing dikecilkan. */
{const st=document.createElement('style');st.textContent=`html body #sheet#sheet#sheet#sheet .ehasil{zoom:1}html body #sheet#sheet#sheet#sheet .ehasil .isiteks p,html body #sheet#sheet#sheet#sheet .ehasil .nilai{font-size:clamp(11px,2.8cqw,16px)}`;document.head.append(st)}
/* GAME FEEL 2.0: tween bergaya Unity — squash & stretch, pegas, partikel, getar kamera, pop.
   Semua lewat transform/opacity/WAAPI. Tidak ada yang mengubah ukuran atau posisi layout. */
(()=>{
const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
const reduce=()=>!!RM.matches;
const anim=(el,kf,opt)=>{if(!el||reduce())return null;try{return el.animate(kf,opt)}catch(e){return null}};
const pop=(el,k=1.3,d=340)=>{anim(el,[{transform:'scale(1)'},{transform:`scale(${k})`,offset:.38},{transform:'scale(.96)',offset:.7},{transform:'scale(1)'}],{duration:d,easing:'cubic-bezier(.34,1.56,.64,1)'})};
const $=id=>document.getElementById(id);

/* ---------- gaya ---------- */
const st=document.createElement('style');
st.textContent=`
/* ===== Peta menu: kucing hidup ===== */
@keyframes gfBob{0%,100%{transform:scale(1,1)}30%{transform:scale(1.05,.95)}62%{transform:scale(.98,1.025)}}
@keyframes gfHop{0%,56%,100%{transform:translateY(0) scale(1,1)}5%{transform:translateY(0) scale(1.1,.88)}13%{transform:translateY(-7px) scale(.95,1.07)}21%{transform:translateY(-10px) scale(1,1)}29%{transform:translateY(-5px) scale(.98,1.03)}35%{transform:translateY(0) scale(1.1,.88)}41%{transform:translateY(0) scale(.97,1.03)}47%{transform:translateY(0) scale(1,1)}}
@keyframes gfSway{0%,100%{transform:rotate(0) scale(1)}22%{transform:rotate(-3.2deg) scale(1.015,.99)}50%{transform:rotate(0) scale(1.025,1.02)}78%{transform:rotate(3.2deg) scale(1.015,.99)}}
@keyframes gfWiggle{0%,100%{transform:rotate(0) scale(1)}16%{transform:rotate(-3deg) scale(1.03,.97)}34%{transform:rotate(2.4deg) scale(.98,1.03)}52%{transform:rotate(-1.6deg) scale(1.01,1.01)}72%{transform:rotate(1.2deg) scale(1,1)}}
@keyframes gfFloat{0%,100%{transform:translateY(0) rotate(0) scale(1)}50%{transform:translateY(-4px) rotate(1.8deg) scale(1.012,1.012)}}
@keyframes gfShadowIdle{0%,100%{transform:scale(1,.36);opacity:.2}50%{transform:scale(.86,.33);opacity:.14}}
@keyframes gfShadowHop{0%,56%,100%{transform:scale(1,.36);opacity:.22}5%,35%{transform:scale(1.04,.35);opacity:.24}21%{transform:scale(.6,.3);opacity:.1}}
html body #mn .cat-slot{isolation:isolate;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
html body #mn .cat-slot:hover{transform:translateY(-3px) scale(1.04)}
html body #mn .cat-slot:active{transform:translateY(2px) scale(.95);transition-duration:.12s}
html body #mn .cat-slot.locked:hover,html body #mn .cat-slot.zoom-in,html body #mn .cat-slot.zoom-in:hover{transform:none}
html body #mn .cat-slot .cat-spr{transform-origin:50% 88%}
html body #mn .cat-slot.anim-bob .cat-spr{animation:gfBob 2.3s var(--gf-d,0s) cubic-bezier(.45,0,.55,1) infinite!important}
html body #mn .cat-slot.anim-hop .cat-spr{animation:gfHop 3.2s var(--gf-d,0s) cubic-bezier(.4,0,.6,1) infinite!important}
html body #mn .cat-slot.anim-sway .cat-spr{animation:gfSway 3s var(--gf-d,0s) cubic-bezier(.4,0,.5,1) infinite!important}
html body #mn .cat-slot.anim-wiggle .cat-spr{animation:gfWiggle 2.6s var(--gf-d,0s) cubic-bezier(.4,0,.5,1) infinite!important}
html body #mn .cat-slot.anim-float .cat-spr{animation:gfFloat 3.2s var(--gf-d,0s) cubic-bezier(.4,0,.5,1) infinite!important}
html body #mn .cat-slot::after{content:'';position:absolute;left:24%;right:24%;bottom:20px;height:12px;border-radius:50%;background:radial-gradient(closest-side,#0006,#0000);pointer-events:none;z-index:-1;animation:gfShadowIdle 2.3s var(--gf-d,0s) ease-in-out infinite}
html body #mn .cat-slot.anim-hop::after{animation:gfShadowHop 3.2s var(--gf-d,0s) cubic-bezier(.4,0,.6,1) infinite}
html body #mn .cat-slot.anim-sway::after,html body #mn .cat-slot.anim-float::after{animation-name:gfShadowHop;animation-duration:3.2s}
html body #mn .cat-slot.zoom-in::after{animation:none;opacity:.14}
html body #mn .cat-label{transition:transform .2s cubic-bezier(.34,1.65,.64,1)}
html body #mn .cat-slot:hover .cat-label{transform:translateY(-3px) scale(1.14)}
html body #mn .cat-slot.zoom-in .cat-spr{transition:transform .22s cubic-bezier(.34,1.65,.64,1);animation:none!important;transform:scale(1.52)}
html body #mn .cat-slot.zoom-in{transform:none!important}
html body #mn .mobile-num{transition:transform .22s cubic-bezier(.34,1.65,.64,1),box-shadow .18s ease-out}
html body #mn .mobile-num:not(.locked):hover{transform:translateY(-4px) scale(1.07)}
html body #mn .mobile-num:active{transform:translateY(3px) scale(.92);transition-duration:.07s}
html body #mn .mobile-num-spr{animation:gfFloat 3s var(--gf-d,0s) cubic-bezier(.45,0,.55,1) infinite}
html body #mn .tabs button{transition:transform .22s cubic-bezier(.34,1.65,.64,1),filter .18s ease-out}
html body #mn .tabs button:hover{transform:translateY(-3px) scale(1.09)}
html body #mn .tabs button:active{transform:translateY(3px) scale(.92)!important;transition-duration:.08s}

/* ===== Penonton adegan (SVG) ===== */
@keyframes gfSceneIn{0%{opacity:.12;transform:scale(1.038)}55%{opacity:1;transform:scale(.998)}100%{opacity:1;transform:none}}
@keyframes gfCatIn{0%{opacity:.18;transform:translateY(48px) scale(.48,.6) rotate(-9deg)}52%{opacity:1;transform:translateY(-7px) scale(1.08,1.04) rotate(3.5deg)}74%{transform:translateY(2px) scale(.977,.99) rotate(-1.2deg)}100%{opacity:1;transform:none}}
@keyframes gfPanelIn{0%{opacity:0;transform:translateY(48px) scale(.95)}58%{opacity:1;transform:translateY(-4px) scale(1.007)}100%{opacity:1;transform:none}}
html body #stage .sc.on{transform-box:view-box;transform-origin:50% 50%;animation:gfSceneIn .44s cubic-bezier(.18,.88,.32,1.08) both}
html body #stage .sc.on .pos:not(.petted):not(.petspin){animation:gfCatIn .58s cubic-bezier(.3,1.4,.5,1) both}
html body #stage .lp.on{animation:gfPanelIn .52s cubic-bezier(.28,1.5,.5,1) both}

/* ===== Popup kayu & kartu hasil ===== */
@keyframes gfWoodIn{0%{opacity:0;transform:scale(.88) translateY(14px)}55%{opacity:1;transform:scale(1.025)}78%{transform:scale(.996)}100%{opacity:1;transform:none}}
@keyframes gfBtnIn{0%{opacity:0;transform:scale(.82) translateY(10px)}58%{opacity:1;transform:scale(1.04)}100%{opacity:1;transform:none}}
@keyframes gfEhasil{0%{opacity:0;transform:translateY(16px) scale(.9)}55%{opacity:1;transform:scale(1.025)}78%{transform:scale(.996)}100%{opacity:1;transform:none}}
html body #catInfoPop .wood{animation:gfWoodIn .3s cubic-bezier(.22,1,.36,1) both}
html body #catInfoPop .wood .glossy-btn{animation:gfBtnIn .4s .08s cubic-bezier(.34,1.6,.64,1) both}
html body #catInfoPop .wood .glossy-btn:nth-child(2){animation-delay:.15s}
html body #sheet#sheet#sheet .ehasil{animation:gfEhasil .34s cubic-bezier(.22,1,.36,1) both}
html body #sheet#sheet#sheet .ehasil .aksi button{animation:gfBtnIn .28s cubic-bezier(.22,1,.36,1) both}
html body #sheet#sheet#sheet .ehasil .aksi button:nth-child(1){animation-delay:.24s}
html body #sheet#sheet#sheet .ehasil .aksi button:nth-child(2){animation-delay:.30s}
html body #sheet#sheet#sheet .ehasil .aksi button:nth-child(3){animation-delay:.36s}
html body #sheet#sheet#sheet .ehasil .aksi button:nth-child(4){animation-delay:.42s}

/* ===== Mode main joystick ===== */
@keyframes gfGameShake{0%,100%{transform:translate(0,0) rotate(0)}8%{transform:translate(-7px,4px) rotate(-.8deg)}20%{transform:translate(7px,-5px) rotate(.8deg)}34%{transform:translate(-5px,-3px) rotate(-.5deg)}50%{transform:translate(5px,3px) rotate(.5deg)}66%{transform:translate(-3px,2px)}82%{transform:translate(2px,-1px)}}
@keyframes gfMsgIn{0%{opacity:0;transform:translateY(18px) scale(.86)}55%{opacity:1;transform:scale(1.03)}78%{transform:scale(.996)}100%{opacity:1;transform:none}}
@keyframes gfFade{from{opacity:0}to{opacity:1}}
@keyframes gfQuizIn{from{opacity:0;transform:translateX(-50%) translateY(28px) scale(.88)}60%{opacity:1;transform:translateX(-50%) scale(1.02)}to{opacity:1;transform:translateX(-50%)}}
html body #knob{transition:transform .08s cubic-bezier(.2,.85,.3,1);will-change:transform}
html body #joy{transition:transform .18s cubic-bezier(.34,1.7,.5,1)}
html body #joy:active{transform:scale(.945)}
html body #game.gf-shake{animation:gfGameShake .32s cubic-bezier(.36,.07,.19,.97) both}
html body #game .gf-flash{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:30;background:radial-gradient(ellipse at center,#e5484d00 30%,#e5484daa 100%)}
html body #game #msg.on{animation:gfFade .18s ease-out both}
html body #game #msg.on .card{animation:gfMsgIn .28s cubic-bezier(.22,1,.36,1) both}
html body #game #msg.on .card button{animation:gfBtnIn .36s .26s cubic-bezier(.34,1.65,.64,1) both}
html body #quiz{animation:gfQuizIn .4s cubic-bezier(.3,1.5,.5,1) both}
html body #quiz button,html body #msg button{transition:transform .18s cubic-bezier(.34,1.6,.64,1),box-shadow .18s ease-out}
html body #quiz button:active,html body #msg button:active{transform:translateY(3px) scale(.93)!important}
html body nav button{transition:transform .2s cubic-bezier(.34,1.6,.64,1),box-shadow .2s ease-out,background .18s ease-out}
html body nav button:hover{transform:translateY(-3px) scale(1.1)}
html body nav button:active{transform:translateY(3px) scale(.92)!important;box-shadow:0 1px 0 rgba(0,0,0,.22)!important;transition-duration:.08s}
html body #back{transition:transform .2s cubic-bezier(.34,1.6,.64,1),box-shadow .18s ease-out}
html body #back:active{transform:translateY(3px) scale(.92)}
html body .pgbtn{transition:transform .22s cubic-bezier(.34,1.65,.64,1),box-shadow .18s ease-out}
html body .pgbtn:not(:disabled):hover{transform:scale(1.12)}
html body .pgbtn:not(:disabled):active{transform:scale(.91)!important;box-shadow:0 2px 0 #4a3b36!important}

/* ===== Reduced motion: matikan semua ===== */
#game-instruction,#game-instruction span,#game-instruction b{color:#ffffff!important;text-shadow:0 3px 0 rgba(25,16,38,.6),2px 0 0 rgba(25,16,38,.6),-2px 0 0 rgba(25,16,38,.6),0 -2px 0 rgba(25,16,38,.6)!important;-webkit-text-stroke:0!important}
#game-instruction span.fresh{color:#ffffff!important;font-weight:700!important}
@media (prefers-reduced-motion:reduce){
 html body #mn .cat-slot .cat-spr,html body #mn .cat-slot::after,html body #mn .mobile-num-spr,html body #stage .sc.on,html body #stage .sc.on .pos,html body #stage .lp.on,html body #catInfoPop .wood,html body #catInfoPop .wood .glossy-btn,html body #sheet#sheet#sheet .ehasil,html body #sheet#sheet#sheet .ehasil .aksi button,html body #game.gf-shake,html body #game #msg.on,html body #game #msg.on .card,html body #game #msg.on .card button,html body #quiz{animation:none!important}
 html body #mn .cat-slot,html body #mn .cat-slot .cat-spr,html body #mn .cat-label,html body #mn .mobile-num,html body #mn .tabs button,html body #knob,html body #joy,html body nav button,html body .pgbtn,html body #back,html body #quiz button,html body #msg button{transition:none!important}
 html body #mn .cat-slot::after{opacity:.16}
}`;
document.head.append(st);

/* ---------- partikel bintang / hati (dipakai game, lab geometri, editor) ---------- */
const PETG=['✦','✧','★','✦','✧','✦'],PETC=['#ffd23f','#fff3c4','#ffb3c8','#ffffff','#ffe9a8','#fff6da'];
let _petLive=0,_burstLive=0,_lastBurstT=0;
window.CWPETFX=(host,x,y,n=3)=>{return;
 if(!host||reduce()||!host.appendChild)return;
 n=Math.min(n,3);
 for(let i=0;i<n;i++){
  if(_petLive>=8)break;_petLive++;
  const s=document.createElement('span');s.className='gf-p';s.setAttribute('aria-hidden','true');
  s.textContent=PETG[i%PETG.length];
  s.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;font:900 '+(14+(i%3)*5)+'px/1 system-ui,sans-serif;color:'+PETC[i%PETC.length]+';pointer-events:none;z-index:40;margin:-11px 0 0 -11px;user-select:none';
  const a=(Math.PI*2*i)/n+Math.random()*.6,r=30+Math.random()*34,dx=Math.cos(a)*r,dy=Math.sin(a)*r*.8-26;
  host.appendChild(s);
  anim(s,[{transform:'translate(0,0) scale(.3) rotate(0deg)',opacity:0},{transform:'translate('+(dx*.55)+'px,'+(dy*.6)+'px) scale(1.15) rotate('+(dx*.8)+'deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+(dy+30)+'px) scale(.6) rotate('+(dx*1.6)+'deg)',opacity:0}],{duration:620+Math.random()*260,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'});
  setTimeout(()=>{s.remove();_petLive--},1100);
 }
};

/* ---------- cincin & debu saat tombol ditekan (posisi fixed, tidak menggeser layout) ---------- */
const ring=()=>{};
const burst=(x,y,n=3,color='#fff6da')=>{if(reduce())return;const _now=performance.now();if(_now-_lastBurstT<130)return;_lastBurstT=_now;
 for(let i=0;i<n;i++){if(_burstLive>=8)break;_burstLive++;const d=document.createElement('i');const a=Math.random()*Math.PI*2,r=14+Math.random()*24;
  d.style.cssText='position:fixed;left:'+x+'px;top:'+y+'px;width:'+(5+Math.random()*5)+'px;height:'+(5+Math.random()*5)+'px;border-radius:2px;background:'+color+';pointer-events:none;z-index:99999';
  anim(d,[{transform:'translate(-50%,-50%) rotate(45deg) scale(.3)',opacity:.85},{transform:'translate(calc(-50% + '+(Math.cos(a)*r)+'px),calc(-50% + '+(Math.sin(a)*r+10)+'px)) rotate(160deg) scale(1)',opacity:0}],{duration:380+Math.random()*220,easing:'cubic-bezier(.22,.8,.3,1)',fill:'forwards'});
  setTimeout(()=>{d.remove();_burstLive--},680);document.body.append(d);}};
document.addEventListener('pointerdown',e=>{
 const t=e.target;if(!t||!t.closest)return;
 const cat=t.closest('#mn .cat-slot');if(cat){const r=cat.getBoundingClientRect();burst(r.left+r.width/2,r.bottom-18,4,'#ffe6a8');ring(r.left+r.width/2,r.bottom-16,'#fff6');return}
 const b=t.closest('.glossy-btn,.aksi button,.ehasil .x');if(b){const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,2,'#fff');ring(r.left+r.width/2,r.top+r.height/2,'#fff9');return}
 const m=t.closest('#mn .mobile-num,.pgbtn,#mn .tabs button,nav button,#msg button,#quiz button,#back');if(m){const r=m.getBoundingClientRect();ring(r.left+r.width/2,r.top+r.height/2,'#fff7')}
},true);

/* ---------- peta menu: kucing masuk satu per satu dengan pegas ---------- */
const prepCats=()=>{
 if(!document.querySelectorAll('#mn .cat-slot:not([data-gf]),#mn .mobile-num:not([data-gf])').length)return;
 document.querySelectorAll('#mn .cat-slot').forEach((el,i)=>{
  if(el.dataset.gf)return;el.dataset.gf='1';
  el.style.setProperty('--gf-d',(((i%2)?-0.9:0)+i*.1).toFixed(2)+'s');
  const spr=el.querySelector('.cat-spr');const dir=i%2?-1:1;
  if(spr)anim(spr,[{transform:`translateY(22px) scale(.72,.8) rotate(${dir*7}deg)`,opacity:0},{transform:`translateY(-7px) scale(1.12,1.07) rotate(${-dir*2.5}deg)`,opacity:1,offset:.55},{transform:'translateY(1.5px) scale(.975,1.01)',opacity:1,offset:.8},{transform:'none',opacity:1}],{duration:480,delay:i*50,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'backwards'});
  const done=el.querySelector('.cat-done');if(done)anim(done,[{transform:'scale(0) rotate(-90deg)',opacity:0},{transform:'scale(1.35) rotate(12deg)',opacity:1,offset:.58},{transform:'none',opacity:1}],{duration:400,delay:200+i*50,easing:'cubic-bezier(.34,1.65,.64,1)',fill:'backwards'});
 });
 document.querySelectorAll('#mn .mobile-num').forEach((el,i)=>{
  if(el.dataset.gf)return;el.dataset.gf='1';
  el.style.setProperty('--gf-d',(-(i%5)*.6).toFixed(2)+'s');
  anim(el,[{transform:'translateY(20px) scale(.76)',opacity:0},{transform:'translateY(-5px) scale(1.08)',opacity:1,offset:.60},{transform:'none',opacity:1}],{duration:440,delay:i*55,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'backwards'});
 });
};
let menuPending=false,pageDir=0,pageAt=0;
const menuScan=()=>{
 menuPending=false;prepCats();
 const mnEl=$('mn');if(!mnEl||mnEl.style.display==='none')return;
 const tabBtn=mnEl.querySelector('.tabs button.on');
 if(tabBtn&&!tabBtn.dataset.gf){tabBtn.dataset.gf='1';anim(tabBtn,[{transform:'scale(.82) translateY(4px)'},{transform:'scale(1.12) translateY(-3px)',offset:.5},{transform:'scale(.97)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.34,1.56,.64,1)'})}
 if(pageAt&&performance.now()-pageAt<450){
  pageAt=0;const list=mnEl.querySelector('.mobile-list')||mnEl.querySelector('.track .page:nth-child(2) .cats')||mnEl.querySelector('.track .cats');
  if(list)anim(list,[{transform:`translateX(${pageDir*46}px)`,opacity:.2},{transform:`translateX(${-pageDir*5}px)`,opacity:1,offset:.72},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.22,.9,.3,1)'});
 }
};
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('#mn .pgbtn');if(!b||b.disabled)return;pageDir=b.classList.contains('pgnext')?1:-1;pageAt=performance.now()},true);
const scheduleMenu=()=>{if(menuPending)return;menuPending=true;requestAnimationFrame(menuScan)};

/* ---------- label adegan & level memantul saat berganti ---------- */
const bump=(el)=>{if(!el)return;anim(el,[{transform:'translateY(0) scale(1)'},{transform:'translateY(-2px) scale(1.24)',offset:.35},{transform:'translateY(0) scale(.96)',offset:.7},{transform:'none'}],{duration:420,easing:'cubic-bezier(.34,1.56,.64,1)'})};
{const sEl=$('sceneLbl'),lEl=$('lvlLbl'),meta=$('meta');
 if(meta&&sEl&&lEl&&'MutationObserver' in window){let ls=sEl.textContent,ll=lEl.textContent;
  new MutationObserver(()=>{if(sEl.textContent!==ls){ls=sEl.textContent;bump(sEl)}if(lEl.textContent!==ll){ll=lEl.textContent;bump(lEl)}}).observe(meta,{childList:true,subtree:true,characterData:true});}}

/* ---------- mode main: skor memantul, kena rintangan = getar + kilat, item muncul dengan pop ---------- */
{const gameEl=$('game');
 if(gameEl){
  const scoreEl=$('gScore'),lifeEl=$('gLife'),catEl=$('gCat');
  const num=el=>{const m=((el&&el.textContent)||'').match(/\d+/);return m?+m[0]:0};
  let pScore=0,pLife=3,pend=false,hurtT=0;
  const hurt=()=>{};
  const scan=()=>{
   pend=false;if(gameEl.classList.contains('on')){
    const sc=num(scoreEl);
    if(sc>pScore){
     pop(scoreEl,1.32,320);
     const gr=gameEl.getBoundingClientRect(),cr=catEl&&catEl.getBoundingClientRect();
     if(cr)window.CWPETFX(gameEl,cr.left+cr.width/2-gr.left,cr.top+cr.height*.45-gr.top,5);
     anim(catEl,[{filter:'brightness(1.4) drop-shadow(0 5px 0 rgba(0,0,0,.2))'},{filter:'brightness(1) drop-shadow(0 5px 0 rgba(0,0,0,.2))'}],{duration:260,easing:'ease-out'});
    }
    pScore=sc;
    /* mode tenang: tanpa pengurangan nyawa */
    for(const el of gameEl.children){
     if(el.tagName!=='DIV'||el.id||el.style.position!=='absolute'||el.dataset.gf)continue;
     el.dataset.gf='1';
     anim(el,[{transform:'scale(.2) rotate(-40deg)',opacity:0},{transform:'scale(1.18) rotate(8deg)',opacity:1,offset:.6},{transform:'scale(.95) rotate(-3deg)',opacity:1,offset:.82},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.3,1.5,.5,1)',fill:'backwards'});
    }
   }
  };
  if('MutationObserver' in window){
   new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(scan)}).observe(gameEl,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
  }
 }
}

/* ---------- pemindai DOM: menu, peta, popup, game ---------- */
if('MutationObserver' in window){
const relevant=n=>{if(!n||n.nodeType!==1)return false;if(n.closest&&n.closest('#game')&&!n.closest('#msg'))return false;if(n.id==='mn'||n.id==='msg'||n.id==='sheet'||n.id==='catInfoPop')return true;if(n.closest&&n.closest('#mn'))return true;return !!(n.querySelector&&n.querySelector('#mn .cat-slot,#mn .mobile-num,#game #msg'))};
 new MutationObserver(muts=>{
  for(const m of muts){
   if(m.target&&m.target.nodeType===1&&m.target.closest&&m.target.closest('#mn')){scheduleMenu();return}
   for(const n of m.addedNodes||[])if(relevant(n)){scheduleMenu();return}
  }
 }).observe(document.body,{childList:true,subtree:true});
}
menuScan();
if(document.readyState!=='complete')addEventListener('load',()=>scheduleMenu());
})();

/* ================= TRANSISI 2.0 (gaya Godot) =================
   - ganti adegan: geser + fade + scale sesuai arah (data-tr dari show())
   - ganti tab menu: stage masuk dengan pegas + tab slide-up
   - masuk game: kanvas/wrap zoom-in halus; kembali ke menu: fade-scale
   Semua hanya transform/opacity lewat WAAPI, aman untuk reduced-motion. */
(()=>{
const RM=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
const reduce=()=>!!RM.matches;
const anim=(el,kf,opt)=>{if(!el||reduce())return null;try{return el.animate(kf,opt)}catch(e){return null}};
const $=id=>document.getElementById(id);
const st=document.createElement('style');
st.textContent=`
@keyframes gfSceneFwd{0%{opacity:.1;transform:translateX(44px) scale(1.035)}58%{opacity:1;transform:translateX(-5px) scale(.998)}100%{opacity:1;transform:none}}
@keyframes gfSceneBack{0%{opacity:.1;transform:translateX(-44px) scale(1.035)}58%{opacity:1;transform:translateX(5px) scale(.998)}100%{opacity:1;transform:none}}
@keyframes gfSheetFade{from{opacity:0}to{opacity:1}}
html body #stage[data-tr="fwd"] .sc.on{transform-box:view-box;transform-origin:50% 50%;animation:gfSceneFwd .5s cubic-bezier(.22,.9,.32,1.05) both}
html body #stage[data-tr="back"] .sc.on{transform-box:view-box;transform-origin:50% 50%;animation:gfSceneBack .5s cubic-bezier(.22,.9,.32,1.05) both}
html body #sheet{animation:gfSheetFade .22s ease-out both}
@media (prefers-reduced-motion:reduce){html body #stage[data-tr] .sc.on,html body #sheet{animation:none!important}}
`;
document.head.append(st);

/* Arah pindah tab menu: rekam sebelum menu() merender ulang DOM. */
const TABORDER=['SD','SMP','SMA','GEOMETRI','SPECIAL','CODING'];
let tabAt=0,tabDir=1;
document.addEventListener('click',e=>{
 const b=e.target&&e.target.closest&&e.target.closest('#mn .tabs button');
 if(!b)return;
 const i=TABORDER.indexOf(b.dataset.tab||'');
 const on=document.querySelector('#mn .tabs button.on');
 const cur=on?TABORDER.indexOf(on.dataset.tab||''):-1;
 if(i>=0&&cur>=0&&i!==cur){tabDir=i>cur?1:-1;tabAt=performance.now()}
},true);

/* Masuk / keluar game & editor: fade-scale halus. */
const mnEl=$('mn');
if(mnEl&&'MutationObserver' in window){
 let last=mnEl.style.display;
 new MutationObserver(()=>{
  const d=mnEl.style.display;if(d===last)return;
  if(d==='none'){
   const wrap=$('wrap');
   if(wrap)anim(wrap,[{opacity:0,transform:'scale(1.035)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,.9,.32,1)'});
   const gameEl=$('game');
   if(gameEl&&(gameEl.classList.contains('on')||getComputedStyle(gameEl).display!=='none'))
    anim(gameEl,[{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,.9,.32,1)'});
   const ed=$('ed');
   if(ed&&getComputedStyle(ed).display!=='none')
    anim(ed,[{opacity:0,transform:'translateY(14px) scale(.985)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'});
  }else if(d==='flex'){
   anim(mnEl,[{opacity:0,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.22,1,.36,1)'});
  }
  last=d;
 }).observe(mnEl,{attributes:true,attributeFilter:['style']});
}

/* Tab menu diganti: stage masuk dengan pegas, bar tab naik halus. */
let pend=false;
const prep=()=>{
 pend=false;const mn=$('mn');if(!mn||mn.style.display==='none')return;
 if(tabAt&&performance.now()-tabAt<650){
  tabAt=0;
  const sw=mn.querySelector('.stagewrap');
  if(sw)anim(sw,[{opacity:0,transform:`translateX(${tabDir*38}px) scale(.965)`},{opacity:1,transform:`translateX(${-tabDir*4}px) scale(1.004)`,offset:.7},{opacity:1,transform:'none'}],{duration:440,easing:'cubic-bezier(.22,.9,.3,1)'});
  const tabs=mn.querySelector('.tabs');
  if(tabs)anim(tabs,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'});
 }
};
if('MutationObserver' in window){
 new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(prep)}).observe(document.body,{childList:true,subtree:true});
}
})();

/* Tombol Fokus kamera: ikon bundar gaya tombol ? — ON = kamera zoom ke aksi kucing. */
(()=>{const b=document.createElement('button');b.id='camBtn';b.setAttribute('aria-label','Mode fokus kamera');b.title='Fokus kamera';
const CAMSVG='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const EYEOFF='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.8 9.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13 13 0 0 1-2.3 3.2M6.6 6.9C4.4 8.4 3 10.6 2.5 12c1 2.5 4.5 7 9.5 7 1.5 0 2.9-.4 4.1-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
b.innerHTML=CAMSVG;
b.style.cssText='position:fixed;top:calc(64px + var(--safe-t,0px));right:10px;z-index:9998;width:46px;height:46px;border-radius:50%;border:3px solid #d6336c;background:linear-gradient(180deg,#ff8fb3,#ff5d8f);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 0 #b03a5e,inset 0 2px 0 rgba(255,255,255,.6);touch-action:manipulation;padding:0';
const sync=()=>{const on=!!window.__focusMode;b.innerHTML=on?CAMSVG:EYEOFF;b.style.opacity=on?'1':'.78';b.style.background=on?'linear-gradient(180deg,#ff8fb3,#ff5d8f)':'linear-gradient(180deg,#c3ccd4,#8a97a3)';b.style.borderColor=on?'#d6336c':'#5d6b76';b.style.boxShadow=on?'0 4px 0 #b03a5e,inset 0 2px 0 rgba(255,255,255,.6)':'0 4px 0 #5d6b76,inset 0 2px 0 rgba(255,255,255,.6)'};
b.addEventListener('click',()=>{window.__focusMode=!window.__focusMode;sync();try{window.ACT&&window.ACT.play&&window.ACT.play('tap')}catch(e){}});
const st=document.createElement('style');st.textContent='body:has(#mn[style*="flex"]) #camBtn,body:has(#ed[style*="flex"]) #camBtn{display:none!important}';document.head.appendChild(st);
sync();document.body.appendChild(b);})();
