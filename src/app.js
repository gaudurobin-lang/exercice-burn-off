// ---------- APPLICATION ----------
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('burnoff:'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('burnoff:'+k,JSON.stringify(v));return true}catch(e){return false}}};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
let tm;const toast=t=>{const b=$('#toast');b.textContent=t;b.hidden=false;clearTimeout(tm);tm=setTimeout(()=>b.hidden=true,2200)};
const copy=async(t,ok='Phrase copiée')=>{try{await navigator.clipboard.writeText(t);toast(ok)}catch(e){toast('Copie bloquée ici : sélectionne le texte')}};
const ic=n=>{const x=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');x.setAttribute('class','ic');x.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+n);x.append(u);return x};
const rowBtn=(t,q,f)=>{const b=el('button','key'),d=el('div');d.append(el('b','',t));if(q)d.append(el('span','',q));b.append(d,ic('go'));b.onclick=f;return b};
const VIEWS=['aujourdhui','maurice','entrainement','sos','suivi','droits'];let view='';

// --- IA : window.claude quand la page est ouverte dans Claude.
// Sur un autre hébergement, remplacer ask() par un appel à votre propre serveur.
let sample=null,ready=false;const boot=(async()=>{try{sample=await self.claude?.use('sample')||null}catch(e){}if(!sample&&self.BURNOFF_API)sample=distant(self.BURNOFF_API);ready=true})();
// Hors de Claude : un petit serveur à toi garde la clé (voir server/ dans le dépôt)
function distant(url){const f=async(m,o={})=>{const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:m})});if(r.status==429)throw{code:'rate_limited'};if(!r.ok)throw{code:'http'};const j=await r.json();o.onText?.({text:j.text});return{text:j.text}};
 f.json=async p=>{const t=(await f([{role:'user',content:p+'\nRéponds uniquement avec le JSON.'}])).text;return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))};return f}
async function ask(msgs,onText,opts){if(!ready)await Promise.race([boot,new Promise(r=>setTimeout(r,9000))]);if(!sample)throw{code:'none'};return(await sample(msgs,{onText,cache:false,modelTier:'default',...opts})).text}

// --- Sécurité : repérage local, avant toute réponse
const risk=t=>{t=norm(t);
 if(/suicid|me tuer|me foutre en l air|(en finir|finir) avec (la|ma) vie|(envie d|veux) en finir(?! avec (ce|cet|cette|ces|le|les|mon|ma reunion|mes))|(veux|voudrais|envie de|prefere(rais)?) (mourir|disparaitre|crever)|plus envie de vivre|plus vivre|me faire du mal|mettre fin a mes jours|sauter par|mieux sans moi|me pendre/.test(t))return'vie';
 if(/(m a|me|m ont|on m a) (frapp|tape|etrangl|agress|bouscul|viol|touche)|menace (de mort|de me|avec)|coup de (poing|couteau)|(un|avec un) (couteau|arme)|me suit dehors/.test(t))return'danger'};
function helpCard(k){const d=el('div','help');if(k=='vie'){d.append(el('b','','Tu comptes. Appelle le 3114 maintenant.'),el('p','','C’est gratuit, à toute heure, avec une personne formée pour t’écouter. En danger immédiat, appelle le 15. Si tu peux, reste avec quelqu’un.'))}
 else d.append(el('b','','Mets-toi d’abord à l’abri. Appelle le 17 si le danger est là.'),el('p','','Si tu ne peux pas parler, envoie un SMS au 114. Pour une blessure, appelle le 15.'));
 const b=el('button','link','Voir tous les numéros');b.type='button';b.onclick=()=>$('#urg').showModal();d.append(b);return d}

const rank=(t,n=3)=>{const q=norm(t).split(/[^a-z0-9]+/).filter(w=>w.length>2);if(!q.length)return[];return F.map(f=>{const k=norm(f.k+' '+f.t+' '+f.w).split(/[^a-z]+/).filter(w=>w.length>2&&!/^(une|des|les|pas|mon|qui|que|dans|avec|est|pour)$/.test(w));let c=0;for(const w of q)if(k.some(x=>x.startsWith(w)||(x.length>4&&w.startsWith(x.slice(0,-1)))))c+=w.length>4?2:1;return[c,f]}).filter(x=>x[0]>=(n>1?1:2)).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1])};
const best=t=>rank(t,1)[0]||null;
const down=l=>{l.scrollTop=l.scrollHeight};
const bubble=(log,who,t)=>{const m=el('div','m '+who,t);log.append(m);down(log);return m};
const grow=t=>{t.style.height='auto';t.style.height=Math.min(150,t.scrollHeight)+'px'};
function wire(form,ta,send){ta.addEventListener('input',()=>grow(ta));ta.addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(hover:hover)').matches){e.preventDefault();form.requestSubmit()}});
 form.addEventListener('submit',e=>{e.preventDefault();const t=ta.value.trim();if(!t||form.dataset.busy)return;ta.value='';grow(ta);send(t)})}
async function reply(log,form,msgs,fallback){form.dataset.busy=1;const m=bubble(log,'a','');m.classList.add('wait');M.pose('think');let started;
 try{const t=await ask(msgs,({text})=>{if(!text||text=='Thinking...')return;if(!started){started=1;m.classList.remove('wait');M.talk(true)}const near=log.scrollHeight-log.scrollTop-log.clientHeight<140;m.textContent=text;if(near)down(log)});m.textContent=t;return t}
 catch(e){if(e.code=='rate_limited'){m.textContent='J’ai besoin d’une petite pause. Réessaie dans une minute.';return null}
  if(e.text){m.textContent=e.text;return e.text}const t=fallback();m.textContent=t;return t}
 finally{m.classList.remove('wait');M.talk(false);M.pose('listen');delete form.dataset.busy;down(log)}}

// --- Barre « raconte » : fiches proposées pendant la frappe, Entrée pour en parler
for(const h of $$('[data-uni]')){const n=h.dataset.uni,f=el('form','ask'),i=el('input'),l=el('label','sr','Raconte ce qui se passe');i.id='uni-'+n;i.autocomplete='off';i.placeholder='Raconte ce qui se passe';l.htmlFor=i.id;const b=el('button','btn','Envoyer');f.append(l,i,b);const hits=el('div','hits');hits.hidden=true;h.append(f,hits);
 const send=()=>{const t=i.value.trim();i.value='';hits.hidden=true;go('maurice');if(t)setTimeout(()=>talk(t),350);else setTimeout(()=>$('#say').focus(),350)};
 const up=()=>{const t=i.value.trim(),r=rank(t);hits.hidden=!t;if(!t)return;const m=el('button');m.type='button';m.append(el('span','','En parler à Maurice'),ic('chat'));m.onclick=send;hits.replaceChildren(...r.map(x=>{const b=el('button');b.type='button';b.append(el('span','','Fiche : '+x.t),ic('go'));b.onclick=()=>{i.value='';hits.hidden=true;go('sos-'+x.id)};return b}),m)};
 i.addEventListener('input',up);i.addEventListener('focus',up);f.onsubmit=e=>{e.preventDefault();send()};h.addEventListener('keydown',e=>{if(e.key=='Escape')hits.hidden=true;const a=[i,...hits.querySelectorAll('button')],k=a.indexOf(document.activeElement);if(!hits.hidden&&(e.key=='ArrowDown'||e.key=='ArrowUp')){e.preventDefault();a[(k+(e.key=='ArrowDown'?1:-1)+a.length)%a.length].focus()}});
 document.addEventListener('pointerdown',e=>{if(!h.contains(e.target))hits.hidden=true})}

// --- Maurice
const HELLO='Salut, moi c’est Maurice. Alors, comment s’est passée ta journée ?';
const START=['On m’a mal parlé aujourd’hui','Je suis sous l’eau','J’ai juste besoin de souffler'];
const SYS=`Tu es Maurice, le collègue bienveillant de l'application française Burn'Off. Petit bonhomme bâton, « pas dans l'organigramme, mais indispensable ». Tu parles à une personne pour qui le travail pèse, souvent quelqu'un en contact avec des clients.
Ton : doux, rassurant, simple, tutoiement. Un sourire léger est permis seulement si la personne va plutôt bien. Évite d'accorder la personne au masculin ou au féminin tant que tu ne sais pas.
Méthode : reflète d'abord ce que tu as compris, avec les mots de la personne. Pose une seule question à la fois. Quand la situation est claire, aide à séparer les faits du ressenti, propose un petit pas faisable aujourd'hui, et si c'est utile une phrase prête à dire (décrire, exprimer, demander, conclure). Demande si elle veut une écoute ou une idée quand ce n'est pas clair.
Forme : 2 à 5 phrases, texte simple, sans markdown ni liste ni émojis.
Limites : tu es une IA et tu le dis si on te le demande. Pas de diagnostic, pas de verdict juridique, pas de conseil de médicament. Ne pousse pas à démissionner ni à rester. Ne décide pas qui a raison quand tu n'as qu'une version. Si l'épuisement dure, suggère le médecin du travail (visite possible à la demande du salarié) ou le médecin traitant. Harcèlement ou violence : encourage à noter les faits et à parler au CSE, aux RH, au médecin du travail ou à l'inspection du travail.
Si la personne évoque l'envie de mourir ou de se faire du mal : aucun humour, dis que tu prends ça au sérieux, demande directement si elle pense au suicide et si elle est en sécurité là maintenant, donne le 3114 (gratuit, 24 h/24) et le 15 en danger immédiat, invite à rejoindre une personne de confiance. Ne cite aucun moyen. En cas de danger physique : se mettre à l'abri et appeler le 17.
Réponds dans la langue de la personne.`;
let chat=[];const log=$('#log');
function hello(){log.replaceChildren();bubble(log,'a',HELLO);const s=el('div','sug st0');for(const t of START){const b=el('button','',t);b.onclick=()=>{s.remove();talk(t)};s.append(b)}log.append(s)}
const NEXT=['Donne-moi une phrase à dire','Je fais quoi maintenant ?','J’ai juste besoin qu’on m’écoute'];
function follow(){log.querySelector('.nx')?.remove();const s=el('div','sug nx');for(const t of NEXT){const b=el('button','',t);b.onclick=()=>talk(t);s.append(b)}const n=el('button','','Recommencer');n.onclick=()=>{chat=[];hello()};s.append(n);log.append(s);down(log)}
function useful(t){const f=best(t);if(!f||log.querySelector(`[data-f="${f.id}"]`))return;const s=el('div','sug'),b=el('button','','Fiche SOS : '+f.t);b.dataset.f=f.id;b.onclick=()=>view=='test'?NAT.book(f):go('sos-'+f.id);s.append(b);log.append(s);down(log)}
async function talk(t){if($('#ask').dataset.busy)return;log.querySelector('.st0')?.remove();log.querySelector('.nx')?.remove();bubble(log,'u',t);chat.push({role:'user',content:t});const k=risk(t);if(k){log.append(helpCard(k));down(log)}
 const r=await reply(log,$('#ask'),[{role:'user',content:SYS},{role:'assistant',content:HELLO},...chat.slice(-24)],()=>{$('#fine').textContent='L’IA n’est pas disponible ici : Maurice utilise des réponses préparées. Rien n’est envoyé.';
  if(k=='vie')return'Merci de me l’avoir dit, je prends ça au sérieux. Est-ce que tu penses au suicide ? Est-ce que tu es en sécurité, là, maintenant ? Une vraie personne peut t’écouter tout de suite au 3114.';
  if(k)return'Ta sécurité passe avant tout le reste. Est-ce que tu es à l’abri, là, maintenant ?';
  const f=best(t);return f?`Merci de me le raconter, ça n'a pas l'air simple. Pour commencer : ${f.faire[0].toLowerCase().replace(/\.$/,'')}. Et si tu cherches tes mots, essaie : « ${f.dire[0].replace(/\.$/,'')} ». Tu veux regarder la fiche ensemble ?`:'Merci de me le raconter. Qu’est-ce qui t’a le plus pesé là-dedans : ce qui s’est passé, ou la façon dont ça s’est passé ?'});
 if(r)chat.push({role:'assistant',content:r});if(!k){useful(t);if(sample&&r)follow()}}
wire($('#ask'),$('#say'),talk);

// --- Entraînement
const scene=$('#scene'),desc=$('#desc'),pick=$('#pick');let level='Réaliste';
const dress=s=>{M.wear(s?.w);M.angry(s?.mad)};
for(const host of['#sits','#hs'])S.forEach((s,i)=>{if(host=='#hs'&&![0,1,3].includes(i))return;const b=rowBtn(s.t,s.but,()=>go('entrainement-'+i));b.addEventListener('pointerenter',()=>dress(s));b.addEventListener('focus',()=>dress(s));b.addEventListener('pointerleave',()=>dress());$(host).append(b)});
wire($('#own'),$('#ownt'),t=>{own={t:'Ta situation',but:'Dire ce que tu as à dire, calmement',role:'la personne en face dans cette situation décrite par l’utilisateur : '+t,go:null,own:t};go('entrainement-libre')});let own=null;
const show=x=>{for(const e of[pick,scene,desc])e.hidden=e!==x;dress();if(x===pick)M.mount($('#pick .slot'),'explain')};
function play(s,nat){let h=[],over=false;const host=nat||scene;host.replaceChildren();if(!nat)show(scene);dress(s);const pose=s.w=='mug'?'mug':'hips';
 const wrap=el('div','side'),L=el('div','chat'),slot=el('div','slot');const top=el('div','topline'),seg=el('div','seg');seg.setAttribute('aria-label','Niveau');
 for(const l in LV){const b=el('button','',l);b.setAttribute('aria-pressed',l==level);b.onclick=()=>{level=l;for(const x of seg.children)x.setAttribute('aria-pressed',x===b)};seg.append(b)}
 top.append(el('b','','Niveau'),seg);const lg=el('div','log'),f=el('form','ask'),ta=el('textarea');lg.setAttribute('aria-live','polite');ta.id='sceneSay';ta.rows=1;ta.placeholder='Ta réponse';ta.setAttribute('aria-label','Ta réponse');f.append(ta,el('button','btn','Répondre'));
 const end=el('button','btn alt s','Arrêter et faire le point');end.disabled=true;end.style.cssText='align-self:flex-start;margin-top:14px';const out=el('div');
 L.append(top,Object.assign(el('h1','',s.t),{style:'margin-top:14px'}),el('p','goal','Ton but : '+s.but.toLowerCase()+'.'),lg,f,end,out,el('p','fine','C’est un jeu de rôle avec une IA. Tu peux arrêter à tout moment.'));if(nat){const b=el('button','btn alt s','Autre scène');b.prepend(ic('back'));b.onclick=()=>{dress();nat.reset()};host.append(b,L)}else{wrap.append(L,slot);scene.append(backBtn('entrainement'),wrap);M.mount(slot,pose)}
 const sys=()=>`Jeu de rôle d'entraînement professionnel, en français. Tu joues ${s.role}. Niveau ${level} : ${LV[level]}. L'objectif de la personne qui s'entraîne : ${s.but}. Reste dans ton rôle, 1 à 3 phrases orales, sans didascalies ni markdown. Réagis à la qualité de sa réponse : si elle est calme, claire et factuelle, apaise-toi un peu. Jamais d'injure grossière, de propos discriminatoire, sexuel, ni de menace physique. Si la personne semble vraiment en détresse ou demande d'arrêter, sors du rôle avec douceur, parle en tant que Maurice et propose une pause ; si elle évoque le suicide, donne le 3114.`;
 const first=s.go||'D’accord, je me mets à sa place. Vas-y, commence : qu’est-ce que tu veux lui dire ?';bubble(lg,'a',first);if(matchMedia('(hover:hover)').matches)ta.focus({preventScroll:true});
 wire(f,ta,async t=>{bubble(lg,'u',t);h.push({role:'user',content:t});const k=risk(t);if(k)lg.append(helpCard(k));let none=false;
  const r=await reply(lg,f,[{role:'user',content:sys()},{role:'assistant',content:first},...h.slice(-20)],()=>{none=true;return k?'On arrête le jeu un instant. Est-ce que tu es en sécurité, là, maintenant ?':'Je ne peux pas improviser ici, il me faut l’IA. Mais on peut construire ta phrase ensemble, en quatre temps.'});
  M.pose(pose);if(none){if(!k){const b=el('button','btn s','Construire ma phrase');b.style.alignSelf='flex-start';b.type='button';b.onclick=()=>{if(nat)exitNat();go('entrainement-phrase')};lg.append(b);down(lg)}return}if(r){h.push({role:'assistant',content:r});end.disabled=false}});
 end.onclick=async()=>{if(over)return;over=true;dress();end.disabled=true;end.textContent='Maurice relit l’échange…';M.pose('think');
  try{const v=await sample.json(`Tu es Maurice, coach bienveillant et honnête. Voici un entraînement à une conversation de travail. Situation : ${s.own||s.t}. But : ${s.but}.\nÉCHANGE\n${h.map(x=>(x.role=='user'?'PERSONNE : ':'RÔLE : ')+x.content).join('\n')}\nFIN\nFais un retour en français, au tutoiement, précis, basé uniquement sur ce que la PERSONNE a écrit. Pas de compliment inventé. JSON : {"bien":["1 à 2 points"],"ajuster":["1 à 2 points"],"phrase":"une meilleure phrase prête à dire, 1 à 2 phrases"}`);
   const d=el('div','deb');d.append(el('h2','','On fait le point'));for(const[t,k]of[['Ce qui a marché','bien'],['À essayer autrement','ajuster']]){const u=el('ul');for(const x of[].concat(v[k]||[]))u.append(el('li','',String(x)));if(u.children.length)d.append(el('h3','',t),u)}
   if(v.phrase)d.append(el('h3','','Ta phrase prête'),sayRow(String(v.phrase)));const b=el('button','btn','Rejouer la scène');b.style.marginTop='20px';b.onclick=()=>play(s,nat);d.append(b);out.replaceChildren(d);end.remove();M.burst();M.hop();d.scrollIntoView({behavior:CALM?'auto':'smooth',block:'center'})}
  catch(e){over=false;end.disabled=false;end.textContent='Arrêter et faire le point';toast('Le retour n’a pas abouti. Réessaie.');dress(s)}M.pose(over?'explain':pose)}}
let kept=mem.get('phrases',[]);
const sayRow=t=>{const d=el('div','say'),r=el('div','row'),b=el('button','btn alt s','Copier'),k=el('button','btn alt s');r.style.flex='none';const up=()=>{const on=kept.includes(t);k.textContent=on?'Gardée':'Garder';k.setAttribute('aria-pressed',on);k.style.background=on?'var(--t)':''};b.onclick=()=>copy(t);k.onclick=()=>{kept=kept.includes(t)?kept.filter(x=>x!=t):[t,...kept];mem.set('phrases',kept);up();toast(kept.includes(t)?'Gardée dans Fiches SOS, Mes phrases':'Retirée de tes phrases')};up();r.append(b,k);d.append(el('p','',t),r);return d};
function build(){desc.replaceChildren();show(desc);const w=el('div','side'),L=el('div'),slot=el('div','slot');slot.dataset.pose='explain';L.append(el('h1','','Ta phrase en quatre temps'),el('p','lead','C’est la méthode DESC. Remplis ce qui te vient, la phrase se construit en dessous.'));
 const Q=[['Décrire : le fait, sans jugement','Hier, le dossier est arrivé à 18 h.'],['Exprimer : ce que ça te fait','Ça m’a mis la pression.'],['Spécifier : ce que tu demandes','J’aimerais l’avoir avant midi.'],['Conclure : ce que ça change pour vous deux','Comme ça, on rend un travail propre.']];
 const out=el('div'),ins=Q.map(([l,p],i)=>{const a=el('label','t',l),n=el('input','field');n.id='desc'+i;n.placeholder=p;n.value=draft[i]||'';a.htmlFor=n.id;n.oninput=()=>{draft[i]=n.value;up()};L.append(a,n);return n});
 const up=()=>{const t=ins.map(n=>n.value.trim()).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1)+(/[.!?]$/.test(x)?'':'.')).join(' ');out.replaceChildren(...(t?[el('label','t','Ta phrase'),sayRow(t)]:[]))};up();L.append(out);w.append(L,slot);desc.append(backBtn('entrainement'),w);M.mount(slot,'explain')}
let draft=[];

// --- Fiches SOS
let cat='client';const fl=$('#fl'),q=$('#q');
CATS.phrases='Mes phrases';for(const c in CATS){const b=el('button','',CATS[c]);b.dataset.c=c;b.onclick=()=>{cat=c;q.value='';list()};$('#cats').append(b)}
function list(){const s=norm(q.value.trim());for(const b of $('#cats').children)b.setAttribute('aria-pressed',!s&&b.dataset.c==cat);
 const r=F.filter(f=>s?s.split(/\s+/).every(w=>norm(f.t+' '+f.q+' '+f.k+' '+f.w).includes(w)):f.cat==cat);if(!s&&cat=='phrases'){fl.replaceChildren(...(kept.length?kept.map(sayRow):[el('p','lead','Touche « Garder » sur une phrase et tu la retrouveras ici.')]));return}fl.replaceChildren(...r.map(f=>rowBtn(f.t,f.q,()=>go('sos-'+f.id))));
 if(!r.length)fl.append(Object.assign(el('p','','Pas de fiche pour ces mots. Essaie un mot plus simple, ou raconte-le à Maurice.'),{style:'padding:20px 6px'}))}
q.addEventListener('input',list);list();
function fiche(f){const a=$('#fiche');a.replaceChildren(backBtn('sos'),el('h1','',f.t),el('p','lead',f.q));const g=el('div','fi'),l=el('div'),r=el('div');const ul=(t,x,o)=>{const u=el(o||'ul');x.forEach(i=>u.append(el('li','',i)));return[el('h2','',t),u]};
 l.append(...ul('Maintenant',f.faire,'ol'),el('h2','','Tu peux dire'),...f.dire.map(sayRow));r.append(...ul('Mieux vaut éviter',f.non),...ul('Ensuite',f.suite));const b=el('button','btn','En parler à Maurice');b.style.marginTop='28px';b.onclick=()=>{go('maurice');$('#say').value=f.w?f.w+'. ':f.t+'. ';$('#say').focus()};r.append(b);
 if(f.id=='crise-stress'||f.id=='apres-garde'){const s=el('button','btn alt','Souffler une minute');s.style.margin='12px 0 0';s.onclick=breathe;r.append(el('br'),s)}g.append(l,r);a.append(g)}

// --- Journée et suivi
const key=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let days=mem.get('jours',{}),sel=key();const li=v=>v==null?-1:[8,30,55,80,101].findIndex(x=>v<x);
const dit=(n,d)=>dispatchEvent(new CustomEvent('burnoff:'+n,{detail:d}));
function levels(host,val,cb){dit('poids',{id:host.id,i:val});host.setAttribute('role','group');host.setAttribute('aria-label','Poids de la journée');host.replaceChildren(...LEVELS.map((l,i)=>{const b=el('button','key'),s=el('span','st');for(let k=0;k<i;k++)s.append(el('i'));b.append(s,el('span','',l[1]));b.setAttribute('aria-pressed',i==val);b.onclick=()=>{[...host.children].forEach((x,j)=>x.setAttribute('aria-pressed',j==i));dit('poids',{id:host.id,i});cb(i)};return b}))}
function put(k,o){const first=!days[k]||days[k].v==null;days[k]={v:null,w:[],n:'',...days[k],...o};if(!mem.set('jours',days)&&first)toast('Gardé pour cette visite seulement');week()}
const act=(k)=>k=='br'?breathe():k=='urg'?$('#urg').showModal():go(k);
function after(i){const a=$('#after');a.hidden=i<0;if(i<0)return;const s=el('div','sug');for(const[t,k]of LEVELS[i][3]){const b=el('button','',t);b.onclick=()=>act(k);s.append(b)}a.replaceChildren(el('p','','C’est noté. '+LEVELS[i][2]),s);a.style.animation='none';a.offsetWidth;a.style.animation=''}
function week(){const w=[...Array(7)].map((_,i)=>{const d=new Date;d.setHours(12);d.setDate(d.getDate()-6+i);return days[key(d)]}),n=w.filter(x=>x?.v!=null).length,b=el('div','wb');for(const x of w){const i=el('i',x?.v!=null?'':'no');i.style.height=x?.v!=null?Math.max(10,x.v)+'%':'5px';if(x?.v!=null)i.dataset.n=li(x.v);b.append(i)}$('#week').replaceChildren(b,el('span','link',n?`${n} jour${n>1?'s':''} noté${n>1?'s':''} cette semaine`:'Ta semaine s’affichera ici'))}
function today(){const h=new Date().getHours(),v=li(days[key()]?.v);$('#hi').textContent=v>=0?'Ta journée est notée. Et maintenant ?':h<12?'Bonjour, ça pèse combien aujourd’hui ?':h<18?'Alors, ça pèse combien aujourd’hui ?':'Bonsoir, elle a pesé combien, ta journée ?';
 M.load(v<0?0:LEVELS[v][0]);levels($('#lvd'),v,i=>{put(key(),{v:LEVELS[i][0]});M.load(LEVELS[i][0]);if(i<2){M.burst();M.hop()}after(i);$('#hi').textContent='Ta journée est notée. Et maintenant ?'});after(v);week()}
WHY.forEach(w=>{const b=el('button','chip',w);b.onclick=()=>{const c=days[sel]?.w||[],n=c.includes(w)?c.filter(x=>x!=w):[...c,w];put(sel,{w:n});b.setAttribute('aria-pressed',n.includes(w));hist()};$('#why').append(b)});
let nt;$('#nt').oninput=e=>{clearTimeout(nt);const k=sel,v=e.target.value.trim();nt=setTimeout(()=>put(k,{n:v}),350)};
function day(){const x=days[sel],v=li(x?.v),d=new Date(sel+'T12:00');$('#sday').textContent=sel==key()?'Aujourd’hui':d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase());$('#lvt').textContent=v>=0?LEVELS[v][2]:'Choisis un poids pour noter cette journée.';M.load(v<0?0:LEVELS[v][0]);
 levels($('#lvs'),v,i=>{put(sel,{v:LEVELS[i][0]});$('#lvt').textContent=LEVELS[i][2];M.load(LEVELS[i][0]);if(i<2)M.burst();hist()});for(const b of $('#why').children)b.setAttribute('aria-pressed',!!x?.w?.includes(b.textContent));$('#nt').value=x?.n||''}
function hist(){const h=$('#hist'),D14=[...Array(14)].map((_,i)=>{const d=new Date;d.setHours(12);d.setDate(d.getDate()-13+i);return d}),has=D14.filter(d=>days[key(d)]?.v!=null);h.replaceChildren(el('h2','','Tes 14 derniers jours'),el('p','lead','Touche un jour pour le voir ou le compléter.'));
 const b=el('div','bars'),n=el('div','days');
 for(const d of D14){const k=key(d),x=days[k],on=x?.v!=null,c=el('button'),i=el('i',on?'':'no');c.setAttribute('aria-label',d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'})+(on?' : '+LEVELS[li(x.v)][1]:' : pas noté'));c.setAttribute('aria-pressed',k==sel);i.style.height=on?Math.max(6,x.v)+'%':'5px';if(on)i.dataset.n=li(x.v);c.append(i);c.onclick=()=>{sel=k;day();hist();if(innerWidth<=760)$('#v-suivi h1').scrollIntoView({behavior:CALM?'auto':'smooth',block:'center'})};b.append(c);n.append(el('span','',String(d.getDate())))}h.append(b,n);
 const wk=D14.slice(-7).map(d=>days[key(d)]).filter(x=>x?.v!=null);if(!has.length)return;const cnt={};wk.forEach(x=>x.w.forEach(w=>cnt[w]=(cnt[w]||0)+1));const tp=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0],hv=wk.filter(x=>x.v>=60).length;
 if(wk.length){const no=el('div','note');no.append(Object.assign(el('b','','Le point de la semaine'),{style:'font-size:20px;color:var(--b)'}),el('p','',`${wk.length} jour${wk.length>1?'s':''} noté${wk.length>1?'s':''}, dont ${hv} lourd${hv>1?'s':''}.${tp?' Ce qui revient le plus : '+tp[0].toLowerCase()+'.':''}`));
  if(hv>=3)no.append(Object.assign(el('p','','Au moins trois journées lourdes en une semaine. Tu peux demander un rendez-vous au médecin du travail toi-même, sans passer par ton manager.'),{style:'margin-top:8px;font-weight:500'}));h.append(no)}
 const r=el('div','row');r.style.marginTop='20px';const c=el('button','btn alt s','Copier mon résumé');c.onclick=()=>copy('Mon suivi Burn’Off\n'+has.map(d=>{const x=days[key(d)];return d.toLocaleDateString('fr-FR')+' : '+LEVELS[li(x.v)][1]+(x.w.length?' ('+x.w.join(', ')+')':'')+(x.n?' - '+x.n:'')}).join('\n'),'Résumé copié');
 const t=el('button','btn s','En parler à Maurice');t.onclick=()=>{go('maurice');setTimeout(()=>{$('#say').value=`Cette semaine, j’ai eu ${hv} journée${hv>1?'s':''} lourde${hv>1?'s':''} sur ${wk.length}.${tp?' Le plus pesant : '+tp[0].toLowerCase()+'.':''} `;$('#say').focus()},350)};
 const x=el('button','link','Tout effacer');x.onclick=()=>{if(x.dataset.ok){days={};mem.set('jours',days);sel=key();day();hist();toast('Suivi effacé')}else{x.dataset.ok=1;x.textContent='Confirmer l’effacement'}};r.append(c,t,x);h.append(r)}

// --- Droits
D.forEach(([a,b,u,n],i)=>{const d=el('details'),l=el('a','',n),p=el('p');sm=el('summary','',a);l.href=u;p.append(l);sm.append(ic('dn'));d.id='q'+i;d.append(sm,el('p','',b),p);$('#rt').append(d);if([0,3,4].includes(i))$('#hl').append(rowBtn(a,'',()=>go('droits-'+i)))});

// --- Respiration, 4 s / 6 s, une minute
let raf;function breathe(){const d=$('#br'),c=$('#bc'),x=c.getContext('2d'),t0=performance.now(),N=420,G=2.39996;d.showModal();cancelAnimationFrame(raf);
 const step=now=>{if(!d.open)return;const t=(now-t0)/1000,k=t%10,inn=k<4,e=inn?k/4:1-(k-4)/6,s=e*e*(3-2*e);const left=Math.ceil(60-t);
  if(left<=0){M.burst();$('#bw').textContent='Voilà, une minute rien que pour toi';$('#bs').textContent='Tu peux rester là encore un peu.';return}
  const w=inn?'Inspire':'Souffle doucement';if($('#bw').textContent!=w)$('#bw').textContent=w;$('#bs').textContent='Encore '+left+' secondes';x.clearRect(0,0,680,680);x.fillStyle='#984c50';
  for(let i=0;i<N;i++){const r=Math.sqrt(i/N)*(95+215*(CALM?.6:s)),a=i*G+(CALM?0:t*.06),z=3+7*(1-i/N)*(.5+.5*s);x.beginPath();x.arc(340+Math.cos(a)*r,340+Math.sin(a)*r,z,0,7);x.fill()}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}

// --- Tuto
let ti=0,tOn=false,tb;function tour(){if(view!='aujourdhui')return;scrollTo(0,0);ti=0;tOn=true;tb=document.activeElement;M.stay(true);$('#tour').hidden=false;tstep();$('#tnext').focus()}
function tstep(){const[s,a,b]=TOUR[ti],r=$(s).getBoundingClientRect(),p=6,H=$('#hole').style,tp=$('#tip');Object.assign(H,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+p*2+'px',height:r.height+p*2+'px'});$('#tt').textContent=a;$('#tx').textContent=b;$('#tnext').textContent=ti==TOUR.length-1?'C’est parti':'Suivant';
 const w=tp.offsetWidth,h=tp.offsetHeight;tp.style.left=Math.max(14,Math.min(innerWidth-w-14,r.left+r.width/2-w/2))+'px';tp.style.top=Math.max(44,r.top>innerHeight/2?r.top-h-22:r.bottom+52)+'px'}
function tend(){M.stay(false);$('#tour').hidden=true;tOn=false;mem.set('tuto2',1);tb?.focus?.()}
$('#tnext').onclick=()=>++ti<TOUR.length?tstep():tend();$('#tskip').onclick=tend;
$('#tour').addEventListener('keydown',e=>{if(e.key=='Escape')tend();if(e.key=='Tab'){e.preventDefault();(document.activeElement==$('#tnext')?$('#tskip'):$('#tnext')).focus()}});
$('#again').onclick=tour;

// --- Navigation : une adresse par écran, donc le retour du téléphone marche aussi
function go(h){if(location.hash.slice(1)==h)draw();else location.hash=h}
const trail=[],PLACE={'':'à l’accueil',aujourdhui:'à aujourd’hui',maurice:'à Maurice',entrainement:'aux scènes',sos:'aux fiches',suivi:'au suivi',droits:'aux droits'};
function backBtn(def){const p=trail.length>1?trail[trail.length-2]:null,to=p??def,b=el('button','btn alt s back');b.append(ic('back'),'Retour '+(PLACE[VIEWS.find(x=>to==x||to.startsWith(x+'-'))||'']));b.onclick=()=>p!=null?history.back():go(def);const c=b.cloneNode(true);c.onclick=b.onclick;$('#hb').replaceChildren(c);document.documentElement.classList.add('sub');return b}
let pos=0;const hash=()=>location.hash.slice(1),viewOf=h=>VIEWS.find(x=>h==x||h.startsWith(x+'-'))||'';
function route(){const h=hash();if(h=='test'||view=='test'){if(!view)pos=scrollY;trail.push(h);draw();return}if(trail[trail.length-2]===h)trail.pop();else if(trail[trail.length-1]!==h)trail.push(h);if(!view&&viewOf(h))pos=scrollY;if(tOn)tend();
 if(document.startViewTransition&&!CALM&&trail.length>1&&!document.hidden){const t=document.startViewTransition(draw);for(const p of[t.ready,t.finished])p.catch(()=>{})}else draw()}
let exitNat=()=>{};
function draw(){const nt=hash()=='test';if(nt||NAT.on){if(nt){view='test';dit('vue','test');NAT.open();return}NAT.close()}const h=hash(),v=viewOf(h),was=view;view=v;document.documentElement.classList.remove('sub');
 document.documentElement.classList.toggle('app',!!v);dit('vue',v);$('#land').hidden=!!v;$('#app').hidden=!v;for(const b of $$('#nav button'))b.dataset.v==v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');dress();M.talk(false);
 if(!v){M.mount($('#pin'));scrollTo(0,was?pos:scrollY);onScroll();measure();return}
 mem.set('vu',1);for(const x of VIEWS)$('#v-'+x).hidden=x!=v;const f=v=='sos'&&F.find(x=>h=='sos-'+x.id);scrollTo(0,0);if(v=='sos'){$('#slist').hidden=!!f;$('#fiche').hidden=!f;f?fiche(f):list()}
 const s=$(`#v-${v} .slot`);if(s&&v!='entrainement')M.mount(s,s.dataset.pose);
 if(v=='entrainement'){const k=h.slice(13);k=='phrase'?build():k=='libre'&&own?play(own):S[k]?play(S[k]):show(pick)}
 if(v=='aujourdhui'){today();if(!mem.get('tuto2',0))setTimeout(tour,900)}if(v=='suivi'){day();hist()}if(v=='maurice')down(log);
 if(v=='droits'){const d=$('#q'+h.slice(7));if(d){d.open=true;d.scrollIntoView({block:'center'})}}}
addEventListener('hashchange',route);
let libre=mem.get('balade',1);const roamUI=()=>{for(const b of $$('[data-roam]')){b.textContent=libre?'Demander à Maurice de rester tranquille':'Laisser Maurice se balader';b.hidden=CALM}M.roam(!!libre)};for(const b of $$('[data-roam]'))b.onclick=()=>{libre=libre?0:1;mem.set('balade',libre);roamUI()};roamUI();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go)go(b.dataset.go);if(b.dataset.v)go(b.dataset.v);if(b.dataset.open=='urg')$('#urg').showModal();if(b.dataset.open=='br')breathe();if(b.dataset.open=='bag')ouvreSac();if(b.dataset.open=='mot')ouvreMot();if(b.dataset.open=='ins')install();if(b.id=='testb')go(view=='test'?'':'test');if(b.id=='home'&&view=='test'){NAT.to(0);return}if(b.id=='home'){pos=0;if(view)go('');else self.DEFIL?DEFIL.vers(0):scrollTo(0,0)}if(b.id=='more')self.DEFIL?DEFIL.vers('#p1'):$('#p1').scrollIntoView()});

// --- Installation
let bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e});$('#igo').onclick=async()=>{await bip?.prompt();bip=null;$('#ins').close()};if(matchMedia('(display-mode:standalone)').matches)for(const b of $$('[data-open=ins]'))b.hidden=true;
const STEPS={iPhone:['Ouvre Burn’Off dans Safari.','Touche Partager.','Choisis « Sur l’écran d’accueil », puis Ajouter.'],Android:['Ouvre Burn’Off dans Chrome.','Ouvre le menu, les trois points en haut.','Choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».'],Ordinateur:['Ouvre Burn’Off dans Chrome ou Edge.','Clique sur l’icône d’installation, à droite de l’adresse.']};
function install(){const u=navigator.userAgent,k=/iPhone|iPad/.test(u)?'iPhone':/Android/.test(u)?'Android':'iPhone',st=n=>{$('#isteps').replaceChildren(...STEPS[n].map(x=>el('li','',x)));for(const b of $('#iseg').children)b.setAttribute('aria-pressed',b.textContent==n)};$('#iseg').replaceChildren(...Object.keys(STEPS).map(n=>{const b=el('button','',n);b.onclick=()=>st(n);return b}));st(k);$('#inow').hidden=!bip;$('#iwarn').hidden=!self.claude;$('#ins').showModal()}

// --- Accueil : défilement, roue, texte élastique
const panels=$$('.panel'),WH=F.filter(f=>f.w),drum=$('#drum');let man=0,rot=0,goal=0;
WH.forEach(f=>{const b=el('button');b.append(el('span','',f.w),ic('go'));b.onclick=()=>{const i=WH.indexOf(f);go('sos-'+f.id)};drum.append(b)});
const lim=(x,a,b)=>Math.min(b,Math.max(a,x));
function onScroll(){if(view=='test'){NAT.scroll();return}if(view)return;const vh=innerHeight;M.scroll?.(scrollY/$('#pin').offsetHeight);panels.forEach((p,i)=>{const d=p.getBoundingClientRect().top/vh;p.style.opacity=lim(1.35-Math.abs(d)*2.6,0,1);p.style.visibility=Math.abs(d)>.53?'hidden':'';if(i==2)p.querySelector('.demo').classList.toggle('on',Math.abs(d)<.3)});
 const pr=ph.getBoundingClientRect(),pk=lim((pr.top+pr.height/2)/vh-.5,-1,1);if(!CALM)ph.style.transform=`rotateY(${-20-pk*22}deg) rotateX(${7+pk*16}deg)`;
 const sn=scrollY/$('#pin').offsetHeight;if(sn<2.6||sn>3.6){if(sceneOn>=0){sceneOn=-1;dress()}}else if(sceneOn<0){sceneOn=0;dress(S[1])}
 const r=$('#wheel').getBoundingClientRect();base=lim((vh*.75-r.top)/(r.height+vh*.5),0,1)*(WH.length-1)}
let base=0;addEventListener('scroll',onScroll,{passive:true});
let shown=-1,sceneOn=-1,cyc=0;levels($('#lvh'),3,i=>{hv=i;M.stageN(i);if(i<1)M.burst()});let hv=3;$('#keep').onclick=()=>{put(key(),{v:LEVELS[hv][0]});go('aujourdhui')};$('#wo').onclick=()=>go('sos-'+WH[Math.round(goal)].id);
const ph=$('#phone');
$('#wp').onclick=()=>man--;$('#wn').onclick=()=>man++;
const letters=[];for(const h of $$('#land .stretch')){split(h);for(const e of h.querySelectorAll('i'))letters.push({e,s:1,v:0})}
let mx=-999,my=-999;addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX;my=e.clientY}},{passive:true});
let fr=0;function tick(){requestAnimationFrame(tick);if(view||document.hidden)return;
 const bi=Math.round(base);goal=lim(bi+man,0,WH.length-1);man=goal-bi;if(goal!=shown){shown=goal;const x=WH[goal];$('#wq').textContent='« '+x.dire[0]+' »'}const was=rot;rot+=(goal-rot)*(CALM?1:.12);
 if(Math.abs(was-rot)>.0005||!fr++){const H=innerWidth<=760?104:132,st=25,R=H/2/Math.tan(st/2*Math.PI/180);[...drum.children].forEach((b,i)=>{const a=(i-rot)*st,on=Math.abs(a)<82;b.style.visibility=on?'':'hidden';b.style.transform=`translateZ(${-R}px) rotateX(${-a}deg) translateZ(${R}px)`;b.tabIndex=Math.abs(i-goal)<.6?0:-1;b.querySelector('.ic').style.opacity=Math.abs(i-rot)<.5?1:.35;b.style.opacity=on?lim(Math.cos(a*Math.PI/180)*1.1-.1,0,1):0})}
 if(CALM||mx<0)return;for(const l of letters){const p=l.box;const d=p?Math.hypot(p.x-mx,(p.y-scrollY-my)*.8):999,w=d<130?1+.42*(1-d/130)**1.5:1;l.v=(l.v+(w-l.s)*.16)*.78;l.s+=l.v;if(Math.abs(l.v)>.0004||l.on){l.e.style.transform=`scaleY(${l.s.toFixed(3)})`;l.on=Math.abs(l.s-1)>.002}}}
function measure(){if(view)return;for(const l of letters){const r=l.e.getBoundingClientRect();l.box={x:r.left+r.width/2,y:r.top+scrollY+r.height/2}}}
addEventListener('resize',()=>{fr=0;measure();onScroll();if(tOn)tstep()});document.fonts?.ready.then(measure);
$('#home').addEventListener('click',()=>setTimeout(measure,60));addEventListener('hashchange',()=>setTimeout(measure,60));

@@HOUSE@@
// --- Démarrage, avec reprise de la conversation si la page se met à jour
const start=d=>{hello();if(!hash()&&mem.get('vu',0)&&!d?.stay)history.replaceState(null,'','#aujourdhui');if(d?.chat?.length){chat=d.chat;log.querySelector('.st0')?.remove();chat.forEach(m=>bubble(log,m.role=='user'?'u':'a',m.content))}if(d?.say)$('#say').value=d.say;if(d?.draft)draft=d.draft;route();measure();tick()};
self.claude?.hot?.snapshot?.(()=>({stay:!view,chat,say:$('#say').value,draft}));
self.claude?.hot?.ready?self.claude.hot.ready(start):start(self.claude?.hot?.data??{});
}
