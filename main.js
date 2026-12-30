import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
const $=q=>document.querySelector(q),P=$('#p'),pet=$('#pet'),sentuh=matchMedia('(pointer:coarse)').matches;if(sentuh)P.classList.add('sentuh');
const R=new T.WebGLRenderer({canvas:$('#c'),antialias:true,powerPreference:'high-performance'});
// AgX dengan kontras dan warna sedikit dinaikkan
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\([^}]*}/,'vec3 CustomToneMapping(vec3 color){vec3 c=AgXToneMapping(color);c=pow(max(c,vec3(0.)),vec3(1.22))*1.12;float l=dot(c,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),c,1.24),0.,1.);}');
R.toneMapping=T.CustomToneMapping;R.outputColorSpace=T.SRGBColorSpace;
const S=new T.Scene(),K=new T.PerspectiveCamera(64,1,.04,90);K.rotation.order='YXZ';
// ---- layar: HP tegak diputar lewat CSS supaya game tetap melebar
let L=1,H=1,miring=false,dpr=Math.min(devicePixelRatio||1,2);
const aman=document.createElement('div');aman.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.append(aman);
function ukur(){const w=innerWidth,h=innerHeight;miring=sentuh&&h>w;L=miring?h:w;H=miring?w:h;P.style.width=L+'px';P.style.height=H+'px';P.style.transform=miring?`translateX(${w}px) rotate(90deg)`:'none';
const s=getComputedStyle(aman),v=k=>Math.max(12,parseFloat(s[k])||0),[a,r,b,l]=[v('paddingTop'),v('paddingRight'),v('paddingBottom'),v('paddingLeft')],q=miring?{a:r,r:b,b:l,l:a}:{a,r,b,l};for(const k in q)P.style.setProperty('--'+k,q[k]+'px');
R.setPixelRatio(dpr);R.setSize(L,H,false);K.aspect=L/H;K.fov=L/H>1.9?58:L/H<1.2?72:64;K.updateProjectionMatrix()}
addEventListener('resize',ukur);ukur();
const xy=e=>miring?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY];
// ---- muat
const jejak={},besar={'dunia.glb':16e6,'lm_R.webp':1e6,'lm_G.webp':3e6,'env_R.hdr':5e5,'env_G.hdr':5e5,'langit.jpg':4e5,'peta.json':6e4};
const maju=(n,v)=>{jejak[n]=v;let a=0,b=0;for(const k in besar){b+=besar[k];a+=besar[k]*Math.min(1,jejak[k]||0)}$('#bar i').style.width=a/b*100+'%'};
const ambil=async n=>{const r=await fetch('./'+n);if(!r.ok)throw Error(n+' '+r.status);if(!r.body)return r.arrayBuffer();const t=[],d=r.body.getReader();let k=0;for(;;){const{done,value}=await d.read();if(done)break;t.push(value);k+=value.length;maju(n,k/besar[n])}maju(n,1);return new Blob(t).arrayBuffer()};
const gambar=async(n,balik)=>{const b=await createImageBitmap(new Blob([await ambil(n)]),{imageOrientation:balik?'flipY':'none'}),t=new T.Texture(b);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
let peta;const siap=(async()=>{
const [g,lr,lg,er,eg,lk,pt]=await Promise.all([ambil('dunia.glb'),gambar('lm_R.webp'),gambar('lm_G.webp'),ambil('env_R.hdr'),ambil('env_G.hdr'),gambar('langit.jpg',1),ambil('peta.json')]);
peta=JSON.parse(new TextDecoder().decode(pt));
for(const t of [lr,lg]){t.channel=1;t.flipY=false;t.generateMipmaps=false;t.minFilter=T.LinearFilter}
const pm=new T.PMREMGenerator(R),env=b=>{const d=new RGBELoader().parse(b),t=new T.DataTexture(d.data,d.width,d.height,T.RGBAFormat,d.type);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.flipY=true;t.needsUpdate=true;const q=pm.fromEquirectangular(t).texture;t.dispose();return q};
const E={R:env(er),G:env(eg)};
// kubah langit
const kb=new T.Mesh(new T.SphereGeometry(80,48,24),new T.MeshBasicMaterial({map:lk,side:T.BackSide,depthWrite:false,fog:false}));kb.scale.x=-1;kb.material.color.setScalar(1.25);kb.rotation.y=LANGIT;kb.renderOrder=-1;S.add(kb);window.kb=kb;
const gl=await new GLTFLoader().register(q=>(q.textureLoader=new T.TextureLoader(),{name:'gambar'})).parseAsync(g,'./'),an=Math.min(sentuh?4:8,R.capabilities.getMaxAnisotropy());
gl.scene.traverse(o=>{if(!o.isMesh)return;let n=o;while(n&&!/^[RG][01]$/.test(n.name))n=n.parent;const a=n.name[0],lm=n.name[1]==='1',m=o.material=o.material.clone();o.frustumCulled=true;o.matrixAutoUpdate=false;o.updateMatrix();
m.envMap=E[a];m.envMapIntensity=1;m.vertexColors=!lm;
if(lm){m.lightMap=a==='R'?lr:lg;m.lightMapIntensity=Math.PI*peta.r[a]}
if(m.name==='plafon'){o.position.y-=.012;o.updateMatrix()}
if(m.transparent){if(m.opacity>.98){m.transparent=false;m.alphaTest=.4;m.alphaToCoverage=true;m.side=T.DoubleSide}else m.depthWrite=false}
for(const k of['map','normalMap','roughnessMap'])if(m[k])m[k].anisotropy=k==='map'?an:2;
const arah=a==='R'?'vec3(-.35,.75,.55)':'vec3(-.38,.78,.5)',rata=a==='R'?'.14':'.5';
m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','').replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
${lm?'':`irradiance+=vColor.rgb*vColor.rgb*${(8*Math.PI).toFixed(4)};`}
iblIrradiance=vec3(0.);
{vec3 aL=normalize((viewMatrix*vec4(${arah},0.)).xyz);
#ifdef USE_NORMALMAP_TANGENTSPACE
irradiance*=clamp(1.+1.1*(dot(normal,aL)-dot(nonPerturbedNormal,aL)),.45,1.6);
#endif
radiance*=clamp(dot(irradiance,vec3(.3,.6,.1))/${(Math.PI).toFixed(3)}/${rata},.06,1.1);}`)};m.customProgramCacheKey=()=>a+lm;m.needsUpdate=true});
S.add(gl.scene);{const l=new T.Mesh(new T.PlaneGeometry(21,.3),new T.MeshBasicMaterial({color:0x2c2a26}));l.rotation.x=-Math.PI/2;l.position.set(1.5,-.012,4.6);S.add(l)}window.gl=gl;R.compile(S,K);
const m=$('#muat');m.style.opacity=0;setTimeout(()=>m.remove(),800);
pesan(sentuh?'Kiri untuk berjalan, geser sisi kanan untuk melihat':'W A S D untuk berjalan, tarik mouse untuk melihat, Shift untuk lari',7);window.siap=true;t0=performance.now();requestAnimationFrame(putar)})().catch(e=>{$('#ket').textContent='Gagal memuat: '+e.message+'. Coba muat ulang halaman ini.';console.error(e)});
const LANGIT=Math.PI*.5;
// ---- badan pemain (koordinat denah: x sepanjang gang, y ke dalam kamar)
const me={x:2.1,y:2.75,yaw:2.8,pit:-.08,vx:0,vy:0,j:0,k:0},titik={kamar:[2.1,2.75,2.8,-.1],gang:[-1.4,-2.9,-1.5,.02]};window.me=me;
const ke=n=>{const t=titik[n];me.x=t[0];me.y=t[1];me.yaw=t[2];me.pit=t[3];me.vx=me.vy=0};window.ke=ke;
let hp;function pesan(t,d=3){pet.textContent=t;pet.style.opacity=1;clearTimeout(hp);hp=setTimeout(()=>pet.style.opacity=0,d*1000)}pet.style.opacity=0;
const boleh=(x,y)=>{const i=Math.floor((x-peta.x0)/peta.c),j=Math.floor((y-peta.y0)/peta.c);return j>=0&&j<peta.h&&i>=0&&i<peta.w&&peta.b[j][i]==='1'};window.boleh=boleh;
// ---- masukan
let an=null,lh=null,ax=0,ay=0;const nub=$('#ana i'),tb={};
const setA=(dx,dy)=>{const r=Math.hypot(dx,dy),m=Math.min(1,46/(r||1));nub.style.transform=`translate(${dx*m}px,${dy*m}px)`;const q=Math.min(1,r/46),z=q<.12?0:(q-.12)/.88;ax=r?dx/r*z:0;ay=r?-dy/r*z:0};
P.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const[x,y]=xy(e);P.setPointerCapture(e.pointerId);if(e.pointerType!=='mouse'&&x<L*.42&&!an){const b=$('#ana').getBoundingClientRect(),[cx,cy]=xy({clientX:b.x+b.width/2,clientY:b.y+b.height/2}),dk=Math.hypot(x-cx,y-cy)<80;an={id:e.pointerId,x:dk?cx:x,y:dk?cy:y};setA(x-an.x,y-an.y)}else if(!lh){lh={id:e.pointerId,x,y,m:e.pointerType==='mouse'};P.classList.add('geser')}});
P.addEventListener('pointermove',e=>{const[x,y]=xy(e);if(an&&e.pointerId===an.id)setA(x-an.x,y-an.y);else if(lh&&e.pointerId===lh.id){const s=lh.m?.0032:.0052;me.yaw+=(x-lh.x)*s*-1;me.pit=Math.max(-1.25,Math.min(1.2,me.pit-(y-lh.y)*s));lh.x=x;lh.y=y}});
const lepas=e=>{if(an&&e.pointerId===an.id){an=null;setA(0,0)}if(lh&&e.pointerId===lh.id){lh=null;P.classList.remove('geser')}};P.addEventListener('pointerup',lepas);P.addEventListener('pointercancel',lepas);P.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
addEventListener('keydown',e=>{tb[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>delete tb[e.code]);addEventListener('blur',()=>{for(const k in tb)delete tb[k];an=lh=null;setA(0,0)});
$('#kKamar').onclick=()=>ke('kamar');$('#kGang').onclick=()=>ke('gang');let goy=true;$('#kGoyang').onclick=e=>{goy=!goy;e.currentTarget.setAttribute('aria-pressed',goy)};
// ---- putaran
let t0=0,eks=null,nf=0,tf=0,lam=0,ujung=0;window.eksR=2.9;window.eksG=1.15;
function gerak(d){let mx=ax+((tb.KeyD?1:0)-(tb.KeyA?1:0)),my=ay+((tb.KeyW||tb.ArrowUp?1:0)-(tb.KeyS||tb.ArrowDown?1:0));me.yaw+=((tb.ArrowLeft||tb.KeyQ?1:0)-(tb.ArrowRight||tb.KeyE?1:0))*1.7*d;
const q=Math.hypot(mx,my);if(q>1){mx/=q;my/=q}const lari=tb.ShiftLeft||tb.ShiftRight||(an&&q>.97),v=lari?2.7:1.55,s=Math.sin(me.yaw),c=Math.cos(me.yaw);
const tx=(mx*c-my*s)*v,ty=(my*c+mx*s)*v,h=1-Math.exp(-d*9);me.vx+=(tx-me.vx)*h;me.vy+=(ty-me.vy)*h;
const n=Math.ceil(Math.hypot(me.vx,me.vy)*d/.03)||1;let kena=false;for(let i=0;i<n;i++){const X=me.x+me.vx*d/n,Y=me.y+me.vy*d/n;if(boleh(X,Y)){me.x=X;me.y=Y}else{kena=true;const e=.05;if(boleh(X,me.y))me.x=X;else if(boleh(X,me.y+e)){me.x=X;me.y+=e*.4}else if(boleh(X,me.y-e)){me.x=X;me.y-=e*.4}if(boleh(me.x,Y))me.y=Y;else if(boleh(me.x+e,Y)){me.y=Y;me.x+=e*.4}else if(boleh(me.x-e,Y)){me.y=Y;me.x-=e*.4}}}
if(kena&&q>.5&&(me.x<-5.6||me.x>8.4)&&performance.now()-ujung>9000){ujung=performance.now();pesan('Jalannya baru sampai sini dulu')}
const k=Math.hypot(me.vx,me.vy);me.j+=k*d;me.k+=((goy?Math.min(1,k/1.5):0)-me.k)*Math.min(1,d*6)}
function putar(t){requestAnimationFrame(putar);const d=Math.min(.05,(t-t0)/1000);t0=t;gerak(d);
const f=me.j*4.1,b=me.k;K.position.set(me.x+Math.cos(f)*.008*b*Math.cos(me.yaw),1.58+Math.sin(f*2)*.011*b,-me.y);K.rotation.set(me.pit,me.yaw,Math.cos(f)*.0016*b);
const e=me.y>-.1?eksR:eksG;eks=eks===null?e:eks+(e-eks)*(1-Math.exp(-d*2.2));R.toneMappingExposure=eks;if(window.kb)kb.position.copy(K.position);R.render(S,K);
nf++;if(t-tf>1000){const v=Math.round(nf*1000/(t-tf));$('#fps').textContent=v+' FPS';window.info={fps:v,tri:R.info.render.triangles,dc:R.info.render.calls,tex:R.info.memory.textures};lam=v<27&&!window.UJI?lam+1:0;if(lam>=4&&dpr>1){dpr=Math.max(1,dpr-.35);lam=0;ukur()}nf=0;tf=t}}
