// 先給快取、背景更新：在中國連不上 github.io 時仍能打開頁面。試算表資料另存 localStorage。
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open('app').then(c => c.add('./'))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const fresh = fetch(e.request).then(async r => { if (r.ok) await (await caches.open('app')).put('./', r.clone()); return r; });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match('./').then(hit => hit || fresh));
});
