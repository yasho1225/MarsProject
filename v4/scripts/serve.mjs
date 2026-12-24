import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const args=process.argv.slice(2);
const arg=(name,d)=>args.includes(name)?args[args.indexOf(name)+1]:d;
const host=arg('--host','127.0.0.1'), port=Number(arg('--port','4173'));
const root=resolve(fileURLToPath(new URL('../dist',import.meta.url)));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2'};
createServer((req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let path=resolve(root,'.'+pathname);
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);res.end();return}
    if(statSync(path).isDirectory())path=resolve(path,'index.html');
    if(!statSync(path).isFile())throw Error('Not a file');
    res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream','Cache-Control':'no-store'});
    if(req.method==='HEAD')res.end();else createReadStream(path).pipe(res);
  }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,host,()=>console.log('Project MARS preview ready at http://'+host+':'+port));
