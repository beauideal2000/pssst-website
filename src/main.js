import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { flavors, box, product } from './products.js';
import { createScene } from './scene.js';
import { initBag } from './bag.js';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smoother = (x) => x * x * x * (x * (x * 6 - 15) + 10);

/* ---------- Build the parts that repeat per flavour ---------- */
const story = $('#moments');
const photos = $('#storyPhotos');
const items = $('#storyItems');
const index = $('#storyIndex');

flavors.forEach((f, i) => {
  photos.insertAdjacentHTML('beforeend',
    `<img src="./img/moment-${f.photo}.jpg" alt="${f.moment}: “${f.line}”" width="768" height="1024" ${i ? 'loading="lazy"' : ''} style="z-index:${i + 1}">`);
  items.insertAdjacentHTML('beforeend', `
    <article class="story__item${i ? '' : ' is-active'}" data-i="${i}">
      <p class="label story__moment">${f.moment}</p>
      <h2 class="story__name">${f.name.replace(' ', '<br>')}</h2>
      <p class="story__meta">${product.name}, ${product.size}</p>
      <button class="btn btn--ink" type="button" data-add="${f.id}">Add to bag</button>
    </article>`);
  index.insertAdjacentHTML('beforeend',
    `<li><button type="button" data-go="${i}" aria-current="${i === 0}">${f.moment}</button></li>`);
  $('#cards').insertAdjacentHTML('beforeend', `
    <article class="card" style="--bg-c:${f.color};--ink-c:${f.ink}">
      <div class="card__photo"><img src="./img/pack-${f.slug}.jpg" alt="Pssst. ${product.name}, ${f.name}" width="262" height="850" loading="lazy"></div>
      <div class="card__foot">
        <p class="label">${product.name}</p>
        <h3 class="card__name">${f.name}</h3>
        <p class="card__meta">${f.moment}, ${product.size}${f.price != null ? ` · €${f.price}` : ''}</p>
        <button class="btn btn--ink" type="button" data-add="${f.id}">Add to bag</button>
      </div>
    </article>`);
});

document.querySelectorAll('.lines__row').forEach((row, r) => {
  const order = r ? [...flavors].reverse() : flavors;
  row.innerHTML = [...order, ...order].map((f) => `<span>${f.line}</span>`).join('');
});

// Statement: split into words for the scroll reveal.
const statement = $('#statementText');
statement.innerHTML = statement.textContent.trim().split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToEl = (target, opts = {}) => {
  if (lenis) lenis.scrollTo(target, { duration: 1.4, ...opts });
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else target.scrollIntoView();
};
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const el = document.querySelector(a.getAttribute('href'));
  if (!el) return;
  e.preventDefault();
  scrollToEl(el);
});

/* ---------- Bag ---------- */
initBag({ flavors, box, product, lenis });

/* ---------- Story: scroll position drives photo, colour, text and the 3D carousel ---------- */
const itemEls = [...items.children];
const photoEls = [...photos.children];
const indexEls = [...index.querySelectorAll('button')];
const nav = $('#nav');
const stage = $('#stage');
const steps = flavors.length - 1;
const stacked = window.matchMedia('(max-width: 860px), (max-aspect-ratio: 13/10)');
const colors = flavors.map((f) => gsap.utils.splitColor(f.color));
const mix = (a, b, t) => `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * t)).join(',')})`;
let active = -1;
let scene3d = null;

function storyMetrics() {
  const r = story.getBoundingClientRect();
  const vh = window.innerHeight;
  const enter = clamp(1 - r.top / vh);
  const prog = clamp(-r.top / (r.height - vh));
  const exit = Math.max(0, vh - r.bottom);
  return { enter, prog, exit, vh };
}

function updateStory() {
  const { enter, prog, exit, vh } = storyMetrics();
  // Each flavour rests for a while, then turns to the next one.
  const seg = prog * steps;
  const i0 = Math.min(steps - 1, Math.floor(seg));
  const f = smoother(clamp((seg - i0 - 0.28) / 0.44));
  const pos = i0 + f;

  story.style.setProperty('--bg-c', mix(colors[i0], colors[i0 + 1], f));
  photoEls.forEach((img, k) => {
    if (!k) return;
    const reveal = clamp(pos - (k - 1));
    img.style.clipPath = `inset(${(1 - reveal) * 100}% 0 0 0)`;
  });

  const now = Math.round(pos);
  if (now !== active) {
    active = now;
    story.style.setProperty('--ink-c', flavors[now].ink);
    itemEls.forEach((el, k) => el.classList.toggle('is-active', k === now));
    indexEls.forEach((el, k) => el.setAttribute('aria-current', k === now));
  }

  if (scene3d) {
    scene3d.state.enter = enter;
    scene3d.state.pos = pos;
    scene3d.state.bg.setRGB(...colors[i0].map((v, k) => (v + (colors[i0 + 1][k] - v) * f) / 255), 'srgb');
    stage.style.transform = exit ? `translate3d(0,${-exit}px,0)` : '';
    stage.style.visibility = exit >= vh ? 'hidden' : 'visible';
  }
  // The nav steps aside while the story fills the screen on small screens only.
  nav.classList.toggle('is-away', stacked.matches && enter > 0.6 && exit === 0);
}

index.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  const r = story.getBoundingClientRect();
  const top = window.scrollY + r.top + ((r.height - window.innerHeight) * Number(b.dataset.go)) / steps;
  scrollToEl(top);
});

/* ---------- 3D ---------- */
async function start3d() {
  try {
    scene3d = await createScene(stage, flavors);
  } catch (err) {
    console.warn('3D scene unavailable, showing the photo instead.', err);
    document.documentElement.classList.add('no-webgl');
    return;
  }
  window.addEventListener('pointermove', (e) => {
    scene3d.state.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    scene3d.state.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  if (reduced) {
    scene3d.state.intro.fill(1);
  } else {
    // The one orchestrated moment: headline rises, cans arrive one by one.
    flavors.forEach((_, i) => {
      const p = { v: 0 };
      gsap.to(p, { v: 1, duration: 1.5, ease: 'power3.out', delay: 0.25 + i * 0.09, onUpdate: () => { scene3d.state.intro[i] = p.v; } });
    });
  }
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  gsap.ticker.add((t) => {
    updateStory();
    if (visible && stage.style.visibility !== 'hidden') scene3d.render(t * 1000);
  });
}

if (!reduced) {
  gsap.from('.hero__title .ln > span', { yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: 0.12, delay: 0.1 });
  gsap.from('.hero__foot > *', { opacity: 0, y: 16, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 1.1 });
}
gsap.ticker.add(() => { if (!scene3d) updateStory(); });
start3d();

/* ---------- Scroll-linked details further down ---------- */
if (!reduced) {
  gsap.fromTo('#collectionPhoto img', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#collectionPhoto', start: 'top bottom', end: 'top 15%', scrub: true } });
  gsap.to('#statementText .w', { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: '#statement', start: 'top 75%', end: 'bottom 70%', scrub: true } });
  gsap.fromTo('#boxPhoto', { clipPath: 'inset(14% 14% 14% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '#box', start: 'top 85%', end: 'top 20%', scrub: true } });
  gsap.fromTo('#boxPhoto img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#box', start: 'top 85%', end: 'top 20%', scrub: true } });
  document.querySelectorAll('.lines__row').forEach((row) => {
    const dir = Number(row.dataset.dir);
    gsap.fromTo(row, { xPercent: dir < 0 ? 0 : -40 }, { xPercent: dir < 0 ? -40 : 0, ease: 'none', scrollTrigger: { trigger: '#lines', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
window.addEventListener('load', () => ScrollTrigger.refresh());
