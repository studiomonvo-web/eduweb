/* Mode main = platformer asli: lari, lompat, injak benda, ambil bintang, capai bendera. Layout & HUD tetap. */
(()=>{
let G=1900,JUMP=730,V=0;const SPEED=270;
const EN=/\/en(\/|$)/.test(location.pathname),VN=[['Lari Klasik','Classic Run'],['Trampolin','Trampoline'],['Gravitasi Bulan','Moon Gravity'],['Lift Bergerak','Moving Lifts'],['Lantai Es','Icy Floor'],['Angin Kencang','Strong Wind']];
const ICONS=[['es batu','es'],['mencair','es'],['lilin','lilin'],['balon','balon'],['soda','soda'],['telur','telur'],['ubi','ubi'],['bola','bola'],['payung','payung'],['buku','buku'],['sepeda','sepeda'],['tangga','tangga'],['pesawat','pesawat']];
let solids=[],stars=[],foes=[],flag,els=[],P,cam=0,step=100,queued=0,buffer=0,coyote=0,wasUp=false,icon='';
const floor=()=>gh-(gw<600?175:80);
const make=(css,html='')=>{const d=document.createElement('div');d.dataset.gf='1';d.style.cssText='position:absolute;left:0;top:0;pointer-events:none;'+css;d.innerHTML=html;gameEl.prepend(d);els.push(d);return d};
const wipe=()=>{els.forEach(e=>e.remove());els=[];solids=[];stars=[];foes=[]};
const _clear=clearItems;clearItems=function(){wipe();_clear()};

/* y dunia: 0 = tanah, negatif = ke atas */
function solid(x,y,w,ground){
 solids.push({x,y,w,ground,el:make(`width:${w}px;height:${ground?600:18}px;border-radius:${ground?'12px 12px 0 0':'9px'};border:2px solid #4a3520;box-sizing:border-box;background:${ground?'linear-gradient(#7fc57b 0 14px,#8a6a48 14px,#6b4e33 90px)':'linear-gradient(#8a6a48,#6b4e33)'}`)})}
const star=(x,y)=>stars.push({x,y,el:make('width:40px;height:40px',starSVG('#ffd23f'))});
const foe=(x,y,a,b)=>foes.push({x,y,a,b,v:(Math.random()<.5?-1:1)*(45+Math.random()*25),el:make('width:46px;height:46px;transform-origin:0 0',icon?`<img src="assets/ic_${icon}.png" alt="" style="width:100%;height:100%">`:hazSVG)});
function build(){
 V=(+cur||0)%6;G=V==2?1050:1900;JUMP=V==2?560:730;
 const tag=make('left:50%;top:96px;translate:-50% 0;white-space:nowrap;z-index:5;background:#fffdf4;border:3px solid #4a3b36;border-radius:99px;padding:6px 16px;font:900 15px Nunito,system-ui;color:#4a3b36',VN[V][EN?1:0]);tag.animate([{scale:0},{scale:1.15,offset:.12},{scale:1,offset:.2},{opacity:1,offset:.85},{opacity:0}],{duration:2600,fill:'forwards'});
 solid(-200,0,780,true);star(330,-40);star(390,-40);
 let x=580;
 for(let i=0;i<7;i++){
  const gap=90+Math.random()*40,w=380+Math.random()*160,type=(i+(+cur||0))%3;
  for(let k=0;k<3;k++)star(x+gap*(.15+k*.35),-85-(k==1?35:0));
  x+=gap;solid(x,0,w,true);
  if(type==0){solid(x+90,-step,150);star(x+135,-step-35);star(x+195,-step-35);if(i)foe(x+w*.65,0,x+200,x+w-30)}
  else if(type==1){solid(x+60,-step,130);solid(x+240,-step*2,130);star(x+305,-step*2-35);foe(x+w*.6,0,x+120,x+w-30)}
  else{foe(x+w*.5,0,x+60,x+w-40);star(x+w*.5,-110)}
  x+=w;
 }
 solid(x+100,0,600,true);
 flag={x:x+460,el:make('width:64px;height:150px','<svg viewBox="0 0 64 150" width="64" height="150"><path d="M10 148V8" stroke="#4a3b36" stroke-width="7" stroke-linecap="round"/><path d="M13 12L60 30L13 50Z" fill="#ef476f" stroke="#4a3b36" stroke-width="4" stroke-linejoin="round"/></svg>')};
}

startGame=function(){
 try{if(document.querySelector('.cat-slot.locked[data-i="'+cur+'"]')){document.getElementById('msgT').textContent='Level masih terkunci';document.getElementById('msgP').textContent='Selesaikan level sebelumnya dulu ya — pelan-pelan.';msgEl.classList.add('on');return}}catch(e){}
 gameOn=true;gScore=0;tapTX=null;clearItems();tms.forEach(clearTimeout);
 gameEl.classList.add('on');msgEl.classList.remove('off','on');scoreLblUI.hidden=false;document.getElementById('playBtn').style.opacity='.5';
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 gw=gameEl.clientWidth;gh=gameEl.clientHeight;step=Math.max(60,Math.min(100,(floor()-90)/2));
 let cap='';try{cap=(S[cur].cap||'').toLowerCase()}catch(e){}
 const k=ICONS.find(([w])=>cap.includes(w));icon=k?k[1]:'';
 gMode={name:'Platformer Kucing'};
 P={x:190,y:0,vx:0,vy:0,ground:true,safe:190,hurt:0};cam=0;queued=buffer=coyote=0;wasUp=false;face=1;
 build();gCat.style.left=gCat.style.top='0px';
 gLast=performance.now();cancelAnimationFrame(gRAF);gRAF=requestAnimationFrame(gLoop);
};

gLoop=function(now){
 if(!gameOn)return;
 const dt=Math.max(0,Math.min(.033,(now-gLast)/1000));gLast=now;
 try{const bg=S[cur].bg,id=window.CWBGPICK&&window.CWBGPICK(icon?'ic_'+icon:'',cur,S[cur].cap||''),img=id?`url("assets/bg2/${id}.webp")`:'none';
  if(gameEl.style.getPropertyValue('--gb')!==bg)gameEl.style.setProperty('--gb',bg);if(gameEl.style.getPropertyValue('--gbimg')!==img)gameEl.style.setProperty('--gbimg',img)}catch(e){}
 const gp=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g&&g.connected);
 let dir=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0)+(Math.abs(joyVec.x)>.15?joyVec.x:0);
 if(gp){const ax=gp.axes[0]||0;if(Math.abs(ax)>.18)dir=ax;if(gp.buttons[14]&&gp.buttons[14].pressed)dir=-1;if(gp.buttons[15]&&gp.buttons[15].pressed)dir=1}
 dir=Math.max(-1,Math.min(1,dir));
 /* lompat: buffer + coyote time + tinggi sesuai lama tekan */
 const up=!!(keys[' ']||keys.arrowup||keys.w||joyVec.y<-.5||(gp&&gp.buttons[0]&&gp.buttons[0].pressed));
 if((up&&!wasUp)||queued){buffer=.13;queued=0}else buffer-=dt;
 coyote=P.ground?.1:coyote-dt;
 if(buffer>0&&coyote>0){P.vy=-JUMP;P.ground=false;buffer=coyote=0;P.tap=!up;try{window.ACT&&ACT.play('tap')}catch(e){}}
 if(!up&&wasUp&&!P.tap&&P.vy<-260)P.vy=-260;
 wasUp=up;
 const acc=(P.ground?(V==4?480:2200):1400)*dt,want=dir*SPEED;
 P.hurt-=dt;
 if(P.hurt<.9)P.vx+=Math.max(-acc,Math.min(acc,want-P.vx));
 if(dir>.05)face=1;else if(dir<-.05)face=-1;
 P.x=Math.max(24,Math.min(flag.x+80,P.x+P.vx*dt));
 if(V==5)P.x+=Math.sin(now/1300)*85*dt;
 if(V==3)for(const s of solids)if(!s.ground){s.base??=s.y;const o=s.y;s.y=s.base+Math.sin(now/650+s.x)*26;if(P.ground&&P.on===s&&P.y===o)P.y=s.y}
 const was=P.y;P.vy=Math.min(900,P.vy+G*dt);P.y+=P.vy*dt;P.ground=false;
 for(const s of solids)if(P.vy>=0&&was<=s.y+1&&P.y>=s.y&&P.x>s.x-14&&P.x<s.x+s.w+14){P.y=s.y;P.vy=0;P.ground=true;P.on=s;if(V==1&&!s.ground){P.vy=-JUMP*1.18;P.ground=false;P.tap=true;s.el.animate([{translate:'0 10px'},{translate:'0 -5px'},{translate:'0 0'}],{duration:260});window.CWSFX?.('grab')}if(s.ground)P.safe=Math.max(s.x+40,Math.min(s.x+s.w-40,P.x));break}
 if(P.y>260){P.x=P.safe;P.y=-120;P.vx=P.vy=0;P.hurt=.8;sfx()}
 cam+=(Math.max(0,P.x-gw*(gw<600?.42:.35))-cam)*Math.min(1,dt*9);
 const base=floor(),put=(el,x,y,extra='')=>el.style.transform=`translate(${(x-cam).toFixed(1)}px,${(base+y).toFixed(1)}px)${extra}`;
 solids.forEach(s=>put(s.el,s.x,s.y));
 for(let i=stars.length-1;i>=0;i--){const s=stars[i];put(s.el,s.x-20,s.y-20+Math.sin(now/300+s.x)*3);
  if(Math.hypot(s.x-P.x,s.y-(P.y-32))<44){s.el.remove();stars.splice(i,1);gScore++;sfx();window.CWPETFX&&CWPETFX(gameEl,s.x-cam,base+s.y,2)}}
 for(let i=foes.length-1;i>=0;i--){const f=foes[i];f.x+=f.v*dt;if(f.x<f.a){f.x=f.a;f.v=Math.abs(f.v)}if(f.x>f.b){f.x=f.b;f.v=-Math.abs(f.v)}
  put(f.el,f.x-23,f.y-46,` rotate(${(Math.sin(now/110+f.a)*7).toFixed(1)}deg)`);
  if(Math.abs(f.x-P.x)<38&&P.y>f.y-44&&P.y-60<f.y){
   if(P.vy>0&&was<=f.y-24){f.el.remove();foes.splice(i,1);P.vy=up?-JUMP*.9:-470;P.tap=!up;gScore++;window.CWMEOW&&CWMEOW()}
   else if(P.hurt<=0){P.hurt=1.2;P.vx=(P.x<f.x?-1:1)*260;P.vy=-380;gScore=Math.max(0,gScore-1);dizzyUntil=now+600;sfx()}}}
 put(flag.el,flag.x-10,-148);
 const run=P.ground&&Math.abs(P.vx)>30,pose='assets/'+(!P.ground||run?'Cat_05_Run_Right':'Cat_09_Walk')+'.png';
 if(gCat.dataset.src!==pose){gCat.dataset.src=pose;gCat.src=pose}
 px=P.x-cam;py=base+P.y;
 const bob=run?-Math.abs(Math.sin(now/70))*5:0,tilt=!P.ground?Math.max(-12,Math.min(16,P.vy/45)):performance.now()<dizzyUntil?Math.sin(now/38)*13:0;
 gCat.style.opacity=P.hurt>0&&Math.floor(now/90)%2?'.4':'1';
 gCat.style.transform=`translate(${px.toFixed(1)}px,${(py+bob).toFixed(1)}px) translate(-50%,-100%) scaleX(${face}) rotate(${tilt.toFixed(1)}deg)`;
 const txt='BINTANG '+gScore+' · '+gMode.name,hint=gp?'A = lompat':'Ketuk = lompat';
 if(gScoreEl.textContent!==txt)gScoreEl.textContent=scoreLblUI.textContent=txt;
 if(gTimeEl.textContent!==hint)gTimeEl.textContent=hint;
 if(P.x>=flag.x){gCat.style.opacity='1';endGame(true);return}
 gRAF=requestAnimationFrame(gLoop);
};
/* ketuk layar = lompat (menggantikan ketuk-untuk-jalan) */
gameEl.addEventListener('pointerdown',e=>{if(!gameOn||e.target.closest('#joy,button'))return;e.preventDefault();e.stopImmediatePropagation();queued=1},true);
addEventListener('keydown',e=>{if(gameOn&&(e.key===' '||e.key.startsWith('Arrow')))e.preventDefault()},true);
document.getElementById('againBtn').onclick=()=>startGame();
})();
