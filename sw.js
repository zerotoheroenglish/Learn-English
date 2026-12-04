// Offline support: keep the app shell cached; translation/IPA requests always go to the network.
const CACHE = 'hoc-tieng-anh-v284';
const PREFIX = 'hoc-tieng-anh-';
const SHELL = ["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./app.css?h=1bf1ebf2c4","./js/data-core.js?h=c695a44e4d","./js/data-vocab.js?h=de1ae4d88a","./js/app-core.js?h=5a7d36efd3","./js/app-sync.js?h=78b85a839c","./js/app-feedback.js?h=7879ae7043","./js/data-exercises.js?h=4c8199e020","./js/app-exercises.js?h=d133519712","./js/app-review.js?h=19efa45ad7","./js/app-gxlearn.js?h=687d5aea98","./js/app-onboard.js?h=107697c1c7","./js/app-guide.js?h=2ae6fc1b9e","./js/app-backup.js?h=9cb8726de3"];
// Tab / dữ liệu nạp khi cần: KHÔNG tải sẵn lúc cài (đỡ tốn mạng và pin); được lưu offline khi bạn mở lần đầu.
// Khi cập nhật phiên bản, file nào không đổi (cùng mã băm) được chép từ bộ nhớ cũ sang, nên vẫn dùng offline được.
const LAZY_FILES = ["./js/data-vocab-vi.js?h=86a0d1968d","./js/tab-shadowing.js?h=0bc44c015c","./js/tab-questions.js?h=4679ea68e3","./js/tab-reading.js?h=ffd1ae51ff","./js/tab-talk.js?h=d09ed3f3a8","./js/vc-get.js?h=085a77bd64","./js/tab-vwrite.js?h=ed772b404a","./js/tab-para.js?h=f2f7a86a27"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Chỉ xoá các bản cache cũ của chính app này (tên bắt đầu bằng "hoc-tieng-anh-"),
// không đụng tới cache của ứng dụng khác dùng chung địa chỉ (ví dụ cùng tài khoản GitHub Pages).
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(async keys => {
    const old = keys.filter(k => k.startsWith(PREFIX) && k !== CACHE);
    if (old.length && LAZY_FILES.length) {
      const cur = await caches.open(CACHE);
      for (const u of LAZY_FILES) {
        const url = new URL(u, self.location).href;
        if (await cur.match(url)) continue;
        for (const k of old) { const r = await (await caches.open(k)).match(url); if (r) { await cur.put(url, r); break; } }
      }
    }
    await Promise.all(old.map(k => caches.delete(k)));
  }).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;           // APIs (Google Dịch, từ điển…) go straight to the network
  if (req.headers.has('range')) return;         // âm thanh phát từng đoạn: để trình duyệt tự xử lý
  const isPage = req.mode === 'navigate' || (req.destination === 'document');

  // v171: file có mã băm (?h=…) không bao giờ đổi nội dung → lấy thẳng từ bộ nhớ máy, không phải hỏi lại mạng.
  // Bản mới của app dùng mã băm mới nên vẫn luôn tải đúng bản mới.
  if (sameOrigin && url.searchParams.has('h')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    })));
    return;
  }

  // Network first so updates show up, cache as fallback when offline.
  e.respondWith(
    (sameOrigin ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req)).then(res => {
      if (res && (res.status === 200 || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(r => {
      if (r) return r;
      // chỉ trang (điều hướng) mới được trả về index.html; ảnh, script, âm thanh… trả lỗi đúng loại
      if (isPage) return caches.match('./index.html').then(p => p || new Response('Không có mạng và chưa có bản lưu offline.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
      return new Response('', { status: 504, statusText: 'Offline' });
    }))
  );
});
