// Petit serveur pour les réponses de Maurice. La clé reste ici, jamais dans l’appli.
// Lancer : ANTHROPIC_API_KEY=… ALLOW_ORIGIN=https://mon-site.fr node server/index.mjs
import {createServer} from 'node:http';
const {ANTHROPIC_API_KEY:KEY,ALLOW_ORIGIN='',PORT=8787,MODEL='claude-haiku-5-5',PAR_MINUTE='12',UPSTREAM='https://api.anthropic.com/v1/messages'}=process.env;
if(!KEY){console.error('Il manque ANTHROPIC_API_KEY.');process.exit(1)}
const origines=ALLOW_ORIGIN.split(',').map(s=>s.trim()).filter(Boolean),vus=new Map;
const trop=ip=>{const n=Date.now(),a=(vus.get(ip)||[]).filter(t=>n-t<6e4);a.push(n);vus.set(ip,a);return a.length>+PAR_MINUTE};
setInterval(()=>{const n=Date.now();for(const[k,a]of vus)if(n-a[a.length-1]>6e4)vus.delete(k)},6e4).unref();
const valide=m=>Array.isArray(m)&&m.length>0&&m.length<=30&&m[0].role=='user'&&m.every(x=>x&&['user','assistant'].includes(x.role)&&typeof x.content=='string'&&x.content.length<=12000)&&m.reduce((a,x)=>a+x.content.length,0)<=40000;
createServer(async(q,s)=>{const o=q.headers.origin,fin=(c,j)=>{s.writeHead(c,{'content-type':'application/json'});s.end(JSON.stringify(j))};
 if(!o||!origines.includes(o))return fin(403,{erreur:'origine'});
 s.setHeader('access-control-allow-origin',o);s.setHeader('vary','origin');
 if(q.method=='OPTIONS'){s.writeHead(204,{'access-control-allow-headers':'content-type','access-control-allow-methods':'POST'});return s.end()}
 if(q.method!='POST'||q.url!='/api/maurice')return fin(404,{erreur:'adresse'});
 if(trop(q.socket.remoteAddress))return fin(429,{erreur:'pause'});
 try{let b='';for await(const c of q){b+=c;if(b.length>2e5)return fin(413,{erreur:'taille'})}
  let m;try{m=JSON.parse(b).messages}catch(e){}if(!valide(m))return fin(400,{erreur:'messages'});
  const r=await fetch(UPSTREAM,{method:'POST',signal:AbortSignal.timeout(45e3),headers:{'x-api-key':KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},body:JSON.stringify({model:MODEL,max_tokens:700,messages:m.map(({role,content})=>({role,content}))})});
  if(!r.ok){console.error('IA',r.status);return fin(r.status==429?429:502,{erreur:'ia'})}
  const j=await r.json();fin(200,{text:(j.content||[]).filter(x=>x.type=='text').map(x=>x.text).join('')})}
 catch(e){console.error(e.name);if(!s.headersSent)fin(502,{erreur:'ia'})}}).listen(+PORT,()=>console.log('Maurice écoute sur le port '+PORT));
