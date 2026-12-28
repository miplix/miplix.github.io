// Память сайта: файлы — сразу из памяти, сама страница — свежая из сети, а если сеть молчит 2 с — прошлая
const NAME = 'akuna-f2649444', KEEP = ["app.js?v=0e72523a","fonts/notoserifdisplay-n-cyrillic.woff2?v=9d15569f","fonts/notoserifdisplay-n-latin.woff2?v=9d15569f","fonts/notoserifdisplay-i-latin.woff2?v=9d15569f","fonts/golostext-n-cyrillic.woff2?v=9d15569f","img/pets/s/maltipoo.webp?v=9d15569f","img/pets/s/york.webp?v=9d15569f","img/pets/s/spitz.webp?v=9d15569f","img/pets/s/toypoodle.webp?v=9d15569f","img/pets/s/minipoodle.webp?v=9d15569f","img/pets/s/smallpoodle.webp?v=9d15569f","img/pets/s/shihtzu.webp?v=9d15569f","img/pets/s/maltese.webp?v=9d15569f","img/pets/s/bichon.webp?v=9d15569f","img/pets/s/cavapoo.webp?v=9d15569f","img/pets/s/mixed.webp?v=9d15569f","img/pets/s/yorkiepoo.webp?v=9d15569f"]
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
