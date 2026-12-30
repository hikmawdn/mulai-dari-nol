// Mulai dari Nol, Fase 1: gambar, kamera, dan gerak. Aturan permainan ada di permainan.js
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
import {mulaiPermainan} from './permainan.js';
import {Orang,Tangan} from './orang.js';
const $=q=>document.querySelector(q),P=$('#p'),sentuh=matchMedia('(pointer:coarse)').matches;if(sentuh)P.classList.add('sentuh');
const R=new T.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});
// AgX dengan kontras dan warna sedikit dinaikkan
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\([^}]*}/,'vec3 CustomToneMapping(vec3 color){vec3 c=AgXToneMapping(color);c=pow(max(c,vec3(0.)),vec3(1.22))*1.12;float l=dot(c,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),c,1.24),0.,1.);}');
R.toneMapping=T.CustomToneMapping;R.outputColorSpace=T.SRGBColorSpace;
const S=new T.Scene(),K=new T.PerspectiveCamera(64,1,.04,90);K.rotation.order='YXZ';
// ---- layar: HP tegak diputar lewat CSS supaya game tetap melebar
let L=1,H=1,miring=false,dpr=Math.min(devicePixelRatio||1,2);
const aman=document.createElement('div');aman.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.append(aman);
function ukur(){const w=innerWidth,h=innerHeight;miring=sentuh&&h>w;L=miring?h:w;H=miring?w:h;P.classList.toggle('miring',miring);P.style.width=L+'px';P.style.height=H+'px';P.style.transform=miring?`translateX(${w}px) rotate(90deg)`:'none';
const s=getComputedStyle(aman),v=k=>Math.max(12,parseFloat(s[k])||0),[a,r,b,l]=[v('paddingTop'),v('paddingRight'),v('paddingBottom'),v('paddingLeft')],q=miring?{a:r,r:b,b:l,l:a}:{a,r,b,l};for(const k in q)P.style.setProperty('--'+k,q[k]+'px');
R.setPixelRatio(dpr);R.setSize(L,H,false);K.aspect=L/H;K.fov=L/H>1.9?58:L/H<1.2?72:64;K.updateProjectionMatrix()}
addEventListener('resize',ukur);ukur();
const xy=e=>miring?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
// ---- muat berkas dengan kemajuan
const jejak={};let besar={'dunia.glb':19e6,'peta.json':2e5},menghitung=true;
const maju=(n,v)=>{if(!menghitung)return;jejak[n]=v;let a=0,b=0;for(const k in besar){b+=besar[k];a+=besar[k]*Math.min(1,jejak[k]||0)}$('#bar i').style.width=a/b*100+'%'};
const ambil=async n=>{const r=await fetch('./'+n);if(!r.ok)throw Error(n+' '+r.status);if(!r.body)return r.arrayBuffer();const t=[],d=r.body.getReader();let k=0;for(;;){const{done,value}=await d.read();if(done)break;t.push(value);k+=value.length;maju(n,k/(besar[n]||1e6))}maju(n,1);return new Blob(t).arrayBuffer()};
const gambar=async(n,balik)=>{const b=await createImageBitmap(new Blob([await ambil(n)]),{imageOrientation:balik?'flipY':'none'}),t=new T.Texture(b);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
const peta_=async n=>{const t=await gambar(n);t.channel=1;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t};
// ---- suasana: tiap waktu punya peta cahaya, pantulan, dan langit sendiri
const NADA={pagi:{R:3.1,G:1.45,s:1.1},siang:{R:2.9,G:1.12,s:1.2},sore:{R:3.2,G:1.75,s:1.15},malam:{R:1.75,G:2.9,s:.2}};
const daftar=w=>[`cahaya_${w}.bin`,`lm_Rb_${w}.webp`,`lm_Rt_${w}.webp`,`lm_Gb_${w}.webp`,`lm_Wb_${w}.webp`,`env_R_${w}.hdr`,`env_G_${w}.hdr`,`env_W_${w}.hdr`,`langit_${w}.jpg`];
const uT={value:0},uRata={R:{value:.14},G:{value:.5},W:{value:.5}},uRt={value:1},uLt={value:null},lmMat={R:[],G:[],W:[]},envMat={R:[],G:[],W:[]},jala=[];
const jendelaMalam=[];let kiniEnv={},peta,dunia={},suasana=null,buang=[];const pm=new T.PMREMGenerator(R);
const env=b=>{const d=new RGBELoader().parse(b),t=new T.DataTexture(d.data,d.width,d.height,T.RGBAFormat,d.type);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.flipY=true;t.needsUpdate=true;const q=pm.fromEquirectangular(t);t.dispose();return q};
const kb=new T.Mesh(new T.SphereGeometry(80,48,24),new T.MeshBasicMaterial({side:T.BackSide,depthWrite:false}));kb.scale.x=-1;kb.renderOrder=-1;S.add(kb);
async function muatSuasana(w){const[c,rb,rt,gb,wb,er,eg,ew,lk]=await Promise.all(daftar(w).map((n,i)=>i&&i<5?peta_(n):i===8?gambar(n,1):ambil(n)));return{w,c,rb,rt,gb,wb,er,eg,ew,lk}}
function pasangSuasana(d){const I=peta.waktu[d.w],lama=buang;buang=[d.rb,d.rt,d.gb,d.wb,d.lk];
const E={R:env(d.er),G:env(d.eg),W:env(d.ew)};buang.push(E.R,E.G,E.W);kiniEnv={R:E.R.texture,G:E.G.texture,W:E.W.texture};
for(const[a,t]of[['R',d.rb],['G',d.gb],['W',d.wb]]){for(const m of lmMat[a]){m.lightMap=t;m.lightMapIntensity=Math.PI*I.r[a+'b']}for(const m of envMat[a])m.envMap=E[a].texture}
uLt.value=d.rt;uRt.value=I.r.Rt/I.r.Rb;uRata.R.value={siang:.14,malam:.22}[d.w]||.1;uRata.G.value=uRata.W.value={siang:.5,malam:.12}[d.w]||.32;
for(const[w,st,mi,pi,off,n]of peta.titik){if(w!==d.w)continue;const g=jala[mi+'_'+pi];if(g)g.setAttribute(st==='b'?'cA':'cB',new T.BufferAttribute(new Uint8Array(d.c,off,n),4,true))}
kb.material.map=d.lk;kb.material.color.setScalar(NADA[d.w].s);kb.material.needsUpdate=true;kb.rotation.y=-I.putar;suasana=d.w;eks=null;nyala(d.w==='malam');orang.suasana(d.w);for(const x of lama)x.dispose()}
// lampu yang kelihatan dan jendela tetangga yang menyala waktu malam
const lampu=[[1.05,-.8,2.36],[6.6,-.8,2.36],[-3.6,-.8,2.36],[3.95,-2.35,4.5],[12.75,.9,4.6],[16.3,-3.3,2.24]].map(([x,y,z],i)=>{const g=new T.Group(),besar=i===3||i===4;g.position.set(x,z,-y);const b=new T.Mesh(new T.SphereGeometry(besar?.075:.05,16,12),new T.MeshBasicMaterial({color:0xd9d4c8}));const f=new T.Mesh(new T.CylinderGeometry(.03,besar?.13:.05,besar?.09:.06,16),new T.MeshBasicMaterial({color:0x2a2a2a}));f.position.y=besar?.08:.07;g.add(b,f);if(besar){const t=new T.Mesh(new T.CylinderGeometry(.016,.016,.46,8),f.material);t.rotation.x=i===3?Math.PI/2:0;t.rotation.z=i===4?Math.PI/2:0;t.position.set(i===4?-.23:0,.1,i===3?-.23:0);g.add(t)}
const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),r=q.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,214,150,.75)');r.addColorStop(.25,'rgba(255,190,110,.22)');r.addColorStop(1,'rgba(255,180,90,0)');q.fillStyle=r;q.fillRect(0,0,64,64);const h=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));h.scale.setScalar(besar?1.5:.7);g.add(h);S.add(g);return{b,h,f}});
function nyala(v){for(const l of lampu){l.b.material.color.set(v?0xffd9a0:0xbdb8ac).multiplyScalar(v?1.6:.55);l.f.material.color.setHex(v?0x0b0a09:0x24221f);l.h.visible=v}for(const m of jendelaMalam){m.emissive.setHex(v?0xffb766:0);m.emissiveIntensity=v?.13:0}}
let antre=Promise.resolve();
const gantiSuasana=w=>antre=antre.then(async()=>{if(w!==suasana)pasangSuasana(await muatSuasana(w))}).catch(e=>{console.error(e);main.pesan('Suasana '+w+' gagal dimuat. Periksa internet.')});
// ---- benda bergerak
const pintu={tutup:0,mau:0,poros:new T.Group()},kipas={laju:0,mau:0,sudut:0,poros:new T.Group()},sumbu=new T.Vector3(-Math.sin(.35),0,-Math.cos(.35));
pintu.poros.position.set(2.96,0,-.03);kipas.poros.position.set(1.42,1.08,-3.2);S.add(pintu.poros,kipas.poros);
const badan={x:2.1,y:2.75,yaw:2.8,pit:-.08,vx:0,vy:0,j:0,k:0,tinggi:1.58};
const orang=new Orang(S,{env:z=>kiniEnv[z]}),tangan=new Tangan(K,null),vK=new T.Vector3();S.add(K);
const zona=()=>badan.y>-.05&&badan.x<3.3?'R':badan.x>11.5?'W':'G';
const main={orang,tangan,zona,env:z=>kiniEnv[z],lihat:null,langkah(){},layar(q){orang.kepala(q,vK).project(K);return[(vK.x*.5+.5)*L,(.5-vK.y*.5)*H]},badan,pintu,kipas,gantiSuasana,sentuh,goyang:true,peka:1,beku:true,bolehLari:true,get suasana(){return suasana},pesan(){},tiap(){},set fps(v){$('#fps').hidden=!v},ukur};
window.main=main;tangan.M=main;
(async()=>{
const aturan=mulaiPermainan(main),w=aturan.waktuAwal;for(const n of daftar(w))besar[n]=n.startsWith('cahaya')?2.2e6:n.startsWith('lm_G')?5e5:2e5;
const[g,pt,d]=await Promise.all([ambil('dunia.glb'),ambil('peta.json'),muatSuasana(w)]);peta=JSON.parse(new TextDecoder().decode(pt));
const gl=await new GLTFLoader().register(q=>(q.textureLoader=new T.TextureLoader(),{name:'gambar'})).parseAsync(g,'./'),an=Math.min(sentuh?4:8,R.capabilities.getMaxAnisotropy());
gl.scene.updateMatrixWorld(true);const simpul={};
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
pasangSuasana(d);S.add(gl.scene);S.updateMatrixWorld(true);if(simpul.P0)pintu.poros.attach(simpul.P0);if(simpul.K0)kipas.poros.attach(simpul.K0);dunia=simpul;
for(const n in simpul)if(!'PK'.includes(n[0]))simpul[n].traverse(o=>{o.matrixAutoUpdate=false});
{const l=new T.Mesh(new T.PlaneGeometry(21,.3),new T.MeshBasicMaterial({color:0x2c2a26}));l.rotation.x=-Math.PI/2;l.position.set(1.5,-.012,4.6);S.add(l)}
pintu.tutup=uT.value=pintu.mau;R.compile(S,K);menghitung=false;const m=$('#muat');m.style.opacity=0;setTimeout(()=>m.remove(),800);main.beku=false;aturan.siap();window.siap=true;t0=performance.now();requestAnimationFrame(putar);orang.muat().then(()=>tangan.muat(aturan.tangan())).catch(e=>console.error(e))})().catch(e=>{$('#ket').textContent='Gagal memuat: '+e.message+'. Coba muat ulang halaman ini.';console.error(e)});
// ---- gerak (koordinat denah: x sepanjang gang, y ke dalam kamar)
const boleh=(x,y)=>{const i=Math.floor((x-peta.x0)/peta.c),j=Math.floor((y-peta.y0)/peta.c);if(!(j>=0&&j<peta.h&&i>=0&&i<peta.w&&peta.b[j][i]==='1'))return false;if(orang.halang(x,y)&&!orang.halang(badan.x,badan.y))return false;
if(pintu.mau>.5||pintu.tutup>.5)return!(x>1.95&&x<3.2&&y>-.28&&y<.3);return!(x>2.72&&x<3.2&&y>-.02&&y<1.02)};main.boleh=boleh;
let an=null,lh=null,ax=0,ay=0;const nub=$('#ana i'),tb={};
const setA=(dx,dy)=>{const r=Math.hypot(dx,dy),m=Math.min(1,46/(r||1));nub.style.transform=`translate(${dx*m}px,${dy*m}px)`;const q=Math.min(1,r/46),z=q<.12?0:(q-.12)/.88;ax=r?dx/r*z:0;ay=r?-dy/r*z:0};
const lepasSemua=()=>{for(const k in tb)delete tb[k];an=lh=null;setA(0,0);P.classList.remove('geser')};main.lepasSemua=lepasSemua;
P.addEventListener('pointerdown',e=>{if(main.beku||e.target.closest('button,#panel'))return;const[x,y]=xy(e);P.setPointerCapture(e.pointerId);if(e.pointerType!=='mouse'&&x<L*.42&&!an){const b=$('#ana').getBoundingClientRect(),[cx,cy]=xy({clientX:b.x+b.width/2,clientY:b.y+b.height/2}),dk=Math.hypot(x-cx,y-cy)<80;an={id:e.pointerId,x:dk?cx:x,y:dk?cy:y};setA(x-an.x,y-an.y)}else if(!lh){lh={id:e.pointerId,x,y,m:e.pointerType==='mouse'};P.classList.add('geser')}});
P.addEventListener('pointermove',e=>{const[x,y]=xy(e);if(an&&e.pointerId===an.id)setA(x-an.x,y-an.y);else if(lh&&e.pointerId===lh.id){const s=(lh.m?.0032:.0052)*main.peka;badan.yaw-=(x-lh.x)*s;badan.pit=Math.max(-1.25,Math.min(1.2,badan.pit-(y-lh.y)*s));lh.x=x;lh.y=y}});
const lepas=e=>{if(an&&e.pointerId===an.id){an=null;setA(0,0)}if(lh&&e.pointerId===lh.id){lh=null;P.classList.remove('geser')}};P.addEventListener('pointerup',lepas);P.addEventListener('pointercancel',lepas);P.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(!e.target.closest?.('.gulir'))e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(main.beku)return;tb[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>delete tb[e.code]);addEventListener('blur',lepasSemua);
let t0=0,eks=null,nf=0,tf=0,lam=0,ujung=0;
function gerak(d){const me=badan;let mx=ax+((tb.KeyD?1:0)-(tb.KeyA?1:0)),my=ay+((tb.KeyW||tb.ArrowUp?1:0)-(tb.KeyS||tb.ArrowDown?1:0));if(main.beku)mx=my=0;else me.yaw+=((tb.ArrowLeft?1:0)-(tb.ArrowRight?1:0))*1.7*d;
const q=Math.hypot(mx,my);if(q>1){mx/=q;my/=q}const lari=main.bolehLari&&(tb.ShiftLeft||tb.ShiftRight||(an&&q>.97)),v=lari?2.7:1.55,s=Math.sin(me.yaw),c=Math.cos(me.yaw);main.lari=lari&&q>.5;
const tx=(mx*c-my*s)*v,ty=(my*c+mx*s)*v,h=1-Math.exp(-d*9);me.vx+=(tx-me.vx)*h;me.vy+=(ty-me.vy)*h;
const n=Math.ceil(Math.hypot(me.vx,me.vy)*d/.03)||1;let kena=false;for(let i=0;i<n;i++){const X=me.x+me.vx*d/n,Y=me.y+me.vy*d/n;if(boleh(X,Y)){me.x=X;me.y=Y}else{kena=true;const e=.05;if(boleh(X,me.y))me.x=X;else if(boleh(X,me.y+e)){me.x=X;me.y+=e*.4}else if(boleh(X,me.y-e)){me.x=X;me.y-=e*.4}if(boleh(me.x,Y))me.y=Y;else if(boleh(me.x+e,Y)){me.y=Y;me.x+=e*.4}else if(boleh(me.x-e,Y)){me.y=Y;me.x-=e*.4}}}
if(kena&&q>.5&&(me.x<-5.6||me.y>4.4||me.y<-9)&&performance.now()-ujung>9000){ujung=performance.now();main.pesan('Jalannya baru sampai sini dulu')}
const k=Math.hypot(me.vx,me.vy),j0=me.j;me.j+=k*d;if(Math.floor(me.j*1.305)!==Math.floor(j0*1.305)&&k>.4)main.langkah(k>2?1.2:.8);me.k+=((main.goyang?Math.min(1,k/1.5):0)-me.k)*Math.min(1,d*6)}
function putar(t){requestAnimationFrame(putar);const d=Math.min(.05,(t-t0)/1000);t0=t;gerak(d);main.tiap(d);const me=badan;
if(pintu.tutup!==pintu.mau){const s=Math.sign(pintu.mau-pintu.tutup);pintu.tutup=Math.max(0,Math.min(1,pintu.tutup+s*d*1.6));if(Math.abs(pintu.tutup-pintu.mau)<.001)pintu.tutup=pintu.mau}
const pt=pintu.tutup*pintu.tutup*(3-2*pintu.tutup);uT.value=pt;pintu.poros.rotation.y=pt*88*Math.PI/180;
kipas.laju+=(kipas.mau*17-kipas.laju)*Math.min(1,d*1.1);kipas.sudut+=kipas.laju*d;kipas.poros.quaternion.setFromAxisAngle(sumbu,kipas.sudut);
if(main.lihat){const q=main.lihat,h=orang.kepala(q,vK),dx=h.x-me.x,dy=-h.z-me.y;let a=Math.atan2(-dx,dy)-me.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));me.yaw+=a*Math.min(1,d*5);me.pit+=(Math.atan2(h.y-.08-me.tinggi,Math.hypot(dx,dy))-me.pit)*Math.min(1,d*5)}
orang.tiap(d,me);tangan.tiap(d);const f=me.j*4.1,b=me.k;K.position.set(me.x+Math.cos(f)*.008*b*Math.cos(me.yaw),me.tinggi+Math.sin(f*2)*.011*b,-me.y);K.rotation.set(me.pit,me.yaw,Math.cos(f)*.0016*b);
const dlm=me.y>-.1&&me.x<4,N=NADA[suasana],e=dlm?N.R*(1+.25*pt):N.G;eks=eks===null?e:eks+(e-eks)*(1-Math.exp(-d*2.2));R.toneMappingExposure=eks;
// bagian yang pasti tidak terlihat tidak digambar
const r=me.x<10,w=!dlm;for(const[n,v]of[['R1',r],['R0',r],['P0',r],['K0',r],['W1',w],['W0',w]])if(dunia[n])dunia[n].visible=v;
kb.position.copy(K.position);R.render(S,K);main.sesudah?.();
nf++;if(t-tf>1000){const v=Math.round(nf*1000/(t-tf));$('#fps').textContent=v+' FPS';window.info={fps:v,tri:R.info.render.triangles,dc:R.info.render.calls,tex:R.info.memory.textures};lam=v<27&&!window.UJI?lam+1:0;if(lam>=4&&dpr>1){dpr=Math.max(1,dpr-.35);lam=0;ukur()}nf=0;tf=t}}
