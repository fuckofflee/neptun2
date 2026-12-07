import { CONFIG } from './config.js';
import { PROJECTS } from './projects.js';
import { MEDIA_SIZES } from './mediaSizes.js';
import { getCurrentLanguage } from './languageState.js';
import { loadFonts, typewriteAll, createOverlay, reducedMotion, make } from './overlayUtils.js';

const pick = (v, lang) => (v && typeof v === 'object') ? (v[lang] ?? v.en ?? '') : (v ?? '');
const linkify = text => text.replace(/\n/g, '<br>')
  .replace(/https?:\/\/[^\s<]+/g, url => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
const rand = (min, max) => min + Math.random() * (max - min);

export async function launchCanvasScene(renderer, onCloseCallback, projectIndex) {
  await loadFonts();

  const project = PROJECTS[projectIndex] || {};
  const folder = `${CONFIG.IMAGES_PATH}project${projectIndex + 1}/`;
  const lang = getCurrentLanguage();
  const cfg = CONFIG.IMAGE_CANVAS;
  const overlay = createOverlay('project-overlay', '', renderer, onCloseCallback);

  const layout = make('div', 'cnv-layout');
  const left = make('div', 'cnv-left');
  const right = make('div', 'cnv-right');
  const grid = make('div', 'cnv-grid');

  // ── Left panel: title, description, metadata (typed out one after the other) ──
  const typed = [];

  const titleWrapper = make('div');
  titleWrapper.style.marginBottom = '32px';
  const segments = pick(project.title, lang).split(' | ');
  cfg.TITLE.PARTS.forEach((part, i) => {
    if (!segments[i]) return;
    const span = make('span');
    Object.assign(span.style, {
      fontFamily: part.FONT_FAMILY, fontSize: part.FONT_SIZE, fontWeight: part.FONT_WEIGHT,
      fontStyle: part.FONT_STYLE, color: part.COLOR, letterSpacing: part.LETTER_SPACING,
      lineHeight: part.LINE_HEIGHT || '1.1', display: part.DISPLAY_BLOCK ? 'block' : 'inline',
    });
    titleWrapper.appendChild(span);
    typed.push({ el: span, text: segments[i] });
  });
  left.appendChild(titleWrapper);

  const description = pick(project.description, lang).trim();
  if (description) {
    const s = cfg.SUBTITLE;
    const el = make('div', 'cnv-desc');
    Object.assign(el.style, {
      fontFamily: s.FONT_FAMILY, fontSize: s.FONT_SIZE, fontWeight: s.FONT_WEIGHT, fontStyle: s.FONT_STYLE,
      color: s.COLOR, lineHeight: s.LINE_HEIGHT, letterSpacing: s.LETTER_SPACING,
    });
    left.appendChild(el);
    typed.push({ el, text: description, final: linkify });
  }

  const m = cfg.METADATA;
  Object.entries(cfg.METADATA.LABELS).forEach(([key, label]) => {
    const value = project.metadata?.[key];
    if (!value) return;
    const el = make('div');
    Object.assign(el.style, {
      fontFamily: m.FONT_FAMILY, fontSize: m.FONT_SIZE, color: m.COLOR, lineHeight: m.LINE_HEIGHT,
      letterSpacing: m.LETTER_SPACING, marginBottom: m.MARGIN_BOTTOM,
    });
    left.appendChild(el);
    typed.push({ el, text: `${label}: ${value}` });
  });

  // ── Right panel: media grid ──
  const captions = {};
  (project.slides || []).forEach(s => { captions[s.src.split('/').pop()] = pick(s.text, lang); });

  // Sound on. If the browser still blocks it, play muted and unmute at the next click or key press.
const blocked = new Set();
const play = v => v.play().catch(() => { v.muted = true; blocked.add(v); v.play().catch(() => {}); });
const unmuteBlocked = () => { blocked.forEach(v => { v.muted = false; }); blocked.clear(); };
overlay.el.addEventListener('pointerdown', unmuteBlocked);
overlay.el.addEventListener('keydown', unmuteBlocked);

// videos only play while they are on screen (saves bandwidth, CPU and battery)
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) play(e.target); else e.target.pause(); });
  }, { threshold: 0.25 });

  const titleText = segments[0] || '';
  const items = (project.mediaFiles || []).map(file => {
    const path = folder + file;
    const size = MEDIA_SIZES[path.replace('./', '')];
    const caption = captions[file];
    const isVideo = file.endsWith('.mp4');

    const media = make(isVideo ? 'video' : 'img', 'cnv-media');
    if (size) { media.width = size[0]; media.height = size[1]; } // reserves space: no layout jumps
    if (isVideo) {
      media.loop = true;
      media.playsInline = true;
      media.preload = 'metadata';
      media.poster = path.replace(/\.mp4$/, '.poster.webp');
      media.src = path; // starts playing once the item has popped in (see below)
    } else {
      media.loading = 'lazy';
      media.decoding = 'async';
      media.alt = caption || titleText;
      media.src = path;
    }
    media.draggable = false;

    const item = make('div', 'cnv-item');
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-pressed', 'false');
    item.appendChild(media);
    if (caption) {
      const c = make('div', 'cnv-caption');
      c.textContent = caption;
      item.appendChild(c);
    }
    grid.appendChild(item);
    return item;
  });

  // click: expand to the full width (and unmute a video); only one item is expanded at a time
  let expanded = null;
  const setExpanded = (item, open) => {
    item.classList.toggle('wide', open);
    item.setAttribute('aria-pressed', String(open));
    const video = item.querySelector('video');
    if (video && open) play(video);
  };
  items.forEach(item => {
    const toggle = () => {
      if (expanded && expanded !== item) setExpanded(expanded, false);
      const open = !item.classList.contains('wide');
      setExpanded(item, open);
      expanded = open ? item : null;
      if (open) item.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
    };
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });

  right.appendChild(grid);
  layout.append(left, right);
  overlay.el.appendChild(layout);

  // ── Entrance: text fades in and types out, then the media pops in at random times ──
  requestAnimationFrame(() => left.classList.add('in'));

  typewriteAll(overlay, typed, () => items.forEach(item => overlay.later(() => {
    item.classList.add('in');
    const video = item.querySelector('video');
    if (video) videoObserver.observe(video);
  }, reducedMotion() ? 0 : rand(CONFIG.CANVAS_MEDIA_POP_DELAY_MIN, CONFIG.CANVAS_MEDIA_POP_DELAY_MAX))));
  // Exit is handled by createOverlay (smooth crossfade back to the gallery).
}
