// ---------- LES BÂTONNETS ----------
// La matière de Maurice. Derrière lui, ils forment un soleil, une pluie qui forcit avec le poids, des confettis, puis une scène.
if(M.ok){
const C=M.core,{T,R,W,sc}=C,N=innerWidth<=760?460:820,OR=2.39996;
// Un petit studio de lumière, pour que les lettres et les bâtonnets brillent
{const s=new T.Scene,box=(c,k,x,y,z,a,b)=>{const m=new T.Mesh(new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new T.Color('#6d4a45');box('#ffffff',7,-4,6,4,5,3);box('#ffe2c4',4,6,2,3,2,6);box('#ffb7c9',3,-6,-1,2,2,5);box('#ffffff',2,0,-6,2,8,3);
 const g=new T.PMREMGenerator(R),env=g.fromScene(s,.03).texture;g.dispose();for(const m of[C.red,C.pink]){m.envMap=env;m.envMapIntensity=.55}
 C.env=env}
const mt=new T.MeshPhysicalMaterial({roughness:.3,clearcoat:.8,clearcoatRoughness:.2,envMap:C.env,envMapIntensity:.6}),
 ms=new T.InstancedMesh(new T.CapsuleGeometry(.047,.27,4,8),mt,N);ms.frustumCulled=false;W.add(ms);C.cache=()=>{ms.visible=false};
const V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),col=c=>new T.Color(c).convertSRGBToLinear(),al=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const pal=l=>l.map(col),P0=pal(['#ff5a4a','#ff7d5c','#ff9dbb']),P1=pal(['#43191d','#7a2430','#a2323d']),P2=pal(['#ffd257','#ff5a4a','#ffffff','#5fb9ee']),P3=pal(['#ff5a4a','#ffd257','#ff9dbb','#ffffff']);
const F0=[...Array(N)].map((_,i)=>{const t=i/N;
 // 0 : soleil, des rayons autour du logo
 const ray=i%44,a0=ray/44*Math.PI*2,k0=Math.floor(i/44)/Math.ceil(N/44),r0=2.55+k0*(ray%2?1.02:.6),d0=V(Math.cos(a0),Math.sin(a0),0),f0={p:d0.clone().multiplyScalar(r0).add(V(0,2.5,-1.75)),d:d0,c:P0[ray%2?0:k0>.5?2:1]};
 // 1 : pluie. Chaque goutte a son couloir, sa vitesse et un rang : plus la journée pèse, plus il en tombe
 const f1={p:V((al(i,1)-.5)*6.5,al(i,2)*7,-1.1-al(i,3)*2.2),d:V(.16,1,0).normalize(),c:P1[i%3],vit:3.4+al(i,4)*2.2,rang:al(i,5)};
 // 2 : confettis qui s’envolent
 const a2=i*OR,y2=1-2*(i+.5)/N,q2=Math.sqrt(1-y2*y2),d2=V(Math.cos(a2)*q2,y2,Math.sin(a2)*q2),f2={p:d2.clone().multiplyScalar(2.6+al(i,2)*1.5).multiply(V(1,.95,.5)).add(V(0,2.75,-2.3)),d:V(al(i,3)-.5,al(i,4)-.5,al(i,5)-.5).normalize(),c:P2[i%4]};
 // 3 : arche de théâtre à quatre bandes
 const ba=i%4,u=al(i,6)*.5+(Math.floor(i/4)+.5)/Math.ceil(N/4)*Math.PI,r3=2.5+ba*.33,cy=Math.min(Math.PI,u%Math.PI),d3=V(Math.cos(cy),Math.sin(cy),0),f3={p:d3.clone().multiplyScalar(r3).multiply(V(1,1.32,1)).add(V(0,.1,-1.3)),d:d3.clone().add(V(0,0,.55)).normalize(),c:P3[ba]};
 return[f0,f1,f2,f3].map(f=>({...f,q:new T.Quaternion().setFromUnitVectors(UP,f.d)}))});
const m4=new T.Matrix4,p=V(0,0,0),pa=V(0,0,0),pb=V(0,0,0),q=new T.Quaternion,qr=new T.Quaternion,Z1=V(0,0,1),s=V(1,1,1),c=new T.Color,pousse=new Float32Array(N);let t0=null;
const ou=(i,k,t,o,v)=>{const f=F0[i][k];v.copy(f.p);
 if(k==0){v.sub(V(0,2.5,0));v.applyAxisAngle(Z1,t*.06);v.y+=2.5;v.addScaledVector(f.d,Math.sin(t*1.8+(i%44)*.9)*.07)}
 else if(k==1){const H=o.nar?5.3:6.9;v.y=((v.y-t*f.vit)%H+H)%H;v.x+=(v.y-3)*.16}
 else if(k==2){v.y+=Math.sin(t*.8+i)*.14;v.x+=Math.cos(t*.6+i*1.7)*.14}
 if(o.nar&&k!=1){const g=[.7,1,.64,.84][k],y0=[2.5,0,1.9,0][k];v.x*=g;v.y=y0+(v.y-y0)*g}
 return v};
// Part visible : sous la pluie, elle dépend du poids, et chaque goutte rétrécit aux deux bouts de sa chute
const part=(i,k,o,v)=>{if(k!=1)return 1;const f=F0[i][1],H=o.nar?5.3:6.9,on=sm(((o.poids/4)*.62+.02-f.rang)*12);return on*sm(v.y*2)*sm((H-v.y)*2)};
const sm=x=>(x=Math.min(1,Math.max(0,x)))*x*(3-2*x);
C.decor=(t,dt,o)=>{ms.visible=o.on;if(!o.on)return;t0??=t;const calme=CALM?0:t,i0=Math.min(3,Math.floor(o.sp)),j0=Math.min(3,i0+1),e=o.sp-i0;ms.scale.setScalar(1);
 let mx=99,my=99;if(o.souris&&o.souris[0]>=0){mx=((o.souris[0]-o.w/2)/o.px-W.position.x)/W.scale.x;my=(2.55-(o.souris[1]-o.h/2)/o.px-W.position.y)/W.scale.x}
 const nait=CALM?1:(t-t0-.7)/1.1;
 for(let i=0;i<N;i++){const r=al(i,9),k=sm((e-.16-r*.2)/.5),A=F0[i][i0],B=F0[i][j0];ou(i,i0,calme,o,pa);ou(i,j0,calme,o,pb);p.lerpVectors(pa,pb,k);const arc=Math.sin(k*Math.PI);p.addScaledVector(A.d,arc*.9);
  q.copy(A.q);if(i0==0)q.premultiply(qr.setFromAxisAngle(Z1,calme*.06));q.slerp(B.q,k);if(i0==2||j0==2)q.multiply(qr.setFromAxisAngle(Z1,calme*.5*(i0==2?1-k:k)*(r-.5)*3));
  // la souris écarte les bâtonnets
  const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy),but=d<1.15?(1-d/1.15)*.75:0;pousse[i]+=(but-pousse[i])*Math.min(1,dt*7);if(d>.001&&d<3){p.x+=dx/d*pousse[i];p.y+=dy/d*pousse[i]}
  const n=sm(nait-r*.5+.0);s.setScalar(Math.max(.0001,n*((1-k)*part(i,i0,o,pa)+k*part(i,j0,o,pb))*(i0==2||j0==2?1-.15*arc:1)));m4.compose(p,q,s);ms.setMatrixAt(i,m4);ms.setColorAt(i,c.lerpColors(A.c,B.c,k))}
 ms.instanceMatrix.needsUpdate=true;ms.instanceColor.needsUpdate=true}}
