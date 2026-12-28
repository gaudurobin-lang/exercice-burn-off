// ---------- CE QUI REND L’APPLI VIVANTE : son, papier à jeter, petit mot, vibrations ----------
const buzz=n=>{try{navigator.vibrate?.(n)}catch(e){}};
document.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'&&e.target.closest?.('.btn,.key,.levels button,.hot,#plan button'))buzz(8)},{passive:true});
// Tous les sons sont fabriqués par le navigateur : aucun fichier à charger
const SON=(()=>{let ac,out,nb,on=false,gV,gF,room=0,night=0,tm;
 const g=v=>{const x=ac.createGain();x.gain.value=v;return x},to=(x,v,t=1.2)=>x.gain.setTargetAtTime(v,ac.currentTime,t/3);
 const bruit=(f,type,q=1)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=nb;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);return[s,b]};
 function init(){ac=new(self.AudioContext||self.webkitAudioContext);out=g(0);out.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate);const d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*2.6+w*.12}
  for(const[f,set]of[[430,x=>gV=x],[950,x=>gF=x]]){const[s,b]=bruit(f,'lowpass',.4),x=g(0);s.loop=true;b.connect(x);x.connect(out);s.start(0,Math.random()*3);set(x)}}
 const ton=(f,t,v,d,type='sine',f2)=>{const o=ac.createOscillator(),x=g(0),n=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);x.gain.setValueAtTime(.0001,n);x.gain.exponentialRampToValueAtTime(v,n+Math.min(.02,d/4));x.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(x);x.connect(out);o.start(n);o.stop(n+d+.05)};
 const clac=(f,v,d,t=0,q=1.2)=>{const[s,b]=bruit(f,'bandpass',q),x=g(0),n=ac.currentTime+t;x.gain.setValueAtTime(v,n);x.gain.exponentialRampToValueAtTime(.0001,n+d);b.connect(x);x.connect(out);s.start(n,Math.random()*3,d+.05)};
 const oiseau=()=>{const b=2300+Math.random()*1500,n=2+Math.random()*4|0;for(let i=0;i<n;i++)ton(b*(1+Math.random()*.15),i*.13,.03,.1,'sine',b*(1.15+Math.random()*.3))},grillon=()=>{for(let i=0;i<5;i++)ton(4200,i*.055,.011,.04,'triangle')};
 function vie(){clearTimeout(tm);if(!on)return;const dehors=room==0||room==6;if(!document.hidden){if(night>1?(dehors||Math.random()<.2):0)grillon();else if(night<2&&(dehors||Math.random()<.25))oiseau();if(room==2)for(let i=0;i<4;i++)clac(1800+Math.random()*2500,.1+Math.random()*.16,.03,Math.random()*1.1,3)}tm=setTimeout(vie,room==2?800:night>1?900:1500+Math.random()*3200)}
 const mix=()=>{if(!on)return;to(gV,room==0||room==6?.34:.1);to(gF,room==2?.3:0)};
 return{get on(){return on},toggle(){if(!on&&!ac){try{init()}catch(e){return false}}on=!on;if(on)ac.resume();to(out,on?.8:0,.6);mix();vie();return on},stop(){if(on)this.toggle()},lieu(r,n){room=r;night=n;mix()},
  oiseau(){on&&oiseau()},pas(){on&&clac(room==0||room==6?900:240,.16,.07,0,.8)},papier(){if(on)for(let i=0;i<11;i++)clac(1600+Math.random()*3500,.2,.05,i*.055+Math.random()*.03,.8)},flamme(){if(!on)return;clac(420,.9,.9,0,.5);for(let i=0;i<9;i++)clac(2600,.2,.03,.1+Math.random()*.8,3)},
  cloche(i){if(!on)return;const f=[523,587,659,784,880,1047][i%6];ton(f,0,.16,1.6);ton(f*2.76,0,.05,.7);ton(f*5.4,0,.022,.3)}}})();
document.addEventListener('visibilitychange',()=>{if(document.hidden)SON.stop(),$('#sonb')?.setAttribute('aria-pressed',false)});

// Écrire, froisser, jeter. Le texte ne quitte jamais la page et n’est pas gardé.
function sac(host,o={}){const b=el('div','sac'),p=el('div','pap'),ta=el('textarea'),go1=el('button','btn',o.feu?'Froisser et jeter au feu':'Froisser et jeter'),h=el('h2','','Jette ce qui pèse'),d=el('p','lead','Écris-le comme ça vient. Rien n’est gardé, rien n’est envoyé.'),r=el('div','row');ta.setAttribute('aria-label','Ce qui pèse');ta.placeholder='Aujourd’hui, ce qui m’a pesé…';ta.maxLength=1500;p.append(ta);r.append(go1);if(o.back){const x=el('button','btn alt',o.backT||'Fermer');x.onclick=o.back;r.append(x)}b.append(h,d,p,r);host.replaceChildren(b);if(matchMedia('(hover:hover)').matches)setTimeout(()=>ta.focus({preventScroll:true}),60);
 go1.onclick=()=>{const t=ta.value.trim();if(!t){ta.focus();toast('Écris quelques mots d’abord');return}const k=risk(t);if(k){b.querySelector('.help')?.remove();p.before(helpCard(k));b.scrollIntoView?.({block:'nearest'});return}
  go1.disabled=true;ta.readOnly=true;SON.papier();buzz([12,40,12,40,20]);p.classList.add(o.feu?'feu':'jet');b.classList.add('part');setTimeout(()=>o.feu?.(),CALM?0:620);setTimeout(()=>{ta.value='';const f=el('div','sac fini'),n=el('button','btn','Un autre papier'),r2=el('div','row');n.onclick=()=>sac(host,o);r2.append(n);if(o.back){const x=el('button','btn alt',o.backT||'Fermer');x.onclick=o.back;r2.append(x)}f.append(el('h2','',o.feu?'Parti en fumée.':'À la poubelle.'),el('p','lead','Ça ne règle pas tout, mais tu n’as plus à le porter là, maintenant.'),r2);f.setAttribute('role','status');host.replaceChildren(f);M.hop()},CALM?200:o.feu?2100:1500)}}
const ferme=d=>()=>d.close();
function ouvreSac(){const d=$('#bag');sac(d,{back:ferme(d)});d.showModal()}
// Un petit mot par jour, le même toute la journée
const motDuJour=()=>MOTS[Math.floor((Date.now()/864e5)-new Date().getTimezoneOffset()/1440)%MOTS.length];
function ouvreMot(){const d=$('#mot'),t=motDuJour(),x=el('button','btn alt','Refermer');x.onclick=ferme(d);d.replaceChildren(el('h2','','Le petit mot de Maurice'),Object.assign(sayRow(t),{className:'say mot'}),el('p','fine','Il change chaque jour. Rien à rattraper si tu en manques un.'),x);d.showModal()}
