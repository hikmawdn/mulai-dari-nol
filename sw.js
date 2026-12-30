// simpan semua file supaya bisa dibuka tanpa internet; naikkan VERSI setiap ada perubahan
const VERSI='fase1-1',FILE=["./", "./BufferGeometryUtils.js", "./GLTFLoader.js", "./RGBELoader.js", "./dunia.glb", "./env_G.hdr", "./env_R.hdr", "./ikon-180.png", "./ikon-192.png", "./ikon-512.png", "./langit.jpg", "./lm_G.webp", "./lm_R.webp", "./main.js", "./manifest.webmanifest", "./peta.json", "./three.module.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILE.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fase1-')&&x!==VERSI).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(VERSI).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
