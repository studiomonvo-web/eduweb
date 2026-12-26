/* CWBGS: 20 ilustrasi latar "Backgrounds Set 2" (WebP 1920x1080 di assets/bg2/).
   Dipakai sebagai latar kanvas game (action.js + mechanics50.js) dan pilihan latar editor coding.
   Latar dipilih deterministik per eksperimen dari tema teks/judulnya, fallback bergilir agar
   ke-20 latar terpakai merata. Ringan: total ~1,8 MB. */
window.CWBGS=[
 {id:'christmas_village',name:'Desa Natal Bersalju',tags:'salju natal dingin musim dingin malam lampu'},
 {id:'classroom_morning',name:'Kelas Pagi',indoor:1,tags:'kelas sekolah belajar papan tulis guru geometri'},
 {id:'glowing_mushroom_forest',name:'Hutan Jamur Bercahaya',tags:'jamur hutan malam bercahaya'},
 {id:'haunted_mansion',name:'Rumah Tua Berhantu',tags:'hantu malam halloween labu menyeramkan'},
 {id:'ice_cave_crystals',name:'Gua Kristal Es',tags:'es dingin kristal gua beku'},
 {id:'jungle_waterfall',name:'Air Terjun Hutan',tags:'hutan air terjun sungai tropis'},
 {id:'kitchen_morning',name:'Dapur Pagi',indoor:1,tags:'dapur makan masak kompor makanan'},
 {id:'lavender_fields',name:'Ladang Lavender',tags:'bunga ladang tanaman kebun taman'},
 {id:'library_interior',name:'Perpustakaan',indoor:1,tags:'buku baca perpustakaan cerita kertas'},
 {id:'lighthouse_storm',name:'Mercusuar Badai',tags:'badai petir hujan laut ombak'},
 {id:'neon_lantern_alley',name:'Gang Lentera Neon',tags:'kota neon lampu listrik malam senja'},
 {id:'northern_lights_cabin',name:'Kabin Aurora',tags:'salju aurora kutub utara malam bintang'},
 {id:'oasis_night',name:'Oasis Malam',tags:'gurun oasis malam bulan bintang'},
 {id:'pagoda_misty_peaks',name:'Puncak Pagoda Berkabut',tags:'gunung kabut puncak tinggi mendaki'},
 {id:'pirate_cove',name:'Teluk Bajak Laut',tags:'kapal laut pantai pulau perahu bajak laut'},
 {id:'rice_terraces',name:'Sawah Bertingkat',tags:'sawah desa hijau panen kincir air'},
 {id:'savanna_sunset',name:'Savana Senja',tags:'savana gajah senja panas afrika'},
 {id:'train_station_dusk',name:'Stasiun Kereta Senja',tags:'kereta stasiun rel peron senja'},
 {id:'treehouse_forest',name:'Rumah Pohon',tags:'pohon hutan ayunan panjat rumah pohon'},
 {id:'volcano_island',name:'Pulau Gunung Berapi',tags:'gunung berapi lava api panas pulau'}
];
(()=>{
const byId={}; (window.CWBGS||[]).forEach(b=>{byId[b.id]=b});
const has=id=>!id||!byId[id]?null:byId[id];
const _im={};
/* Muat (sekali) gambar latar; null bila id tidak dikenal. */
window.CWBGIM=id=>{if(!has(id))return null;if(_im[id])return _im[id];const im=new Image();im.decoding='async';im.src='assets/bg2/'+id+'.webp';_im[id]=im;return im};
window.CWBGINDOOR=id=>{const b=has(id);return !!(b&&b.indoor)};
/* Aturan tema -> daftar latar. Prioritas atas ke bawah; yg cocok dipilih bergilir dari idx. */
const RULES=[
 [/jamur|fungi|mushroom|spora/,['lavender_fields','jungle_waterfall','treehouse_forest']],
 [/hantu|halloween|menyeramkan/,['haunted_mansion']],
 [/badai|petir|kilat|angin kencang|ombak|gelombang laut/,['lighthouse_storm','haunted_mansion','pirate_cove']],
 [/salju|kereta luncur|longsor|membeku|beku|kristal es|es batu|es krim|mencair|meleleh|leleh|dingin/,['ice_cave_crystals','christmas_village','northern_lights_cabin']],
 [/kereta|rel kereta|stasiun|peron|gerobak/,['train_station_dusk','neon_lantern_alley']],
 [/kapal|perahu|layar|pelampung|pantai|teluk|kepulauan|pulau|sungai|air terjun|baskom/,['pirate_cove','jungle_waterfall','rice_terraces']],
 [/gunung berapi|vulkan|lava|letusan|magma/,['volcano_island']],
 [/gajah|savana|jerapah|singa|unta|gurun|oasis|matahari terbenam|senja/,['savanna_sunset','oasis_night','rice_terraces']],
 [/teropong|bulan|bintang|tata surya|angkasa|astronomi|roket|antariksa/,['oasis_night','northern_lights_cabin','neon_lantern_alley']],
 [/ubi|soda|makan|minum|masak|dapur|kompor|oven|gelas|piring|apel|wortel|buah/,['kitchen_morning','classroom_morning','lavender_fields']],
 [/buku|kertas|perpustakaan|membaca|cerita|huruf|kata|mengeja|menulis|ejaan|dongeng/,['library_interior','classroom_morning']],
 [/listrik|stopkontak|baterai|lampu|senter|magnet|kabel|alarm|weker/,['neon_lantern_alley','train_station_dusk','haunted_mansion']],
 [/geometri|lingkaran|segitiga|persegi|segi lima|segi enam|segi delapan|belah ketupat|sudut|prisma|bangun/,['classroom_morning','library_interior','lavender_fields']],
 [/tanaman|bunga|kebun|taman|daun|pupuk|siram|sabun|gelembung|balon|karet gelang/,['lavender_fields','treehouse_forest','jungle_waterfall']],
 [/terbang|pesawat|layang|parasut|balon udara|roket air|terjun/,['pagoda_misty_peaks','northern_lights_cabin','lavender_fields','oasis_night']],
 [/angin|kincir|kipas|jemur|sepeda|helm|skateboard|roda|lomba|balap|lari/,['treehouse_forest','rice_terraces','lavender_fields','train_station_dusk']],
 [/tangga|panjat|pohon|ayunan|jungkat|jungkit|chairlift|bianglala|bukit|puncak|mendaki|gunung/,['treehouse_forest','pagoda_misty_peaks','rice_terraces']],
 [/lilin|bakar|nyala|api\b|panas/,['volcano_island','kitchen_morning','haunted_mansion']],
 [/malam|gelap|sunyi/,['oasis_night','northern_lights_cabin','neon_lantern_alley','haunted_mansion']],
 [/kelas|sekolah|belajar|guru|ujian|tugas/,['classroom_morning','library_interior']]
];
/* Fallback bergilir: semua 20 latar kebagian walau teks tidak cocok aturan mana pun. */
const OUT=['lavender_fields','rice_terraces','treehouse_forest','pagoda_misty_peaks','jungle_waterfall','pirate_cove','savanna_sunset','christmas_village','northern_lights_cabin','oasis_night','volcano_island','train_station_dusk','neon_lantern_alley','haunted_mansion','lighthouse_storm','ice_cave_crystals','classroom_morning','kitchen_morning','library_interior'];
window.CWBGPICK=(key,idx,txt)=>{const s=((key||'')+' '+(txt||'')).toLowerCase();let h=0;for(let i=0;i<s.length;i++)h+=s.charCodeAt(i);const n=Math.abs(idx|0)+h;
 for(const [re,list] of RULES){if(re.test(s))return list[n%list.length]}
 return OUT[n%OUT.length]};
const ALL2=['christmas_village', 'classroom_morning', 'haunted_mansion', 'ice_cave_crystals', 'jungle_waterfall', 'kitchen_morning', 'lavender_fields', 'library_interior', 'lighthouse_storm', 'neon_lantern_alley', 'northern_lights_cabin', 'oasis_night', 'pagoda_misty_peaks', 'pirate_cove', 'rice_terraces', 'savanna_sunset', 'train_station_dusk', 'treehouse_forest', 'volcano_island'];
/* Gambar latar menutup penuh kanvas (object-fit: cover). */
window.CWBGCOVER=(ctx,im,W,H,fy)=>{
 if(!im||!im.complete||!im.naturalWidth)return false;
 const iw=im.naturalWidth,ih=im.naturalHeight,sc=Math.max(W/iw,H/ih),sw=W/sc,sh=H/sc;
 const sx=(iw-sw)/2,sy=(ih-sh)*(fy==null?.5:fy);
 ctx.drawImage(im,sx,sy,sw,sh,0,0,W,H);return true;
};
/* Panggung baca: veil kertas hangat + lantai lembut di garis tanah G agar kucing/benda menonjol. */
window.CWBGSTAGE=(ctx,W,H,G)=>{
 ctx.save();
 ctx.fillStyle='rgba(255,246,228,.10)';ctx.fillRect(0,0,W,H);
 let g=ctx.createLinearGradient(0,G-110,0,G+4);
 g.addColorStop(0,'rgba(46,34,58,0)');g.addColorStop(1,'rgba(46,34,58,.24)');
 ctx.fillStyle=g;ctx.fillRect(0,G-110,W,114);
 g=ctx.createLinearGradient(0,G,0,H);
 g.addColorStop(0,'rgba(70,52,80,.34)');g.addColorStop(.55,'rgba(70,52,80,.16)');g.addColorStop(1,'rgba(70,52,80,.30)');
 ctx.fillStyle=g;ctx.fillRect(0,G,W,H-G);
 ctx.restore();
};
})();
