// Dunia realistis (kamar kos, gang, dan warung) dengan kamera orang pertama. Dipasang ke game lewat buatDunia().
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
import {Orang,Tangan,ORANG,terangi,kosongSH,isiSH} from './orang.js';
// AgX dengan kontras dan warna sedikit dinaikkan
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\([^}]*}/,'vec3 CustomToneMapping(vec3 color){vec3 c=AgXToneMapping(color);c=pow(max(c,vec3(0.)),vec3(1.22))*1.12;float l=dot(c,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),c,1.24),0.,1.);}');
const NADA={pagi:{R:3.1,G:1.45,s:1.1},siang:{R:2.9,G:1.12,s:1.2},sore:{R:3.2,G:1.75,s:1.15},malam:{R:1.75,G:2.9,s:.2}};
export const waktuDari=m=>m<300||m>=1080?'malam':m<600?'pagi':m<915?'siang':'sore';
const TEMPAT={kamar:[2.1,2.75,2.8,-.08],bangun:[1.65,2.5,2.7,-.05],teras:[2.6,-1.15,-2.2,0],rumah:[-.8,-1.2,-2.0,0],halte:[14.4,3.3,2.85,0],kafe:[14.6,-8.4,.1,0]};
export async function buatDunia({menit:D0,R,ukuran,sentuh,lapis,ana,maju:lapor=()=>{},bunyi,tangan:idTangan,rani,ganti:gantiO}){
const S=new T.Scene(),K=new T.PerspectiveCamera(64,1,.04,90);K.rotation.order='YXZ';S.add(K);let L=1,H=1;
const ukur=()=>{[L,H]=ukuran();K.aspect=L/H;K.fov=L/H>1.9?58:L/H<1.2?72:64;K.updateProjectionMatrix()};ukur();
// ---- muat berkas dengan kemajuan
const jejak={},besar={'dunia.glb':18e6,'peta.json':1.6e5,suasana:3.5e6};let hitung=true,ukurKota=null;
const catat=(n,v)=>{if(!hitung)return;jejak[n]=v;let a=0,b=0;for(const k in besar){b+=besar[k];a+=besar[k]*Math.min(1,jejak[k]||0)}lapor(a/b)};
const ambil=async(n,kn=n)=>{const r=await fetch('./'+n);if(!r.ok)throw Error(n+' '+r.status);if(!r.body)return r.arrayBuffer();const t=[],d=r.body.getReader();let k=0;for(;;){const{done,value}=await d.read();if(done)break;t.push(value);k+=value.length;catat(kn,k/(besar[kn]||4e6))}catat(kn,1);return new Blob(t).arrayBuffer()};
// dunia.glb dipecah 4 supaya muat di unggahan GitHub, disatukan lagi di sini
const ambilDunia=async()=>{const m=[0,0,0,0],p=await Promise.all(m.map(async(_,i)=>{const r=await fetch('./dunia_'+(i+1)+'.bin');if(!r.ok)throw Error('dunia_'+(i+1)+'.bin '+r.status);if(!r.body)return r.arrayBuffer();const t=[],d=r.body.getReader();for(;;){const{done,value}=await d.read();if(done)break;t.push(value);m[i]+=value.length;catat('dunia.glb',m.reduce((a,b)=>a+b)/17815564)}return new Blob(t)}));catat('dunia.glb',1);return new Blob(p).arrayBuffer()};
const gambar=async(d,balik)=>{const b=await createImageBitmap(new Blob([d]),{imageOrientation:balik?'flipY':'none'}),t=new T.Texture(b);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t},petaC=async d=>{const t=await gambar(d);t.channel=1;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t};
const uT={value:0},uRata={R:{value:.14},G:{value:.5},W:{value:.5}},uRt={value:1},uLt={value:null},lmMat={R:[],G:[],W:[]},envMat={R:[],G:[],W:[]},jala=[],jendelaMalam=[];let kiniEnv={},peta,dunia={},suasana=null,buang=[],eks=null;const pm=new T.PMREMGenerator(R);
const env=b=>{const d=new RGBELoader().parse(b),t=new T.DataTexture(d.data,d.width,d.height,T.RGBAFormat,d.type);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.flipY=true;t.needsUpdate=true;const q=pm.fromEquirectangular(t);t.dispose();return q};
const kb=new T.Mesh(new T.SphereGeometry(80,48,24),new T.MeshBasicMaterial({side:T.BackSide,depthWrite:false}));kb.scale.x=-1;kb.renderOrder=-1;S.add(kb);
async function muatSuasana(w){const b=await ambil(`suasana_${w}.bin`,'suasana'),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),u=k=>b.slice(4+n+h[k][0],4+n+h[k][0]+h[k][1]);const[rb,rt,gb,wb,lk]=await Promise.all([petaC(u('lm_Rb_*.webp')),petaC(u('lm_Rt_*.webp')),petaC(u('lm_Gb_*.webp')),petaC(u('lm_Wb_*.webp')),gambar(u('langit_*.jpg'),1)]);return{w,c:u('cahaya_*.bin'),rb,rt,gb,wb,lk,er:u('env_R_*.hdr'),eg:u('env_G_*.hdr'),ew:u('env_W_*.hdr')}}
function pasangSuasana(d){const I=peta.waktu[d.w],lama=buang;buang=[d.rb,d.rt,d.gb,d.wb,d.lk];
const E={R:env(d.er),G:env(d.eg),W:env(d.ew)};buang.push(E.R,E.G,E.W);kiniEnv={R:E.R.texture,G:E.G.texture,W:E.W.texture};
for(const[a,t]of[['R',d.rb],['G',d.gb],['W',d.wb]]){for(const m of lmMat[a]){m.lightMap=t;m.lightMapIntensity=Math.PI*I.r[a+'b']}for(const m of envMat[a])m.envMap=E[a].texture}
uLt.value=d.rt;uRt.value=I.r.Rt/I.r.Rb;uRata.R.value={siang:.14,malam:.22}[d.w]||.1;uRata.G.value=uRata.W.value={siang:.5,malam:.12}[d.w]||.32;
for(const[w,st,mi,pi,off,n]of peta.titik){if(w!==d.w)continue;const g=jala[mi+'_'+pi];if(g)g.setAttribute(st==='b'?'cA':'cB',new T.BufferAttribute(new Uint8Array(d.c,off,n),4,true))}
kb.material.map=d.lk;kb.material.color.setScalar(NADA[d.w].s);kb.material.needsUpdate=true;kb.rotation.y=-I.putar;suasana=d.w;eks=null;nyala(d.w==='malam');orang.suasana(d.w);terangiTempel();for(const x of lama)x.dispose()}
const lampu=[[1.05,-.8,2.36],[6.6,-.8,2.36],[-3.6,-.8,2.36],[3.95,-2.35,4.5],[12.75,.9,4.6],[16.3,-3.3,2.24]].map(([x,y,z],i)=>{const g=new T.Group(),besar=i===3||i===4;g.position.set(x,z,-y);const b=new T.Mesh(new T.SphereGeometry(besar?.075:.05,16,12),new T.MeshBasicMaterial({color:0xd9d4c8}));const f=new T.Mesh(new T.CylinderGeometry(.03,besar?.13:.05,besar?.09:.06,16),new T.MeshBasicMaterial({color:0x2a2a2a}));f.position.y=besar?.08:.07;g.add(b,f);if(besar){const t=new T.Mesh(new T.CylinderGeometry(.016,.016,.46,8),f.material);t.rotation.x=i===3?Math.PI/2:0;t.rotation.z=i===4?Math.PI/2:0;t.position.set(i===4?-.23:0,.1,i===3?-.23:0);g.add(t)}
const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),r=q.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,214,150,.75)');r.addColorStop(.25,'rgba(255,190,110,.22)');r.addColorStop(1,'rgba(255,180,90,0)');q.fillStyle=r;q.fillRect(0,0,64,64);const h=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));h.scale.setScalar(besar?1.5:.7);g.add(h);S.add(g);return{b,h,f}});
function nyala(v){for(const l of lampu){l.b.material.color.set(v?0xffd9a0:0xbdb8ac).multiplyScalar(v?1.6:.55);l.f.material.color.setHex(v?0x0b0a09:0x24221f);l.h.visible=v}for(const m of jendelaMalam){m.emissive.setHex(v?0xffb766:0);m.emissiveIntensity=v?.13:0}}
let antre=Promise.resolve();const gantiSuasana=w=>antre=antre.then(async()=>{if(w!==suasana)pasangSuasana(await muatSuasana(w))}).catch(e=>console.error('suasana',w,e));
// ---- benda bergerak
const pintu={tutup:0,mau:0,poros:new T.Group()},kipas={laju:0,mau:0,sudut:0,poros:new T.Group()},sumbu=new T.Vector3(-Math.sin(.35),0,-Math.cos(.35));pintu.poros.position.set(2.96,0,-.03);kipas.poros.position.set(1.42,1.08,-3.2);S.add(pintu.poros,kipas.poros);
const badan={x:2.1,y:2.75,yaw:2.8,pit:-.08,vx:0,vy:0,j:0,k:0,tinggi:1.58},zona=()=>badan.y>-.05&&badan.x<3.3?'R':badan.x>11.5?'W':'G',vK=new T.Vector3();
if(rani){ORANG.rani.id=rani[0];ORANG.rani.kr=rani[1]}for(const k in gantiO||{}){ORANG[k].id=gantiO[k][0];ORANG[k].kr=gantiO[k][1]}
const orang=new Orang(S,{env:z=>kiniEnv[z]}),tangan=new Tangan(K,null);
// ---- benda tambahan yang ikut diterangi: ATM, halte, papan kafe, paket, dan barang yang dibeli
const tempelan=[];const terangiTempel=()=>{for(const q of tempelan){isiSH(q.u,q.x,q.y,q.t||1,suasana,q.z);for(const m of q.m)m.envMap=kiniEnv[q.z]||null}};
const std=o=>new T.MeshStandardMaterial({roughness:.7,...o}),kotak=(w,h,d)=>new T.BoxGeometry(w,h,d),kanvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
function tempel(g,x,y,z,opsi={}){const u=kosongSH(),ms=new Set;g.traverse(o=>{o.castShadow=o.receiveShadow=false;if(o.isMesh&&o.material.isMeshStandardMaterial){const asli=o.material;let m=[...ms].find(q=>q.userData.asli===asli);if(!m){m=opsi.salin?asli.clone():asli;m.userData={asli};terangi(m,u,{pantul:.4});ms.add(m)}o.material=m}});const q={g,u,m:[...ms],x,y,z,t:opsi.t};tempelan.push(q);S.add(g);if(suasana)terangiTempel();return q}
const bayangan=(w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:kanvas(64,64,(c)=>{const r=c.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(0,0,0,.6)');r.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.045;return m};
const halangK=[];// [x0,x1,y0,y1]
{// ATM di tembok barat jalan
const g=new T.Group(),bd=std({color:0xe9ebea,roughness:.45}),bi=std({color:0x1f4f8f,roughness:.5}),hi=std({color:0x1c2026,roughness:.4}),m=(ge,ma,x,y,z)=>{const q=new T.Mesh(ge,ma);q.position.set(x,y,z);g.add(q);return q};m(kotak(.62,1.62,.5),bd,0,.81,0);m(kotak(.64,.26,.54),bi,0,1.62,0);m(kotak(.46,.05,.2),hi,0,.93,.27);m(kotak(.5,.42,.02),hi,0,1.22,.255);
const ly=m(new T.PlaneGeometry(.4,.3),new T.MeshBasicMaterial({map:kanvas(256,192,(c,w,h)=>{c.fillStyle='#123a66';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='700 26px sans-serif';c.textAlign='center';c.fillText('Selamat datang',w/2,60);c.font='600 17px sans-serif';c.fillStyle='#bcd7f2';c.fillText('Saldo Anda sedang',w/2,104);c.fillText('mengumpulkan keberanian',w/2,128)}),toneMapped:false}),0,1.23,.268);ly.material.color.setScalar(.8);m(new T.PlaneGeometry(.56,.2),std({map:kanvas(256,92,(c,w,h)=>{c.fillStyle='#1f4f8f';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='800 58px sans-serif';c.textAlign='center';c.fillText('ATM',w/2,67)}),roughness:.5}),0,1.62,.272);
g.add(bayangan(1.1,.95));g.position.set(12.32,0,-2.3);g.rotation.y=Math.PI/2;tempel(g,12.7,2.3,'W');halangK.push([11.8,12.85,1.75,2.85])}
{// halte: tiang, papan, dan bangku kecil
const g=new T.Group(),bs=std({color:0x8a9094,roughness:.45,metalness:.3}),m=(ge,ma,x,y,z)=>{const q=new T.Mesh(ge,ma);q.position.set(x,y,z);g.add(q);return q};m(new T.CylinderGeometry(.03,.03,2.4,12),bs,0,1.2,0);const pp=kanvas(256,320,(c,w,h)=>{c.fillStyle='#1d5fa8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(48,34,160,112);c.fillStyle='#1d5fa8';c.fillRect(62,50,132,46);c.beginPath();c.arc(84,146,14,0,7);c.arc(172,146,14,0,7);c.fill();c.fillStyle='#fff';c.font='800 44px sans-serif';c.textAlign='center';c.fillText('HALTE',w/2,218);c.font='700 38px sans-serif';c.fillText('MELATI',w/2,264);c.font='600 20px sans-serif';c.fillStyle='#cfe2f7';c.fillText('datang kalau datang',w/2,298)});for(const s of[1,-1]){const q=m(new T.PlaneGeometry(.56,.7),std({map:pp}),0,2.08,s*.035);if(s<0)q.rotation.y=Math.PI}
const ky=std({color:0x8a5a34});m(kotak(1.1,.05,.32),ky,.85,.45,0);for(const x of[.4,1.3])m(kotak(.06,.45,.3),bs,x,.22,0);const by=bayangan(1.7,.7);by.position.x=.7;g.add(by);g.position.set(12.38,0,-3.6);g.rotation.y=Math.PI/2;tempel(g,12.8,4,'W');halangK.push([11.8,12.75,3.45,5.2])}
{// papan arah ke Kopi Sudut
const g=new T.Group(),ky=std({color:0x7a4c2a}),m=(ge,ma,x,y,z)=>{const q=new T.Mesh(ge,ma);q.position.set(x,y,z);g.add(q);return q};m(kotak(.07,1.5,.07),ky,0,.75,0);const p=kanvas(384,128,(c,w,h)=>{c.fillStyle='#f1e2c4';c.beginPath();c.moveTo(0,0);c.lineTo(w-60,0);c.lineTo(w,h/2);c.lineTo(w-60,h);c.lineTo(0,h);c.fill();c.fillStyle='#6b3a1c';c.font='800 50px sans-serif';c.fillText('Kopi Sudut',22,62);c.font='600 25px sans-serif';c.fillText('belok, lalu ikuti baunya',24,100)});m(kotak(.92,.3,.03),ky,.12,1.4,-.02).visible=false;const q=m(new T.PlaneGeometry(.96,.32),std({map:p,transparent:true,side:T.DoubleSide}),.14,1.4,.045);q.material.alphaTest=.5;g.add(bayangan(.4,.4));g.position.set(15.95,0,8.75);g.rotation.y=Math.PI-.12;tempel(g,15.6,-8.2,'W');halangK.push([15.75,16.15,-8.95,-8.55])}
const paket=(()=>{const g=new T.Group(),k=new T.Mesh(kotak(.42,.3,.32),std({map:kanvas(256,256,(c,w,h)=>{c.fillStyle='#b98a5a';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=`rgba(80,50,20,${Math.random()*.08})`;c.fillRect(0,Math.random()*h,w,1+Math.random()*3)}c.fillStyle='rgba(235,220,190,.75)';c.fillRect(0,h/2-20,w,40);c.fillStyle='#4a2c12';c.font='700 30px sans-serif';c.fillText('DARI IBU',22,60);c.font='600 19px sans-serif';c.fillText('jangan dibanting',22,84)}),roughness:.9}));k.position.y=.16;const b=bayangan(.62,.5);b.position.y=.016;g.add(k,b);g.position.set(2.72,0,-1.32);g.rotation.y=-1.35;g.visible=false;tempel(g,2.5,1.3,'R');return g})();
const barang={};// salinan barang dari game: tanaman, karpet, tumblr, rak, poster
const TEMPATB={tanaman:[1.88,0,-.24,0,.9],karpet:[1.74,.014,-2.05,Math.PI/2,.72],rak:[.13,0,-1.17,Math.PI/2,.8],poster:[.012,1.78,-1.17,Math.PI/2,.95],tumblr:[2.0,0,-1.95,0,1]};
const setBarang=(punya,asal)=>{for(const k in TEMPATB){if(punya[k]&&!barang[k]&&asal[k]){const g=asal[k].clone(true),a=TEMPATB[k];const lt=[];g.traverse(o=>{if(o.isLight)lt.push(o)});lt.forEach(o=>o.removeFromParent());g.position.set(a[0],a[1],a[2]);g.rotation.set(0,a[3],0);g.scale.setScalar(a[4]);g.visible=true;barang[k]=tempel(g,Math.min(2.6,a[0]+.5),Math.max(.6,-a[2]),'R',{salin:1})}if(barang[k])barang[k].g.visible=!!punya[k]}};
// ---- muat
const wAwal=waktuDari(D0);const[g,pt,d]=await Promise.all([ambilDunia(),ambil('peta.json'),muatSuasana(wAwal)]);peta=JSON.parse(new TextDecoder().decode(pt));await fetch('./ukur.json').then(r=>r.json()).then(j=>{ukurKota=j;orang.ukuran(j)});
const gl=await new GLTFLoader().register(q=>(q.textureLoader=new T.TextureLoader(),{name:'gambar'})).parseAsync(g,'./'),an=Math.min(sentuh?4:8,R.capabilities.getMaxAnisotropy());gl.scene.updateMatrixWorld(true);const simpul={};
gl.scene.traverse(o=>{if(/^[RGWPK][01]$/.test(o.name))simpul[o.name]=o;if(!o.isMesh)return;const as=gl.parser.associations.get(o)||{};jala[as.meshes+'_'+(as.primitives||0)]=o.geometry});
for(const n in simpul){const a=n[0],lm=n[1]==='1',D='RPK'.includes(a),z=D?'R':a;simpul[n].traverse(o=>{if(!o.isMesh)return;const m=o.material=o.material.clone();envMat[z].push(m);if(lm){lmMat[z].push(m);m.lightMap=d.rb}
m.envMapIntensity=1;m.vertexColors=false;
if(m.transparent){if(m.opacity>.98){m.transparent=false;m.alphaTest=.4;m.alphaToCoverage=true;m.side=T.DoubleSide}else m.depthWrite=false}
if(/^kaca_gelap/.test(m.name)&&z!=='R')jendelaMalam.push(m);
if(m.name==='plafon')o.position.y-=.012;
for(const k of['map','normalMap','roughnessMap'])if(m[k])m[k].anisotropy=k==='map'?an:2;
const arah=z==='R'?'vec3(-.35,.75,.55)':'vec3(-.38,.78,.5)';
m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT,uRata:uRata[z],uLt,uRt});
if(!lm)s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute vec4 cA;${D?'attribute vec4 cB;':''}varying vec3 vC;uniform float uT;`).replace('#include <begin_vertex>',`#include <begin_vertex>\nvC=${D?'mix(cA.rgb*cA.rgb,cB.rgb*cB.rgb,uT)':'cA.rgb*cA.rgb'};`);
let peta1=T.ShaderChunk.lights_fragment_maps;if(lm&&D)peta1=peta1.replace('vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );','vec4 lightMapTexel = mix(texture2D( lightMap, vLightMapUv ),texture2D( uLt, vLightMapUv )*uRt,uT);');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${lm?'':'varying vec3 vC;'}uniform float uT,uRata,uRt;uniform sampler2D uLt;`).replace('#include <lights_fragment_maps>',`${peta1}
${lm?'':`irradiance+=vC*${(8*Math.PI).toFixed(4)};`}
iblIrradiance=vec3(0.);
{vec3 aL=normalize((viewMatrix*vec4(${arah},0.)).xyz);
#ifdef USE_NORMALMAP_TANGENTSPACE
irradiance*=clamp(1.+1.1*(dot(normal,aL)-dot(nonPerturbedNormal,aL)),.45,1.6);
#endif
radiance*=clamp(dot(irradiance,vec3(.3,.6,.1))/${Math.PI.toFixed(3)}/uRata,.06,1.1);}`)};m.customProgramCacheKey=()=>z+lm+D})}
pasangSuasana(d);S.add(gl.scene);S.updateMatrixWorld(true);if(simpul.P0)pintu.poros.attach(simpul.P0);if(simpul.K0)kipas.poros.attach(simpul.K0);dunia=simpul;for(const n in simpul)if(!'PK'.includes(n[0]))simpul[n].traverse(o=>{o.matrixAutoUpdate=false});
{const l=new T.Mesh(new T.PlaneGeometry(21,.3),new T.MeshBasicMaterial({color:0x2c2a26}));l.rotation.x=-Math.PI/2;l.position.set(1.5,-.012,4.6);S.add(l)}
hitung=false;
// ---- gerak
const boleh=(x,y)=>{const i=Math.floor((x-peta.x0)/peta.c),j=Math.floor((y-peta.y0)/peta.c);if(!(j>=0&&j<peta.h&&i>=0&&i<peta.w&&peta.b[j][i]==='1'))return false;for(const h of halangK)if(x>h[0]&&x<h[1]&&y>h[2]&&y<h[3])return false;if(paket.visible&&x>2.3&&y>.95&&y<1.7)return false;if(orang.halang(x,y)&&!orang.halang(badan.x,badan.y))return false;
if(pintu.mau>.5||pintu.tutup>.5)return!(x>1.95&&x<3.2&&y>-.28&&y<.3);return!(x>2.72&&x<3.2&&y>-.02&&y<1.02)};
let an_=null,lh=null,ax=0,ay=0;const nub=ana.firstElementChild,tb={};
const setA=(dx,dy)=>{const r=Math.hypot(dx,dy),m=Math.min(1,46/(r||1));nub.style.transform=`translate(${dx*m}px,${dy*m}px)`;const q=Math.min(1,r/46),z=q<.12?0:(q-.12)/.88;ax=r?dx/r*z:0;ay=r?-dy/r*z:0};
const lepasSemua=()=>{for(const k in tb)delete tb[k];an_=lh=null;setA(0,0)};
lapis.addEventListener('pointerdown',e=>{if(D.beku||!D.aktif)return;const x=e.clientX,y=e.clientY;try{lapis.setPointerCapture(e.pointerId)}catch{}if(e.pointerType!=='mouse'&&x<L*.42&&!an_){const b=ana.getBoundingClientRect(),cx=b.x+b.width/2,cy=b.y+b.height/2,dk=Math.hypot(x-cx,y-cy)<80;an_={id:e.pointerId,x:dk?cx:x,y:dk?cy:y};setA(x-an_.x,y-an_.y)}else if(!lh)lh={id:e.pointerId,x,y,m:e.pointerType==='mouse'}});
lapis.addEventListener('pointermove',e=>{const x=e.clientX,y=e.clientY;if(an_&&e.pointerId===an_.id)setA(x-an_.x,y-an_.y);else if(lh&&e.pointerId===lh.id&&!D.beku){const s=(lh.m?.0032:.0052)*D.peka;badan.yaw-=(x-lh.x)*s;badan.pit=Math.max(-1.25,Math.min(1.2,badan.pit-(y-lh.y)*s));lh.x=x;lh.y=y}});
const lepas=e=>{if(an_&&e.pointerId===an_.id){an_=null;setA(0,0)}if(lh&&e.pointerId===lh.id)lh=null};lapis.addEventListener('pointerup',lepas);lapis.addEventListener('pointercancel',lepas);lapis.addEventListener('contextmenu',e=>e.preventDefault());lapis.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
addEventListener('keydown',e=>{if(!D.aktif||D.beku||/INPUT|TEXTAREA/.test(e.target.tagName))return;tb[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>delete tb[e.code]);addEventListener('blur',lepasSemua);
let ujung=0;
function gerak(d){const me=badan;let mx=ax+((tb.KeyD?1:0)-(tb.KeyA?1:0)),my=ay+((tb.KeyW||tb.ArrowUp?1:0)-(tb.KeyS||tb.ArrowDown?1:0));if(D.beku)mx=my=0;else me.yaw+=((tb.ArrowLeft?1:0)-(tb.ArrowRight?1:0))*1.7*d;
const q=Math.hypot(mx,my);if(q>1){mx/=q;my/=q}D.bergerak=q>.1;const lari=D.bolehLari&&(tb.ShiftLeft||tb.ShiftRight||(an_&&q>.97)),v=(lari?2.7:1.55),s=Math.sin(me.yaw),c=Math.cos(me.yaw);
const tx=(mx*c-my*s)*v,ty=(my*c+mx*s)*v,h=1-Math.exp(-d*9);me.vx+=(tx-me.vx)*h;me.vy+=(ty-me.vy)*h;
const n=Math.ceil(Math.hypot(me.vx,me.vy)*d/.03)||1;let kena=false;for(let i=0;i<n;i++){const X=me.x+me.vx*d/n,Y=me.y+me.vy*d/n;if(boleh(X,Y)){me.x=X;me.y=Y}else{kena=true;const e=.05;if(boleh(X,me.y))me.x=X;else if(boleh(X,me.y+e)){me.x=X;me.y+=e*.4}else if(boleh(X,me.y-e)){me.x=X;me.y-=e*.4}if(boleh(me.x,Y))me.y=Y;else if(boleh(me.x+e,Y)){me.y=Y;me.x+=e*.4}else if(boleh(me.x-e,Y)){me.y=Y;me.x-=e*.4}}}
if(kena&&q>.5&&(me.x<-5.6||me.y>4.4||me.y<-9)&&performance.now()-ujung>9000){ujung=performance.now();D.pesan('Jalannya baru sampai sini dulu')}
const k=Math.hypot(me.vx,me.vy),j0=me.j;me.j+=k*d;if(Math.floor(me.j*1.305)!==Math.floor(j0*1.305)&&k>.4)bunyi.langkah(k>2?1.2:.8);me.k+=((D.goyang?Math.min(1,k/1.5):0)-me.k)*Math.min(1,d*6)}
let nadaLama=null,lhS=null,lhT=0;/* pandangan berhenti setelah mengarah ke lawan bicara */const D={badan,orang,tangan,pintu,kipas,K,S,zona,peka:1,goyang:true,beku:true,bolehLari:true,bergerak:false,aktif:false,lihat:null,pesan(){},ukur,boleh,lepasSemua,gantiSuasana,setBarang,paket(v){paket.visible=!!v},get suasana(){return suasana},get antre(){return antre},env:z=>kiniEnv[z],tempelZ:tempel,halangK,
taruh(n){const t=TEMPAT[n];Object.assign(badan,{x:t[0],y:t[1],yaw:t[2],pit:t[3],vx:0,vy:0});eks=null;lepasSemua()},
layar(q){orang.kepala(q,vK).project(K);return[(vK.x*.5+.5)*L,(.5-vK.y*.5)*H]},
masuk(){if(ukurKota)orang.ukuran(ukurKota);if(D.aktif)return;D.aktif=true;nadaLama=[R.toneMapping,R.toneMappingExposure];R.toneMapping=T.CustomToneMapping;eks=null;ukur()},
buang(){D.keluar();S.traverse(o=>{o.geometry?.dispose();for(const m of[].concat(o.material||[])){for(const k in m)if(m[k]?.isTexture&&k!=='envMap')m[k].dispose();m.dispose()}});for(const k in kiniEnv)kiniEnv[k]?.dispose?.()},
keluar(){if(!D.aktif)return;D.aktif=false;lepasSemua();R.toneMapping=nadaLama[0]},
tick(d){gerak(d);const me=badan;
if(pintu.tutup!==pintu.mau){const s=Math.sign(pintu.mau-pintu.tutup);pintu.tutup=Math.max(0,Math.min(1,pintu.tutup+s*d*1.6));if(Math.abs(pintu.tutup-pintu.mau)<.001)pintu.tutup=pintu.mau}
const pt=pintu.tutup*pintu.tutup*(3-2*pintu.tutup);uT.value=pt;pintu.poros.rotation.y=pt*88*Math.PI/180;kipas.laju+=(kipas.mau*17-kipas.laju)*Math.min(1,d*1.1);kipas.sudut+=kipas.laju*d;kipas.poros.quaternion.setFromAxisAngle(sumbu,kipas.sudut);
if(D.lihat!==lhS){lhS=D.lihat;lhT=0}lhT+=d;if(D.lihat&&lhT<1.3){const h=orang.kepala(D.lihat,vK),dx=h.x-me.x,dy=-h.z-me.y;let a=Math.atan2(-dx,dy)-me.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));me.yaw+=a*Math.min(1,d*5);me.pit+=(Math.atan2(h.y-.08-me.tinggi,Math.hypot(dx,dy))-me.pit)*Math.min(1,d*5)}
orang.tiap(d,me);tangan.tiap(d);const f=me.j*4.1,b=me.k;K.position.set(me.x+Math.cos(f)*.008*b*Math.cos(me.yaw),me.tinggi+Math.sin(f*2)*.011*b,-me.y);K.rotation.set(me.pit,me.yaw,Math.cos(f)*.0016*b);
const dlm=me.y>-.1&&me.x<4,N=NADA[suasana],e=dlm?N.R*(1+.25*pt):N.G;eks=eks===null?e:eks+(e-eks)*(1-Math.exp(-d*2.2));R.toneMappingExposure=eks;const r=me.x<10,w=!dlm;for(const[n,v]of[['R1',r],['R0',r],['P0',r],['K0',r],['W1',w],['W0',w]])if(dunia[n])dunia[n].visible=v;for(const q of tempelan)if(q.z==='W')q.g.visible=w&&me.x>-2;
kb.position.copy(K.position);R.render(S,K)}};
tangan.M=D;D.taruh('kamar');R.compile(S,K);orang.muat().then(()=>tangan.muat(idTangan)).catch(e=>console.error(e));return D}
