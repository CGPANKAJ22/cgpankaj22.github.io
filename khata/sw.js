'use strict';
const C = 'khata-shell';
const BASE = new URL('./', self.location.href).href;
const FILES = ['index.html', 'dashboard.html', 'app.webmanifest', 'dashboard.webmanifest', 'icon.png', 'icon-dash.png'].map((f) => BASE + f);
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  let key = u.origin + u.pathname;
  if (key === BASE) key = BASE + 'index.html';
  if (e.request.method !== 'GET' || u.search || !FILES.includes(key)) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    const stop = new AbortController();
    const t = setTimeout(() => stop.abort(), 5000);
    try {
      const r = await fetch(key, { cache: 'no-cache', signal: stop.signal });
      if (r.ok) { await c.put(key, r.clone()); return r; }
      return (await c.match(key)) || r;
    } catch (err) { return (await c.match(key)) || Response.error(); } finally { clearTimeout(t); }
  })());
});
