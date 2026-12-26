/* Peta taman: pilih jenjang, tebak (hipotesis), buktikan, kartu ilmu, dan Coding */
(()=>{
const find=k=>typeof k=='number'?k:S.findIndex((x,i)=>i>11&&x.body().includes(P[k]));
// [adegan, ikon, judul, pertanyaan, [pilihan, benar pertama], rumus, inti, contoh, aman]
const DB={
SD:[
[0,'','Ubi Panas','Kenapa bagian dalam ubi masih panas?',['Daging ubi lambat menghantarkan kalor','Ubi membuat api sendiri'],'Panas mengalir dari yang panas ke yang dingin','Kalor pindah dari yang panas ke yang dingin. Meniup mengusir udara hangat dan mempercepat penguapan.','Ubi baru keluar oven masih sangat panas di dalam.','Belah, tunggu, tiup, baru gigit.'],
[7,'','Balon','Apa yang bertambah saat balon ditiup?',['Jumlah udara di dalamnya','Berat karetnya'],'Makin banyak udara masuk, balon makin besar','Partikel udara menumbuk dinding dari segala arah. Karet melar sampai batasnya, lalu robek.','Diameter 2× lipat berarti isi 8× lipat.','Berhenti meniup sebelum karet terasa tegang.'],
['esbatu','','Es Batu','Berapa suhu es yang sedang mencair?',['0 °C','10 °C'],'Es mencair di suhu 0 °C (titik lebur)','Saat mencair, kalor dipakai melepas ikatan antarmolekul, bukan menaikkan suhu.','Es dalam minuman mendinginkan tanpa suhu naik sampai es habis.','Es itu keras. Jangan dilempar ke orang.'],
['telur','','Telur','Kenapa telur pecah saat membentur tembok?',['Gaya besar terpusat di area kecil','Tembok menyedot telur'],'Benturan di titik kecil bikin cangkang retak','Makin kecil luas sentuh, makin besar tekanan. Cangkang retak di titik benturan.','Jarum lebih mudah menusuk dari ujung tajamnya.','Lempar telur cuma di simulasi, ya.']],
SMP:[
[11,'','Soda','Kenapa soda kocok menyembur saat dibuka?',['Banyak gelembung gas langsung lepas','Jumlah CO₂ jadi bertambah'],'Gas terlarut lepas saat tekanan turun','Tekanan turun saat dibuka, kelarutan CO₂ turun. Gelembung kecil hasil kocokan jadi tempat gas keluar cepat.','Kaleng soda → kocok → tunggu → buka pelan.','Diamkan dulu, buka jauh dari wajah.'],
['lilin','','Lilin','Apa tiga syarat api menyala?',['Bahan bakar, oksigen, panas','Lilin, angin, air'],'Api = bahan bakar + oksigen + panas','Yang terbakar adalah uap lilin. Hilangkan satu syarat, api padam.','Gelas tertutup memutus oksigen → api padam.','Jauhkan dari kertas dan tirai.'],
['tangga','','Tangga','Kapan tangga mudah terguling?',['Saat pusat berat keluar dari tumpuan','Saat warnanya cokelat'],'Benda roboh kalau titik berat melewati tepi tumpuan','Makin jauh badan dari sumbu, makin besar gaya yang memutar tangga.','Aturan 4:1 — naik 4 m, kaki tangga 1 m dari dinding.','Selalu ada yang menahan.'],
['helm','','Sepeda','Apa tugas helm saat jatuh?',['Memperlama waktu benturan agar gaya lebih kecil','Menambah kecepatan'],'Benturan lebih lama = gaya lebih kecil','Busa helm remuk sehingga kepala berhenti lebih lambat. Gaya rata-rata jadi lebih kecil.','Seperti jatuh di kasur vs lantai semen.','Tali dagu terpasang pas.']],
SMA:[
['bola','','Parabola','Sudut lempar terjauh (tanpa udara, tinggi sama)?',['45°','80°'],'R = v² · sin 2θ / g','Gerak mendatar konstan, gerak tegak dipercepat gravitasi. Keduanya bebas satu sama lain.','v = 10 m/s, θ = 45° → R ≈ 10,2 m.','Lempar di ruang lapang.'],
['pesawat','','Gaya Angkat','Gaya apa yang menahan pesawat kertas jatuh cepat?',['Gaya angkat sayap','Gaya magnet'],'Jarak luncur ≈ tinggi × (L/D)','Empat gaya bekerja: angkat, berat, dorong, hambat. Sayap membelokkan udara ke bawah.','L/D = 5 dari tinggi 2 m → meluncur ±10 m.','Jangan arahkan ke wajah.'],
['payung','','Gaya Hambat','Angin 2× lebih cepat, gaya pada payung jadi?',['4×','2×'],'F = ½ · ρ · v² · Cd · A','Hambatan udara sebanding dengan kuadrat kecepatan.','v = 10 m/s, A = 0,8 m², Cd = 1,3 → ±62 N.','Tutup payung saat angin kencang.'],
['buku','','Pusat Massa','Kapan tumpukan buku roboh?',['Pusat massa melewati tepi penopang','Bukunya terlalu pintar'],'geser maks: L/2, L/4, L/6 …','Tumpukan stabil selama pusat massa bagian atas masih di atas penopangnya.','Buku 30 cm paling atas boleh menjorok 15 cm.','Jangan memanjat tumpukan.']],
GEOMETRI:[
 [50,'','Lingkaran','Satu putaran roda menempuh sejauh apa?',['Sejauh kelilingnya (2πr)','Sejauh jari-jarinya'],'K = 2 × π × r','Roda menggelinding tanpa slip menempuh tepat satu keliling tiap putaran penuh. π ≈ 3,14.','r = 10 cm → sekali putar ±63 cm.','Buka Lab Geometri dan gulingkan rodanya!'],
 [51,'','Segitiga','Jumlah ketiga sudut segitiga selalu…',['180°','90°'],'Σ sudut segitiga = 180°','Segitiga punya 3 sisi dan 3 sudut. Lipat ketiga sudutnya ke dalam dan ketiganya membentuk garis lurus 180°.','Sudut 50° + 60° + 70° = 180°.','Gambar segitiga di kertas, ukur pakai busur.'],
 [52,'','Persegi','Luas persegi bersisi 6 cm?',['36 cm²','24 cm²'],'L = s × s','Persegi punya 4 sisi sama panjang. Luasnya s × s, kelilingnya 4 × s.','6 × 6 = 36 cm²; keliling 24 cm.','Hitung kotak satuannya di kertas berpetak.'],
 [61,'','Sudut Siku-siku','Besar sudut siku-siku (pojok buku)?',['90°','45°'],'90° = ¼ putaran','Sudut siku-siku tepat 90°. Kurang dari itu lancip, lebih dari itu tumpul. Tanda siku kecil pada gambar menunjukkan 90°.','Pojok papan tulis = 90°.','Cari sudut siku-siku di kelas.']],
SPECIAL:[]
};
/* Perbanyak eksperimen per jenjang jadi 50 (SD/SMP/SMA) + semua authored Geometri (12):
   entri otomatis dari kartu pelajaran (ls) adegan lab yang belum dipakai DB kurasi,
   urut authored dulu lalu GEN. Tampilan kartu sama persis dengan 4 kurasi di atasnya. */
let dbInited=false;
function ensureDB(){
 if(dbInited)return;dbInited=true;
 const used=new Set(Object.values(DB).flat().map(d=>find(d[0])).filter(i=>i>=0));
 const byLv={SD:[],SMP:[],SMA:[]};
 S.forEach((sc,i)=>{const lv=(sc.ls||{}).lv;if(i<50||i>61){if(!sc.end&&!used.has(i)&&byLv[lv])byLv[lv].push(i)}});
 const WRONG=['Berani itu selalu benar, tidak perlu hati-hati','Semua benda aman dipakai tanpa persiapan apa pun','Yang penting cepat, tidak perlu diamati dulu'];
 const autoEntry=idx=>{const sc=S[idx],ls=sc.ls||{},title=(sc.cap||('Eksperimen '+(idx+1))).replace(/^Eksperimen #\d+:\s*/,'').replace(/^Level \d+:\s*/,'');
  return [idx,'',title,'Apa inti pelajaran dari adegan ini?',[ls.h||title,WRONG[idx%WRONG.length]],ls.sj||'',ls.t||'',(ls.t||'').split('. ')[1]||'','Amati baik-baik di animasi, jangan ditiru di rumah.']};
 ['SD','SMP','SMA'].forEach(lv=>{byLv[lv].slice(0,50-DB[lv].length).forEach(idx=>DB[lv].push(autoEntry(idx)))});
 for(let i=50;i<=61;i++)if(!used.has(i))DB.GEOMETRI.push(autoEntry(i));
 if(window.CW500&&window.CW500.length){
  window.CW500_BASE={SD:DB.SD.length,SMP:DB.SMP.length,SMA:DB.SMA.length,GEOMETRI:DB.GEOMETRI.length};
  CW500.forEach(g=>{const e=[g.scene,'',g.title,g.q,[g.a,g.w],g.sj,g.i,g.c,g.s];e[9]=g;g.menuIdx=DB[g.lv].length;DB[g.lv].push(e)});
 }
 if(window.CW50LEVELS&&window.CW50LEVELS.length){
  CW50LEVELS.forEach(g=>{const e=[g.scene,'',g.title,g.q,[g.a,g.w],g.sj,g.i,g.c,g.s];e[9]=g;g.menuIdx=DB[g.lv].length;DB[g.lv].push(e)});
 }
 /* varian arcade: ditambah di akhir Geometry, level lama tidak berubah */
 /* Edisi Spesial: hanya terbuka setelah unlock Trakteer (token entitlement). */
 if(window.CWSPECIAL&&window.CWSPECIAL.length){
  window.CWSPECIAL.forEach(g=>{g.lv='SPECIAL';const e=[g.scene,'',g.title,g.q,[g.a,g.w],g.sj,g.i,g.c,g.s];e[9]=g;g.menuIdx=DB.SPECIAL.length;DB.SPECIAL.push(e)});
 }
 /* buang level kembar: satu pelajaran / satu judul (tanpa angka) hanya muncul sekali per jenjang.
    Level "variasi" otomatis dibuang karena penjelasannya tidak sesuai bendanya. */
 const norm=t=>String(t||'').toLowerCase().replace(/[^a-z]+/g,' ').trim(),seenT=new Set(),seenI=new Set();
 ['SD','SMP','SMA','GEOMETRI'].forEach(lv=>{
  const keep=DB[lv].filter(e=>{const t=norm(e[2]),i=norm(e[6]);if(/variasi/.test(t)||seenT.has(t)||(i&&seenI.has(i)))return false;seenT.add(t);if(i)seenI.add(i);return true});
  DB[lv].splice(0,DB[lv].length,...keep);keep.forEach((e,n)=>{if(e[9])e[9].menuIdx=n});
 });
}
// Coding: [judul, start, ikan, batu, maks blok, konsep]
const CODE=[['Urutan',[0,3],[3,3],[],6,'Komputer menjalankan perintah satu per satu, dari atas ke bawah.'],
['Algoritma',[0,3],[2,1],[[1,3],[1,2]],6,'Algoritma = langkah berurutan untuk menyelesaikan masalah. Rencanakan rute dulu.'],
['Perulangan',[0,3],[4,0],[[1,2],[2,1]],2,'for mengulang perintah. Kode lebih pendek dan mudah diperbaiki.'],
['Debugging',[0,0],[4,3],[[2,0],[1,2],[3,2],[0,2]],4,'Jika gagal, telusuri baris demi baris, cari yang salah, perbaiki, jalankan lagi.']];
const css=`#mn,#sheet{position:fixed;inset:0;z-index:30;display:none;font-family:"Baloo 2",system-ui,sans-serif;color:#3f3128}
#mn{background:linear-gradient(#bfe8ff 0 18%,#9fd98b 18%);overflow:auto;padding:calc(10px + env(safe-area-inset-top)) 12px 40px}
#mn h1{text-align:center;margin:0;font-size:30px;-webkit-text-stroke:5px #fff6dc;paint-order:stroke}
.tabs{position:sticky;top:0;display:flex;gap:8px;justify-content:center;padding:8px 0;z-index:3}
.tabs button,.btn{border:3px solid #5a3f2e;border-radius:14px;background:#fff6dc;color:#3f3128;font:800 16px "Baloo 2",system-ui;padding:6px 14px;box-shadow:0 4px 0 #5a3f2e}
.tabs .on,.btn.go{background:#ff8fa8}
.map{position:relative;max-width:420px;margin:14px auto}.map svg{position:absolute;inset:0;width:100%;height:100%}
.tile{position:absolute;width:118px;height:104px;border:4px solid #3f7d3a;border-radius:26px;background:#fff6dc;box-shadow:0 0 0 4px #b7e58f,0 8px 0 4px #3f7d3a;font:800 14px/1.15 "Baloo 2",system-ui;color:#3f3128;padding:6px}
.tile b{display:block;font-size:34px;line-height:1.3}.tile::before{content:"";position:absolute;left:-14px;top:-14px;font-size:22px}.tile::after{content:attr(data-s);position:absolute;right:-10px;top:-14px;font-size:22px}
#mcat{position:absolute;width:74px;transition:left .45s ease-out,top .45s ease-out;pointer-events:none;z-index:2;animation:hop 2.6s ease-in-out infinite alternate}
#sheet{background:#2b211d88;place-items:end center;padding:10px}
.card{background:#fff6dc;border:4px solid #3f7d3a;box-shadow:0 0 0 4px #b7e58f;border-radius:22px;width:100%;max-width:560px;max-height:92vh;overflow:auto;padding:14px 16px;font:500 15px/1.45 system-ui}
.card h2{font:800 21px/1.2 "Baloo 2",system-ui;margin:0 0 6px}.card p{margin:6px 0}.f{background:#3f3128;color:#ffe08a;border-radius:10px;padding:8px;text-align:center;font:700 17px ui-monospace,monospace}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.row .btn{flex:1}
#meta,#prev,#next,#pp,#quizBtn{display:none!important}#home{position:fixed;left:10px;top:calc(10px + env(safe-area-inset-top));z-index:20}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;max-width:300px;margin:6px auto;position:relative}
.grid i{aspect-ratio:1;border:2px solid #3f7d3a;border-radius:10px;background:#c9ee9f;display:grid;place-items:center;font-style:normal;font-size:28px}.grid img{position:absolute;width:18%;height:24%;object-fit:contain;transition:left .45s ease-out,top .45s ease-out}
pre{background:#263238;color:#c5f7c0;border-radius:10px;padding:8px;font-size:13px;min-height:54px;margin:6px 0;white-space:pre-wrap}`;
document.head.insertAdjacentHTML('beforeend',`<style>.town{margin-top:5vh!important}#mn::after{content:"";position:fixed;left:0;right:0;bottom:0;height:160px;z-index:-1;background:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22160%22%3E%3Cpath%20d%3D%22M41%2060h8v30h-8z%22%20fill%3D%22%23a8603c%22%2F%3E%3Ccircle%20cx%3D%2245%22%20cy%3D%2250%22%20r%3D%2222%22%20fill%3D%22%233f8f64%22%20stroke%3D%22%233a2b45%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M346%2060h8v30h-8z%22%20fill%3D%22%23a8603c%22%2F%3E%3Ccircle%20cx%3D%22350%22%20cy%3D%2250%22%20r%3D%2222%22%20fill%3D%22%233f8f64%22%20stroke%3D%22%233a2b45%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M0%20112h400M0%20132h400M10%20104v36M36%20104v36M62%20104v36M88%20104v36M114%20104v36M140%20104v36M166%20104v36M192%20104v36M218%20104v36M244%20104v36M270%20104v36M296%20104v36M322%20104v36M348%20104v36M374%20104v36%22%20stroke%3D%22%235b4654%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E') center bottom repeat-x}@media(orientation:landscape){.town{margin-top:0!important}#mn::after{bottom:-30px}}</style><style>${css}</style><style>`+"\n#mn{flex-direction:column;align-items:center;overflow:hidden!important;background:#72b4cf!important;padding:10px 8px 96px!important}\n#mn h1{margin:0 56px 8px!important;flex:none;z-index:2}#mn>svg{flex:1;min-height:0;width:100%;position:relative;z-index:1}#mn>svg.land{display:none}#mn::after{display:none}.lot{cursor:pointer}\n@media(orientation:landscape){#mn{padding:6px 8px 78px!important}#mn>svg.port{display:none}#mn>svg.land{display:block}}\n.tabs{z-index:3}\n.card{background:#fff!important;border:0!important;box-shadow:0 8px 0 #0003!important;border-radius:24px!important;color:#3a2b35;font-family:Nunito,system-ui!important;text-align:center}\n.card .ic{width:84px;height:84px}.card .ic svg{width:100%;height:100%;display:block}.tabs button:nth-child(4){font-size:9.5px!important;background:#8a6cc4!important}.card h2{font:400 21px/1.3 \"Young Serif\",serif!important}.card .btn{background:#ffc933!important;color:#3a2b35!important;border:0!important;border-radius:30px!important;box-shadow:0 5px 0 #b98a14!important;font:900 15px Nunito,system-ui!important;padding:12px!important}\n.f{background:#4d3a47!important}"+`
#mn{position:fixed;inset:0;overflow-y:auto;background:linear-gradient(#72b4cf 0 150px,#8fac7c 0)!important;padding:14px 12px 110px!important;text-align:center;z-index:10}
#mn h1{display:inline-block;background:#fff!important;color:#3a2b35!important;text-shadow:none!important;-webkit-text-stroke:0!important;padding:8px 28px!important;margin:0 56px 22px!important;font-size:22px!important;border-radius:50% 50% 8px 8px/28% 28% 8px 8px;box-shadow:0 5px 0 #0003}
.town{display:grid;grid-template-columns:repeat(2,1fr);gap:22px 16px;max-width:440px;margin:auto;padding:14px;border:20px solid #4d3a47;border-radius:36px}
.lot{position:relative;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important;cursor:pointer;display:flex;flex-direction:column;align-items:center;font:900 14px Nunito,system-ui;color:#3a2b35}
.roof{width:100%;height:34px;background:var(--r);clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)}
.wall{width:84%;background:var(--w);padding:8px 0;box-shadow:inset -18px 0 0 #0001,0 6px 0 #b9a894}.ic{width:56px;height:56px;overflow:visible}
.lot b{background:#fff;border-radius:20px;padding:6px 10px;margin-top:12px;box-shadow:0 4px 0 #0003;min-width:88%}
.lot em{position:absolute;right:0;top:0;width:26px;height:26px;border-radius:50%;background:#45b36b;border:3px solid #fff}.lot em::after{content:"";position:absolute;left:7px;top:3px;width:5px;height:10px;border:solid #fff;border-width:0 3px 3px 0;rotate:45deg}
.tabs{position:fixed!important;top:auto!important;transform:none!important;left:0;right:0;bottom:calc(28px + env(safe-area-inset-bottom,0px));display:flex;justify-content:center;gap:18px;margin:0!important;z-index:9999!important;overflow:visible!important}
.tabs button{width:64px;height:64px;border-radius:50%!important;border:0!important;background:#f04452!important;color:#fff!important;font:900 11px/1 Nunito!important;padding:0!important;box-shadow:0 7px 0 #0004!important}
.tabs button:nth-child(2){background:#45b36b!important}.tabs button:nth-child(3){background:#3b8fe8!important}.tabs button.on{outline:5px solid #ffc933}
body:has(#mn[style*="display: none"]) #back{display:none}
@media(orientation:landscape){#mn{padding:8px 12px 84px!important;background:linear-gradient(#72b4cf 0 90px,#8fac7c 0)!important}#mn h1{margin-bottom:12px!important;font-size:19px!important}.town{grid-template-columns:repeat(4,1fr);max-width:860px;border-width:14px;padding:10px}.roof{height:24px}.wall{padding:4px 0}.ic{width:44px;height:44px}.lot b{margin-top:8px}.tabs{bottom:calc(32px + env(safe-area-inset-bottom,0px))}.tabs button{width:54px;height:54px}}.lot .zone{transition:opacity .35s ease}.lot:hover .zone{opacity:.15!important}.lot:focus-visible .zone{opacity:.25!important}
#mn h1{position:relative;z-index:5}
#mn .stagewrap{position:absolute;left:0;right:0;top:var(--fitTop,84px);bottom:var(--fitBot,96px);overflow:hidden}
#mn .stage{position:absolute;left:50%;top:50%;width:1366px;height:624px;transform:translate(calc(-50% + var(--panX,0px)),-50%) scale(var(--s,1));overflow:hidden}
#mn .stage .bg{position:absolute;inset:0;width:100%;height:100%}
#mn .stage .bg.flip{transform:scaleX(-1)}
#mn .track{position:absolute;left:0;top:0;width:4098px;height:624px;display:flex;transform:translateX(-1366px);will-change:transform}
#mn .track .page{position:relative;width:1366px;height:624px;flex:none}
#mn .rumah{position:absolute;width:420px;height:420px;pointer-events:none}
#mn .papan{position:absolute;width:auto;min-width:150px;height:46px;box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:0 12px 0 4px;background:#fff;border:3px solid #5a4652;border-radius:23px;font-size:19px;font-weight:800;white-space:nowrap;pointer-events:none;font-family:Nunito,system-ui;color:#3a2b35}
#mn .papan img{width:38px;height:40px;flex:none}
#mn .papan .icw{display:block;width:38px;height:40px;overflow:hidden;flex:none;border-radius:50%}
#mn .papan .icw img{width:100%;height:100%;object-fit:cover;transform:scale(1.3)}
#mn{background:linear-gradient(#79c4e0 50%,#9cc573 50%)!important}
#mn .papan .done{position:absolute;top:-10px;right:-10px;width:26px;height:26px;border-radius:50%;background:#45b36b;border:2px solid #fff;display:grid;place-items:center;color:#fff;font-size:15px;line-height:1}
#mn .lot.slotbtn{position:absolute;background:transparent;border:0;padding:0;cursor:pointer}
#mn .lot.slotbtn:focus-visible{outline:3px dashed #fff;outline-offset:-3px}
#mn .pgbtn{position:absolute;top:272px;width:58px;height:58px;background:#ffd23f;color:#3a2b35;border:4px solid #4a3b36;border-radius:50%;font-size:34px;font-weight:900;line-height:1;cursor:pointer;clip-path:none;box-shadow:0 5px 0 #4a3b36}
#mn .pgbtn .in{display:block}
#mn .pgprev{left:118px}#mn .pgnext{right:118px}
#mn .pgbtn:disabled{opacity:.35;cursor:default}
#mn .stagewrap{touch-action:none}
#mn .cells{position:absolute;inset:0;will-change:transform}
@keyframes mnSlideR{from{transform:translateX(28px);opacity:.35}to{transform:none;opacity:1}}
@keyframes mnSlideL{from{transform:translateX(-28px);opacity:.35}to{transform:none;opacity:1}}
#mn .pglabel{position:absolute;left:50%;transform:translateX(-50%);bottom:12px;background:transparent;clip-path:none;pointer-events:none}
#mn .pglabel .in{display:block;background:#fffdf4;border:3px solid #4a3b36;border-radius:999px;margin:0;padding:5px 18px 6px;font-size:17px;font-weight:900;color:#3a2b35;white-space:nowrap;box-shadow:0 4px 0 #4a3b36}
#mn .cat-slot{position:absolute;z-index:2;background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:0;transition:transform .35s ease-out}
#mn#mn .cat-label{margin-top:-11px}
#mn .cat-slot:hover{transform:scale(1.045);z-index:10}
#mn .cat-slot.locked{z-index:1;filter:grayscale(.92) brightness(.78);cursor:not-allowed}
#mn .cat-slot.locked:hover{transform:none}
#mn#mn .cat-slot.locked .cat-label{background:none!important;border:0!important;box-shadow:none!important;color:#6b7680!important;text-shadow:0 1px 0 #fff9,0 0 5px #fff8!important}
#mn .cat-slot:focus-visible{outline:3px dashed #fff;outline-offset:4px;border-radius:12px}
#mn .cat-spr{width:66px;height:66px;image-rendering:pixelated;filter:drop-shadow(0 5px 3px #0005);transform-origin:50% 85%}
/* MINDFUL: semua animasi loop di menu pelan (>=2.4s), amplitudo kecil, ease-in-out bolak-balik —
   tidak ada lompatan, squash, atau kedipan cepat. Nama class tetap agar HTML tidak berubah. */
#mn .cat-slot.anim-bob .cat-spr{animation:catBob 2.6s ease-in-out infinite alternate}
@keyframes catBob{from{transform:scaleY(1)}to{transform:scaleY(1.03)}}
#mn .cat-slot.anim-hop .cat-spr{animation:catHop 2.8s ease-in-out infinite alternate}
@keyframes catHop{from{transform:translateY(0) scale(1)}to{transform:translateY(-4px) scale(1.02)}}
#mn .cat-slot.anim-sway .cat-spr{animation:catSway 3.2s ease-in-out infinite alternate}
@keyframes catSway{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
#mn .cat-slot.anim-wiggle .cat-spr{animation:catWiggle 3s ease-in-out infinite alternate}
@keyframes catWiggle{from{transform:rotate(-1.5deg) scale(1)}to{transform:rotate(1.5deg) scale(1.015)}}
#mn .cat-slot.anim-float .cat-spr{animation:catFloat 3.6s ease-in-out infinite alternate}
@keyframes catFloat{from{transform:rotate(-1deg)}to{transform:rotate(1.2deg)}}
#mn .tabs button{transition:transform .3s ease-out,filter .3s ease-out}
#mn .tabs button:active{transform:scale(.96)}
#mn .pgbtn{transition:transform .3s ease-out,filter .3s ease-out,opacity .3s ease-out}
@media (prefers-reduced-motion:reduce){#mn .cat-spr,#mcat{animation:none!important}#mn *{transition-duration:.01ms!important}#catInfoPop .wood{animation:none!important}}
/* Label jadi tombol angka pink glossy (nomor eksperimen) */
#mn#mn .cat-label{
  position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;
  font:800 14px/1 "Fredoka","Baloo 2",system-ui!important;color:#3a2b35!important;
  background:none!important;border:0!important;padding:2px 4px;
  text-shadow:0 1px 0 #fff8,0 0 6px #fff9,0 2px 3px rgba(58,43,53,.35)!important;
}
#mn#mn .cat-label::before{content:none!important}
/* Kamera zoom-in ke kucing saat angka diklik (seluruh peta ikut membesar) */
#mn .cat-slot .cat-spr{transition:transform .5s ease-out}
#mn .cat-slot.zoom-in{z-index:80}
#mn .cat-slot.zoom-in .cat-spr{animation:none!important;transform:scale(1.45);transform-origin:50% 100%}
/* PopUp kayu model lama: papan kayu + rivet putih, muncul dekat kucing */
#catInfoPop{position:fixed;inset:0;z-index:9996;display:grid;place-items:center;pointer-events:none;background:rgba(18,28,44,.45)}
#catInfoPop[hidden]{display:none}
#catInfoPop .wood{
  position:relative;width:min(340px,92vw);aspect-ratio:1280/720;box-sizing:border-box;text-align:center;margin-bottom:46px;
  background:none;border:0;box-shadow:none;padding:0;
  font-family:"Baloo 2",system-ui,sans-serif;color:#111;
  pointer-events:auto;
  animation:woodPop .18s ease-out both;
}
#catInfoPop .wood .dlg-img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#catInfoPop .wood .dlg-txt{position:absolute;left:11%;right:7%;top:57%;display:flex;flex-direction:column;align-items:center;gap:2px}
#catInfoPop .wood .dlg-btns{position:absolute;left:0;right:0;top:calc(100% + 8px);display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
@keyframes woodPop{from{transform:scale(.97) translateY(6px);opacity:0}to{transform:none;opacity:1}}
#catInfoPop .wood .n{display:inline-flex;font:700 12px Fredoka,"Baloo 2",system-ui;color:#fff;background:linear-gradient(180deg,#ff8fb3,#ff5d8f);border:2px solid #b03a5e;border-radius:999px;padding:3px 10px;white-space:nowrap;box-shadow:0 2px 0 #b03a5e}
#catInfoPop .wood h3{flex:none;margin:6px 0 0;font:800 14px/1.15 "Baloo 2",system-ui;color:#111;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#catInfoPop .wood .glossy-btn{margin:5px 3px 0;font-size:14px}
#mn .cat-done{font-size:18px;color:#45b36b;text-shadow:0 1px 0 #fff}
#mn .cats{position:absolute;inset:0;will-change:transform}
#mn .stage .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
</style>`);
const add=h=>{document.body.insertAdjacentHTML('beforeend',h);return document.body.lastElementChild};
document.head.insertAdjacentHTML('beforeend',`<style>
/* Kartu kunci Spesial = gaya popup Trakteer (#donateCard/#payCard): putih, banner & avatar asli. */
#spLock{position:fixed;inset:0;z-index:60;display:grid;place-items:center;pointer-events:none;padding:16px 12px 96px}
#spLock .sp-card{pointer-events:auto;width:min(410px,92vw);box-sizing:border-box;text-align:center;background:#ffffff;border:1px solid #f3e3e3;border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.35);padding:0 20px 20px;color:#303030;font-family:"Baloo 2",system-ui,sans-serif;animation:spPop .32s cubic-bezier(.22,1,.36,1) both;overflow:hidden}
#spLock.bump .sp-card{animation:spBump .35s ease-out both}
@keyframes spPop{from{opacity:0;transform:scale(.92) translateY(12px)}to{opacity:1;transform:none}}
@keyframes spBump{0%,100%{transform:none}25%{transform:translateX(-8px) rotate(-1deg)}50%{transform:translateX(8px) rotate(1deg)}75%{transform:translateX(-4px)}}
#spLock .sp-cover{height:128px;margin:0 -20px;border-radius:20px 20px 0 0;background:url(assets/trakteer-banner.png) center 32%/cover no-repeat #ffd9e2}
#spLock .sp-prof{display:flex;align-items:center;gap:12px;margin-top:-36px;padding:0 6px;position:relative;z-index:2;text-align:left}
#spLock .sp-avatar{width:72px;height:72px;border-radius:22px;border:4px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,.18);background:#ffd23f;flex:none;object-fit:cover}
#spLock .sp-name{font:900 21px/1.15 "Baloo 2",system-ui,sans-serif;color:#262626}
#spLock .sp-handle{color:#8f8f8f;font-weight:700;font-size:13px}
#spLock .sp-badge{display:inline-block;margin:12px 0 0;font:900 12px/1 "Baloo 2",system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#d81e36;background:none;border:0;padding:0}
#spLock .sp-lead{margin:10px 4px 12px;font-size:14px;line-height:1.5;font-weight:700;color:#454545;text-align:left}
#spLock .sp-lead b{color:#d81e36}
#spLock .sp-note{margin:8px 4px 0;font-size:11.5px;line-height:1.45;color:#9b8f8f;font-weight:600}
#spLock .sp-btns{display:flex;flex-direction:column;gap:8px;margin-top:2px}
html body #mn#mn #spLock .sp-btns button{display:block;width:100%;padding:11px 14px;border-radius:14px;font:900 16px/1.2 "Baloo 2",system-ui,sans-serif!important;-webkit-text-stroke:0!important;cursor:pointer;touch-action:manipulation}
html body #mn#mn #spLock .sp-buy{background:linear-gradient(180deg,#ff8a93 0%,#f5384d 42%,#d3152c 100%)!important;border:3px solid #7d0f1c!important;box-shadow:0 4px 0 #7d0f1c,inset 0 3px 0 rgba(255,255,255,.6),inset 0 -8px 10px rgba(110,0,14,.35)!important;color:#fff!important;text-shadow:0 2px 0 rgba(0,0,0,.28) rgba(0,0,0,.25)}
html body #mn#mn #spLock .sp-code{background:#fffdf4!important;border:3px solid #e3d5c8!important;box-shadow:0 3px 0 #e3d5c8!important;color:#303030!important}
html body #mn#mn #spLock .sp-btns button:active{transform:translateY(2px)}
@media(max-height:540px){#spLock .sp-cover{height:100px}#spLock .sp-avatar{width:60px;height:60px}#spLock .sp-prof{margin-top:-28px}#spLock .sp-lead{margin:8px 4px;font-size:13px}}
@media(prefers-reduced-motion:reduce){#spLock .sp-card,#spLock.bump .sp-card{animation:none!important}}
</style>`);
const mn=add('<div id="mn"></div>'),sheet=add('<div id="sheet"></div>'),home=add('<button id="home" class="btn glossy-btn" data-theme="pink"><span class="in">Menu</span></button>');
const demoBtn=document.createElement('button');demoBtn.id='demoBtn';demoBtn.className='glossy-btn';demoBtn.dataset.theme='pink';demoBtn.title='Demo: tonton cara main game ini';demoBtn.innerHTML='<span>?</span>';document.body.appendChild(demoBtn);
demoBtn.onclick=()=>{if(window.CWDemoToggle)window.CWDemoToggle(demoBtn)};
const demoBack=document.createElement('button');demoBack.id='demoBack';demoBack.className='glossy-btn';demoBack.dataset.theme='pink';demoBack.title='Kembali dari demo';demoBack.innerHTML='<span>←</span>';document.body.appendChild(demoBack);
demoBack.onclick=()=>{if(window.CWDemoToggle)window.CWDemoToggle(demoBtn)};
/* Hapus Cache: reset total (progres level kembali 0 + cache dibersihkan). */
const resetBtn=document.createElement('button');resetBtn.type='button';resetBtn.id='resetBtn';resetBtn.title='Hapus cache & reset progres';resetBtn.setAttribute('aria-label','Hapus cache dan reset progres');resetBtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/></svg>';document.body.appendChild(resetBtn);
const resetPop=document.createElement('div');resetPop.id='resetPop';resetPop.innerHTML='<div class="reset-card"><h2>Hapus Cache?</h2><p>Semua progres level akan kembali dari <b>0</b> dan cache dibersihkan.</p><div class="reset-btns"><button type="button" class="rb-cancel">Batal</button><button type="button" class="rb-ok">Hapus</button></div></div>';document.body.appendChild(resetPop);
const closeReset=()=>resetPop.classList.remove('on');
resetBtn.onclick=()=>resetPop.classList.add('on');
resetPop.querySelector('.rb-cancel').onclick=closeReset;
resetPop.addEventListener('click',e=>{if(e.target===resetPop)closeReset()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeReset()});
resetPop.querySelector('.rb-ok').onclick=async()=>{try{localStorage.clear()}catch(e){}try{sessionStorage.clear()}catch(e){}if(window.caches){try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(e){}}if(navigator.serviceWorker){try{(await navigator.serviceWorker.getRegistrations()).forEach(r=>r.unregister())}catch(e){}}location.reload()};
document.querySelector('header').style.display='none';
/* Bersihkan sisa key lock dari versi lama — pastikan tidak ada yang bisa block level 1. */
try{['catLock','catSeqLock','catSequential','catSeq','cwTrialStart'].forEach(k=>localStorage.removeItem(k))}catch(e){}
let tab='SD',item=null,seen=false,guess=0,done={};try{done=JSON.parse(localStorage.catDone||'{}')}catch(e){}
const mark=k=>{done[k]=1;try{localStorage.catDone=JSON.stringify(done)}catch(e){}};
/* Paywall AKTIF (produk dijual ke publik): 15 level pertama tiap jenjang
   SD/SMP/SMA gratis, level ke-16 dst + Edisi Spesial butuh kode unlock
   Trakteer (token entitlement dari server). Geometri & Mode Coding tetap gratis selamanya. */
const FREE_LIMIT=15,PAID_TABS=['SD','SMP','SMA'];
const entTokenOk=()=>{try{const t=localStorage.getItem('catToken');if(!t)return false;const p=String(t).split('.');if(p.length!==2||!p[0]||!p[1])return false;let b=p[0].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const j=JSON.parse(decodeURIComponent(escape(atob(b))));return !!(j&&isFinite(j.exp)&&Number(j.exp)*1000>Date.now())}catch(e){return false}};
/* Unlock hanya lewat token entitlement bertanda tangan dari server (/verify-reveal). */
const isUnlocked=()=>window.CWEntitlement?window.CWEntitlement.has():entTokenOk();
const needsUnlock=(t,gi)=>PAID_TABS.indexOf(t)>=0&&gi>=FREE_LIMIT&&!isUnlocked();
window.CWIsUnlocked=isUnlocked;
/* Segera render ulang menu di tab aktif setelah unlock, jadi tidak ada tile yang tetap terkunci. */
addEventListener('cw-unlock',()=>{menu();if(tab==='SPECIAL'&&window.CWT)requestAnimationFrame(()=>{try{menu()}catch(e){}})});
addEventListener('cw-lock',()=>{menu()});
const open=h=>{sheet.innerHTML=`<div class="card"><div class="awan"><div class="awan-in">${h}</div></div></div>`;sheet.style.display='grid';paused=true};
/* Bersihkan sisa kanvas/HUD game saat keluar ke menu atau Coding. */
const hideGameLayer=()=>{const cv=window.ACT&&window.ACT.canvas;if(cv)cv.style.display='none';const gi=document.getElementById('game-instruction');if(gi)gi.style.display='none'};
let catTimers=[],editCats=false,justDragged=0;
const close=()=>{sheet.style.display='none';paused=false;catTimers.forEach(clearInterval);catTimers=[]};
const on=(q,f)=>sheet.querySelectorAll(q).forEach((b,i)=>b.onclick=()=>f(i,b));
const L='fill="none" stroke="#3a2b45" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const P_=(d,f)=>`<path d="${d}" fill="${f}" stroke="#3a2b45" stroke-width="3" stroke-linejoin="round"/>`,C_=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#3a2b45" stroke-width="3"/>`;
const ICON={'Ubi Panas':'assets/ic_ubi.png','Balon':'assets/ic_balon.png','Es Batu':'assets/ic_es.png','Telur':'assets/ic_telur.png','Soda':'assets/ikon_soda.png','Lilin':'assets/ikon_lilin.png','Tangga':'assets/ikon_tangga.png','Sepeda':'assets/ikon_sepeda.png','Parabola':'assets/ikon_parabola.png','Gaya Angkat':'assets/ikon_gaya_angkat.png','Gaya Hambat':'assets/ikon_gaya_hambat.png','Pusat Massa':'assets/ic_buku.png','Lingkaran':'assets/ikon_lingkaran.png','Segitiga':'assets/ikon_segitiga.png','Persegi':'assets/ikon_persegi.png','Sudut Siku-siku':'assets/ikon_sudut_siku.png'};
const GEOICON={'Lingkaran':['lingkaran','#ef476f'],'Segitiga':['segitiga','#4dd0e1'],'Persegi':['persegi','#ffd23f'],'Sudut Siku-siku':['belahketupat','#45b36b']};
const icon=n=>ICON[n]?`<img class="ic" alt="" src="${ICON[n]}">`:GEOICON[n]&&window.CWSPRITES?`<span class="ic" style="display:inline-block">${CWSPRITES.svg(GEOICON[n][0],GEOICON[n][1])}</span>`:'';
const LV=['assets/ic_sd.png','assets/ic_smp.png','assets/ic_sma.png'];
const O='stroke="#3a2b45" stroke-width="3" stroke-linejoin="round"';
const q=(d,f,x=O)=>`<path d="${d}" fill="${f}" ${x}/>`,o=(x,y,r,f,x2=O)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
/* Semua pohon: sprite PNG assets/tree_*.png (make_trees.py + psdwrite.py). */
const TV=['bulat','apel','bulat','tinggi','sakura','autumn','bulat','palma'];
const tree=(x,y,k=1)=>`<image href="assets/tree_${TV[Math.abs(Math.round(x)*31+Math.round(y)*17)%TV.length]}.png" x="${x-54*k}" y="${y-64*k}" width="${108*k}" height="${108*k}"/>`;
const sepeda=(x,y,s=1)=>`<image href="assets/sepeda.png" x="${x-55*s}" y="${y-101*s}" width="${110*s}" height="${110*s}"/>`;
const win=(x,y)=>q(`M${x} ${y+28}v-18q12-18 24 0v18z`,'#7fd0e8')+q(`M${x+12} ${y}v28M${x} ${y+17}h24`,'none')+q(`M${x-3} ${y+28}h30v6h-30z`,'#fff1cf');
const bush=(x,y)=>q(`M${x-20} ${y}q-6-17 11-16 8-17 21-3 17-2 11 19z`,'#4f9d5d')+o(x-7,y-9,3,'#ff8fab','')+o(x+8,y-11,3,'#ffe066','');
const tiles=c=>[-22,-6].map((y,i)=>q(`M${-36-i*18} ${y}`+'q9 9 18 0t18 0 18 0 18 0'+(i?' 18 0 18 0':''),'none',`stroke="${c}" stroke-width="3"`)).join('');
const TOP=[q('M32-40v-34h18v48','#c9705a')+q('M-80 8L-42-52H42L80 8z','#ef6a5b')+tiles('#b8433d'),
q('M-80 8L0-70 80 8z','#4b93d1')+tiles('#2d679f')+q('M0-70v-22l22 7-22 8','#ffc933'),
q('M-70 8q0-68 70-68t70 68z','#8a6cc4')+q('M-40-4q4-36 34-44','none','stroke="#c9b3ee" stroke-width="7" fill="none" stroke-linecap="round"')+o(0,-66,8,'#ffc933'),
q('M-72 8v-38l36-24v24l36-24v24l36-24v24l36-24v62z','#f2a63b')];
const WALL=[['#ffe3a3','#eec56f'],['#f6b07a','#dd8f5f'],['#e3d0f5','#c2a7e0'],['#a9ddd0','#80c0b0']];
/* Menu pelajaran: satu .stage tetap 1366x624 di-scale var(--s) berisi BG assets/bg_pelajaran.png,
   rumah isometric assets/rumah_*.png, dan papan ikon+judul tiap pelajaran (posisi slot di stage).
   Judul, tombol Peta (#home), dan tombol jenjang (.tabs fixed) tetap di luar stage. */
/* Semua jenjang dan pelajaran terbuka penuh: tanpa kunci uji coba, tanpa mode demo. */
const SW=1366,SH=624; /* landscape lock: stage selalu 1366x624, portrait ditahan overlay rotasi */
const bgPortrait='assets/peta_portrait_preview.png',bgLandscape='assets/peta_landscape_preview.png';
/* Mode fullscreen (cover): peta menutup seluruh layar. Node kucing di tepi
   yang terpotong cover digeser masuk agar semua elemen tetap terlihat/terklik. */
const isPortraitWorld=()=>innerHeight>innerWidth;
const clampCats=(cropX,cropY)=>{
  /* Jepit kucing halaman aktif ke area yang benar-benar terlihat di layar,
     dihitung dari kotak panggung nyata supaya slot tepi tidak terpotong. */
  const stage=document.querySelector('#mn .stage'),cur=document.querySelector('#mn .track .page:nth-child(2)');
  if(!stage||!cur)return;
  const sr=stage.getBoundingClientRect();if(!sr.width||!sr.height)return;
  const W=isPortraitWorld()?1080:SW,H=isPortraitWorld()?1920:SH; /* dunia aktif sesuai orientasi */
  const k=W/sr.width; /* px dunia per px layar */
  const visL=-sr.left*k,visR=(innerWidth-sr.left)*k,visT=-sr.top*k,visB=(innerHeight-sr.top)*k;
  const padX=14,padY=10;
  cur.querySelectorAll('.cat-slot').forEach(el=>{
    if(el.dataset.x0===undefined){el.dataset.x0=el.style.left;el.dataset.y0=el.style.top}
    const w=el.offsetWidth||66,h=el.offsetHeight||66;
    const x0=parseFloat(el.dataset.x0)||0,y0=parseFloat(el.dataset.y0)||0;
    const minL=visL+padX,maxL=Math.max(minL,visR-padX-w),minT=visT+padY,maxT=Math.max(minT,visB-padY-h);
    const nx=Math.min(Math.max(x0,minL),maxL),ny=Math.min(Math.max(y0,minT),maxT);
    el.style.left=Math.max(0,Math.min(W-w,nx))+'px';
    el.style.top=Math.max(0,Math.min(H-h,ny))+'px';
  })};
let camPan=0; /* offset kamera portrait (px layar), dijepit di fit() */
const fit=()=>{const root=document.documentElement,h1=document.querySelector('#mn h1'),tb=document.querySelector('#mn .tabs');
  let top=84,bot=96;
  if(h1&&mn.style.display!=='none'){const r=h1.getBoundingClientRect();if(r.height>0)top=Math.ceil(r.bottom+12)}
  const ec=document.querySelector('#mn .exp-count');if(ec&&mn.style.display!=='none'){const r=ec.getBoundingClientRect();if(r.height>0)top=Math.max(top,Math.ceil(r.bottom+8))} /* teks progres (bisa 2 baris di HP sempit) tidak boleh tertutup peta */
  if(tb&&mn.style.display!=='none'){const r=tb.getBoundingClientRect();if(r.height>0)bot=Math.ceil(innerHeight-r.top+12)}
  top=Math.max(54,Math.min(top,Math.round(innerHeight*.26)));bot=Math.max(62,Math.min(bot,Math.round(innerHeight*.3)));
  /* Landscape: FULLSCREEN cover — stage diskala menutup seluruh layar (tanpa band),
     logo & tab jenjang menumpuk di atas peta. */
  const full=innerWidth>innerHeight&&innerWidth>=560;
  const portraitCam=innerHeight>innerWidth;
  if(full||portraitCam){top=0;bot=0} /* fullscreen: peta menutup seluruh layar, header/tab menumpuk di atas peta (bg halaman tidak terlihat) */
  document.body.classList.toggle('cwfull',full);
  const availH=Math.max(150,innerHeight-top-bot);
  /* Portrait: peta portrait ASLI (1080x1920, empat pulau bertumpuk) modes
     cover fullscreen seperti landscape — sisi berlebih digeser (pan),
     kucing di tepi dijepit clampCats ke jendela terlihat.
     Dunia portrait digambar CSS di responsive.css (stage/track/page). */
  const PWd=portraitCam?1080:SW,PHd=portraitCam?1920:SH;
  const s=full?Math.max(innerWidth/SW,availH/SH):portraitCam?Math.max(innerWidth/PWd,innerHeight/PHd):Math.min(innerWidth/SW,availH/SH);
  const cropX=(full||portraitCam)?Math.max(0,(PWd*s-innerWidth)/2/s):0;
  const cropY=(full||portraitCam)?Math.max(0,(PHd*s-innerHeight)/2/s):0;
  root.style.setProperty('--s',s);root.style.setProperty('--fitTop',top+'px');root.style.setProperty('--fitBot',bot+'px');
  root.style.setProperty('--cropX',cropX);root.style.setProperty('--cropY',cropY);
  if(portraitCam&&!full){const maxPan=Math.max(0,(PWd*s-innerWidth)/2);camPan=Math.max(-maxPan,Math.min(maxPan,camPan));root.style.setProperty('--panX',camPan+'px')}else root.style.setProperty('--panX','0px');
  clampCats(cropX,cropY);
  const bg=innerHeight>innerWidth?bgPortrait:bgLandscape;document.querySelectorAll('#mn .page .bg').forEach(im=>{if(im.src!==location.origin+'/'+bg)im.src=bg})};
/* Kecilkan font label sampai teks muat penuh: tidak ada teks terpotong / keluar kotak. */
function fitLabels(){
 document.querySelectorAll('#mn .papan .pt, #mn .mobile-exp small').forEach(el=>{
  const cs=getComputedStyle(el);if(!el.dataset.fs)el.dataset.fs=parseFloat(cs.fontSize)||19;
  let fs=+el.dataset.fs;el.style.fontSize=fs+'px';
  let n=0;while((el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)&&fs>8&&n++<80){fs-=.5;el.style.fontSize=fs+'px'}
 });
}
let fitPend=false;const fitQ=()=>{if(fitPend)return;fitPend=true;requestAnimationFrame(()=>{fitPend=false;fit();fitLabels()})}; /* resize beruntun (chrome HP) digabung 1x per frame */
addEventListener('resize',fitQ);addEventListener('orientationchange',()=>setTimeout(()=>{fit();fitLabels();if(mn.style.display==='flex')menu()},80));addEventListener('load',()=>{fit();fitLabels()});if(window.visualViewport)visualViewport.addEventListener('resize',fitQ);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitLabels());fit();
const POS_T=[[51,46,165,398],[341,106,455,458],[631,36,745,388],[921,101,1035,453]];
const HOUSE_F=['rumah_sd','rumah_smp','rumah_sma','rumah_geometri'];
let pg=0,slideDir=0;
const SHORTMAP=[['jamur liar','Jamur Liar'],['sikat gigi','Sikat Gigi'],['tahan napas','Tahan Napas'],['napas','Tahan Napas'],['jungkat','Jungkat-jungkit'],['es krim','Es Krim'],['telepon kaleng','Telepon Kaleng'],['jam pasir','Jam Pasir'],['layang','Layang-layang'],['busa sabun','Busa Sabun'],['karet gelang','Karet Gelang'],['kincir','Kincir Angin'],['ember','Ember Air'],['kipas','Kipas Angin'],['senter','Senter'],['teropong','Teropong'],['pelampung','Pelampung'],['confetti','Meriam Confetti'],['meriam','Meriam Confetti'],['chairlift','Chairlift'],['bianglala','Bianglala'],['timbangan','Timbangan'],['gajah','Gajah'],['ayunan','Ayunan'],['skateboard','Skateboard'],['sepeda','Sepeda'],['peluit','Peluit'],['sapu','Sapu'],['gasing','Gasing'],['yoyo','Yoyo'],['prisma','Prisma'],['payung','Payung'],['weker','Weker'],['spons','Spons'],['sepatu','Sepatu'],['gelas','Gelas'],['kunci','Kunci'],['tali','Tali'],['buku','Menara Buku'],['es batu','Es Batu'],['balon','Balon'],['jamur','Jamur Liar'],['magnet','Magnet'],['sabun','Busa Sabun'],['ubi','Ubi Panas'],['tangga','Tangga'],['helm','Helm'],['kaca pembesar','Kaca Pembesar'],['lup','Kaca Pembesar'],['roket','Roket'],['bola','Bola'],['cermin','Cermin'],['termometer','Termometer'],['penggaris','Penggaris'],['baterai','Baterai']];
const shortTitle=t=>{const low=t.toLowerCase(),hit=SHORTMAP.find(([k])=>low.includes(k));if(hit)return hit[1];
 const ROOTS={memakan:'Makan',menyikat:'Sikat',memutar:'Putar',menyapu:'Sapu',menatap:'Tatap',melompat:'Lompat',membawa:'Bawa',meniup:'Tiup',melempar:'Lempar',menarik:'Tarik',memeras:'Peras',mengangkat:'Angkat',meminum:'Minum',memakai:'Pakai',membakar:'Bakar',mengocok:'Kocok',berlomba:'Lomba',berlari:'Lari',berdiri:'Berdiri',nekat:'Nekat',memegang:'Pegang'};
 let s=t.trim();const w0=s.split(/\s+/)[0].toLowerCase();if(ROOTS[w0])s=ROOTS[w0]+s.slice(w0.length);
 s=s.replace(/\s+(di|ke|dari|pada|sambil|terlalu|yang|saat|ketika|dekat|tanpa|dengan)\b.*$/i,'');
 const w=s.split(/\s+/);if(w.length>3)s=w.slice(0,3).join(' ');
 if(s.length>20)s=s.slice(0,20).replace(/\s+\S*$/,'')+'…';
 return s.charAt(0).toUpperCase()+s.slice(1)};
const GIFDIR='Cat_Transparent_GIFs_All20/';
/* GIF transparan per konteks tema: judul/key level menentukan GIF-nya (spesifik dulu, generik belakangan). */
const GIFTHEMES=[
 [/kembang api|firework/,'Cat_06_Fireworks_Cheer.gif'],
 [/petir|kilat|badai|thunder/,'Cat_10_Thunder_Scare.gif'],
 [/balon air|water balloon/,'Cat_16_Water_Balloon.gif'],
 [/pancake|ceplok|telur goreng|goreng telur/,'Cat_20_Pancake_Flip.gif'],
 [/soda|roket|meledak/,'Cat_18_Power_Up_Flames.gif'],
 [/hujan|gerimis|payung/,'Cat_05_Rain_Umbrella.gif'],
 [/es batu|esbatu/,'Cat_19_Ice_Shiver.gif'],
 [/salju|es krim|snow/,'Cat_11_Snow_Tongue.gif'],
 [/sabun|busa|bubble/,'Cat_12_Bubble_Bath.gif'],
 [/prisma|pelangi|sihir/,'Cat_13_Magic_Spell.gif'],
 [/ikan|kapal|perahu|sungai/,'Cat_09_Fish_Splash.gif'],
 [/genangan|ember|tumpah|banjir/,'Cat_01_Puddle_Splash.gif'],
 [/basah|mandi|cuci/,'Cat_08_Wet_Shake.gif'],
 [/kemah|api unggun/,'Cat_03_Campfire_Cozy.gif'],
 [/bersin|debu|alergi/,'Cat_07_Achoo_Sneeze.gif'],
 [/pesta|party|confetti|rayakan/,'Cat_17_Confetti_Party.gif'],
 [/ubi|oven|pedas/,'Cat_15_Spicy_Fire_Breath.gif'],
 [/sepeda|balap|kayuh|dash/,'Cat_14_Dash_Dust.gif'],
 [/lompat|dolphin|lumba/,'Cat_02_Dolphin_Leap.gif'],
 [/obor|lilin|torch|candle|\bapi\b/,'Cat_04_Torch_Dance.gif'],
 [/balon|balloon/,'Cat_17_Confetti_Party.gif']];
const gifForItem=d=>{try{const hay=String((d&&d[0])||'')+' '+String((d&&d[2])||'')+' '+String((d&&d[9]&&d[9].t)||'');const low=hay.toLowerCase();for(const [re,f] of GIFTHEMES){if(re.test(low))return GIFDIR+f}}catch(e){}return null};
const CELEBGIFS=['Cat_06_Fireworks_Cheer.gif','Cat_17_Confetti_Party.gif','Cat_02_Dolphin_Leap.gif','Cat_18_Power_Up_Flames.gif'].map(f=>GIFDIR+f);
const _CK6=['Cockatiel_01_Idle_Blink_Breathe.gif','Cockatiel_09_Wave_Hello.gif','Cockatiel_04_Dance_Groove.gif','Cockatiel_21_Wing_Flap_Excited.gif','Cockatiel_15_Confetti_Cheer.gif','Cockatiel_17_Curious_Tilt.gif'];
const CAT_POSES=['amati_kanan','amati_kiri','angguk','angkat_atas','bawa_nampan_kanan','bawa_nampan_kiri','belakang_angkat_kanan','belakang_angkat_kiri','belakang_dorong_kanan','belakang_dorong_kiri','belakang_idle_kanan','belakang_idle_kiri','belakang_jalan_kanan','belakang_jalan_kiri','belakang_joget_kanan','belakang_joget_kiri','belakang_lambai_kanan','belakang_lambai_kiri','belakang_lari_kanan','belakang_lari_kiri','belakang_lompat_kanan','belakang_lompat_kiri','belakang_manjat_kanan','belakang_manjat_kiri','belakang_tunjuk_kanan','belakang_tunjuk_kiri','berhasil','bidik_kanan','bidik_kiri','cilukba','cuci','dengar_kanan','dengar_kiri','dorong_kanan','dorong_kiri','gagal','geleng','gelinding_roda_kanan','gelinding_roda_kiri','gowes_kanan','gowes_kiri','hore','idle','jalan_kanan','jalan_kiri','jempol','jemur_tunggu','jilat_es_krim','joget','jungkit','kaget','lari_kanan','lari_kiri','lompat','makan','manjat_kanan','manjat_kiri','marah','mendarat','menguap','mikir','minum','panas','pegang_depan','peluk_benda','samping_angkat_kanan','samping_angkat_kiri','samping_bawa_kanan','samping_bawa_kiri','samping_dorong_kanan','samping_dorong_kiri','samping_duduk_kanan','samping_duduk_kiri','samping_idle_kanan','samping_idle_kiri','samping_jalan_kanan','samping_jalan_kiri','samping_lari_kanan','samping_lari_kiri','samping_lompat_kanan','samping_lompat_kiri','samping_ngintip_kanan','samping_ngintip_kiri','samping_sapu_kanan','samping_sapu_kiri','samping_tarik_kanan','samping_tarik_kiri','samping_tunjuk_kanan','samping_tunjuk_kiri','sapa_tap','sapu_kanan','sapu_kiri','sedih','senang_love','serong_angkat_kanan','serong_angkat_kiri','serong_dorong_kanan','serong_dorong_kiri','serong_idle_kanan','serong_idle_kiri','serong_jalan_kanan','serong_jalan_kiri','serong_joget_kanan','serong_joget_kiri','serong_lambai_kanan','serong_lambai_kiri','serong_lari_kanan','serong_lari_kiri','serong_lompat_kanan','serong_lompat_kiri','serong_manjat_kanan','serong_manjat_kiri','serong_tunjuk_kanan','serong_tunjuk_kiri','sikat_gigi','silang_tangan','sorot_senter_kanan','sorot_senter_kiri','takut_petir','tap_cepat_kanan','tap_cepat_kiri','tarik_kanan','tarik_kiri','tarik_tali_kanan','tarik_tali_kiri','tepuk_tangan','terpental_kanan','terpental_kiri','tertawa','tidur','tiup_cium','tuang_kanan','tuang_kiri'];
const FR6=new Set(['angguk','cilukba','geleng','hore','jempol','jilat_es_krim','makan','marah','menguap','mikir','minum','peluk_benda','sedih','silang_tangan','tepuk_tangan','tiup_cium']);
const framesOf=p=>(FR6.has(p)||/^(belakang|samping|serong)_/.test(p))?6:4;
/* Bulu per kucing di peta: pilih varian folder (pose__varian) dari SPRCOATS.v.
   Kucing di peta pakai pose pertama (frame 0) dari folder varian jika ada,
   fallback ke folder asli. Sama deterministik dengan game (idx*7 % n). */
const catCoatV=idx=>{const C=window.CWCOATS;if(!C||!C.length)return'';const n=C.length;return C[(((+idx||0)*7)%n+n)%n].v||''};
/* Cek apakah folder varian ada di spr (hanya untuk pose yang punya varian PNG) */
const VPOSE_SET=new Set(['berhasil','gagal','hore','idle','jalan_kanan','joget','lari_kanan','lompat','makan','mikir','minum','tidur']);
const resolveCoatSrc=(pose,coatV)=>{if(!coatV||!VPOSE_SET.has(pose))return`assets/spr/${pose}/0.png`;return`assets/spr/${pose}__${coatV}/0.png`};
const CAT_POS=[
  [180,120],[420,80],[680,150],[940,100],[1180,140],
  [200,280],[460,240],[720,300],[980,260],[1220,290],
  [160,440],[400,400],[660,460],[920,420],[1160,450],
  [340,520]
];
/* Bbox pasir 4 pulau di art landscape (stage 1366x624), diukur dari pixel art:
   [minX,minY,maxX,maxY]. Tiap pulau berisi cluster rapi 2x2 (4 kucing) seperti
   referensi; center cluster dijepit ke dalam pasir DAN area aman crop fullscreen. */
const ISLANDS=[[50,77,384,291],[676,81,1021,291],[381,355,715,572],[985,369,1309,589]];
function mulberry(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* Posisi kucing hasil drag manual di peta (tersimpan di localStorage, tanpa code). */
const CATPOS_KEY='cwCatPosV1';
const loadCatPos=()=>{try{return JSON.parse(localStorage.getItem(CATPOS_KEY))||{}}catch(e){return{}}};
const saveCatStore=st=>{try{localStorage.setItem(CATPOS_KEY,JSON.stringify(st))}catch(e){}};
function layoutPage(p){
  if(innerHeight>innerWidth){ /* art portrait asli 1080x1920: 4 pulau bertumpuk,
       tiap pulau cluster 2x2 (pola sama seperti landscape) */
    const isl=[[425,390],[775,750],[315,1125],[810,1510]],off=[[-95,-85],[95,-85],[-95,85],[95,85]],rnd=mulberry(p*131+7);
    return Array.from({length:16},(_,slot)=>{const c=isl[slot%4],o=off[Math.floor(slot/4)%4];return [Math.round(c[0]+o[0]+(rnd()*6-3)),Math.round(c[1]+o[1]+(rnd()*5-2.5))]});
  }
  const store0=loadCatPos();
  let saved=store0.all;
  if(!saved){const anyTab=Object.values(store0).find(v=>v&&typeof v==='object');if(anyTab)saved=anyTab[Object.keys(anyTab)[0]]}
  if(saved&&saved.length===16){
    const off=[[-56,-42],[56,-42],[-56,42],[56,42]];
    const gen16=Array.from({length:16},(_,slot)=>{const isl=ISLANDS[slot%4];const [x0,y0,x1,y1]=isl;const ccx=(x0+x1)/2,ccy=(y0+y1)/2-2;const o=off[Math.floor(slot/4)%4];return [Math.round(ccx+o[0]),Math.round(ccy+o[1])]});
    const out=saved.map(([x,y],i)=>clampOnIsland(x,y,ISLANDS[i%4]));
    /* Jika ada 2 slot pada pulau sama yang bertumpuk (<30px), pakai posisi bawaan pulau itu (jangan clamp runtuh). */
    for(let isl=0;isl<4;isl++){
      const idx=[0,1,2,3].map(k=>isl+k*4);
      let overlap=false;
      for(let a=0;a<idx.length&&!overlap;a++)for(let b=a+1;b<idx.length;b++){
        if(Math.hypot(out[idx[a]][0]-out[idx[b]][0],out[idx[a]][1]-out[idx[b]][1])<30){overlap=true;break}
      }
      if(overlap) idx.forEach((i,k)=>{out[i][0]=gen16[i][0];out[i][1]=gen16[i][1]})
    }
    /* Push sisa tumpang tindih ringan */
    for(let iter=0;iter<8;iter++){let moved=false;
      for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){
        if(ISLANDS[i%4]!==ISLANDS[j%4])continue;
        const dx=out[i][0]-out[j][0],dy=out[i][1]-out[j][1],dist=Math.hypot(dx,dy);
        if(dist<40){const nx=dist>0.1?dx/dist:(i%2?1:-1),ny=dist>0.1?dy/dist:(j%2?1:-1),push=(40-dist)/2+2;
          out[i][0]+=nx*push;out[i][1]+=ny*push;out[j][0]-=nx*push;out[j][1]-=ny*push;
          const ci=clampOnIsland(out[i][0],out[i][1],ISLANDS[i%4]);out[i][0]=ci[0];out[i][1]=ci[1];
          const cj=clampOnIsland(out[j][0],out[j][1],ISLANDS[j%4]);out[j][0]=cj[0];out[j][1]=cj[1];moved=true}}
      if(!moved)break}
    return out} /* satu layout untuk semua tab & halaman, dipaksa di pulau */
  const full=innerWidth>innerHeight&&innerWidth>=560;
  const sc=full?Math.max(innerWidth/SW,innerHeight/SH):0;
  const cropX=full?Math.max(0,(SW*sc-innerWidth)/2/sc):0;
  const cropY=full?Math.max(0,(SH*sc-innerHeight)/2/sc):0;
  const rnd=mulberry(p*131+7);
  const off=[[-56,-42],[56,-42],[-56,42],[56,42]];
  const out=[];
  for(let slot=0;slot<16;slot++){
    const [x0,y0,x1,y1]=ISLANDS[slot%4],o=off[Math.floor(slot/4)%4];
    /* cluster 2x2 ditempatkan di tengah pasir; sudah incl. margin sprite+label
       di bbox ISLANDS, jadi tidak perlu dijepit ke crop lagi (crop hanya visual). */
    const ccx=(x0+x1)/2, ccy=(y0+y1)/2-2;
    out.push([Math.round(ccx+o[0]+(rnd()*6-3)),Math.round(ccy+o[1]+(rnd()*5-2.5))]);
  }
  return out;
}
const CAT_ANIMS=['bob','hop','sway','wiggle','float'];
/* Paksa titik tengah kucing tetap di dalam pasir pulau (margin = setengah
   sprite + label). Dipakai untuk layout otomatis MAUPUN posisi hasil drag. */
function clampOnIsland(x,y,isl){
  if(!isl)return [x,y];
  const [x0,y0,x1,y1]=isl;
  return [Math.min(Math.max(x,x0+46),x1-46),Math.min(Math.max(y,y0+46),y1-46)];
}
function catCard(d,gi,slot,center){
  const [ccx,ccy]=center; /* posisi dari layoutPage sudah dijaga; clamp di sini bisa menjepit 2 slot ke titik sama */
  const num=gi+1;
  const pose=CAT_POSES[(gi*29)%CAT_POSES.length];
  const fr=framesOf(pose),coatV=catCoatV(d[0]);
  const src0=resolveCoatSrc(pose,coatV);const gifSrc=window.__CWCOCKATIEL?('assets/Cockatiel/'+_CK6[((gi%6)+6)%6]):gifForItem(d),srcF=gifSrc||src0;
  const title=shortTitle(d[2]);
  const doneCls=(d[9]?done[tab+'g500-'+d[9].id]:done[tab+d[0]])?' done':'';
  const lockCls=(lockedGi(gi)||needsUnlock(tab,gi)||(tab==='SPECIAL'&&!isUnlocked()))?' locked':'';
  return `<button class="cat-slot anim-${CAT_ANIMS[slot%5]}${lockCls}" data-i="${gi}" data-slot="${slot}" data-pose="${pose}" data-coat="${coatV}" data-frames="${fr}" aria-label="${d[2]}" style="left:${ccx-46}px;top:${ccy-46}px"><img class="cat-spr" loading="lazy" decoding="async" data-pose="${pose}" data-frames="${gifSrc?1:fr}" data-coat="${coatV}" style="filter:drop-shadow(0 5px 3px #0005);animation-delay:${(-(slot%5)*.37).toFixed(2)}s" src="${srcF}" alt=""><span class="cat-label">${num}</span>${doneCls?'<span class="cat-done">✓</span>':''}</button>`};
const mobileMenu=()=>innerWidth<=720||innerHeight<=480||(innerWidth<=900&&(innerHeight>innerWidth||innerHeight<=500));
const menuPageSize=()=>16; /* peta sama di semua ukuran layar: selalu 16 kucing/halaman seperti web */
const isDone=d=>!!(d[9]?done[tab+'g500-'+d[9].id]:done[tab+d[0]]);
/* 15 level pertama tiap jenjang (SD/SMP/SMA) terbuka langsung tanpa syarat urutan.
   Level ke-16 dst dikunci paywall (needsUnlock). Setelah bayar, semua level terbuka. */
const lockedGi=()=>false;
function scene(){
  const all=list_(),size=menuPageSize(),pages=Math.max(1,Math.ceil(all.length/size));if(pg>=pages)pg=pages-1;
  /* SEMUA layar (web & HP) memakai peta yang sama persis: stage 1366x624,
     kucing-kucing di atas pulau pasir, digeser antar-halaman. Tidak ada
     tampilan kotak-kotak khusus mobile — fit() yang men-skala peta ini. */
  const cellsOf=p=>{const lay=layoutPage(p);return all.slice(p*16,p*16+16).map((d,j)=>catCard(d,p*16+j,j,lay[j])).join('')};
  const pageOf=(p,f)=>`<div class="page"><img class="bg${f?' flip':''}" src="${innerHeight>innerWidth?bgPortrait:bgLandscape}" alt=""><div class="cats">${cellsOf(p)}</div></div>`;
  const pager=all.length>16?`<button class="pgbtn pgprev" aria-label="Halaman sebelumnya"${pg==0?' disabled':''}><span class="in">‹</span></button><button class="pgbtn pgnext" aria-label="Halaman berikutnya"${pg==pages-1?' disabled':''}><span class="in">›</span></button>`:'';
  const cam=innerHeight>innerWidth; /* portrait: pager di luar stage yang ter-pan, selalu terlihat */
  return `<div class="stagewrap${cam?' camwrap':''}"><div class="stage"><div class="track">${pageOf(Math.max(0,pg-1),1)}${pageOf(pg)}${pageOf(Math.min(pages-1,pg+1),1)}</div>${cam?'':pager}</div>${cam?pager:''}</div>`;
}
const list_=()=>DB[tab];
function codingMenu(){mn.style.display='none';hideGameLayer();if(window.CWOpenEditor)CWOpenEditor()}
/* Kamera portrait: pusatkan peta pada kucing progres saat ini di halaman
   yang tampil (pertama belum selesai; semua selesai -> kucing terakhir). */
function camCenter(){if(innerHeight<=innerWidth)return;const list0=DB[tab]||[];if(!list0.length)return;const start=pg*16;let li=list0.slice(start,start+16).findIndex(d=>!isDone(d));if(li<0)li=Math.max(0,Math.min(15,list0.length-1-start));const lay=layoutPage(pg);const cx=(lay[li]||[540,960])[0];const s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s'))||1;const maxPan=Math.max(0,(1080*s-innerWidth)/2);camPan=Math.max(-maxPan,Math.min(maxPan,-(cx-540)*s));document.documentElement.style.setProperty('--panX',camPan+'px')}
function menu(){close();hideGameLayer();ensureDB();window.CWGEO_ACTIVE=null;window.CW500_ACTIVE=null;paused=true;mn.style.display='flex';home.style.display='none';try{if(window.s){window.s.word='';window.s.wt=0;window.s.fresh=false}}catch(e){}
 const tr=window.CWT||((x)=>x), labels={SD:'SD',SMP:'SMP',SMA:'SMA',GEOMETRI:'Geometri',SPECIAL:'Spesial',CODING:'Coding'};
 mn.innerHTML=`<h1 style="margin:0 0 4px;text-align:center;background:transparent!important;box-shadow:none!important;padding:0!important"><img src="assets/educatch-logo.png" alt="EduCatch" style="display:block;margin:0 auto;height:clamp(40px,9dvh,64px);width:auto;max-width:66vw;object-fit:contain"></h1>${scene()}<div class="tabs">${[['SD',LV[0]],['SMP',LV[1]],['SMA',LV[2]],['GEOMETRI',''],['SPECIAL',''],['CODING','']].map(([t,src])=>`<button class="${t==tab?'on':''}${t==='SPECIAL'&&!isUnlocked()?' locked':''}" data-tab="${t}">${src?`<img src="${src}" alt="" width="32" height="32">`:`<span style="display:block;width:24px;height:24px;margin:auto">${window.CWSPRITES?CWSPRITES.svg(t=='SPECIAL'?'bintang':'segienam','#ffffff',false):''}</span>`}<br>${tr(labels[t])}</button>`).join('')}</div>`;
 if(tab==='SPECIAL'&&!isUnlocked()){
  const n=window.CWSPECIAL?window.CWSPECIAL.length:0;
  const lk=document.createElement('div');lk.id='spLock';
  lk.innerHTML=`<div class="sp-card"><div class="sp-cover"></div><div class="sp-prof"><img class="sp-avatar" src="assets/trakteer-profil.png" alt="vyna.works"><div><div class="sp-name">vyna.works</div><div class="sp-handle">@vynaworks</div></div></div><span class="sp-badge">${tr('Edisi Spesial')}</span><p class="sp-lead">${tr('Traktir Rp5.000 di Trakteer untuk membuka {n} eksperimen spesial.').replace('{n}','<b>'+n+'</b>')}</p><div class="sp-btns"><button type="button" class="sp-buy">${tr('Trakteer sekarang')}</button><button type="button" class="sp-code">${tr('Sudah bayar? Masukkan kode')}</button></div><p class="sp-note">${tr('Kode unlock dikirim ke email setelah kamu bayar di Trakteer.')}</p></div>`;
  mn.appendChild(lk);
  lk.querySelector('.sp-buy').onclick=()=>{ACT.play('tap');const dn=window.CWDONATE;if(dn&&dn.open)dn.open();else window.open('https://trakteer.id/vynaworks','_blank','noopener')};
  lk.querySelector('.sp-code').onclick=()=>{ACT.play('tap');if(window.CWPaywall)window.CWPaywall();else if(window.CWDONATE)window.CWDONATE.open()};
 }
 /* teks "x/y Selesai" sengaja dihapus dari menu (permintaan pemilik) */
 fit();requestAnimationFrame(()=>{fit();fitLabels()});fitLabels();camCenter();
 /* Tab aktif selalu terlihat walau bar jenjang harus digeser (layar sempit). */
 {const tel=mn.querySelector('.tabs'),ton=mn.querySelector('.tabs button.on');if(tel&&ton){try{tel.scrollLeft=Math.max(0,ton.offsetLeft-(tel.clientWidth-ton.clientWidth)/2)}catch(e){}}}
 catTimers.forEach(clearInterval);catTimers=[];
 const curPage=(mn.querySelectorAll('.track .page')[1]||mn);curPage.querySelectorAll('.cat-spr').forEach((im,k)=>{const pose=im.dataset.pose,fr=+im.dataset.frames||4,coatV=im.dataset.coat||'';let f=0,dir=1;
  /* MINDFUL: frame kucing di peta maju-mundur perlahan (bukan melompat balik ke frame 0 tiap ~0,2 dtk);
     pengguna reduced-motion mendapat frame diam. */
  if(fr<2||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  catTimers.push(setInterval(()=>{if(document.hidden||mn.style.display!=='flex')return;f+=dir;if(f>=fr-1){f=fr-1;dir=-1}else if(f<=0){f=0;dir=1}
   /* Coba folder varian, fallback ke asli */
   const variantSrc=`assets/spr/${pose}${coatV&&VPOSE_SET.has(pose)?'__'+coatV:''}/${f}.png`;
   /* Jika gagal (varian tidak ada), fallback ke asli */
   im.onerror=()=>{im.onerror=null;im.src=`assets/spr/${pose}/${f}.png`};
   im.decoding='async';im.src=variantSrc},640+(k%4)*170))});
 /* Prefetch idle: frame animasi halaman aktif dimuat diam-diam agar tidak ada gambar telat/berkedip. */
 if(window.requestIdleCallback){const pf=[],seenPf=new Set();const put=u=>{if(!seenPf.has(u)){seenPf.add(u);pf.push(u)}};DB[tab].forEach((d,gi)=>{const pose=CAT_POSES[(gi*29)%CAT_POSES.length],coatV=catCoatV(d[0]),useV=coatV&&VPOSE_SET.has(pose);const folder=useV?`${pose}__${coatV}`:pose;put(`assets/spr/${folder}/0.png`);if(gi>=pg*16&&gi<pg*16+16){const fr=framesOf(pose);for(let f=1;f<fr;f++)put(`assets/spr/${folder}/${f}.png`)}});let pi=0;const stepPf=()=>{const t0=performance.now();while(pi<pf.length&&performance.now()-t0<24){const im=new Image();im.decoding='async';im.src=pf[pi++]}if(pi<pf.length)requestIdleCallback(stepPf,{timeout:1200})};requestIdleCallback(stepPf,{timeout:1500})}
 /* Bar geser kucing (drag langsung di peta + Simpan, tanpa utak-atik code) */
 const bar=document.createElement('div');bar.id='catEditBar';
 bar.innerHTML=`<button type="button" class="glossy-btn gb-sm" data-theme="purple"><span>${editCats?'Selesai':'Geser'}</span></button><button type="button" class="glossy-btn gb-sm" data-theme="green"${editCats?'':' hidden'}><span>Simpan</span></button><button type="button" class="glossy-btn gb-sm" data-theme="red"${editCats?'':' hidden'}><span>Atur Ulang</span></button>`;
 bar.style.display='none'; /* tombol geser disembunyikan; klik angka langsung ke kucing */
 mn.appendChild(bar);
 mn.classList.toggle('cat-edit',editCats);
 const [btnEdit,btnSave,btnReset]=bar.querySelectorAll('button');
 const collectCatPos=()=>{const pages=mn.querySelectorAll('.track .page'),cur=pages[1]||pages[0];return cur?[...cur.querySelectorAll('.cat-slot')].map(el=>[Math.round(parseFloat(el.style.left)+38),Math.round(parseFloat(el.style.top)+38)]):null};
 const saveCatPos=()=>{const pos=collectCatPos();if(!pos||pos.length!==16)return;const st=loadCatPos();st.all=pos;saveCatStore(st)}; /* global: berlaku semua tab (SD/SMP/SMA/Geometry) & halaman */
 btnEdit.onclick=()=>{editCats=!editCats;mn.classList.toggle('cat-edit',editCats);btnEdit.querySelector('span').textContent=editCats?'Selesai':'Geser';btnSave.hidden=btnReset.hidden=!editCats;if(!editCats)saveCatPos()};
 btnSave.onclick=()=>{saveCatPos();btnSave.querySelector('span').textContent='Tersimpan!';setTimeout(()=>btnSave.querySelector('span').textContent='Simpan',1300)};
 btnReset.onclick=()=>{const st=loadCatPos();delete st.all;delete st[tab];saveCatStore(st);menu()};
 let dragEl=null,dragOff=null;
 mn.querySelectorAll('.cat-slot').forEach(el=>{
   el.addEventListener('pointerdown',e=>{
     if(!editCats)return;
     e.preventDefault();e.stopPropagation();
     const r=el.getBoundingClientRect();
     dragEl=el;dragOff=[e.clientX-r.left,e.clientY-r.top];el.classList.add('dragging');
     try{el.setPointerCapture(e.pointerId)}catch(_){}
   });
   el.addEventListener('pointermove',e=>{
     if(!editCats||el!==dragEl)return;
     const sr=mn.querySelector('.stage').getBoundingClientRect(),k=1366/sr.width;
     if(innerWidth>innerHeight){
       const rawX=(e.clientX-dragOff[0]-sr.left)*k,rawY=(e.clientY-dragOff[1]-sr.top)*k;
       const isl=ISLANDS[+el.dataset.slot%4];
       const [cx,cy]=clampOnIsland(rawX,rawY,isl);
       el.style.left=(cx-38)+'px';el.style.top=(cy-38)+'px';
       el.dataset.x0=el.style.left;el.dataset.y0=el.style.top;
     }else{
       el.style.left=((e.clientX-dragOff[0]-sr.left)*k)+'px';
       el.style.top=((e.clientY-dragOff[1]-sr.top)*k)+'px';
       el.dataset.x0=el.style.left;el.dataset.y0=el.style.top;
     }
   });
   const endDrag=()=>{if(el===dragEl){dragEl=null;el.classList.remove('dragging');justDragged=Date.now()}};
   el.addEventListener('pointerup',endDrag);el.addEventListener('pointercancel',endDrag);
 });
 mn.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>{const nm=b.dataset.tab||['SD','SMP','SMA','GEOMETRI','CODING'][i];if(nm=='CODING'){ACT.play('tap');codingMenu();return}tab=nm;pg=0;ACT.play('tap');menu()});
 /* Klik angka: zoom ke kucing dulu, lalu popUp kayu info eksperimen (bisa diklik) */
 document.getElementById('catInfoPop')?.remove();
 const infoPop=document.createElement('div');infoPop.id='catInfoPop';infoPop.hidden=true;
 document.body.appendChild(infoPop);
 /* Gambar dialog di-preload sekali saat idle (10 varian, dari cache browser) — popup tidak pernah menunggu unduhan. */
 if(!window.__dlgPreloaded){window.__dlgPreloaded=true;const pre=()=>{for(let i=1;i<=10;i++){const im=new Image();im.src='assets/dialog_kucing/dialog_kucing_'+String(i).padStart(2,'0')+'.png'}};
  if('requestIdleCallback' in window)requestIdleCallback(pre,{timeout:1500});else setTimeout(pre,300);}
  const showLockPop=gi=>{ACT.play('creak');/* prerequisite card number = gi (1-idx), because lockedGi checks index gi-1 */infoPop.innerHTML=`<div class="wood"><img class="dlg-img" src="assets/dialog_kucing/dialog_kucing_${String(1+(Math.random()*10|0)).padStart(2,'0')}.png" alt=""><div class="dlg-txt"><div class="n">Terkunci</div><h3>Selesaikan Eksperimen ${gi} dulu!</h3><p style="font-size:12px;opacity:.8;margin-top:4px">(Eksperimen sebelumnya harus selesai dulu)</p></div><div class="dlg-btns"><button type="button" class="glossy-btn" data-theme="blue"><span>Mengerti</span></button></div></div>`;infoPop.hidden=false;infoPop.querySelector('.glossy-btn').onclick=()=>{infoPop.hidden=true}};
 mn.querySelectorAll('.cat-slot').forEach(b=>b.onclick=()=>{
   if(editCats||Date.now()-justDragged<350)return;
   if(tab==='SPECIAL'&&!isUnlocked()){ACT.play('creak');const lk=document.getElementById('spLock');if(lk){lk.classList.remove('bump');void lk.offsetWidth;lk.classList.add('bump')}return}
   const gi=+b.dataset.i,d=list_()[gi];if(!d)return;
   if(needsUnlock(tab,gi)){ACT.play('creak');if(window.CWPaywall)window.CWPaywall();return}
   if(lockedGi(gi)){showLockPop(gi);return}
   ACT.play('meow');
   if(mobileMenu()){start(gi);return} /* HP: 1x tap kucing langsung main, tanpa popup perantara */
   mn.querySelectorAll('.cat-slot.zoom-in').forEach(x=>x.classList.remove('zoom-in'));
   b.classList.add('zoom-in'); /* kucing membesar di tempat, kaki tetap di pasir pulaunya */
   const closeInfo=()=>{infoPop.hidden=true;mn.querySelectorAll('.cat-slot.zoom-in').forEach(x=>x.classList.remove('zoom-in'))};
   infoPop._close=closeInfo;
   /* Popup tampil SEKETIKA di frame klik — tanpa setTimeout zoom dan tanpa menunggu gambar dialog
      (sudah di-preload + box .wood dicadangkan aspect-ratio, jadi posisi langsung final & rapi). */
   infoPop.innerHTML=`<div class="wood"><img class="dlg-img" src="assets/dialog_kucing/dialog_kucing_${String(1+(Math.random()*10|0)).padStart(2,'0')}.png" alt=""><div class="dlg-txt"><div class="n">Eksperimen ${gi+1}</div><h3>${d[2]}</h3></div><div class="dlg-btns"><button type="button" class="glossy-btn" data-theme="pink"><span>Main</span></button><button type="button" class="glossy-btn" data-theme="blue"><span>Batal</span></button></div></div>`;
   infoPop.hidden=false;
   const wood=infoPop.querySelector('.wood');
   const wr=wood.getBoundingClientRect(),cr=b.getBoundingClientRect(),extra=52; /* ruang tombol di bawah papan */
   wood.style.position='fixed';
   wood.style.left=Math.round(Math.min(innerWidth-wr.width-10,Math.max(10,cr.left+cr.width/2-wr.width/2)))+'px';
   const topAbove=cr.top-wr.height-extra-10;
   wood.style.top=Math.round(topAbove>=10?topAbove:Math.min(innerHeight-wr.height-extra-10,cr.bottom+12))+'px';
   const [playBtn,cancelBtn]=wood.querySelectorAll('.glossy-btn');
   playBtn.onclick=e=>{e.stopPropagation();ACT.play('yay');closeInfo();start(gi)};
   cancelBtn.onclick=e=>{e.stopPropagation();ACT.play('tap');closeInfo()};
 });
 infoPop.addEventListener('click',e=>{if(e.target===infoPop&&infoPop._close)infoPop._close()});
 const sw=mn.querySelector('.stagewrap'),track=mn.querySelector('.track'),stageEl=mn.querySelector('.stage'),pages=Math.max(1,Math.ceil(DB[tab].length/menuPageSize()));
  mn.querySelectorAll('.mobile-num').forEach(b=>b.onclick=()=>{const gi=+b.dataset.i;if(needsUnlock(tab,gi)){ACT.play('creak');if(window.CWPaywall)window.CWPaywall();return}if(lockedGi(gi)){showLockPop(gi);return}ACT.play('meow');start(gi)});
 const pp=mn.querySelector('.pgprev'),pn=mn.querySelector('.pgnext');
 [pp,pn].forEach(b=>b&&b.addEventListener('pointerdown',e=>e.stopPropagation()));
 if(pp)pp.onclick=()=>{if(pg>0){pg--;ACT.play('tap');menu()}};
 if(pn)pn.onclick=()=>{if(pg<pages-1){pg++;ACT.play('tap');menu()}};
 if(sw&&track){let dx0=null,swiped=0,scale=1;
  const setX=v=>{track.style.transform=`translateX(${v}px)`};
  if(innerHeight>innerWidth){ /* PORTRAIT: geser = kamera peta (pan), bukan ganti halaman.
       Halaman diganti tombol ‹ › yang selalu terlihat (di luar stage). */
   let px0=null,panStart=0,panMoved=false;
   sw.addEventListener('pointerdown',e=>{px0=e.clientX;panStart=camPan;panMoved=false});
   sw.addEventListener('pointermove',e=>{if(px0===null)return;const dx=e.clientX-px0;if(Math.abs(dx)>8)panMoved=true;if(!panMoved)return;const s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s'))||1;const maxPan=Math.max(0,(((innerHeight>innerWidth)?1080:SW)*s-innerWidth)/2);camPan=Math.max(-maxPan,Math.min(maxPan,panStart+dx));document.documentElement.style.setProperty('--panX',camPan+'px')});
   const panEnd=()=>{if(px0===null)return;px0=null;if(panMoved)swiped=Date.now();panMoved=false};
   sw.addEventListener('pointerup',panEnd);sw.addEventListener('pointercancel',panEnd);
   mn.addEventListener('click',e=>{if(Date.now()-swiped<450){e.preventDefault();e.stopPropagation()}},true);
  }else{
  sw.addEventListener('pointerdown',e=>{dx0=e.clientX;track.style.transition='none';scale=stageEl.getBoundingClientRect().width/SW||1});
  sw.addEventListener('pointermove',e=>{if(dx0===null)return;let dx=(e.clientX-dx0)/scale;if((pg==0&&dx>0)||(pg==pages-1&&dx<0))dx*=.35;setX(-SW+dx)});
  const swEnd=e=>{if(dx0===null)return;const dx=(e.clientX-dx0)/scale;dx0=null;track.style.transition='transform .28s ease';
   const toNext=dx<-50&&pg<pages-1,toPrev=dx>50&&pg>0;
   if(toNext||toPrev){swiped=Date.now();setX(toNext?-2*SW:0);ACT.play('tap');setTimeout(()=>{pg+=toNext?1:-1;menu()},150)}
   else setX(-SW)};
  sw.addEventListener('pointerup',swEnd);sw.addEventListener('pointercancel',()=>{if(dx0===null)return;dx0=null;track.style.transition='transform .25s ease';setX(-SW)});
  mn.addEventListener('click',e=>{if(Date.now()-swiped<450){e.preventDefault();e.stopPropagation()}},true);}}}
function start(i){if(tab==='SPECIAL'&&!isUnlocked()){ACT.play('creak');menu();return}
  if(needsUnlock(tab,i)){ACT.play('creak');if(window.CWPaywall)window.CWPaywall();else alert('Buka semua level lewat Trakteer.');return}
  /* Cek lock sebelum menyembunyikan menu, agar popup tidak muncul tiba-tiba saat game belum mulai */
  if(lockedGi(i)){showLockPop(i);return}
  catTimers.forEach(clearInterval);catTimers=[]; /* timer animasi kucing menu berhenti total selama main (hemat CPU/kuota) */
window.__cwDemoWon=0;window.CWKUNCI=((DB[tab]||[])[i]||[])[2];if(tab=='CODING'){mn.style.display='none';home.style.display='block';return coding(i)}
 item=DB[tab][i];window.CWGEO_ACTIVE=item.geo||null;seen=false;guess=0;window.CWMENU_POS={tab,idx:i};window.CW500_ACTIVE=(item[9]&&item[9].menuIdx===i&&item[9].lv===tab)?item[9]:null;const __go=()=>{mn.style.display='none';home.style.display='block';window.__cwInCurtain=true;show(find(item[0]))};if(window.CWGameReveal)window.CWGameReveal(__go);else __go()}
const ARTI={
'Ubi Panas':['meniup ubi sampai hangat.','Bagian dalam ubi lama dinginnya, jadi belah dan tiup dulu sebelum digigit.'],
'Balon':['meniup balon sampai besar.','Makin banyak udara masuk, karetnya makin meregang. Kalau kepenuhan, pecah.'],
'Es Batu':['menghangatkan es sampai cair.','Panas dari tangan mengubah es jadi air. Selama mencair, suhunya tetap 0 °C.'],
'Telur':['melempar telur ke tembok.','Benturan kena di satu titik kecil, jadi cangkangnya gampang retak.'],
'Soda':['mengocok soda lalu membukanya.','Gas di dalam soda berebut keluar. Habis terkocok, diamkan dulu.'],
'Lilin':['memadamkan api lilin.','Api butuh bahan bakar, udara, dan panas. Hilang satu saja, api mati.'],
'Tangga':['memanjat tangga sampai goyang.','Kalau badan terlalu miring ke samping, tangga ikut terguling.'],
'Sepeda':['bersepeda pakai helm.','Saat jatuh, helm meredam benturan supaya kepala lebih aman.'],
'Parabola':['melempar bola dengan sudut berbeda.','Sudut 45° bikin lemparan paling jauh.'],
'Gaya Angkat':['menerbangkan pesawat kertas.','Sayap mendorong udara ke bawah, lalu udara menahan pesawat.'],
'Gaya Hambat':['menahan payung melawan angin.','Angin 2 kali lebih cepat mendorong 4 kali lebih kuat.'],
'Pusat Massa':['menumpuk buku sampai miring.','Kalau bagian tengah berat tumpukan lewat dari tepi, tumpukan jatuh.']};
Object.assign(ARTI,{
'Lingkaran':['memutar roda satu kali.','Sekali putar, roda maju sepanjang garis tepinya (keliling).'],
'Segitiga':['mengamati tiga sudut segitiga.','Kalau tiga sudutnya disatukan, jadinya garis lurus: 180°.'],
'Persegi':['menghitung isi persegi.','Sisi 6 cm berarti ada 6 baris berisi 6 kotak, jadi 36 kotak.'],
'Sudut Siku-siku':['mencari sudut pojok.','Pojok buku itu siku-siku, besarnya 90°.']});
const isi=d=>ARTI[d[2]]?`<p><b>Tadi kamu</b> ${ARTI[d[2]][0]}</p><p><b>Artinya:</b> ${ARTI[d[2]][1]}</p>`:`<p>${d[6]}</p>`;
async function shareChallenge(d,i,button){
 const tr=window.CWT||((x)=>x),url=new URL(location.href);url.hash='';url.searchParams.set('challenge',`${tab}:${i}`);
 const template=tr('Aku baru belajar "{title}" di EduCatch. Bisa jawab: {question} {option0} atau {option1}? Coba main: {url}');
 const values={title:d[2],question:d[3],option0:d[4][0],option1:d[4][1],url:url.toString()};
 const text=template.replace(/\{(title|question|option0|option1|url)\}/g,(_,key)=>values[key]);
 if(navigator.share){try{await navigator.share({title:'EduCatch — '+d[2],text,url:url.toString()});return}catch(e){if(e&&e.name==='AbortError')return}}
 try{
  let copied=false;
  if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(text);copied=true}catch(e){}}
  if(!copied){const input=document.createElement('textarea');input.value=text;input.setAttribute('readonly','');input.style.cssText='position:fixed;opacity:0;left:-9999px';document.body.appendChild(input);try{input.select();if(!document.execCommand('copy'))throw new Error('copy failed')}finally{input.remove()}}
  (button.querySelector('span')||button).textContent=tr('Teks tantangan disalin!');setTimeout(()=>{if(button.isConnected)(button.querySelector('span')||button).textContent=tr('Tantang teman')},1800);
 }catch(e){(button.querySelector('span')||button).textContent=tr('Bagikan gagal')}
}
/* Pose A+B bergilir penuh: tiap panggilan lanjut ke pose berikutnya, jadi ke-74 pose pasti tampil bergantian di layar hasil & coding (bukan terpaku nomor soal/level). */
let _poseTurn=0;const nextCatPose=fb=>{const P=window.CWCATPOSES;if(!P||!P.length)return fb;const b=P[_poseTurn++%P.length][2];return b.includes('.gif')?'assets/'+b:'assets/'+b+'.png'};
function lesson(){const d=item;mark(tab+(d[9]?'g500-'+d[9].id:d[0]));const i=DB[tab].indexOf(d),n=guess?2:3;
 sheet.innerHTML=`<div class="card"><div class="ehasil st${n}" data-badge="${n}/3 ★"><img class="win-cat" src="${window.__CWCOCKATIEL?'assets/Cockatiel/Cockatiel_15_Confetti_Cheer.gif':CELEBGIFS[(window.__cwCelebI=(window.__cwCelebI||0)+1)%CELEBGIFS.length]}" onerror="this.onerror=null;this.src='assets/Cat_08_Jump_Cheer.png'" alt=""><button class="t x" aria-label="Ke peta"></button>
 <div class="bintang">${[0,1,2].map(k=>`<i class="${k<n?'isi':''}" style="--d:${.25+k*.22}s"></i>`).join('')}</div>
 <p class="nilai">${item.geo?'Level selesai!':(guess?'Jawaban yang benar':'Kamu benar')+': '+d[4][0]}</p><div class="isiteks">${item.geo?'<p>'+d[6]+'</p>':isi(d)}<p class="lagi" hidden>${ARTI[d[2]]?d[6]+' ':''}<span class="rumus">${d[5]}</span><br>Contoh: ${d[7]} ${d[8]}</p></div>
 <div class="aksi"><button class="t biru btnimg" aria-label="Ulang"><img src="assets/btn-ulang.png" alt="Ulang"></button><button class="t merah btnimg" aria-label="Lanjut"><img src="assets/btn-lanjut.png" alt="Lanjut"></button><button class="tanya btnimg" aria-label="Contoh"><img src="assets/btn-contoh.png" alt="Contoh"></button><button class="tanya share-challenge btnimg" aria-label="Tantang teman"><img src="assets/btn-tantang.png" alt="Tantang teman"><span class="shlabel">${(window.CWT||((x)=>x))('Tantang teman')}</span></button></div></div></div>`;
 sheet.style.display='grid';paused=true;
 for(let k=0;k<n;k++)setTimeout(()=>ACT.play(k==2?'bell':'boing'),250+k*220);
 try{ACT.play('sparkle');if(window.__CWCOCKATIEL)ACT.play('chirp')}catch(e){}
 sheet.querySelector('.tanya').onclick=e=>{ACT.play('tap');sheet.querySelector('.lagi').hidden=false;e.currentTarget.style.visibility='hidden'};
 sheet.querySelector('.share-challenge').onclick=e=>{ACT.play('tap');shareChallenge(d,i,e.currentTarget)};
 sheet.querySelectorAll('.t').forEach(el=>el.onclick=()=>{ACT.play('tap');if(el.classList.contains('x'))menu();else if(el.classList.contains('biru'))start(i);else if(el.classList.contains('merah')){const L=DB[tab].length,me=find(d[0]);let ni=(i+1)%L;for(let k=0;k<L-1&&find(DB[tab][ni][0])===me;k++)ni=(ni+1)%L;start(ni)} /* kelas, bukan teks: aman di EN/ID */else menu()})}
function coding(n){const[name,a,goal,rocks,max,idea]=CODE[n];let prog=[],busy=false,x=a[0],y=a[1];
 /* Ikon arah gaya kertas-potong: panah SVG inline, tanpa emoji Unicode */
 const ARROW={
  kanan:`<svg viewBox="0 0 28 28" width="22" height="22"><path d="M6 14h16M15 7l7 7-7 7" stroke="#4a3b36" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
  atas:`<svg viewBox="0 0 28 28" width="22" height="22"><path d="M14 22V6M7 13l7-7 7 7" stroke="#4a3b36" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
  bawah:`<svg viewBox="0 0 28 28" width="22" height="22"><path d="M14 6v16M7 15l7 7 7-7" stroke="#4a3b36" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`,
  kiri:`<svg viewBox="0 0 28 28" width="22" height="22"><path d="M22 14H6M13 7l-7 7 7 7" stroke="#4a3b36" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`
 };
 const FISH_SVG=`<svg viewBox="0 0 32 24" width="26" height="20"><path d="M24 12c0-5-5-9-9-9L9 7l-7 5 7 5 6 4c4 0 9-4 9-9z" fill="#ffd23f" stroke="#4a3b36" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="10" r="2" fill="#4a3b36"/><path d="M5 12c-4-2-5 0 0 0" fill="#ff8fa8" stroke="#4a3b36" stroke-width="2"/></svg>`;
 const ROCK_SVG=`<svg viewBox="0 0 32 24" width="22" height="16"><ellipse cx="16" cy="14" rx="12" ry="7" fill="#8d8a96" stroke="#4a3b36" stroke-width="2.5"/><path d="M8 11q4-6 10-4" fill="none" stroke="#b1aeb9" stroke-width="2" stroke-linecap="round"/></svg>`;
 const D={kanan:[ARROW.kanan,1,0],atas:[ARROW.atas,0,-1],bawah:[ARROW.bawah,0,1],kiri:[ARROW.kiri,-1,0]};
 open(`<div class="cw-coding"><div class="cw-coding-head"><span class="cw-coding-num">${n+1}/4</span><span class="cw-coding-title">${name}</span><span class="cw-coding-max">maks <b>${max}</b> blok</span></div><div class="cw-grid-wrap"><div class="cw-grid">${Array.from({length:20},(_,i)=>{const c=i%5,r=i/5|0,isGoal=c==goal[0]&&r==goal[1],isRock=rocks.some(q=>q[0]==c&&q[1]==r);return`<div class="cw-cell${isGoal?' cw-goal':isRock?' cw-rock':''}">${isGoal?FISH_SVG:isRock?ROCK_SVG:''}</div>`}).join('')}<div class="cw-cat" id="cwCatIcon"><img src="${nextCatPose('assets/Cat_09_Walk.png')}" alt="Kucing"></div></div></div><pre class="cw-pre" id="cwPre"># susun perintah</pre><div class="cw-blocks" id="cwBlocks"></div><div class="cw-btns"><button class="btn k cw-del">⌫ Hapus</button><button class="btn go k cw-run">▶ Jalankan</button><button class="btn k cw-back">← Peta</button></div></div>`);
 /* Inject gaya kertas-potong sekali saja */
 if(!document.getElementById('cwCodingCSS')){const st=document.createElement('style');st.id='cwCodingCSS';st.textContent=`
.cw-coding{font-family:"Baloo 2",system-ui;color:#3a2b35;padding:0}
.cw-coding-head{display:flex;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap}
.cw-coding-num{background:#ffd23f;border:2.5px solid #4a3b36;border-radius:999px;padding:2px 10px;font-weight:800;font-size:14px;box-shadow:0 2px 0 #4a3b36}
.cw-coding-title{font-weight:900;font-size:18px}
.cw-coding-max{font-size:13px;opacity:.7;margin-left:auto}
.cw-grid-wrap{background:#fff8ef;border:3px solid #4a3b36;border-radius:12px;padding:6px;box-shadow:0 4px 0 #4a3b36;margin-bottom:8px;position:relative;overflow:visible}
.cw-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;position:relative}
.cw-cell{aspect-ratio:1;border:2px solid rgba(74,59,54,.2);border-radius:6px;background:#fff;display:grid;place-items:center;position:relative}
.cw-cell.cw-goal{background:#fffbe7;border-color:#ffd23f;border-width:2.5px}
.cw-cell.cw-rock{background:#e8e5f0;border-color:#8d8a96}
.cw-cat{position:absolute;top:0;left:0;width:20%;height:25%;display:grid;place-items:center;transition:left .28s cubic-bezier(.34,1.56,.64,1),top .28s cubic-bezier(.34,1.56,.64,1);pointer-events:none;z-index:2}
.cw-cat img{width:80%;height:80%;object-fit:contain;filter:drop-shadow(0 3px 0 rgba(0,0,0,.18))}
.cw-pre{background:#2d2217;color:#ffd23f;border:3px solid #4a3b36;border-radius:10px;padding:8px 12px;font-size:13px;min-height:52px;margin:0 0 8px;white-space:pre-wrap;line-height:1.5;box-shadow:0 3px 0 #4a3b36;font-family:ui-monospace,"Baloo 2",monospace}
.cw-pre .hl{background:#ffd23f22;border-radius:3px;color:#ffe07a}
.cw-blocks{display:flex;flex-wrap:wrap;gap:5px;min-height:36px;border:2.5px dashed rgba(74,59,54,.3);border-radius:10px;padding:6px 8px;margin-bottom:8px;background:#fffdf8}
.cw-block{display:inline-flex;align-items:center;gap:5px;background:#fff4d6;border:2.5px solid #4a3b36;border-radius:8px;padding:4px 9px;font-size:14px;font-weight:800;box-shadow:0 3px 0 #4a3b36;cursor:pointer;user-select:none;transition:transform .12s ease-out,box-shadow .12s ease-out}
.cw-block:active{transform:translateY(2px);box-shadow:0 1px 0 #4a3b36}
.cw-block .cw-cnt{background:#ffd23f;border-radius:999px;width:20px;height:20px;display:grid;place-items:center;font-size:12px;border:1.5px solid #4a3b36;margin-left:2px}
.cw-dir-btns{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}
.cw-btns{display:flex;gap:8px;flex-wrap:wrap}
.cw-btns .btn{flex:1;min-width:80px;font-size:15px;padding:6px 10px}
.cw-btns .cw-run{background:#2a9468;color:#fff;border-color:#1a5c42;box-shadow:0 4px 0 #1a5c42}
@media(max-width:480px){.cw-pre{font-size:11.5px;padding:6px 8px}.cw-coding-title{font-size:15px}}`;
 document.head.append(st)}
 /* Tombol arah sebagai palette blok di atas area susun */
 const dirHtml=`<div class="cw-dir-btns">${Object.entries(D).map(([dk,dv])=>`<button class="btn k cw-dir" data-d="${dk}">${dv[0]}<span style="font-size:11px;display:block;line-height:1">${dk}</span></button>`).join('')}<button class="btn k cw-loop">+1×</button></div>`;
 const blocksEl=sheet.querySelector('#cwBlocks');
 blocksEl.insertAdjacentHTML('beforebegin',dirHtml);
 const catEl=sheet.querySelector('#cwCatIcon'),pre=sheet.querySelector('#cwPre');
 const put=()=>{catEl.style.left=x*20+'%';catEl.style.top=y*25+'%'};put();
 const renderBlocks=()=>{blocksEl.innerHTML=prog.length?prog.map((p,i)=>`<div class="cw-block" data-i="${i}">${D[p.d][0]}<span>${p.d}</span>${p.n>1?`<span class="cw-cnt">${p.n}</span>`:''}</div>`).join(''):'<span style="opacity:.45;font-size:13px">blok perintah muncul di sini…</span>'};
 const renderCode=(hl=-1)=>{if(!prog.length){pre.innerHTML='# susun perintah';return}
  pre.innerHTML=prog.map((p,i)=>{const line=p.n>1?`for i in range(${p.n}):\n    kucing.${p.d}()`:` kucing.${p.d}()`;return i===hl?`<span class="hl">${line}</span>`:line}).join('\n')};
 renderBlocks();renderCode();
 window.CWDRAG?.(sheet,blocksEl,prog,max,()=>{renderBlocks();renderCode()},()=>busy);
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 /* Klik blok di area susun: hapus blok itu */
 blocksEl.addEventListener('click',e=>{const b=e.target.closest('.cw-block');if(!b||busy)return;ACT.play('tap');prog.splice(+b.dataset.i,1);renderBlocks();renderCode()});
 on('.k',async k=>{
  const tgt=sheet.querySelectorAll('.k')[k];
  /* Tombol arah */
  if(tgt&&tgt.classList.contains('cw-dir')){if(busy)return;ACT.play('tap');if(prog.length<max){prog.push({d:tgt.dataset.d,n:1});renderBlocks();renderCode()}return}
  /* +1× */
  if(tgt&&tgt.classList.contains('cw-loop')){if(busy)return;ACT.play('tap');const last=prog[prog.length-1];if(last){last.n=last.n%5+1;renderBlocks();renderCode()}return}
  /* Hapus */
  if(tgt&&tgt.classList.contains('cw-del')){if(busy)return;ACT.play('tap');prog.pop();renderBlocks();renderCode();return}
  /* Peta */
  if(tgt&&tgt.classList.contains('cw-back')){menu();return}
  /* Jalankan */
  if(tgt&&tgt.classList.contains('cw-run')){
   if(busy||!prog.length)return;
   busy=true;x=a[0];y=a[1];put();
   const runImg='assets/Cat_05_Run_Right.png',walkImg='assets/Cat_09_Walk.png';
   catEl.querySelector('img').src=runImg;
   let bad=false;
   for(let i=0;i<prog.length&&!bad;i++){renderCode(i);
    for(let j=0;j<prog[i].n;j++){const[,dx,dy]=D[prog[i].d];const nx=x+dx,ny=y+dy;
     if(nx<0||ny<0||nx>4||ny>3||rocks.some(q=>q[0]==nx&&q[1]==ny)){
      bad=true;ACT.play('bonk');
      catEl.animate([{transform:'rotate(-18deg) scale(1.1)'},{transform:'rotate(18deg)'},{transform:'rotate(0deg) scale(1)'}],{duration:400,easing:'ease-out'});
      break}
     x=nx;y=ny;put();ACT.play('boing');await wait(380)}}
   busy=false;if(!pre.isConnected)return;
   if(!bad&&x==goal[0]&&y==goal[1]){
    catEl.querySelector('img').src='assets/Cat_08_Jump_Cheer.png';
    ACT.play('yay');mark('c'+n);
    renderCode();
    pre.insertAdjacentHTML('afterend',`<div style="margin-top:8px;background:#e6f9f0;border:2.5px solid #2a9468;border-radius:10px;padding:8px 12px;font-weight:700;font-size:14px;color:#1a5c42;box-shadow:0 3px 0 #1a5c42"><svg viewBox="0 0 20 20" width="16" height="16" style="vertical-align:middle;margin-right:4px"><path d="M3 10l5 5 9-9" stroke="#2a9468" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>${idea}</div><button class="btn go nx" style="margin-top:8px;width:100%">Lanjut ${n<3?'→':'✓'}</button>`);
    sheet.querySelector('.nx').onclick=()=>n<3?coding(n+1):menu()
   }else if(!bad){catEl.querySelector('img').src=walkImg;pre.insertAdjacentHTML('afterend',`<div style="margin-top:8px;background:#fff4d6;border:2.5px solid #4a3b36;border-radius:10px;padding:8px 12px;font-size:13px;color:#3a2b35">Belum sampai ikan — coba rute lain!</div>`)
   }else{catEl.querySelector('img').src=walkImg;pre.insertAdjacentHTML('afterend',`<div style="margin-top:8px;background:#fff0ee;border:2.5px solid #e5484d;border-radius:10px;padding:8px 12px;font-size:13px;color:#3a2b35">Nabrak! Perbaiki jalurnya.</div>`)}
}else{cat.src='assets/Cat_09_Walk.png';pre.textContent+='\n# belum sampai ikan, perbaiki (debug)'}})
}
home.onclick=menu;
/* Ketukan saat mini-game selesai -> buka kartu pelajaran (bukan lompat adegan),
   jadi jalur "demo -> pelajaran -> lanjut" selalu ketemu. */
window.CWShowLesson=()=>{if(!seen&&item&&ACT.s&&ACT.s.p=='done'){seen=true;lesson();return true}return false};
setInterval(()=>{if(!seen&&item&&mn.style.display=='none'&&ACT.s&&ACT.s.p=='done'&&ACT.s.t>1.5){seen=true;lesson()}},100);
menu();
const challenge=new URLSearchParams(location.search).get('challenge');
if(challenge){const[level,rawIndex]=challenge.split(':'),idx=Number(rawIndex);if(DB[level]&&Number.isInteger(idx)&&idx>=0&&idx<DB[level].length){tab=level;pg=Math.floor(idx/menuPageSize());menu();if(!lockedGi(idx))start(idx)}}
})();
const h=window.TAB||location.hash.slice(1);if(h){const b=()=>{document.querySelectorAll('.tabs button').forEach(x=>(((x.dataset.tab||'').toUpperCase()===String(h).toUpperCase())||x.textContent.includes(h))&&x.click())};addEventListener('load',b)}

/* Gaya teks in-game: tanpa kotak, hanya huruf bergaris tepi krem (seperti persen di game). */
{const st=document.createElement('style'),S='html body #sheet#sheet',M='html body #mn#mn';
st.textContent=`
${S}{background:transparent!important;place-items:start center!important;overflow:auto}
${S} *,${M} button,${M} button *{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important}
${S} *,${M} button,${M} button *{color:#3a2b35!important;font-family:"Baloo 2",system-ui,sans-serif!important;font-weight:800!important;-webkit-text-stroke:5px #fff4d6;paint-order:stroke fill;text-shadow:none!important}
${S} .card{width:min(680px,100%);text-align:center;padding:4px!important;max-height:none!important}
${S} p{font-size:17px;line-height:1.3;margin:5px 0!important}
${S} h2{font-size:25px;margin:4px 0!important}
${S} .f,${S} .f *{color:#b5480a!important;font-size:24px!important}
${S} .btn{font-size:23px!important;color:#111111!important;padding:6px 14px!important}
${S} .row{justify-content:center;gap:12px;flex-wrap:wrap}
${S} .btn:hover,${S} .btn:focus-visible,${M} button:focus-visible{text-decoration:underline;text-underline-offset:6px}`;
document.head.append(st)}

/* Balon awan: semua teks layar jadi dialog kucing. */
{const C=[];for(let x=60;x<=540;x+=80)C.push([x,55,50],[x,345,50]);for(let y=130;y<=270;y+=70)C.push([50,y,48],[550,y,48]);
const g=(a)=>C.map(([x,y,r])=>`<circle cx='${x}' cy='${y}' r='${r}' ${a}/>`).join('')+`<rect x='50' y='55' width='500' height='290' ${a}/>`;
const u=`data:image/svg+xml,`+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-8 -8 616 416' preserveAspectRatio='none'><g stroke='#5a4652' stroke-width='10' fill='#fffaf0'>${g('')}</g><g fill='#fffaf0'>${g('')}</g></svg>`);
const st=document.createElement('style'),S='html body #sheet#sheet';
st.textContent=`${S}{background:transparent!important;backdrop-filter:none!important}
${S} .card{position:fixed;inset:0;width:auto;max-width:none!important;animation:none!important;transform:none!important;cursor:pointer}
${S} .card>.awan{position:absolute;width:min(440px,94vw);padding:16px 20px!important;background:#fffaf0!important;border:0!important;border-radius:0!important;box-shadow:none!important;box-sizing:border-box;animation:awanPop .5s ease-out both}
${S} .awan *{-webkit-text-stroke:0;animation:none!important}
${S} .awan .row{display:flex;flex-direction:column;gap:6px;margin-top:8px}
${S} .awan .row .btn{width:100%;font-size:19px!important;line-height:1.25;white-space:normal;padding:6px!important;margin:0!important}
${S} .grid i{border:0!important;border-radius:0!important}
${S} .card>.awan{width:min(340px,94vw)!important;min-height:210px;padding:86px 34px 22px!important;background:url(assets/popup_kucing.png) center/110% 110% no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;display:flex;flex-direction:column;justify-content:center}
${S} .card>.awan::before{display:none!important}
${S} .card>.awan::after{content:attr(data-judul);position:absolute;left:50%;transform:translateX(-50%);top:-22px;right:auto;bottom:auto;width:auto;height:auto;rotate:none;padding:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#2f7a1e!important;font:900 20px "Baloo 2",system-ui;text-transform:uppercase;-webkit-text-stroke:5px #fffaf0;paint-order:stroke fill;text-shadow:none;white-space:nowrap}
${S} .awan *{color:#4a3b36!important;text-shadow:0 1px 0 #fff8e6!important}
${S} .awan h2,${S} .awan p{font-size:18px!important;text-align:left}
${S} .awan h2 .ic{width:40px!important;height:40px!important;vertical-align:middle}
${S} .awan .f{text-align:left;font-size:23px!important}
${S} .awan .row .btn{width:auto!important;align-self:center;max-width:100%;background:none!important;color:#8a4b00!important;text-shadow:0 1px 0 #fff8e6!important;border:0!important;border-radius:0!important;box-shadow:none!important;filter:none!important;font-size:17px!important;margin:8px 4px 0!important;padding:6px 14px!important;cursor:pointer}
${S} .awan .row .btn::before,${S} .awan .row .btn::after{display:none!important}
${S} .card>.awan{width:min(300px,92vw);min-height:180px;padding:72px 28px 16px!important}
${S} .card>.awan::before{display:none!important}
${S} .awan h2,${S} .awan p{font-size:15.5px!important;min-height:50px;margin:0!important}
${S} .awan .f{font-size:19px!important}
${S} .awan .row .btn{font-size:15.5px!important;padding:5px 12px!important;margin-top:5px!important}
${S} .awan .row .skipdemo{font-size:14px!important;color:#7a6a58!important;margin-top:16px!important;padding:6px 10px!important}
@keyframes awanPop{from{opacity:0;translate:0 12px}}`;
	document.head.append(st)}

	/* Lesson card: modal center, compact, tanpa scroll untuk isi singkat. */
	{const st=document.createElement('style');st.textContent=`
	 html body #sheet#sheet{place-items:center!important;padding:12px!important;overflow:hidden!important}
	 html body #sheet#sheet .card{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;padding:0!important;display:block!important;overflow:hidden!important;pointer-events:none!important}
	 html body #sheet#sheet .card>.awan{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:min(680px,96vw)!important;min-height:0!important;height:auto!important;max-height:none!important;overflow:visible!important;padding:clamp(52px,12vh,76px) clamp(20px,6vw,42px) 24px!important;background-size:100% 100%!important;box-sizing:border-box!important;pointer-events:auto!important}
	 html body #sheet#sheet .awan h2,html body #sheet#sheet .awan p{font-size:clamp(13px,2.1vw,16px)!important;line-height:1.18!important;min-height:0!important;margin:2px 0!important;text-align:center!important}
	 html body #sheet#sheet .awan .f{font-size:clamp(15px,2.4vw,19px)!important;line-height:1.15!important;margin:3px 0!important}
	 html body #sheet#sheet .awan .row{gap:4px!important;margin-top:5px!important;flex-direction:row!important;justify-content:center!important;flex-wrap:nowrap!important}
	 html body #sheet#sheet .awan .row .btn{font-size:clamp(14px,2.4vw,17px)!important;padding:4px 10px!important;margin:0!important;white-space:nowrap!important}
	 @media(max-height:520px){html body #sheet#sheet .card>.awan{padding-top:48px!important;padding-bottom:16px!important}html body #sheet#sheet .awan h2,html body #sheet#sheet .awan p{font-size:14px!important;line-height:1.15!important}}
	 `;document.head.append(st)}

	/* Dialog ala game: satu kalimat per ketukan, diketik, selalu center viewport. */
	{let timer;const rePlace=()=>{const a=document.querySelector('#sheet .awan');if(!a||!a.dataset.ok)return;const w=a.offsetWidth,h=a.offsetHeight;if(!w)return;a.style.left='50%';a.style.top='50%';a.style.transform='translate(-50%,-50%)'};addEventListener('resize',rePlace);addEventListener('orientationchange',()=>setTimeout(rePlace,120));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(rePlace);addEventListener('load',rePlace);
new MutationObserver(()=>{const card=sheet.querySelector('.card'),aw=card&&card.querySelector('.awan');if(!aw||aw.dataset.ok)return;aw.dataset.ok=1;clearInterval(timer);
 const row=aw.querySelector('.row');
 const h=aw.querySelector('h2');if(h){const t=h.textContent.trim();if(t.startsWith('Tebak dulu:')){aw.dataset.judul='Tebak dulu';h.textContent=t.slice(11).trim()}else{aw.dataset.judul=t;h.remove()}}
 const box=aw.querySelector('.awan-in')||aw;
 const lines=aw.querySelector('.grid')?[]:[...box.children].filter(e=>e.matches('h2,p,.f')).flatMap(e=>{const t=e.matches('p')&&e.textContent.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g);if(!t||e.textContent.length<90)return[e];const out=t.map(x=>{const n=document.createElement('p');n.textContent=x.trim();e.before(n);return n});e.remove();return out});let i=0,full='';
	 const place=()=>{const c=window.CATPOS||{x:innerWidth/2,top:innerHeight*.5},w=aw.offsetWidth,h=aw.offsetHeight,l=Math.max(6,Math.min(innerWidth-w-6,c.x-w/2));
	  aw.style.left='50%';aw.style.top='50%';aw.style.transform='translate(-50%,-50%)';aw.style.setProperty('--t',Math.max(30,Math.min(w-46,c.x-l-9))+'px')};
 const show=()=>{lines.forEach((e,k)=>e.style.display=k==i?'':'none');const e=lines[i];full=e.textContent.trim();let n=0;e.textContent='';if(row)row.style.display='none';
  clearInterval(timer);timer=setInterval(()=>{e.textContent=full.slice(0,++n);place();if(n>=full.length)done()},24)};
 const done=()=>{clearInterval(timer);timer=0;lines[i].textContent=full;if(row&&i==lines.length-1)row.style.display='';place()};
 card.addEventListener('click',e=>{if(e.target.closest('button')||!lines.length)return;if(timer)done();else if(i<lines.length-1){i++;show()}});
 lines.length?show():place()}).observe(sheet,{childList:true})}


/* Popup hit targets + transisi tirai kertas saat masuk game. */
(()=>{
 const st=document.createElement('style');
 st.textContent=`
 html body #sheet#sheet .card>.ehasil{pointer-events:auto!important;position:relative!important;width:min(620px,96vw,calc(92dvh * 1.231))!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;overflow:visible!important;box-sizing:border-box!important;padding:clamp(74px,12vh,104px) clamp(22px,9%,64px) 28px!important;background-size:100% 100%!important}
 html body #sheet#sheet#sheet#sheet .ehasil .isiteks{width:100%!important;max-height:none!important;min-height:0!important;height:auto!important;overflow:visible!important;overflow-y:visible!important;scrollbar-width:none!important}
 html body #sheet#sheet#sheet#sheet .ehasil .isiteks::-webkit-scrollbar{display:none!important}
 html body #sheet#sheet#sheet#sheet .ehasil .x{pointer-events:auto!important;z-index:30!important;right:13%!important;top:3%!important;width:clamp(34px,5vw,44px)!important;height:clamp(34px,5vw,44px)!important;display:grid!important;place-items:center!important;padding:0!important;border-radius:50%!important;background:linear-gradient(180deg,#51d5ff,#168ec9)!important;border:3px solid #fff7df!important;box-shadow:0 4px 0 #0872a8!important;color:#fff!important;-webkit-text-stroke:0!important;font:900 25px/1 system-ui!important;text-shadow:0 1px 2px #07547c!important;cursor:pointer!important;touch-action:manipulation!important}
 #gameReveal{position:fixed;inset:0;z-index:9998;display:none;overflow:hidden;pointer-events:none;background:transparent}
 #gameReveal.is-on{display:block;pointer-events:auto}
 #gameReveal .reveal-bg,#gameReveal .reveal-cats,#gameReveal .reveal-center{display:none!important}

 /* ── Tirai dua lapis ── */
 #gameReveal .cw-curtain{position:absolute;top:0;right:0;height:100%;will-change:transform;contain:strict}
 /* back: lebar penuh + overshoot sisi kiri agar tidak ada gap di mobile */
 #gameReveal .cw-curtain.back{
  width:calc(100% + 200px);
  background:#8fd8ff;
  transform:translateX(calc(100% + 90px));
  transition:transform .38s cubic-bezier(.62,-.12,.22,1.16) .05s}
 #gameReveal .cw-curtain.front{
  width:calc(100% + 100px);
  background:#22a7ec;
  transform:translateX(calc(100% + 14px));
  transition:transform .38s cubic-bezier(.62,-.12,.22,1.28)}

 /* Tepi gelembung — ukuran responsif pakai vmin agar serasi di semua layar */
 #gameReveal .cw-curtain.front:before,
 #gameReveal .cw-curtain.back:before{
  content:'';position:absolute;top:-1px;
  height:calc(100% + 2px);
  width:clamp(36px,6vmin,56px);
  background-repeat:repeat-y;
  background-size:100% clamp(36px,6vmin,56px)}
 #gameReveal .cw-curtain.front:before{
  left:calc(-1 * clamp(36px,6vmin,56px) + 2px);
  background-image:radial-gradient(circle at 50% 50%,
   #fff calc(clamp(36px,6vmin,56px)/2 - 2px),
   transparent clamp(36px,6vmin,56px)/2)}
 #gameReveal .cw-curtain.front:after{
  content:'';position:absolute;
  right:calc(-1 * clamp(36px,6vmin,56px) + 2px);
  top:-1px;height:calc(100% + 2px);
  width:clamp(36px,6vmin,56px);
  background-repeat:repeat-y;
  background-size:100% clamp(36px,6vmin,56px);
  background-image:radial-gradient(circle at 50% 50%,
   #fff calc(clamp(36px,6vmin,56px)/2 - 2px),
   transparent clamp(36px,6vmin,56px)/2)}
 #gameReveal .cw-curtain.back:before{
  left:calc(-1 * clamp(36px,6vmin,56px) + 2px);
  background-image:radial-gradient(circle at 50% 50%,
   #cfeeff calc(clamp(36px,6vmin,56px)/2 - 2px),
   transparent clamp(36px,6vmin,56px)/2)}

 /* State classes */
 #gameReveal.cw-cover .cw-curtain.front,
 #gameReveal.cw-cover .cw-curtain.back{transform:translateX(0)}
 #gameReveal.cw-exit .cw-curtain.front{transform:translateX(calc(-100% - 14px));transition-timing-function:cubic-bezier(.5,0,.72,.32);transition-duration:.36s}
 #gameReveal.cw-exit .cw-curtain.back{transform:translateX(calc(-100% - 90px));transition-timing-function:cubic-bezier(.5,0,.72,.32);transition-duration:.36s;transition-delay:.04s}
 /* Anticipation peek sebelum masuk */
 #gameReveal.cw-wind .cw-curtain.front{transform:translateX(calc(100% - 42px));transition-duration:.14s;transition-timing-function:cubic-bezier(.2,0,.4,1)}
 #gameReveal.cw-wind .cw-curtain.back{transform:translateX(calc(100% - 10px));transition-duration:.14s;transition-timing-function:cubic-bezier(.2,0,.4,1);transition-delay:.02s}
 #gameReveal.cw-slam .cw-curtain.front{animation:cwSlam .4s ease-out both}
 @keyframes cwSlam{0%{rotate:-.8deg;translate:0 2px}40%{rotate:.5deg}70%{rotate:-.2deg}100%{rotate:0deg;translate:0 0}}
 #gameReveal.cw-swap .cw-star{animation-duration:.34s}

 /* Hill + dekorasi — ukuran responsif */
 #gameReveal .cw-hill{
  position:absolute;left:0;right:0;bottom:0;
  height:clamp(40px,8vmin,70px);
  background:#1283c8}
 #gameReveal .cw-hill:before{
  content:'';position:absolute;left:0;right:0;
  top:calc(-1 * clamp(16px,3.2vmin,28px));
  height:clamp(16px,3.2vmin,28px);
  background-image:radial-gradient(circle at 50% 50%,
   #1283c8 calc(50% - 1px),transparent 50%);
  background-size:clamp(32px,6.4vmin,56px) clamp(16px,3.2vmin,28px);
  background-repeat:repeat-x}

 /* Awan — fluid, tidak fixed px */
 #gameReveal .cw-cloud{position:absolute;background:#fff;border-radius:999px}
 #gameReveal .cw-cloud:before{content:'';position:absolute;left:18%;top:-45%;width:52%;height:110%;background:#fff;border-radius:50%}

 /* Kucing — clamp lebih lebar agar terlihat di layar kecil */
 #gameReveal .cw-cat{
  position:absolute;
  bottom:clamp(28px,8vmin,56px);
  left:clamp(48px,8vw,96px);
  width:clamp(72px,16vmin,130px);
  height:auto;
  object-fit:contain;
  transform:scaleX(-1) rotate(-3deg);
  transform-origin:50% 92%;
  filter:drop-shadow(3px 5px 0 rgba(3,60,100,.35));
  animation:cwBob .18s ease-in-out infinite alternate}
 @keyframes cwBob{from{margin-bottom:0;scale:1.06 .88}to{margin-bottom:clamp(4px,1.2vmin,9px);scale:.95 1.07}}
 #gameReveal.cw-swap .cw-cat{
  left:auto;
  right:clamp(-4px,0px,4px);
  transform:scaleX(1) rotate(-5deg);
  animation:cwLeap .5s ease-out both}
 @keyframes cwLeap{0%{margin-bottom:0;scale:1.3 .66}20%{margin-bottom:4px;scale:1.12 .84}44%{margin-bottom:clamp(28px,8vmin,48px);scale:.84 1.22}66%{margin-bottom:6px;scale:1.1 .9}82%{margin-bottom:clamp(14px,4vmin,22px);scale:.97 1.04}100%{margin-bottom:clamp(8px,2vmin,14px);scale:1 1}}

 /* Bintang */
 #gameReveal .cw-star{
  position:absolute;
  width:clamp(14px,3vmin,22px);
  height:clamp(14px,3vmin,22px);
  clip-path:polygon(50% 0,63% 37%,100% 50%,63% 63%,50% 100%,37% 63%,0 50%,37% 37%);
  animation:cwTwinkle .66s ease-in-out infinite alternate}
 @keyframes cwTwinkle{from{scale:.35;rotate:0deg;opacity:.3}to{scale:1.12;rotate:70deg;opacity:1}}

 @media(prefers-reduced-motion:reduce){
  #gameReveal .cw-curtain{transition-duration:.1s!important}
  #gameReveal .cw-cat,#gameReveal .cw-star{animation:none!important}}
 `;document.head.append(st);
 /* Transisi masuk game ala mobile-game anak dengan juice gaya Unity (anticipation peek, slam overshoot + rotate settle, squash-stretch kucing, punch elastis layar tujuan): tirai kertas menyapu layar,
    kucing lari di tepi depan tirai (seperti menyeretnya), lalu melompat ke tepi belakang
    saat layar diganti di balik tirai yang tertutup penuh — setelah itu tirai lanjut
    menyapu keluar searah (tanpa fade, tanpa putaran, tanpa medali tengah).
    Layar tujuan ikut "mendarat": container game pop membal sekali memakai properti
    scale/translate WAAPI (tidak mengutak-atik transform layout). */
 const CW_RUN='Cat_Transparent_GIFs_All20/Cat_14_Dash_Dust.gif',CW_JUMP='Cat_Transparent_GIFs_All20/Cat_02_Dolphin_Leap.gif',CW_WALK='assets/Cat_09_Walk.png',CW_RUN_PNG='assets/Cat_05_Run_Right.png',CW_JUMP_PNG='assets/Cat_08_Jump_Cheer.png';const _cwDashGif=new Image(),_cwLeapGif=new Image();_cwDashGif.decoding='async';_cwLeapGif.decoding='async';try{_cwDashGif.fetchPriority='low';_cwLeapGif.fetchPriority='low'}catch(e){}_cwDashGif.src=CW_RUN;_cwLeapGif.src=CW_JUMP;const _cwGifOk=im=>im&&im.complete&&im.naturalWidth>0;
 [CW_WALK,CW_RUN_PNG,CW_JUMP_PNG].forEach(x=>{const im=new Image();im.src=x});
 const cwSfx=n=>{try{if(window.ACT&&ACT.play)ACT.play(n)}catch(e){}};
 const cwPopIn=()=>{
  const anim=(el,kf,opt)=>{try{el&&el.animate&&el.animate(kf,opt)}catch(e){}};
  anim(document.getElementById('game'),[{scale:'1.12',translate:'18px 0',rotate:'-.4deg'},{scale:'.965',translate:'0 0',rotate:'.25deg',offset:.45},{scale:'1.03',translate:'0 0',rotate:'-.12deg',offset:.68},{scale:'.995',translate:'0 0',rotate:'0deg',offset:.85},{scale:'1',translate:'0 0',rotate:'0deg'}],{duration:520,easing:'ease-out'});
  anim(document.getElementById('home'),[{scale:'.5'},{scale:'1.22',offset:.55},{scale:'.94',offset:.75},{scale:'1.05',offset:.88},{scale:'1'}],{duration:480,delay:90,easing:'ease-out'})};
 window.CWGameReveal=(sw,done)=>{const el=document.getElementById('gameReveal');if(!el){if(sw)try{sw()}catch(e){}return}
  if(el._busy){if(sw)try{sw()}catch(e){}return}
  if(!el.dataset.cwBuilt){el.dataset.cwBuilt='1';
   const mk=(c,html)=>{const d=document.createElement('div');d.className=c;d.innerHTML=html;el.append(d);return d};
   mk('cw-curtain back','');
   const starCols=['#ffd23f','#ffffff','#ff8fb3','#ffd23f','#ffffff'];
   const star=(side,t,i)=>`<span class="cw-star" style="${side<0?'left:-32px':'right:-28px'};top:${t}%;background:${starCols[i%5]};animation-delay:${(i*.13+(i%3)*.07).toFixed(2)}s;transform:scale(${.8+(i%3)*.22})"></span>`;
   const front=mk('cw-curtain front',
    '<div class="cw-hill"></div>'+
    '<div class="cw-cloud" style="left:50%;top:10%;width:clamp(80px,16vw,140px);height:clamp(22px,4.5vw,40px)"></div>'+
    '<div class="cw-cloud" style="left:72%;top:28%;width:clamp(60px,12vw,100px);height:clamp(18px,3.5vw,30px)"></div>'+
    '<div class="cw-cloud" style="left:58%;top:56%;width:clamp(70px,14vw,120px);height:clamp(20px,4vw,34px)"></div>'+
    [8,22,38,55,71,86].map((t,i)=>star(-1,t,i)).join('')+[14,31,49,66,82].map((t,i)=>star(1,t,i+2)).join('')+
    `<img class="cw-cat" src="${CW_RUN_PNG}" alt="">`);
   el._cat=front.querySelector('.cw-cat');
  }
  const cat=el._cat,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){if(sw)try{sw()}catch(e){}cwPopIn();if(done)done();return}
  el._busy=true;
  el.classList.remove('cw-cover','cw-exit','cw-swap','cw-wind','cw-slam');el.classList.add('is-on');
   if(cat)cat.src=_cwGifOk(_cwDashGif)?CW_RUN:CW_RUN_PNG;
   void el.offsetWidth;
   requestAnimationFrame(()=>el.classList.add('cw-wind'));
   const T1=570;
   setTimeout(()=>{el.classList.remove('cw-wind');el.classList.add('cw-cover');cwSfx('whoosh')},200);
   setTimeout(()=>el.classList.add('cw-slam'),T1-70);
   setTimeout(()=>{try{if(sw)sw()}catch(e){}
    if(cat)cat.src=_cwGifOk(_cwLeapGif)?CW_JUMP:CW_JUMP_PNG;el.classList.add('cw-swap');cwSfx('jump')},T1);
   setTimeout(()=>{el.classList.add('cw-exit');setTimeout(cwPopIn,150)},T1+80);
   setTimeout(()=>{el.classList.remove('is-on','cw-cover','cw-exit','cw-swap','cw-wind','cw-slam');el._busy=false;if(done)done()},T1+80+470);
 };
})();
