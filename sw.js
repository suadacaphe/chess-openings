// Có mạng: lấy bản mới nhất và cất lại. Mất mạng: dùng bản đã cất.
const CACHE='openings-3';   // đổi số khi thay stockfish.js
const FILES=['./','index.html','app.js','courses.js','pieces.js','puzzles.js','chess.js','stockfish.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('openings-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url); if(q.method!=='GET')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!font&&u.origin!==location.origin)return;
  const fixed=font||u.pathname.endsWith('/stockfish.js');
  e.respondWith(fixed?caches.match(q).then(r=>r||fetch(q).then(x=>put(q,x)))
    :fetch(q,{cache:'no-cache'}).then(x=>put(q,x)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||Response.error())));
});
