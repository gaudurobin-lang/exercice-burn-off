// ---------- MAURICE EN 3D ----------
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const M=(()=>{
const off={ok:false,mount(){},pose(){},load(){},talk(){},hop(){},wear(){},hat(){},angry(){},roam(){},stay(){},busy(){},burst(){},stageN(){},scroll(){}};
if(!self.THREE)return off;
const T=THREE,cv=document.getElementById('c3');let R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return off}
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene,cam=new T.PerspectiveCamera(32,1,.1,60),W=new T.Group,G=new T.Group;sc.add(W,G);
sc.add(new T.HemisphereLight(0xffffff,0xe9c9bf,.78));
const sun=new T.DirectionalLight(0xfff6ee,.62);sun.position.set(-4,9,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=7;sun.shadow.bias=-.0012;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-3,near:1,far:26});sc.add(sun);
const mat=(c,r=.6)=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:r});
const skin=mat('#fffaf3',.7),ink=mat('#43191d',.55),red=new T.MeshPhysicalMaterial({color:new T.Color('#a2323d').convertSRGBToLinear(),roughness:.34,clearcoat:1,clearcoatRoughness:.16}),pink=mat('#fbdccf',.6);
const add=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
const floor=new T.Mesh(new T.PlaneGeometry(60,40),new T.ShadowMaterial({opacity:.16,color:0x5a2226}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;G.add(floor);sc.add(sun.target);
// Lettres du logo, gonflées
function shape(d,holes){const s=new T.Shape,n=d.match(/[MLCQ]|-?[\d.]+/g);let i=0,c;const k=.01,X=()=>+n[i++]*k-.5,Y=()=>.475-n[i++]*k;
 while(i<n.length){if(/[MLCQ]/.test(n[i]))c=n[i++];if(c=='M')s.moveTo(X(),Y());else if(c=='L')s.lineTo(X(),Y());else if(c=='Q')s.quadraticCurveTo(X(),Y(),X(),Y());else s.bezierCurveTo(X(),Y(),X(),Y(),X(),Y())}
 for(const y of holes){const h=new T.Path;h.setFromPoints([...Array(36)].map((_,q)=>new T.Vector2(Math.cos(-q*Math.PI/18)*.108,.475-y*k+Math.sin(-q*Math.PI/18)*.108)));s.holes.push(h)}return s}
const LET=[['M18 0 L62 0 C86 0 100 12 100 27 C100 39 92 46 82 48 C93 50 100 58 100 70 C100 86 88 95 64 95 L18 95 Q0 95 0 77 L0 18 Q0 0 18 0',[31,62]],
['M18 0 L28 0 Q42 0 42 14 L42 62 Q42 68 47 68 Q52 68 52 62 L52 14 Q52 0 66 0 L80 0 Q95 0 95 16 L95 70 Q95 95 70 95 L25 95 Q0 95 0 70 L0 18 Q0 0 18 0',[]],
['M18 0 L62 0 C88 0 100 14 100 30 C100 42 92 49 82 52 C94 56 100 66 100 78 L100 80 Q100 95 86 95 L66 95 Q52 95 52 80 L52 68 Q52 62 47 62 Q42 62 42 68 L42 80 Q42 95 28 95 L16 95 Q0 95 0 80 L0 18 Q0 0 18 0',[34]],
['M16 0 L34 0 Q42 0 47 8 L56 24 L56 14 Q56 0 70 0 L82 0 Q95 0 95 15 L95 78 Q95 95 80 95 L66 95 Q58 95 54 88 L42 66 L42 80 Q42 95 28 95 L15 95 Q0 95 0 80 L0 16 Q0 0 16 0',[]]].map(([d,h])=>{
 const g=new T.ExtrudeGeometry(shape(d,h),{depth:.24,bevelEnabled:true,bevelThickness:.09,bevelSize:.035,bevelOffset:-.035,bevelSegments:6,curveSegments:14});g.center();const o=add(g,red,W);o.userData={v:0,w:0};return o});
// Bulle OFF
function tex(t,w,h,font,col){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=4;
 const d=()=>{x.clearRect(0,0,w,h);x.fillStyle=col;x.font=font;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h*.54,w*.96);tx.needsUpdate=true;kick()};d();document.fonts?.load(font).then(d,()=>{});return tx}
let need=true;function kick(){need=true}
const bub=new T.Group;W.add(bub);{const s=new T.Shape;s.moveTo(-.5,.42);s.lineTo(.5,.42);s.quadraticCurveTo(.92,.42,.92,0);s.quadraticCurveTo(.92,-.42,.5,-.42);s.lineTo(-.4,-.42);s.lineTo(-.78,-.78);s.lineTo(-.72,-.36);s.quadraticCurveTo(-.92,-.24,-.92,0);s.quadraticCurveTo(-.92,.42,-.5,.42);
 const g=new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelThickness:.07,bevelSize:.05,bevelSegments:5,curveSegments:16});add(g,pink,bub);
 const p=new T.Mesh(new T.PlaneGeometry(1.45,.62),new T.MeshBasicMaterial({map:tex('OFF',512,220,'900 190px Rubik','#984c50'),transparent:true}));p.position.z=.222;bub.add(p)}
// Le bonhomme : mêmes traits que le dessin, en volume
const P=new T.Group;G.add(P);const torso=new T.Group;P.add(torso);
const bs=new T.Shape;{const a=.42,b=.48,h=1.02,r=.15;bs.moveTo(-b+r,0);bs.lineTo(b-r,0);bs.quadraticCurveTo(b,0,b-.01,r);bs.lineTo(a,h-r);bs.quadraticCurveTo(a,h,a-r,h);bs.lineTo(-a+r,h);bs.quadraticCurveTo(-a,h,-a,h-r);bs.lineTo(-b+.01,r);bs.quadraticCurveTo(-b,0,-b+r,0)}
const bg=new T.ExtrudeGeometry(bs,{depth:.16,bevelEnabled:true,bevelThickness:.08,bevelSize:.02,bevelOffset:-.02,bevelSegments:5});bg.translate(0,0,-.08);add(bg,skin,torso);
const pts=bs.getSpacedPoints(70).map(p=>new T.Vector3(p.x,p.y,0));pts.pop();add(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),140,.058,10,true),ink,torso);
const bar=(y,w)=>{const o=add(new T.CapsuleGeometry(.02,w,4,8),ink,torso,0,y,.165);o.rotation.z=Math.PI/2};bar(.7,.76);bar(.33,.82);
{const p=new T.Mesh(new T.PlaneGeometry(.8,.3),new T.MeshBasicMaterial({map:tex('Maurice',512,192,'700 126px Rubik','#43191d'),transparent:true}));p.position.set(0,.515,.172);torso.add(p)}
const head=new T.Group;head.position.y=1.55;torso.add(head);const hr=.58,hz=.3;
add(new T.SphereGeometry(hr,48,32),skin,head).scale.z=hz/hr;add(new T.TorusGeometry(hr,.06,14,72),ink,head).position.z=.05;
const surf=(x,y)=>hz*Math.sqrt(Math.max(0,1-(x*x+y*y)/hr/hr));
const face=new T.Group;head.add(face);
const eyes=[-.2,.2].map(x=>{const o=add(new T.SphereGeometry(.058,18,14),ink,face,x,.09,surf(x,.09)+.005);o.scale.z=.55;return o});
const mouth=add(new T.BufferGeometry,ink,face);let mk=9,ma=9;
function setMouth(c,as=0){if(Math.abs(c-mk)<.012&&Math.abs(as-ma)<.012)return;mk=c;ma=as;const a=[];for(let i=0;i<=12;i++){const u=i/6-1,x=u*.24,y=-.17-c*.13*(1-u*u)+c*.05+as*u*.075;a.push(new T.Vector3(x,y,surf(x,y)+.012))}mouth.geometry.dispose();mouth.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(a),24,.027,8)}
const open=add(new T.SphereGeometry(.09,18,12),ink,face,0,-.2,surf(0,-.2)-.01);open.scale.set(1,.01,.4);
// Sourcils, costumes et confettis
const brows=[-1,1].map(q=>{const g=new T.Group;g.position.set(q*.2,.26,surf(.2,.26)+.02);g.rotation.z=q*.42;face.add(g);add(new T.CapsuleGeometry(.024,.17,4,8),ink,g).rotation.z=Math.PI/2;g.visible=false;return g});
const WEAR={};{const cap=new T.Group;add(new T.SphereGeometry(.63,32,16,0,Math.PI*2,0,Math.PI/2),red,cap).scale.set(1,.72,.62);const br=add(new T.SphereGeometry(.4,28,14),red,cap,0,.02,.42);br.scale.set(1.15,.09,.8);add(new T.SphereGeometry(.06,12,10),red,cap,0,.47,0);cap.position.y=.2;head.add(cap);WEAR.cap=cap;
 const tie=new T.Group,sh=(p)=>{const s=new T.Shape(p.map(a=>new T.Vector2(...a)));return new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:3})};add(sh([[-.09,.1],[.09,.1],[.055,-.03],[-.055,-.03]]),red,tie);add(sh([[-.05,-.04],[.05,-.04],[.1,-.24],[0,-.32],[-.1,-.24]]),red,tie);tie.position.set(0,.93,.2);torso.add(tie);WEAR.tie=tie;
 const mug=new T.Group;add(new T.CylinderGeometry(.17,.15,.32,28),red,mug);add(new T.TorusGeometry(.1,.032,10,24),red,mug,.2,0,0);const cof=add(new T.CylinderGeometry(.145,.145,.02,24),ink,mug,0,.155,0);WEAR.mug=mug;}
{const bk=new T.Group;add(new T.BoxGeometry(.5,.66,.12),mat('#2f6b3b',.7),bk);add(new T.BoxGeometry(.46,.6,.13),skin,bk,.03,0,0);bk.position.y=.2;const g=new T.Group;g.add(bk);WEAR.book=g;const pa=new T.Group,g2=new T.Group;add(new T.BoxGeometry(.52,.7,.02),skin,pa);for(let i=0;i<4;i++)add(new T.BoxGeometry(i==3?.2:.36,.025,.03),ink,pa,i==3?-.08:0,.2-i*.12,0);pa.position.y=.22;g2.add(pa);WEAR.paper=g2}
const hat=new T.Group;{const st=mat('#e9c675',.9);add(new T.SphereGeometry(.5,28,14,0,Math.PI*2,0,Math.PI/2),st,hat).scale.set(1,.72,.75);const b=add(new T.CylinderGeometry(.98,1.02,.05,40),st,hat);b.scale.z=.72;const r=add(new T.CylinderGeometry(.5,.515,.12,32),mat('#2c7738',.7),hat,0,.08,0);r.scale.z=.76;hat.position.set(0,.4,0);hat.rotation.set(-.12,0,.09);hat.scale.setScalar(.001);head.add(hat)}let paille=false;
for(const k in WEAR)WEAR[k].scale.setScalar(.001);let worn='',mad=false;
const dots=[...Array(34)].map((_,i)=>{const o=add(new T.SphereGeometry(.05+.05*(i%4)/3,12,8),i%3?red:pink,G);o.visible=false;o.userData={v:new T.Vector3,l:0};return o});
function limb(par,x,y,L,r){const a=new T.Group;a.position.set(x,y,0);par.add(a);add(new T.CapsuleGeometry(r,L,6,12),ink,a,0,-L/2,0);const b=new T.Group;b.position.y=-L;a.add(b);add(new T.CapsuleGeometry(r,L,6,12),ink,b,0,-L/2,0);return[a,b]}
const AL=limb(torso,-.46,.86,.5,.047),AR=limb(torso,.46,.86,.5,.047),LL=limb(P,-.23,0,.5,.052),LR=limb(P,.23,0,.5,.052);
for(const k of['mug','book','paper']){AR[1].add(WEAR[k]);WEAR[k].position.set(0,-.62,.12)}
for(const a of[AL,AR])for(const z of[-.55,0,.55]){const f=new T.Group;f.position.y=-.5;f.rotation.z=z;a[1].add(f);add(new T.CapsuleGeometry(.03,.13,4,8),ink,f,0,-.1,0)}
const feet=[LL,LR].map((l,i)=>{const g=new T.Group;g.position.y=-.5;l[1].add(g);const f=add(new T.CapsuleGeometry(.055,.17,5,10),ink,g,i?.06:-.06,0,.07);f.rotation.z=Math.PI/2;f.rotation.y=i?-.85:.85;return g});
const cheeks=[-1,1].map(q=>{const m=new T.Mesh(new T.CircleGeometry(.085,24),new T.MeshBasicMaterial({color:new T.Color('#e79a93').convertSRGBToLinear(),transparent:true,opacity:0,depthWrite:false}));m.position.set(q*.33,-.06,surf(.33,.06)+.012);m.rotation.y=q*.55;m.scale.y=.72;face.add(m);return m});
// Poses : a/b épaule/coude, h/k hanche/genou, t penchée, m bouche, s assis
const Z={aL:.32,bL:-.18,aR:.32,bR:-.18,h:.05,k:0,t:0,m:1,s:0,g:0,fz:0};
const PO={rest:{},wave:{aR:2.25,bR:.5,g:1,t:.04},crush:{aL:2.55,bL:.55,aR:2.55,bR:.55,h:.75,k:-1.35,m:-.55},talk:{aL:.75,bL:.95,aR:1.1,bR:1.1,g:.4,m:1},sit:{s:1,aL:.55,bL:-.25,aR:2.3,bR:.45,g:1,m:1.15},
listen:{aL:.32,aR:.55,bR:-1.0,t:-.07,m:.7},think:{aR:1.0,bR:1.75,t:.1,m:.1,fz:.12},hips:{aL:.95,bL:-1.55,aR:.95,bR:-1.55,m:.85},point:{aL:1.5,bL:.25,t:.05,g:.3},mug:{aR:.75,bR:1.5,m:.8,aL:.9,bL:-1.5},explain:{aL:.75,bL:1.05,aR:.75,bR:1.05,m:.9,g:.4},load:{},jump:{aL:1.9,bL:.4,aR:1.9,bR:.4,h:.5,k:-.8,m:1.25},hold:{aL:2.55,bL:.5,aR:2.55,bR:.5,m:1},hang:{aL:2.7,bL:.25,aR:2.7,bR:.25,h:.16,m:1.1},perch:{s:1,aL:.5,bL:-.2,aR:.5,bR:-.2,m:1.1},cheer:{aL:1.5,bL:1.1,aR:1.5,bR:1.1,m:1.25},scratch:{aR:2.1,bR:1.15,t:.14,m:.4,aL:.25},cover:{aL:1.9,bL:2.0,aR:1.9,bR:2.0,m:.9},show:{aR:1.5,bR:.35,aL:.3,m:1},reach:{aL:1.2,bL:.5,aR:1.2,bR:.5,m:.9},balance:{aL:1.35,bL:.1,aR:1.35,bR:.1,m:.7},peek:{aL:1.05,bL:1.75,aR:1.05,bR:1.75,m:.9},waveTop:{s:1,aL:.5,bL:-.2,aR:2.2,bR:.5,g:1,m:1.2},doze:{s:1,aL:.25,aR:.25,t:.32,m:.35,fz:.3}};
const cur={...Z};let want={...Z},slotPose='rest',mode='stage',load=0,talking=false,hopT=-9,look=[0,0],lk=[0,0],w=1,h=1,born=-1,vis=true,sp=0;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>(x=cl(x))*x*(3-2*x);
const bounce=t=>{if(t>=1)return 1;const n=7.5625,d=2.75;return t<1/d?n*t*t:t<2/d?n*(t-=1.5/d)*t+.75:t<2.5/d?n*(t-=2.25/d)*t+.9375:n*(t-=2.625/d)*t+.984375};
const mix=(a,b,t)=>{const o={};for(const k in Z)o[k]=lerp(a[k]??Z[k],b[k]??Z[k],t);return o};
const top=()=>P.position.y+torso.position.y+(1.55+hr+.06)*torso.scale.y;
let nar=false;
// Place de chaque lettre selon la scène d’accueil
const PL=[
(i)=>({p:[(i%2?1.13:-1.13),i<2?3.36:1.13,-.95],r:[0,0,0],s:2.2}),
(i,t)=>{const n=3-i,off=LET[i].userData.q||0,sw=Math.sin(t*.9)*.028*(n+1);return{p:[[.1,-.09,.07,0][i]+sw*(n+1)*.7,top()+(nar?.3+n*.58:.4+n*.79)+off*off*(nar?13:6),0],r:[0,Math.sin(i*2)*.16,[.1,-.07,.08,-.04][i]-sw],s:nar?.6:.82}},
(i,t)=>{const a=i*1.57+t*.22+1.15;return{p:[Math.cos(a)*2.35,2+Math.sin(i*2.1+t*.7)*.35+(i%2?1.05:-.55),Math.sin(a)*.5-1.7],r:[Math.sin(t*.5+i)*.3,a*.35,Math.sin(t*.4+i)*.25],s:.72}},
(i)=>({p:[-2.1+i*1.4,.65,-.15],r:[0,0,0],s:1.36})];
const SP=['wave','crush','talk','sit'];let nS=3,nQ=3;const poseAt=i=>i==1?mix(PO.rest,PO.crush,nQ/4):PO[SP[i]];

// ---------- MAURICE EN LIBERTÉ ----------
// Un seul calque 3D couvre l’écran. A = sa position en pixels (pieds), quand il quitte sa place.
let slot=null,raw=0,px=100,Wx=0,Wy=0,Ws=1,att=true,free=!CALM,hold=false,think=false,typed=-9,now=0,mouse=[-1,-1],headPx=[0,0],squash=0,homeQ=1;
const A={vis:0,vq:0,x:0,y:0,u:36,yaw:0,rot:0,pose:'rest',wk:0,ph:0,on:null,dx:0,gnd:false,par:null};
const ST={x:0,y:0,z:null,yaw:0,wk:0,pose:null};// petites scènes autour du logo
const rnd=(a,b)=>a+Math.random()*(b-a),pickOne=a=>a[Math.floor(Math.random()*a.length)];
const world=(x,y)=>[(x-w/2)/px,2.55-(y-h/2)/px],small=()=>innerWidth<=760;
const uR=()=>small()?26:38,HT=3.3;
const gndY=()=>{const n=document.getElementById('nav');return h-(innerWidth<=680&&n?n.offsetHeight:0)-5};
const headY=()=>70;
const seen=e=>{if(!e?.isConnected)return null;const r=e.getBoundingClientRect();return r.width&&r.height?r:null};
const homeR=()=>{if(mode!='slot')return null;const r=seen(slot);return r&&r.bottom>headY()+60&&r.top<h-60?r:null};
const homeU=r=>{const H=slotPose=='load'?6.35:3.85,W0={load:2.9,explain:3.1,point:3.1}[slotPose]||2.5;return Math.min(r.height/H,r.width/W0)};
const onStage=()=>mode=='stage'&&raw<3.22;
const busy=()=>hold||talking||think||now-typed<3.5;

// Caches : là où il passe « derrière » un élément, on ne le dessine pas, donc on voit l’élément
const cover=[...Array(9)].map(()=>{const m=new T.Mesh(new T.BufferGeometry,new T.MeshBasicMaterial({colorWrite:false}));m.renderOrder=-5;m.visible=false;m.userData={k:''};sc.add(m);return m});
let behind=[];const sink=false;
function covers(){cover.forEach((m,i)=>{const r=behind[i]&&seen(behind[i]);m.visible=!!r;if(!r)return;const z=1.1,f=(13.4-z)/13.4,ex=sink?A.u*3.7:0,W0=r.width/px*f,H0=(r.height+ex)/px*f,k=W0.toFixed(2)+'|'+H0.toFixed(2);
 if(m.userData.k!=k){m.userData.k=k;const q=Math.min(20/px*f,W0/2,H0/2),s=new T.Shape,a=W0/2,b=H0/2;s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.quadraticCurveTo(a,-b,a,-b+q);s.lineTo(a,b-q);s.quadraticCurveTo(a,b,a-q,b);s.lineTo(-a+q,b);s.quadraticCurveTo(-a,b,-a,b-q);s.lineTo(-a,-b+q);s.quadraticCurveTo(-a,-b,-a+q,-b);m.geometry.dispose();m.geometry=new T.ShapeGeometry(s,5)}
 const[x,y]=world(r.left+r.width/2,r.top+(r.height+ex)/2);m.position.set(x*f,2.55+(y-2.55)*f,z)})}

// Objet porté : on déplace le vrai bouton (il reste cliquable) et on le repose
let load3=null;
const carried={el:null,x:0,y:0,r:0};
function carryTo(cx,cy,rot){const c=carried,r=seen(c.el);if(!r)throw'gone';const bx=r.left+r.width/2-c.x,by=r.top+r.height/2-c.y;c.x=cx-bx;c.y=cy-by;c.r=rot;c.el.style.translate=c.x+'px '+c.y+'px';c.el.style.rotate=rot+'rad'}
function release(){const e=carried.el;behind=[];load3=null;A.tick=null;A.up=null;A.par=null;if(!e)return;carried.el=null;e.style.transition='translate .35s cubic-bezier(.3,1.4,.5,1),rotate .35s';e.style.translate='0px 0px';e.style.rotate='0rad';setTimeout(()=>{if(carried.el!==e)for(const k of['transition','translate','rotate'])e.style[k]=''},380)}

// Visage : bouche, joues, regard, paupières, sourcils
const FX={normal:{},content:{m:1.2,lid:.75},ravi:{m:1.4,lid:.32,bl:.45},gene:{m:.5,as:.75,bl:1,ex:.055,ey:-.035,br:.55,lid:.85},surpris:{m:0,o:.62,lid:1.4,br:.9},malin:{m:.85,as:.55,lid:.5,ex:.06,br:-.15},souffle:{m:.05,bl:.75,lid:1.12,br:.35},doute:{m:.05,as:.55,br:.5,ex:-.05,ey:.03},fier:{m:1.1,lid:.4,ey:.02},dodo:{m:.35,lid:.08},clin:{m:1.15,wk:1,as:.35}};
const F0={m:null,as:0,o:0,bl:0,ex:0,ey:0,lid:1,br:0,wk:0},fc={...F0,m:1};let fx='normal',idleFx=['normal',0];
const face1=n=>{fx=n};
// Gestes de base : il marche, il grimpe à l’échelle, il ne saute jamais
const clearA=()=>{A.on=null;A.wk=0;A.rot=0;A.gnd=false;A.par=null;A.lean=0};
function*wait(s,pose){if(pose)A.pose=ST.pose=pose;let e=0;while(e<s){e+=yield}}
// Un seul moteur de marche : départ et arrêt en douceur, pas calés sur la vitesse
function*stride(get,set,to,speed,o={}){let v=0;const X=()=>typeof to=='function'?to():to;while(1){const dt=yield,d=X()-get(),ad=Math.abs(d);if(ad<.5*(o.eps||1))break;const lim=Math.min(speed,Math.sqrt(2*speed*2.2*ad)+speed*.06);v+=cl(lim-v,-speed*3*dt,speed*1.8*dt);const st=Math.min(ad,v*dt);set(get()+Math.sign(d)*st,Math.sign(d),st,v/speed)}}
const step=(o,u,dir,st,k)=>{o.yaw=dir*1.02;o.wk=cl(k*1.25);A.ph+=st/u*3.15;};
function*walkG(tx,v=1){A.on=null;A.gnd=true;const keep=A.pose;yield*stride(()=>A.x,(x,d,st,k)=>{A.x=x;A.y=gndY();step(A,A.u,d,st,k)},tx,A.u*1.75*v);A.wk=0;A.yaw=0;A.pose=keep;yield*wait(.25)}
function*pace(dx){if(!A.on)return;yield*stride(()=>A.dx,(x,d,st,k)=>{A.dx=x;step(A,A.u,d,st,k)},dx,A.u*1.35);A.wk=0;A.yaw=0;yield*wait(.25)}
// Échelle : elle se déplie, il monte barreau par barreau, elle se replie
const lad={g:new T.Group,x:0,h:0,want:0,on:false,xf:null};sc.add(lad.g);const rails=[-1,1].map(()=>add(new T.CylinderGeometry(.045,.045,1,10),red,lad.g)),rungs=[...Array(60)].map(()=>{const o=add(new T.CylinderGeometry(.034,.034,.62,8),red,lad.g);o.rotation.z=Math.PI/2;return o});
function drawLadder(dt){lad.h=lerp(lad.h,lad.want,1-Math.exp(-dt*3.2));lad.g.visible=lad.h>3;if(!lad.g.visible)return;const k=A.u/px,H=lad.h/A.u;if(lad.xf)try{lad.x=lad.xf()}catch(e){}const[x,y]=world(lad.x,gndY());lad.g.position.set(x,y,-.32*k);lad.g.scale.setScalar(k);rails.forEach((o,i)=>{o.position.set(i?.33:-.33,H/2,0);o.scale.y=H});rungs.forEach((o,i)=>{o.visible=i*.42+.3<H;o.position.y=i*.42+.3})}
function*ladder(xf,hf){lad.xf=null;yield*walkG(xf());A.pose='reach';face1('doute');lad.xf=xf;lad.x=xf();lad.want=hf();yield*wait(1.3);face1('content');A.pose='rest'}
function*climbTo(yf){A.gnd=false;let v=0;A.pose='rest';while(1){const dt=yield,d=yf()-A.y,ad=Math.abs(d);if(ad<1)break;const sp=A.u*1.55,lim=Math.min(sp,ad*2.2+6);v+=cl(lim-v,-sp*3*dt,sp*2*dt);const st=Math.min(ad,v*dt);A.y+=Math.sign(d)*st;A.x=lad.xf?lad.xf():A.x;A.cl=(A.cl||0)+st/A.u*3.6;const c=Math.sin(A.cl);A.par={aL:2.35+c*.4,bL:.5-c*.35,aR:2.35-c*.4,bR:.5+c*.35,h:.3,k:-.55,lift:c,...(A.up||{})}}A.par=null}
function*downLadder(){yield*climbTo(gndY);A.gnd=true;lad.want=0;yield*wait(.7)}

// Ce qu’il voit sur la page
const near=e=>{const r=seen(e);return!r||(mouse[0]>=0&&mouse[0]>r.left-50&&mouse[0]<r.right+50&&mouse[1]>r.top-50&&mouse[1]<r.bottom+50)||e.contains(document.activeElement)};
function spots(sel,o={}){const u=uR();return[...document.querySelectorAll(sel)].filter(e=>{if(e.closest('#bar,dialog,#tour,#drum,.hits,[hidden]'))return false;if(e.checkVisibility&&!e.checkVisibility({visibilityProperty:true,opacityProperty:true}))return false;const r=seen(e);if(!r||r.width<(o.w||44))return false;const lg=e.closest('.log');if(lg){const q=lg.getBoundingClientRect();if(r.top<q.top||r.bottom>q.bottom)return false}
 return r.top>Math.max(headY()+u*(o.room??3),h*.2)&&r.top<gndY()-u*1.2&&r.left>-5&&r.right<w+5&&(!o.whole||r.bottom<gndY()+4)&&!near(e)})}
const LEDGE='main .btn:not(:disabled),main .key,.say,.note,.m,main .ask,main .field,details,#after,main h2,.bars,#phone,.src,.seg';
const at=(el,f)=>()=>{const r=seen(el);if(!r)throw'gone';return r.left+r.width*f},topOf=el=>()=>{const r=seen(el);if(!r)throw'gone';return r.top+1};
// préfère ce qui est bas et proche : moins d’échelle, moins d’attente
const choose=L=>L.map(e=>[Math.random()*(gndY()-seen(e).top+120)+Math.abs(seen(e).left+seen(e).width/2-A.x)*.25,e]).sort((a,b)=>a[0]-b[0])[0]?.[1];
const ACTS={
// monte, se promène dessus, s’assoit, redescend
*perch(){const el=choose(spots(LEDGE,{w:70}));if(!el)return false;const f=rnd(.12,.3),g=Math.random()<.5?f:1-f,X=at(el,g),W0=seen(el).width;yield*ladder(X,()=>gndY()-topOf(el)()+A.u*.5);yield*climbTo(topOf(el));A.on=el;A.dx=W0*g;face1('fier');yield*wait(.9);
 if(W0>130)yield*pace(W0*(1-g));A.pose='perch';face1('content');yield*wait(rnd(3,4.5));if(Math.random()<.45){A.pose='doze';face1('dodo');yield*wait(rnd(3,5));face1('surpris');A.pose='perch';yield*wait(.8);face1('gene');yield*wait(1.6)}else{A.pose='wave';face1(pickOne(['clin','ravi']));yield*wait(2)}
 A.pose='rest';face1('normal');yield*wait(.5);yield*pace(W0*g);A.on=null;yield*downLadder()},
// se cache derrière… et ça se voit
*hide(){const el=choose(spots(LEDGE,{w:80}));if(!el)return false;const X=at(el,rnd(.25,.75));yield*walkG(X());face1('malin');for(const y of[-.55,.55,0]){A.yaw=y;yield*wait(.55)}behind=[el];yield*ladder(X,()=>gndY()-topOf(el)()-A.u*.6);face1('malin');const T0=topOf(el);
 yield*climbTo(()=>T0()+A.u*2.42);A.pose='peek';for(const e of['malin','souffle','malin']){face1(e);yield*wait(1.3)}
 face1('surpris');yield*wait(1);face1('gene');yield*wait(1.2);A.par={aL:.4};yield*climbTo(()=>T0()+A.u*2.86);A.pose='peek';face1('souffle');yield*wait(2);yield*climbTo(()=>T0()+A.u*1.75);A.pose='wave';face1('gene');yield*wait(2.2);face1('ravi');yield*wait(1);A.pose='rest';yield*climbTo(gndY);behind=[];lad.want=0;A.gnd=true;yield*wait(.7);face1('normal')},
*carry(){const L=spots('main .btn:not(:disabled),main .chip,#today .sug button,.tile',{room:1.2,whole:1}).filter(e=>seen(e).width<(small()?210:300)&&!e.closest('.ask'));const el=choose(L);if(!el)return false;yield*borrow(el,false)},
*letter(){const H=choose(spots('main h1,main h2',{room:.2}));if(!H)return false;if(!H.querySelector('i'))split(H);const L=[...H.querySelectorAll('i')].filter(e=>/[a-zà-ÿ]/i.test(e.textContent)&&seen(e));if(!L.length)return false;yield*borrow(pickOne(L),true)},
// s’en va en saluant, revient plus tard
*away(){const L=A.x<w/2;A.pose='wave';face1('ravi');yield*wait(2);A.pose='rest';face1('normal');yield*walkG(L?-60:w+60);yield*wait(rnd(2,4));const s=Math.random()<.5;A.x=s?-60:w+60;
 // d’abord juste la tête qui dépasse
 yield*walkG(s?A.u*.25:w-A.u*.25,.6);A.yaw=0;face1('gene');yield*wait(1.8);face1('content');yield*walkG(rnd(.25,.75)*w);A.pose='wave';yield*wait(1.8);A.pose='rest'},
*stroll(){yield*walkG(rnd(.1,.9)*w);const k=Math.random();if(k<.4){A.yaw=-.5;face1('doute');yield*wait(1.2);A.yaw=.5;yield*wait(1.2);A.yaw=0;face1('content');yield*wait(1)}else if(k<.7){A.pose='scratch';face1('doute');yield*wait(2.2);A.pose='rest'}else{A.pose='wave';face1('clin');yield*wait(2);A.pose='rest'}face1('normal')},
*visit(){if(mouse[0]<0||now-moved>25)return false;yield*walkG(cl(mouse[0],50,w-50));face1('ravi');A.pose='wave';yield*wait(2.2);A.pose='rest';face1('gene');yield*wait(1.4);face1('normal')}};
// Emprunter un bouton ou une lettre, jouer avec, le remettre
function*borrow(el,letter){const r0=seen(el);if(!r0||near(el))return false;const u=uR(),hh=r0.height/2,rise=3.32*u,cx=()=>{const r=seen(el);if(!r)throw'gone';return r.left+r.width/2-carried.x},bot=()=>{const r=seen(el);if(!r)throw'gone';return r.bottom-carried.y},Y=()=>Math.min(gndY(),bot()+rise*.98),needL=()=>gndY()-Y()>8;
 const hold=(dx=0,dy=0,rot=0)=>carryTo(A.x+dx,A.y-rise-hh-dy,rot);
 if(needL()){yield*ladder(cx,()=>gndY()-Y()+u*1.3);yield*climbTo(Y)}else yield*walkG(cx());
 A.pose='hold';face1('malin');yield*wait(1);if(near(el)){A.pose='rest';if(lad.want)yield*downLadder();return}
 carried.el=el;carried.x=carried.y=carried.r=0;el.style.transition='none';const X0=r0.left+r0.width/2,Y0=r0.top+hh;let e=0;while(e<.8){e+=yield;const k=sm(e/.8);carryTo(lerp(X0,A.x,k),lerp(Y0,A.y-rise-hh-3,k),0)}
 A.up={aL:2.5,bL:.5,aR:2.5,bR:.5};A.tick=()=>hold(0,3,Math.sin(A.ph)*.02*A.wk);
 if(needL()){const g=climbTo(gndY);yield*g;A.gnd=true;lad.want=0;yield*wait(.4)}A.pose='hold';face1('ravi');
 const sd=A.x>w*.55?-1:1;yield*walkG(cl(A.x+sd*rnd(110,small()?130:300),70,w-70),.85);A.pose='hold';
 // position libre autour de lui, en glissant doucement
 let ox=0,oy=3,or=0,tx=0,ty=3,tr=0;A.tick=dt=>{const k=1-Math.exp(-dt*3.2);ox=lerp(ox,tx,k);oy=lerp(oy,ty,k);or=lerp(or,tr,k);hold(ox,oy,or+Math.sin(A.ph)*.02*A.wk)};
 if(!letter){// « on ne me voit pas » : le bouton devant la figure
  behind=[el];A.pose='cover';face1('malin');ty=-(1.02*u+hh);yield*wait(2.6);face1('souffle');yield*wait(1.6);tx=sd*Math.min(r0.width*.5+u*.08,u*4);face1('malin');yield*wait(1.7);face1('surpris');yield*wait(.9);face1('gene');yield*wait(1.8);tx=0;ty=3;A.pose='hold';yield*wait(1.3);behind=[];face1('ravi');yield*wait(.6)
 }else{// la lettre dans la main, puis en chapeau
  A.pose='show';tx=u*1.0;ty=-1.2*u;face1('doute');yield*wait(2.2);tr=.35;yield*wait(1.1);tr=-.35;yield*wait(1.1);tr=0;face1('ravi');tx=0;ty=0;A.pose='balance';yield*wait(1.6);yield*walkG(cl(A.x-sd*70,60,w-60),.6);A.pose='balance';face1('fier');yield*wait(1.4)}
 A.pose='hold';tx=0;ty=3;tr=0;yield*wait(.8);A.up={aL:2.5,bL:.5,aR:2.5,bR:.5};yield*walkG(cx(),.85);A.pose='hold';
 if(needL()){lad.xf=cx;lad.x=cx();lad.want=gndY()-Y()+u*1.3;yield*wait(1.2);yield*climbTo(Y);A.pose='hold'}
 A.tick=null;e=0;const c=carried,x0=c.x,y0=c.y;while(e<.9){e+=yield;const k=sm(e/.9);c.x=x0*(1-k);c.y=y0*(1-k);c.el.style.translate=c.x+'px '+c.y+'px';c.el.style.rotate='0rad'}
 const E=c.el;c.el=null;for(const k of['transition','translate','rotate'])E.style[k]='';A.up=null;face1('fier');yield*wait(1.2);A.pose='rest';if(lad.want)yield*downLadder();face1('normal')}

// Autour du logo géant, sur l’écran d’accueil : mêmes règles, il marche et il grimpe
const LOGO={
*over(){yield*sWalk(2.62,.5);yield*sWalk(2.5,-.2);yield*sClimb(2.7);face1('fier');ST.pose='sitTop';yield*sSlide(1.45,4.4,-.55);yield*wait(3.6);ST.pose='waveTop';face1('ravi');yield*wait(2.2);ST.pose='sitTop';face1('normal');yield*wait(1);ST.pose='rest';yield*sSlide(2.5,2.7,-.2);yield*sClimb(0);yield*sWalk(0,.75)},
*around(){face1('malin');yield*sWalk(2.68,.75);yield*sWalk(2.68,-2.4);yield*sWalk(.2,-2.4);yield*sClimb(2.35);ST.pose='peek';for(const e of['malin','souffle','surpris','gene']){face1(e);yield*wait(1.3)}ST.pose='wave';yield*wait(2);yield*sClimb(0);yield*sWalk(-2.95,-2.4);yield*sWalk(-2.95,.75);face1('content');yield*sWalk(0,.75)},
*steal(){const i=pickOne([1,2,3]),x=i%2?1.13:-1.13;yield*sWalk(x,1.1);ST.pose='hold';load3=i;face1('malin');yield*wait(1.5);yield*sWalk(x>0?2.6:-2.6,1.1);ST.yaw=0;face1('ravi');yield*wait(1.2);yield*sWalk(-x*.9,1.1);face1('surpris');yield*wait(.9);face1('gene');yield*wait(1.4);yield*sWalk(x,1.1);load3=null;yield*wait(1.2);ST.pose='rest';face1('normal');yield*sWalk(0,.75)}};
function*sWalk(x,z=.75,v=1){const hd=ST.pose=='hold';ST.z??=.75;if(!hd)ST.pose='rest';const x0=ST.x,z0=ST.z,L=Math.hypot(x-x0,z-z0);if(L<.03)return;let q=0;const a=Math.atan2(x-x0,z-z0),ya=cl(a,-2.6,2.6);yield*stride(()=>q,(n,d,st,k)=>{q=n;ST.x=lerp(x0,x,q/L);ST.z=lerp(z0,z,q/L);ST.yaw=ya;ST.wk=cl(k*1.25);A.ph+=st*3.15},L,1.5*v,{eps:.04});ST.x=x;ST.z=z;ST.wk=0;ST.yaw=0;yield*wait(.25)}
function*sClimb(y){let c=0;ST.pose='rest';while(Math.abs(y-ST.y)>.02){const dt=yield,d=y-ST.y,st=Math.min(Math.abs(d),1.25*dt);ST.y+=Math.sign(d)*st;c+=st*3.6;const k=Math.sin(c);ST.par={aL:2.35+k*.4,bL:.5-k*.35,aR:2.35-k*.4,bR:.5+k*.35,h:.3,k:-.55};ST.lift=k}ST.y=y;ST.par=null;ST.lift=0;yield*wait(.4)}
function*sSlide(x,y,z){const a=[ST.x,ST.y,ST.z??.75];let e=0;while(e<1.5){e+=yield;const k=sm(e/1.5);ST.x=lerp(a[0],x,k);ST.y=lerp(a[1],y,k);ST.z=lerp(a[2],z,k)}}
const resetST=()=>{ST.x=ST.y=ST.yaw=ST.wk=ST.lift=0;ST.z=null;ST.pose=ST.par=null;load3=null};

// Son emploi du temps : il sort par le bord de l’écran en grand, et revient se promener en petit
const edge=()=>{const r=homeR(),u=homeU(r),c=r.left+r.width/2;return c<w/2-1||small()&&Math.random()<.5?-(c/u+1.6):(w-c)/u+1.6};
let place1=false;
function*comeHome(v){A.vis=0;att=true;clearA();resetST();ST.x=edge();yield*sWalk(0,0,v);ST.z=null;ST.pose=null}
function*enter(){att=false;clearA();A.vis=1;A.u=uR();const L=Math.random()<.5;A.x=L?-50:w+50;A.y=gndY();A.pose='rest';yield*walkG(L?rnd(.12,.4)*w:rnd(.6,.88)*w)}
function*leave(){yield*walkG(A.x<w/2?-60:w+60);A.vis=0}
function*life(){let last='';face1('normal');
 if(onStage()){att=true;clearA();resetST();yield*wait(6);while(1){while(raw>.1||!free||busy())yield;const k=pickOne(Object.keys(LOGO).filter(x=>x!=last));last=k;yield*LOGO[k]();resetST();face1('normal');yield*wait(rnd(6,10))}}
 if(homeR()){if(!place1||!att||ST.x)yield*comeHome(place1?1.9:1.7);place1=true;resetST();ST.pose='wave';face1('content');yield*wait(1.8);ST.pose=null;face1('normal');yield*wait(rnd(7,11))}else{place1=false;yield*wait(.8);if(free)yield*enter()}
 while(1){while(busy()||!free){if(homeR()&&!att){yield*comeHome(1.9)}yield}
  const hs=homeR();if(att&&hs){const X=edge();resetST();ST.pose='wave';face1('clin');yield*wait(1.6);face1('normal');yield*sWalk(X,0);yield*wait(.6)}if(att||!A.vis)yield*enter();
  for(let i=0,n=hs?2:99;i<n&&!busy()&&free;i++){const w8={perch:3,hide:3.4,carry:3.2,letter:2.6,away:1.1,stroll:1.6,visit:1.1},k=Object.keys(w8).filter(x=>x!=last).map(x=>[Math.random()**(1/w8[x]),x]).sort((a,b)=>b[0]-a[0])[0][1];last=k;
   try{const ok=yield*ACTS[k]();if(ok===false)yield}catch(e){if(e!=='gone')throw e;release();lad.want=0;A.vis=0;yield*wait(1.2);yield*enter()}yield*wait(rnd(.6,1.6))}
  if(homeR()){if(!busy())yield*leave();yield*comeHome(busy()?1.9:1.2);place1=true;yield*wait(rnd(8,14))}else if(!free){yield*leave()}}}
let gen=null,wasStage=true,moved=-99;
function restart(){release();lad.want=0;A.vis=0;resetST();gen=life()}
function brain(dt){if(CALM){att=true;return}const s=onStage();if(!gen||s!=wasStage){wasStage=s;restart()}
 try{if(A.on&&!att){const r=seen(A.on),y=r&&r.top;if(!r||y<headY()-8||y>h+30)gen.throw('gone')}
  if(carried.el&&near(carried.el)&&now-moved<.4)gen.throw('gone');gen.next(dt);if(carried.el&&A.tick)A.tick(dt)}catch(e){release();gen=null;if(e!=='gone')console.error(e)}
 if(A.on&&!att){const r=seen(A.on);if(r){A.dx=cl(A.dx,6,Math.max(6,r.width-6));A.x=r.left+A.dx;A.y=r.top+1}}}

function place(){if(mode=='stage'){W.scale.setScalar(Ws);W.position.set(Wx,Wy+Math.max(0,raw-3)*7.68,0)}else{const r=homeR();W.visible=!!r;if(r){const u=homeU(r),[x,y]=world(r.left+r.width/2,r.bottom-.12*u);W.scale.setScalar(u/px);W.position.set(x,y,0)}}if(mode=='stage')W.visible=raw<4.2}
let hs=null;
function frame(t,dt){now=t;if(hs){hs.frame(t,dt);return}place();brain(dt);
 let kk=CALM?1:1-Math.exp(-dt*11);
 if(att){G.position.copy(W.position);G.scale.copy(W.scale);G.visible=W.visible}else{const[x,y]=world(A.x,A.y);G.position.set(x,y,0);A.vq=lerp(A.vq,A.vis,1-Math.exp(-dt*7));G.scale.setScalar(Math.max(.001,A.u/px*A.vq));G.visible=A.vq>.02}if(att)A.vq=0;drawLadder(dt);
 floor.visible=att?!(ST.y>.1||ST.z<-.5):A.gnd;floor.material.opacity=att?.16:.13;
 sun.target.position.copy(G.position);sun.position.set(G.position.x-4,G.position.y+9,8);covers();
 homeQ=lerp(homeQ,att&&Math.abs(ST.x)<.12?1:0,CALM?1:1-Math.exp(-dt*9));
 if(mode=='stage'){
  const i=Math.min(3,Math.floor(sp)),e=sm((sp-i-.22)/.56),j=Math.min(3,i+1);
  nQ+=(nS-nQ)*Math.min(1,dt*6);LET.forEach((o,n)=>{const u=o.userData;u.q=lerp(u.q??0,3-n<nS?0:1,CALM?1:1-Math.exp(-dt*6))});
  if(att){want=mix(poseAt(i),poseAt(j),e);if(ST.pose)want={...Z,...PO[ST.pose=='sitTop'?'perch':ST.pose],...ST.par};if(raw>.14&&(ST.pose||ST.x||ST.y||ST.z!=null)&&onStage()){resetST();gen=null;wasStage=null}}else want={...Z,...PO[A.pose],...A.par};
  Object.assign(cur,mix(cur,want,kk));body(t);
  LET.forEach((o,n)=>{const q=sm((sp-i-.14-n*.05)/.56),a=PL[i](n,t),b=PL[j](n,t),arc=Math.sin(q*Math.PI);
   o.visible=true;o.position.set(...a.p.map((v,z)=>lerp(v,b.p[z],q)));o.rotation.set(...a.r.map((v,z)=>lerp(v,b.r[z],q)));o.rotation.y+=arc*(n%2?.7:-.7);o.position.z-=arc*.5;o.scale.setScalar(lerp(a.s,b.s,q));
   const u=o.userData;u.w+=(-u.v*90-u.w*7)*dt;u.v+=u.w*dt;o.rotation.z+=u.v;u.hq=lerp(u.hq||0,load3===n?1:0,1-Math.exp(-dt*7));if(u.hq>.004){const k=u.hq;o.position.lerp(new T.Vector3(ST.x,(1.05+1.55+.62)+.62,ST.z??.75),k);o.scale.setScalar(lerp(o.scale.x,1.15,k));o.rotation.z+=Math.sin(t*6)*.1*k}
   if(born>=0&&sp<.3){const b0=bounce(cl((t-born-n*.13)/.95));o.position.y+=(1-b0)*7}});
  const bo=sm((sp-1.45)/.35)*(1-sm((sp-2.2)/.35));bub.visible=bo>.01;bub.scale.setScalar(Math.max(.001,bo*1.05));bub.position.set(1.42,3.35+Math.sin(t*1.4)*.05,.5);bub.rotation.z=.05+Math.sin(t)*.03;
 }else{
  bub.visible=false;const pn=think?'think':slotPose;want={...Z,...PO[pn]};
  if(ST.pose&&att)want={...Z,...PO[ST.pose]};else if(pn=='load'){const q=load/100;want=mix(PO.rest,PO.crush,sm((q-.12)/.8));want.m=lerp(1.05,-.7,sm(q))}
  if(!att)want={...Z,...PO[A.pose],...A.par};
  else if(talking)want={...want,...PO.talk,g:.5};else if(!CALM&&['listen','explain','load'].includes(pn)&&load<40&&t%23<1.8)want={...want,...PO.wave};if(mad&&!talking)want.m=-.55;Object.assign(cur,mix(cur,want,kk));body(t);
  LET.forEach((o,n)=>{if(slotPose!='load'||!W.visible){o.visible=false;return}const l=3-n,on=load>=[8,30,55,80][l],u=o.userData;u.d=lerp(u.d??1,on?0:1,CALM?1:1-Math.exp(-dt*7));o.visible=u.d<.97;const sw=Math.sin(t*.9)*.016*(l+1)*load/100*homeQ,hm=att&&Math.abs(ST.x)<.12,base=hm?top():0;u.b=hm&&homeQ>.985?base:lerp(u.b??base,base,1-Math.exp(-dt*4));
   o.scale.setScalar(.78);o.position.set([.08,-.07,.05,0][n]+sw*(l+1),u.b+.38+l*.75+u.d*u.d*5,0);o.rotation.set(0,Math.sin(n*2)*.16,[.08,-.06,.07,-.03][n]-sw)})
 }
 extras(dt,t);for(const o of LET){const u=o.userData;if(u.j!=null){const a=(t-u.j)/.55;if(a>0&&a<1){o.position.y+=Math.sin(a*Math.PI)*.6;o.rotation.y+=a*Math.PI*2}}}
 core.decor?.(t,dt,{on:mode=='stage'&&raw<4.2,sp,poids:nQ,souris:CALM?null:mouse,px,w,h,nar});
 R.render(sc,cam)}
function extras(dt,t){const q=CALM?1:1-Math.exp(-dt*12);hat.scale.setScalar(Math.max(.001,lerp(hat.scale.x,paille&&worn!='cap'?1:0,q)));hat.visible=hat.scale.x>.02;for(const k in WEAR){const o=WEAR[k];o.scale.setScalar(Math.max(.001,lerp(o.scale.x,worn==k?1:0,q)));o.visible=o.scale.x>.02}for(const k of['mug','book','paper'])WEAR[k].rotation.z=-(AR[0].rotation.z+AR[1].rotation.z+torso.rotation.z);
 for(const o of dots){const u=o.userData;if(u.l<=0)continue;u.l-=dt*.75;u.v.y-=9*dt;o.position.addScaledVector(u.v,dt);if(o.position.y<.07&&(att||A.gnd)){o.position.y=.07;u.v.y*=-.45;u.v.x*=.7;u.v.z*=.7}o.scale.setScalar(Math.max(.001,Math.min(1,u.l*3)));o.visible=u.l>0}}
let bt=0;
function body(t){const dt=cl(t-bt,.001,.05);bt=t;const c=cur,b=CALM?0:Math.sin(t*1.5)*.01,fr=!att,S=fr?A:ST,wv=CALM?0:Math.sin(t*4.2)*.26*c.g,wk=S.wk||0,ph=A.ph;
 // marche : la jambe qui avance plie le genou, l’autre pousse ; le bassin suit le pied posé
 const leg1=q=>{const th=Math.sin(q)*.5*wk,kn=(.1+.95*Math.max(0,Math.cos(q)))*wk;return[th,kn]},[tl,kl]=leg1(ph),[tr,kr]=leg1(ph+Math.PI);
 const lf=(fr?A.par?.lift:ST.lift)||0,st=1-c.s,sg=CALM?0:Math.sin(t*1.5)*.16*c.s;
 // au repos : il change d’appui et tapote parfois du pied
 const idle=CALM||wk>.05||c.s>.1||Math.abs(c.h)>.25?0:1,sh=Math.sin(t*.55)*idle,tap=idle&&t%17<2.4?Math.max(0,Math.sin(t*5))*.34:0;
 LL[0].rotation.set(-1.45*c.s-tl,0,-(c.h+Math.max(0,lf)*.5+Math.max(0,sh)*.05)*st-.08*c.s);LR[0].rotation.set(-1.45*c.s-tr,0,(c.h+Math.max(0,-lf)*.5+Math.max(0,-sh)*.05)*st+.08*c.s);
 LL[1].rotation.set(1.4*c.s+sg+kl,0,-(c.k-Math.max(0,lf)*.6)*st);LR[1].rotation.set(1.4*c.s-sg+kr,0,(c.k-Math.max(0,-lf)*.6)*st);
 feet[0].rotation.x=(tl-kl)*.75;feet[1].rotation.x=(tr-kr)*.75-tap;
 const free1=c.aL<1&&c.aR<1?1:.25;AL[0].rotation.set(tl*.85*free1,0,-c.aL);AL[1].rotation.set(-.32*wk*free1,0,-c.bL);AR[0].rotation.set(tr*.85*free1,0,c.aR);AR[1].rotation.set(-.32*wk*free1,0,c.bR+wv);
 const len=(a,k)=>.5*Math.cos(a)+.5*Math.cos(k-a),leg=wk>.01?Math.max(len(tl,kl),len(tr,kr))+.05:.5*Math.cos(c.h)+.5*Math.cos(c.h+c.k)+.05,seat=fr||/Top/.test(ST.pose)?.1:1.36;
 const sx=fr?0:ST.x,sy=fr?0:ST.y,sz=fr?0:mode=='stage'?(ST.z??lerp(.75,.12,sm(sp-.2>0?(sp-.2)*2:0))):(ST.z||0);
 P.position.set(sx+sh*.035,lerp(leg,seat,c.s)+sy,sz);P.rotation.y=lerp(P.rotation.y,S.yaw,1-Math.exp(-dt*5));P.rotation.z=fr?A.rot:0;
 torso.rotation.set(.05*wk,Math.sin(ph)*.1*wk,c.t*.4-sh*.025+Math.sin(ph)*.025*wk);torso.scale.y=1-.07*cl(c.h)+b;
 const v=new T.Vector3;head.getWorldPosition(v);headPx=[v.x*px+w/2,h/2-(v.y-2.55)*px];
 look=now-moved<8||!fr?[cl((mouse[0]-headPx[0])/w*2.4,-1,1),cl((headPx[1]-mouse[1])/h*2,-1,1)]:[0,0];if(mouse[0]<0||wk>.3)look=[0,0];if(hs)look=wk>.3?[0,0]:hs.look;
 for(let i=0;i<2;i++)lk[i]+=(look[i]-lk[i])*(1-Math.exp(-dt*3.5));
 const dz=S.pose=='doze';head.rotation.set(-lk[1]*.2+(dz?.32:0)+Math.sin(ph*2)*.02*wk,lk[0]*.45-P.rotation.y*.42*(Math.abs(P.rotation.y)<1.3?1:0),-c.t+sh*.03);
 // visage
 if(!CALM&&t>idleFx[1])idleFx=t>idleFx[1]+.1&&idleFx[0]=='normal'?[pickOne(['content','clin','doute','fier','malin']),t+rnd(1.2,2.2)]:['normal',t+rnd(4,8)];
 const ex={...F0,...FX[mad||talking?'normal':fx=='normal'?idleFx[0]:fx]},kf=1-Math.exp(-dt*6);for(const k in F0)if(k!='m')fc[k]=lerp(fc[k],ex[k],kf);const mt=ex.m!=null&&(fx!='normal'||idleFx[0]!='normal')&&c.m>-.2&&!mad?ex.m:c.m;fc.m=lerp(fc.m,mt,kf);
 face.position.set(lk[0]*.035,lk[1]*.03,0);const bl=CALM?1:(t%5.1<.14?.08:1);
 eyes.forEach((e,i)=>{e.position.set((i?.2:-.2)+fc.ex,.09+fc.ey,surf((i?.2:-.2)+fc.ex,.09+fc.ey)+.005);const o=Math.min(bl,1)*fc.lid*(i&&fc.wk>.05?1-fc.wk*.92:1);e.scale.set(1+Math.max(0,fc.lid-1)*.6,Math.max(.07,o),.55)});
 cheeks.forEach(m=>{m.material.opacity=fc.bl*.62;m.visible=fc.bl>.02});brows.forEach((g,i)=>{const q=i?1:-1,on=mad||Math.abs(fc.br)>.08;g.visible=on;g.rotation.z=mad?q*.42:-q*fc.br*.32;g.position.y=mad?.26:.27+fc.br*.05});
 const o=talking&&!CALM?.18+.3*Math.abs(Math.sin(t*6.3)*Math.sin(t*2.9)):fc.o;open.scale.set(talking?1:.8,.01+o*.95,.4);open.visible=o>.05;mouth.visible=fc.o<.25||talking;setMouth(fc.m,fc.as)}
function burst(n=34){if(CALM)return;dots.slice(0,n).forEach(o=>{const a=Math.random()*6.28,u=1.6+Math.random()*2.6;o.position.copy(P.position).add(new T.Vector3(0,1.4,.3));o.userData.v.set(Math.cos(a)*u,2.5+Math.random()*3.5,Math.sin(a)*u*.7+1);o.userData.l=1;o.visible=true})}
function size(){w=document.documentElement.clientWidth;h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,small()?1.6:1.75));R.setSize(w,h,false);cam.aspect=w/h;px=h/7.68;cam.position.set(0,2.55,13.4);cam.lookAt(0,2.55,0);cam.updateProjectionMatrix();
 const vw=w/px;nar=small();if(nar){Ws=Math.min(.53,vw/5.6);Wx=0;Wy=2.55-3.84+(innerWidth<=680?.9:.42)}else{Ws=Math.min(.9,vw/11.6);Wx=vw*.235;Wy=2.55-3.84+.72*Ws+(1-Ws)*1.4}need=true}
let last=0;
function loop(ms){requestAnimationFrame(loop);if(self.__hold||document.hidden)return;const t=ms/1000,dt=Math.min(.05,t-last);if(CALM&&!need)return;last=t;need=false;if(born==-1)born=t+.15;frame(t,dt)}
addEventListener('resize',()=>{size();hs?.size()});
addEventListener('scroll',()=>{need=true},{passive:true});
addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;mouse=[e.clientX,e.clientY];moved=now;if(CALM)need=true;
 if(mode=='stage'&&raw<3)for(const o of LET){const v=o.position.clone().applyMatrix4(W.matrixWorld).project(cam),dx=(v.x+1)/2*w-e.clientX,dy=(1-v.y)/2*h-e.clientY;if(Math.hypot(dx,dy)<h*.13*o.scale.x*W.scale.x/1.4)o.userData.w+=cl(e.movementX,-12,12)*-.012}},{passive:true});
addEventListener('pointerdown',e=>{if(carried.el&&gen){try{gen.throw('gone')}catch(x){release();gen=null}}},{capture:true,passive:true});
document.addEventListener('input',()=>{typed=now},true);
const rc=new T.Raycaster;document.addEventListener('click',e=>{if(hs||e.target.closest('button,a,input,textarea,summary,dialog,label'))return;rc.setFromCamera({x:e.clientX/w*2-1,y:1-e.clientY/h*2},cam);const k=rc.intersectObjects([P,...LET.filter(o=>o.visible&&W.visible)],true)[0];if(!k)return;if(LET.includes(k.object))k.object.userData.w+=1.2;else{idleFx=[pickOne(['surpris','ravi','gene']),now+1.8];if(att&&!ST.x)ST.pose=ST.pose||null}need=true});
function mount(el,pose){const m=pose?'slot':'stage',same=slot===el&&m==mode;mode=m;slot=pose?el:null;slotPose=pose||'rest';think=false;need=true;if(!same){place1=false;wasStage=null;if(m=='slot'&&!CALM){att=true;resetST();const r=homeR();if(r)ST.x=edge()}}}
document.body.appendChild(cv);size();requestAnimationFrame(loop);
const come=()=>{if(hs)return;if(gen&&homeR()&&(!att||Math.abs(ST.x)>.2)){place1=true;restart()}};
// Prise pour la maison nature : elle emprunte Maurice et le moteur de rendu
const core={T,R,G,P,W,sc,red,pink,LET,bub,skin,ink,mat,add,tex,cv,ST,A,floor,head,get mouse(){return mouse},get wh(){return[w,h]},face1,
 pose(t,dt,o){att=true;clearA();resetST();A.ph=o.ph;ST.wk=o.wk;ST.yaw=o.yaw;want={...Z,...PO[talking?'talk':o.pose]};fx=o.fx||'normal';Object.assign(cur,mix(cur,want,1-Math.exp(-dt*6)));body(t);extras(dt,t)},
 take(h){release();gen=null;hs=h;lad.g.visible=false;floor.visible=false;core.cache?.()},give(){hs=null;sc.add(G);floor.visible=true;place1=false;wasStage=null;gen=null}};
return{ok:true,core,mount,pose(p){think=p=='think';if(!think&&p!='listen')slotPose=p;if(think)come();need=true},load(v){if(v!=load)come();load=v;need=true},talk(b){talking=b;need=true},hop(){idleFx=['ravi',now+2.2]},burst(){},wear(k){worn=k||'';need=true},hat(b){paille=!!b;need=true},angry(b){mad=!!b;need=true},stageN(n){nS=n;need=true},scroll(v){raw=v;sp=cl(v,0,3)},
stay(b){hold=b;if(b)come()},roam(b){if(CALM)return;free=b;if(!b){restart()}},
act(k){release();resetST();gen=(function*(){if(onStage()&&LOGO[k]){yield*LOGO[k]();yield*wait(99)}yield*enter();const r=yield*ACTS[k]();if(r===false)console.log('rien pour',k);yield*wait(99)})();wasStage=onStage()},get state(){return{fx,lad:Math.round(lad.h),sx:ST.x,att,x:A.x,y:A.y,pose:A.pose,on:A.on?.className,carry:carried.el?.textContent}},
test(t,n=60){self.__hold=1;born=-5;for(let i=0;i<n;i++){const r=R.render;if(i<n-1)R.render=()=>{};last=t+i*.03;frame(last,.03);R.render=r}}}
})();
// Découpe un titre en lettres (pour l’étirer ou en prendre une)
function split(h){const t=h.textContent;h.setAttribute('aria-label',t);h.replaceChildren(...t.split(' ').flatMap((w,i)=>{const s=document.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');for(const c of w){const l=document.createElement('i');l.textContent=c;s.append(l)}return i?[' ',s]:[s]}));h.classList.add('stretch')}
if(!M.ok)document.documentElement.classList.add('no3d');
