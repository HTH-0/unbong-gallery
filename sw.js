/* 인터넷이 끊겨도 열리게 하는 서비스 워커.
   처음 방문 때 페이지와 작품 사진을 기기에 저장해 두고, 연결이 안 되면 저장본으로 보여 줍니다.
   사진을 여러 장 바꿨는데 옛 사진이 계속 보이면 아래 VERSION 숫자를 올려 주세요. */
var VERSION = 'unbong-v2';

importScripts('/data.js');   // WORKS 목록을 읽어 작품 사진 주소를 모은다

var CORE = ['/', '/index.html', '/app.js', '/data.js', '/fonts/noto-serif-kr.css', '/images/bg.jpg',
  '/images/ui/btn-main.png', '/images/ui/btn-sub.png', '/images/ui/btn-circle.png', '/images/ui/btn-seal.png']
  .concat(WORKS.map(function (w) { return '/' + w.src; }));

/* 글꼴은 124조각으로 나뉘어 있다. 사이트 글(index.html, data.js, app.js)에 쓰인 글자가 든 조각만 골라 저장한다 */
function fontPieces(c) {
  return Promise.all(['/fonts/noto-serif-kr.css', '/index.html', '/data.js', '/app.js'].map(function (u) {
    return fetch(u).then(function (r) { return r.text(); });
  })).then(function (t) {
    var css = t[0], used = {};
    (t[1] + t[2] + t[3]).split('').forEach(function (ch) { used[ch.codePointAt(0)] = 1; });
    var codes = Object.keys(used).map(Number), want = {};
    css.split('@font-face').forEach(function (block) {
      var src = /url\((?:'|")?([^'")]+)/.exec(block), range = /unicode-range:([^;}]+)/.exec(block);
      if (!src || !range) return;
      var hit = range[1].split(',').some(function (part) {
        var m = /U\+([0-9a-f]+)(?:-([0-9a-f]+))?/i.exec(part.trim());
        if (!m) return false;
        var lo = parseInt(m[1], 16), hi = m[2] ? parseInt(m[2], 16) : lo;
        return codes.some(function (cp) { return cp >= lo && cp <= hi; });
      });
      if (hit) want[new URL(src[1], self.location.origin + '/fonts/').pathname] = 1;
    });
    return c.addAll(Object.keys(want));
  });
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(VERSION)
      .then(function (c) { return c.addAll(CORE).then(function () { return fontPieces(c); }); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== VERSION; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

/* 페이지·코드: 인터넷 먼저, 안 되면 저장본 */
function networkFirst(req, key) {
  return fetch(req).then(function (res) {
    if (res.ok) {
      var copy = res.clone();
      caches.open(VERSION).then(function (c) { c.put(key || req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(key || req, { ignoreSearch: true }).then(function (hit) {
      return hit || Response.error();
    });
  });
}

/* 사진·글꼴: 저장본으로 바로 보여 주고, 뒤에서 새로 받아 갱신 */
function staleWhileRevalidate(e, req) {
  return caches.open(VERSION).then(function (c) {
    return c.match(req).then(function (hit) {
      var update = fetch(req).then(function (res) {
        if (res.ok) c.put(req, res.clone());
        return res;
      });
      if (hit) {
        e.waitUntil(update.catch(function () {}));
        return hit;
      }
      return update;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/api/') === 0) return;          // 방명록은 항상 인터넷으로

  if (req.mode === 'navigate') {
    e.respondWith(networkFirst(req, '/'));
    return;
  }
  if (/\.(jpg|jpeg|png|svg|woff2)$/i.test(url.pathname)) {
    e.respondWith(staleWhileRevalidate(e, req));
    return;
  }
  e.respondWith(networkFirst(req));
});
