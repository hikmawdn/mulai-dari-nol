// Orang di gang dan tangan pemain. Cahayanya diambil dari titik ukur (ukur.json), jadi ikut pagi, siang, sore, dan malam.
import * as T from 'three';
import {buatTokoh} from './tokoh.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),klip={},qA=new T.Quaternion(),qB=new T.Quaternion();let jam=0,ukuran=null;export const maju_=d=>{jam+=d};
export async function muatGerak(j){if(klip[j])return;const d=await(await fetch(`./gerak_${j}.json`)).json();for(const k in d){d[k].Q=new Int16Array(Uint8Array.from(atob(d[k].q),c=>c.charCodeAt(0)).buffer);delete d[k].q}klip[j]=d}
const titikUkur=async()=>ukuran??=await(await fetch('./ukur.json')).json();
// ---- bahan yang diterangi titik ukur
export function terangi(m,uSH,opsi={}){m.envMapIntensity=opsi.pantul??.5;m.onBeforeCompile=s=>{s.uniforms.uSH=uSH;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSH[9];').replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
iblIrradiance=vec3(0.);{vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
vec3 e=uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*n.x*n.z+uSH[8]*(n.x*n.x-n.y*n.y);
e=max(e,uSH[0]*.25);irradiance+=mix(e,uSH[0],.18)*3.14159;radiance*=clamp(dot(uSH[0],vec3(.33))*2.,.05,1.);}`)};m.customProgramCacheKey=()=>'orang';m.needsUpdate=true}
export const pakaiUkuran=j=>ukuran=j;
export const kosongSH=()=>({value:Array.from({length:9},()=>V(0,0,0))});
export function isiSH(uSH,x,y,z,w,kedap){if(!ukuran||!ukuran.sh[w])return;const L=ukuran.t.map((t,i)=>[t[3]===kedap||!kedap?Math.hypot(t[0]-x,t[1]-y,(t[2]-z)*.6):1e9,i]).sort((a,b)=>a[0]-b[0]).slice(0,3),b=L.map(l=>1/(l[0]*l[0]+.02)),j=b[0]+b[1]+b[2],S=ukuran.sh[w];for(let k=0;k<9;k++){const v=uSH.value[k].set(0,0,0);L.forEach((l,i)=>{const s=S[l[1]],q=b[i]/j;v.x+=s[k*3]*q;v.y+=s[k*3+1]*q;v.z+=s[k*3+2]*q})}}
// ---- gerak tubuh
export class Badan{constructor(t,j){this.t=t;this.j=j;this.k=null;this.w=0;this.b=1;this.lama={};this.bicara=0;this.kd=2;this.tol=0;this.ang=0}
main(n){if(this.k===n)return;const a=!this.k;for(const b in this.t.tul)this.lama[b]=this.t.tul[b].quaternion.clone();this.lp=this.t.tul.akar.position.clone();this.k=n;this.w=n==='jalan'?0:Math.random()*2;this.b=a?1:0}
maju(dt,laju=1){const c=klip[this.j][this.k],t=this.t,N=c.n,L=c.t.length;this.w=(this.w+dt*laju)%(N/c.fps);const f=this.w*c.fps,a=Math.floor(f)%N,b=(a+1)%N,u=f-Math.floor(f);this.b=Math.min(1,this.b+dt/.35);
c.t.forEach((n,i)=>{const o=t.tul[n];if(!o)return;const x=(a*L+i)*4,y=(b*L+i)*4;qA.set(c.Q[x],c.Q[x+1],c.Q[x+2],c.Q[x+3]).normalize();qB.set(c.Q[y],c.Q[y+1],c.Q[y+2],c.Q[y+3]).normalize();qA.slerp(qB,u);if(this.b<1&&this.lama[n])o.quaternion.slerpQuaternions(this.lama[n],qA,this.b);else o.quaternion.copy(qA)});
const p=c.p[a],r=c.p[b],i=t.ist.akar,P=t.tul.akar.position;P.set(i.x+p[0]+(r[0]-p[0])*u,i.y+p[1]+(r[1]-p[1])*u,i.z+p[2]+(r[2]-p[2])*u);if(this.b<1&&this.lp)P.lerpVectors(this.lp,P.clone(),this.b);
// kepala menoleh ke pemain
this.tol+=((this.tatap?1:0)-this.tol)*Math.min(1,dt*3);if(this.tol>.02&&this.mata){const H=t.tul.Head;H.updateWorldMatrix(true,false);const hq=H.getWorldQuaternion(new T.Quaternion()),hp=H.getWorldPosition(V()),dp=V(0,-.06,1).normalize().applyQuaternion(hq),tj=this.mata.clone().sub(hp).add(V(0,-.09,0)).normalize();qA.setFromUnitVectors(dp,tj);const sd=2*Math.acos(Math.min(1,Math.abs(qA.w))),lm=Math.min(1,1.05/(sd||1))*.88*this.tol;qB.identity().slerp(qA,lm);const pq=H.parent.getWorldQuaternion(new T.Quaternion()).invert();H.quaternion.copy(pq.multiply(qB).multiply(hq))}
this.kd-=dt;if(this.kd<0)this.kd=2.2+Math.random()*3;t.wajah(/EyeBlink/,this.kd<.16?.1+1.02*Math.sin(this.kd/.16*Math.PI):.1);t.wajah(/CheekSquint/,.18);t.wajah(/EyeSquint/,.08);this.bicara=Math.max(0,this.bicara-dt);const s=this.bicara>0;t.wajah(/^aa$/,s?Math.max(0,Math.sin(jam*13)*.5+Math.sin(jam*7.3)*.5)*.45:0);t.wajah(/^O$/,s?Math.max(0,Math.sin(jam*5))*.25:0);t.wajah(/MouthSmile/,this.ramah?.32:.14)}}
// ---- siapa, di mana, sedang apa. arah = sudut hadap pada denah (0 = ke timur/warung, 90 = ke arah kamar)
export const ORANG={
tini:{nama:'Bu Tini',id:'n1',j:'f',kulit:0xe8c4a0,balon:'#ffe0d3',tinta:'#6d3322',jadwal:()=>({x:17.86,y:-3.5,arah:180,g:'diam',z:'W'})},
rt:{nama:'Pak RT',id:'k1',j:'m',kulit:0xe6c6a8,balon:'#e2efd6',tinta:'#33502a',jadwal:w=>w==='siang'?{x:4.55,y:-3.15,arah:35,g:'diam',z:'G'}:{x:7.5,y:-.43,arah:-90,g:'duduk',z:'G',dy:.01}},
rani:{nama:'Mbak Rani',id:'a5',kr:'b',j:'f',kulit:0xf2d6ba,balon:'#e9e0f8',tinta:'#4b3a72',jadwal:w=>w==='pagi'?{x:15.55,y:-2.75,arah:-25,g:'diam',z:'W'}:w==='siang'?{x:1.45,y:-4.18,arah:80,g:'diam',z:'G'}:w==='sore'?{jalur:[[-4.6,-3.5],[10.6,-3.5]],g:'jalan',z:'G',x:9,y:-3.5,arah:180}:{x:14.9,y:-2.35,arah:-20,g:'diam',z:'W'}},
yoga:{nama:'Mas Yoga',id:'b4',j:'m',kulit:0xf0d2b4,jadwal:w=>w==='pagi'?{jalur:[[-4.4,-2.6],[11,-2.6]],g:'jalan',z:'G',x:-2,y:-2.6,arah:0}:w==='siang'?{x:200,y:0,arah:0,g:'diam',z:'G'}:w==='sore'?{x:4.35,y:-1.75,arah:-70,g:'diam',z:'G'}:{x:8.35,y:-3.6,arah:-10,g:'diam',z:'G'}},
wulan:{nama:'Mbak Wulan',id:'a2',j:'f',kulit:0xf0d2b4,jadwal:w=>w==='pagi'?{x:-1.25,y:-2.05,arah:-120,g:'diam',z:'G'}:w==='siang'?{x:200,y:1,arah:0,g:'diam',z:'G'}:w==='sore'?{jalur:[[13.5,-3.05],[-3.6,-3.05]],g:'jalan',z:'G',x:12,y:-3.05,arah:180}:{x:.35,y:-1.9,arah:-60,g:'diam',z:'G'}},
udin:{nama:'Bang Udin',id:'p2',j:'m',kulit:0xe6c6a8,jadwal:w=>w==='sore'||w==='malam'?{x:10.85,y:-3.75,arah:125,g:'diam',z:'G'}:{x:200,y:2,arah:0,g:'diam',z:'G'}},
kurir:{nama:'Mas Eko',id:'b1',j:'m',kulit:0xe0bc98,jadwal:w=>w==='siang'?{jalur:[[13.5,-2.75],[-3.5,-2.75]],g:'jalan',z:'G',x:10,y:-2.75,arah:180}:w==='pagi'?{x:12.2,y:-2.2,arah:-150,g:'diam',z:'G'}:{x:200,y:3,arah:0,g:'diam',z:'G'}}};
const bayang=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(0,0,0,.62)');r.addColorStop(.5,'rgba(0,0,0,.3)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new T.CanvasTexture(c)};let tB;
export class Orang{constructor(S,M){this.S=S;this.M=M;this.L=[];this.w=null}
async muat(){await titikUkur();for(const k in ORANG){const o=ORANG[k];try{await muatGerak(o.j);const t=await buatTokoh(o.id,o.kr||''),b=new Badan(t,o.j),uSH=kosongSH();t.mats.forEach((m,i)=>{terangi(m,uSH,{pantul:.35});if(i===1)m.color.setHex(o.kulit);m.envMap=this.M.env?.('G')||null});t.mesh.castShadow=t.mesh.receiveShadow=false;
const g=new T.Group();g.add(t.akar);const s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tB??=bayang(),transparent:true,depthWrite:false,toneMapped:false}));s.rotation.x=-Math.PI/2;s.position.y=.014;s.scale.set(.85,.75,1);g.add(s);
const q={k,o,t,b,g,uSH,s,x:0,y:0,yaw:0,maju:1,obrol:false};this.L.push(q);this.S.add(g);if(this.w)this.suasana(this.w)}catch(e){console.error('tokoh',k,e)}}}
tempat(q){const p=q.p=q.o.jadwal(this.w);q.x=p.x;q.y=p.y;q.yaw=(p.arah+90)*Math.PI/180;q.b.main(p.g);q.s.visible=p.g!=='duduk'&&q.k!=='tini';this.pasang(q)}
pasang(q){q.g.position.set(q.x,(q.p.dy||0),-q.y);q.g.rotation.y=q.yaw}
suasana(w){this.w=w;for(const q of this.L){this.tempat(q);for(const m of q.t.mats)m.envMap=this.M.env?.(q.p.z)||null;isiSH(q.uSH,q.x,q.y,1.35,w,q.p.z)}}
ukuran(j){ukuran=j}
cari(k){return this.L.find(q=>q.k===k)}
kepala(q,v){return q.t.tul.Head.getWorldPosition(v).add(V(0,.09,0))}
halang(x,y){for(const q of this.L)if(q.k!=='tini'&&Math.hypot(q.x-x,q.y-y)<(q.p.g==='duduk'?.45:.38))return true;return false}
tiap(d,b){maju_(d);for(const q of this.L){if(!q.p)continue;const dx=b.x-q.x,dy=b.y-q.y,r=Math.hypot(dx,dy),jauh=b.x<3.3&&b.y>-.05?q.k!=='rani'&&q.k!=='tini'?false:q.x>6:false;q.g.visible=!jauh&&!(b.y>.6&&q.x>4);if(!q.g.visible)continue;
let laju=1;if(q.p.jalur){const[A,B]=q.p.jalur,T_=q.maju>0?B:A,berhenti=q.obrol||r<1.15;if(berhenti){q.b.main('diam');q.tujuYaw=Math.atan2(dx,-dy)}else{q.b.main('jalan');const l=1.02,ex=T_[0]-q.x;if(Math.abs(ex)<.2)q.maju*=-1;else q.x+=Math.sign(ex)*l*d;q.tujuYaw=Math.sign(ex)>0?Math.PI/2:-Math.PI/2;laju=.95}
let s=q.tujuYaw-q.yaw;s=Math.atan2(Math.sin(s),Math.cos(s));q.yaw+=s*Math.min(1,d*4);this.pasang(q);if((q.hit=(q.hit||0)+d)>.25){q.hit=0;isiSH(q.uSH,q.x,q.y,1.35,this.w,'G')}}
else if(q.p.g!=='duduk'){const tj=q.obrol?Math.atan2(dx,-dy):(q.p.arah+90)*Math.PI/180;let s=tj-q.yaw;s=Math.atan2(Math.sin(s),Math.cos(s));if(Math.abs(s)>.002){q.yaw+=s*Math.min(1,d*4);this.pasang(q)}}
// sudut pemain terhadap arah hadap orang itu
let a=Math.atan2(dx,-dy)-q.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));q.b.tatap=r<4.2&&Math.abs(a)<1.7;q.b.mata=(q.b.mata||V()).set(b.x,b.tinggi,-b.y);q.b.ramah=r<4.2;
if(!q.p.jalur&&q.p.g!=='duduk')q.b.main(q.obrol&&q.b.bicara>0?'obrol':'diam');q.b.maju(d,laju);q.sesudah?.(q)}}}
// ---- tangan pemain
export class Tangan{constructor(K,M){this.K=K;this.M=M;this.akar=new T.Group();K.add(this.akar);this.uSH=kosongSH();this.t=0;this.aksi=null}
async muat(id){await titikUkur();if(this.id===id)return;this.id=id;const t=await buatTokoh(id);if(this.id!==id)return;this.akar.clear();this.tk=t;const g=t.mesh.geometry,J=g.attributes.skinIndex,W=g.attributes.skinWeight,nm=t.mesh.skeleton.bones.map(b=>Object.keys(t.tul).find(k=>t.tul[k]===b)),ok=v=>{let m=0,k=0;for(let i=0;i<4;i++){const w=W.array[v*4+i];if(w>m){m=w;k=J.array[v*4+i]}}return/^R_(Forearm|Hand|Finger|UpperArm)/.test(nm[k])};
const I=g.index.array,F=[],G=[];for(const gr of g.groups){const s=F.length;for(let i=gr.start;i<gr.start+gr.count;i+=3)if(ok(I[i])&&ok(I[i+1])&&ok(I[i+2]))F.push(I[i],I[i+1],I[i+2]);if(F.length>s)G.push([s,F.length-s,gr.materialIndex])}
g.clearGroups();G.forEach(x=>g.addGroup(...x));g.setIndex(F);t.mats.forEach(m=>terangi(m,this.uSH,{pantul:.3}));t.mesh.castShadow=t.mesh.receiveShadow=false;t.mesh.renderOrder=5;
t.akar.rotation.y=Math.PI;const b=t.ist.R_UpperArm;t.akar.position.set(.22+b.x,-.3-b.y,-.02+b.z);this.akar.add(t.akar);
this.gelas=new T.Mesh(new T.LatheGeometry([[0,0],[.026,0],[.036,.105],[.033,.105],[.024,.006],[0,.006]].map(a=>new T.Vector2(...a)),24),new T.MeshStandardMaterial({color:0xcfe4ea,roughness:.12,transparent:true,opacity:.42,side:T.DoubleSide}));this.air=new T.Mesh(new T.CylinderGeometry(.032,.0255,.07,20),new T.MeshStandardMaterial({color:0x9fd0e0,roughness:.1,transparent:true,opacity:.75}));this.air.position.y=.042;this.gelas.add(this.air);
this.botol=new T.Mesh(new T.LatheGeometry([[0,0],[.03,0],[.032,.01],[.032,.13],[.027,.155],[.013,.18],[.013,.2],[0,.2]].map(a=>new T.Vector2(...a)),22),new T.MeshStandardMaterial({color:0xa9d4ea,roughness:.12,transparent:true,opacity:.6}));
{const c=document.createElement('canvas');c.width=256;c.height=112;const x=c.getContext('2d');x.fillStyle='#8fb7c9';x.fillRect(0,0,256,112);x.fillStyle='#cfe3ea';x.fillRect(8,8,240,96);x.fillStyle='#5f93ab';for(let i=0;i<7;i++){x.beginPath();x.arc(70,56,40-i*5.500,0,7);x.lineWidth=1.500;x.strokeStyle='#5f93ab';x.stroke()}x.font='700 26px sans-serif';x.fillText('UANG GAME',104,50);x.font='600 18px sans-serif';x.fillText('buat jajan',122,80);const k=new T.CanvasTexture(c);k.colorSpace=T.SRGBColorSpace;this.uang=new T.Mesh(new T.PlaneGeometry(.13,.057,6,1),new T.MeshStandardMaterial({map:k,roughness:.8,side:T.DoubleSide}))}
this.roti=new T.Mesh(new T.CapsuleGeometry(.03,.06,6,14),new T.MeshStandardMaterial({color:0xc98a48,roughness:.85}));
for(const k of['gelas','air','botol','uang','roti'])terangi(this[k].material,this.uSH,{pantul:k==='uang'||k==='roti'?.1:1});for(const k of['gelas','botol','uang','roti']){this.akar.add(this[k]);this[k].visible=false}this.akar.visible=false}
main(n){if(!this.tk)return;this.aksi=n;this.t=0;const e=this.M.env?.(this.M.zona()),z=this.M.zona(),b=this.M.badan;isiSH(this.uSH,b.x,b.y,1.3,this.M.suasana,z);for(const m of[...this.tk.mats,...['gelas','air','botol','uang','roti'].map(k=>this[k].material)])m.envMap=e||null}
// titik kamera ke titik tubuh
lok(x,y,z){return V(-(x-this.tk.akar.position.x),y-this.tk.akar.position.y,-(z-this.tk.akar.position.z))}
tiap(d){const n=this.aksi;if(!n){if(this.tk)this.akar.visible=false;return}this.t+=d;const P=POSE[n],u=this.t/P.lama;if(u>=1){this.aksi=null;this.akar.visible=false;return}this.akar.visible=true;
// susun titik kunci: [waktu, x, y, z, putar benda]
const K=P.k;let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const A=K[i],B=K[i+1],s=Math.max(0,Math.min(1,(u-A[0])/(B[0]-A[0]))),e=s*s*(3-2*s),m=j=>A[j]+(B[j]-A[j])*e;let x=m(1),y=m(2),z=m(3);const mr=m(4)||0;if(P.getar)z+=P.getar(u);
const t=this.tk,L=(a,b,c)=>V(-a,b,-c);t.ik('R_UpperArm','R_Forearm','R_Hand',this.lok(x,y,z),this.lok(.75,-.75,-.05));const rx=V(1,0,0),jr=V(...P.jari).normalize().applyAxisAngle(rx,mr),sm=V(...P.samping);sm.addScaledVector(jr,0).applyAxisAngle(rx,mr);sm.addScaledVector(jr,-sm.dot(jr)).normalize();t.tangan('R',V(-jr.x,jr.y,-jr.z),V(-sm.x,sm.y,-sm.z),P.lipat);
const pg=t.posisi('R_Hand'),A0=t.akar.position,tn=V(A0.x-pg.x,A0.y+pg.y,A0.z-pg.z),tp=V().crossVectors(sm,jr);// arah telapak
for(const b of['gelas','botol','uang','roti'])this[b].visible=P.benda===b;if(P.benda){const q=this[P.benda],f=P.geser;q.position.copy(tn).addScaledVector(jr,f[0]).addScaledVector(tp,f[1]).addScaledVector(sm,f[2]);if(P.benda==='uang')q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(jr,V().crossVectors(tp,jr),tp));else q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V().crossVectors(sm,tp).negate(),sm,tp));if(P.benda==='gelas')this.air.scale.y=Math.max(.05,1-Math.max(0,u-.4)*2.2)}}}
const POSE={
pintu:{lama:1.15,lipat:.45,jari:[-.25,.3,-1],samping:[-.25,1,.1],k:[[0,.3,-.5,-.25,0],[.38,.12,-.1,-.5,0],[.62,.07,-.1,-.55,0],[1,.32,-.58,-.25,0]]},
ketuk:{lama:1.3,lipat:1.35,jari:[-.15,.5,-1],samping:[-1,.1,-.1],getar:u=>u>.32&&u<.78?-.05*Math.abs(Math.sin((u-.32)*20.500)):0,k:[[0,.3,-.5,-.25,0],[.3,.1,-.02,-.42,0],[.78,.1,-.02,-.42,0],[1,.32,-.58,-.25,0]]},
minum:{lama:2.6,lipat:.62,jari:[-.5,.05,-.85],samping:[0,1,0],benda:'gelas',geser:[.084,.042,-.045],k:[[0,.36,-.52,-.34,0],[.24,.13,-.09,-.38,0],[.42,.09,-.08,-.29,.45],[.78,.09,-.065,-.27,.8],[1,.36,-.56,-.34,0]]},
botol:{lama:2.6,lipat:.62,jari:[-.5,.05,-.85],samping:[0,1,0],benda:'botol',geser:[.085,.036,-.06],k:[[0,.36,-.52,-.34,0],[.24,.13,-.1,-.4,0],[.42,.09,-.09,-.3,.55],[.78,.09,-.075,-.28,.85],[1,.36,-.56,-.34,0]]},
makan:{lama:2.1,lipat:.62,jari:[-.6,.3,-.7],samping:[.2,.9,.2],benda:'roti',geser:[.095,.045,.01],k:[[0,.36,-.52,-.34,0],[.28,.13,-.1,-.38,0],[.5,.11,-.09,-.26,.2],[.8,.11,-.09,-.26,.2],[1,.36,-.56,-.34,0]]},
bayar:{lama:1.6,lipat:.4,jari:[-.45,.1,-1],samping:[-.55,1,.1],benda:'uang',geser:[.165,.02,.03],k:[[0,.34,-.5,-.28,0],[.35,.13,-.11,-.42,0],[.72,.11,-.09,-.5,0],[1,.34,-.56,-.28,0]]}};
