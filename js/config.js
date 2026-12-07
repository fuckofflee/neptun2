export const CONFIG = {
  FAVICON_PATH: './img/neptun.ico?v=2',

  // ── Lighting / camera ──────────────────────────────────────
  USE_DIRECTIONAL_LIGHT: true,
  DIRECTIONAL_LIGHT_INTENSITY: 2.5,
  AMBIENT_LIGHT_INTENSITY: 1.5,
  MAX_PIXEL_RATIO: 2,          // desktop and tablets
  MAX_PIXEL_RATIO_TOUCH: 1.5,  // phones: saves battery and memory

  CAMERA_DISTANCE: 20,
  FOV: 50,
  NARROW_SCREEN_FIT: 0.95,     // camera pulls back so the cube fits screens narrower than this aspect ratio

  // ── Logo ───────────────────────────────────
  MAIN_OBJECT_PATH: './models/mainObject.obj',
  SECOND_OBJECT_PATH: './models/secondObject.obj',
  OBJECT_SCALE: 0.38,

  OBJECT_COLOR: '#92ff24',
  OBJECT_ROUGHNESS: 0.0005,
  OBJECT_METALNESS: 0.01,

  MAIN_OBJECT_ROTATION_SPEED: 0.003,
  SECOND_OBJECT_ROTATION_SPEED: 0.006,

  // ── Gallery cube ───────────────────────────────────────────
  CUBE_WIDTH: 8.5,
  CUBE_HEIGHT: 8.5,
  CUBE_DEPTH: 8.5,

  GALLERY_ROTATION_SPEED: 0.001,

  IMAGE_PIXEL_WIDTH: 1200,
  IMAGE_PIXEL_HEIGHT: 800,
  PIXEL_TO_WORLD: 0.004,

  POP_SPEED: 0.09,
  POP_RANDOMNESS: 950,

  ROTATION_SENSITIVITY: 0.0045,
  ROTATION_DAMPING: 0.95,
  CLICK_DISTANCE_THRESHOLD: 10,

  SHOW_LINES: true,
  LINE_COLOR: 0x000000,
  LINE_THICKNESS: 0.003,
  LINE_OPACITY: 0.8,
  LINE_START_OFFSET: 3,
  LINE_END_OFFSET: 0.52,

  IMAGES_PATH: './img/',

  ARROW: {
    PATH: './img/arrow.svg',
    SIZE: 1,
    POSITION_X: 0,
    POSITION_Y: -3.5,
    HIDDEN_OPACITY: 0,
    VISIBLE_OPACITY: 1,
    APPEAR_SPEED: 0.08,
    DISAPPEAR_SPEED: 0.12,
    CLICK_SCALE: 0.8
  },

  CURSOR: {
    SIZE: 20,
    DELAY: 0,
    CLICK_SCALE: 0.8,
    GLASS_SHADOWS: `
      inset 1px 1px 3px rgba(255, 255, 255, 0.9),
      inset -1px -1px 5px rgba(0, 0, 0, 0.1),
      inset 0 0 15px rgba(255, 255, 255, 0.3),
      0 4px 15px rgba(0, 0, 0, 0.15)
    `,
    GLASS_BACKGROUND: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 100%)',
    BLUR: '6px'
  },

  // ── About / Contact ────────────────────────────────────────
  ABOUT_SCENE: {
    TEXT: {
      FONT_SIZE:      'clamp(30px, 4vw, 52px)',
      FONT_FAMILY:    'TitleFont',
      FONT_WEIGHT:    'bold',
      COLOR:          '#000000',
      TEXT_ALIGN:     'left',
      LETTER_SPACING: '-3px',
      LINE_HEIGHT:    '0.85',
    },
    IMAGE:    { PATH: './img/profile.webp', POP_DELAY: 5500 },
    CV_IMAGE: { PATH_EN: './img/cvenglish.jpg', PATH_FR: './img/cvfrancais.jpg', POP_DELAY: 5800 },
  },

  CONTACT_SCENE: {
    TEXT: {
      FONT_SIZE:      'clamp(24px, 4vw, 52px)',
      FONT_FAMILY:    'TitleFont',
      FONT_WEIGHT:    'bold',
      COLOR:          '#000000',
      TEXT_ALIGN:     'left',
      LETTER_SPACING: '-3px',
      LINE_HEIGHT:    '0.85',
    }
  },

  CONTACT_LINKS: {
    EMAIL: 'leonmartinbergot@hotmail.com',
    PHONE: '+33 6 52 08 05 88',
    INSTAGRAM_URL: 'https://www.instagram.com/neptunhuh/',
  },

  // ── Project page (layout lives in css/style.css) ───────────
  IMAGE_CANVAS: {
    CLOSE_IMAGE: './img/close.png',

    TITLE: {
      PARTS: [
        {
          FONT_FAMILY:    'TitleFont',
          FONT_SIZE:      'clamp(30px, 4vw, 52px)',
          FONT_WEIGHT:    'bold',
          FONT_STYLE:     'normal',
          COLOR:          '#000000',
          LETTER_SPACING: '-3px',
          LINE_HEIGHT:    '0.85',
          DISPLAY_BLOCK:  true
        },
        {
          FONT_FAMILY:    'TitleFont2',
          FONT_SIZE:      'clamp(30px, 4vw, 50px)',
          FONT_WEIGHT:    'normal',
          FONT_STYLE:     'normal',
          COLOR:          '#000000',
          LETTER_SPACING: '-3px',
          DISPLAY_BLOCK:  false
        }
      ]
    },

    SUBTITLE: {
      FONT_FAMILY:    'SubtitleFont',
      FONT_SIZE:      'clamp(16px, 1vw, 18px)',
      FONT_WEIGHT:    'normal',
      FONT_STYLE:     'italic',
      COLOR:          '#000000',
      LINE_HEIGHT:    '0.85',
      LETTER_SPACING: '0.5px',
    },

    METADATA: {
      FONT_FAMILY:    'TextFont',
      FONT_SIZE:      'clamp(10px, 0.9vw, 12px)',
      COLOR:          '#999999',
      LINE_HEIGHT:    '0.85',
      LETTER_SPACING: '0.3px',
      MARGIN_BOTTOM:  '6px',
      LABELS: { date: 'Date', client: 'Client', collaboration: 'Collaboration', category: 'Category' }
    },
  },

  // ── Timings ────────────────────────────────────────────────
  GALLERY_INACTIVITY_TIMEOUT: 20000,
  GALLERY_FADE_SPEED: 0.05,

  CUBE_ALIGN_ROTATION_SPEED:  0.07,
  CUBE_ALIGN_FADE_SPEED:      0.04,
  CUBE_ALIGN_PAUSE_MS:        150,
  CUBE_ALIGN_SELECTED_DELAY:  350,

  CANVAS_MEDIA_POP_SPEED:       0.12,
  CANVAS_MEDIA_POP_DELAY_MIN:   100,
  CANVAS_MEDIA_POP_DELAY_MAX:   800,

};
