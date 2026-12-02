// 앱 설치용 서비스 워커: 항상 인터넷에서 최신 화면을 받고, 끊겼을 때만 마지막 화면을 보여 줌
const CACHE = 'claude-intro-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put('./', copy));
      return r;
    }).catch(() => caches.match('./'))
  );
});
