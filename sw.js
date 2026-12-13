// Pusula — Pamir Kılınç
// İnternet yokken de açılabilmesi için sayfayı ve yapay zeka motorunu telefonda saklar.
// Model dosyaları burada değil, motorun kendi deposunda saklanır.
const CACHE = 'pusula-v5';
const WLLAMA = 'https://cdn.jsdelivr.net/npm/@wllama/wllama@4.0.0/esm/';
// iPhone (Safari) motorun uyumluluk sürümünü kullanır: onu da sakla.
const COMPAT = 'https://cdn.jsdelivr.net/npm/@wllama/wllama-compat@4.0.0/wasm/wllama.wasm';
const CORE = [
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  WLLAMA + 'index.js',
  WLLAMA + 'wasm/wllama.wasm',
  COMPAT
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all([
        ...CORE.map(u => c.add(u).catch(() => {})),
        fetch('index.html').then(async r => {
          if (r.ok && (await r.clone().text()).includes('<title>Pusula</title>')) await c.put('./', r);
        }).catch(() => {})
      ]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isPage = r => r.mode === 'navigate';
const isLib = u => u.startsWith(WLLAMA) || u.startsWith(COMPAT) || u.startsWith('https://fonts.googleapis.com/') || u.startsWith('https://fonts.gstatic.com/');

// Sayfa: önce internetten dene (güncellemeler gelsin), olmazsa telefondakini aç.
async function page(req) {
  const c = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) {
      const text = await res.clone().text();
      // Aracı servisin uyarı sayfasını Pusula sanıp saklama.
      if (text.includes('<title>Pusula</title>')) await c.put('./', res.clone());
    }
    return res;
  } catch (e) {
    return (await c.match('./')) || Response.error();
  }
}

// Motor, yazı tipi ve simgeler: telefonda varsa oradan, yoksa internetten alıp sakla.
async function lib(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') c.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = req.url;
  if (isPage(req)) { e.respondWith(page(req)); return; }
  if (isLib(u)) { e.respondWith(lib(req)); return; }
  if (new URL(u).origin === self.location.origin) { e.respondWith(lib(req)); return; }
  // Groq ve Hugging Face isteklerine dokunma.
});
