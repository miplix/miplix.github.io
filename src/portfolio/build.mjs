// Сборка личной страницы: node portfolio/build.mjs → ../index.html и ../portfolio/
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import s from './content.mjs'
import a from '../author.mjs'
import { stamp } from '../kit/stamp.mjs'

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '../..'), out = join(root, 'portfolio')
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const T = [], t = (x) => `<span data-t="${T.push(x) - 1}">${esc(x[0])}</span>`
const ext = 'target="_blank" rel="noopener"'
const loop = (f) => `<video src="media/${f}.mp4" poster="media/${f}.webp" muted loop playsinline preload="none"></video>`
const waIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3.6 20.4 5 16.2a8.4 8.4 0 1 1 3.2 3z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.8-1.700-2-1-.9.900a5 5 0 0 1-2.600-2.600l.9-.9-1-2z" fill="currentColor" stroke="none"/></svg>'
const tg = `<div class="ways"><a class="btn" href="${a.telegram}" ${ext}>${t(s.contact)}</a><a class="btn btn-wa" data-wa href="${a.whatsapp}" ${ext}>${waIcon}WhatsApp</a></div>`

const body = `<header><span>${a.team}</span><div class="langs" role="group" aria-label="Language">${[['ru', 'RU'], ['en', 'EN'], ['ka', 'ქართ']].map(([c, n]) => `<button data-lang="${c}" lang="${c}" aria-pressed="false">${n}</button>`).join('')}</div></header>
<main><section class="field"><canvas aria-hidden="true"></canvas><h1 aria-label="${esc(s.make[0] + ' ' + s.words[0].join(', '))}"><span aria-hidden="true">${t(s.make)} <b class="made">${s.words[0][0]}</b></span></h1>
<div class="field-end"><p class="lead">${t(s.lead)}</p>${tg}</div></section>
<div class="hero"><h2 class="alive">${s.headline[0].join(' ')}</h2>
<figure class="promo"><div class="twin">${[0, 1].map(() => '<video muted playsinline preload="none"></video>').join('')}</div><figcaption class="cap">${t(s.promo.text)}<button class="sound" aria-pressed="false">${t(s.promo.sound)}</button></figcaption></figure></div>
<section class="sites"><h2 class="in-view">${t(s.sites.title)}</h2>${s.sites.items.map((i) => `<a class="site in-view" href="${i.url}"><div class="shots"><img src="${i.img}" alt="" loading="lazy" width="1440" height="900"><img src="${i.phone}" alt="" loading="lazy" width="390" height="844"></div><div><h3>${i.name}</h3><p>${t(i.text)}</p><span class="btn">${t(i.go)}</span></div></a>`).join('')}</section>
<section class="motion"><h2 class="in-view">${t(s.motion.title)}</h2><div class="reel in-view"><video src="media/reel.mp4" poster="media/reel.webp" playsinline preload="none"></video><button class="play" aria-label="Play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3v18l16-9z"/></svg></button></div><p class="cap">${t(s.motion.reel)}</p>
<div class="loops">${s.motion.items.map(([f, n]) => `<figure class="in-view">${loop(f)}<figcaption class="cap">${t(n)}</figcaption></figure>`).join('')}</div></section>
<section class="stories"><h2 class="in-view">${t(s.stories.title)}</h2><p class="in-view">${t(s.stories.text)}</p><div class="reelrow">${s.stories.items.map(([id, f, n]) => `<a class="in-view" href="https://www.youtube.com/shorts/${id}" ${ext}>${loop(f)}<span lang="ru">${n}</span></a>`).join('')}</div></section>
<section class="end"><h2 class="in-view">${t(s.end.title)}</h2>${tg}</section></main>`

rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
cpSync(join(here, 'fonts'), join(out, 'fonts'), { recursive: true })
for (const f of ['main.js', 'field.js', 'trail.js', 'promo.js', 'alive.js']) cpSync(join(here, f), join(out, f))
for (const f of ['i18n.js', 'gl.js']) cpSync(join(here, '../kit/js', f), join(out, f))
writeFileSync(join(out, 'style.css'), readFileSync(join(here, 'fonts.css'), 'utf8').replaceAll('portfolio/fonts', 'fonts') + readFileSync(join(here, 'style.css'), 'utf8'))
writeFileSync(join(root, 'index.html'), `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(s.title[0])}</title>
<meta name="description" content="${esc(s.headline[0].join(' '))}"><meta name="theme-color" content="#0f1528"><meta property="og:title" content="${esc(s.title[0])}"><meta property="og:image" content="${a.page}media/og.jpg">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230f1528'/%3E%3Cpath d='M12 9v14l11-7z' fill='%23e6bd62'/%3E%3C/svg%3E"><link rel="stylesheet" href="portfolio/style.css"><script>document.documentElement.classList.add('js')</script></head><body>${body}
<script>window.TITLE=${JSON.stringify(s.title)};window.HEAD=${JSON.stringify(s.headline)};window.MAKE=${JSON.stringify(s.make)};window.WORDS=${JSON.stringify(s.words)};window.HELLO=${JSON.stringify(s.hello)};window.T=${JSON.stringify(T)}</script><script type="module" src="portfolio/main.js"></script></body></html>`)
stamp(join(root, 'index.html'), out, join(out, 'style.css'))
console.log('готово: index.html')
