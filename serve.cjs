const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.gif':'image/gif','.ico':'image/x-icon','.mp3':'audio/mpeg','.wav':'audio/wav','.woff2':'font/woff2'};
http.createServer((req,res)=>{
  let p;
  try{p=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch(e){res.writeHead(400);return res.end('bad request')}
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
}).listen(8123,'0.0.0.0',()=>console.log('http://localhost:8123/  root='+root));
