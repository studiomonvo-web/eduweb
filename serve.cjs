const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'public');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.gif':'image/gif','.ico':'image/x-icon','.mp3':'audio/mpeg','.wav':'audio/wav','.woff2':'font/woff2'};
/* Dev stub fungsi reveal (localhost saja): derivasi kode sama persis
   dengan functions/_reveal.js (Cloudflare). Secret dari env
   REVEAL_CODE_SECRET atau 'dev-secret-local'. Email TIDAK dikirim —
   kode dicetak ke log server ini supaya bisa dites di preview. */
const ALPH='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const REVEAL_SECRET=process.env.REVEAL_CODE_SECRET||'dev-secret-local';
const deriveCode=email=>{const h=crypto.createHmac('sha256',REVEAL_SECRET).update(String(email).trim().toLowerCase()).digest();let c='';for(let i=0;i<8;i++)c+=ALPH[h[i]%32];return 'EDU-'+c.slice(0,4)+'-'+c.slice(4)};
const sendJson=(res,obj,status=200)=>{const b=JSON.stringify(obj);res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(b)};
http.createServer((req,res)=>{
  let p;
  try{p=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch(e){res.writeHead(400);return res.end('bad request')}
  if(p==='/send-reveal'||p==='/verify-reveal'){
    if(req.method==='GET'){sendJson(res,{ok:true,service:'dev-stub'});return}
    let body='';req.on('data',ch=>body+=ch);req.on('end',()=>{
      let j={};try{j=JSON.parse(body||'{}')}catch(e){sendJson(res,{ok:false,error:'invalid json'},400);return}
      const email=String(j.email||'').trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){sendJson(res,{ok:false,error:'invalid email'},400);return}
      const code=deriveCode(email);
      if(p==='/send-reveal'){console.log('[dev send-reveal] email='+email+' code='+code+' (stub: email tidak dikirim)');sendJson(res,{ok:true});return}
      const given=String(j.code||'').trim().toUpperCase().replace(/\s+/g,'');
      sendJson(res,{ok:given===code},given===code?200:401);
    });return;
  }
  /* rewrite /en/ and /id/ (and /en, /id) to /index.html so the language switcher works */
  if(/^\/(en|id)(\/.*)?$/i.test(p))p='/index.html';
  else if(p==='/'||p.endsWith('/'))p=p==='/'?'/index.html':path.join(p,'index.html');
  const f=path.resolve(root,'.'+p);
  if(f!==root&&!f.startsWith(root+path.sep)){res.writeHead(403);return res.end('forbidden')}
  fs.readFile(f,(e,d)=>{
    if(e){res.writeHead(404);return res.end('not found: '+p);}
    res.writeHead(200,{'Content-Type':types[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});
    res.end(d);
  });
}).listen(8123,'127.0.0.1',()=>console.log('http://localhost:8123/  root='+root));
