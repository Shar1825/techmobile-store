document.addEventListener('DOMContentLoaded', () => {
  const btnText = document.getElementById('btn-text-size');
  const btnContrast = document.getElementById('btn-contrast');
  const btnFont = document.getElementById('btn-font');
  const selectRate = document.getElementById('select-rate');

  // Ciclo de tamaño de texto: normal -> grande -> xgrande -> normal
  const TEXT_KEY = 'techmobile_textSize';
  function applyTextSize(size) {
    document.documentElement.classList.remove('text-sm','text-lg','text-xl');
    if (size === 'large') document.documentElement.classList.add('text-lg');
    if (size === 'xlarge') document.documentElement.classList.add('text-xl');
    localStorage.setItem(TEXT_KEY, size);
  }
  function cycleTextSize(){
    const current = localStorage.getItem(TEXT_KEY) || 'normal';
    const next = current === 'normal' ? 'large' : current === 'large' ? 'xlarge' : 'normal';
    applyTextSize(next);
    updateTextBtn(next);
  }
  function updateTextBtn(size){ if (!btnText) return; btnText.textContent = size === 'normal' ? 'A+' : size === 'large' ? 'A++' : 'A+++'; }
  if (btnText) {
    btnText.addEventListener('click', cycleTextSize);
    // inicializar
    const saved = localStorage.getItem(TEXT_KEY) || 'normal';
    applyTextSize(saved);
    updateTextBtn(saved);
  }

  // Alternar alto contraste usando variables CSS
  const CONTRAST_KEY = 'techmobile_highContrast';
  function applyContrast(on) {
    document.documentElement.classList.toggle('high-contrast', !!on);
    localStorage.setItem(CONTRAST_KEY, !!on);
    if (btnContrast) btnContrast.setAttribute('aria-pressed', !!on);
  }
  if (btnContrast) {
    btnContrast.addEventListener('click', () => applyContrast(!document.documentElement.classList.contains('high-contrast')));
    const savedC = localStorage.getItem(CONTRAST_KEY) === 'true';
    applyContrast(savedC);
  }

  // Fuente legible (más espacio y fuente sans)
  const FONT_KEY = 'techmobile_readableFont';
  function applyReadableFont(on){
    document.documentElement.classList.toggle('readable-font', !!on);
    localStorage.setItem(FONT_KEY, !!on);
    if (btnFont) btnFont.setAttribute('aria-pressed', !!on);
  }
  if (btnFont) {
    btnFont.addEventListener('click', () => applyReadableFont(!document.documentElement.classList.contains('readable-font')));
    const savedF = localStorage.getItem(FONT_KEY) === 'true';
    applyReadableFont(savedF);
  }

  // Lectura por voz (SpeechSynthesis)
  const btnSpeak = document.getElementById('btn-speak');
  if (btnSpeak) {
    let utterance = null;
    let speaking = false;

    function getReadableText() {
      const main = document.querySelector('main');
      const el = main || document.body;
      // Exclude script/style and hidden elements by using innerText
      return el.innerText.trim();
    }

    function startSpeaking() {
      if (!('speechSynthesis' in window)) {
        alert('Lo siento — síntesis de voz no soportada en este navegador.');
        return;
      }
      const text = getReadableText();
      if (!text) return;
      utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      // aplicar velocidad seleccionada
      try { utterance.rate = parseFloat(selectRate?.value || '1'); } catch(e){ utterance.rate = 1; }
      utterance.pitch = 1;
      utterance.onend = () => { speaking = false; updateBtn(); };
      utterance.onerror = () => { speaking = false; updateBtn(); };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      speaking = true;
      updateBtn();
    }

    function stopSpeaking(){
      try { window.speechSynthesis.cancel(); } catch(e){}
      speaking = false;
      updateBtn();
    }

    function updateBtn(){
      if (!btnSpeak) return;
      if (speaking) {
        btnSpeak.textContent = 'Detener lectura';
        btnSpeak.setAttribute('aria-pressed', 'true');
      } else {
        btnSpeak.textContent = 'Escuchar';
        btnSpeak.setAttribute('aria-pressed', 'false');
      }
    }

    btnSpeak.addEventListener('click', () => {
      if (speaking) stopSpeaking(); else startSpeaking();
    });
    updateBtn();
  }
});