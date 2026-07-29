document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('password') || document.getElementById('reg-password');
  const reqContainer = document.getElementById('pwd-req') || document.getElementById('reg-pwd-req');

  if (!passwordInput || !reqContainer) return;

  // Reemplazar texto estático por una lista interactiva de verificación
  reqContainer.innerHTML = `
    <div class="mt-2 text-xs space-y-1.5" id="password-rules">
      <p id="rule-length" class="text-slate-500 flex items-center gap-2">
        <span class="status-icon">⚪</span> Mínimo 8 caracteres
      </p>
      <p id="rule-upper" class="text-slate-500 flex items-center gap-2">
        <span class="status-icon">⚪</span> Al menos 1 letra mayúscula
      </p>
      <p id="rule-symbol" class="text-slate-500 flex items-center gap-2">
        <span class="status-icon">⚪</span> Al menos 1 símbolo (@, #, $, etc.)
      </p>
    </div>
  `;

  const ruleLength = document.getElementById('rule-length');
  const ruleUpper = document.getElementById('rule-upper');
  const ruleSymbol = document.getElementById('rule-symbol');

  passwordInput.addEventListener('input', (e) => {
    const val = e.target.value;

    const hasLength = val.length >= 8;
    const hasUpper = /[A-Z]/.test(val);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(val);

    updateRule(ruleLength, hasLength, 'Mínimo 8 caracteres');
    updateRule(ruleUpper, hasUpper, 'Al menos 1 letra mayúscula');
    updateRule(ruleSymbol, hasSymbol, 'Al menos 1 símbolo (@, #, $, etc.)');
  });

  function updateRule(element, isPassed, label) {
    if (isPassed) {
      element.className = 'text-green-700 font-semibold flex items-center gap-2';
      element.innerHTML = `<span class="text-green-600 font-bold">✓</span> ${label}`;
    } else {
      element.className = 'text-slate-500 flex items-center gap-2';
      element.innerHTML = `<span>⚪</span> ${label}`;
    }
  }
});