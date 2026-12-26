// Rekam/preview headless ringan (CDP native, nol dependensi).
// Pakai: node tools/rekam_headless.cjs probe
//        node tools/rekam_headless.cjs record <SD|SMP|SMA|CODING> [subjectKw]
//        node tools/rekam_headless.cjs record-all
// Ringan untuk Athlon: 800x450, screencast JPEG q50 tiap 4 frame (~15fps),
// ffmpeg libx264 ultrafast threads=1 kalau tersedia. Tiap fase dibatasi timeout.
const { spawn, spawnSync } = require('child_process');
const fs = require('fs'); const path = require('path'); const http = require('http');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'preview', 'rekam');
const CHROME = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe']
  .find(p => fs.existsSync(p));
const PORT = 9333, PHASE_MS = 110000; // < 2 menit per fase
const sleep = ms => new Promise(r => setTimeout(r, ms));
const deadline = () => Date.now() + PHASE_MS;
function get(u) { return new Promise((res, rej) => { http.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(d)); }).on('error', rej); }); }
function put(u) { return new Promise((res, rej) => { const q = http.request(u, { method: 'PUT' }, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(d)); }); q.on('error', rej); q.end(); }); }

class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pend = new Map(); this.onEvent = null;
    ws.onmessage = m => { const j = JSON.parse(m.data);
      if (j.id && this.pend.has(j.id)) { const p = this.pend.get(j.id); this.pend.delete(j.id);
        j.error ? p.rej(new Error(JSON.stringify(j.error))) : p.res(j.result); }
      else if (this.onEvent) this.onEvent(j); }; }
  send(method, params = {}) { const id = ++this.id;
    return new Promise((res, rej) => { this.pend.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params })); }); }
  async ev(expr) { const r = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value; }
}

async function boot() {
  if (!CHROME) throw new Error('Chrome/Edge tidak ditemukan');
  const srv = spawn('node', ['serve.cjs'], { cwd: ROOT, stdio: 'ignore', windowsHide: true });
  for (let i = 0; i < 40; i++) { try { await get('http://127.0.0.1:8123/'); break; } catch { await sleep(250); } }
  const profile = path.join(process.env.TEMP || 'C:\\Temp\\muse-tmp\\opencode', 'edu-headless-' + Date.now());
  fs.mkdirSync(profile, { recursive: true });
  const ch = spawn(CHROME, ['--headless=new', '--disable-gpu', '--disable-extensions',
    '--disable-background-networking', '--mute-audio', '--no-first-run', '--autoplay-policy=no-user-gesture-required',
    '--force-device-scale-factor=1', '--window-size=800,450',
    '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, 'about:blank'],
    { stdio: 'ignore', windowsHide: true });
  let wsUrl = null;
  for (let i = 0; i < 40 && !wsUrl; i++) {
    try { const t = await get(`http://127.0.0.1:${PORT}/json/list`); const a = JSON.parse(t);
      const pg = a.find(x => x.type === 'page'); if (pg) wsUrl = pg.webSocketDebuggerUrl; } catch {}
    if (!wsUrl) await sleep(250); }
  if (!wsUrl) throw new Error('CDP tidak terhubung');
  const ws = new WebSocket(wsUrl); await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  const cdp = new CDP(ws);
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 800, height: 450, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: 'http://127.0.0.1:8123/' });
  const dl = deadline();
  while (Date.now() < dl) {
    try { if (await cdp.ev("document.readyState==='complete'&&!!document.querySelector('#stage,canvas,main')&&document.body.classList.contains('siap')!==false")) break; } catch {}
    await sleep(200); }
  await sleep(1500);
  const killTree = p => { if (p && p.pid) { try { spawnSync('taskkill', ['/PID', String(p.pid), '/T', '/F'], { stdio: 'ignore' }); } catch {} try { p.kill(); } catch {} } };
  return { cdp, kill: () => { try { ws.close(); } catch {} killTree(ch); killTree(srv); } };
}

const tap = async (cdp, x, y, wait = 350) => {
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await sleep(90);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  await sleep(wait); };
const drag = async (cdp, x0, y0, x1, y1, wait = 350) => {
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: x0, y: y0, button: 'left', clickCount: 1 });
  for (let i = 1; i <= 10; i++) { await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: x0 + (x1 - x0) * i / 10, y: y0 + (y1 - y0) * i / 10, button: 'left' }); await sleep(30); }
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: x1, y: y1, button: 'left', clickCount: 1 });
  await sleep(wait); };
const shot = async (cdp, file) => { const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(file, Buffer.from(r.data, 'base64')); };
// koordinat stage (800x450) -> client px
const clientXY = async (cdp, x, y) => cdp.ev(`(()=>{const r=cv.getBoundingClientRect();
  const k=cv.width/innerWidth; return [r.left+(${x}* (typeof S!=='undefined'?S:1))/ (typeof S!=='undefined'?1:1), 0]})()`).catch(() => null);

async function probe(cdp) {
  const out = await cdp.ev(`(()=>{const res={GN,LVlen:LV.map(a=>a.length),gi,cur,NAVst:NAV.st,
    rect:(()=>{const r=cv.getBoundingClientRect();return[r.left,r.top,r.width,r.height]})(),
    cv:[cv.width,cv.height],inner:[innerWidth,innerHeight],S:typeof S!=='undefined'?S:null,
    ox:typeof ox!=='undefined'?ox:null,oy:typeof oy!=='undefined'?oy:null,
    typeofGeo:typeof geo,tileAt:typeof tileAt,subjGrades:{}};
    const gi0=gi;
    for(let g=0;g<GN.length;g++){gi=g;try{NAV.subj();res.subjGrades[GN[g]]=NAV.sj.map(([s,ix])=>[s,ix.length,ix[0]])}catch(e){res.subjGrades[GN[g]]='ERR '+e}}
    gi=gi0;NAV.subj();
    return res})()`);
  console.log(JSON.stringify(out, null, 1));
  return out;
}

// kelas target: indeks grade pertama yang namanya mengandung token ini.
const TARGETS = {
  SD: g => /^SD/.test(g), SMP: g => /^SMP/.test(g), SMA: g => /^SMA/.test(g),
};
// subject pilihan per jenjang (keyword, urutan preferensi)
const SUBJ_PREF = {
  SD: ['matematika', 'numerasi', 'bahasa'], SMP: ['matematika', 'fisika', 'ipa', 'bahasa'],
  SMA: ['fisika', 'matematika', 'kimia'], CODING: ['informatika', 'teknologi', 'komputer', 'logika', 'coding'],
};

async function record(cdp, keyIn, subjKw) {
  const key = keyIn.toUpperCase(); const t0 = Date.now(); const dl = deadline();
  fs.mkdirSync(OUT, { recursive: true });
  const dir = path.join(OUT, key.toLowerCase()); fs.mkdirSync(dir, { recursive: true });
  // --- resolusi grade+subject dari runtime (bukan hardcode) ---
  const plan = await cdp.ev(`(()=>{const K=${JSON.stringify(key)}, PREF=${JSON.stringify(SUBJ_PREF[key]||[])};
    let giT=-1, sT=0;
    if(K==='CODING'){ giT=10; gi=giT; NAV.subj(); } // SMP 9 · Informatika (biner) — coding tidak punya jenjang sendiri di GN
    else { giT=GN.findIndex(n=>new RegExp('^'+K).test(n)); gi=giT; NAV.subj(); }
    for(const p of PREF){ sT=NAV.sj.findIndex(([s])=>s.toLowerCase().includes(p)); if(sT>=0)break; }
    if(sT<0)sT=0;
    const sj=NAV.sj[sT];
    return {gi:giT, grade:GN[giT], subj:sj[0], sel:sT, first: sj[1][0], count: sj[1].length, sjAll: NAV.sj.map(([s,ix])=>[s,ix.length])};
  })()`);
  console.log('[plan]', key, JSON.stringify(plan));
  if (plan.gi < 0) throw new Error('grade ' + key + ' tidak ditemukan');
  // --- mulai screencast ---
  const frames = []; let seq = 0, meta = [];
  cdp.onEvent = j => { if (j.method === 'Page.screencastFrame') { const { data, metadata, sessionId } = j.params;
    const f = path.join(dir, 'f' + String(seq).padStart(5, '0') + '.jpg');
    fs.writeFileSync(f, Buffer.from(data, 'base64')); frames.push(f); meta.push(metadata.timestamp);
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); seq++; } };
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 50, maxWidth: 800, maxHeight: 450, everyNthFrame: 4 });
  const left = () => dl - Date.now();
  const state = () => cdp.ev(`JSON.stringify({cur,gi,li,nav:NAV.st,sel:NAV.sel,m:typeof L!=='undefined'&&L?L.m:null,s:typeof L!=='undefined'&&L?L.s:null,done:typeof done!=='undefined'?done:null})`).catch(() => '{}');
  // Fase 1: menu kelas -> tap tile grade (koordinat dari geo()/tileAt runtime, fallback scroll)
  await cdp.ev(`cur='nav';NAV.st=0;`).catch(() => {});
  await sleep(700);
  await shot(cdp, path.join(dir, '00_menu_kelas.png'));
  // geo() asli ada di dalam closure v28/v46 (tidak global) -> rumus v46_menu.js direplikasi persis di sini.
  const tapItem = async (labelTest) => {
    for (let tries = 0; tries < 14 && left() > 8000; tries++) {
      const hit = await cdp.ev(`(()=>{try{const items=NAV.items(),n=items.length,cw=cv.width,ch=cv.height,k=cw/innerWidth;
        const sf0=(window.SAFE||{}),sf={t:(sf0.t||0)*k,r:(sf0.r||0)*k,b:(sf0.b||0)*k,l:(sf0.l||0)*k};
        const isLv = NAV.st===2;
        // geometri grid v46 (bukan level)
        const top=ch*.20+sf.t,bottom=ch*.835-sf.b,availH=Math.max(ch*.3,bottom-top),availW=cw-sf.l-sf.r-cw*.05;
        const gap=Math.max(10*k,Math.min(ch*.035,cw*.02)); let best=null;
        for(let cols=1;cols<=Math.min(8,n);cols++){const rows=Math.ceil(n/cols),s=Math.min((availW-(cols-1)*gap)/cols,(availH-(rows-1)*gap)/rows);if(!best||s>best.s)best={cols,rows,s}}
        const cols=best.cols,s=Math.min(best.s,ch*.32),cwid=cols*s+(cols-1)*gap,pad=sf.l+cw*.025+(availW-cwid)/2;
        const y0=top+Math.max(0,(availH-(best.rows*s+(best.rows-1)*gap))/2);
        // geometri level v46
        const lcols=Math.max(3,Math.min(5,Math.ceil(n/2))),lpad=cw*.06+(sf.l+sf.r)/2,lcellW=(cw-lpad*2)/lcols,lcellH=ch*.285,ly0=ch*.215+sf.t;
        for(let i=0;i<items.length;i++){ if(!(${labelTest})(items[i]))continue;
          let x,y;
          if(isLv){x=lpad+(i%lcols)*lcellW+lcellW/2;y=ly0+((i/lcols)|0)*lcellH+lcellH*.4}
          else{x=pad+(i%cols)*(s+gap)+s/2;y=y0+((i/cols)|0)*(s+gap)+s/2}
          if(x<0||x>innerWidth||y<0||y>innerHeight)return{scroll:1,i,x,y};return{x:x/k,y:y/(ch/innerHeight)} }
        return null}catch(e){return{err:String(e)}}})()`);
      if (!hit) return false;
      if (hit.err) { console.log('tapItem err', hit.err); return false; }
      if (hit.scroll) { await drag(cdp, 650, 225, 200, 225, 300); continue; }
      await tap(cdp, hit.x, hit.y, 600); return true; }
    return false; };
  await tapItem(`it=>it.kind==='grade'&&it.i===${plan.gi}`);
  console.log('[f1 menu kelas]', await state(), left() + 'ms left');
  await shot(cdp, path.join(dir, '01_menu_mapel.png'));
  // Fase 2: menu mapel -> subject pilihan. Kalau tap miss, set state langsung (tetap via NAV runtime).
  const okSubj = await tapItem(`it=>it.kind==='subj'&&String(it.label).toLowerCase()===${JSON.stringify(plan.subj.toLowerCase())}`);
  if (!okSubj || JSON.parse(await state()).nav !== 2) {
    await cdp.ev(`gi=${plan.gi};NAV.subj();NAV.sel=${plan.sel};NAV.ix=NAV.sj[${plan.sel}][1];NAV.st=2;`); await sleep(600); }
  console.log('[f2 mapel]', await state());
  await shot(cdp, path.join(dir, '02_pilih_level.png'));
  // Fase 3: level pertama -> tap
  const okLv = await tapItem(`it=>it.kind==='level'&&it.n===${plan.first}`);
  if (!okLv) { await cdp.ev(`gi=${plan.gi};li=${plan.first};cur='play';startLevel();`); await sleep(800); }
  console.log('[f3 level]', await state());
  await sleep(2500);
  await shot(cdp, path.join(dir, '03_bermain.png'));
  // Fase 4: gameplay singkat — gerak kecil biar video hidup, lalu coba menang bila modul simpel terdeteksi.
  const act = await cdp.ev(`(()=>{const o={m:typeof L!=='undefined'&&L?L.m:null,t:typeof L!=='undefined'&&L?L.t:null,p:typeof L!=='undefined'&&L?L.p:null,
    prg:window.__PRG,prgt:window.__PRGT};
    try{o.X=typeof L!=='undefined'&&L&&L.X?JSON.parse(JSON.stringify(L.X,(k,v)=>typeof v==='function'?undefined:v)):null}catch(e){o.X='err'}
    try{o.S=typeof L!=='undefined'&&L&&L.S?JSON.parse(JSON.stringify(L.S,(k,v)=>typeof v==='function'?undefined:v)):null;
      if(o.S){for(const kk of ['flyers','spark'])delete o.S[kk]; if(o.S.toks)o.S.toks=o.S.toks.length}}catch(e){o.S='err'}
    try{o.labk=typeof lab!=='undefined'&&L&&L.X?Object.keys(lab[L.X.k]||{}):null}catch(e){}
    try{if(typeof LT!=='undefined')o.LT={f:LT.f,o:LT.o,s:LT.s,gr:(LT.gr||[]).length,cr:(LT.cr||[]).length,stirT:LT.stirT}}catch(e){}
    try{if(typeof LW!=='undefined'&&LW.lt)o.LW={sp:LW.sp,sl:LW.sl.map(s=>({ch:s.ch,x:Math.round(s.x),y:Math.round(s.y),f:!!s.f})),lt:LW.lt.map(l=>({ch:l.ch,x:Math.round(l.x),y:Math.round(l.y),hx:Math.round(l.hx),hy:Math.round(l.hy),in:l.in}))}}catch(e){}
    return o})()`).catch(() => ({}));
  console.log('[f4 modul]', JSON.stringify(act).slice(0, 900));
  fs.writeFileSync(path.join(dir, 'state.json'), JSON.stringify(act, null, 1));
  // --- solver per modul (pointer ASLI ke tombol/sasaran, bukan set done) ---
  let solved = false;
  try {
    if (act.m === 'v25alg' && act.S && act.S.lx != null) {
      // balok: 0=-x 1=+x 2=-1 3=+1, pusat dari toks v49 (52+i*186,332,148x72)
      const C = i => [52 + i * 186 + 74, 368];
      for (let i = 0; i < Math.max(0, act.S.lx - 1) && left() > 20000; i++) { const [x, y] = C(0); await tap(cdp, x, y, 320); }
      for (let i = 0; i < act.S.ln && left() > 20000; i++) { const [x, y] = C(2); await tap(cdp, x, y, 320); }
      await sleep(600); solved = JSON.parse(await state()).done;
    } else if (act.m === 'lab' && act.X && act.X.k === 'tap' && act.X.g === 'fill') {
      // keran knob(230,101): putar pelan (closed-loop baca LT.f), tutup, koreksi KURAS bila kepenuhan
      const lt = () => cdp.ev(`(()=>{try{return{f:LT.f,o:LT.o}}catch(e){return{f:null,o:null}}})()`);
      const pt = a => [230 + 38 * Math.cos(a), 101 + 38 * Math.sin(a)];
      const tgt = act.X.t, tol = act.X.tol || .05;
      const down = async (x, y) => cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      const move = async (x, y) => cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y, button: 'left' });
      const up = async (x, y) => cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
      for (let round = 0; round < 4 && !solved && left() > 20000; round++) {
        let st = await lt(); if (st.f == null) break;
        if (st.f > tgt + tol) { // kebanyakan -> tahan KURAS (618,368)
          let [x, y] = [618, 368]; await down(x, y);
          for (let i = 0; i < 40; i++) { await sleep(110); st = await lt(); if (st.f <= tgt - .01) break; }
          await up(x, y); await sleep(1000); } else if (st.f < tgt - tol) {
          let a = -Math.PI / 2; let [sx, sy] = pt(a); await down(sx, sy);
          for (let i = 1; i <= 10; i++) { a += .16; const [x, y] = pt(a); await move(x, y); await sleep(95);
            st = await lt(); if (st.f >= tgt - .015) break; }
          // tutup keran: putar balik cepat
          for (let i = 1; i <= 8; i++) { a -= .22; const [x, y] = pt(a); await move(x, y); await sleep(28); }
          await up(...pt(a)); await sleep(1100); }
        else await sleep(1000); // sudah di zona: tunggu hold 0,8 dtk menang
        solved = JSON.parse(await state()).done; }
    } else if (act.m === 'lab' && act.X && act.X.k === 'binary') {
      const bn = await cdp.ev(`(()=>{try{return{b:[...BN24.b],tg:BN24.tg}}catch(e){return null}})()`);
      if (bn) for (let i = 0; i < 8 && left() > 20000; i++) {
        const want = (bn.tg >> (7 - i)) & 1;
        if (want !== bn.b[i]) await tap(cdp, 46 + i * 91 + 40, 234, 300); }
      await sleep(700); solved = JSON.parse(await state()).done;
    } else if (act.m === 'lab' && act.X && act.X.k === 'word' && act.LW) {
      for (let pass = 0; pass < 3 && !solved && left() > 20000; pass++) {
        const lw = await cdp.ev(`(()=>{try{return{sp:LW.sp,sl:LW.sl.map(s=>({ch:s.ch,x:s.x,y:s.y,f:!!s.f})),lt:LW.lt.map(l=>({ch:l.ch,x:l.x,y:l.y,hx:l.hx,hy:l.hy,in:l.in}))}}catch(e){return null}})()`);
        if (!lw) break;
        for (let i = 0; i < lw.sl.length; i++) { const s = lw.sl[i]; if (s.f) continue;
          const cand = lw.lt.filter(l => l.in < 0 && l.ch === s.ch); if (!cand.length) continue;
          const l = cand[0]; await drag(cdp, l.hx, l.hy, s.x, s.y + 16, 280); }
        await sleep(500); solved = JSON.parse(await state()).done; }
    }
  } catch (e) { console.log('[solve err]', e.message); }
  console.log('[solve]', solved);
  // sentuh tengah layar pelan-pelan (dismiss kucing sembunyi v54 / popup), maks 3x
  for (let i = 0; i < 3 && left() > 15000 && !solved; i++) {
    await tap(cdp, 400 + i * 30 - 30, 230, 500);
    const st = JSON.parse(await state()); if (st.done) { solved = true; break; } }
  if (solved) await sleep(1600); // layar menang + hujan bintang
  await sleep(1200);
  await shot(cdp, path.join(dir, '04_akhir.png'));
  await cdp.send('Page.stopScreencast').catch(() => {}); cdp.onEvent = null;
  await sleep(400);
  // --- rakit video: durasi antar-frame dari timestamp asli, dipercepat 2x, maks <2min ---
  const SPEED = 2; let total = 0; const list = path.join(dir, 'concat.txt');
  const lines = frames.map((f, i) => { const d = i + 1 < meta.length ? Math.max(.03, (meta[i + 1] - meta[i]) / SPEED) : .08;
    total += d; return `file '${path.basename(f)}'\nduration ${d.toFixed(3)}`; });
  lines.push(`file '${path.basename(frames[frames.length - 1])}'`);
  fs.writeFileSync(list, lines.join('\n'));
  const mp4 = path.join(OUT, key.toLowerCase() + '.mp4');
  const ff = frames.length > 2 ? spawn('ffmpeg', ['-y', '-threads', '1', '-f', 'concat', '-safe', '0', '-i', list,
    '-vf', 'scale=800:450,fps=15', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '30', '-pix_fmt', 'yuv420p', mp4],
    { stdio: 'pipe' }) : null;
  if (ff) await new Promise(res => { ff.on('close', res); ff.stderr.on('data', () => {}); setTimeout(() => { try { ff.kill(); } catch {} res(); }, PHASE_MS); });
  const info = { key, plan, solved, frames: frames.length, durstPlayback: Math.round(total), mp4: ff ? mp4 : null,
    secs: Math.round((Date.now() - t0) / 1000), files: fs.readdirSync(dir).filter(f => f.endsWith('.png')) };
  fs.writeFileSync(path.join(dir, 'info.json'), JSON.stringify(info, null, 1));
  console.log('[done]', JSON.stringify(info));
  return info;
}

// ===== record2: alur eduweb-main (tab jenjang -> peta -> slot -> adegan; Coding -> editor blok) =====
async function recordEdu(cdp, keyIn) {
  const key = keyIn.toUpperCase(); const t0 = Date.now(); const dl = deadline();
  fs.mkdirSync(OUT, { recursive: true });
  const dir = path.join(OUT, key.toLowerCase()); fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (/^f\d+\.jpg$/.test(f)) fs.unlinkSync(path.join(dir, f));
  const frames = []; let seq = 0, meta = [];
  cdp.onEvent = j => { if (j.method === 'Page.screencastFrame') { const { data, metadata, sessionId } = j.params;
    const f = path.join(dir, 'f' + String(seq).padStart(5, '0') + '.jpg');
    fs.writeFileSync(f, Buffer.from(data, 'base64')); frames.push(f); meta.push(metadata.timestamp);
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); seq++; } };
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 52, maxWidth: 800, maxHeight: 450, everyNthFrame: 4 });
  const left = () => dl - Date.now();
  const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();if(r.width<2||r.x<0||r.y<0||r.x>innerWidth||r.y>innerHeight)return null;return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
  const clickEl = async (selFn, wait = 900) => { const xy = await cdp.ev(centerOf(selFn));
    if (xy) await tap(cdp, xy[0], xy[1], wait); return xy; };
  const tabBtn = `[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='${key === 'CODING' ? 'Coding' : key}')`;
  const gameState = () => cdp.ev(`(()=>{const cap=[...document.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return e.children.length<=1&&r.width>40&&r.height>5&&r.x>=0&&r.x<innerWidth&&/tirukan|Lihat dulu|untuk|Ketuk|Tahan/i.test(e.textContent||'')}).map(e=>e.textContent.trim().slice(0,60)).sort((a,b)=>a.length-b.length)[0]||'';
    const msg=document.querySelector('#msg');const dex=document.querySelector('#catDexBtn')?.textContent.trim()||'';
    const lesson=[...document.querySelectorAll('*')].some(e=>e.children.length<=2&&/Kamu benar/.test(e.textContent||'')&&e.getBoundingClientRect().width>40);
    return{score:document.querySelector('#gScore')?.textContent||'',cap,dex,lesson,
    msgOn:msg?getComputedStyle(msg).display!=='none'&&msg.offsetParent!==null||msg.className.includes('on'):false}})()`).catch(() => ({}));
  let solved = false;
  if (key === 'CODING') {
    await clickEl(tabBtn, 1800);
    await shot(cdp, path.join(dir, '01_editor.png'));
    // wajib blok pemicu 'Mulai' (flag) di atas stack, baru blok Gerak di bawahnya
    const dragText = async (txt, tx, ty) => {
      const xy = await cdp.ev(`(()=>{const els=[...document.querySelectorAll('#pal *,#cats *,button,div')].filter(e=>{const r=e.getBoundingClientRect();return r.width>30&&r.height>12&&r.x>=0&&r.x<innerWidth&&(e.innerText||'').trim().startsWith('${txt}')});const e=els.sort((a,b)=>(a.innerText||'').length-(b.innerText||'').length)[0];if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`).catch(() => null);
      console.log('[drag]', txt, xy, '->', tx, ty);
      if (xy) await drag(cdp, xy[0], xy[1], tx, ty, 700); return xy; };
    await clickEl(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Pemicu')`, 700);
    await dragText('Mulai', 520, 205);
    await clickEl(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Gerak')`, 700);
    await dragText('Kanan', 520, 252);
    await dragText('Naik', 520, 298);
    await dragText('Kanan', 520, 344);
    await dragText('Naik', 520, 390);
    await shot(cdp, path.join(dir, '02_blok.png'));
    const pos = () => cdp.ev(`(()=>{try{return typeof cur==='function'?JSON.stringify(cur().c.map(c=>[c.x,c.y])):null}catch(e){return null}})()`).catch(() => null);
    const p0 = await pos();
    // tombol Jalankan tidak merespons tap CDP (handler pointer khusus) -> aktifkan klik aslinya via JS
    const run = await cdp.ev(`(()=>{const e=[...document.querySelectorAll('button')].find(b=>(b.title||b.getAttribute('aria-label')||'')==='Jalankan');if(!e)return null;e.click();return true})()`);
    await sleep(3400);
    const p1 = await pos();
    await shot(cdp, path.join(dir, '03_jalan.png'));
    // state editor di closure (cur() tak terjangkau) -> gerak terverifikasi dari beda piksel pratinjau
    const b02 = fs.readFileSync(path.join(dir, '02_blok.png')), b03 = fs.readFileSync(path.join(dir, '03_jalan.png'));
    solved = !!run && !b02.equals(b03);
    console.log('[coding jalan]', run, 'posisi', p0, '->', p1, 'piksel berubah:', solved);
    await clickEl(`[...document.querySelectorAll('button')].find(b=>(b.title||b.getAttribute('aria-label')||'')==='Peta')`, 900);
  } else {
    if (key !== 'SD') await clickEl(tabBtn, 1000);
    await shot(cdp, path.join(dir, '00_peta.png'));
    const slot = await clickEl(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`, 2400);
    console.log('[slot]', key, slot);
    await shot(cdp, path.join(dir, '01_game.png'));
    // fase "tirukan": rangkaian aksi (tiup/tahan -> ketuk/gigit -> ...): siklus tap + hold + Spasi, polling skor
    const won = async () => { const st = await gameState(); return !!st.lesson || (st.dex && st.dex !== '0/120') || /BINTANG [1-9]/.test(st.score || ''); };
    const hintXY = () => cdp.ev(`(()=>{const e=document.querySelector('.tapHint');if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`).catch(() => null);
    if (key === 'SMP') {
      // "Ketuk pelan-pelan untuk menggoyang lembut" — tap kaleng soda (546,205) berirama, tanpa tahan
      for (let i = 0; i < 18 && left() > 18000; i++) {
        await tap(cdp, 546, 205, 520);
        if (i % 4 === 3 && await won()) break; }
    } else for (let cyc = 0; cyc < 6 && left() > 18000 && !(await won()); cyc++) {
      const [hx, hy] = (await hintXY()) || [400, 235];
      console.log('[siklus]', cyc, 'target', hx, hy, JSON.stringify(await gameState()));
      await tap(cdp, hx, hy, 600);
      if (await won()) break;
      await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: hx, y: hy, button: 'left', clickCount: 1 });
      await sleep(1400);
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: hx, y: hy, button: 'left', clickCount: 1 });
      await sleep(450);
      await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', windowsVirtualKeyCode: 32 });
      await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32 });
      await sleep(700); }
    await sleep(1200);
    const st2 = await gameState(); console.log('[akhir]', JSON.stringify(st2));
    solved = !!st2.lesson || (st2.dex && st2.dex !== '0/120');
    await shot(cdp, path.join(dir, '02_tirukan.png'));
    if (solved) { // klik Lanjut -> adegan berikutnya sebentar, lalu pulang
      await clickEl(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Lanjut')`, 1800);
      await shot(cdp, path.join(dir, '02b_lanjut.png')); }
    await clickEl(`document.querySelector('#home')`, 900);
    await sleep(400);
    await shot(cdp, path.join(dir, '03_kembali.png'));
  }
  await cdp.send('Page.stopScreencast').catch(() => {}); cdp.onEvent = null;
  await sleep(400);
  const SPEED = 2; let total = 0; const list = path.join(dir, 'concat.txt');
  if (frames.length > 2) { const lines = frames.map((f, i) => { const d = i + 1 < meta.length ? Math.max(.03, (meta[i + 1] - meta[i]) / SPEED) : .08;
      total += d; return `file '${path.basename(f)}'\nduration ${d.toFixed(3)}`; });
    lines.push(`file '${path.basename(frames[frames.length - 1])}'`);
    fs.writeFileSync(list, lines.join('\n')); }
  const mp4 = path.join(OUT, key.toLowerCase() + '.mp4');
  let ffOk = false;
  if (frames.length > 2) { const ff = spawn('ffmpeg', ['-y', '-threads', '1', '-f', 'concat', '-safe', '0', '-i', list,
      '-vf', 'scale=800:450,fps=15', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '30', '-pix_fmt', 'yuv420p', mp4], { stdio: 'pipe' });
    ffOk = await new Promise(res => { ff.on('close', c => res(c === 0)); ff.stderr.on('data', () => {}); setTimeout(() => { try { ff.kill(); } catch {} res(false); }, 60000); }); }
  const info = { versi: 'eduweb-kucing25d-v6 (25 Des)', key, solved, frames: frames.length,
    durasiVideo: Math.round(total), mp4: ffOk ? mp4 : null, detikRekam: Math.round((Date.now() - t0) / 1000),
    preview: fs.readdirSync(dir).filter(f => f.endsWith('.png')).sort() };
  fs.writeFileSync(path.join(dir, 'info.json'), JSON.stringify(info, null, 1));
  console.log('[done]', JSON.stringify(info));
  return info;
}

(async () => {
  const mode = (process.argv[2] || 'probe').toLowerCase();
  const { cdp, kill } = await boot();
  try {
    if (mode === 'codeprobe2') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 900); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Coding')`));
      await sleep(1600);
      const dragText = async (txt, tx, ty) => {
        const xy = await cdp.ev(`(()=>{const els=[...document.querySelectorAll('#pal *,button,div')].filter(e=>{const r=e.getBoundingClientRect();return r.width>30&&r.height>12&&r.x>=0&&r.x<innerWidth&&(e.innerText||'').trim().startsWith('${txt}')});const e=els.sort((a,b)=>(a.innerText||'').length-(b.innerText||'').length)[0];if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`).catch(() => null);
        console.log('[drag]', txt, xy); if (xy) await drag(cdp, xy[0], xy[1], tx, ty, 700); };
      await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Pemicu')`));
      await dragText('Mulai', 520, 205);
      await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Gerak')`));
      await dragText('Kanan', 520, 252);
      await dragText('Naik', 520, 298);
      const before = await cdp.ev(`(()=>{try{return JSON.stringify({P:typeof P!=='undefined'?P:null,pg:typeof pg!=='undefined'?pg:null})}catch(e){return 'err '+e}})()`).catch(e => 'evErr ' + e.message);
      console.log('BEFORE', String(before).slice(0, 700));
      const clicked = await cdp.ev(`(()=>{const e=[...document.querySelectorAll('button')].find(b=>(b.title||b.getAttribute('aria-label')||'')==='Jalankan');if(!e)return 'nobtn';e.click();return 'clicked'})()`);
      console.log('JALANKAN', clicked);
      await sleep(3000);
      const after = await cdp.ev(`(()=>{try{return JSON.stringify({cats:(typeof P!=='undefined'?P[pg].c.map(c=>({x:c.x,y:c.y,t:c.t,k:c.k,s:(c.s||[]).map(b=>b.t)})):null),langkah:(document.body.innerText.match(/langkah:\\s*\\d+/)||[])[0]})}catch(e){return 'err '+e}})()`).catch(e => 'evErr ' + e.message);
      console.log('AFTER', after);
      await shot(cdp, path.join(OUT, 'codeprobe2.png'));
    }
    else if (mode === 'hotprobe') {
      const tab = (process.argv[3] || 'SMP').toUpperCase();
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 900); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      if (tab !== 'SD') await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='${tab}')`));
      await sleep(600);
      console.log('slot', await clickSel(centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`)));
      await sleep(7000);
      const out = await cdp.ev(`(()=>{const info=e=>{try{const r=e.getBoundingClientRect();return{tag:e.tagName,id:e.id,cls:String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).slice(0,60),r:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],txt:(e.textContent||'').trim().slice(0,40)}}catch(x){return{err:String(x)}}};
        const hot=[...document.querySelectorAll('*')].filter(e=>{try{const c=String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className);const r=e.getBoundingClientRect();return/hot|glow|target|hint|pulse|wig|spot|sasar/i.test(c)&&r.width>15&&r.height>10&&r.x>=0&&r.x<innerWidth}catch(x){return false}}).slice(0,15).map(info);
        const caps=[...document.querySelectorAll('*')].filter(e=>e.children.length<=1&&(e.textContent||'').length<90&&/Ketuk|Tahan|untuk|Lihat|Tirukan/i.test(e.textContent||'')&&e.getBoundingClientRect().width>80).slice(0,8).map(info);
        return {hot,caps,atSoda:document.elementsFromPoint(546,205).slice(0,6).map(info),atCenter:document.elementsFromPoint(400,235).slice(0,4).map(info)}})()`);
      console.log(JSON.stringify(out, null, 1));
      await shot(cdp, path.join(OUT, 'hotprobe.png'));
    }
    else if (mode === 'tuttest') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 500); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      const slot1 = centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`);
      console.log('seen awal', await cdp.ev(`localStorage.getItem('cwTutSeen')`));
      await clickSel(slot1);
      await sleep(3800);
      await shot(cdp, path.join(OUT, 'tut_demo1.png'));
      console.log('seen sesudah demo1', await cdp.ev(`localStorage.getItem('cwTutSeen')`));
      await tap(cdp, 400, 235, 1200); // tap pemain: ambil alih dari demo
      await shot(cdp, path.join(OUT, 'tut_play1.png'));
      await clickSel(centerOf(`document.querySelector('#home')`));
      await sleep(1000);
      await cdp.ev(`(()=>{localStorage.setItem('cwTutSeen',JSON.stringify({ubi:9,blow:9,gen:9}));localStorage.setItem('cwScenesSeen','9');location.reload()})()`);
      await sleep(3400);
      await clickSel(slot1);
      await sleep(1500);
      await shot(cdp, path.join(OUT, 'tut_repeat.png'));
      console.log('seen sesudah repeat', await cdp.ev(`localStorage.getItem('cwTutSeen')`), 'scenes', await cdp.ev(`localStorage.getItem('cwScenesSeen')`));
      // portrait
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
      await clickSel(centerOf(`document.querySelector('#home')`));
      await sleep(1200);
      await shot(cdp, path.join(OUT, 'tut_portrait.png'));
    }
    else if (mode === 'curtaintest') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 120); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      console.log('globals', await cdp.ev(`JSON.stringify({CW25:typeof window.CW25,CWHIDUP:typeof window.CWHIDUP,CWGF:typeof window.CWGF,rv:!!document.getElementById('gameReveal')})`));
      console.log('slot', await clickSel(centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`)));
      await sleep(380); await shot(cdp, path.join(OUT, 'curtain1.png'));
      console.log('mid', await cdp.ev(`document.getElementById('gameReveal')?.className`));
      await sleep(450); await shot(cdp, path.join(OUT, 'curtain2.png'));
      await sleep(2200); await shot(cdp, path.join(OUT, 'curtain3_scene.png'));
    }
    else if (mode === 'sndtest') {
      const names = ['alarm', 'pour', 'plop', 'bubble', 'chirp', 'fizz', 'sparkle'];
      console.log('play:', await cdp.ev(`(${JSON.stringify(names)}).map(n=>{try{ACT.play(n);return n+':ok'}catch(e){return n+':ERR '+e}})`));
      console.log('http:', await cdp.ev(`Promise.all(${JSON.stringify(names)}.map(async f=>f+':'+(await fetch('assets/sfx/'+f+'.mp3?v=3')).status))`));
      await sleep(1500);
    }
    else if (mode === 'chartest') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 900); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      console.log('has awal', await cdp.ev(`window.CWEntitlement?CWEntitlement.has():'no-ent'`));
      await clickSel(centerOf(`document.querySelector('#charBtn')`));
      await sleep(600);
      console.log('panel lock', await cdp.ev(`document.querySelector('#charPanel [data-char="cockatiel"] .char-lock')?.textContent`));
      await shot(cdp, path.join(OUT, 'char_locked.png'));
      await clickSel(centerOf(`document.querySelector('#charPanel .x')`));
      await cdp.ev(`(()=>{const b=btoa(JSON.stringify({exp:4102444800})).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');
        localStorage.setItem('catToken', b+'.sigtest'); localStorage.setItem('cwChar','cockatiel'); location.reload(); return b})()`);
      await sleep(5600);
      const dump = await cdp.ev(`(()=>({has:CWEntitlement?.has(), char:localStorage.getItem('cwChar'),
        SZcheer:typeof SZ!=='undefined'?SZ.cheer:null, SZright:typeof SZ!=='undefined'?SZ.right:null,
        pose0:(window.CWCATPOSES||[])[0], gifSlot:typeof gifForItem==='function'?gifForItem({0:3}):'noFn',
        celeb:typeof CELEBGIFS!=='undefined'?CELEBGIFS[0]:'noVar', artK:typeof ART!=='undefined'?ART.Kucing:'noVar',
        slots:[...document.querySelectorAll('.cat-slot .cat-spr')].slice(0,4).map(i=>i.getAttribute('src'))}))()`);
      console.log('DUMP', JSON.stringify(dump));
      await shot(cdp, path.join(OUT, 'char_menu.png'));
      console.log('slot', await clickSel(centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`)));
      await sleep(2600);
      await shot(cdp, path.join(OUT, 'char_scene.png'));
      console.log('scene imgs', await cdp.ev(`[...document.querySelectorAll('svg image')].slice(0,6).map(i=>i.getAttribute('href'))`));
      console.log('sceneprobe', await cdp.ev(`(()=>{const o={flag:window.__CWCOCKATIEL,cat0:typeof cat0};
        try{o.cache=cat0._c?Object.entries(cat0._c).map(([k,v])=>[k,v.complete,v.naturalWidth]):null}catch(e){o.cache='err '+e}
        try{o.testImg=(()=>{const i=new Image();return i.src='assets/Cockatiel/Cockatiel_01_Idle_Blink_Breathe.gif',i.src})()}catch(e){}
        o.canvases=[...document.querySelectorAll('canvas')].map(c=>[c.width,c.height,c.getBoundingClientRect().width]);
        return o})()`));
      await clickSel(centerOf(`document.querySelector('#playBtn')`));
      await sleep(1800);
      console.log('gCat', await cdp.ev(`document.querySelector('#gCat')?.getAttribute('src')`));
      await shot(cdp, path.join(OUT, 'char_joy.png'));
      await clickSel(centerOf(`document.querySelector('#home')`));
      await sleep(900);
      await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='SMP')`));
      await sleep(700);
      console.log('slotSMP', await clickSel(centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`)));
      await sleep(6200);
      await shot(cdp, path.join(OUT, 'char_scene_smp.png'));
      await clickSel(centerOf(`document.querySelector('#home')`));
      await sleep(900);
      console.log('codingtab', await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Coding')`)));
      await sleep(1600);
      await shot(cdp, path.join(OUT, 'char_editor.png'));
    }
    else if (mode === 'record2') await recordEdu(cdp, process.argv[3] || 'SD');
    else if (mode === 'record2all') { const r = [];
      for (const k of ['SD', 'SMP', 'SMA', 'CODING']) { try { r.push(await recordEdu(cdp, k)); } catch (e) { r.push({ key: k, err: String(e) }); console.log('[err]', k, e.message); }
        await cdp.ev(`location.reload()`).catch(() => {}); await sleep(2800); }
      console.log('ALL', JSON.stringify(r)); }
    else if (mode === 'codeprobe') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 900); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      console.log('codingtab', await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='Coding')`)));
      await sleep(1800);
      const out = await cdp.ev(`(()=>{const q=s=>[...document.querySelectorAll(s)];
        const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>8&&r.height>8&&r.x>-5&&r.y>-5&&r.x<innerWidth&&r.y<innerHeight&&cs.display!=='none'&&cs.visibility!=='hidden'};
        const info=e=>{const r=e.getBoundingClientRect();return{t:(e.innerText||e.title||e.getAttribute('aria-label')||'').trim().slice(0,34),id:e.id,cls:String(e.className&&e.className.baseVal!==undefined?'svg':e.className).slice(0,45),r:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]}};
        const ws=q('*').filter(vis).find(e=>(e.children.length===0||e.tagName==='DIV')&&(e.textContent||'').includes('Seret balok'));
        return {btns:q('button,[class*=blk],[class*=block],[draggable=true]').filter(vis).slice(0,70).map(info),
          ws:ws?info(ws):null,
          topBtns:q('button').filter(vis).slice(0,14).map(info)}})()`);
      console.log(JSON.stringify(out, null, 1));
      await shot(cdp, path.join(OUT, 'codeprobe.png'));
    }
    else if (mode === 'gameprobe') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 900); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})()`;
      console.log('slot', await clickSel(centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`)));
      await sleep(3000);
      const out = await cdp.ev(`(()=>{const q=s=>[...document.querySelectorAll(s)];
        const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>2&&r.height>2&&r.x>-10&&r.y>-10&&r.x<innerWidth&&r.y<innerHeight&&cs.display!=='none'&&cs.visibility!=='hidden'};
        const info=e=>{const r=e.getBoundingClientRect();return{t:(e.innerText||e.textContent||'').trim().slice(0,30),id:e.id,cls:String(e.className&&e.className.baseVal!==undefined?'':e.className).slice(0,50),r:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],disp:getComputedStyle(e).display}};
        return {btns:q('button,a,[role=button]').filter(vis).map(info),
          at25:(()=>{const e=document.elementFromPoint(25,25);return e?info(e):null})(),
          home:(()=>{const e=document.querySelector('#home');return e?info(e):null})(),
          back:(()=>{const e=document.querySelector('#back');return e?info(e):null})(),
          mn:document.querySelector('#mn')?.style.display,
          fns:{menu:typeof menu,openItem:typeof openItem,tab:typeof tab,DB:typeof DB!=='undefined'?Object.keys(DB):null,
               cwGames:typeof CWGAMES!=='undefined'?Object.keys(CWGAMES||{}).slice(0,20):null}}})()`);
      console.log(JSON.stringify(out, null, 1));
      await shot(cdp, path.join(OUT, 'gameprobe.png'));
    }
    else if (mode === 'shotflow') {
      fs.mkdirSync(OUT, { recursive: true });
      const clickSel = async (expr) => { const xy = await cdp.ev(expr); if (!xy) return null;
        await tap(cdp, xy[0], xy[1], 900); return xy; };
      const centerOf = selFn => `(()=>{const e=${selFn};if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1||r.x<0||r.y<0||r.x>innerWidth||r.y>innerHeight)return null;return[Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]})()`;
      for (const tab of ['SD', 'SMP', 'SMA', 'Coding']) {
        await clickSel(centerOf(`[...document.querySelectorAll('button')].find(b=>(b.innerText||'').trim()==='${tab}')`));
        await sleep(500);
        await shot(cdp, path.join(OUT, `tab_${tab.toLowerCase()}.png`));
        const slot = await clickSel(centerOf(`[...document.querySelectorAll('.cat-slot:not(.locked)')].find(e=>{const r=e.getBoundingClientRect();return r.x>=0&&r.y>=0&&r.x<innerWidth&&r.y<innerHeight})`));
        await sleep(2600);
        await shot(cdp, path.join(OUT, `game_${tab.toLowerCase()}.png`));
        await sleep(6000);
        await shot(cdp, path.join(OUT, `game2_${tab.toLowerCase()}.png`));
        const st = await cdp.ev(`JSON.stringify({game:document.querySelector('#game')?.className,hud:document.querySelector('#gScore')?.textContent,msgT:document.querySelector('#msgT')?.textContent,slots:document.querySelectorAll('.cat-slot:not(.locked)').length,tabOn:[...document.querySelectorAll('button.on')].map(b=>b.innerText.trim())})`);
        console.log(tab, 'slot', slot, st);
        // balik ke peta: tombol Menu (#home) saat di game, else #back
        const bk = await clickSel(centerOf(`document.querySelector('#home')`));
        await sleep(900);
        console.log(tab, 'back', bk, await cdp.ev(`document.querySelector('#mn')?.style.display`));
      }
    }
    else if (mode === 'probe2') {
      fs.mkdirSync(OUT, { recursive: true });
      await shot(cdp, path.join(OUT, '00_awal.png'));
      const out = await cdp.ev(`(()=>{const q=s=>[...document.querySelectorAll(s)];
        const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none'};
        return {title:document.title,url:location.href,inner:[innerWidth,innerHeight],bodyCls:document.body.className,
          ls:Object.keys(localStorage).slice(0,30),
          btns:q('button,a,[role=button]').filter(vis).slice(0,60).map(e=>({t:(e.innerText||e.textContent||'').trim().slice(0,40),id:e.id,cls:String(e.className).slice(0,40),r:(()=>{const b=e.getBoundingClientRect();return[Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]})()})),
          stage:(()=>{const e=document.querySelector('#stage');if(!e)return null;const b=e.getBoundingClientRect();return{tag:e.tagName,cls:e.className.baseVal||e.className,r:[b.x,b.y,b.width,b.height],vb:e.viewBox?e.viewBox.baseVal:null}})(),
          canvas:q('canvas').map(e=>({w:e.width,h:e.height,id:e.id})),
          svgs:q('svg').length,
          winKeys:Object.keys(window).filter(k=>/game|menu|level|grade|kelas|stage|cat|edu/i.test(k)).slice(0,60)}})()`);
      console.log(JSON.stringify(out, null, 1));
      fs.writeFileSync(path.join(OUT, 'probe2.json'), JSON.stringify(out, null, 1)); }
    else if (mode === 'probe') await probe(cdp);
    else if (mode === 'candidates') {
      const out = await cdp.ev(`(()=>{const T=[[2,'Matematika'],[2,'Informatika'],[8,'Matematika'],[8,'Informatika'],[11,'Fisika'],[11,'Informatika']];
        const res=[]; const g0=gi;
        for(const [g,kw] of T){ gi=g; NAV.subj(); const sj=NAV.sj.find(([s])=>s.toLowerCase().includes(kw.toLowerCase())); if(!sj){res.push([GN[g],kw,'NO SUBJ']);continue}
          for(const liT of sj[1].slice(0,4)){ li=liT; cur='play'; try{startLevel()}catch(e){}
            res.push([GN[g],sj[0],liT,typeof L!=='undefined'&&L?L.m:null,typeof L!=='undefined'&&L?L.s:null,typeof L!=='undefined'&&L?String(L.t||'').slice(0,40):null,typeof done!=='undefined'?done:null]); } }
        gi=g0; cur='nav'; NAV.st=0; return res})()`);
      console.log(JSON.stringify(out, null, 1)); }
    else if (mode === 'scan1st') {
      const out = await cdp.ev(`(()=>{const res=[];const g0=gi;
        for(const g of [2,8,11]){ gi=g;NAV.subj();
          for(const [s,ix] of NAV.sj){ const liT=ix[0]; li=liT; cur='play'; try{startLevel()}catch(e){}
            res.push([GN[g],s,liT,typeof L!=='undefined'&&L?L.m:null,String(typeof L!=='undefined'&&L?L.t||'':'').slice(0,45)]); } }
        gi=g0;cur='nav';NAV.st=0;return res})()`);
      console.log(JSON.stringify(out, null, 1)); }
    else if (mode === 'record') await record(cdp, process.argv[3] || 'SD', process.argv[4]);
    else if (mode === 'record-all') { const r = [];
      for (const k of ['SD', 'SMP', 'SMA', 'CODING']) { try { r.push(await record(cdp, k)); } catch (e) { r.push({ key: k, err: String(e) }); console.log('[err]', k, e.message); }
        await cdp.ev(`location.reload()`).catch(() => {}); await sleep(1800); }
      console.log('ALL', JSON.stringify(r)); }
    else console.log('mode?', mode);
  } finally { kill(); setTimeout(() => process.exit(0), 250); }
})().catch(e => { console.error('FATAL', e); process.exit(1); });
