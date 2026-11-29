/* Polyglot Master + GoSpeak AI — Service Worker v10
   Saat aplikasi ini di-hosting di domain sendiri, letakkan file ini
   di ROOT domain (sejajar dengan index.html) agar PWA bisa diinstal
   penuh & bekerja offline. Lihat "Area Pemilik" (#owner) di aplikasi.

   v10 (29 Nov 2026): nama cache diganti menjadi polyglot-master-v10
   (isi index.html berubah: GoSpeak mode hemat kuota & anti-lag), agar
   aktivasi versi ini menghapus cache v9. Strategi fetch sama seperti v9.

   v9 (29 Nov 2026): nama cache diganti dari polyglot-master-v1 dan
   strategi fetch diubah. Versi lama memakai cache-first untuk SEMUA
   request termasuk index.html, sehingga setelah deploy ulang browser
   tetap menyajikan index.html LAMA dari cache pada kunjungan pertama
   (perbaikan GoSpeak terlihat "tidak berubah" di produksi). Sekarang:
   - HTML / navigasi: NETWORK-FIRST — versi terbaru dari server selalu
     menang; cache hanya dipakai bila offline.
   - Aset statis lain: stale-while-revalidate (cepat + tetap segar).
   Aktivasi versi ini otomatis menghapus semua cache lama (termasuk v1). */
const CACHE_NAME = 'polyglot-master-v10';
const CORE_ASSETS = [
  './',
  './index.html',
  './assets/manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isHtml = event.request.mode === 'navigate'
    || url.pathname.endsWith('/')
    || url.pathname.endsWith('.html');

  if (isHtml) {
    // NETWORK-FIRST untuk halaman: deploy baru tidak boleh kalah oleh cache.
    event.respondWith(
      fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Aset statis: sajikan cache segera, segarkan di latar belakang.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
