// Память сайта: файлы — сразу из памяти, сама страница — свежая из сети, а если сеть молчит 2 с — прошлая
const NAME = 'akuna-ea8d0a21', KEEP = ["app.js?v=3206a14b","fonts/notoserifdisplay-n-cyrillic.woff2?v=d2457edc","fonts/notoserifdisplay-n-latin.woff2?v=d2457edc","fonts/notoserifdisplay-i-latin.woff2?v=d2457edc","fonts/golostext-n-cyrillic.woff2?v=d2457edc","img/pets/s/maltipoo.webp?v=d2457edc","img/pets/s/york.webp?v=d2457edc","img/pets/s/spitz.webp?v=d2457edc","img/pets/s/toypoodle.webp?v=d2457edc","img/pets/s/minipoodle.webp?v=d2457edc","img/pets/s/smallpoodle.webp?v=d2457edc","img/pets/s/shihtzu.webp?v=d2457edc","img/pets/s/maltese.webp?v=d2457edc","img/pets/s/bichon.webp?v=d2457edc","img/pets/s/cavapoo.webp?v=d2457edc","img/pets/s/mixed.webp?v=d2457edc","img/pets/s/yorkiepoo.webp?v=d2457edc"]
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then((c) => c.addAll(KEEP)).catch(() => {})) })
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('akuna-') && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url)
  if (r.method !== 'GET' || u.origin !== location.origin) return
  const save = (key) => (res) => { if (res.ok && res.status === 200) { const copy = res.clone(); e.waitUntil(caches.open(NAME).then((c) => c.put(key, copy))) } return res }
  if (r.mode === 'navigate') {
    const home = u.origin + u.pathname, net = fetch(r).then(save(home)), old = () => caches.match(home)
    const wait = new Promise((ok) => setTimeout(() => old().then((x) => x && ok(x)), 2000))
    return e.respondWith(Promise.race([net, wait]).catch(() => old().then((x) => x || Response.error())))
  }
  if (u.searchParams.has('v')) e.respondWith(caches.match(r).then((x) => x || fetch(r).then(save(r))))
})
