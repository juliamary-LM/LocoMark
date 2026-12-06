const CACHE = 'locomark-app-v2';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll([
      './',
      './index.html',
      './mobile-final-preview.html',
      './manifest.json',
      './icon-192.png',
      './icon-512.png'
    ])).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith('locomark-app-') && k !== CACHE)
      .map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if(event.request.method !== 'GET' ||
     url.origin !== self.location.origin ||
     !url.href.startsWith(self.registration.scope)) return;

  if(event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(async () =>
      new Response(
        '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>LocoMark offline</title><h1>LocoMark</h1><p>An internet connection is required to use LocoMark.</p><p><a href="./">Try again</a></p></html>',
        {headers:{'Content-Type':'text/html; charset=utf-8'}}
      )
    ));
  }
});
