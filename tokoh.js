// Tokoh dari Microsoft Rocketbox Avatar Library (lisensi MIT), diringkas dan dilembutkan untuk game ini.
import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),dek=(s,C)=>new C(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
// satu berkas per tokoh: [panjang kepala][kepala JSON][isi]
const simpanan={};const paket=id=>simpanan[id]??=fetch(`./tokoh_${id}.bin`).then(r=>{if(!r.ok)throw Error('tokoh '+id+' '+r.status);return r.arrayBuffer()}).then(b=>{const n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));return f=>h[f]&&new Uint8Array(b,4+n+h[f][0],h[f][1])}).catch(e=>{delete simpanan[id];throw e});
export async function buatTokoh(id,warna=''){
 const Pk=await paket(id),D=JSON.parse(new TextDecoder().decode(Pk(`${id}.json`))),ld=new T.TextureLoader(),k=id+warna;
 const tx=async(f,s)=>{try{const d=Pk(f);if(!d)return null;const u=URL.createObjectURL(new Blob([d],{type:f.endsWith('webp')?'image/webp':'image/jpeg'})),t=await ld.loadAsync(u);URL.revokeObjectURL(u);if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}catch(e){return null}};
 const punyaOp=D.f[2].length>0,[bw,kw,op,bn,kn]=await Promise.all([tx(`${k}_body.jpg`,1),tx(`${k}_head.webp`,1),punyaOp?tx(`${k}_op.webp`,1):null,tx(`${id}_body_n.jpg`),tx(`${id}_head_n.jpg`)]);
 if(!bw||!kw)throw Error('tekstur tokoh gagal dimuat');
 const akar=new T.Group(),tul={},ist={};
 const list=D.tul.map(([n,p,x,y,z])=>{const b=new T.Bone();tul[n]=b;ist[n]=V(x,y,z);const o=p<0?V(0,0,0):ist[D.tul[p][0]];b.position.set(x,y,z).sub(o);(p<0?akar:tul[D.tul[p][0]]).add(b);return b});
 akar.updateMatrixWorld(true);const sk=new T.Skeleton(list),n=D.n,g=new T.BufferGeometry(),q=dek(D.p,Int16Array),P=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=q[i]/15000;
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(dek(D.o,Int8Array)).map(v=>v/127),3));g.setAttribute('uv',new T.BufferAttribute(dek(D.u,Uint16Array),2,true));
 g.setAttribute('skinIndex',new T.BufferAttribute(dek(D.j,Uint8Array),4));g.setAttribute('skinWeight',new T.BufferAttribute(dek(D.w,Uint8Array),4,true));
 const F=D.f.map(s=>dek(s,Uint16Array)),I=new Uint16Array(F.reduce((a,f)=>a+f.length,0));let o=0;F.forEach((f,i)=>{I.set(f,o);if(f.length)g.addGroup(o,f.length,i);o+=f.length});g.setIndex(new T.BufferAttribute(I,1));
 g.morphTargetsRelative=true;const mk=Object.keys(D.m);g.morphAttributes.position=mk.map(x=>{const a=new Float32Array(n*3),i=dek(D.m[x].i,Uint16Array),w=dek(D.m[x].v,Int16Array);i.forEach((v,j)=>{for(let c=0;c<3;c++)a[3*v+c]=w[3*j+c]/30000});return new T.BufferAttribute(a,3)});
 const mats=[new T.MeshStandardMaterial({map:bw,normalMap:bn,roughness:.86}),new T.MeshStandardMaterial({map:kw,normalMap:kn,normalScale:new T.Vector2(.3,.3),roughness:.62}),new T.MeshStandardMaterial({map:op,alphaTest:.32,alphaToCoverage:true,side:T.DoubleSide,roughness:.65})];
 const m=new T.SkinnedMesh(g,mats);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;akar.add(m);m.bind(sk,new T.Matrix4());
 const wajah=(re,v)=>mk.forEach((x,i)=>{if(re.test(x))m.morphTargetInfluences[i]=v});
 const qw=o=>o.getWorldQuaternion(Q()),inv=q=>q.clone().invert(),akarInv=()=>inv(qw(akar));
 const arah=(a,b,d)=>{const B=tul[a];B.parent.updateWorldMatrix(true,false);const pq=akarInv().multiply(qw(B.parent));B.quaternion.setFromUnitVectors(ist[b].clone().sub(ist[a]).normalize(),d.clone().normalize().applyQuaternion(inv(pq)));B.updateWorldMatrix(false,true)};
 const posisi=n=>akar.worldToLocal(tul[n].getWorldPosition(V()));
 const ik=(a,b,c,tuju,kutub)=>{const A=posisi(a),l1=ist[a].distanceTo(ist[b]),l2=ist[b].distanceTo(ist[c]),v=tuju.clone().sub(A),L=Math.min(v.length(),(l1+l2)*.998);v.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),k=kutub.clone().sub(A);k.addScaledVector(v,-k.dot(v)).normalize();const M=A.clone().addScaledVector(v,x).addScaledVector(k,h);arah(a,b,M.clone().sub(A));arah(b,c,tuju.clone().sub(M))};
 const euler=(n,x,y,z)=>{tul[n].quaternion.setFromEuler(new T.Euler(x,y,z));tul[n].updateWorldMatrix(false,true)};
 const basis=(f,s)=>{const z=f.clone().normalize(),x=s.clone().addScaledVector(z,-s.dot(z)).normalize();return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,V().crossVectors(z,x),z))};
 // s = 'L' atau 'R'; jari = arah jari; samping = dari kelingking ke telunjuk
 const tangan=(s,jari,samping,lipat=.25)=>{const h=s+'_Hand',f=s+'_Forearm',r=basis(ist[s+'_Finger2'].clone().sub(ist[h]),ist[s+'_Finger1'].clone().sub(ist[s+'_Finger4'])),t=basis(jari,samping).multiply(inv(r)),el=tul[f];
  const lok=inv(akarInv().multiply(qw(el))).multiply(t),ax=ist[h].clone().sub(ist[f]).normalize(),d=V(lok.x,lok.y,lok.z).dot(ax),tw=new T.Quaternion(ax.x*d,ax.y*d,ax.z*d,lok.w).normalize();if(tw.w<0)tw.set(-tw.x,-tw.y,-tw.z,-tw.w);el.quaternion.multiply(Q().slerp(tw,.6));el.updateWorldMatrix(false,true);
  tul[h].quaternion.copy(inv(akarInv().multiply(qw(el))).multiply(t));const sm=ist[s+'_Finger1'].clone().sub(ist[s+'_Finger4']).normalize();for(let i=1;i<5;i++)['','1','2'].forEach(e=>{const b=tul[s+'_Finger'+i+e];if(b)b.quaternion.setFromAxisAngle(sm,(s==='L'?-1:1)*lipat)});tul[h].updateWorldMatrix(false,true)};
 return{akar,tul,ist,mats,euler,ik,arah,tangan,posisi,wajah,mesh:m}}
