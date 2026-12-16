// Portfolio Romain Weiss : rendu des listes, colonne projets, étude de cas, apparitions.
import { PROJECTS, QUALITIES } from './data.js?v=8';

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const icon = (slug, color = '') => `https://cdn.simpleicons.org/${slug}${color ? '/' + color : ''}`;

// Logos : Simple Icons (CDN). Illustrator n'y est plus : tuile « Ai » faite main.
const STACK = [
  { name: 'Figma', what: 'Maquettes UI/UX et design systems', slug: 'figma' },
  { name: 'Framer', what: 'Sites et prototypes en no-code', slug: 'framer' },
  { name: 'Claude Code', what: 'Développement accéléré par l\'IA', slug: 'claude' },
  { name: 'Three.js', what: '3D et WebGL dans le navigateur', slug: 'threedotjs', color: 'white' },
  { name: 'Blender', what: 'Modèles et rendus 3D', slug: 'blender' },
  { name: 'Illustrator', what: 'Graphisme et illustration', mono: 'Ai', cls: 'ai' },
  { name: 'Rust', what: 'Applications de bureau légères', slug: 'rust', color: 'white' },
  { name: 'Python', what: 'Outils IA, scripts et serveurs MCP', slug: 'python' },
];
const MARQUEE = [
  ['figma', 'Figma'], ['framer', 'Framer'], ['claude', 'Claude'], ['threedotjs', 'Three.js'],
  ['blender', 'Blender'], ['rust', 'Rust'], ['python', 'Python'], ['react', 'React Native'],
  ['googlegemini', 'Gemini'], ['obsidian', 'Obsidian'], ['sqlite', 'SQLite'],
];

// ---------- listes de la colonne gauche ----------
const track = $('#marquee');
const row = MARQUEE.map(([s, n]) => `<span><img src="${icon(s, 'white')}" alt="" loading="lazy" width="24" height="24">${n}</span>`).join('');
track.innerHTML = row + row; // doublé pour une boucle sans à-coup
track.querySelectorAll('span:nth-child(n+' + (MARQUEE.length + 1) + ')').forEach(s => s.setAttribute('aria-hidden', 'true'));

const stackList = $('#stack-list');
STACK.forEach((t, i) => {
  const li = el('li', 'rv');
  li.dataset.d = String(Math.min(i % 4, 4));
  const tile = t.mono
    ? `<span class="tile mono ${t.cls || ''}" aria-hidden="true">${t.mono}</span>`
    : `<span class="tile"><img src="${icon(t.slug, t.color)}" alt="" loading="lazy" width="18" height="18"></span>`;
  li.innerHTML = `${tile}<div><h3>${t.name}</h3><p class="muted">${t.what}</p></div>`;
  stackList.append(li);
});

const quotes = $('#quotes');
QUALITIES.forEach(([title, text]) => {
  const li = el('li', 'rv');
  li.innerHTML = `<span class="tile" aria-hidden="true">${title[0]}</span><div><p>${title}</p><p class="muted">« ${text} »</p></div>`;
  quotes.append(li);
});

// ---------- colonne projets ----------
// Mosaïque : deux colonnes, hauteurs alternées pour que les images ne soient jamais alignées.
const SHAPES = [['tall', 'wide', 'square', 'tall'], ['square', 'tall', 'wide', 'square']];
function masonry(box, nodes) {
  box.innerHTML = '';
  const cols = [el('div', 'mcol'), el('div', 'mcol')];
  nodes.forEach((n, i) => {
    const c = i % 2, k = Math.floor(i / 2) % 4;
    n.classList.add('m-' + SHAPES[c][k]);
    cols[c].append(n);
  });
  box.append(...cols);
}

const shots = $('#shots');
// Ordre de la page d'accueil : les projets phares d'abord.
const ORDER = ['boostop', 'memoire', 'nisus', 'decathlon', 'island', 'streetquest', 'mesotes', 'lamp'];
const HOME = [...ORDER.map(id => PROJECTS.find(p => p.id === id)).filter(Boolean), ...PROJECTS.filter(p => !ORDER.includes(p.id))];
masonry(shots, HOME.map((p, i) => {
  const b = el('button', 'shot rv');
  b.type = 'button';
  b.setAttribute('aria-label', `${p.name}, ${p.tag} — voir le projet`);
  b.innerHTML = `<img src="${p.cover}" alt="" loading="${i < 4 ? 'eager' : 'lazy'}"><span class="shot-label"><span>${p.name}</span><em>${p.tag.split(" · ")[0]}</em></span>`;
  b.addEventListener('click', () => { location.hash = `#/projet/${p.id}`; });
  return b;
}));

// ---------- étude de cas ----------
const caseEl = $('#case');
let lastFocus = null;
function openCase(id) {
  const i = HOME.findIndex(p => p.id === id);
  if (i < 0) return closeCase();
  const p = HOME[i], next = HOME[(i + 1) % HOME.length];
  $('#case-t').textContent = p.name;
  $('#case-tag').textContent = `${p.tag} · ${p.year}`;
  $('#case-pitch').textContent = p.pitch;
  $('#case-info').innerHTML = Object.entries(p.info).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#case-blocks').innerHTML = p.blocks.map(([h, t]) => `<div><h3>${h}.</h3><p class="muted">${t}</p></div>`).join('');
  const url = $('#case-url');
  if (p.url) { url.href = p.url; url.hidden = false; } else url.hidden = true;
  const nb = $('#case-next'); nb.textContent = `${next.name} →`; nb.onclick = () => { location.hash = `#/projet/${next.id}`; };
  const items = [];
  if (p.video) { const v = el('video'); Object.assign(v, { src: p.video, muted: true, loop: true, autoplay: true, playsInline: true }); v.setAttribute('aria-label', `Vidéo du projet ${p.name}`); items.push(v); }
  p.media.forEach((src, k) => { const im = el('img'); im.src = src; im.alt = `${p.name}, visuel ${k + 1}`; im.loading = k < 4 ? 'eager' : 'lazy'; items.push(im); });
  masonry($('#case-media'), items.map(n => { const f = el('figure', 'tile-m'); f.append(n); return f; }));
  if (caseEl.hidden) lastFocus = document.activeElement;
  caseEl.hidden = false;
  caseEl.querySelectorAll('.col').forEach(c => { c.scrollTop = 0; });
  caseEl.scrollTop = 0;
  const show = () => caseEl.classList.add('open');
  requestAnimationFrame(show); setTimeout(show, 40); // rAF seul ne part pas en arrière-plan
  document.title = `${p.name} — Romain Weiss`;
  $('.back', caseEl).focus({ preventScroll: true });
}
function closeCase() {
  if (caseEl.hidden) return;
  caseEl.classList.remove('open');
  setTimeout(() => { if (!caseEl.classList.contains('open')) { caseEl.hidden = true; $('#case-media').innerHTML = ''; } }, 450);
  document.title = 'Romain Weiss — Designer UX/UI';
  lastFocus?.focus?.({ preventScroll: true });
}
function route() {
  const m = location.hash.match(/^#\/projet\/([\w-]+)/);
  m ? openCase(m[1]) : closeCase();
}
caseEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) location.hash = ''; });
addEventListener('keydown', e => { if (e.key === 'Escape' && !caseEl.hidden) location.hash = ''; });
addEventListener('hashchange', route);

// ---------- copier l'adresse ----------
const toast = $('#toast');
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch { /* presse-papiers indisponible */ }
  toast.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => toast.classList.remove('show'), 1600);
});

// ---------- ancres internes : défiler dans la bonne colonne ----------
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1); if (!id || id.startsWith('/')) return;
  const t = document.getElementById(id); if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});

// ---------- apparitions ----------
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
document.querySelectorAll('.sec > h2, .sec > p, .stats li, .services > li, .xp li, .links li, .contact-mail').forEach(n => n.classList.add('rv'));
const start = () => document.querySelectorAll('.rv:not(.in)').forEach(n => io.observe(n));
requestAnimationFrame(start);
setTimeout(start, 120); // onglet en arrière-plan : rAF peut ne pas partir
setTimeout(() => document.querySelectorAll('.intro .rv, .logos').forEach(n => n.classList.add('in')), 60);

route();
