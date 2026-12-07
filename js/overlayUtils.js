import { CONFIG } from './config.js';

const FONT_FAMILIES = ['TitleFont', 'TitleFont2', 'SubtitleFont', 'TextFont'];

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fonts are declared in css/style.css; this just waits until they are ready so text does not reflow.
export function loadFonts() {
  return Promise.all(FONT_FAMILIES.map(f => document.fonts.load(`1em ${f}`))).catch(() => {});
}

// Types several elements one after the other; the whole page takes at most MAX_TYPE_MS.
// items: [{ el, text, final? }] (final(text) gives the html shown once typed, e.g. with links).
const FADE_OUT_MS = 450;
const MAX_TYPE_MS = 1000, CHAR_MS = 10;
export function typewriteAll(overlay, items, onDone) {
  const html = s => s.replace(/\n/g, '<br>');
  const finish = () => { items.forEach(({ el, text, final }) => { el.innerHTML = final ? final(text) : html(text); }); onDone?.(); };
  const total = items.reduce((n, i) => n + i.text.length, 0);
  if (!total || reducedMotion()) { finish(); return; }
  const duration = Math.min(MAX_TYPE_MS, total * CHAR_MS), t0 = performance.now();
  (function tick() {
    let left = Math.ceil(total * Math.min(1, (performance.now() - t0) / duration));
    if (left >= total) { finish(); return; }
    items.forEach(({ el, text }) => { const n = Math.min(left, text.length); left -= n; el.innerHTML = html(text.slice(0, n)); });
    overlay.later(tick, 16);
  })();
}

// Full-screen page over the canvas. Handles Escape, the close button, and cleanup of timers/videos.
export function createOverlay(id, className, renderer, onClosed) {
  document.getElementById(id)?.remove();
  const el = document.createElement('div');
  el.id = id;
  el.className = `overlay ${className}`;
  document.body.appendChild(el);

  const canvas = renderer.domElement;
  canvas.style.display = 'none';
  canvas.style.visibility = 'hidden';
  let revealed = false;

  const timers = new Set();
  let done = false, closing = false;
  const overlay = {
    el,
    // Crossfade: the gallery starts fading in underneath while this page fades out.
    requestClose() {
      if (closing) return;
      closing = true;
      el.querySelectorAll('video').forEach(v => v.pause());
      overlay.reveal();
      const ms = reducedMotion() ? 0 : FADE_OUT_MS;
      el.style.transition = `opacity ${ms}ms ease-out`;
      el.style.pointerEvents = 'none';
      void el.offsetWidth; // commit the transition before changing opacity
      el.style.opacity = '0';
      overlay.later(overlay.finish, ms + 30);
    },
    reveal() {
      if (revealed) return;
      revealed = true;
      canvas.style.display = 'block';
      canvas.style.visibility = 'visible';
      onClosed?.();
    },
    later(fn, ms) { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; },
    finish() {
      if (done) return;
      done = true;
      document.removeEventListener('keydown', onKey);
      timers.forEach(clearTimeout);
      el.querySelectorAll('video').forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
      el.remove();
      overlay.reveal();
    },
  };
  const onKey = e => { if (e.key === 'Escape') overlay.requestClose(); };
  document.addEventListener('keydown', onKey);

  const btn = document.createElement('button');
  btn.className = 'close-btn';
  btn.setAttribute('aria-label', 'Close');
  const img = document.createElement('img');
  img.src = CONFIG.IMAGE_CANVAS.CLOSE_IMAGE;
  img.alt = '';
  img.draggable = false;
  btn.appendChild(img);
  btn.addEventListener('click', () => overlay.requestClose());
  el.appendChild(btn);

  return overlay;
}

export const make = (tag, className) => {
  const n = document.createElement(tag);
  if (className) n.className = className;
  return n;
};
