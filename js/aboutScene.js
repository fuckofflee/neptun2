import { ABOUT } from './projects.js';
import { CONFIG } from './config.js';
import { getCurrentLanguage } from './languageState.js';
import { loadFonts, typewriteAll, createOverlay, make } from './overlayUtils.js';

export async function launchAboutScene(renderer, onCloseCallback) {
  await loadFonts();
  const overlay = createOverlay('about-overlay', 'about', renderer, onCloseCallback);
  const cfg = CONFIG.ABOUT_SCENE;
  const lang = getCurrentLanguage();

  const left = make('div', 'about-left');
  const title = make('div', 'about-title');
  Object.assign(title.style, {
    fontSize: cfg.TEXT.FONT_SIZE, fontFamily: cfg.TEXT.FONT_FAMILY, fontWeight: cfg.TEXT.FONT_WEIGHT,
    color: cfg.TEXT.COLOR, textAlign: cfg.TEXT.TEXT_ALIGN, letterSpacing: cfg.TEXT.LETTER_SPACING,
    lineHeight: cfg.TEXT.LINE_HEIGHT,
  });
  left.appendChild(title);

  const profile = make('img', 'about-profile');
  profile.src = cfg.IMAGE.PATH;
  profile.alt = 'ID photo strip of Léon River Martin-Bergot';
  left.appendChild(profile);
  overlay.el.appendChild(left);

  const cv = make('img', 'about-cv');
  cv.src = lang === 'fr' ? cfg.CV_IMAGE.PATH_FR : cfg.CV_IMAGE.PATH_EN;
  cv.alt = lang === 'fr' ? 'CV de Léon River Martin-Bergot' : 'CV of Léon River Martin-Bergot';
  overlay.el.appendChild(cv);

  typewriteAll(overlay, [{ el: title, text: (ABOUT[lang] || ABOUT.en).title }]);
  overlay.later(() => profile.classList.add('in'), cfg.IMAGE.POP_DELAY);
  overlay.later(() => cv.classList.add('in'), cfg.CV_IMAGE.POP_DELAY);
}
