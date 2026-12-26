const { spawn } = require('child_process');
const fs = require('fs'), path = require('path'), http = require('http');
const CHROME = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].find(p => fs.existsSync(p));
const PORT = 9444;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = u => new Promise((res, rej) => http.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => res(d)); }).on('error', rej));
class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pend = new Map(); this.onEvent = null;
    ws.onmessage = m => { const j = JSON.parse(m.data);
      if (j.id && this.pend.has(j.id)) { const p = this.pend.get(j.id); this.pend.delete(j.id);
        j.error ? p.rej(new Error(JSON.stringify(j.error))) : p.res(j.result); }
      else if (this.onEvent) this.onEvent(j); }; }
  send(method, params = {}) { const id = ++this.id;
    return new Promise((res, rej) => { this.pend.set(id, { res, rej }); this.ws.send(JSON.stringify({ id, method, params })); }); }
  async ev(expr) { const r = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value; }
}
(async () => {
  const profile = path.join(process.env.TEMP || 'C:\\Temp', 'edu-inspect-' + Date.now());
  fs.mkdirSync(profile, { recursive: true });
  const ch = spawn(CHROME, ['--headless=new', '--disable-gpu', '--disable-extensions', '--mute-audio', '--no-first-run',
    '--window-size=1280,800', '--remote-debugging-port=' + PORT, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore', windowsHide: true });
  let wsUrl = null;
  for (let i = 0; i < 60 && !wsUrl; i++) {
    try { const a = JSON.parse(await get(`http://127.0.0.1:${PORT}/json/list`)); const pg = a.find(x => x.type === 'page'); if (pg) wsUrl = pg.webSocketDebuggerUrl; } catch {}
    if (!wsUrl) await sleep(250);
  }
  if (!wsUrl) throw new Error('no cdp');
  const ws = new WebSocket(wsUrl); await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  const cdp = new CDP(ws);
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
  cdp.onEvent = j => { if (j.method === 'Runtime.exceptionThrown') console.log('EXC', j.params.exceptionDetails.text, j.params.exceptionDetails.exception?.description?.slice(0, 200)); if (j.method === 'Runtime.consoleAPICalled' && j.params.type === 'error') console.log('ERR', JSON.stringify(j.params.args.map(a => a.value || a.description)).slice(0, 300)); };
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: process.argv[2] || 'http://127.0.0.1:8123/' });
  await sleep(6000);
  if (process.argv[4]) { console.log('eval:', await cdp.ev(process.argv[4])); await sleep(2500); }
  const outDir = path.join(__dirname, '..', '..', 'artifacts');
  fs.mkdirSync(outDir, { recursive: true });
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(outDir, process.argv[3] || 'inspect.png'), Buffer.from(shot.data, 'base64'));
  const info = await cdp.ev(`(() => {
    const txt = document.body.innerText || '';
    const hits = [...document.querySelectorAll('*')].filter(e => {
      const t = (e.childElementCount === 0 ? (e.textContent || '') : '').trim();
      return t && /\\bAI\\b|card by|by card/i.test(t);
    }).map(e => e.tagName + '.' + e.className + ': ' + (e.textContent || '').trim().slice(0, 80));
    return JSON.stringify({ title: document.title, hits, sample: txt.slice(0, 1200) });
  })()`);
  console.log(info);
  ch.kill();
  setTimeout(() => process.exit(0), 500);
})().catch(e => { console.error(e); process.exit(1); });
