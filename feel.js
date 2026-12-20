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
/* GAME FEEL: animasi bergaya tween Godot (squash & stretch, hop berarah, debu mendarat, tekan pegas). Tanpa ubah layout. */
(()=>{
const st=document.createElement('style');
st.textContent=`
@keyframes gfHop{0%{transform:translateY(0) scale(1,1)}8%{transform:translateY(0) scale(1.09,.9)}18%{transform:translateY(-6px) scale(.93,1.09)}32%{transform:translateY(-8px) scale(1,1)}44%{transform:translateY(-3px) scale(.97,1.05)}50%{transform:translateY(0) scale(1.09,.9)}56%{transform:translateY(0) scale(.98,1.02)}62%{transform:translateY(0) scale(1,1)}100%{transform:translateY(0) scale(1,1)}}
@keyframes gfBob{0%,100%{transform:scale(1,1)}35%{transform:scale(1.02,.97)}70%{transform:scale(.99,1.03)}}
@keyframes gfSway{0%,100%{transform:rotate(0)}25%{transform:rotate(-2.6deg)}50%{transform:rotate(0) scale(1.02,1.02)}75%{transform:rotate(2.6deg)}}
@keyframes gfWiggle{0%,100%{transform:rotate(0) scale(1)}20%{transform:rotate(-2deg) scale(1.02,.98)}45%{transform:rotate(2deg) scale(.98,1.03)}70%{transform:rotate(-1.2deg) scale(1.01,1.01)}}
@keyframes gfFloat{0%,100%{transform:rotate(0) translateY(0)}50%{transform:rotate(1.6deg) translateY(-2px)}}
@keyframes gfShadow{0%,50%,62%,100%{transform:scale(1,.38);opacity:.22}18%,32%,44%{transform:scale(.6,.3);opacity:.1}}
@keyframes gfEnter{0%{transform:translateY(14px) scale(.86);opacity:0}60%{transform:translateY(-3px) scale(1.04);opacity:1}80%{transform:translateY(1px) scale(.99)}100%{transform:none;opacity:1}}
html body #mn .cat-slot .cat-spr{will-change:transform;animation-timing-function:cubic-bezier(.34,1.56,.64,1)!important}
html body #mn .cat-slot.anim-bob .cat-spr{animation:gfBob 2.4s cubic-bezier(.45,0,.55,1) infinite!important}
html body #mn .cat-slot.anim-hop .cat-spr{animation:gfHop 3.4s cubic-bezier(.3,1.4,.6,1) infinite!important}
html body #mn .cat-slot.anim-sway .cat-spr{animation:gfSway 3s cubic-bezier(.4,0,.5,1) infinite!important}
html body #mn .cat-slot.anim-wiggle .cat-spr{animation:gfWiggle 2.8s cubic-bezier(.4,0,.5,1) infinite!important}
html body #mn .cat-slot.anim-float .cat-spr{animation:gfFloat 3.2s cubic-bezier(.4,0,.5,1) infinite!important}
html body #mn .cat-slot{transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
html body #mn .cat-slot:hover{transform:scale(1.07) translateY(-2px)}
html body #mn .cat-slot:active{transform:scale(.92);transition-duration:.08s}
html body #mn .cat-slot::after{content:'';position:absolute;left:22%;right:22%;bottom:22px;height:12px;border-radius:50%;background:radial-gradient(closest-side,#0005,#0000);pointer-events:none;z-index:-1;animation:gfShadow 3.4s linear infinite;animation-delay:inherit}
html body #mn .cat-slot:not(.anim-hop)::after{animation:gfShadow 3.4s linear infinite;opacity:.2}
html body #mn .cat-slot .cat-spr.enter{animation:gfEnter .42s cubic-bezier(.34,1.56,.64,1) both,gfBob 2.4s .42s cubic-bezier(.45,0,.55,1) infinite!important}
html body #mn .cat-slot.zoom-in .cat-spr{transition:transform .22s cubic-bezier(.34,1.56,.64,1);animation:none!important;transform:scale(1.45)}
html body #mn .cat-slot.zoom-in{transform:none!important}
.glossy-btn,.aksi button,.ehasil .x,#catInfoPop .glossy-btn{transition:transform .18s cubic-bezier(.34,1.56,.64,1),filter .15s ease-out!important}
.glossy-btn:active,.aksi button:active,.ehasil .x:active{transform:scale(.93) translateY(2px)!important}
@keyframes gfPop{0%{transform:scale(.9);opacity:0}65%{transform:scale(1.03);opacity:1}100%{transform:scale(1)}}
html body #mn .wood{animation:gfPop .32s cubic-bezier(.34,1.56,.64,1) both}
@keyframes gfSlideR{0%{transform:translateX(26px) scale(.98);opacity:.3}70%{transform:translateX(-3px) scale(1.005);opacity:1}100%{transform:none;opacity:1}}
@keyframes gfSlideL{0%{transform:translateX(-26px) scale(.98);opacity:.3}70%{transform:translateX(3px) scale(1.005);opacity:1}100%{transform:none;opacity:1}}
@keyframes gfDust{0%{transform:translate(-50%,-50%) scale(.3);opacity:.75}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){html body #mn .cat-slot .cat-spr,html body #mn .cat-slot::after{animation:none!important}}
`;
document.head.append(st);
/* Partikel debu/hujan bintang tiap tekan (Web Animations API, posisi fixed, tidak menggeser layout). */
const burst=(x,y,n=6,color='#fff6da')=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(let i=0;i<n;i++){const d=document.createElement('i');const a=Math.random()*Math.PI*2,r=14+Math.random()*24;
  d.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:${5+Math.random()*5}px;height:${5+Math.random()*5}px;border-radius:50%;background:${color};pointer-events:none;z-index:99999;box-shadow:0 1px 0 #0003`;
  d.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:.85},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+10}px)) scale(1)`,opacity:0}],{duration:380+Math.random()*220,easing:'cubic-bezier(.22,.8,.3,1)',fill:'forwards'}).onfinish=()=>d.remove();
  document.body.append(d);}};
const ring=(x,y)=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const d=document.createElement('i');
 d.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:12px;height:12px;border-radius:50%;border:3px solid #fff8;pointer-events:none;z-index:99998`;
 d.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:.9},{transform:'translate(-50%,-50%) scale(4.2)',opacity:0}],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'}).onfinish=()=>d.remove();document.body.append(d);};
document.addEventListener('pointerdown',e=>{
 const cat=e.target.closest('#mn .cat-slot');if(cat){const r=cat.getBoundingClientRect();burst(r.left+r.width/2,r.bottom-16,8,'#ffe6a8');ring(r.left+r.width/2,r.bottom-14);return;}
 const b=e.target.closest('.glossy-btn,.aksi button,.ehasil .x');if(b){const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,5,'#fff');ring(r.left+r.width/2,r.top+r.height/2);}
},true);
/* Kucing masuk satu per satu dengan pegas. */
const stagger=()=>{if(!('MutationObserver' in window))return;let k=0;
 document.querySelectorAll('#mn .cat-slot').forEach((el,i)=>{if(el.dataset.gf)return;el.dataset.gf=1;const spr=el.querySelector('.cat-spr');if(!spr)return;
  const prev=spr.style.animationDelay;el.style.animationDelay='';spr.style.animationDelay=prev;const d=((i%2)?-0.9:0)+i*.06;spr.style.animationDelay=d.toFixed(2)+'s';
  spr.animate([{transform:'translateY(16px) scale(.82,.88)',opacity:0},{transform:'translateY(-4px) scale(1.06,1.04)',opacity:1,offset:.6},{transform:'translateY(0) scale(1,1)',opacity:1}],{duration:460,delay:i*70,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'backwards'});});
};
new MutationObserver(()=>stagger()).observe(document.body,{childList:true,subtree:true});
addEventListener('load',stagger);document.addEventListener('DOMContentLoaded',stagger);
})();
