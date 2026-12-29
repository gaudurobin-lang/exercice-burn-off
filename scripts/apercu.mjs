// Réunit www/ dans un seul fichier, pour le regarder sans serveur.
import {readFileSync as r,writeFileSync as w} from 'node:fs';
const u=(f,t)=>`data:${t};base64,${r('www/'+f).toString('base64')}`;let h=r('www/index.html','utf8');
const put=(a,b)=>{if(!h.includes(a))throw Error('Repère introuvable : '+a);h=h.replaceAll(a,()=>b)};
for(const f of['rubik-latin-wght-normal','rubik-latin-ext-wght-normal'])put(`url(vendor/${f}.woff2)`,`url(${u(`vendor/${f}.woff2`,'font/woff2')})`);
for(const f of['three','mouvement'])put(`<script src="vendor/${f}.min.js"></script>`,`<script>${r(`www/vendor/${f}.min.js`,'utf8').replaceAll('</script','<\\/script')}</script>`);
put("'img/'+n+'.webp'",'IMG[n]');put('<link rel="manifest" href="manifest.webmanifest">','');put('icons/icon-192.png',u('icons/icon-192.png','image/png'));put('<link rel="apple-touch-icon" href="icons/apple-180.png">','');
const I=Object.fromEntries(['biblio','bois','bureau','cuisine','entree','jardin','salon'].map(n=>[n,u(`img/${n}.webp`,'image/webp')]));
h=h.replace('</head>',()=>`<script>const IMG=${JSON.stringify(I)}</script></head>`);w('apercu.html',h);console.log('apercu.html prêt :',Math.round(h.length/1024),'Ko');
