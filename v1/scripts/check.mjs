import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const dist = new URL('../dist/', import.meta.url).pathname;
const html = readFileSync(join(dist, 'index.html'), 'utf8');
assert(html.includes('id="root"'));
const notes=readFileSync(join(dist,'site-notes.html'),'utf8');
for (const [,path] of (html+'\n'+notes).matchAll(/(?:href|src)="((?!https?:|#|mailto:)[^"]+)"/g)) {
  assert(existsSync(join(dist,path.split("?")[0])), 'Missing local resource: '+path);
}
function check(dir) {
  for(const item of readdirSync(dir,{withFileTypes:true})) {
    const file=join(dir,item.name);
    if(item.isDirectory()) check(file);
    else if(item.name.endsWith('.js')) execFileSync(process.execPath,['--check',file]);
  }
}
check(dist);
for (const file of ['app.js','components/AnimatedContent.js','vendor/lenis/lenis.js','vendor/gsap.min.js','vendor/ScrollTrigger.min.js']) assert(existsSync(join(dist,file)),file);
const content=readFileSync(join(dist,'content.js'),'utf8');
assert(content.includes('https://projectmars.squarespace.com/services'));
assert(!content.includes('docs.google.com/forms'),'No direct application-data forms in private preview');
assert(html.includes('noindex') && html.includes('no-referrer') && html.includes('form-action \'none\''),'Missing privacy/security protections');
for(const f of ['site-notes.html','licenses/react.txt','licenses/react-bits.txt','licenses/lenis.txt','licenses/modernizr.txt'])assert(existsSync(join(dist,f)), 'Missing site notice or license: '+f);
const app=readFileSync(join(dist,'app.js'),'utf8');
assert(!/(localStorage|sessionStorage|document\.cookie|fetch\(|XMLHttpRequest)/.test(app),'Unexpected custom data handling');
for(const font of ['manrope.woff','newsreader.woff','newsreader-italic.woff','manrope-OFL.txt','newsreader-OFL.txt'])assert(existsSync(join(dist,'fonts',font)),'Missing font or license '+font);
console.log('Build verified: HTML resources, JavaScript syntax, animation libraries, and application destinations.');

// Check the actual text/ground combinations defined by the editorial palette.
const css=readFileSync(join(dist,'styles.css'),'utf8');
const color=(name)=>css.match(new RegExp('--'+name+'\\s*:\\s*(#[0-9a-fA-F]{6})'))?.[1];
const luminance=(hex)=>{
  const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
};
for (const [fg,bg] of [['ink','ground'],['muted','ground'],['ink','soft'],['muted','soft'],['light','dark'],['dim','dark'],['accent','dark'],['accent-ink','accent'],['link','ground'],['link','soft'],['light','link'],['ink','paper'],['muted','paper']]) {
  const pair=[luminance(color(fg)),luminance(color(bg))].sort((a,b)=>b-a);
  const contrast=(pair[0]+.05)/(pair[1]+.05);
  assert(contrast>=4.5,fg+' on '+bg+' contrast: '+contrast.toFixed(2));
  console.log(fg+' on '+bg+': '+contrast.toFixed(2)+':1');
}
assert.deepEqual(readdirSync(join(dist,'assets')).filter(f=>/\.(jpg|jpeg|png|webp)$/i.test(f)).sort(),['cajal.jpg','diatoms.jpg','snow-map.jpg'],'Only documented real archival research images are permitted');
assert(existsSync(join(dist,'assets','research-archive-credit.txt')),'Missing research archive image credits');
// Section palettes: [name, text colors, ground, control boundary].
for (const [name,texts,bg,line] of [
  ['header and hero',['#eef4ff','#b9cbea','#ffc65c'],'#0c1f47','#6b88bd'],
  ['mobile menu',['#eef4ff','#ffc65c'],'#1a3670'],
  ['impact band',['#101f42','#3d3a33'],'#ffc65c'],
  ['programs and FAQs',['#101f42','#33456b','#17439f'],'#b8d2f3','#4a618f'],
  ['explorer',['#eef4ff','#d0dffa','#ffc65c'],'#1f4a9e','#8fb0e6'],
  ['explorer tab hover',['#eef4ff'],'#2c5ab4'],
  ['fields',['#101f42','#4b4230','#17439f'],'#ffcf78','#80601f'],
  ['search input',['#101f42','#4b4230'],'#ffdf9f','#80601f'],
  ['hover button',['#101f42'],'#ffdc98']
]) {
  const ratio=fg=>{const pair=[luminance(fg),luminance(bg)].sort((a,b)=>b-a);return (pair[0]+.05)/(pair[1]+.05)};
  for(const c of [...texts,bg])assert(css.includes(c),name+': color not in stylesheet '+c);
  for(const c of texts)assert(ratio(c)>=4.5,name+': '+c+' on '+bg+' is '+ratio(c).toFixed(2));
  if(line)assert(ratio(line)>=3,name+': boundary contrast '+ratio(line).toFixed(2));
  console.log(name+': lowest text contrast '+Math.min(...texts.map(ratio)).toFixed(2)+':1');
}
assert(!css.includes('transition:all')&&!css.includes('transition: all'),'Unbounded CSS transition');
assert(css.includes('prefers-reduced-motion'),'Missing reduced-motion handling');
assert(app.includes('route-progress') && app.includes('reading-progress') && app.includes('scrub:'),'Missing scroll-linked motion');
assert(!existsSync(join(dist,'__qa.html')),'QA harness must not be deployed');
console.log('Design checks passed: palette contrast, verified real image, bounded transitions, reduced motion, no QA harness.');
