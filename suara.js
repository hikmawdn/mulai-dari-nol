// Semua suara dibuat langsung oleh kode, tanpa file rekaman.
let c,induk,sMus,sSua,sEfek,gKipas,gLuar,gHewan,tMus,tHew,tDer,wk='malam';
const now=()=>c.currentTime;
const nada=(f,t,d,v,tuju,tipe='sine',serang=.01)=>{const o=c.createOscillator(),g=c.createGain();o.type=tipe;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+serang);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(tuju);o.start(t);o.stop(t+d+.05);return o};
let bufD;const derau=(f,q,tipe,tuju,mati)=>{const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=bufD;s.loop=true;b.type=tipe;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(tuju);s.start(now(),Math.random()*2);if(mati)s.stop(now()+mati);return b};
const gn=(v,t)=>{const g=c.createGain();g.gain.value=v;g.connect(t);return g};
const ke=(g,v,d=.4)=>{if(c)g.gain.setTargetAtTime(v,now(),d)};
const hz=n=>440*2**((n-69)/12);
// Musik: piano listrik pelan, empat akor, melodi acak dari tangga nada pentatonik
const akor=[[48,55,64,67,71],[45,52,60,64,67],[50,57,60,65,69],[43,50,59,62,64]],mel=[72,74,76,79,81,84];let ak=0;
function bar(){const t=now()+.1,a=akor[ak++%4];a.forEach((n,i)=>{const s=t+i*.045;nada(hz(n),s,3.8,.05,sMus,'triangle',.02);nada(hz(n)*2,s,1.6,.012,sMus)});for(let i=1;i<7;i++)if(Math.random()<.42){const f=hz(mel[Math.random()*6|0]),s=t+i*.52;nada(f,s,1.7,.035,sMus);nada(f*2,s,.7,.008,sMus)}}
function hewan(){if(!c)return;const t=now();if(wk==='malam'){if(Math.random()<.75)for(let k=0;k<5;k++)nada(4300+Math.random()*60,t+k*.055,.05,.02,gHewan)}
 else if(wk==='pagi'){if(Math.random()<.5){const f=2400+Math.random()*1400;for(let k=0;k<2+Math.random()*4;k++){const o=nada(f,t+k*.13,.1,.03,gHewan);o.frequency.linearRampToValueAtTime(f*(1.15+Math.random()*.25),t+k*.13+.08)}}}
 else if(Math.random()<.1){nada(392,t,.18,.03,gHewan,'triangle');nada(330,t+.22,.3,.03,gHewan,'triangle')}}
export const S={
 mulai(){if(c)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();c.resume();induk=c.createDynamicsCompressor();induk.connect(c.destination);sMus=c.createGain();const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1700;sMus.gain.value=.4;sMus.connect(lp).connect(induk);sSua=gn(1,induk);sEfek=gn(1,induk);
  bufD=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=bufD.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.96+(Math.random()*2-1)*.2;d[i]=l}
  gKipas=gn(0,sSua);derau(420,.6,'bandpass',gKipas);const h=c.createOscillator();h.frequency.value=98;h.connect(gn(.05,gKipas));h.start();
  gLuar=gn(.1,sSua);const b=derau(260,.4,'lowpass',gLuar),o=c.createOscillator();o.frequency.value=.07;o.connect(gn(130,b.frequency));o.start();gHewan=gn(1,sSua);
  bar();tMus=setInterval(bar,4200);tHew=setInterval(hewan,900);document.addEventListener('visibilitychange',()=>document.hidden?c.suspend():c.resume());S.waktu(wk)},
 waktu(w){wk=w;if(c)ke(gLuar,{pagi:.16,siang:.2,sore:.22,malam:.08}[w])},
 kipas(v){if(c)ke(gKipas,v===true?.1:+v||0,.35)},
 musik(v){if(c)ke(sMus,v?.4:0,.6)},suasana(v){if(c)ke(sSua,v?1:0)},
 klik(){if(c)nada(1500,now(),.04,.05,sEfek,'square',.001)},
 ketik(){if(!c)return;const g=c.createGain(),t=now();g.gain.setValueAtTime(.16+Math.random()*.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.035);g.connect(sSua);derau(2100+Math.random()*900,1.2,'bandpass',g,.05)},
 dering(v,m){clearInterval(tDer);if(!c)return;ke(sMus,v?.12:m?.4:0,.15);if(!v)return;const satu=()=>{const t=now();[76,79,83,79,76,81,84].forEach((n,i)=>{nada(hz(n),t+i*.15,.38,.16,sEfek,'sine',.004);nada(hz(n)*3,t+i*.15,.12,.03,sEfek)});for(let k=0;k<2;k++){const g=gn(.05,sEfek);const o=c.createOscillator();o.type='square';o.frequency.value=150;o.connect(g);o.start(t+k*.6);o.stop(t+k*.6+.4)}};satu();tDer=setInterval(satu,2200)},
 balon(n){if(!c)return;const f=n==='S'?300:n==='Bapak'?150:380;for(let i=0;i<3;i++)nada(f*(1+Math.random()*.25),now()+i*.075,.07,.05,sEfek,'triangle',.008)},
 langkah(k=1){if(!c)return;const g=c.createGain(),t=now();g.gain.setValueAtTime(.2*k,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);g.connect(sSua);derau(420+Math.random()*160,.9,'bandpass',g,.1)},
 uang(){if(c)[988,1319].forEach((f,i)=>nada(f,now()+i*.07,.2,.07,sEfek,'triangle',.004))},
 jepret(){if(!c)return;const g=c.createGain(),t=now();g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);g.connect(sEfek);derau(3200,.7,'highpass',g,.08)},
 ojek(v){if(!c||!v)return;const o=c.createOscillator(),g=c.createGain(),t=now();o.type='sawtooth';o.frequency.setValueAtTime(70,t);o.frequency.linearRampToValueAtTime(130,t+.8);o.frequency.linearRampToValueAtTime(95,t+2.8);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.3);g.gain.linearRampToValueAtTime(0,t+3);const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=520;o.connect(f).connect(g).connect(sEfek);o.start(t);o.stop(t+3.1)},
 luar(v){if(c){ke(gHewan,v?1:.4,.5);ke(gLuar,(v?1.5:.7)*{pagi:.16,siang:.2,sore:.22,malam:.08}[wk])}},
 pesan(){if(c)[880,1175].forEach((f,i)=>nada(f,now()+i*.09,.22,.09,sEfek,'sine',.004))},
 kirim(){if(c)nada(620,now(),.12,.06,sEfek).frequency.linearRampToValueAtTime(980,now()+.1)},
 ketuk(){if(!c)return;for(let i=0;i<3;i++){const t=now()+i*.17,g=c.createGain();g.gain.setValueAtTime(0,now());g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);g.connect(sEfek);derau(330,1.4,'bandpass',g,.75);nada(150,t,.09,.12,sEfek,'sine',.002)}},
 pintu(v){if(!c)return;const t=now(),o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(v?118:96,t);o.frequency.linearRampToValueAtTime(v?92:132,t+.5);f.type='bandpass';f.frequency.value=900;f.Q.value=7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.1);g.gain.linearRampToValueAtTime(0,t+.55);o.connect(f).connect(g).connect(sEfek);o.start(t);o.stop(t+.6);const h=c.createGain();h.gain.setValueAtTime(0,t);h.gain.setValueAtTime(v?.6:.2,t+.56);h.gain.exponentialRampToValueAtTime(.001,t+.7);h.connect(sEfek);derau(240,.8,'lowpass',h,.8)},
 minum(){if(!c)return;for(let i=0;i<4;i++){const t=now()+.45+i*.27,o=nada(210,t,.13,.09,sEfek,'sine',.02);o.frequency.setValueAtTime(190,t);o.frequency.linearRampToValueAtTime(380,t+.11)}},
 makan(){if(!c)return;for(let i=0;i<4;i++){const t=now()+i*.3,g=c.createGain();g.gain.setValueAtTime(0,now());g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);g.connect(sEfek);derau(1500+Math.random()*700,1,'bandpass',g,1.4)}},
 tutup(){if(c)for(const k of[0,.18])nada(480,now()+k,.12,.06,sEfek)}};
