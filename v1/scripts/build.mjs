import { readFileSync, writeFileSync, readdirSync, cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { createRequire, stripTypeScriptTypes } from 'node:module';
const require = createRequire(import.meta.url);
const Babel = require('../tools/babel.cjs');
const base = resolve(import.meta.dirname, '..');
const dist = join(base,'dist');
if (dist !== join(base,'dist') || !dist.startsWith(base+'/')) throw Error('Invalid output directory');
rmSync(dist,{recursive:true,force:true});
mkdirSync(dist,{recursive:true});
cpSync(join(base,'public'),dist,{recursive:true});
const lenisDir = join(dist,'vendor','lenis');
mkdirSync(lenisDir,{recursive:true});
for (const file of readdirSync(join(base,'vendor-source/lenis')).filter(f=>f.endsWith('.ts') && f!=='types.ts')) {
  let input=readFileSync(join(base,'vendor-source/lenis',file),'utf8');
  input=input.replace("import { version } from '../../../package.json'","const version = '1.3.8'");
  let js=stripTypeScriptTypes(input,{mode:'transform'});
  js=js.replace(/from\s+(['"])(\.\/[^'".]+)\1/g, (_,quote,path)=>'from '+quote+path+'.js'+quote);
  writeFileSync(join(lenisDir,file.replace(/\.ts$/,'.js')),js);
}
const buildJs=(dir,out)=>{for(const ent of readdirSync(dir,{withFileTypes:true})){const source=join(dir,ent.name),target=join(out,ent.name);if(ent.isDirectory()){mkdirSync(target,{recursive:true});buildJs(source,target);}else if(ent.name.endsWith('.jsx')){const text=readFileSync(source,'utf8');const transformed=Babel.transform(text,{presets:[['react',{runtime:'classic'}]],sourceType:'module',filename:source,comments:true,compact:false}).code;writeFileSync(target.replace(/\.jsx$/,'.js'),transformed+'\n');}else cpSync(source,target);}};
buildJs(join(base,'src'),dist);
// Search engines stay out of previews. `npm run build:live` is the build for the real address.
if(process.argv.includes('--live'))for(const page of ['index.html','people.html','site-notes.html']){const file=join(dist,page);writeFileSync(file,readFileSync(file,'utf8').replace(/ *<meta name="robots"[^>]*>\n/,''));}
console.log('Built self-contained React site:',dist);
