import { CONTACT } from './projects.js';
import { CONFIG } from './config.js';
import { getCurrentLanguage } from './languageState.js';
import { loadFonts, typewriteAll, createOverlay, make } from './overlayUtils.js';

// Once typing is finished, turn the email, phone number and Instagram handle into real links.
function linkify(text) {
  const { EMAIL, PHONE, INSTAGRAM_URL } = CONFIG.CONTACT_LINKS;
  return text
    .replace(/\n/g, '<br>')
    .replace(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)
    .replace(PHONE, `<a href="tel:${PHONE.replace(/ /g, '')}">${PHONE}</a>`)
    .replace('@neptunhuh', `<a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">@neptunhuh</a>`);
}

export async function launchContactScene(renderer, onCloseCallback) {
  await loadFonts();
  const overlay = createOverlay('contact-overlay', 'contact', renderer, onCloseCallback);
  const t = CONFIG.CONTACT_SCENE.TEXT;
  const lang = getCurrentLanguage();
  const text = (CONTACT[lang] || CONTACT.en).title;

  const title = make('div', 'contact-text');
  Object.assign(title.style, {
    fontSize: t.FONT_SIZE, fontFamily: t.FONT_FAMILY, fontWeight: t.FONT_WEIGHT, color: t.COLOR,
    textAlign: t.TEXT_ALIGN, letterSpacing: t.LETTER_SPACING, lineHeight: t.LINE_HEIGHT,
  });
  overlay.el.appendChild(title);

  typewriteAll(overlay, [{ el: title, text, final: linkify }]);
}
