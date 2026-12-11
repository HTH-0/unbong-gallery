/* 방명록 저장소 (Vercel 서버 함수)
   GET  /api/guestbook          → 최근 글 목록
   POST /api/guestbook {name,msg} → 글 남기기

   글은 Upstash Redis 에 저장합니다. Vercel 대시보드에서 Upstash(무료)를 이 프로젝트에
   연결하면 아래 환경 변수가 자동으로 들어옵니다. 따로 설치할 것은 없습니다. */

var URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
var TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
var KEY = 'guestbook';
var KEEP = 500;        // 최대 보관 글 수
var SHOW = 200;        // 화면에 보여 줄 글 수
var NAME_MAX = 20, MSG_MAX = 200, WAIT_SEC = 15;

function redis(cmds) {
  return fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds)
  }).then(function (r) {
    if (!r.ok) throw new Error('redis ' + r.status);
    return r.json();
  });
}

function clean(s, max) {
  return String(s == null ? '' : s)
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);
}

function list(res) {
  return redis([['LRANGE', KEY, '0', String(SHOW - 1)]]).then(function (out) {
    var items = (out[0].result || []).map(function (s) {
      try { return JSON.parse(s); } catch (e) { return null; }
    }).filter(Boolean);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ items: items });
  });
}

module.exports = async function (req, res) {
  if (!URL_ || !TOKEN) {
    res.status(503).json({ error: 'not_ready' });
    return;
  }
  try {
    if (req.method === 'GET') return await list(res);

    if (req.method === 'POST') {
      var b = req.body || {};
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
      if (b.website) { res.status(200).json({ ok: true }); return; }   // 자동 등록 막기용 숨은 칸
      var name = clean(b.name, NAME_MAX), msg = clean(b.msg, MSG_MAX);
      if (!name || !msg) { res.status(400).json({ error: 'empty' }); return; }

      var ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
      var gate = await redis([['SET', 'gb:wait:' + ip, '1', 'EX', String(WAIT_SEC), 'NX']]);
      if (gate[0].result !== 'OK') { res.status(429).json({ error: 'too_fast' }); return; }

      var item = { name: name, msg: msg, t: Date.now() };
      await redis([['LPUSH', KEY, JSON.stringify(item)], ['LTRIM', KEY, '0', String(KEEP - 1)]]);
      res.status(201).json({ ok: true, item: item });
      return;
    }

    res.setHeader('Allow', 'GET, POST');
    res.status(405).json({ error: 'method' });
  } catch (e) {
    res.status(500).json({ error: 'server' });
  }
};
