/* 바다 오피스 · 코인선물 조건검색기 service worker
   앱 셸만 캐시하고, 새 내용은 항상 네트워크에서 먼저 받아요.
   v8: 검색기 전용 아이콘(리퀴드 글래스 캔들스틱) + scanner-manifest.json 적용 — 캐시 버전을 올려 홈 화면 앱도 새 버전을 받게 합니다. */
var CACHE = 'bada-office-v8';
var SHELL = [
  './', './index.html', './scanner.html', './scanner-engine.js', './office.html',
  './manifest.json', './office-manifest.json', './scanner-manifest.json',
  './icon-192.png', './icon-512.png',
  './scanner-icon-192.png', './scanner-icon-512.png', './scanner-apple-icon.png',
  './bada-icon-192.png', './bada-icon-512.png'
];

self.addEventListener('install', function (e) {
  /* 한 파일이 없어도 설치는 끝나도록 파일별로 캐시해요. */
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (url) {
        return fetch(url, { cache: 'reload' }).then(function (res) {
          if (res && res.ok) { return c.put(url, res); }
        }).catch(function () { /* 없는 파일은 건너뜀 */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') { return; }
  var u = new URL(req.url);
  if (u.origin !== self.location.origin) { return; }
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) { return hit; }
        if (req.mode === 'navigate') {
          var p = u.pathname;
          if (p.slice(-12) === 'scanner.html') { return caches.match('./scanner.html'); }
          if (p.slice(-11) === 'office.html') { return caches.match('./office.html'); }
          return caches.match('./index.html');
        }
        return undefined;
      });
    })
  );
});
