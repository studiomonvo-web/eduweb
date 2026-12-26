const { chromium } = require('playwright-core');
const fs = require('fs');

(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required']});
  const context=await browser.newContext({viewport:{width:720,height:1280},deviceScaleFactor:1,recordVideo:{dir:'/home/ubuntu/eduweb/artifacts/video',size:{width:720,height:1280}}});
  const page=await context.newPage();
  page.on('console',m=>{if(m.type()==='error')console.error('[page]',m.text())});
  await page.goto('http://127.0.0.1:8123/id/?capture=1&low=1',{waitUntil:'networkidle'});
  await page.evaluate(()=>{try{localStorage.clear()}catch(e){};window.__CW_LOWPOWER=true});
  await page.waitForTimeout(700);
  const total=104, counts={trailer:0,gameplay:0};
  for(let i=0;i<total;i++){
    const route=await page.evaluate(idx=>window.CWROUTE?window.CWROUTE.info(idx):{kind:'trailer'},i);
    counts[route.kind]++;
    await page.evaluate(({idx,kind})=>{
      const mn=document.getElementById('mn'),home=document.getElementById('home'),stage=document.getElementById('stage'),lpl=document.getElementById('lpl');
      if(mn)mn.style.display='none';
      if(home)home.style.display='block';
      if(kind==='trailer'){
        if(stage)stage.style.visibility='visible';
        if(lpl)lpl.style.display='';
      }
      window.__cwInCurtain=true;
      show(idx);
    },{idx:i,kind:route.kind});
    await page.waitForTimeout(route.kind==='gameplay'?350:500);
    if(route.kind==='gameplay'){
      await page.evaluate(()=>{const b=document.getElementById('demoBtn');if(b)b.click()});
      await page.waitForTimeout(2500);
    }else{
      await page.waitForTimeout(2200);
    }
  }
  await page.evaluate(()=>{if(window.CWDemoToggle&&document.body.classList.contains('demo-on'))CWDemoToggle(document.getElementById('demoBtn'))});
  await page.waitForTimeout(700);
  console.log(JSON.stringify(counts));
  const video=page.video();await context.close();
  const raw=await video.path();fs.copyFileSync(raw,'/home/ubuntu/eduweb/artifacts/video/educatch-routed-whole-game-raw.webm');
  console.log(raw);await browser.close();
})();
