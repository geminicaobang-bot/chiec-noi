// Giữ cả game trong iPhone: lần sau mở không cần mạng, không cần máy tính
const BAN='abu-w849892019d',TEP=['./','game.js','giong.js','truoc.js','kieu.css','them.css','bt.png','manifest.json','p/v6.woff2','p/v8.woff2','p/l6.woff2','p/l8.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(BAN).then(c=>c.addAll(TEP.map(t=>new Request(t,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('abu-')&&x!==BAN).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;e.respondWith(caches.open(BAN).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
