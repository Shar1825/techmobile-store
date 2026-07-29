document.addEventListener('DOMContentLoaded', () => {
  const btnText = document.getElementById('btn-text-size');
  const btnContrast = document.getElementById('btn-contrast');

  // Alternar tamaño de texto
  if (btnText) {
    btnText.addEventListener('click', () => {
      document.body.classList.toggle('text-lg');
    });
  }

  // Alternar alto contraste
  if (btnContrast) {
    btnContrast.addEventListener('click', () => {
      document.body.classList.toggle('invert');
      document.body.classList.toggle('bg-black');
    });
  }
});