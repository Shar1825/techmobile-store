document.addEventListener('DOMContentLoaded', () => {
  const btnText = document.getElementById('btn-text-size');
  const btnContrast = document.getElementById('btn-contrast');
  const btnReading = document.getElementById('btn-reading-mode');
  const btnUnderline = document.getElementById('btn-underline-links');
  const btnReset = document.getElementById('btn-reset-a11y');

  const STORAGE_KEYS = {
    textSize: 'techmobile_a11y_text_size',
    contrast: 'techmobile_a11y_contrast',
    readingMode: 'techmobile_a11y_reading_mode',
    underlineLinks: 'techmobile_a11y_underline_links'
  };

  function getSavedProfilePreferences() {
    return JSON.parse(localStorage.getItem('techmobile_accessibility_preferences')) || {
      screenReaderOptimized: false,
      highContrastDefault: false,
      readingMode: false,
      underlineLinks: false
    };
  }

  function getAnnouncer() {
    let announcer = document.getElementById('a11y-announcer');

    if (!announcer) {
      announcer = document.createElement('div');
      announcer.id = 'a11y-announcer';
      announcer.setAttribute('aria-live', 'polite');
      announcer.setAttribute('aria-atomic', 'true');
      announcer.className = 'sr-only';
      document.body.appendChild(announcer);
    }

    return announcer;
  }

  function announce(message) {
    const announcer = getAnnouncer();
    announcer.textContent = '';

    setTimeout(() => {
      announcer.textContent = message;
    }, 50);
  }

  function injectAccessibilityStyles() {
    if (document.getElementById('a11y-dynamic-styles')) return;

    const style = document.createElement('style');
    style.id = 'a11y-dynamic-styles';
    style.textContent = `
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .a11y-high-contrast {
        background-color: #000000 !important;
        color: #ffffff !important;
      }

      .a11y-high-contrast main,
      .a11y-high-contrast nav,
      .a11y-high-contrast header,
      .a11y-high-contrast section,
      .a11y-high-contrast article,
      .a11y-high-contrast aside,
      .a11y-high-contrast footer,
      .a11y-high-contrast form,
      .a11y-high-contrast div {
        background-color: #000000 !important;
        color: #ffffff !important;
        border-color: #ffffff !important;
      }

      .a11y-high-contrast a,
      .a11y-high-contrast h1,
      .a11y-high-contrast h2,
      .a11y-high-contrast h3,
      .a11y-high-contrast h4,
      .a11y-high-contrast h5,
      .a11y-high-contrast h6,
      .a11y-high-contrast p,
      .a11y-high-contrast span,
      .a11y-high-contrast label,
      .a11y-high-contrast li,
      .a11y-high-contrast strong,
      .a11y-high-contrast small {
        color: #ffffff !important;
      }

      .a11y-high-contrast a {
        text-decoration: underline !important;
      }

      .a11y-high-contrast button {
        background-color: #ffffff !important;
        color: #000000 !important;
        border: 2px solid #ffffff !important;
      }

      .a11y-high-contrast input,
      .a11y-high-contrast select,
      .a11y-high-contrast textarea {
        background-color: #000000 !important;
        color: #ffffff !important;
        border: 2px solid #ffffff !important;
      }

      .a11y-high-contrast input::placeholder,
      .a11y-high-contrast textarea::placeholder {
        color: #d1d5db !important;
      }

      .a11y-high-contrast .cart-badge {
        background-color: #ffffff !important;
        color: #000000 !important;
      }

      .a11y-reading-mode main,
      .a11y-reading-mode section,
      .a11y-reading-mode article,
      .a11y-reading-mode .reading-container {
        max-width: 760px !important;
        margin-left: auto !important;
        margin-right: auto !important;
        line-height: 1.9 !important;
        letter-spacing: 0.02em;
      }

      .a11y-reading-mode p,
      .a11y-reading-mode li,
      .a11y-reading-mode label,
      .a11y-reading-mode span {
        line-height: 1.9 !important;
      }

      .a11y-underline-links a {
        text-decoration: underline !important;
      }

      .screen-reader-optimized a:focus-visible,
      .screen-reader-optimized button:focus-visible,
      .screen-reader-optimized input:focus-visible,
      .screen-reader-optimized select:focus-visible,
      .screen-reader-optimized textarea:focus-visible,
      button:focus-visible,
      a:focus-visible,
      input:focus-visible,
      select:focus-visible,
      textarea:focus-visible {
        outline: 3px solid #f59e0b !important;
        outline-offset: 3px !important;
      }
    `;

    document.head.appendChild(style);
  }

  function applyTextSize(enabled) {
    document.documentElement.classList.toggle('text-lg', enabled);
    localStorage.setItem(STORAGE_KEYS.textSize, enabled ? 'on' : 'off');

    if (btnText) {
      btnText.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btnText.setAttribute(
        'aria-label',
        enabled ? 'Desactivar texto grande' : 'Activar texto grande'
      );
    }
  }

  function applyContrast(enabled) {
    document.body.classList.toggle('a11y-high-contrast', enabled);
    localStorage.setItem(STORAGE_KEYS.contrast, enabled ? 'on' : 'off');

    if (btnContrast) {
      btnContrast.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btnContrast.setAttribute(
        'aria-label',
        enabled ? 'Desactivar alto contraste' : 'Activar alto contraste'
      );
    }
  }

  function applyReadingMode(enabled) {
    document.body.classList.toggle('a11y-reading-mode', enabled);
    localStorage.setItem(STORAGE_KEYS.readingMode, enabled ? 'on' : 'off');

    if (btnReading) {
      btnReading.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btnReading.setAttribute(
        'aria-label',
        enabled ? 'Desactivar modo lectura' : 'Activar modo lectura'
      );
    }
  }

  function applyUnderlineLinks(enabled) {
    document.body.classList.toggle('a11y-underline-links', enabled);
    localStorage.setItem(STORAGE_KEYS.underlineLinks, enabled ? 'on' : 'off');

    if (btnUnderline) {
      btnUnderline.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btnUnderline.setAttribute(
        'aria-label',
        enabled ? 'Desactivar subrayado de enlaces' : 'Activar subrayado de enlaces'
      );
    }
  }

  function applyScreenReaderOptimization(enabled) {
    document.body.classList.toggle('screen-reader-optimized', enabled);
  }

  function restorePreferences() {
    const savedTextSize = localStorage.getItem(STORAGE_KEYS.textSize) === 'on';
    const savedContrast = localStorage.getItem(STORAGE_KEYS.contrast) === 'on';
    const savedReadingMode = localStorage.getItem(STORAGE_KEYS.readingMode) === 'on';
    const savedUnderlineLinks = localStorage.getItem(STORAGE_KEYS.underlineLinks) === 'on';

    const savedProfile = getSavedProfilePreferences();

    applyTextSize(savedTextSize);
    applyContrast(savedContrast || savedProfile.highContrastDefault);
    applyReadingMode(savedReadingMode || savedProfile.readingMode);
    applyUnderlineLinks(savedUnderlineLinks || savedProfile.underlineLinks);
    applyScreenReaderOptimization(savedProfile.screenReaderOptimized);
  }

  function resetAccessibilityPreferences() {
    localStorage.removeItem(STORAGE_KEYS.textSize);
    localStorage.removeItem(STORAGE_KEYS.contrast);
    localStorage.removeItem(STORAGE_KEYS.readingMode);
    localStorage.removeItem(STORAGE_KEYS.underlineLinks);

    applyTextSize(false);
    applyContrast(false);
    applyReadingMode(false);
    applyUnderlineLinks(false);

    const savedProfile = getSavedProfilePreferences();
    applyScreenReaderOptimization(savedProfile.screenReaderOptimized);

    announce('Preferencias de accesibilidad restablecidas');
  }

  injectAccessibilityStyles();
  restorePreferences();
  getAnnouncer();

  if (btnText) {
    btnText.type = 'button';
    btnText.addEventListener('click', () => {
      const enabled = !document.documentElement.classList.contains('text-lg');
      applyTextSize(enabled);
      announce(enabled ? 'Texto grande activado' : 'Texto grande desactivado');
    });
  }

  if (btnContrast) {
    btnContrast.type = 'button';
    btnContrast.addEventListener('click', () => {
      const enabled = !document.body.classList.contains('a11y-high-contrast');
      applyContrast(enabled);
      announce(enabled ? 'Alto contraste activado' : 'Alto contraste desactivado');
    });
  }

  if (btnReading) {
    btnReading.type = 'button';
    btnReading.addEventListener('click', () => {
      const enabled = !document.body.classList.contains('a11y-reading-mode');
      applyReadingMode(enabled);
      announce(enabled ? 'Modo lectura activado' : 'Modo lectura desactivado');
    });
  }

  if (btnUnderline) {
    btnUnderline.type = 'button';
    btnUnderline.addEventListener('click', () => {
      const enabled = !document.body.classList.contains('a11y-underline-links');
      applyUnderlineLinks(enabled);
      announce(enabled ? 'Subrayado de enlaces activado' : 'Subrayado de enlaces desactivado');
    });
  }

  if (btnReset) {
    btnReset.type = 'button';
    btnReset.addEventListener('click', () => {
      resetAccessibilityPreferences();
    });
  }
});
