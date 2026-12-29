// Assemble src/ et public/ dans www/ : un site complet, sans rien à charger ailleurs.
import {readFileSync as r,writeFileSync as w,cpSync,rmSync,mkdirSync,readdirSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {buildSync} from 'esbuild';
const s=f=>r('src/'+f,'utf8'),put=(t,a,b)=>{if(!t.includes(a))throw Error('Repère introuvable : '+a.slice(0,60));return t.replace(a,()=>b)};
const api=process.env.BURNOFF_API||'';
let page=s('page.html');
page=put(page,'<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>','<meta name="robots" content="noindex"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-180.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="description" content="Burn’Off : Maurice t’aide quand le travail pèse. Pose ta journée, trouve les mots, souffle.">');
page=page.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]+>/,`<style>@font-face{font-family:Rubik;font-weight:300 900;font-display:swap;src:url(vendor/rubik-latin-wght-normal.woff2) format('woff2')}@font-face{font-family:Rubik;font-weight:300 900;font-display:swap;src:url(vendor/rubik-latin-ext-wght-normal.woff2) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}</style>`);
page=put(page,'https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js','vendor/three.min.js').replace(/<meta name="claude:search"[^>]*>\n?/,'');
page=put(page,'<!--STYLE-->','');page=put(page,'<script src="vendor/three.min.js">','<style>\n'+s('couleurs.css')+'</style>\n<script src="vendor/three.min.js">');
// GSAP et Lenis, réunis avec src/mouvement.js dans un seul fichier
const mvt=buildSync({entryPoints:['src/mouvement.js'],bundle:true,minify:true,format:'iife',target:'es2020',write:false,legalComments:'eof'}).outputFiles[0].text;
const app=put(s('app.js'),'@@HOUSE@@',s('vivant.js')+s('maison.js'));
const sw=`if('serviceWorker'in navigator&&location.protocol.startsWith('http')&&!self.Capacitor)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));`;
const html=page+`\n<script>${api?`self.BURNOFF_API=${JSON.stringify(api)};`:''}${sw}</script>\n<script>\n`+s('contenu.js')+s('maurice.js')+s('batons.js')+'\n</script>\n<script src="vendor/mouvement.min.js"></script>\n<script>\n'+app+'\n</script></body></html>\n';
rmSync('www',{recursive:true,force:true});mkdirSync('www');cpSync('public','www',{recursive:true});w('www/index.html',html);w('www/vendor/mouvement.min.js',mvt);
const list=(d,p='')=>readdirSync(d).flatMap(f=>statSync(d+'/'+f).isDirectory()?list(d+'/'+f,p+f+'/'):[p+f]);
const files=list('www').filter(f=>f!='sw.js'&&!f.endsWith('.txt')),h=createHash('sha1');for(const f of files)h.update(r('www/'+f));
w('www/sw.js',r('public/sw.js','utf8').replace('__VERSION__',h.digest('hex').slice(0,10)).replace('__FILES__',JSON.stringify(['./',...files.filter(f=>f!='index.html')])));
console.log('www/ prêt :',files.length,'fichiers,',Math.round(files.reduce((a,f)=>a+statSync('www/'+f).size,0)/1024),'Ko'+(api?', IA : '+api:', sans IA (réponses préparées)'));
