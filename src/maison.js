// ---------- LA MAISON NATURE ----------
// Chaque photo est reprojetée sur le sol, les murs et le plafond de sa pièce : la caméra avance vraiment dedans.
const NAT=(()=>{
const C=M.core,none={on:false,open(){go('')},close(){},to(){},scroll(){}};if(!M.ok)return none;
const{T,R,G}=C,IW=1599,IH=903,FO=968,H=1.55,root=$('#nat'),hd=document.documentElement;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>(x=cl(x))*x*(3-2*x);
// vp : point de fuite. b : mur du fond [gauche, haut, droite, bas]. d : porte. px dans la photo 1599 × 903
const RO=[
{n:'Le jardin',f:'Accueil',img:'jardin',vp:[800,480],b:[-900,-900,2500,610],d:[747,413,857,610],jam:'#cdbb94',out:1},
{n:'L’entrée',f:'Répéter',img:'entree',vp:[816,427],b:[497,117,1122,597],d:[683,196,947,597],jam:'#d8c6a6',cut:26},
{n:'Le salon',f:'Maurice',img:'salon',vp:[757,420],b:[337,137,1105,545],d:[614,195,900,545],jam:'#cbb48c'},
{n:'La cuisine',f:'Jour',img:'cuisine',vp:[761,395],b:[400,-33,1080,628],d:[657,215,868,628],jam:'#b99a6b',arch:1},
{n:'La bibliothèque',f:'SOS',img:'biblio',vp:[801,430],b:[468,153,1136,625],jam:'#6d4c2e'},
{n:'Le bureau',f:'Droits'},{n:'Le jardin fleuri',f:'Suivi'}];
// arrêts : cadrage [x, y, largeur] dans la photo et place de Maurice (pieds), sur grand écran puis sur téléphone
const SH=[
{v:[800,470,1560],mv:[800,470],m:[800,742],mm:[800,742],pose:'wave',fx:'content',say:'Salut ! Tu veux souffler un peu ? Suis-moi, c’est ouvert.'},
{v:[700,470,1370],mv:[900,470],m:[985,800],mm:[930,752],pose:'hips',fx:'malin',say:'Ici, on répète devant le miroir. Je joue l’autre, toi tu t’entraînes.'},
{v:[770,460,1480],mv:[900,470],m:[1000,790],mm:[905,745],pose:'mug',fx:'content',say:'Installe-toi. Alors, ta journée ?',wear:'mug'},
{v:[690,460,1360],mv:[760,470],m:[985,800],mm:[800,752],pose:'point',fx:'content',say:'Choisis un post-it. Je le garde sur le frigo.'},
{v:[800,460,1540],mv:[830,470],m:[1030,800],mm:[860,752],pose:'mug',fx:'ravi',say:'Un livre par situation. Prends-en un.',wear:'book'},
{v:[800,440,1500],mv:[800,440],pose:'rest',fx:'fier',say:'J’ai posé tes droits sur le bureau. C’est écrit simplement.',wear:''},
{v:[1090,520,1010],mv:[1230,520],m:[1345,772],mm:[1235,735],pose:'wave',fx:'ravi',say:'Une fleur par jour. Même les jours gris, ça pousse.'}];
let sc,cam,built=false,on=false,p=0,want=0,small=false,w=1,h=1,ph=0,mp=null,mw=0,myaw=0,cur=-1,letters,rooms=[],desk,office,sunL,grassU={value:0},pts,flies=[],ex=0,ey=0,saidAt=0,ready=false,lt=0,hemi;
const AM={value:new T.Vector2(0,0)};let amb=mem.get('ambiance',0),pan=0,panT=0,react=null,wob=0,lastStep=0;
// repères au sol, en mètres. z = profondeur depuis le jardin
{let c=0,a=0;for(const r of RO){if(!r.img)break;r.c=c;r.a=a;r.D=FO*H/(r.b[3]-r.vp[1]);r.X=x=>(x-r.vp[0])/FO*r.D;r.Y=y=>(r.vp[1]-y)/FO*r.D;if(r.d){a+=r.X((r.d[0]+r.d[2])/2);c+=r.D+.02;r.nx=a}}}
const LAST=RO[4],EYE5=LAST.c+LAST.D-2.35,fl=(r,x,y)=>{const z=FO*H/(y-r.vp[1]);return[r.a+(x-r.vp[0])/FO*z,r.c+z]};
const VS='varying vec3 q;uniform vec3 o;void main(){vec4 g=modelMatrix*vec4(position,1.);q=vec3(g.x-o.x,g.y,-g.z-o.z);gl_Position=projectionMatrix*viewMatrix*g;}';
// hors du champ de la photo, on replie la matière en miroir : pas d’étirement
const FS=`varying vec3 q;uniform sampler2D m;uniform vec2 vp;uniform float D;uniform vec2 am;uniform float dh,tt;const float F=968.;float fen(vec2 p,vec4 r){vec2 d=max(max(r.xy-p,p-r.zw),0.);return exp(-length(d)*.16)+.3*exp(-length(d)*.022);}float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float zx=q.x>0.?q.x*F/(1596.-vp.x):-q.x*F/(vp.x-3.);float zy=q.y>0.?q.y*F/(vp.y-3.):-q.y*F/(900.-vp.y);float zm=max(zx,zy);float z=q.z;if(z<zm)z=min(2.*zm-z,max(D,zm));vec2 u=vec2((vp.x+q.x/z*F)/1599.,1.-(vp.y-q.y/z*F)/903.);vec3 c=texture2D(m,clamp(u,.002,.998)).rgb;float l=dot(c,vec3(.3,.59,.11));
if(am.x+am.y>.002){vec2 p=vec2(u.x*1599.,(1.-u.y)*903.);vec3 so,nu;if(dh>.5){float g=min(1.,fen(p,vec4(455.,208.,528.,298.))+fen(p,vec4(765.,208.,835.,298.))+fen(p,vec4(1070.,208.,1142.,298.))+fen(p,vec4(455.,420.,528.,540.))+fen(p,vec4(1070.,420.,1142.,540.))+fen(p,vec4(750.,415.,856.,606.)));
so=mix(c,vec3(l),.12)*vec3(1.06,.74,.6)*.92;so+=vec3(.5,.26,.08)*g*l*.8;float ciel=smoothstep(.02,.14,c.b-c.r)*step(p.y,330.);so=mix(so,mix(vec3(.98,.62,.45),vec3(.5,.42,.66),1.-p.y/330.)*(.62+l*.5),ciel*.8);
nu=mix(c,vec3(l),.5)*vec3(.17,.25,.48);nu+=vec3(1.,.62,.25)*g*(.18+l*.95);vec2 gc=floor(p/9.),fc=fract(p/9.)-.5;float st=step(.978,hh(gc))*smoothstep(.2,.0,length(fc))*(.6+.4*sin(tt*1.5+hh(gc+3.)*40.));nu=mix(nu,vec3(.055,.085,.2)+l*.1+st*.9,ciel*.92);}
else{float v=c.g-c.r;float jr=smoothstep(.0,.1,v)*smoothstep(.45,.75,l);so=c*vec3(1.03,.8,.58)*.95;nu=mix(c*c*.35+c*.45,vec3(l)*vec3(.2,.27,.42),jr)*vec3(1.05,.74,.47);}
c=mix(c,so,am.x);c=mix(c,nu,am.y);}gl_FragColor=vec4(c,1.);}`;
function build(tx){built=true;sc=new T.Scene;sc.background=new T.Color('#8fc6f2').convertSRGBToLinear();cam=new T.PerspectiveCamera(50,1,.05,90);
 sc.add(hemi=new T.HemisphereLight(0xffffff,0xcfe0a8,.72));sunL=new T.DirectionalLight(0xfff0cf,.95);sunL.castShadow=true;sunL.shadow.mapSize.setScalar(innerWidth<760?1024:2048);sunL.shadow.radius=5;sunL.shadow.bias=-.0008;sunL.shadow.normalBias=.02;Object.assign(sunL.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:24});sc.add(sunL,sunL.target);
 const quad=(mt,a,b,c,d)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));const m=new T.Mesh(g,mt);m.frustumCulled=false;return m};
 for(const r of RO){if(!r.img)break;const g=new T.Group,t=tx[r.img];t.encoding=T.LinearEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();
  const mt=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,uniforms:{m:{value:t},vp:{value:new T.Vector2(...r.vp)},o:{value:new T.Vector3(r.a,0,r.c)},D:{value:r.D},am:AM,tt:grassU,dh:{value:r.out?1:0}}});
  const x0=r.a+r.X(r.b[0]),x1=r.a+r.X(r.b[2]),y1=r.Y(r.b[1]),z0=-(r.c-(r.out?3:0)),z1=-(r.c+r.D),L=r.out?-40:x0,Rr=r.out?40:x1;
  g.add(quad(mt,[L,-H,z0],[Rr,-H,z0],[Rr,-H,z1],[L,-H,z1]));
  if(!r.out)g.add(quad(mt,[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]),quad(mt,[x0,-H,z0],[x0,y1,z0],[x0,y1,z1],[x0,-H,z1]),quad(mt,[x1,-H,z0],[x1,y1,z0],[x1,y1,z1],[x1,-H,z1]));
  const s=new T.Shape;s.moveTo(x0,-H);s.lineTo(x1,-H);s.lineTo(x1,y1);s.lineTo(x0,y1);s.closePath();
  if(r.d){const[a,b,c,d]=r.d,A0=r.a+r.X(a),A1=r.a+r.X(c),B=r.Y(b),pt=[[A0,-H-.02]];if(r.arch){const q=(A1-A0)/2;for(let i=0;i<=24;i++){const k=Math.PI*(1-i/24);pt.push([(A0+A1)/2+Math.cos(k)*q,B-q+Math.sin(k)*q])}}else if(r.cut){const q=r.cut/FO*r.D;pt.push([A0,B-q],[A0+q,B],[A1-q,B],[A1,B-q])}else pt.push([A0,B],[A1,B]);pt.push([A1,-H-.02]);
   const hp=new T.Path;hp.setFromPoints(pt.map(v=>new T.Vector2(...v)));s.holes.push(hp);
   pt.slice(1).forEach((v,i)=>{const u=pt[i],col=new T.Color(r.jam);col.multiplyScalar(Math.abs(u[1]-v[1])<.02?.62:v[0]<(A0+A1)/2?.86:1);g.add(quad(new T.MeshBasicMaterial({color:col.convertSRGBToLinear(),side:T.DoubleSide}),[u[0],u[1],z1],[v[0],v[1],z1],[v[0],v[1],z1-.28],[u[0],u[1],z1-.28]))})
   // le trou touche le bas du mur : on repart d’un contour continu
   s.holes.length=0;const c2=new T.Shape;c2.moveTo(x0,-H);c2.lineTo(pt[0][0],-H);for(const v of pt.slice(1,-1))c2.lineTo(v[0],v[1]);c2.lineTo(pt[pt.length-1][0],-H);c2.lineTo(x1,-H);c2.lineTo(x1,y1);c2.lineTo(x0,y1);c2.closePath();const w=new T.Mesh(new T.ShapeGeometry(c2),mt);w.position.z=z1;w.frustumCulled=false;g.add(w)}
  else{const wl=new T.Mesh(new T.ShapeGeometry(s),mt);wl.position.z=z1;g.add(wl)}
  sc.add(g);rooms.push(g)}
 // ombres portées sur tous les sols
 const sh=new T.Mesh(new T.PlaneGeometry(40,64),new T.ShadowMaterial({opacity:.34,color:0x24300f}));sh.rotation.x=-Math.PI/2;sh.position.set(0,-H+.012,-27);sh.receiveShadow=true;sc.add(sh);
 // le bureau, flou au loin, et un vrai plateau de bois devant
 {const a=LAST.a+LAST.X(672),b=LAST.a+LAST.X(926),t=LAST.Y(238),z=-(LAST.c+LAST.D)+.012,g=new T.PlaneGeometry(b-a,t+H);office=new T.Mesh(g,new T.MeshBasicMaterial({map:tx.bureau,transparent:true,opacity:0,toneMapped:false}));tx.bureau.encoding=T.sRGBEncoding;office.position.set((a+b)/2,(t-H)/2,z);sc.add(office);
  tx.bois.encoding=T.sRGBEncoding;desk=new T.Mesh(new T.BoxGeometry(2.6,.07,.62),new T.MeshStandardMaterial({map:tx.bois,roughness:.55}));desk.position.set(LAST.a,-.56,-(EYE5+1.12));desk.receiveShadow=true;sc.add(desk)}
 grass();air();extra()}
// ---- le logo en gazon : chaque lettre est couverte de brins d’herbe
function grass(){letters=new T.Group;const small=innerWidth<760,N=small?8000:17000,bl=new T.BufferGeometry;bl.setAttribute('position',new T.Float32BufferAttribute([-.011,0,0,.011,0,0,.006,.04,.004,-.011,0,0,.006,.04,.004,-.006,.04,.004,-.006,.04,.004,.006,.04,.004,0,.08,.016],3));bl.computeVertexNormals();
 const mt=new T.MeshStandardMaterial({color:0xffffff,roughness:.85,side:T.DoubleSide});mt.onBeforeCompile=s=>{s.uniforms.uT=grassU;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float k=position.y*position.y*42.;transformed.x+=sin(uT*1.6+instanceMatrix[3].x*2.4+instanceMatrix[3].y*1.7)*.05*k;')};
 const base=new T.MeshStandardMaterial({color:new T.Color('#2c661d').convertSRGBToLinear(),roughness:1}),S=1.3,U=[[-3.02,0],[-1.55,1],[1.55,2],[3.02,3]],q=new T.Quaternion,up=new T.Vector3(0,1,0),va=new T.Vector3,vb=new T.Vector3,vc=new T.Vector3,n=new T.Vector3,m4=new T.Matrix4,col=new T.Color,sc1=new T.Vector3,eu=new T.Quaternion;
 for(const[x,i]of U){const g=C.LET[i].geometry.toNonIndexed(),P=g.attributes.position,tr=P.count/3,cum=new Float32Array(tr);let tot=0;for(let k=0;k<tr;k++){va.fromBufferAttribute(P,k*3);vb.fromBufferAttribute(P,k*3+1);vc.fromBufferAttribute(P,k*3+2);n.crossVectors(vb.sub(va),vc.sub(va));tot+=n.z<-.9*n.length()?0:n.length();cum[k]=tot}
  const L=new T.Group,b=new T.Mesh(C.LET[i].geometry,base);b.castShadow=true;b.receiveShadow=true;L.add(b);const im=new T.InstancedMesh(bl,mt,N);
  for(let j=0;j<N;j++){const t=Math.random()*tot;let lo=0,hi=tr-1;while(lo<hi){const mid=lo+hi>>1;cum[mid]<t?lo=mid+1:hi=mid}va.fromBufferAttribute(P,lo*3);vb.fromBufferAttribute(P,lo*3+1);vc.fromBufferAttribute(P,lo*3+2);let r1=Math.random(),r2=Math.random();if(r1+r2>1){r1=1-r1;r2=1-r2}vb.sub(va);vc.sub(va);n.crossVectors(vb,vc).normalize();va.addScaledVector(vb,r1).addScaledVector(vc,r2);
   n.y+=.55;n.x+=(Math.random()-.5)*.7;n.z+=(Math.random()-.5)*.5;n.normalize();q.setFromUnitVectors(up,n);eu.setFromAxisAngle(up,Math.random()*6.28);q.multiply(eu);const fr=n.z>.62,s=(fr?.26:va.y>.38?.5:.2)+Math.random()*.24;sc1.set(s,s,s);m4.compose(va,q,sc1);im.setMatrixAt(j,m4);const lt=(va.y+.5)*.13;col.setHSL((fr?.235:.27)+Math.random()*.04,.6+Math.random()*.15,(fr?.4:.13)+lt+Math.random()*.1).convertSRGBToLinear();im.setColorAt(j,col)}
  im.receiveShadow=true;im.frustumCulled=false;L.add(im);
  // pâquerettes
  const fw=new T.InstancedMesh(new T.CircleGeometry(.026,7),new T.MeshStandardMaterial({color:0xffffff,side:T.DoubleSide}),small?16:30),yl=new T.InstancedMesh(new T.SphereGeometry(.011,6,5),new T.MeshStandardMaterial({color:new T.Color('#ffc928').convertSRGBToLinear()}),fw.count);for(let j=0;j<fw.count;j++){const k=(Math.random()*P.count/3|0)*3;va.fromBufferAttribute(P,k);const nz=g.attributes.normal;n.fromBufferAttribute(nz,k);if(n.z<.2){va.set(0,-9,0)}va.addScaledVector(n,.04);n.z+=.5;n.normalize();q.setFromUnitVectors(new T.Vector3(0,0,1),n);m4.compose(va,q,sc1.set(1,1,1));fw.setMatrixAt(j,m4);va.addScaledVector(n,.006);m4.setPosition(va);yl.setMatrixAt(j,m4)}L.add(fw,yl);
  // les points du B et du R sont des bouquets blancs, comme dans le logo
  for(const hy of i==0?[.165,-.145]:i==2?[.135]:[]){const bq=new T.InstancedMesh(new T.IcosahedronGeometry(.021,1),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),150);for(let j=0;j<150;j++){const a=j*2.4,r=Math.sqrt(j/150)*.122;m4.compose(va.set(Math.cos(a)*r,hy+Math.sin(a)*r,.21+Math.sqrt(Math.max(0,.0158-r*r))*.5),q.identity(),sc1.setScalar(.8+Math.random()*.4));bq.setMatrixAt(j,m4);bq.setColorAt(j,col.setHSL(.13,.6,.9+Math.random()*.08).convertSRGBToLinear())}bq.castShadow=true;bq.frustumCulled=false;L.add(bq)}
  L.scale.set(S,S,S*.62);L.position.set(x,-H+.475*S,-5.1);L.rotation.y=Math.atan2(-x,5.1);letters.add(L)}
 // la bulle OFF, bleu ciel
 const bu=C.bub.clone(true);bu.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)o.material=C.mat('#d3edff',.6);else if(o.isMesh)o.material=new T.MeshBasicMaterial({map:C.tex('OFF',512,220,'900 190px Rubik','#2c7738'),transparent:true})});bu.visible=true;bu.scale.setScalar(.62);bu.position.set(0,1.12,-6.4);bu.rotation.set(0,0,.03);letters.add(bu);letters.bu=bu;sc.add(letters)}
// ---- pollen, poussière de soleil et papillons
function air(){const n=150,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*9;a[i*3+1]=Math.random()*3-1.4;a[i*3+2]=-Math.random()*9}const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(a,3));const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(1,'rgba(255,250,220,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);pts=new T.Points(g,new T.PointsMaterial({size:.035,map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.75}));pts.frustumCulled=false;sc.add(pts);
 const ws=new T.Shape;ws.moveTo(0,0);ws.bezierCurveTo(.03,.09,.13,.1,.12,.02);ws.bezierCurveTo(.12,-.03,.05,-.09,0,0);const wg=new T.ShapeGeometry(ws);['#ffffff','#ffd34d','#7cc3ff'].forEach((k,i)=>{const f=new T.Group,m=new T.MeshStandardMaterial({color:new T.Color(k).convertSRGBToLinear(),side:T.DoubleSide}),l=new T.Mesh(wg,m),r=new T.Mesh(wg,m);l.scale.x=-1;f.add(l,r);f.l=l;f.r=r;f.s=i*2.1;f.scale.setScalar(.8);sc.add(f);flies.push(f)})}
// ---- caméra : où regarder pour un avancement p (0 jardin … 6 jardin fleuri)
const eyeAt=i=>i==0||i==6?[0,0]:i==5?[LAST.a,EYE5-(small?1:0)]:[RO[i].a,RO[i].c+.42],vpAt=i=>i==0||i==6?RO[0].vp:i==5?LAST.vp:RO[i].vp;
function frameOf(i){const s=SH[i],v=small?[s.mv[0],s.mv[1],1560]:s.v,V=vpAt(i),asp=w/h;let W=Math.min(v[2],880*asp),Hh=W/asp;const cx=cl(v[0],W/2+4,IW-W/2-4),cy=i==5&&!small?v[1]:small&&i>0?451+232:cl(v[1],Hh/2+4,IH-Hh/2-4);return[cx-V[0],cy-V[1],W]}
function shot(p){const i=Math.min(5,Math.floor(p)),f=p-i,e=sm((f-.14)/.72),a=frameOf(i),b=frameOf(i+1);let E0=eyeAt(i),E1=eyeAt(i+1),W=Math.min(1500,880*w/h);
 if(i==5){// vers la fenêtre, un éclat de soleil, puis le jardin
  const g=e<.5;return{x:g?E0[0]:0,z:g?E0[1]+sm(e*2)*.5:0,o:g?a:[b[0],b[1],b[2]*(1.12-.12*sm(e*2-1))],white:sm(1-Math.abs(e-.5)*3.2),end:!g}}
 const mid=[0,14,W],o=e<.5?a.map((v,k)=>lerp(v,mid[k],sm(e*2))):b.map((v,k)=>lerp(mid[k],v,sm(e*2-1)));return{x:lerp(E0[0],E1[0],e),z:lerp(E0[1],E1[1],e),o,white:0,end:false}}
// ---- Maurice : il marche devant, passe les portes, puis se tourne vers toi
const spot=i=>{if(i==5)return[LAST.a+(small?-.12:.8),EYE5+(small?2.25:2)];const s=SH[i],q=small?s.mm:s.m;return fl(i==6?RO[0]:RO[i],...q)};
function mPath(p){const i=Math.min(5,Math.floor(p)),f=p-i,k=sm((f-.04)/.76),A=spot(i),B=spot(i+1);if(i==5)return p<5.5?A:B;const r=RO[i],dz=r.c+r.D,pts=i==4?[A,[LAST.a,LAST.c+LAST.D-1.0],B]:[A,[r.nx,dz-1.1],[r.nx,dz+.7],B];const L=[0];for(let j=1;j<pts.length;j++)L.push(L[j-1]+Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]));const d=k*L[L.length-1];let j=1;while(j<L.length-1&&L[j]<d)j++;const u=cl((d-L[j-1])/(L[j]-L[j-1]||1));return[lerp(pts[j-1][0],pts[j][0],u),lerp(pts[j-1][1],pts[j][1],u)]}
const look=[0,0],hv=new T.Vector3;
const hs={look,size(){[w,h]=C.wh;small=w<=760;cam.aspect=w/h},
frame(t,dt){if(!ready)return;const y=scrollY,mx=root.offsetHeight-innerHeight;want=cl(y/mx)*6;p=CALM?want:Math.abs(want-p)>1.6?lerp(p,want,1-Math.exp(-dt*2.6)):lerp(p,want,1-Math.exp(-dt*4.2));if(Math.abs(p-want)<.0004)p=want;
 const s=shot(p);regard(s,dt);const ms=C.mouse,mxn=ms[0]<0||CALM?0:ms[0]/w-.5,myn=ms[0]<0||CALM?0:ms[1]/h-.5;ex=lerp(ex,mxn*.16,1-Math.exp(-dt*3));ey=lerp(ey,-myn*.07,1-Math.exp(-dt*3));
 const N=.05,W=s.o[2],Hh=W*h/w,K=N/FO,zz=s.z;cam.position.set(s.x+ex,ey,-zz);cam.rotation.set(0,0,0);cam.updateMatrixWorld();
 // léger recentrage pour que la parallaxe tourne autour du milieu de la pièce
 const sx=-ex*FO/5,sy=ey*FO/5,l=s.o[0]-W/2+sx,b=s.o[1]+Hh/2+sy;cam.projectionMatrix.makePerspective(l*K,(l+W)*K,-(b-Hh)*K,-b*K,N,90);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 const inG=zz<RO[1].c;letters.visible=!s.end&&inG;rooms.forEach((g,i)=>{const r=RO[i];g.visible=s.end||zz<r.c+r.D+.4});office.material.opacity=sm((p-4.3)/.5);desk.visible=p>4.62&&!s.end;desk.position.y=-1.3+.74*sm((p-4.62)/.33);$('#white').style.opacity=s.white;
 grassU.value=CALM?0:t;letters.bu.position.y=1.12+Math.sin(t*1.1)*.02;
 pts.position.set(s.x,0,-zz-.8);const pa=pts.geometry.attributes.position;if(!CALM)for(let i=0;i<pa.count;i++){pa.array[i*3]+=Math.sin(t*.3+i)*.0009+.0006;pa.array[i*3+1]+=Math.sin(t*.5+i*1.7)*.0007;if(pa.array[i*3]>4.5)pa.array[i*3]=-4.5}pa.needsUpdate=true;
 flies.forEach((f,i)=>{f.visible=inG||s.end;const a=t*.22+f.s;f.position.set((i==1?-1:1)*(1.7+Math.sin(a*1.3)*.75)+(s.end?-.6:0),-.55+Math.sin(a*3.1)*.32,-5.2+Math.cos(a)*1.3);const k=CALM?.5:Math.abs(Math.sin(t*7.5+i*2))*1.25;f.l.rotation.y=k;f.r.rotation.y=-k;f.rotation.set(-.5,a,0)});
 // Maurice
 let[X,Z]=mPath(p);if(!small&&zf>.002&&Math.round(p)==2)X+=.85*zf;if(!mp||Math.hypot(X-mp[0],Z-mp[1])>6)mp=[X,Z];const dx=X-mp[0],dz=Z-mp[1],d=Math.hypot(dx,dz),sp=dt?d/dt:0;mp=[X,Z];mw=lerp(mw,cl(sp/.55),1-Math.exp(-dt*7));if(sp>.12){const ty=Math.atan2(dx,-dz);myaw=cl(ty,-2.5,2.5);ph+=Math.min(d/.44*3.15,dt*9.5)}else if(mw<.35)myaw=0;
 if(mw>.4&&Math.floor(ph/Math.PI)!=lastStep){lastStep=Math.floor(ph/Math.PI);SON.pas()}const i=Math.round(p),S=SH[i],still=Math.abs(p-i)<.16&&mw<.3;G.position.set(X,-H+(small?.34:.2)*sm((p-4.5)/.4)*(s.end?0:1),-Z);G.scale.setScalar(.44);G.visible=true;
 head.set(X,Z);cam.updateMatrixWorld();hv.set(X,G.position.y+1.5,-Z).project(cam);const ty0=(1-hv.y)/2*h;hv.set(X,G.position.y+1.2,-Z).project(cam);const hx=(hv.x+1)/2*w,hy=(1-hv.y)/2*h;look[0]=ms[0]<0?0:cl((ms[0]-hx)/w*2.2,-1,1);look[1]=ms[0]<0?0:cl((hy-ms[1])/h*2,-1,1);
 C.pose(t,dt,{ph,wk:mw,yaw:myaw,pose:still&&!busyRole?(S.pose=='wave'&&(t-saidAt)>5?'rest':S.pose):'rest',fx:react&&t<react.t?react.fx:still?S.fx:'normal'});vivre(t,dt,s,i,inG);
 sunL.target.position.set(X,-H,-Z);const gx=inG||s.end;sunL.position.set(X-(gx?5:3),-H+(gx?6.5:5),-Z+(gx?3.2:-1.2));if(gx&&!s.end)sunL.target.position.set(0,-H,-5.4),sunL.position.set(-5,5,-2);
 R.render(sc,cam);ui(i,still,hx,ty0,t,s)}};
const head={set(){}};let busyRole=false;
// ---- interface
const NP=[...Array(7)].map((_,i)=>$('#n'+i));let bubW=0;
function ui(i,still,hx,hy,t,s){const open=Math.abs(p-i)<.2&&Math.abs(want-i)<.3;NP.forEach((e,k)=>e.classList.toggle('on',open&&k==i));
 if(i!=cur){cur=i;panT=0;fermeFeu();SON.lieu(i,amb);for(const b of $$('#plan button'))+b.dataset.i==i?(b.setAttribute('aria-current','true'),b.parentElement.scrollTo({left:b.offsetLeft-b.parentElement.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})):b.removeAttribute('aria-current');$('#nb').textContent=SH[i].say;saidAt=t;busyRole=false;M.angry(false);M.wear(SH[i].wear);enterRoom(i)}
 const m=s.end||p<.02?0:Math.max(0,s.z);$('#nm').firstChild.textContent=RO[i].n;$('#nm').lastChild.textContent=i==6||!m?'':m.toFixed(1).replace('.',',')+' m';
 const B=$('#nb'),sh=still&&open&&!busyRole&&!(small&&i>0&&(t-saidAt>9||hy<175));B.style.opacity=sh?1:0;bubW=B.offsetWidth;const u=small?.5:.5;B.style.transform=`translate(${cl(hx-(small?bubW/2:30),10,w-bubW-12)}px,${cl(hy-B.offsetHeight-12,small?118:80,h-160)}px)`}
const dire=(tx,t=8)=>{$('#nb').textContent=tx;saidAt=lastT;react={fx:'ravi',t:lastT+2.4}};
const to=i=>{panT=0;scrollTo({top:(root.offsetHeight-innerHeight)*i/6,behavior:'auto'})};
{$('#nm').append(document.createTextNode(''),el('span'));RO.forEach((r,i)=>{const b=el('button','',i?r.f:'Accueil');b.append(el('small','',r.n));b.dataset.i=i;b.onclick=()=>to(i);$('#plan').append(b)});$('#enter').onclick=()=>to(1)}
// ---- regarder autour de soi : on glisse le doigt, la pièce tourne
const bord=i=>{if(i==5)return[-160,160];const f=frameOf(i),x=f[0]+vpAt(i)[0];return[f[2]/2+4-x,IW-f[2]/2-4-x]};
// sur téléphone, on s’arrête avant que la surprise passe sous les boutons de gauche
const borne=i=>{const b=bord(i),v=HOT[i].v;if(small&&v&&i!=5){const E=eyeAt(i),f=frameOf(i),x=(v.x-E[0])/(-v.z-E[1])*FO;b[1]=Math.max(0,Math.min(b[1],x-f[0]-(125/w-.5)*f[2]))}return b};
{let d=null;root.addEventListener('pointerdown',e=>{if(e.target.closest(e.pointerType=='touch'?'textarea,input,.shelf,.seg,#plan,.log,dialog':'button,textarea,input,.np>*,dialog'))return;d={x:e.clientX,y:e.clientY,p:panT,m:0}});addEventListener('pointermove',e=>{if(!d||!api.on)return;const dx=e.clientX-d.x;if(Math.abs(dx)>8)d.m=1;if(d.m){const i=Math.round(want),b=borne(i);panT=cl(d.p-dx*frameOf(i)[2]/w,...b)}},{passive:true});
 addEventListener('pointerup',e=>{const g=d;d=null;if(g&&!g.m&&api.on&&ready&&!e.target.closest?.('button,.np>*,#npin nav')&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<9)toucher(e)});addEventListener('pointercancel',()=>d=null)}
function regard(s,dt){pan=CALM?panT:lerp(pan,panT,1-Math.exp(-dt*7));if(Math.abs(p-Math.round(p))>.5)return;const k=1-sm(Math.abs(p-Math.round(p))/.3);s.o=[s.o[0]+pan*k,s.o[1],s.o[2]];zf=CALM?zfT:lerp(zf,zfT,1-Math.exp(-dt*3));if(zf>.002&&!small&&Math.round(p)==2){const W=Math.min(1240,820*w/h),V=RO[2].vp;s.o=[lerp(s.o[0],IW+150-W/2-V[0],zf),lerp(s.o[1],IH-4-W*h/w/2-V[1],zf),lerp(s.o[2],W,zf)]}else if(zf>.002&&small&&Math.round(p)==2)s.o[1]+=170*zf}let zf=0,zfT=0;
// ---- les surprises : une par pièce
let lastT=0,secrets=mem.get('secrets',[]),note=0;
const VIO=['#8f7be0','#b9a8f2','#6f5bc9'],ROSE=['#ffffff','#fbe9b8','#e6f2c8'],FEU=['#ffb02e','#ff7a1a','#ffe08a'];
const depth=(r,x,y)=>{const dx=(x-r.vp[0])/FO,dy=(r.vp[1]-y)/FO;let Z=r.D;if(!r.out){const X0=r.X(r.b[0]),X1=r.X(r.b[2]);if(dx>0)Z=Math.min(Z,X1/dx);if(dx<0)Z=Math.min(Z,X0/dx);if(dy>0)Z=Math.min(Z,r.Y(r.b[1])/dy)}if(dy<0)Z=Math.min(Z,H/-dy);Z*=.97;return new T.Vector3(r.a+dx*Z,dy*Z,-(r.c+Z))};
const HOT=[
{px:[215,235],n:'Le chêne',f(v){gerbe(v,26,['#7fae3c','#a7c957','#5c8a2c'],.5);SON.oiseau();dire('Ce chêne était là bien avant tes mails. Il sera là après.')}},
{px:[1290,385],n:'Le bouquet',f(v){gerbe(v,30,ROSE);dire('Cueilli ce matin. Respire un grand coup, c’est offert.')}},
{px:[1395,560],n:'La cheminée',f(){ouvreFeu();dire('Écris ce qui pèse, et on le brûle ensemble.')}},
{px:[1180,372],n:'Les casseroles',f(v){SON.cloche(note++);gerbe(v,5,['#e08a4a','#ffd9b0'],.4);casse=1;dire(SON.on?['Joli. Encore.','On monte un groupe ?','Attention, tu as du talent.'][note%3]:'Allume le son en haut, et retape dessus. Tu vas voir.')}},
{px:[1290,480],n:'Un livre qui dépasse',f(v){gerbe(v,8,['#efe3c4','#fff8e2'],.4);dire(motDuJour())}},
{at(){return new T.Vector3(LAST.a+(small?.42:.74),-.12,-(LAST.c+LAST.D)+.1)},n:'La lampe',f(){lumiere(amb?0:1);dire(amb?'Voilà, lumière douce. Le travail est fini pour aujourd’hui.':'Et hop, il refait jour.')}},
{px:[1430,395],n:'La glycine',f(v){gerbe(v,46,VIO);dire('Elle a mis dix ans à pousser. Rien ne presse.')}}];
HOT.forEach((o,i)=>{const b=el('button','hot');b.setAttribute('aria-label',o.n);b.title=o.n;b.classList.toggle('vu',secrets.includes(i));b.onclick=()=>{buzz(12);o.f(o.v);trouve(i)};o.b=b;$('#hots').append(b)});
const compte=()=>{$('#secb span').textContent=secrets.length+(innerWidth>760?' surprise'+(secrets.length>1?'s':'')+' sur ':'/')+HOT.length;$('#secb').setAttribute('aria-label',secrets.length+' surprises trouvées sur '+HOT.length)};compte();
function trouve(i){if(secrets.includes(i))return;secrets.push(i);mem.set('secrets',secrets);HOT[i].b.classList.add('vu');compte();if(secrets.length==HOT.length)setTimeout(()=>{if(!api.on)return;M.hat(true);const g=C.G.position;gerbe(new T.Vector3(g.x,g.y+1.2,g.z),90,[...VIO,...ROSE,'#ff8fb0','#ffd34d'],1.3);dire('Tu as tout trouvé ! Je sors mon chapeau de paille.')},2600)}
$('#secb').onclick=()=>{const n=[0,1,2,3,4,5,6].find(i=>!secrets.includes(i));if(n==null){dire('Tu connais la maison par cœur. Le chapeau, c’est pour toi.');return}to(n);toast(n==Math.round(want)?'Il y en a une ici. Cherche le point blanc.':'Il t’en reste une par là. Cherche le point blanc.')};
// ambiance : jour, soir, nuit
function lumiere(n,q){amb=n;mem.set('ambiance',n);const[t,k]=[['Jour','sol'],['Soir','soir'],['Nuit','lune']][n];$('#ambb span').textContent=t;$('#ambb use').setAttribute('href','#i-'+k);$('#ambb').setAttribute('aria-label','Lumière : '+t+'. Changer');SON.lieu(Math.max(0,cur),n)}
$('#ambb').onclick=()=>lumiere((amb+1)%3);$('#sonb').onclick=()=>$('#sonb').setAttribute('aria-pressed',SON.toggle());$('#sonb').setAttribute('aria-label','Son de la maison');
// toucher Maurice ou les lettres
const rc=new T.Raycaster,MOTM=['Eh ! Je suis chatouilleux.','Oui ? Je t’écoute.','Attention, je suis fait en bâtons.','Tu as les mains froides.'];let nm=0;
function toucher(e){rc.ray.origin.setFromMatrixPosition(cam.matrixWorld);rc.ray.direction.set(e.clientX/w*2-1,1-e.clientY/h*2,.5).unproject(cam).sub(rc.ray.origin).normalize();rc.camera=cam;
 if(rc.intersectObject(C.P,true)[0]){dire(MOTM[nm++%4]);react={fx:['surpris','ravi','gene','malin'][nm%4],t:lastT+2.2};buzz(10);return}
 if(letters.visible){const L=letters.children.filter(c=>c!==letters.bu),k=rc.intersectObjects(L.map(c=>c.children[0]))[0];if(k){const g=k.object.parent;g.wv=(g.wv||0)+3.4;gerbe(k.point.clone().add(new T.Vector3(0,.1,.25)),22,['#ffffff','#ffd34d','#ff9fc0','#8cc63f'],.8);SON.oiseau();buzz(10)}}}
// pétales
const NPE=170;let pe,pd=[],pk=0,casse=0,feu,flare=0,boule,bt=-9;
function gerbe(v,n,cols,f=.8){if(!pe||!v)return;const cc=new T.Color;for(let i=0;i<(CALM?Math.min(n,8):n);i++){const o=pd[pk],a=Math.random()*6.28,u=Math.random()*f;o.p.copy(v);o.v.set(Math.cos(a)*u,.5*f+Math.random()*f*1.3,Math.sin(a)*u*.6+.25);o.l=2.4+Math.random()*1.6;o.g=cols==FEU?-.7:1.15;o.s=Math.random()*9;pe.setColorAt(pk,cc.set(cols[i%cols.length]).convertSRGBToLinear());pk=(pk+1)%NPE}pe.instanceColor.needsUpdate=true}
function extra(){const s=new T.Shape;s.moveTo(0,-.03);s.bezierCurveTo(.03,-.01,.024,.03,0,.036);s.bezierCurveTo(-.024,.03,-.03,-.01,0,-.03);pe=new T.InstancedMesh(new T.ShapeGeometry(s,5),new T.MeshBasicMaterial({side:T.DoubleSide}),NPE);pe.frustumCulled=false;const z=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<NPE;i++){pd.push({p:new T.Vector3,v:new T.Vector3,l:0,s:0,g:1});pe.setMatrixAt(i,z);pe.setColorAt(i,new T.Color(1,1,1))}sc.add(pe);
 // le feu de la cheminée
 const r=RO[2],v=depth(r,1548,700);feu=new T.Mesh(new T.PlaneGeometry(.62,.8),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:grassU,f:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 u;uniform float t,f;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),k.x),k.y);}void main(){vec2 p=vec2(u.x*2.-1.,u.y);float w=n(vec2(p.x*2.6,p.y*2.6-t*1.9))*.6+n(vec2(p.x*5.5,p.y*5.-t*3.1))*.4;float hgt=.58+.38*f;float s=(1.-abs(p.x)*1.25)-p.y/hgt*.95+(w-.5)*1.15*smoothstep(0.,.3,p.y+.1);float a=smoothstep(.02,.42,s)*smoothstep(0.,.07,p.y);vec3 c=mix(vec3(1.,.27,.04),vec3(1.,.82,.36),smoothstep(.25,.85,s));gl_FragColor=vec4(c*a*(.95+.3*f),a);}'}));feu.position.copy(v);feu.position.x-=.12;feu.position.y=-H+.62;feu.rotation.y=-.5;sc.add(feu);
 const g=new T.IcosahedronGeometry(.075,2),P=g.attributes.position,q=new T.Vector3;for(let i=0;i<P.count;i++){q.fromBufferAttribute(P,i);const k=.86+.24*Math.abs(Math.sin(q.x*83)*Math.cos(q.y*71+q.z*57));P.setXYZ(i,q.x*k,q.y*k,q.z*k)}g.computeVertexNormals();boule=new T.Mesh(g,new T.MeshStandardMaterial({color:0xfffdf2,flatShading:true,roughness:1}));boule.visible=false;sc.add(boule);HOT.forEach((o,i)=>o.v=o.px?depth(RO[i==6?0:i],...o.px):null);lumiere(amb)}
function ouvreFeu(){const n=$('#n2');if(n.classList.contains('brule'))return;panT=bord(2)[1]+(small?130:0);zfT=1;n.classList.add('brule');const d=el('div','sach');n.append(d);sac(d,{back:fermeFeu,backT:'Parler à Maurice',feu(){bt=lastT;SON.flamme()}})}
function fermeFeu(){const n=$('#n2');if(!n.classList.contains('brule'))return;n.classList.remove('brule');n.querySelector('.sach')?.remove();panT=0;zfT=0}
const m1=new T.Matrix4,e1=new T.Euler,q1=new T.Quaternion,s1=new T.Vector3,v1=new T.Vector3,bg=new T.Color,cJ=[new T.Color('#8fc6f2'),new T.Color('#c98a86'),new T.Color('#101a35')];
function vivre(t,dt,s,i,inG){lastT=t;const dehors=inG||s.end,k=CALM?1:1-Math.exp(-dt*2.2),A=AM.value;A.x=lerp(A.x,amb==1?1:0,k);A.y=lerp(A.y,amb==2?1:0,k);const jour=1-A.x*.15-A.y*(dehors?.42:.2);
 hemi.intensity=.72*jour;hemi.color.setRGB(1,1-A.x*.06-(dehors?0:A.y*.16),1-A.x*.14-(dehors?-A.y*.1:A.y*.4));sunL.intensity=.95*(1-A.x*.05-A.y*(dehors?.45:.2));sunL.color.setRGB(1,.87-A.x*.18-A.y*.1,.62-A.x*.25-(inG||s.end?-A.y*.38:A.y*.25));sc.background.copy(cJ[0]).lerp(cJ[1],A.x).lerp(cJ[2],A.y);office.material.color.setRGB(1-A.x*.1-A.y*.4,1-A.x*.36-A.y*.6,1-A.x*.55-A.y*.72);
 pts.material.size=.035+A.y*.035;pts.material.color.setRGB(1,1,1-A.y*.6);
 // pétales et braises
 let n=0;for(let j=0;j<NPE;j++){const o=pd[j];if(o.l<=0)continue;n=1;o.l-=dt;o.v.y-=o.g*dt;o.v.multiplyScalar(1-dt*.9);o.p.addScaledVector(o.v,dt);o.p.x+=Math.sin(t*3+o.s)*dt*.12;if(o.p.y<-H+.02){o.p.y=-H+.02;o.v.set(0,0,0)}else o.s+=dt*3;const z=cl(o.l*1.6)*.95;m1.compose(o.p,q1.setFromEuler(e1.set(o.s,o.s*.7,o.s*1.3)),s1.setScalar(z));pe.setMatrixAt(j,m1)}if(n)pe.instanceMatrix.needsUpdate=true;
 // lettres souples
 for(const L of letters.children){if(L===letters.bu)continue;L.wx=L.wx||0;L.wv=(L.wv||0)+(-L.wx*60-(L.wv||0)*4)*dt;L.wx+=L.wv*dt;L.rotation.z=L.wx*.16}
 // boule de papier vers le feu
 feu.visible=s.z>RO[1].c&&s.z<RO[2].c+RO[2].D&&!s.end;flare=lerp(flare,0,1-Math.exp(-dt*1.3));const u=(t-bt)/.85;boule.visible=u>=0&&u<1;if(boule.visible){const a=v1.set(cam.position.x-.1,-.25,cam.position.z-.7);boule.position.lerpVectors(a,feu.position,u);boule.position.y+=Math.sin(u*Math.PI)*.34-u*.12;boule.rotation.set(t*9,t*7,0);bt2=1}else if(bt2&&u>=1){bt2=0;flare=1;gerbe(feu.position,34,FEU,.55);react={fx:'fier',t:t+3}}feu.material.uniforms.f.value=flare;
 // repères des surprises
 const ok=Math.abs(p-i)<.14&&Math.abs(want-i)<.2&&!busyRole;HOT.forEach((o,j)=>{const v=o.at?o.v=o.at():o.v;let on=ok&&j==i&&!(j==2&&$('#n2').classList.contains('brule'));if(on){v1.copy(v).project(cam);const x=(v1.x+1)/2*w,y=(1-v1.y)/2*h;on=x>28&&x<w-22&&y>90&&(small||x>Math.min(560,w*.46)+w*.03||i==0);if(on)o.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}if(o.on!==on){o.on=on;o.b.classList.toggle('on',on)}});
 if(small&&i==1&&ok&&!mem.get('glisse',0)){mem.set('glisse',1);toast('Glisse vers les côtés pour regarder autour')}}
let bt2=0;
const jump={aujourdhui:3,maurice:2,entrainement:1,sos:4,suivi:6,droits:5};
function act2(k){if(k=='br')return breathe();if(k=='urg')return $('#urg').showModal();if(k.startsWith('sos-')){to(4);openBook(F.find(f=>'sos-'+f.id==k));return}to(jump[k]??0)}
function enterRoom(i){if(i==3)jour();if(i==6)garden();if(i==1&&!$('#mir').children.length)mirror()}
// entrée : le miroir
function mirror(){busyRole=false;const m=$('#mir'),r=el('div','rows');m.replaceChildren(el('h2','','Répète avant le vrai moment'),r);S.slice(0,5).forEach(s=>r.append(rowBtn(s.t,'',()=>{busyRole=true;play(s,m)})))}
$('#mir').reset=()=>{mirror();M.wear(SH[1].wear)};
// salon : la vraie conversation, la même que dans l’appli
const chatEl=$('#v-maurice .chat'),chatHome=chatEl.parentElement;
// cuisine : les post-it
function jour(){const v=li(days[key()]?.v),show=i=>{const a=$('#nafter');a.hidden=i<0;if(i<0)return;const s=el('div','sug');for(const[t,k]of LEVELS[i][3]){const b=el('button','',t);b.onclick=()=>act2(k);s.append(b)}a.replaceChildren(el('p','','C’est noté. '+LEVELS[i][2]),s)};levels($('#nlv'),v,i=>{put(key(),{v:LEVELS[i][0]});show(i)});show(v)}
// bibliothèque : les livres
let shelf='client';function books(){const n=$('#n4'),sg=el('div','seg'),s=el('div','shelf');for(const c of['client','equipe','moi','hopital']){const b=el('button','',CATS[c]);b.setAttribute('aria-pressed',c==shelf);b.onclick=()=>{shelf=c;books()};sg.append(b)}F.filter(f=>f.cat==shelf).forEach(f=>{const b=el('button','',f.t);b.onclick=()=>openBook(f);s.append(b)});n.replaceChildren(sg,s)}
function openBook(f){const b=el('div','bx book'),x=el('button','btn alt s','Ranger le livre'),ul=(t,a,o)=>{const u=el(o||'ul');a.forEach(i=>u.append(el('li','',i)));return[el('h3','',t),u]};x.prepend(ic('back'));x.onclick=books;b.append(x,Object.assign(el('h2','',f.t),{style:'margin-top:16px'}),...ul('Maintenant',f.faire,'ol'),el('h3','','Tu peux dire'),...f.dire.map(sayRow),...ul('Mieux vaut éviter',f.non),...ul('Ensuite',f.suite));$('#n4').replaceChildren(b)}
// bureau : les feuilles
function papers(){const n=$('#n5'),g=el('div','sheets');D.forEach(d=>{const b=el('button','',d[0]);b.onclick=()=>{const s=el('div','sheet'),x=el('button','btn alt s','Reposer la feuille'),a=el('a','',d[3]),q=el('p');x.prepend(ic('back'));x.style.marginTop='18px';x.onclick=papers;a.href=d[2];q.append(a);s.append(el('h3','',d[0]),el('p','',d[1]),q,x);n.replaceChildren(s)};g.append(b)});n.replaceChildren(el('h2','','Tes droits, en clair'),g)}
// jardin : une fleur par jour, ouverte ou en bouton
let sday=key();const PET=['#ff8fb0','#ffd34d','#ffffff','#a98bea','#ff9d5c'];
function flower(v,k){const NSV='http://www.w3.org/2000/svg',s=document.createElementNS(NSV,'svg');s.setAttribute('viewBox','0 0 40 150');s.setAttribute('preserveAspectRatio','xMidYMax meet');s.setAttribute('aria-hidden','true');
 if(v<0){s.innerHTML='<g><path d="M20 150v-14" stroke="#4f9a3f" stroke-width="4" stroke-linecap="round"/><path d="M20 140q-9-2-10-9 9 0 10 9Z" fill="#6cb54c"/></g>';return s}
 const y=[22,38,56,74,90][v],c=PET[k%5];let pe='';if(v<3)for(let i=0;i<7;i++)pe+=`<ellipse cx="20" cy="${y-11}" rx="5.500" ry="9.500" fill="${c}" stroke="rgba(0,0,0,.08)" transform="rotate(${i*51.4} 20 ${y})"/>`;else pe=`<path d="M12 ${y+6}Q10 ${y-12} 20 ${y-17} 30 ${y-12} 28 ${y+6}Z" fill="${c}"/><path d="M12 ${y+8}Q13 ${y-3} 20 ${y+2} 27 ${y-3} 28 ${y+8}Z" fill="#4f9a3f"/>`;
 s.innerHTML=`<g><path d="M20 150Q${k%2?16:24} ${(150+y)/2} 20 ${y+4}" stroke="#4f9a3f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 128q-14-2-15-13 13 0 15 13Z" fill="#6cb54c"/><path d="M20 118q14-2 15-13-13 0-15 13Z" fill="#5aa545"/>${pe}${v<3?`<circle cx="20" cy="${y}" r="6" fill="${c=='#ffd34d'?'#e08a2c':'#ffc928'}"/>`:''}</g>`;return s}
function garden(){const b=$('#bed'),n=$('#bedd');b.replaceChildren();n.replaceChildren();for(let i=0;i<14;i++){const d=new Date;d.setHours(12);d.setDate(d.getDate()-13+i);const k=key(d),v=li(days[k]?.v),x=el('button');x.setAttribute('aria-pressed',k==sday);x.setAttribute('aria-label',d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'})+' : '+(v<0?'pas noté':LEVELS[v][1]));x.append(flower(v,d.getDate()));x.onclick=()=>{sday=k;garden()};b.append(x);n.append(el('span','',String(d.getDate())))}
 const d=new Date(sday+'T12:00');$('#nday').textContent=(sday==key()?'Aujourd’hui':d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase()))+' : '+(li(days[sday]?.v)<0?'plante ta fleur.':'ta fleur est plantée.');levels($('#nl6'),li(days[sday]?.v),i=>{put(sday,{v:LEVELS[i][0]});garden()})}
// ---- ouverture
const tint=c=>C.LET[0].material.color.set(c).convertSRGBToLinear();
let loading=null;function load(){return loading||=new Promise((ok,no)=>{const N=['jardin','entree','salon','cuisine','biblio','bureau','bois'],tx={},ld=new T.TextureLoader;let k=0;N.forEach(n=>ld.load('img/'+n+'.webp',t=>{tx[n]=t;$('#load').style.setProperty('--k',++k/N.length*100+'%');if(k==N.length)ok(tx)},undefined,no))})}
const api={on:false,hots(){return HOT.map((o,j)=>{const i=j,q=p;api.test(i,300,2);const v=(o.at?o.at():o.v).clone().project(cam);return[o.n,Math.round((v.x+1)/2*w),Math.round((1-v.y)/2*h),o.on]})},book(f){to(4);openBook(f)},async open(){if(api.on)return;api.on=true;document.title='Burn’Off nature';hd.classList.remove('app','sub');hd.classList.add('nature');$('#land').hidden=$('#app').hidden=true;root.hidden=false;$('#testb').textContent='Revenir au site';dress();M.talk(false);scrollTo(0,0);p=want=0;cur=-1;$('#n2').append(chatEl);down(log);books();papers();mirror();
  try{const tx=await load();if(!built)build(tx)}catch(e){loading=null;toast('Les photos n’ont pas chargé. Réessaie.');go('');return}if(!api.on)return;C.take(hs);M.hat(secrets.length>=HOT.length);tint('#2f7d3c');G.parent!==sc&&sc.add(G);hs.size();ready=true;const L=$('#load');L.style.opacity=0;setTimeout(()=>L.hidden=true,700)},
 close(){api.on=false;ready=false;document.title='Burn’Off avec Maurice';hd.classList.remove('nature');root.hidden=true;$('#testb').textContent='La maison';chatHome.append(chatEl);SON.stop();$('#sonb').setAttribute('aria-pressed',false);fermeFeu();M.hat(false);M.angry(false);M.wear('');tint('#914347');C.give()},to,scroll(){clearTimeout(lt);if(!CALM)lt=setTimeout(()=>{const i=Math.round(want);if(api.on&&Math.abs(want-i)>.004&&Math.abs(want-i)<.4&&!matchMedia('(pointer:coarse)').matches)scrollTo({top:(root.offsetHeight-innerHeight)*i/6,behavior:'smooth'})},420)},
 test(q,t,n){p=q;want=q;for(let i=0;i<n;i++){scrollTo(0,(root.offsetHeight-innerHeight)*q/6);p=q;const r=R.render;if(i<n-1)R.render=()=>{};hs.frame(t+i*.03,.03);R.render=r}},walk(a,b,t,n,k){for(let i=0;i<n;i++){p=lerp(a,b,i/n);const r=R.render;if(i<n-1)R.render=()=>{};const o=scrollY;scrollTo(0,(root.offsetHeight-innerHeight)*p/6);hs.frame(t+i*.03,.03);R.render=r}}};
exitNat=()=>{};self.NATDBG=api;return api})();
