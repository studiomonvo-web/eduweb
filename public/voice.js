/* Voiceover suara wanita ID/EN via Web Speech API */
(()=>{const sy=window.speechSynthesis;if(!sy)return;const en=()=>window.CWLOCALE==='en';
const FEM=/gadis|damayanti|female|wanita|samantha|zira|jenny|aria|karen|victoria|google bahasa indonesia|google us english/i,MALE=/andika|ardi|\bmale\b|david|mark|daniel/i;
function speak(t){if(!t||(window.CWACT&&CWACT.isMute()))return;t=window.CWT?CWT(t):t;const v=sy.getVoices().filter(v=>v.lang.toLowerCase().startsWith(en()?'en':'id'));
 const u=new SpeechSynthesisUtterance(String(t).replace(/[✓★]/g,''));u.lang=en()?'en-US':'id-ID';u.voice=v.find(x=>FEM.test(x.name))||v.find(x=>!MALE.test(x.name))||v[0]||null;u.pitch=1.15;u.rate=.98;sy.cancel();sy.speak(u)}
let m,word,done,card,ready=false;addEventListener('pointerdown',()=>ready=true,true);
setInterval(()=>{if(!ready)return;const s=window.ACT&&ACT.s,sh=document.getElementById('sheet'),open=sh&&sh.style.display==='grid';
 if(open){if(!card){card=1;speak([...sh.querySelectorAll('.nilai,.isiteks>p:not([hidden])')].map(e=>e.textContent).join('. '))}return}card=0;
 const mn=document.getElementById('mn');if(!s||(mn&&mn.style.display==='flex')){m=null;return}
 if(s.m!==m){m=s.m;done=false;word=s.word;speak(m&&m.help&&m.help.play)}
 else if(s.p==='done'&&!done){done=true;speak(s.msg)}
 else if(s.p!=='done'){done=false;if(s.wt>0&&s.word!==word){word=s.word;speak(word)}else if(!(s.wt>0))word=null}},300);
})();
