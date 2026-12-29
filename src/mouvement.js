// Défilement doux (Lenis), arrivées et changements de couleur (GSAP). Une seule horloge : gsap.ticker.
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger,SplitText);

// La couleur suit le poids de la journée : c’est la même échelle partout.
const POIDS=['#a5dbf7','#c6ea8e','#ffd257','#ffa05f','#ff7a66'],VIDE='#ffd98a',CREME='#faf5ef';
const VUES={maurice:'#ffc3d5',entrainement:'#b4e0f8',sos:'#ffb59f',droits:'#cfe9a5'};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,racine=document.documentElement,$=s=>document.querySelector(s);
let vue=null,poids=3,jour=-1,pret=false,lenis=null;
const theme=$('meta[name=theme-color]');
const pose=c=>{racine.style.setProperty('--fond',c);theme.content=c};
const teinte={c:'#ffd257'};
const vers=(c,d=.7)=>{gsap.killTweensOf(teinte);if(calme||document.hidden){teinte.c=c;pose(c)}else gsap.to(teinte,{c,duration:d,ease:'power2.out',onUpdate:()=>pose(teinte.c)})};

// Accueil : chaque scène a sa couleur, celle du poids choisi pour la deuxième
const scenes=()=>['#ffd257',POIDS[poids],'#ffadc8','#9fd9f8'];
let sceneNow=-1;
function scene(force){if(vue!=='')return;const n=Math.min(3,Math.max(0,Math.round(scrollY/$('#pin').offsetHeight)));if(n!==sceneNow||force){sceneNow=n;vers(scenes()[n])}}
const deJour=i=>i<0?VIDE:gsap.utils.interpolate(POIDS[i],CREME,.22);

addEventListener('burnoff:poids',({detail:{id,i}})=>{
 if(id=='lvh'){poids=i;if(sceneNow==1)scene(true)}
 if(id=='lvd'||id=='lvs'){jour=i;if(vue=='aujourdhui'||vue=='suivi')vers(deJour(i))}});
addEventListener('burnoff:vue',({detail:v})=>{const avant=vue;vue=v;
 if(v==='test'){lenis?.destroy();lenis=null;return}
 if(v===''){doux();if(!pret){pret=true;requestAnimationFrame(accueil)}sceneNow=-1;requestAnimationFrame(()=>{scene(true);ScrollTrigger.refresh()});return}
 lenis?.destroy();lenis=null;vers(v in VUES?VUES[v]:deJour(jour));
 if(!calme&&avant!==null)requestAnimationFrame(()=>gsap.from(`#v-${v} .rows>*,#v-${v} .tile,#v-${v} details`,{y:26,autoAlpha:0,duration:.5,stagger:.045,ease:'back.out(1.6)',clearProps:'transform,opacity,visibility'}))});
addEventListener('scroll',()=>scene(),{passive:true});

function doux(){if(calme||lenis)return;lenis=new Lenis({lerp:.11,prevent:n=>!!n.closest?.('dialog,#tour,.log,textarea')});lenis.on('scroll',ScrollTrigger.update)}
gsap.ticker.add(t=>lenis?.raf(t*1000));gsap.ticker.lagSmoothing(0);
self.DEFIL={vers(c){if(c=='#p1')c=$('#pin').offsetHeight;lenis?lenis.scrollTo(c,{duration:1.3}):typeof c=='number'?scrollTo(0,c):$(c).scrollIntoView()}};

function accueil(){if(calme)return;
 const q=s=>gsap.utils.toArray(s),vif={ease:'back.out(1.7)',duration:.75};
 // Ouverture
 if(scrollY<80){gsap.from('#p0 .w',{yPercent:70,rotation:7,autoAlpha:0,stagger:.07,...vif,clearProps:'all'});
  gsap.from('#p0>:not(h1)',{y:30,autoAlpha:0,delay:.4,stagger:.1,duration:.6,ease:'power3.out',clearProps:'all'})}
 // Titres des sections : mot par mot
 for(const h of q('#wheel h2,#law h2,#pocket h2,#base h2,#end h2')){const mots=h.classList.contains('stretch')?h.querySelectorAll('.w'):SplitText.create(h,{type:'words'}).words;
  gsap.from(mots,{yPercent:80,rotation:6,autoAlpha:0,stagger:.06,...vif,scrollTrigger:{trigger:h,start:'top 84%'}})}
 const arrive=(s,o,t)=>gsap.from(s,{autoAlpha:0,stagger:.09,...vif,...o,clearProps:'transform,opacity,visibility',scrollTrigger:{trigger:t||s,start:'top 82%'}});
 arrive('#hl>*',{x:90,rotation:3},'#hl');arrive('.src',{y:90,rotation:i=>[-3,2,-2][i]},'.srcs');
 // Le téléphone monte, le logo final se gonfle avec le défilement
 gsap.from('#phw',{y:190,rotation:9,ease:'none',scrollTrigger:{trigger:'#pocket',start:'top bottom',end:'center center',scrub:.5}});
 gsap.from('#end svg',{scale:.45,rotation:-16,ease:'none',scrollTrigger:{trigger:'#end',start:'top bottom',end:'bottom bottom',scrub:.5}});
 document.fonts?.ready.then(()=>ScrollTrigger.refresh())}
