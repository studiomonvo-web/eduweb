/* EduCatch — /EN & /ID language layer (window.CWT / CWI18N).
   Locale priority: path (/en, /EN, /id, /ID) > ?lang= > localStorage.cwLang > <html lang>.
   ID = original Indonesian. EN = English dictionary + phrase rules for UI, DOM, menus,
   and all canvas text (canvas text funnels through CWT via action.js). */
(function(){
'use strict';
const LS='cwLang';
const norm=v=>{v=String(v||'').toLowerCase();return v==='en'?'en':v==='id'?'id':''};
function detect(){
  let loc='', m=String(location.pathname||'').match(/\/(en|id)(?:\/|\.html?)?/i);
  if(m)loc=m[1].toLowerCase();
  if(!loc){try{const q=norm(new URLSearchParams(location.search).get('lang'));if(q){loc=q;try{localStorage.setItem(LS,q)}catch(e){}}}catch(e){}}
  if(!loc){try{loc=norm(localStorage.getItem(LS))}catch(e){}}
  if(!loc){const h=(document.documentElement.getAttribute('lang')||'').toLowerCase();loc=h.indexOf('en')===0?'en':'id'}
  return loc||'id';
}
const LOC=detect();
try{localStorage.setItem(LS,LOC)}catch(e){}
document.documentElement.setAttribute('lang',LOC==='en'?'en':'id');
document.documentElement.setAttribute('data-locale',LOC);

/* ---------------- exact dictionary: Indonesian -> English ---------------- */
const EXACT={
/* Edisi Spesial (unlock Trakteer) */
'SMA':'High school','Spesial':'Special','Edisi Spesial':'Special Edition','Menu Spesial Terkunci':'Special Menu Locked','Traktir Rp5.000 di Trakteer untuk membuka {n} eksperimen spesial.':'Support Rp5.000 on Trakteer to unlock {n} special experiments.','Trakteer sekarang':'Support on Trakteer','Sudah bayar? Masukkan kode':'Already paid? Enter code','Kode unlock dikirim ke email setelah kamu bayar di Trakteer.':'The unlock code is sent to your email after you pay on Trakteer.',
/* judul kartu eksperimen utama */
'Ubi Panas':'Hot Potato','Balon':'Balloon','Es Batu':'Ice Cube','Telur':'Egg','Soda':'Soda','Lilin':'Candle','Tangga':'Ladder','Sepeda':'Bicycle',
'Parabola':'Parabola','Gaya Angkat':'Lift Force','Gaya Hambat':'Drag Force','Pusat Massa':'Centre of Mass','Lingkaran':'Circle','Segitiga':'Triangle','Persegi':'Square','Sudut Siku-siku':'Right Angle',
/* header / static page */
'Eksperimen seru hari ini, pelajaran IPA & fisika besoknya. Nonton, lalu main pakai joystick!':'Fun experiments today, science & physics lessons tomorrow. Watch, then play with the joystick!',
'Animasi edukasi kucing konyol bergaya kertas potong. Tiap adegan memuat kartu pelajaran IPA atau fisika di dalam gambar.':'A silly paper-cutout cat educational animation. Every scene holds a science or physics lesson card inside the picture.',
'Kertas potong & sprite kucing asli — bukan gambar AI. Semua adegan berbahaya: jangan ditiru, cukup ditonton!':'Genuine paper-cutout & cat sprites — not AI images. Every scene is dangerous: do not copy, just watch!',
'Sebaliknya':'Previous','Berikutnya':'Next','Jeda':'Pause','Suara':'Sound','Layar penuh':'Fullscreen','Mode main joystick':'Joystick play mode','Kuis':'Quiz','Tutup':'Close','Menu':'Menu',
'Putar HP-mu':'Rotate your phone','Game ini dimainkan landscape.':'This game is played in landscape.','Putar layar untuk lanjut main.':'Rotate the screen to keep playing.',
'Adegan':'Scene','SKOR':'SCORE','NYAWA':'LIVES','SISA':'TIME','Main lagi':'Play again','Tonton ulang':'Watch again','Mode Main':'Main Mode','Mode main':'Main mode',
'Aduh! Kucing pusing…':'Ouch! The cat is dizzy…','Kucing selamat!':'The cat survived!','Kucing pusing... karewel!':'The cat is dizzy... bye-bye!',
'Waktu habis, kucing dapat ':'Time is up, the cat got ','Nyawa habis di skor ':'Out of lives at score ',' poin. ':' points. ',
'Luar biasa — layak jadi bintang sirkus!':'Awesome — circus star material!','Hebat! Coba kejar 8 poin.':'Great! Try to reach 8 points.','Ayo coba lagi, pelan-pelan saja.':'Try again, take it slow.',
'SELESAI!':'FINISH!','ADUH!':'OUCH!','BERHASIL!':'SUCCESS!','PANAAAS!!':'HOOOT!!','GUBRAK!':'CRASH!','BRUK!':'THUD!','GEDEBUK!':'THUMP!','DOR!!':'POP!!','PSSSHH!!':'PSSSHH!!','PRETAK!':'CRACK!','PRAAANG!':'CLANG!',
/* gesture guide + canvas labels */
'KETUK':'TAP','GESER':'SWIPE','TAHAN':'HOLD','titik ▲ di area permainan':'the ▲ spot in the play area','◀ ▶ geser kiri / kanan':'◀ ▶ swipe left / right','tahan lalu lepas':'hold then release',
'Lanjut ▶':'Next ▶','Ketuk layar untuk mulai':'Tap the screen to start','Ketuk untuk mulai':'Tap to start','Sentuh bendanya dulu!':'Touch the object first!',
'Aksi':'Action','Tenaga':'Power','Semangat':'Energy','Giliran':'Turn','Gosok':'Brush','Mencair':'Melting','Panas ubi':'Hot potato','Makan':'Eat',
'Udara di gelas':'Air in the glass','Gelembung kecil':'Small bubbles','Ketegangan tali':'Rope tension','Kapal ke dermaga':'Ship to dock',
'Suhu es: 0 °C':'Ice temperature: 0 °C','Titik kuning = titik berat':'Yellow dot = center of mass','Jejak roda: ':'Wheel trail: ',' keliling':' of circumference',
'kotak':'squares','Mencair':'Melting','Panas ubi':'Hot potato','Makan':'Eat','Ronde ':'Round ','Ronde ':'Round ','Balikan ':'Flips ','Pas ':'On target ',
'Panas itu menjalar':'Heat travels','Logam itu penghantar':'Metal conducts','Tinggi menyimpan energi':'Height stores energy','Petir mencari yang tinggi':'Lightning seeks tall things',
'Massa besar sulit berhenti':'Big mass is hard to stop','Makin lama jatuh, makin ngebut':'The longer it falls, the faster it goes','Aksi sama dengan reaksi':'Action equals reaction',
'Udara menekan ke segala arah':'Air pushes in every direction','Magnet menarik yang jauh... dan yang dekat':'Magnets pull from far... and near','Gesekan itu rem alami':'Friction is nature\'s brake',
'Lensa memusatkan cahaya':'A lens focuses light','Gas yang terperangkap ingin kabur':'Trapped gas wants to escape','Angin bisa jadi kuat':'Wind can be strong',
'Api dan kertas bukan teman':'Fire and paper are not friends','Panas bikin padat jadi cair':'Heat turns solids into liquids','Air tumpah bikin licin':'Spilled water makes things slippery',
'Makin kencang putaran, makin besar gaya':'Faster spin, bigger force','Bunyi keras bikin telinga kaget':'Loud sounds shock the ears','Cahaya terang menyilaukan':'Bright light dazzles',
'Tangga miring itu jebakan':'A tilted ladder is a trap','Bola kencang bisa memecahkan kaca':'A fast ball can break glass','Layang-layang dan kabel listrik tidak akur':'Kites and power lines do not mix',
'Duduk tiba-tiba bikin badan kaget':'Plonking down shocks the body','Cangkang telur tipis sekali':'Eggshells are very thin','Jamur liar bisa beracun':'Wild mushrooms can be poisonous',
'Kertas yang terbang tetap bisa kena mata':'Flying paper can still hit an eye','Air selokan itu kotor dan deras':'Drain water is dirty and fast','Prisma memecah cahaya — mata jangan ikut':'A prism splits light — keep your eyes out of it',
'Tali kencang menghantarkan suara':'Tight string carries sound','Spons menyimpan banyak air':'A sponge holds lots of water','Makin tinggi, makin mudah roboh':'The taller it is, the easier it topples',
'Waktu mengalir pelan':'Time flows slowly','Alat ukur bisa pecah':'Measuring tools can break','Baling kipas itu cepat':'Fan blades are fast',
'Baterai bekas masih bisa berbahaya':'Old batteries can still be dangerous','Busanya enak dilihat, bukan dimakan':'Foam is fun to see, not to eat','Karet yang melar menyimpan tenaga':'Stretched rubber stores energy',
'Paksa memutar bikin patah':'Forcing a turn snaps it','Tali berputar butuh ruang':'A spinning rope needs room','Pantulan kecil bisa menyilaukan jauh':'A small reflection can dazzle far away',
'Pelan itu aman untuk gigi':'Slow is safe for teeth','Helm itu sabuk pengaman kepala':'A helmet is a seatbelt for your head','Tali lepas itu mudah tersandung':'Loose laces trip you up',
'Retakan kecil bisa jadi tajam':'Small cracks can be sharp','Es batu itu dingin dan keras':'Ice is cold and hard','Besi menghantarkan bunyi jauh':'Iron carries sound far',
'Mata butuh istirahat dari cahaya':'Eyes need a break from light','Helm longgar tidak melindungi':'A loose helmet does not protect','Berani berhenti itu keselamatan':'Courage to stop is safety',
'Menahan napas itu bukan permainan':'Holding your breath is not a game','Satu putaran = keliling lingkaran':'One turn = the circle\'s circumference','Tiga sudut segitiga = 180°':'Three triangle angles = 180°',
'Luas persegi = s × s':'Square area = s × s','Sisi berhadapan sama panjang':'Opposite sides are equal','Segi lima: 5 sisi, 5 sudut':'Pentagon: 5 sides, 5 corners',
'Segi enam menutup rapat':'Hexagons tile tightly','Sudut lancip kurang dari 90°':'Acute angle is less than 90°','Diagonal saling tegak lurus':'Diagonals are perpendicular',
'Hati punya 1 garis simetri':'A heart has 1 line of symmetry','Diameter = 2 × jari-jari':'Diameter = 2 × radius','Delapan sisi sama panjang':'Eight equal sides',
'Siku-siku itu tepat 90°':'A right angle is exactly 90°','Bandul mengikuti gravitasi':'A pendulum follows gravity','Udara panas naik membawa balon':'Hot air rises and lifts the balloon',
'Angin mendorong layar':'Wind pushes the sail','Udara tertekan mendorong confetti':'Compressed air pushes the confetti','Katrol mengubah arah gaya':'A pulley changes force direction',
'Air mengalir memberi energi':'Flowing water gives energy','Gasing berputar karena seimbang':'A top spins because it is balanced','Seimbang saat momennya sama':'Balanced when moments are equal',
'Salju licin, gesekan kecil':'Snow is slick, friction is small','Bola pantai ringan tertiup angin':'A light beach ball is blown by wind','Parasut memperlambat jatuhnya':'A parachute slows the fall',
'Makin tinggi, Ep makin besar':'Higher means more potential energy','Kabin sama jauhnya dari poros':'Cabins stay equally far from the hub','Kipas membuat ombak kecil':'A fan makes small waves',
'Baterai menyimpan energi kimia':'Batteries store chemical energy','Magnet menarik besi dari jauh':'Magnets pull iron from afar','Salju longsor di lereng curam':'Snow slides on steep slopes',
'Energi potensial jadi gerak':'Potential energy becomes motion','Tekanan air mendorong kebocoran':'Water pressure pushes the leak','Bumerang terbang melengkung':'A boomerang flies in a curve',
'Balon penuh itu balon rawan pecah':'A full balloon is ready to pop','Magnet menarik tanpa menyentuh':'Magnets pull without touching','Lensa mengumpulkan cahaya jadi satu titik':'A lens gathers light into one point',
'Matahari tidak pernah untuk diintip':'Never peek at the sun','Putaran melambat karena gesekan':'Spin slows down from friction','Energi berganti bentuk terus-menerus':'Energy keeps changing form',
'Luas besar memperlambat jatuh':'A big area slows the fall','Tekanan berlebihan itu meledak':'Too much pressure bursts it','Pelampung kempes bukan pelindung':'A flat float is no protection',
'Kocokan membuat gas keluar serentak':'Shaking makes gas rush out at once','Sapu panjang itu mudah menyangkut':'A long broom snags easily','Bunyi nyaring dekat telinga itu menyakitkan':'A loud sound near the ear hurts',
'Air panas menumpahkan luka':'Hot water spills and burns','Alas licin mengkhianati lompatan':'A slippery floor betrays a jump','Runtuhan di tangga bisa mengenai kaki':'Falling stair debris can hit your feet',
'Pinggir meja itu jurang kecil bagi gelas':'A table edge is a little cliff for a glass','Sabun membuat lantai licin sekali':'Soap makes the floor very slippery','Tali tidak pernah untuk leher':'Ropes are never for necks',
'Kain dan kipas bukan tetangga baik':'Cloth and fans are not good neighbours','Baterai habis tidak bisa digoyang jadi penuh':'A dead battery will not refill by shaking','Demo gag kucing':'Cat gag demo stage',
'Belajar dulu, baru coba':'Learn first, then try','Perhatikan sebelum bergerak':'Look before you move','Pelan itu aman':'Slow is safe','Berhenti itu pilihan':'Stopping is an option',
'Amati dulu, lalu tindak':'Observe first, then act','Ruang di sekeliling itu penting':'Room around you matters','Dua tangan lebih mantap':'Two hands are steadier','Tenang membuka mata':'Calm opens eyes',
'Berhenti sebentar dan lihat sekelilingmu dulu.':'Pause a moment and look around first.','Gerak pelan jauh lebih aman daripada cepat-cepat.':'Moving slowly is far safer than rushing.',
'Beri ruang di sekeliling sebelum bergerak.':'Give yourself room before moving.','Kalau ragu, tanya orang dewasa — itu bukan kelemahan.':'If unsure, ask an adult — that is not weakness.',
'Perhatikan hasilnya sampai selesai, jangan terburu-buru.':'Watch the result to the end, do not rush.','Pegangan yang mantap mencegah banyak kejadian.':'A steady grip prevents many accidents.',
/* lesson labels */
'Rangkuman':'Summary','IPA':'Science','Fisika':'Physics','Matematika':'Math','Mindful':'Mindful','Gerak':'Motion','Energi':'Energy','Gaya':'Force','Magnet':'Magnet','Listrik':'Electricity',
'Udara':'Air','Cahaya':'Light','Bunyi':'Sound','Tekanan':'Pressure','Fluida':'Fluids','Gas & Tekanan':'Gas & Pressure','Gas Terlarut':'Dissolved Gas','Rotasi':'Rotation',
'Pesawat Sederhana':'Simple Machines','Hambatan Udara':'Air Drag','Aerodinamika':'Aerodynamics','Timbangan':'Balance','Tabel':'Table','Lingkaran':'Circle','Geometri':'Geometry',
'Zat & Kalor':'Matter & Heat','Kalor':'Heat','Suhu':'Temperature','Optik':'Optics','Gelombang':'Waves','Tekanan Fluida':'Fluid Pressure','Hukum Newton':'Newton\'s Laws',
/* prop / object names */
'payung':'umbrella','lilin':'candle','es krim':'ice cream','ember air':'bucket of water','kincir angin':'pinwheel','weker':'alarm clock','senter':'flashlight','tangga':'ladder',
'bola':'ball','layang-layang':'kite','jungkat-jungkit':'seesaw','telur':'egg','jamur':'mushroom','pesawat':'paper plane','kapal':'paper boat','prisma':'prism','telepon':'tin can phone',
'spons':'sponge','buku':'books','jam pasir':'hourglass','kipas':'fan','baterai':'battery','sabun':'soap','karet gelang':'rubber band','kunci':'key','tali':'jump rope','cermin':'mirror',
'sepatu':'shoes','gelas':'glass','penggaris':'ruler','magnet':'magnet','lup':'magnifying glass','teropong':'telescope','gasing':'spinning top','yoyo':'yoyo','parasut':'parachute',
'roket air':'water rocket','pelampung':'swim ring','botol':'bottle','sapu':'broom','peluit':'whistle','ubi':'potato','soda':'soda','balon':'balloon','helm':'helmet','sepeda':'bicycle',
'lingkaran':'circle','segitiga':'triangle','persegi':'square','persegi panjang':'rectangle','segi lima':'pentagon','segi enam':'hexagon','bintang':'star','belah ketupat':'rhombus',
'hati':'heart','setengah lingkaran':'semicircle','setengah':'half','segi delapan':'octagon','sisi':'side','variasi':'variant','Level':'Level','Eksperimen':'Experiment',
/* menu / cards / editor / geom / gamepad */
'Tebak dulu':'Guess first','Apa inti pelajaran dari adegan ini?':'What is the main lesson of this scene?','Ulang':'Replay','Lanjut!':'Continue!','Contoh':'Example',
'Progres eksperimen':'Experiment progress','Pilih → Main → Belajar':'Choose → Play → Learn','Selesai':'Completed','Tantang teman':'Challenge a friend','Teks tantangan disalin!':'Challenge copied!','Bagikan gagal':'Sharing failed',
'Aku baru belajar "{title}" di EduCatch. Bisa jawab: {question} {option0} atau {option1}? Coba main: {url}':'I just learned "{title}" on EduCatch. Can you answer: {question} {option0} or {option1}? Play: {url}',
'Jawaban yang benar':'Correct answer','Kamu benar':'You got it','Artinya:':'Meaning:','Tadi kamu':'Earlier you','Kembali':'Back',
'Peta':'Map','Kotak':'Grid','Latar':'Background','Judul adegan':'Scene title','Judul':'Title','Rekam suara':'Record voice','Ulang posisi':'Reset positions','Berhenti':'Stop','Jalankan':'Run',
'Kucing':'Cat','Lambai':'Wave','Lari':'Run','Katak':'Frog','Burung':'Bird','Ikan':'Fish','Roket':'Rocket','Mobil':'Car','Kiri':'Left','Kanan':'Right','Atas':'Up','Bawah':'Down',
'Pelan':'Slow','Sedang':'Medium','Cepat':'Fast','Pemicu':'Triggers','Gerak':'Motion','Tampilan':'Looks','Suara':'Sound','Kendali':'Control','Akhir':'End','Variabel':'Variables','Logika':'Logic',
'Buat':'Create','Hapus':'Delete','Tepi':'Edge','nama variabel':'variable name','Kode benar!':'Correct code!','Berhasil!':'Success!','# susun perintah di bawah':'# arrange the commands below',
'# belum sampai ikan, perbaiki (debug)':'# did not reach the fish yet, fix it (debug)','Menu Pelajaran':'Lesson Menu','Halaman sebelumnya':'Previous page','Halaman berikutnya':'Next page',
'Lab Geometri':'Geometry Lab','Guling':'Roll','Luas & Keliling':'Area & Perimeter','Sudut':'Angles','Simetri Lipat':'Fold Symmetry','Kembali ke peta':'Back to map',
'Kucing teman lab — klik untuk mengelus':'Lab cat friend — click to pet','Terlipat!':'Folded!','Sisi a = ':'Side a = ','Sisi b = ':'Side b = ','Jari-jari r = ':'Radius r = ',
'Besar sudut = ':'Angle = ','1 putaran = ':'1 rotation = ','Persegi':'Square','Persegi Panjang':'Rectangle','Segitiga':'Triangle','Segitiga Sama Kaki':'Isosceles Triangle',
'Belah Ketupat':'Rhombus','Lima':'Lima','Tidak ada':'None','tak berhingga':'infinite','4 garis':'4 lines','2 garis':'2 lines','1 garis':'1 line',
/* game over / quiz / HUD */
'KUIS: ':'QUIZ: ','Betul! Kucing bangga padamu.':'Correct! The cat is proud of you.','Ups — jawaban benar: ':'Oops — correct answer: ','Skor kuis: ':'Quiz score: ',
'Adegan ini belum ada kuisnya — nonton dulu ya!':'This scene has no quiz yet — watch it first!','Pilih jawaban yang benar!':'Choose the correct answer!',
/* GESTURE / games help strings */
'Tap cepat untuk meniup':'Tap quickly to blow','Tap cepat untuk mengocok':'Tap quickly to shake','Tap untuk membuka!':'Tap to open!','Tap cepat berkali-kali!':'Tap quickly many times!',
'Tahan. lepas saat bar di zona hijau! 3 ronde':'Hold. Release when the bar is in the green zone! 3 rounds','Tap saat jarum di zona hijau!':'Tap when the needle is in the green zone!',
'Geser kiri/kanan: tangkap yang baik, hindari batu':'Slide left/right: catch the good ones, avoid the rocks','Tap saat balok di atas menara!':'Tap when the block is on top of the tower!',
'Tap kartu jawaban yang benar':'Tap the correct answer card','Ketuk panah untuk jalan ke ikan':'Tap the arrows to walk to the fish','Tap sasaran yang bergerak!':'Tap the moving target!',
'Tahan untuk menuang, lepas di garis target':'Hold to pour, release on the target line','Tap untuk memutar, pas kan dengan tanda merah':'Tap to spin, line it up with the red mark',
'Geser di atas garis untuk memotong':'Swipe along the line to cut','Tap dua kartu untuk mencari pasangan':'Tap two cards to find a match','Ketuk panah untuk jalan ke ikan':'Tap the arrows to walk to the fish',
'Tap cepat untuk melelehkan es!':'Tap quickly to melt the ice!','Tap gelembung untuk memecahkannya!':'Tap the bubbles to pop them!','Tap hewan yang muncul dari lubang!':'Tap the animal popping out of the hole!',
'Lihat urutan warnanya.':'Watch the colour sequence.','Tap warna sesuai urutan!':'Tap the colours in order!','Tekan lalu geser mengikuti garis!':'Press then drag along the line!',
'Tap kartu dengan jumlah titik yang benar!':'Tap the card with the right number of dots!','Tap jawaban yang benar!':'Tap the correct answer!','Tap warna yang melanjutkan pola!':'Tap the colour that continues the pattern!',
'Tap kotak warna yang sesuai!':'Tap the matching colour box!','Tap DAUR ULANG atau SAMPAH yang tepat!':'Tap the right RECYCLE or TRASH bin!','Tap bentuk yang berbeda!':'Tap the shape that is different!',
'Tap bayangan yang cocok dengan bentuknya!':'Tap the shadow that matches the shape!','Tap huruf sesuai urutan!':'Tap the letters in order!','Tap nama bentuk yang benar!':'Tap the correct shape name!',
'Tap warna yang sama dengan contoh!':'Tap the colour that matches the sample!','Tap untuk memasang papan jembatan!':'Tap to place the bridge plank!','Tap angka sesuai kode!':'Tap the numbers in code order!',
'Tap untuk memutar jarum ke angka hijau!':'Tap to turn the hand to the green number!','Tahan untuk menerbangkan layang-layang, lepas di zona hijau!':'Hold to fly the kite, release in the green zone!',
'Tap untuk menyiram tanaman!':'Tap to water the plant!','Geser/lipat jari ke kanan untuk menarik benda ke magnet!':'Drag/swipe right to pull the object to the magnet!',
'Tap cepat untuk memutar roda gigi!':'Tap quickly to spin the gears!','Tap semua sakelar sampai lampu menyala!':'Tap all switches until the light turns on!',
'Ketuk panah di bawah untuk menyambung pipa!':'Tap the arrows below to connect the pipes!','Tap saat lingkaran kecil masuk cincin hijau!':'Tap when the small circle enters the green ring!',
'Tap cepat untuk mengisi baterai sampai penuh!':'Tap quickly to charge the battery full!','Tap semua barang berserakan!':'Tap all the scattered items!','Tap untuk memberi ikan ke kucing!':'Tap to feed the fish to the cat!',
'Tap saat rintangan dekat kucing untuk melompat!':'Tap when the obstacle is near the cat to jump!','Tap semua balon untuk meletuskannya!':'Tap all the balloons to pop them!','Tap untuk menjatuhkan domino!':'Tap to topple the domino!',
'Tap untuk meniup lilinnya sampai padam':'Tap to blow out the candle','Tap untuk GIGIT ubinya!':'Tap to BITE the potato!','Aduh, masih panas! Tunggu sebentar.':'Ouch, still hot! Wait a moment.',
'Tap berkali-kali: TIUP!':'Tap repeatedly: BLOW!','Tap untuk makan pelan-pelan':'Tap to eat slowly','Tap untuk pasang HELM':'Tap to put on the HELMET',
'Tahan = kayuh cepat · Tap / geser ke atas / = lompat':'Hold = pedal fast · Tap / swipe up = jump','Tap KIRI lalu KANAN bergantian untuk memanjat':'Tap LEFT then RIGHT alternately to climb',
'Tahan. lepas saat tenaganya penuh!':'Hold. Release when the power is full!','Tap saat jarum di zona hijau!':'Tap when the needle is in the green zone!',
'TAP untuk melempar — atau tahan, tarik ke KIRI untuk ancang-ancang, lalu lepas!':'TAP to throw — or hold, drag LEFT to wind up, then release!',
'TAHAN untuk tiup — lepas di zona hijau! 3 ronde':'HOLD to blow — release in the green zone! 3 rounds','Geser naik-turun (atau tap) untuk mengocok':'Swipe up-down (or tap) to shake',
'Tap untuk buka kalengnya…':'Tap to open the can…','Tahan layar: hangatkan es dengan tangan':'Hold the screen: warm the ice with your hand','Tahan layar: turunkan gelas menutup lilin':'Hold the screen: lower the glass over the candle',
'Tap layar: coba angin pelan, lalu kencang':'Tap the screen: try light wind, then strong','Tap: geser buku atas sedikit demi sedikit':'Tap: nudge the top book little by little',
'Geser kaleng merah ke telinga kucing':'Drag the red can to the cat\'s ear','Tap bergantian KIRI lalu KANAN di kedua ujung!':'Tap LEFT and RIGHT alternately at both ends!',
'Geser bolak-balik: gosok giginya!':'Swipe back and forth: brush the teeth!','Tahan layar: gelindingkan roda satu putaran':'Hold the screen: roll the wheel one full turn',
'Tap: sobek tiap sudut roti lalu jejerkan':'Tap: tear each bread corner then line them up','Tap: susun cokelat baris demi baris':'Tap: stack the chocolate row by row',
'Tap: buka sampul buku sampai tegak':'Tap: open the book cover until upright','Kucing berjalan ke tali kapal…':'The cat walks to the ship\'s rope…',
'TAHAN untuk menarik tali kapal — lepas buat istirahat, awas gelombang!':'HOLD to pull the ship\'s rope — release to rest, watch the waves!','Panggung demo gag kucing — ini kartun, bukan eksperimen':'Cat gag demo stage — this is a cartoon, not an experiment',
'Tahan: jemur es krim sampai meleleh':'Hold: melt the ice cream in the sun','Es krim meleleh jadi cair!':'The ice cream melts into liquid!','Tahan: panaskan, lepas di zona hijau':'Hold: heat it, release in the green zone',
'Pas! Suhu terbaca di zona hijau.':'On target! Temperature reads in the green zone.','Tahan: tuang airnya pelan-pelan':'Hold: pour the water slowly','Air dituang tanpa tumpah!':'Water poured without spilling!',
'Tap cepat: putar kincir angin dengan ritme':'Tap fast: spin the pinwheel to the rhythm','Kincir berputar kencang!':'The pinwheel spins fast!','Tap cepat berirama: ketuk untuk mematikan bunyi':'Tap fast to the beat: tap to stop the ringing',
'Alarm berhenti. Tenang lagi!':'The alarm stops. Calm again!','Tap saat sorotan pas sasaran':'Tap when the beam hits the target','Pas! Cahaya mengumpul di satu titik.':'On target! Light gathers at one point.',
'Geser: kendalikan layang-layang':'Swipe: steer the kite','Layang-layang terbang stabil!':'The kite flies steady!','Tap saat jamur di tengah bidikan — dari jauh ya, jangan disentuh':'Tap when the mushroom is centred — from afar, do not touch it',
'Foto aman dari jauh. Jamur liar jangan dimakan!':'Safe photo from afar. Never eat wild mushrooms!','Tahan: tiup layar kapal':'Hold: blow the ship\'s sail','Kapal melaju pelan di air!':'The ship glides slowly on the water!',
'Geser: belokkan cahaya jadi pelangi':'Swipe: bend the light into a rainbow','Pelangi! Cahaya putih jadi warna-warni.':'Rainbow! White light turns colourful.','Tahan: peras sponsnya':'Hold: squeeze the sponge','Airnya keluar semua!':'All the water comes out!',
'Tap saat butiran habis: balik jam pasirnya':'Tap when the grains run out: flip the hourglass','Pas! Waktu mengalir satu-satu.':'On target! Time flows grain by grain.','Tap cepat: nyalakan kipas':'Tap fast: turn on the fan','Kipas berputar kencang!':'The fan spins fast!',
'Tahan: amati baterai bekas dari jauh':'Hold: observe the old battery from afar','Baterai bocor ditandai untuk dibuang aman.':'A leaking battery is marked for safe disposal.','Tap berirama: tiup busa sabun':'Tap to the beat: blow soap bubbles','Busanya banyak dan berwarna!':'Lots of colourful foam!',
'Tahan: tarik karet, lepas di zona hijau':'Hold: stretch the rubber band, release in the green zone','Lepasnya pas! Karet kembali seperti semula.':'Perfect release! The rubber band returns to normal.','Tap bergantian: goyang kunci pelan-pelan':'Tap alternately: jiggle the key gently','Kunci longgar, bisa ditarik keluar!':'The key is loose, it can be pulled out!',
'Tap berirama: lompat tali':'Tap to the beat: jump rope','Kamu berhasil lewat tali!':'You made it over the rope!','Tap saat pantulan pas ke dinding':'Tap when the reflection hits the wall','Pantulan pas! Cahayanya sampai ke dinding.':'On target! The light reaches the wall.',
'Tap bergantian: ikat tali sepatu':'Tap alternately: tie the shoelaces','Tali terikat simpul ganda!':'Double-knotted laces!','Tahan: tuang pelan-pelan, lepas sebelum penuh':'Hold: pour slowly, release before full','Tuangnya pas, tidak tumpah!':'Perfect pour, no spill!',
'Tap saat getaran pas: dengarkan bunyinya':'Tap at the right vibration: listen to the sound','Bunyi merambat lewat besi!':'Sound travels through iron!','Geser: dekatkan magnet ke klip besi':'Swipe: bring the magnet to the iron clip','Klip besi menempel di magnet!':'The iron clip sticks to the magnet!',
'Tap saat fokus pas: titik cahaya mengumpul':'Tap at the right focus: the light spot gathers','Titik panas terkumpul. Jauhkan dari kulit ya!':'Hot spot formed. Keep it off your skin!','Tap saat bulan di tengah bidikan':'Tap when the moon is centred in the scope','Bulan terlihat jelas dan aman diamati.':'The moon is clear and safe to observe.',
'Tap cepat: putar gasingnya':'Tap fast: spin the top','Gasing berputar lama!':'The top spins for a long time!','Tap berirama: mainkan yoyo':'Tap to the beat: play the yoyo','Yoyo naik-turun dengan ritme!':'The yoyo goes up and down to the rhythm!',
'Geser: kendalikan parasut turun pelan':'Swipe: guide the parachute down slowly','Mendarat pelan dan aman!':'A slow, safe landing!','Tahan: pompa udara, lepas di zona hijau':'Hold: pump air, release in the green zone','Meluncur! Air pendorongnya hebat.':'Blast off! The water jet is strong.',
'Tahan: tiup pelampungnya':'Hold: inflate the swim ring','Pelampung mengembang besar!':'The swim ring inflates big!','Tap cepat berirama: kocok botolnya pelan-pelan':'Tap fast to the beat: shake the bottle gently','Gelembung kecil naik serentak. Buka jauh dari wajah ya!':'Tiny bubbles rise at once. Open it away from your face!',
'Geser: sapu lantainya bersih':'Swipe: sweep the floor clean','Lantai bersih berkilau!':'The floor is clean and shiny!','Tahan: tiup peluitnya':'Hold: blow the whistle','Puit! Bunyinya nyaring!':'Toot! The whistle is loud!',
'Kucing berjalan ke tali kapal…':'The cat walks to the ship\'s rope…','Pegang talinya! Tahan layar untuk menarik':'Grab the rope! Hold the screen to pull','Istirahat dulu!':'Rest first!','Gelombang dorong balik! Tahan talinya!':'A wave pushes back! Hold the rope!',
'Kapal sampai dermaga! Ditarik pelan-pelan, lawan gelombang.':'The ship reaches the dock! Pull slowly against the waves.','Pasirnya habis! Balik sekarang!':'The sand ran out! Flip it now!',
/* in-game messages */
'Enak! Tiup dulu, baru makan.':'Tasty! Blow first, then eat.','Sudah hangat…':'Warm now…','Aduh, masih panas! Tunggu sebentar…':'Ouch, still hot! Wait a moment…',
'KLIK! Helm pas':'CLICK! Helmet on','Finish! Helm menjaga kepala.':'Finish! The helmet protects the head.','Awas goyang!':'Careful, it wobbles!','Sampai atas dengan seimbang!':'Reached the top balanced!',
'Hampir jatuh! Turun satu tangga':'Almost fell! Down one rung','GEDEBUK! ketimpa tangga':'THUMP! Hit by the ladder','Tangga harus ditahan teman!':'A friend must hold the ladder!',
'Kurang lama!':'Not long enough!','Meleset! Tap pas jarum di zona hijau':'Missed! Tap when the needle is in the green zone','Meleset! Tap pas jarum di hijau':'Missed! Tap the needle on green',
'Kurang pas, ulangi!':'Not quite, try again!','Kurang pas, coba lagi':'Not quite, try again','Lempar di tempat lapang, jauh dari orang.':'Throw in an open field, away from people.','Mendarat!':'Landed!','TAK!':'TOCK!',
'PRAANG!':'CLANG!','CEPLOK!':'SPLAT!','Balon pas besar, stop tiup!':'Balloon is just right, stop blowing!','Balon baru! Tiup pelan-pelan ya':'New balloon! Blow gently',
'Hati-hati, hampir penuh!':'Careful, almost full!','Bagus! Ronde ':'Nice! Round ',' dari 3 — tiup lebih besar':' of 3 — blow bigger','Kurang besar! Tiup lagi':'Too small! Blow more','Kebesaran! Balon mengempis sedikit':'Too big! The balloon shrinks a bit',
'Pas 3 ronde! Lepas di zona hijau makin presisi.':'3 rounds on target! Release in the green zone with more precision.',
'tiup lebih besar':'blow bigger','zona menyempit':'the zone gets narrower','Kurang pas!':'Not quite!','PSSSHH!':'PSSSHH!','Es sudah jadi air!':'The ice has melted into water!',
'Udara habis, api padam!':'Air runs out, the flame dies!','Angin 3×, dorongannya 9×!':'Wind 3×, push 9×!','Titik berat lewat tepi, jatuh!':'Center of mass passed the edge, it falls!',
'Kaleng nempel di telinga: suara merambat!':'The can reaches the ear: sound travels!','Suara jalan!':'Sound travels!','Ganti sisi! Tap KIRI':'Switch sides! Tap LEFT','Ganti sisi! Tap KANAN':'Switch sides! Tap RIGHT',
'Naik turun terus! Kucing senang di jungkat-jungkit!':'Up and down we go! The cat loves the seesaw!','Gigi bersih berkilau!':'Sparkling clean teeth!','Satu putaran = satu keliling!':'One turn = one circumference!',
'Tiga sudut jadi garis lurus: 180°!':'Three angles make a straight line: 180°!','6 baris × 6 kotak = 36!':'6 rows × 6 squares = 36!','Tegak pas: sudut siku-siku 90°!':'Perfectly upright: a 90° right angle!',
'Lepasnya belum pas, coba lagi!':'Not the right release, try again!','Ganti sisi! Langkah mundur…':'Switch sides! Step back…','Pas habis! Balik ':'Ran out! Flip ','Belum habis, pasirnya masih jalan…':'Not finished, the sand is still flowing…',
'Sekali lagi, lebih cepat!':'Once more, faster!','Angin! Tahan terus!':'Wind! Keep holding!','Habis! Balik!':'Empty! Flip!','Meleset! Tap pas jarum di zona hijau':'Missed! Tap when the needle is in the green zone',
'Tahan terus, angin datang!':'Keep holding, wind is coming!','Bagus! Ronde ':'Nice! Round ','Pas! ':'On target! ','Muter terus!':'Keep spinning!','Soda siap dibuka!':'Soda is ready to open!','PSSSHH!!':'PSSSHH!!',
'Benda tertarik magnet!':'The object is pulled by the magnet!','Mana ':'Which ','Cocok! ':'Match! ','Tepat 3 kali! Jarumnya makin cepat.':'3 in a row! The needle gets faster.','Tap jarumnya di atas!':'Tap the needle above!',
'Tahan: tahan lalu lepas di zona hijau!':'Hold: hold then release in the green zone!',
'Tap bergantian: kiri, kanan, kiri…':'Tap alternately: left, right, left…',
'Geser sesuai petunjuk!':'Drag as shown!','Tahan layarnya!':'Hold the screen!','Belum sampai garis hijau — tahan lagi ya':'Not at the green line yet — keep holding','Kelewat jauh — lepas tepat di zona hijau':'Too far — release right in the green zone',
'Leleh':'Melt','Suhu':'Temp','Tuang':'Pour','Putar':'Spin','Redam':'Stop','Sorot':'Shine','Terbang':'Fly','Foto':'Photo','Layar':'Sail','Pelangi':'Rainbow','Peras':'Squeeze','Balik':'Flip','Amati':'Observe','Busa':'Foam','Tarik':'Pull','Goyang':'Jiggle','Lompat':'Jump','Pantul':'Bounce','Ikat':'Tie','Getar':'Vibrate','Fokus':'Focus','Bidik':'Aim','Yoyo':'Yoyo','Mendarat':'Land','Pompa':'Pump','Tiup':'Blow','Kocok':'Shake','Sapu':'Sweep',
'Tahan… lepas saat bola di antara dua garis hijau!':'Hold… release when the ball is between the two green lines!','Tahan untuk menerbangkan layang, lepas saat layang di antara dua garis hijau':'Hold to fly the kite, release when the kite is between the two green lines','LEPAS sekarang!':'RELEASE now!','Tahan terus…':'Keep holding…','Tahan lagi…':'Hold again…','Tekan & tahan':'Press & hold','Belum sampai garis hijau — tahan lagi ya':'Not at the green line yet — keep holding','Kelewat jauh — lepas tepat di antara dua garis hijau':'Too far — release right between the two green lines','Kelewat tinggi — lepas tepat di antara dua garis hijau':'Too high — release right between the two green lines','Belum sampai garis hijau — tahan sedikit lagi':'Not at the green line yet — hold a little longer',
/* 3D / misc */
'Pelan-pelan saja, tidak perlu terburu-buru.':'Take it slow, no need to rush.','Jangan ditiru di rumah, cukup ditonton.':'Do not copy at home, just watch.',
/* editor / geom labels */
'Pemicu':'Triggers','Ulangi':'Repeat','Tunggu':'Wait','Selesai':'Done','Mulai':'Start','Hitung lagi, ya':'Count again, okay','Jawaban tepat!':'Correct answer!',
'Cocok!':'Match!','Bukan itu, coba lagi':'Not that one, try again','Seimbang!':'Balanced!','Belum seimbang, ulangi':'Not balanced yet, try again','Meleset':'Missed','Sorotan tepat!':'Beam on target!',
'Tuangan pas!':'Perfect pour!','Tumpah!':'Spilled!','Kunci pas!':'Key fits!','Putar kunci':'Turn the key','Potongan rapi!':'Clean cut!','Semua pasangan ketemu!':'All pairs found!',
'Nabrak dinding!':'Hit the wall!','Sampai tujuan!':'Reached the goal!','Es mencair!':'Ice melts!','Gelembung pecah semua!':'All bubbles popped!','Babat habis!':'Mowed down!','Di lubang lain!':'In another hole!',
'Urutan lengkap!':'Complete sequence!','Coba lagi, pelan-pelan':'Try again, slowly','Selesai':'Done','Hitungan tepat!':'Exact count!','Pola pas!':'Pattern matches!','Perhatikan polanya lagi':'Watch the pattern again',
'Lanjutkan polanya!':'Continue the pattern!','Sortir rapi!':'Neatly sorted!','Bukan kotak itu':'Not that box','Warna ini masuk kotak mana?':'Which box does this colour go in?','Kotak ':'Box ',
'Buang sampah benar!':'Trash sorted correctly!','Lihat jenis bendanya lagi':'Check the item type again','Ini apa?':'What is this?','DAUR ULANG':'RECYCLE','SAMPAH':'TRASH','Ketemu yang beda!':'Found the different one!',
'Itu sama, cari lagi':'Those are the same, look again','Mana yang berbeda?':'Which one is different?','Bayangan cocok!':'Shadow matches!','Belum cocok, lihat bentuknya':'Not a match, check the shape','Mana bayangan ':'Which shadow ',
'Ejaan benar: ':'Correct spelling: ','Coba huruf lain':'Try another letter','Susun kata:':'Arrange the word:','Label benar!':'Correct label!','Bukan itu namanya':'That is not its name','Bentuk apa ini?':'What shape is this?',
'Warna pas semua!':'All colours match!','Warnanya belum sama':'The colours do not match yet','Mana warna ini?':'Which colour is this?','Jembatan jadi!':'The bridge is done!','Jurang':'Chasm','TAMAT':'THE END',
/* readings */
'PANAAAS!!':'HOOOT!!','WUSSS... jatuh':'WHOOSH... fall','FSS.. padam':'FSS.. out','BRUK! roboh':'THUD! topples','WUUUSH! kebalik':'WHOOSH! flips','KLEK! ketarik':'CLICK! pulled',
'FSSSS!':'FSSSS!','BYURR!':'SPLASH!','WIIIING!':'WHIRRR!','WUUUNG!':'WHOOSH!','KRAK!':'CRACK!','DOR!':'POP!','KLIK!':'CLICK!','PRETAK!':'CRACK!','BRAKK!':'CRASH!','DUGG!':'THUD!',
'LELEH!':'MELT!','GYUUK!':'GLUG!','TRIIIING!':'RRRING!','SILAUI!':'DAZZLE!','GROOAAK!':'GROAN!','WUUUSH!':'WHOOSH!','HMMM?':'HMMM?','WXSS!':'WHOOSH!','BYUUUR!':'SPLASH!','SLAAAP!':'SLAP!',
'KLETAK!':'CLACK!','BYURR!':'SPLASH!','BRUNDUNG!':'CRASH!','TIK.. TOK..':'TICK.. TOCK..','KLIK-KLIK!':'CLICK-CLICK!','WUUUUNG!':'WHOOSH!','KLETIK!':'CLICK!','FSSSS!':'PSSST!','PFUUH!':'POOF!',
'JEPRRET!':'SNAP!','KREERK!':'CREAK!','SRET!':'SWISH!','KILAUI!':'GLINT!','GLUTUK!':'GLUG!','NGEEENG!':'VROOM!','KRUSUK!':'RUSTLE!','KRAKK!':'CRACK!','DUARR!':'BOOM!','TANG! TANG!':'CLANG! CLANG!',
'KEDIP! KEDIP!':'BLINK! BLINK!','GLOYOR!':'SPLAT!','WASPAADA!':'WATCH OUT!','ENGAP!':'GASP!','KELILING!':'CIRCUMFERENCE!','SISI × SISI!':'SIDE × SIDE!','LEBAR × PANJANG!':'WIDTH × LENGTH!',
'5 SISI!':'5 SIDES!','UBIN RAPI!':'TILED NEATLY!','LANCIP!':'ACUTE!','SILANG!':'CROSSING!','SIMETRI!':'SYMMETRY!','SETENGAH!':'HALF!','8 SISI!':'8 SIDES!','AYUN!':'SWING!','TERBANG!':'FLY!',
'OLENG!':'WOBBLE!','DOR!':'POP!','TERANGKAT!':'LIFTED!','BERPUTAR!':'SPINNING!','MUTER!':'SPIN!','SEIMBANG?':'BALANCED?','BOING!':'BOING!','MELUNCUR!':'SLIDE!','NAIK!':'UP!','KLEK!':'CLICK!',
'GURUK!':'RUMBLE!','GEDUBRAK!':'CRASH!','SSSHH!':'SSSHH!','KEMBALI!':'RETURN!','JANGAN!':'DON\'T!','WUSSS!':'WHOOSH!','OLENG!':'WOBBLE!','WASPAADA!':'WATCH OUT!',
'Ketuk untuk mulai!':'Tap to start!','Tahan untuk mengayuh, ketuk untuk melompat!':'Hold to pedal, tap to jump!','Ketuk hewan yang muncul!':'Tap the animal that appears!','Tahan untuk menghangatkan es!':'Hold to warm the ice!','Ketuk pelan-pelan untuk menggoyang':'Tap gently to rock it','Panas! Tunggu sebentar ya…':'Hot! Wait a moment…','Arahkan cahaya ke titik kecil!':'Aim the light at the small spot!','Tarik ke KIRI untuk ancang-ancang, lalu lepas!':'Pull LEFT to wind up, then release!',
'Siap…':'Ready…',
'Mulai…':'Go…',
'Lihat dulu, lalu tirukan ya!':'Watch first, then copy!',
'Tahan layar untuk meniup':'Press and hold to blow',
'Ketuk pelan-pelan untuk menggoyang lembut':'Tap gently to rock it softly',
'Ketuk untuk lanjut':'Tap to continue',
'Ketuk saat jarum melewati zona hijau':'Tap when the needle crosses the green zone',
'Geser pelan-pelan: tangkap yang baik, lewati batu':'Slide slowly: catch the good ones, pass the rocks',
'Sentuh balonnya — biarkan melayang ke langit':'Touch the balloon — let it float to the sky',
'Ketuk hewan yang muncul — sapa dengan lembut':'Tap the animal that appears — greet it gently',
'Tahan layar untuk menghangatkan es pelan-pelan':'Press and hold to warm the ice slowly',
'Ketuk sasaran yang bergerak pelan':'Tap the slowly moving target',
'Ketuk untuk melompat kecil melewati batu — tidak usah buru-buru':'Tap for a small hop over the stone — no hurry',
'Ketuk untuk memutar roda gigi':'Tap to turn the gears',
'Ketuk pelan-pelan untuk mengisi baterai':'Tap gently to charge the battery',
'Tiup satu kali, satu ketukan':'Blow once, one tap',
'Ketuk untuk melompat dan kumpulkan bintang!':'Tap to jump and collect stars!',
'Geser pelan-pelan untuk menangkap ikan. Batu cukup dilewati.':'Slide gently to catch fish. Just pass the rocks.',
'Geser untuk menangkap benda baik, lewati yang berbahaya!':'Slide to catch good things, pass the dangerous ones!',
'Geser untuk menyetir dan ambil bintang!':'Slide to steer and collect stars!',
'Ketuk tombol − dan + untuk menjaga alam tetap seimbang!':'Tap − and + to keep nature balanced!',
'Mode tenang':'Calm mode',
'Tenang':'Calm',
'BINTANG 0':'STARS 0',
};

/* caps: phrase after "Eksperimen #n: " */
const CAPS={
'menunggu ubi oven jadi hangat':'waiting for the oven potato to get warm','mengenal stopkontak yang aman':'getting to know a safe wall socket','melihat benda berat dari jarak aman':'watching a heavy object from a safe distance',
'mencari tempat aman saat ada petir':'finding a safe place when lightning strikes','mengenal rel kereta dari balik pagar':'getting to know train tracks from behind the fence','berlari sambil melihat jalan':'running while watching the road',
'meluncurkan roket mainan di lapangan':'launching a toy rocket in the field','meniup balon secukupnya':'blowing a balloon just enough','menjauhkan magnet kuat dari HP':'keeping a strong magnet away from phones',
'bermain skateboard pakai helm':'skateboarding with a helmet','memfokuskan cahaya dengan kaca pembesar':'focusing light with a magnifying glass','membuka soda dengan pelan':'opening soda slowly',
'memegang payung saat angin kencang':'holding an umbrella in strong wind','menjauhkan lilin dari kertas':'keeping a candle away from paper','es krim ditinggal di bawah matahari':'ice cream left under the sun',
'membawa ember air dengan seimbang':'carrying a bucket of water balanced','mengamati kincir angin berputar':'watching a pinwheel spin','mendengar bunyi weker':'hearing an alarm clock ring',
'menyorot dinding dengan senter':'shining a flashlight on the wall','memeriksa tangga sebelum dipakai':'checking a ladder before use','melempar bola di lapangan terbuka':'throwing a ball in an open field',
'menerbangkan layang-layang di tanah lapang':'flying a kite in an open field','bermain jungkat-jungkit bergantian':'taking turns on the seesaw','mengamati kuatnya cangkang telur':'observing how strong an eggshell is',
'mengenali jamur tanpa memegangnya':'identifying mushrooms without touching them','menerbangkan pesawat kertas ke ruang kosong':'flying a paper plane into an empty space','melayarkan kapal kertas di baskom':'sailing a paper boat in a basin',
'membuat pelangi dengan prisma':'making a rainbow with a prism','berbicara lewat telepon kaleng':'talking through a tin can phone','memeras spons ke dalam ember':'squeezing a sponge into a bucket',
'menara buku setinggi lutut':'a knee-high tower of books','jam pasir dibalik tiap detik':'flipping the hourglass every second','membaca termometer dengan tenang':'reading a thermometer calmly',
'menjaga jarak dari kipas menyala':'keeping a distance from a running fan','mengumpulkan baterai bekas bersama orang dewasa':'collecting used batteries with an adult','meniup busa sabun ke udara':'blowing soap foam into the air',
'meregangkan karet gelang dengan hati-hati':'stretching a rubber band carefully','memutar kunci yang tersangkut':'turning a stuck key','lompat tali di tempat lapang':'jumping rope in an open space',
'memantulkan cahaya ke dinding':'reflecting light onto a wall','menyikat gigi sambil berdiri tenang':'brushing teeth standing calmly','bersepeda pakai helm di turunan':'biking with a helmet downhill',
'mengikat tali sepatu sebelum lomba':'tying shoelaces before a race','memisahkan gelas retak bersama orang dewasa':'setting aside a cracked glass with an adult','es batu mencair di genggaman':'ice melting in your grip',
'mengetuk penggaris dan mendengar getarannya':'tapping a ruler and hearing it vibrate','mengamati lampu berkedip dari jauh':'watching a blinking light from afar','memilih helm yang ukurannya pas':'choosing a helmet that fits',
'memainkan layang-layang di tanah datar':'playing with a kite on flat ground','merasakan napas dengan santai':'feeling your breath calmly','lingkaran menggelinding sejauh kelilingnya':'a circle rolling one circumference',
'lipat sudut segitiga jadi garis lurus':'folding triangle corners into a straight line','persegi, semua sisinya sama panjang':'a square, all sides equal','persegi panjang melar, luasnya p × l':'a stretching rectangle, area p × l',
'segi lima beraturan bergoyang':'a regular pentagon swaying','segi enam menyusun seperti sarang lebah':'hexagons tiling like a honeycomb','bintang berputar, titiknya lancip-lancip':'a spinning star with sharp points',
'belah ketupat dan diagonalnya yang bersilangan':'a rhombus and its crossing diagonals','hati yang simetris ditepuk-tepuk':'a symmetrical heart patted','setengah lingkaran dibagi diameter':'a semicircle split by its diameter',
'segi delapan beraturan berputar':'a regular octagon spinning','sudut siku-siku 90° ala pojok buku':'a 90° right angle like a book corner','gajah mainan naik ayunan':'a toy elephant on a swing',
'balon udara raksasa mengangkat kucing':'a giant hot-air balloon lifting the cat','kapal layar miring diterpa angin':'a sailboat tilting in the wind','pesta konfeti':'a confetti party',
'katrol mengangkat peti berat':'a pulley lifting a heavy crate','kincir air diguyur sungai mini':'a water wheel splashed by a mini river','gasing raksasa berputar makin miring':'a giant top spinning and tilting',
'timbangan - gajah melawan kucing':'a balance - elephant versus cat','timbangan — gajah melawan kucing':'a balance — elephant versus cat','kereta luncur salju menabrak gundukan':'a snow sled hitting a mound',
'bola pantai raksasa tertiup angin':'a giant beach ball blown by wind','kucing meluncur pakai parasut':'the cat gliding with a parachute','chairlift mengangkat kucing naik bukit':'a chairlift carrying the cat uphill',
'bianglala kucing berputar paling atas':'the cat\'s Ferris wheel at the very top','perahu kertas diombang-ambing gelombang':'a paper boat tossed by waves','baterai raksasa menyalakan lampu kota':'a giant battery lighting the city lamps',
'magnet raksasa menarik gerobak besi':'a giant magnet pulling an iron cart','longsor salju menuruni lereng curam':'an avalanche sliding down a steep slope','memecah balok es mainan':'breaking a toy ice block',
'tangki air bocor menyemprot jauh':'a leaking water tank spraying far','bumerang kertas terbang dan kembali':'a paper boomerang flying and returning','mengamati balon yang membesar':'watching a balloon grow',
'magnet menarik klip besi':'a magnet pulling an iron clip','kaca pembesar di bawah matahari':'a magnifying glass under the sun','mengamati bulan dengan teropong':'observing the moon with a telescope',
'gasing berputar lalu roboh':'a top spinning then toppling','yoyo naik-turun di talinya':'a yoyo going up and down its string','parasut mainan jatuh pelan':'a toy parachute falling slowly',
'memompa roket air secukupnya':'pumping a water rocket just enough','pelampung renang bocor pelan-pelan':'a swim ring leaking slowly','membuka botol soda dengan pelan':'opening a soda bottle slowly',
'menyapu dengan tenang':'sweeping calmly','meniup peluit jauh dari telinga':'blowing a whistle away from ears','mengamati uap air hangat dari jarak aman':'watching warm steam from a safe distance',
'lompat tali di lantai kering':'jumping rope on a dry floor','menyusun buku di lantai datar':'stacking books on a flat floor','menggeser gelas ke tengah meja':'sliding a glass to the middle of the table',
'mengelap busa sabun di lantai':'wiping soap foam off the floor','merapikan tali telepon kaleng':'tidying the tin can phone string','menjauhkan kipas dari gorden':'keeping the fan away from the curtain',
'senter redup digoyang-goyang':'shaking a dim flashlight','Panggung demo: gag kucing':'Demo stage: cat gags','Tamat. Sampai jumpa di eksperimen berikutnya!':'The End. See you in the next experiment!'
};

/* ---------------- regex rules (dynamic Indonesian patterns) ---------------- */
const RULES=[
[/^Adegan (\d+)\/(\d+)$/i,'Scene $1/$2'],
[/^SKOR (\d+)$/i,'SCORE $1'],[/^NYAWA (\d+)$/i,'LIVES $1'],[/^SISA (\d+)$/i,'TIME $1'],
[/^Eksperimen #(\d+):\s*(.+)$/i,(m,n,rest)=>'Experiment #'+n+': '+(CAPS[rest.trim()]||fallback(rest))],
[/^Eksperimen #(\d+):\s*/i,'Experiment #$1: '],
[/^Level (\d+):\s*(.+?) variasi (\d+)$/i,(m,n,rest,v)=>'Level '+n+': '+(EXACT_LOW[rest.trim().toLowerCase()]||fallback(rest))+' variant '+v],
[/^Level (\d+):\s*/i,'Level $1: '],
[/^Panggung demo: gag kucing$/i,'Demo stage: cat gags'],
[/^Tamat\. Sampai jumpa di eksperimen berikutnya!$/i,'The End. See you in the next experiment!'],
[/^Ronde (\d+)\/(\d+)/i,'Round $1/$2'],[/^Ronde (\d+)\b/i,'Round $1'],[/^Balikan (\d+)\/3/i,'Flips $1/3'],[/^Pas (\d+)\/3/i,'On target $1/3'],
[/^Giliran$/i,'Turn'],[/^([A-Za-z ]+?) (\d+) kotak$/i,(m,w,n)=>'$1 '+n+' squares'],
[/^Jejak roda: (\d+)% keliling$/i,'Wheel trail: $1% of circumference'],
[/^Angin (\d+)×\s+Dorongan (\d+)×$/i,'Wind $1× Push $2×'],[/^Angin belum ada$/i,'No wind yet'],
[/^Sudut ([0-9]+)°$/i,'Angle $1°'],[/^([0-9.]+)°$/i,'$1°'],
[/^Tebak dulu:\s*(.*)$/i,'Guess first: $1'],[/^Guess first:\s*(.*)$/i,'Guess first: $1'],
[/^KUIS:\s*/i,'QUIZ: '],
[/^Skor kuis: (\d+)/i,'Quiz score: $1'],
[/^SKOR (\d+)/i,'SCORE $1'],
[/^Hitung .*$/i,'Count again'],
[/^Ganti sisi! Tap KIRI$/i,'Switch sides! Tap LEFT'],[/^Ganti sisi! Tap KANAN$/i,'Switch sides! Tap RIGHT'],
[/^Sekarang: KANAN ▶$/i,'Now: RIGHT ▶'],[/^Sekarang: ◀ KIRI$/i,'Now: ◀ LEFT'],
[/^Balikan (\d+)\/3$/i,'Flips $1/3'],
[/^Pas (\d+)\/3$/i,'On target $1/3'],
[/^Mana bayangan (.+)$/i,'Which shadow $1'],
[/^Mana warna ini\?$/i,'Which colour is this?'],
[/^Kotak (.+)$/i,'Box $1'],
[/^Cocok! (.+)$/i,'Match! $1'],
[/^Pas! (.+)$/i,'On target! $1'],
[/^Bagus! Ronde (\d+) dari 3 — (.+)$/i,(m,n,rest)=>'Nice! Round '+n+' of 3 — '+(EXACT[rest]||EXACT_LOW[rest.toLowerCase()]||fallback(rest))],
[/^Bagus! Ronde (\d+) dari 3, (.+)$/i,(m,n,rest)=>'Nice! Round '+n+' of 3, '+(EXACT[rest]||EXACT_LOW[rest.toLowerCase()]||fallback(rest))],
[/^Bagus! Ronde (\d+)$/i,'Nice! Round $1'],
[/^([A-Za-z][A-Za-z ]{2,}) variasi (\d+)$/i,(m,w,n)=>{const t=EXACT_LOW[w.trim().toLowerCase()]||wordFallback(w.trim());return t+' variant '+n}],
[/^([A-Za-z][A-Za-z ]{2,}) di adegan ini bergerak sesuai fisikanya — lihat sampai selesai, jangan ditebak\.\s*(.*)$/i,(m,w,tip)=>{const nm=EXACT_LOW[w.trim().toLowerCase()]||wordFallback(w.trim());return 'The '+nm+' in this scene moves according to physics — watch to the end, do not guess. '+(EXACT[tip.trim()]||fallback(tip.trim()))}]
];

/* word/phrase fallback for long Indonesian paragraphs (best effort, keeps meaning readable) */
const PHRASES=[
[/Mindful: berhenti sebentar, perhatikan sekeliling, dan minta bantuan orang dewasa bila ragu\.?/gi,'Mindful: pause a moment, look around, and ask an adult for help if unsure.'],
[/Berhenti sebentar, perhatikan sekeliling, dan minta bantuan orang dewasa bila ragu\.?/gi,'Pause a moment, look around, and ask an adult for help if unsure.'],
[/Jangan pernah menatap matahari langsung[^.]*\.?/gi,'Never look straight at the sun.'],
[/Jangan ditiru[^.]*\.?/gi,'Do not copy it.'],
[/Minta bantuan orang dewasa[^.]*\.?/gi,'Ask an adult for help.'],
[/Jauhkan dari (wajah|mata|mulut|telinga|anak)[^.]*\.?/gi,'Keep it away from $1.'],
[/\bJangan\b/gi,'Do not'],[/\bTidak boleh\b/gi,'Must not'],[/\bTidak\b/gi,'Not'],[/\bBukan\b/gi,'Not'],
[/\bMakin\b/gi,'The more'],[/\bSemakin\b/gi,'The more'],[/\blebih\b/gi,'more'],[/\bsama\b/gi,'same'],[/\bselalu\b/gi,'always'],[/\bsering\b/gi,'often'],
[/\bbisa\b/gi,'can'],[/\bdapat\b/gi,'can'],[/\bharus\b/gi,'must'],[/\bperlu\b/gi,'need to'],[/\bakan\b/gi,'will'],[/\bsudah\b/gi,'already'],[/\bbelum\b/gi,'not yet'],
[/\bkarena\b/gi,'because'],[/\bkalau\b/gi,'if'],[/\bjika\b/gi,'if'],[/\bsaat\b/gi,'when'],[/\bketika\b/gi,'when'],[/\bsampai\b/gi,'until'],[/\bsebelum\b/gi,'before'],[/\bsesudah\b/gi,'after'],
[/\bdi dalam\b/gi,'inside'],[/\bdi luar\b/gi,'outside'],[/\bdi atas\b/gi,'on top of'],[/\bdi bawah\b/gi,'under'],[/\bdi depan\b/gi,'in front of'],[/\bdi belakang\b/gi,'behind'],[/\bdi dekat\b/gi,'near'],[/\bdi sekitar\b/gi,'around'],
[/\bke dalam\b/gi,'into'],[/\bke luar\b/gi,'out'],[/\bke atas\b/gi,'up'],[/\bke bawah\b/gi,'down'],
[/\bdari\b/gi,'from'],[/\buntuk\b/gi,'to'],[/\bdengan\b/gi,'with'],[/\btanpa\b/gi,'without'],[/\bpada\b/gi,'on'],[/\bdalam\b/gi,'in'],[/\bbagi\b/gi,'for'],[/\boleh\b/gi,'by'],[/\bsebagai\b/gi,'as'],
[/\bini\b/gi,'this'],[/\bitu\b/gi,'that'],[/\bsemua\b/gi,'all'],[/\bsetiap\b/gi,'every'],[/\btiap\b/gi,'each'],[/\bbedua\b/gi,'both'],[/\bsebuah\b/gi,'a'],[/\bpara\b/gi,'the'],
[/\byang\b/gi,'that'],[/\bdan\b/gi,'and'],[/\batau\b/gi,'or'],[/\btapi\b/gi,'but'],[/\bkarena itu\b/gi,'therefore'],[/\bjadi\b/gi,'so'],[/\bjuga\b/gi,'also'],[/\bhanya\b/gi,'only'],
[/\badalah\b/gi,'is'],[/\bmerupakan\b/gi,'is'],[/\bmenjadi\b/gi,'become'],[/\bmembuat\b/gi,'make'],[/\bmembuatnya\b/gi,'make it'],[/\bmenyebabkan\b/gi,'cause'],[/\bmenahan\b/gi,'hold back'],[/\bmenarik\b/gi,'pull'],[/\bmendorong\b/gi,'push'],
[/\bbergerak\b/gi,'move'],[/\bberputar\b/gi,'spin'],[/\bjatuh\b/gi,'fall'],[/\bnaik\b/gi,'rise'],[/\bturun\b/gi,'go down'],[/\bpanas\b/gi,'hot'],[/\bdingin\b/gi,'cold'],[/\bair\b/gi,'water'],[/\budara\b/gi,'air'],
[/\bapi\b/gi,'fire'],[/\bcahaya\b/gi,'light'],[/\bbunyi\b/gi,'sound'],[/\bgaya\b/gi,'force'],[/\benergi\b/gi,'energy'],[/\bkalor\b/gi,'heat'],[/\bkecepatan\b/gi,'speed'],[/\bmassa\b/gi,'mass'],[/\btekanan\b/gi,'pressure'],
[/\bbenda\b/gi,'object'],[/\bbarang\b/gi,'thing'],[/\btangan\b/gi,'hands'],[/\bkaki\b/gi,'feet'],[/\bkepala\b/gi,'head'],[/\bmata\b/gi,'eyes'],[/\btelinga\b/gi,'ears'],[/\bmulut\b/gi,'mouth'],[/\bkulit\b/gi,'skin'],
[/\borang dewasa\b/gi,'an adult'],[/\bteman\b/gi,'friend'],[/\bguru\b/gi,'teacher'],[/\bkucing\b/gi,'cat'],[/\banak\b/gi,'child'],
[/\baman\b/gi,'safe'],[/\bbahaya\b/gi,'dangerous'],[/\bberbahaya\b/gi,'dangerous'],[/\bpelan\b/gi,'slowly'],[/\bhati-hati\b/gi,'carefully'],[/\bkuat\b/gi,'strong'],[/\bkencang\b/gi,'fast'],[/\bbesar\b/gi,'big'],[/\bkecil\b/gi,'small'],[/\btinggi\b/gi,'high'],[/\brendah\b/gi,'low'],[/\bberat\b/gi,'heavy'],[/\bringan\b/gi,'light'],[/\blicin\b/gi,'slippery'],[/\btajam\b/gi,'sharp'],
[/\bdi\b/gi,'at'],[/\bke\b/gi,'to'],[/\bdari\b/gi,'from']
];

/* build lowercase map for case-insensitive exact hits */
const EXACT_LOW={};
for(const k in EXACT){const lk=k.toLowerCase();if(!(lk in EXACT_LOW))EXACT_LOW[lk]=EXACT[k]}

function wordFallback(s){
  let out=' '+s+' ';
  const map={'payung':'umbrella','lilin':'candle','es krim':'ice cream','ember air':'bucket of water','kincir angin':'pinwheel','weker':'alarm clock','senter':'flashlight','tangga':'ladder','bola':'ball','layang-layang':'kite','jungkat-jungkit':'seesaw','telur':'egg','jamur':'mushroom','pesawat':'paper plane','kapal':'paper boat','prisma':'prism','telepon':'tin can phone','spons':'sponge','buku':'books','jam pasir':'hourglass','kipas':'fan','baterai':'battery','sabun':'soap','karet gelang':'rubber band','kunci':'key','tali':'jump rope','cermin':'mirror','sepatu':'shoes','gelas':'glass','penggaris':'ruler','magnet':'magnet','lup':'magnifying glass','teropong':'telescope','gasing':'spinning top','yoyo':'yoyo','parasut':'parachute','roket air':'water rocket','pelampung':'swim ring','botol':'bottle','sapu':'broom','peluit':'whistle','ubi':'potato','soda':'soda','balon':'balloon','helm':'helmet','sepeda':'bicycle','lingkaran':'circle','segitiga':'triangle','persegi panjang':'rectangle','persegi':'square','segi lima':'pentagon','segi enam':'hexagon','bintang':'star','belah ketupat':'rhombus','hati':'heart','setengah lingkaran':'semicircle','segi delapan':'octagon','variasi':'variant','menara':'tower','timbangan':'balance','kincir air':'water wheel','gajah':'elephant'};
  for(const k in map)out=out.replace(new RegExp(' '+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' ','gi'),' '+map[k]+' ');
  return out.trim();
}
function fallback(s){
  let t=s;
  if(CAPS[t])return CAPS[t];
  if(EXACT[t])return EXACT[t];
  if(EXACT_LOW[t.toLowerCase()])return EXACT_LOW[t.toLowerCase()];
  for(const [re,rp] of PHRASES)t=t.replace(re,rp);
  t=t.replace(/\s{2,}/g,' ').replace(/ ,/g,',').replace(/ \./g,'.').trim();
  return t;
}
function translate(core){
  if(!core)return core;
  const ex=EXACT[core]||EXACT_LOW[core.toLowerCase()];
  if(ex!==undefined)return ex;
  let t=core;
  for(const [re,rp] of RULES){re.lastIndex=0;if(!re.test(t))continue;re.lastIndex=0;t=t.replace(re,rp)}
  if(t!==core)return t;
  return fallback(core);
}
function CWT(raw){
  if(LOC!=='en'||raw==null)return raw;
  let s=String(raw);if(!s)return s;
  const lead=(s.match(/^\s*/)||[''])[0],tail=(s.match(/\s*$/)||[''])[0];
  const core=s.slice(lead.length,s.length-tail.length);
  if(!core)return s;
  return lead+translate(core)+tail;
}

/* ---------------- DOM translation ---------------- */
const SKIP_TAGS={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1};
const ATTRS=['aria-label','title','placeholder'];
function skipEl(el){
  if(!el||el.nodeType!==1)return false;
  if(SKIP_TAGS[el.tagName])return true;
  if(el.closest&&el.closest('#sheet,[data-i18n-skip]'))return true;
  return false;
}
function trText(n){
  if(LOC!=='en'||!n||n.nodeType!==3)return;
  const p=n.parentNode;if(!p||skipEl(p))return;
  const v=n.nodeValue;if(!v||!/[A-Za-z]/.test(v))return;
  const nv=CWT(v);
  if(nv!==v)n.nodeValue=nv;
}
function trAttrs(el){
  if(LOC!=='en')return;
  for(const a of ATTRS){const v=el.getAttribute&&el.getAttribute(a);if(v){const nv=CWT(v);if(nv!==v)el.setAttribute(a,nv)}}
  if(el.tagName==='OPTION'||el.tagName==='BUTTON'){const v=el.getAttribute('value');if(v){const nv=wordFallback(v);/* noop */}}
}
function apply(root,force){
  if(LOC!=='en'||!root)return;root=root.nodeType===1?root:(root.parentNode||root);
  if(root.nodeType!==1)return;
  try{
    if(!force&&skipEl(root))return;
    if(force&&root.id==='sheet'){/* translate sheet subtree explicitly */}
    const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode(n){
      if(n.nodeType===1){if(SKIP_TAGS[n.tagName])return NodeFilter.FILTER_REJECT;if(!force&&n.id==='sheet'||!force&&n.hasAttribute&&n.hasAttribute('data-i18n-skip'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_SKIP}
      return NodeFilter.FILTER_ACCEPT}});
    let n,arr=[];while(n=tw.nextNode()){if(n.nodeValue&&n.nodeValue.trim())arr.push(n)}
    for(const x of arr)trText(x);
    const els=[root,...root.querySelectorAll('[aria-label],[title],[placeholder]')];
    for(const el of els)if(el.nodeType===1&&(force||!skipEl(el)))trAttrs(el);
  }catch(e){}
}
let mo=null;
function startObserver(){
  if(LOC!=='en'||mo||!document.body)return;
  mo=new MutationObserver(muts=>{
    for(const m of muts){
      if(m.type!=='childList')continue;
      for(const n of m.addedNodes){
        if(n.nodeType===1){if(n.id==='sheet'||skipEl(n))continue;apply(n,false)}
        else if(n.nodeType===3)trText(n);
      }
    }
  });
  mo.observe(document.body,{childList:true,subtree:true});
}

/* ---------------- language switcher ---------------- */
function localeUrl(loc){
  loc=norm(loc)||'id';
  let p=location.pathname||'/';
  const m=p.match(/^(.*?)(?:\/(?:en|id))(?:\/.*)?$/i);
  let root=m?(m[1]||''):p.replace(/\/[^\/]*$/,'');
  if(!root)root='/';
  if(!root.endsWith('/'))root+='/';
  const qs=new URLSearchParams(location.search);qs.delete('lang');
  const query=qs.toString();
  return root+loc+'/'+(query?'?'+query:'')+(location.hash||'');
}
function setLocale(loc){
  loc=norm(loc)||'en';
  try{localStorage.setItem(LS,loc)}catch(e){}
  location.href=localeUrl(loc);
}
function injectSwitcher(){
  if(document.getElementById('langSw'))return;
  const st=document.createElement('style');
  st.id='langSwStyle';
  st.textContent='#langSw{position:fixed;top:calc(8px + env(safe-area-inset-top));right:8px;z-index:9998;display:flex;gap:3px;background:#fffdf4;border:3px solid #4a3b36;border-radius:999px;padding:3px;box-shadow:0 4px 0 #4a3b36;font:900 12px Nunito,system-ui,sans-serif}'
   +'#langSw button{border:0;border-radius:999px;background:transparent;color:#4a3b36;font:900 12px Nunito,system-ui,sans-serif;padding:5px 9px;cursor:pointer;line-height:1;min-width:32px}'
   +'#langSw button.on{background:#ffc933;color:#3a2b35;box-shadow:inset 0 0 0 2px #4a3b36}'
   +'#langSw button:active{transform:translateY(2px)}'
   +'@media(max-width:560px){#langSw{top:calc(4px + env(safe-area-inset-top));right:4px}#langSw button{padding:4px 7px;min-width:28px;font-size:11px}}'
   +'body:has(#ed[style*="flex"]) #langSw{display:none}';
  document.head.appendChild(st);
  const d=document.createElement('div');d.id='langSw';d.className='glossy-btn';d.dataset.theme='pink';d.setAttribute('role','group');d.setAttribute('aria-label','Bahasa / Language');
  d.innerHTML='<button data-l="id" class="'+(LOC==='id'?'on':'')+'" aria-label="Bahasa Indonesia">ID</button><button data-l="en" class="'+(LOC==='en'?'on':'')+'" aria-label="English">EN</button>';
  document.body.appendChild(d);
  d.querySelectorAll('button').forEach(b=>{
    b.addEventListener('pointerdown',e=>e.stopPropagation());
    b.onclick=e=>{e.preventDefault();e.stopPropagation();const l=b.dataset.l;if(l!==LOC)setLocale(l);else{try{localStorage.setItem(LS,l)}catch(err){}}};
  });
}

window.CWLOCALE=LOC;
window.CWT=CWT;
window.CWDOM=CWT;
window.CWI18N={locale:LOC,apply:apply,url:localeUrl,setLocale:setLocale,
  t:CWT,
  has:(s)=>!!(EXACT[s]||EXACT_LOW[String(s||'').toLowerCase()])};
/* Start as early as possible to catch dynamically injected menu content */
function initI18n(){
  if(document.body){apply(document.body,false);injectSwitcher();startObserver()}
}
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',initI18n);
}else{
  /* body already exists (script loaded defer/async or after body) */
  initI18n();
}
})();
