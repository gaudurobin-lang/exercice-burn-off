// Hors ligne : tout est gardé à la première visite. La page vient du réseau quand il y en a.
const V='burnoff-09224085d4',FILES=["./","icons/apple-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","img/biblio.webp","img/bois.webp","img/bureau.webp","img/cuisine.webp","img/entree.webp","img/jardin.webp","img/salon.webp","manifest.webmanifest","vendor/mouvement.min.js","vendor/rubik-latin-ext-wght-normal.woff2","vendor/rubik-latin-wght-normal.woff2","vendor/three.min.js"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('burnoff-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.includes('/api/'))return;
 if(e.request.mode=='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put('./',c)))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
