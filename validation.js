document.addEventListener('DOMContentLoaded', () => {
  const passwordInput = document.getElementById('password');
  const registerForm = document.getElementById('register-form');

  const ruleLength = document.getElementById('rule-length');
  const ruleUppercase = document.getElementById('rule-uppercase');
  const ruleSymbol = document.getElementById('rule-symbol');

  function updateRule(element, isValid) {
    if (!element) return;

    const icon = element.querySelector('.rule-icon');

    if (isValid) {
      element.classList.remove('text-slate-500');
      element.classList.add('text-green-600', 'font-medium');
      if (icon) icon.textContent = '✔';
    } else {
      element.classList.remove('text-green-600', 'font-medium');
      element.classList.add('text-slate-500');
      if (icon) icon.textContent = '○';
    }
  }

  function updatePasswordStyles(isValid, hasTyped) {
    if (!passwordInput) return;

    passwordInput.classList.remove(
      'border-gray-300',
      'border-red-500',
      'border-green-500',
      'focus:ring-red-500',
      'focus:ring-green-500',
      'focus:ring-blue-800'
    );

    if (!hasTyped) {
      passwordInput.classList.add('border-gray-300', 'focus:ring-blue-800');
      return;
    }

    if (isValid) {
      passwordInput.classList.add('border-green-500', 'focus:ring-green-500');
    } else {
      passwordInput.classList.add('border-red-500', 'focus:ring-red-500');
    }
  }

  function validatePasswordLive(value) {
    const hasMinLength = value.length >= 8;
    const hasUppercase = /[A-ZÁÉÍÓÚÑ]/.test(value);
    const hasSymbol = /[^A-Za-z0-9ÁÉÍÓÚáéíóúÑñ]/.test(value);

    updateRule(ruleLength, hasMinLength);
    updateRule(ruleUppercase, hasUppercase);
    updateRule(ruleSymbol, hasSymbol);

    const isValid = hasMinLength && hasUppercase && hasSymbol;
    updatePasswordStyles(isValid, value.length > 0);

    return isValid;
  }

  if (passwordInput) {
    passwordInput.addEventListener('input', (e) => {
      validatePasswordLive(e.target.value);
    });

    passwordInput.addEventListener('blur', (e) => {
      validatePasswordLive(e.target.value);
    });
  }

  if (registerForm && passwordInput) {
    registerForm.addEventListener('submit', (e) => {
      const email = document.getElementById('email').value.trim();
      const isValid = validatePasswordLive(passwordInput.value);

      if (!isValid) {
        e.preventDefault();
        passwordInput.focus();
        alert('La contraseña no cumple con los requisitos mínimos.');
        return;
      }

      e.preventDefault();

      if (typeof setLoggedInUser === 'function') {
        setLoggedInUser(email);
      }

      window.location.href = 'index.html';
    });
  }
});
