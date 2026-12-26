/* Edisi Spesial — game eksperimen khusus untuk penonton yang sudah traktir di Trakteer.
   Bentuk payload sama dengan CW500/CW50: dipasang ke DB.SPECIAL di menu.js dan
   dijalankan lewat CWpick (payload [9]) memakai mesin canvas yang sama (action.js + mechanics50.js),
   jadi gaya visualnya tetap eksperimen kertas-potong: kucing, latar adegan, bar, kartu ilmu. */
(()=>{
const Sarr=(typeof S!=='undefined'&&Array.isArray(S))?S:[];
const PAL=['#ef476f','#ffd23f','#4dd0e1','#7fd6a5','#b39ddb','#ff9f68','#ff8fa8','#45b36b'];
/* Adegan yang mendahului CWpick (FORCE_GAME / tap / demo / adegan khusus) tidak dipakai. */
const FORBIDDEN=new Set([0,1,2,3,4,5,7,8,10,11,64,65,70,71,72,73,76,77,78,80]);
const pool=Sarr.map((s,i)=>i).filter(i=>Sarr[i]&&!Sarr[i].end&&!Sarr[i].tap&&!Sarr[i].demo&&!FORBIDDEN.has(i));
const usedScenes=new Set();
const sceneOf=(re,k)=>{
 const pick=pool.find(i=>re.test(String(Sarr[i].cap||''))&&!usedScenes.has(i))
  ??pool.find(i=>!usedScenes.has(i))
  ??pool.find(i=>re.test(String(Sarr[i].cap||'')))
  ??pool[0]??0;
 usedScenes.add(pick);return pick};

const RAW=[
 {id:'sp01',title:'Lompatan Roket',g:'cw01',o:'roket',sceneRe:/roket/,
  q:'Saat roket mainan meluncur melompat, gerak mendatar dan gerak tegaknya bagaimana?',
  a:'Bebas satu sama lain',w:'Selalu saling menyalip',
  sj:'x = v · t dan y = ½ · g · t²',
  i:'Gerak mendatar berjalan dengan kecepatan tetap, sedangkan gerak tegak dipercepat gravitasi. Keduanya dihitung terpisah.',
  c:'Dilempar mendatar dari ketinggian yang sama, bola cepat dan bola pelan mendarat bersamaan.',
  s:'Roket hanya diluncurkan di lapangan luas, jauh dari wajah orang.'},
 {id:'sp02',title:'Hujan Meteor',g:'cw02',o:'meteor',bg:'#141b30',sceneRe:/hujan|petir|bintang|bulan|malam|langit/,
  q:'Meteor yang bergerak lebih cepat akan tiba di tujuan dalam waktu…',
  a:'Lebih singkat',w:'Selalu lebih lama',
  sj:'t = s / v',
  i:'Waktu tempuh berbanding terbalik dengan kecepatan. Makin cepat benda bergerak, makin sedikit waktu yang dibutuhkan.',
  c:'Jarak 60 m dengan kecepatan 20 m/s butuh 3 detik.',
  s:'Simulasi ini aman; meteor sungguhan hanya diamati dari jauh oleh astronom.'},
 {id:'sp03',title:'Misi Cincin Udara',g:'cw03',o:'pesawat kertas',sceneRe:/pesawat|layang/,
  q:'Agar pesawat kertas tetap melayang melewati cincin, sayapnya harus menghasilkan…',
  a:'Gaya angkat yang cukup',w:'Gaya magnet yang kuat',
  sj:'F angkat ≈ ½ · ρ · v² · A · C_L',
  i:'Sayap membelokkan udara ke bawah. Udara membalas dengan mendorong sayap ke atas; makin cepat aliran udara, makin besar gaya angkatnya.',
  c:'Pesawat kertas melaju kencang lalu meluncur jauh saat hidungnya sedikit diangkat.',
  s:'Terbangkan pesawat kertas di ruang lapang, bukan ke arah wajah.'},
 {id:'sp04',title:'Angin Puting Beliung',g:'cw07',o:'payung',sceneRe:/angin|payung/,
  q:'Kecepatan angin naik dua kali lipat. Gaya hambat udaranya menjadi…',
  a:'Empat kali lipat',w:'Dua kali lipat',
  sj:'F = ½ · ρ · v² · Cd · A',
  i:'Hambatan udara sebanding dengan kuadrat kecepatan. Karena itu angin yang dua kali lebih kencang mendorong empat kali lebih kuat.',
  c:'Payung yang dibuka saat angin kencang terasa tertarik jauh lebih kuat daripada saat angin pelan.',
  s:'Tutup payung saat angin kencang agar tidak terseret.'},
 {id:'sp05',title:'Jungkat Seimbang',g:'cw08',o:'jungkat-jungkit',sceneRe:/timbang|jungkat/,
  q:'Jungkat-jungkit seimbang jika momen gaya di kiri dan kanan…',
  a:'Sama besar',w:'Selalu berbeda',
  sj:'τ = F × d',
  i:'Momen gaya adalah gaya dikali jarak dari titik tumpu. Beban yang lebih jauh dari tumpuan memberi momen lebih besar walau beratnya sama.',
  c:'Anak ringan duduk jauh dari tumpuan bisa menyeimbangkan anak berat yang duduk dekat tumpuan.',
  s:'Duduk bergantian dan pegang pegangan baik-baik.'},
 {id:'sp06',title:'Arus Laut Deras',g:'cw09',o:'perahu',sceneRe:/kapal|perahu|renang|kolam|pelampung/,
  q:'Perahu bisa mengapung karena gaya apung air…',
  a:'Menyamai berat perahu',w:'Lebih kecil dari berat perahu',
  sj:'F apung = ρ · g · V',
  i:'Gaya apung sama dengan berat air yang dipindahkan perahu. Selama gaya apung cukup menahan berat, perahu tetap terapung.',
  c:'Perahu besar memindahkan banyak air, jadi gaya apungnya besar.',
  s:'Berlatih berenang hanya bersama orang dewasa dan di tempat yang diawasi.'},
 {id:'sp07',title:'Pipa Labirin Air',g:'cw18',o:'pipa air',sceneRe:/pipa|katup|ember|air/,
  q:'Air mengalir di pipa bila salurannya…',
  a:'Tersambung tanpa hambatan',w:'Buntu di tengah jalan',
  sj:'Q = A × v',
  i:'Air mengalir dari tekanan tinggi ke tekanan rendah. Saluran yang tersambung lurus membuat air mengalir lancar; belokan buntu menahan aliran.',
  c:'Memutar katup sampai lurus membuat air keluar deras dari keran.',
  s:'Jangan bermain dengan keran atau pipa air panas.'},
 {id:'sp08',title:'Gravitasi Buah Jatuh',g:'cw21',o:'apel',sceneRe:/jatuh|apel|piano|petir/,
  q:'Buah yang jatuh dari ketinggian dua kali lipat akan sampai di tanah dalam waktu…',
  a:'Lebih lama, sekitar 1,4 kali',w:'Sama persis',
  sj:'h = ½ · g · t²',
  i:'Karena ketinggian sebanding dengan kuadrat waktu, empat kali tinggi berarti dua kali waktu jatuh. Benda ringan dan berat jatuh sama cepat bila tidak ada hambatan udara.',
  c:'Jatuh 1 detik menempuh sekitar 4,9 m; jatuh 2 detik menempuh sekitar 19,6 m.',
  s:'Jangan menjatuhkan benda dari ketinggian dekat orang lain.'},
 {id:'sp09',title:'Rangkaian Lampu Kota',g:'cw22',o:'lampu',sceneRe:/lampu|listrik|sakelar|baterai|senter/,
  q:'Lampu pada rangkaian seri padam satu. Lampu lain akan…',
  a:'Ikut padam semua',w:'Tetap menyala terang',
  sj:'I = V / R',
  i:'Pada rangkaian seri hanya ada satu jalur arus. Jika satu lampu putus, jalur terputus dan semua lampu padam. Rangkaian paralel punya jalur bercabang.',
  c:'Lampu hias lama memakai rangkaian seri, jadi satu bohlam mati membuat semuanya mati.',
  s:'Jangan menyentuh sakelar atau colokan dengan tangan basah.'},
 {id:'sp10',title:'Medan Magnet Tersembunyi',g:'cw25',o:'magnet',sceneRe:/magnet/,
  q:'Kutub magnet yang didekatkan dengan kutub sejenis akan…',
  a:'Saling tolak',w:'Saling tarik',
  sj:'Kutub sama tolak-menolak, kutub beda tarik-menarik',
  i:'Gaya magnet bekerja tanpa sentuhan dan makin lemah bila jaraknya makin jauh. Kutub utara bertemu utara saling menolak, utara bertemu selatan saling menarik.',
  c:'Dua magnet batang didekatkan dengan ujung yang sama terasa saling mendorong.',
  s:'Magnet kecil jangan dimasukkan ke mulut, dan jauhkan dari kartu bank.'},
 {id:'sp11',title:'Massa Jenis Telur',g:'cw30',o:'telur',sceneRe:/telur/,
  q:'Telur mengambang di air garam karena massa jenis air garam…',
  a:'Lebih besar dari massa jenis telur',w:'Lebih kecil dari massa jenis telur',
  sj:'ρ = m / V',
  i:'Benda mengambang bila massa jenisnya lebih kecil daripada cairan di sekitarnya. Menambah garam menaikkan massa jenis air sampai telur terdorong naik.',
  c:'Telur tenggelam di air tawar, tetapi mengambang di air yang sangat bergaram.',
  s:'Telur yang sudah dipakai percobaan jangan dimakan mentah.'},
 {id:'sp12',title:'Timbangan Aljabar',g:'cw47',o:'timbangan',sceneRe:/timbang|tuas|domino|menara/,
  q:'Timbangan tetap seimbang bila kedua sisinya…',
  a:'Diberi perubahan yang sama banyak',w:'Selalu ditambah di satu sisi saja',
  sj:'Jika a = b maka a + c = b + c',
  i:'Seperti persamaan, timbangan tetap seimbang selama apa yang dilakukan di kiri dilakukan sama banyak di kanan. Inilah dasar menyelesaikan persamaan.',
  c:'Dua balok seimbang dengan dua kubus; tambah satu balok dan satu kubus, tetap seimbang.',
  s:'Jangan bermain di dekat timbangan gantung yang berat.'}
];

/* Bila halaman tidak memuat mechanics50.js, pakai game dasar yang setara. */
const FB={cw01:'jump',cw02:'whack',cw03:'aim',cw07:'hold',cw08:'balance',cw09:'steer',cw18:'rotate',cw21:'timing',cw22:'circuit',cw25:'magnet',cw30:'pour',cw47:'balance'};
const gameOf=g=>{
 const G=window.CWGAMES||{};
 if(G[g])return g;
 const f=FB[g]||'timing';return G[f]?f:(G.timing?'timing':g);
};
const levels=RAW.map((r,k)=>{
 const sc=sceneOf(r.sceneRe,k);
 const bg=r.bg||(Sarr[sc]&&Sarr[sc].bg)||'#bfe8ff';
 return {
  id:r.id,lv:'SPECIAL',title:r.title,q:r.q,a:r.a,w:r.w,sj:r.sj,i:r.i,c:r.c,s:r.s,
  g:gameOf(r.g),o:r.o,ans:r.o,key:r.o,variant:9100+k*37,target:.8,
  diff:3,time:0,bg,color:PAL[k%PAL.length],scene:sc
 };
});
window.CWSPECIAL=levels;
})();
