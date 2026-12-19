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
