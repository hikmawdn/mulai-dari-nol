// Mulai dari Nol, Fase 1: jam, uang, kebutuhan, benda yang bisa dipakai, warung, HP, tas, dan jeda
import {OBROLAN,mulaiObrol} from './obrolan.js';
import {S as BUNYI} from './suara.js';
const $=q=>document.querySelector(q),KUNCI='mdn-f1',rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID'),jepit=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),tunggu=ms=>new Promise(r=>setTimeout(r,ms));
const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',HARI=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const MALAM=1439,waktuDari=m=>m<300||m>=1080?'malam':m<600?'pagi':m<915?'siang':'sore';
const BARANG={
 esteh:{n:'Es teh',h:4000,ef:{segar:32},k:'Minum',minum:1},kopi:{n:'Kopi tubruk',h:5000,ef:{energi:16,segar:8},k:'Minum',minum:1},
 mie:{n:'Mie rebus telur',h:12000,ef:{kenyang:42,segar:6},k:'Makan',langsung:1},nasi:{n:'Nasi telur',h:13000,ef:{kenyang:52},k:'Makan',langsung:1},
 roti:{n:'Roti bungkus',h:3000,ef:{kenyang:16},k:'Makan'},air:{n:'Air botol',h:4000,ef:{segar:38},k:'Minum',minum:1},keripik:{n:'Keripik',h:5000,ef:{kenyang:9,energi:3},k:'Makan'}};
const NAMA={energi:'energi',kenyang:'kenyang',segar:'segar'},teksEf=e=>Object.entries(e).map(([k,v])=>`+${v} ${NAMA[k]}`).join(', ');
const TUJUAN=[['minum','Minum sesuatu'],['kerja','Kerja lepas di laptop'],['warung','Jajan di Warung Bu Tini'],['ngobrol','Ngobrol dengan tetangga'],['tidur','Tidur di kasur']];
const BARU=()=>({hari:0,menit:390,uang:250000,energi:80,kenyang:65,segar:60,tas:{},log:[],tujuan:{},pintu:1,kipas:0,nasi:0,obr:{},atur:{goyang:true,fps:false,peka:1,suara:true,musik:true,tubuh:''}});
export function mulaiPermainan(M){
let s=BARU();try{const d=JSON.parse(localStorage.getItem(KUNCI));if(d&&typeof d.menit==='number')s={...s,...d,atur:{...s.atur,...d.atur}}}catch{}
const simpan=()=>{try{s.pos=[M.badan.x,M.badan.y,M.badan.yaw,M.badan.pit].map(v=>+v.toFixed(3));localStorage.setItem(KUNCI,JSON.stringify(s))}catch{}};
const b=M.badan;if(s.pos)[b.x,b.y,b.yaw,b.pit]=s.pos;M.pintu.mau=s.pintu;M.kipas.mau=s.kipas;M.goyang=s.atur.goyang;M.peka=s.atur.peka;M.fps=s.atur.fps;if(!s.atur.tubuh){let k='cewek';try{if(/^b/.test(JSON.parse(localStorage.getItem('mdn2'))?.tokoh?.[0]||''))k='cowok'}catch{}s.atur.tubuh=k}
const tubuh=()=>s.atur.tubuh==='cowok'?'b1':'a2',bisa={v:false};M.bunyi=BUNYI;const mulaiBunyi=()=>{if(bisa.v)return;bisa.v=true;try{BUNYI.mulai();BUNYI.suasana(s.atur.suara);BUNYI.musik(s.atur.musik);BUNYI.waktu(waktuDari(s.menit))}catch(e){console.error(e)}};for(const e of['pointerup','keydown','touchend'])addEventListener(e,mulaiBunyi,{passive:true});M.langkah=k=>s.atur.suara&&BUNYI.langkah(k);
const pet=$('#pet');let hp;const pesan=(t,d=3.2)=>{pet.textContent=t;pet.style.opacity=1;clearTimeout(hp);hp=setTimeout(()=>pet.style.opacity=0,d*1000)};M.pesan=pesan;
// ---- tampilan
const tgl=()=>{const d=new Date(2027,3,5+s.hari);return`${HARI[d.getDay()]}, ${d.getDate()} ${d.toLocaleDateString('id-ID',{month:'short'})}`},jam=()=>`${String(Math.floor(s.menit/60)).padStart(2,'0')}.${String(Math.floor(s.menit%60)).padStart(2,'0')}`;
let teksJam='';const segar=()=>{const t=tgl()+'  '+jam();if(t!==teksJam)$('#jam').textContent=teksJam=t;$('#uang').textContent=rp(s.uang);for(const k of['energi','kenyang','segar']){const e=$('#b'+k[0].toUpperCase()+k.slice(1));e.querySelector('i').style.width=s[k]+'%';e.classList.toggle('kurang',s[k]<18)}};
const catat=(t,n)=>{s.uang+=n;s.log.unshift([t,n]);s.log.length=Math.min(s.log.length,12)};
const capai=k=>{if(!s.tujuan[k]){s.tujuan[k]=1;const t=TUJUAN.find(x=>x[0]===k)[1];setTimeout(()=>pesan('Tujuan beres: '+t),1700)}};
const tambah=e=>{for(const k in e)s[k]=jepit(s[k]+e[k])};
// ---- panel
const pn=$('#panel');let kembaliFokus=null;
const tutup=()=>{pn.className='';pn.innerHTML='';M.beku=false;$('#hud').classList.remove('sembunyi');simpan();segar();kembaliFokus?.focus?.({preventScroll:true})};
function buka(judul,isi,klas=''){M.lepasSemua();M.beku=true;kembaliFokus=null;$('#hud').classList.add('sembunyi');pn.className='buka '+klas;pn.innerHTML=`<div class="kotak"><div class="kepala"><h2>${judul}</h2><button class="bulat" data-tutup aria-label="Tutup">${X}</button></div><div class="gulir">${isi}</div></div>`;pn.querySelector('[data-tutup]').onclick=tutup;pn.querySelector('[data-tutup]').focus({preventScroll:true});return pn}
pn.addEventListener('pointerdown',e=>{if(e.target===pn)tutup()});
const klik=(f)=>pn.querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>f(e.dataset.a,e));
// ---- waktu berjalan
const tr=$('#tirai');let sibuk=false;
async function gelap(teks,f){sibuk=true;M.lepasSemua();M.beku=true;tr.textContent=teks;tr.style.opacity=1;await tunggu(480);await f();await M.gantiSuasana(waktuDari(s.menit));BUNYI.waktu(waktuDari(s.menit));segar();await tunggu(650);tr.style.opacity=0;M.beku=pn.classList.contains('buka');sibuk=false;simpan()}
const lewat=m=>{const j=m/60;s.menit=Math.min(MALAM,s.menit+m);tambah({kenyang:-5*j,segar:-6*j})};
const cekSuasana=()=>{if(!sibuk&&M.suasana&&waktuDari(s.menit)!==M.suasana){const w=waktuDari(s.menit);gelap(({pagi:'Pagi',siang:'Siang',sore:'Sore',malam:'Malam'})[w],async()=>{})}};
// ---- benda yang bisa dipakai: [x, y, tinggi, jarak]
const dekatPintu=()=>Math.abs(b.y)<.42&&b.x>1.9&&b.x<3.2;
const B=[
{p:[2.6,-.02,1.05,1.7],t:()=>M.pintu.mau?'Buka pintu':'Tutup pintu',f(){if(!M.pintu.mau&&dekatPintu())return pesan('Mundur sedikit, pintunya kena badan sendiri.');M.tangan.main('pintu');M.pintu.mau=M.pintu.mau?0:1;BUNYI.pintu(M.pintu.mau);s.pintu=M.pintu.mau;if(!M.pintu.mau&&b.x>2.6&&b.y>0&&b.y<1.1)b.x=2.6;simpan()}},
{p:[.55,2.5,.45,1.6],t:()=>'Tidur atau rebahan',f:kasur},
{p:[.92,.42,.85,1.5],t:()=>'Buka laptop',f:laptop},
{p:[2.94,1.72,.4,1.4],t:()=>'Minum air galon',f(){M.tangan.main('minum');BUNYI.minum();tambah({segar:30});capai('minum');pesan('Segar. Air galon memang paling setia.');segar();simpan()}},
{p:[1.42,3.2,1.05,1.4],t:()=>s.kipas?'Matikan kipas':'Nyalakan kipas',f(){s.kipas=M.kipas.mau=s.kipas?0:1;M.tangan.main('pintu');BUNYI.klik();pesan(s.kipas?'Adem. Suaranya dimaklumi.':'Kipas istirahat dulu.');simpan()}},
{p:[2.2,3.3,1.05,1.4],t:()=>'Makan nasi dari rice cooker',f(){const k=s.hari*1440+s.menit;if(s.nasi&&k-s.nasi<300)return pesan('Nasinya tinggal kerak. Tunggu beberapa jam lagi.');s.nasi=k;BUNYI.makan();tambah({kenyang:22});lewat(10);pesan('Nasi putih saja. Lauknya sabar.');segar();simpan()}},
{p:[16.98,-3.75,1.1,1.9],t:()=>M.orang.cari('tini')?'Sapa Bu Tini':'Belanja di Warung Bu Tini',f:()=>M.orang.cari('tini')?sapa('tini'):warung()},{p:[16.55,-1.97,.5,1.5],t:()=>'Beli es teh, Rp4.000',f(){if(beli('esteh'))M.tangan.main('bayar')}},
{p:[-.78,-.12,1.15,1.5],t:()=>'Ketuk kamar sebelah',f(){M.tangan.main('ketuk');BUNYI.ketuk();pesan('Tidak ada jawaban, tapi suara TV-nya mengecil.')}},{p:[1.05,-4.66,1.2,1.5],t:()=>'Ketuk pintu tetangga',f(){M.tangan.main('ketuk');BUNYI.ketuk();pesan('"Paket ya? Taruh saja di depan!"')}},
{p:[5.7,-2.3,.8,1.6],t:()=>'Lihat motor',f(){pesan('Motor Pak RT. Selimutnya lebih tebal dari punyamu.')}},{p:[17.2,1.1,1.4,1.7],t:()=>'Baca tempelan di ruko',f(){pesan('Dikontrakkan. Harganya cocok untuk versi kamu 10 tahun lagi.')}},{p:[13.1,-9.6,.9,2.4],t:()=>'Lihat mobil',f(){pesan('Diselimuti sejak Lebaran. Lebaran yang mana, tidak ada yang tahu.')}}];
function minum(){capai('minum')}
function beli(k){const x=BARANG[k];if(s.uang<x.h)return pesan('Uangmu kurang '+rp(x.h-s.uang)+'.'),false;catat(x.n,-x.h);BUNYI.uang();capai('warung');if(x.langsung){tambah(x.ef);lewat(20);pesan(`${x.n} habis di tempat. ${teksEf(x.ef)}`)}else{s.tas[k]=(s.tas[k]||0)+1;pesan(x.n+' masuk tas.')}segar();simpan();return true}
function warung(){const isi=()=>`<p>Uangmu <b style="color:var(--emas)">${rp(s.uang)}</b>. Makanan panas disantap di tempat, sisanya masuk tas.</p>`+Object.entries(BARANG).map(([k,x])=>`<div class="baris"><span>${x.n}<small>${rp(x.h)}, ${teksEf(x.ef)}${x.langsung?', makan di tempat':''}</small></span><button class="t u" data-a="${k}" ${s.uang<x.h?'disabled':''}>Beli</button></div>`).join('');
buka('Warung Bu Tini',isi());const ulang=()=>{const g=pn.querySelector('.gulir'),y=g.scrollTop;g.innerHTML=isi();g.scrollTop=y;klik(a=>{const x=BARANG[a];if(beli(a)){ulang();pn.querySelector('h2').textContent=x.langsung?x.n+' habis dimakan':x.n+' masuk tas'}})};ulang()}
async function sapa(k){const q=M.orang.cari(k);if(!q)return;const D=OBROLAN[k],w=M.suasana;let blj=false;
await O.main(q,async({kata,baca,pilih,urut})=>{kata('T',D.sapa[w]);const L=k==='tini'?['Belanja, Bu','Ngobrol dulu','Nanti dulu']:['Ngobrol','Nanti dulu'];const i=await pilih(L),a=L[i];if(a==='Belanja, Bu'){blj=true;return}if(a==='Nanti dulu'){kata('T',{tini:'Ya sudah. Jangan lupa makan.',rt:'Ya. Lampu kamar dimatikan kalau pergi.',rani:'Oke, sampai nanti!'}[k]);await baca();return}
const n=s.obr[k]||0,U=[...(D[w]||[]),...D.umum],x=U[n%U.length];s.obr[k]=n+1;await urut(x.d);const j=await pilih(x.p.map(p=>p[0])),p=x.p[j];kata('S',p[0]);document.querySelector('#bT').classList.remove('ada');await baca();await urut(p[1]);
if(p[2]){const e={...p[2]};if(e.uang){if(s.uang+e.uang<0)pesan('Uangmu belum cukup. Pak RT maklum.');else{catat('Iuran sampah',e.uang);BUNYI.uang()}delete e.uang}tambah(e)}lewat(6);capai('ngobrol')});
segar();simpan();if(blj)warung()}
function tas(){const isi=()=>{const L=Object.entries(s.tas).filter(x=>x[1]>0);return L.length?L.map(([k,n])=>`<div class="baris"><span>${BARANG[k].n} × ${n}<small>${teksEf(BARANG[k].ef)}</small></span><button class="t u" data-a="${k}">${BARANG[k].k}</button></div>`).join(''):'<p>Masih kosong. Barang yang kamu beli di warung akan masuk ke sini.</p>'};
buka('Tas',isi());const ulang=()=>{pn.querySelector('.gulir').innerHTML=isi();klik(k=>{s.tas[k]--;tambah(BARANG[k].ef);if(BARANG[k].minum)minum();segar();tutup();if(BARANG[k].minum){M.tangan.main(k==='air'?'botol':'minum');BUNYI.minum()}else{M.tangan.main('makan');BUNYI.makan()}pesan(BARANG[k].n+' habis. '+teksEf(BARANG[k].ef))})};ulang()}
function kasur(){const m=s.menit;buka('Kasur',`<div class="baris"><span>Tidur sampai pagi<small>Lanjut ke besok jam 06.00, energi penuh</small></span><button class="t u" data-a="tidur">Tidur</button></div><div class="baris"><span>Rebahan 1 jam<small>+15 energi</small></span><button class="t" data-a="rebah" ${m>MALAM-60?'disabled':''}>Rebahan</button></div>`);
klik(async a=>{tutup();if(a==='tidur')await gelap('Tidur…',async()=>{s.hari++;s.menit=360;s.energi=100;s.kenyang=jepit(s.kenyang-25);s.segar=jepit(s.segar-25);capai('tidur')});else await gelap('Rebahan…',async()=>{lewat(60);tambah({energi:15})});if(a==='tidur')pesan('Selamat pagi. '+tgl()+'.')})}
function laptop(){const K={ketik:['Ketik data',120,60000,18],desain:['Desain poster',240,140000,36]},bisa=k=>s.menit+K[k][1]<=MALAM&&s.energi>K[k][3]+4;
buka('Kerja lepas',`<p>Pilih kerjaan. Dibayar begitu selesai.</p>`+Object.entries(K).map(([k,x])=>`<div class="baris"><span>${x[0]}<small>${x[1]/60} jam, +${rp(x[2])}, −${x[3]} energi${s.menit+x[1]>MALAM?'. Sudah terlalu malam':s.energi<=x[3]+4?'. Energimu kurang':''}</small></span><button class="t u" data-a="${k}" ${bisa(k)?'':'disabled'}>Kerjakan</button></div>`).join(''));
klik(async k=>{const x=K[k];tutup();await gelap(x[0]+'…',async()=>{lewat(x[1]);tambah({energi:-x[3]});catat(x[0],x[2])});pesan('Selesai. '+rp(x[2])+' masuk.');capai('kerja');segar();simpan()})}
function hpku(){buka('HP',`<div class="jam">${jam()}</div><div style="color:#c4d6dd;font-weight:500">${tgl()}</div>
<div class="kartu"><h3>Saldo</h3><div style="font-size:22px;font-weight:700">${rp(s.uang)}</div></div>
<div class="kartu"><h3>Tujuan awal</h3>${TUJUAN.map(([k,t])=>`<div><span class="${s.tujuan[k]?'beres':''}">${t}</span><span>${s.tujuan[k]?'Beres':''}</span></div>`).join('')}</div>
<div class="kartu"><h3>Catatan uang</h3>${s.log.length?s.log.slice(0,8).map(([t,n])=>`<div><span>${t}</span><span style="color:${n<0?'#ffb39a':'#b5e3a8'}">${n<0?'−':'+'}${rp(Math.abs(n))}</span></div>`).join(''):'<div>Belum ada transaksi.</div>'}</div>`,'hp')}
function jeda(){const w=M.suasana,A=s.atur;buka('Jeda',`<div class="baris"><span>Suasana<small>Jam ikut berpindah</small></span><div class="pilih">${[['pagi','Pagi'],['siang','Siang'],['sore','Sore'],['malam','Malam']].map(([k,n])=>`<button class="t" data-a="w:${k}" aria-pressed="${k===w}">${n}</button>`).join('')}</div></div>
<div class="baris"><span>Kecepatan melihat</span><input type="range" id="peka" min=".5" max="1.8" step=".1" value="${A.peka}" aria-label="Kecepatan melihat"></div>
<div class="baris"><span>Goyang saat berjalan</span><button class="t" data-a="goyang" aria-pressed="${A.goyang}">${A.goyang?'Nyala':'Mati'}</button></div>
<div class="baris"><span>Suara</span><div class="pilih"><button class="t" data-a="suara" aria-pressed="${A.suara}">Suasana</button><button class="t" data-a="musik" aria-pressed="${A.musik}">Musik</button></div></div>
<div class="baris"><span>Tanganmu</span><div class="pilih">${[['cewek','Cewek'],['cowok','Cowok']].map(([k,n])=>`<button class="t" data-a="t:${k}" aria-pressed="${k===A.tubuh}">${n}</button>`).join('')}</div></div>
<div class="baris"><span>Tampilkan FPS</span><button class="t" data-a="fps" aria-pressed="${A.fps}">${A.fps?'Nyala':'Mati'}</button></div>
<div class="baris"><span>Kembali ke kamar<small>Kalau tersangkut</small></span><button class="t" data-a="pulang">Pulang</button></div>
<div class="baris"><span>Mulai ulang Fase 1<small>Uang, hari, dan isi tas kembali ke awal</small></span><button class="t" data-a="ulang">Mulai ulang</button></div>`);
$('#peka').oninput=e=>{A.peka=M.peka=+e.target.value};let yakin=0;
klik(async(a,e)=>{if(a.startsWith('w:')){tutup();const k=a.slice(2);await gelap({pagi:'Pagi',siang:'Siang',sore:'Sore',malam:'Malam'}[k],async()=>{s.menit={pagi:420,siang:720,sore:990,malam:1140}[k]})}
else if(a==='suara'||a==='musik'){A[a]=!A[a];e.setAttribute('aria-pressed',A[a]);a==='suara'?BUNYI.suasana(A.suara):BUNYI.musik(A.musik)}
else if(a.startsWith('t:')){A.tubuh=a.slice(2);pn.querySelectorAll('[data-a^="t:"]').forEach(x=>x.setAttribute('aria-pressed',x===e));M.tangan.muat(tubuh()).catch(()=>pesan('Tangan gagal dimuat. Periksa internet.'))}
else if(a==='goyang'||a==='fps'){A[a]=!A[a];M[a]=A[a];e.setAttribute('aria-pressed',A[a]);e.textContent=A[a]?'Nyala':'Mati'}
else if(a==='pulang'){Object.assign(b,{x:2.1,y:2.75,yaw:2.8,pit:-.08,vx:0,vy:0});tutup()}
else if(a==='ulang'){if(!yakin){yakin=1;e.textContent='Yakin? Tekan lagi';return}const at=s.atur;s=BARU();s.atur=at;Object.assign(b,{x:2.1,y:2.75,yaw:2.8,pit:-.08,vx:0,vy:0});M.pintu.mau=s.pintu;M.kipas.mau=0;tutup();await gelap('Mulai lagi',async()=>{})}})}
$('#kJeda').onclick=jeda;$('#kHp').onclick=hpku;$('#kTas').onclick=tas;
// ---- cari benda di depan mata
for(const k of['rt','rani'])B.push({orang:k,get p(){const q=M.orang.cari(k);return q?[q.x,q.y,k==='rt'&&q.p.g==='duduk'?1.1:1.45,1.9]:[99,99,1,0]},t:()=>'Sapa '+(k==='rt'?'Pak RT':'Mbak Rani'),f:()=>sapa(k)});
const O=mulaiObrol(M,$);M.sesudah=()=>{if(O.aktif)O.pasang()};
let pilih=null;const ak=$('#aksi'),tg=$('#tangan');
const pakai=()=>{if(M.beku||sibuk)return;if(pilih)pilih.f();else pesan('Dekati sebuah benda dulu, lalu tekan tombol tangan.',2.4)};ak.onclick=tg.onclick=pakai;
addEventListener('keydown',e=>{if(e.repeat)return;if(O.aktif)return;if(e.code==='Escape'){if(pn.classList.contains('buka'))tutup();else if(!M.beku)jeda()}else if(!M.beku){if(e.code==='KeyF')pakai();else if(e.code==='KeyH')hpku();else if(e.code==='KeyT')tas()}});
function cari(){let best=null,nl=1e9;const fx=-Math.sin(b.yaw)*Math.cos(b.pit),fy=Math.cos(b.yaw)*Math.cos(b.pit),fz=Math.sin(b.pit),dlm=b.y>-.02&&b.x<3.3;for(const o of B){const[x,y,z,r]=o.p;if(o!==B[0]&&dlm!==(y>0))continue;const dx=x-b.x,dy=y-b.y,dz=z-b.tinggi,j=Math.hypot(dx,dy);if(j>r)continue;const z2=dz*Math.min(1,j/1.6)*.7,q=(dx*fx+dy*fy+z2*fz)/Math.hypot(dx,dy,z2);if(q<(j<.8?.55:.78))continue;const n=j*.35+(1-q)*6-(o.orang?.35:0);if(n<nl){nl=n;best=o}}
const t=best?best.t():'';if(best!==pilih||ak.classList.contains('ada')!==(!!best&&!M.tangan.aksi)||(best&&ak.lastChild.textContent!==t)){pilih=best;ak.classList.toggle('ada',!!best&&!M.tangan.aksi);tg.classList.toggle('aktif',!!best);if(best)ak.lastChild.textContent=t}}
// ---- tiap bingkai
let ac=0,as=0,malam=false,lapar=0;
let ob=-1;M.tiap=d=>{{const di=b.y>-.05&&b.x<3.3,kp=M.kipas.laju/17*(di?.11:.02)*(s.atur.suara?1:0);if(bisa.v&&Math.abs(kp-ob)>.012){ob=kp;BUNYI.kipas(kp);BUNYI.luar(!di)}}if(M.beku||sibuk)return;cari();ac+=d;as+=d;if(ac<.5)return;const q=ac;ac=0;
if(s.menit<MALAM){s.menit=Math.min(MALAM,s.menit+q*.6);const j=q*.6/60;tambah({energi:-(M.lari?14:3)*j,kenyang:-6*j,segar:-8*j});malam=false}else if(!malam){malam=true;pesan('Sudah tengah malam. Tidur di kasur untuk lanjut ke besok.',6)}
M.bolehLari=s.energi>8;if((s.kenyang<12||s.segar<12)&&performance.now()-lapar>60000){lapar=performance.now();pesan(s.segar<12?'Haus. Minum dulu, ada galon di kamar.':'Perut mulai protes. Warung Bu Tini di ujung gang.',5)}
segar();cekSuasana();if(as>6){as=0;simpan()}};
addEventListener('pagehide',simpan);document.addEventListener('visibilitychange',()=>document.hidden&&simpan());segar();
M.uji=()=>s;
return{waktuAwal:waktuDari(s.menit),tangan:tubuh,siap(){pesan(M.sentuh?'Kiri untuk berjalan, geser kanan untuk melihat, tombol tangan untuk memakai benda':'W A S D jalan, tarik mouse untuk melihat, F pakai benda, H untuk HP, T untuk tas',7)}}}
