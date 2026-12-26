const { chromium } = require('playwright-core');
const fs = require('fs');

(async()=>{
  const browser = await chromium.launch({headless:true, executablePath:'/usr/bin/chromium', args:['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required']});
  const context = await browser.newContext({viewport:{width:720,height:1280}, deviceScaleFactor:1, recordVideo:{dir:'/home/ubuntu/eduweb/artifacts/video', size:{width:720,height:1280}}});
  const page = await context.newPage();
  page.on('console', m=>{ if(m.type()==='error') console.error('[page]',m.text()) });
  await page.goto('http://127.0.0.1:8123/id/?capture=1', {waitUntil:'networkidle'});
  await page.evaluate(()=>{ try{localStorage.clear()}catch(e){}; });
  await page.waitForTimeout(800);
  const scenes=[
    {i:0, hold:6500},   // ubi panas: tap, wait, blow/eat demo
    {i:7, hold:6500},   // balance / timing
    {i:10, hold:6500},  // magnifying glass / drag
    {i:11, hold:6500},  // soda / shake + open
  ];
  for (const [si,sc] of scenes.entries()){
    await page.evaluate(({i,first})=>{
      const mn=document.getElementById('mn'), home=document.getElementById('home');
      if(mn) mn.style.display='none';
      if(home) home.style.display='block';
      window.__cwInCurtain=first;
      show(i);
    }, {i:sc.i,first:si===0});
    await page.waitForTimeout(si===0?1200:1700);
    await page.evaluate(()=>{ const b=document.getElementById('demoBtn'); if(b) b.click(); });
    await page.waitForTimeout(sc.hold);
  }
  await page.evaluate(()=>{if(window.CWDemoToggle&&document.body.classList.contains('demo-on')) CWDemoToggle(document.getElementById('demoBtn'));});
  await page.waitForTimeout(500);
  const video=page.video();
  await context.close();
  const path=await video.path();
  fs.copyFileSync(path,'/home/ubuntu/eduweb/artifacts/video/educatch-gameplay-raw.webm');
  console.log(path);
  await browser.close();
})();
