const PRODUCTS = [
  { id: '1', name: 'Vision Pro Plus', price: 6800.0, desc: 'Pantalla 6.8" Alto Contraste | Lector de Voz', img: '📱' },
  { id: '2', name: 'EasyConnect S10', price: 4500.0, desc: 'Botón SOS integrado | Audífonos T4/M4', img: '📱' },
  { id: '3', name: 'SmartSimple Alpha', price: 5200.0, desc: 'Interfaz Simplificada | Batería 3 Días', img: '📱' }
];

const formatMXN = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2
  }).format(amount);
};

function isUserLoggedIn() {
  return localStorage.getItem('techmobile_logged_in') === 'true';
}

function setLoggedInUser(email = '') {
  localStorage.setItem('techmobile_logged_in', 'true');
  if (email) {
    localStorage.setItem('techmobile_user_email', email);
  }
}

function logoutUser() {
  localStorage.removeItem('techmobile_logged_in');
  localStorage.removeItem('techmobile_user_email');
  localStorage.removeItem('techmobile_cart');
}

function requireLogin() {
  if (!isUserLoggedIn()) {
    alert('Debes iniciar sesión o registrarte para agregar productos al carrito.');
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function getCart() {
  return JSON.parse(localStorage.getItem('techmobile_cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('techmobile_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  document.querySelectorAll('.cart-badge').forEach((badge) => {
    badge.textContent = totalCount;
  });
}

function updateAuthLinks() {
  const authLinks = document.querySelectorAll('[data-auth-link]');

  authLinks.forEach((link) => {
    if (isUserLoggedIn()) {
      link.textContent = 'Cerrar Sesión';
      link.setAttribute('href', '#');
      link.onclick = (e) => {
        e.preventDefault();
        logoutUser();
        window.location.href = 'index.html';
      };
    } else {
      link.textContent = 'Iniciar Sesión';
      link.setAttribute('href', 'login.html');
      link.onclick = null;
    }
  });
}

function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';

  const pageMap = {
    'index.html': 'inicio',
    'catalogo.html': 'tienda',
    'carrito.html': 'carrito',
    'historial.html': 'compras',
    'ayuda.html': 'ayuda'
  };

  const activeKey = pageMap[page];

  document.querySelectorAll('[data-nav]').forEach((link) => {
    const key = link.getAttribute('data-nav');

    if (key === activeKey) {
      link.classList.add('text-blue-900', 'font-bold', 'border-b-4', 'border-blue-800', 'pb-1');
      link.classList.remove('text-slate-700');
    } else {
      link.classList.remove('text-blue-900', 'font-bold', 'border-b-4', 'border-blue-800', 'pb-1');
      link.classList.add('text-slate-700');
    }
  });
}

function protectPrivatePage() {
  const page = window.location.pathname.split('/').pop();

  if ((page === 'carrito.html' || page === 'historial.html') && !isUserLoggedIn()) {
    alert('Debes iniciar sesión para acceder a esta página.');
    window.location.href = 'login.html';
  }
}

function addToCart(productId) {
  if (!requireLogin()) return;

  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existingProduct = cart.find((p) => p.id === productId);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  announceA11y(`${product.name} agregado al carrito`);
  alert(`¡${product.name} agregado al carrito!`);
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((p) => p.id !== productId);
  saveCart(cart);
  renderCartPage();
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const product = cart.find((p) => p.id === productId);
  if (!product) return;

  product.quantity += delta;

  if (product.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  renderCartPage();
}

function announceA11y(message) {
  let announcer = document.getElementById('a11y-announcer');

  if (!announcer) {
    announcer = document.createElement('div');
    announcer.id = 'a11y-announcer';
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    document.body.appendChild(announcer);
  }

  announcer.textContent = message;
}

function renderCartPage() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');

  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-8 rounded-xl border border-gray-200 text-center shadow-sm">
        <p class="text-slate-600 text-lg mb-4">Tu carrito está vacío.</p>
        <a href="catalogo.html" class="inline-block bg-blue-900 text-white font-bold px-6 py-3 rounded-lg hover:bg-blue-800">Ver Productos</a>
      </div>
    `;

    if (subtotalEl) subtotalEl.textContent = '$0.00 MXN';
    if (totalEl) totalEl.textContent = '$0.00 MXN';
    return;
  }

  let html = '';
  let subtotal = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    html += `
      <article class="bg-white p-4 rounded-xl border border-gray-200 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">${item.img}</div>
          <div>
            <h2 class="font-bold text-slate-900">${item.name}</h2>
            <p class="text-xs text-slate-500">${item.desc}</p>
            <p class="font-bold text-slate-900 mt-1">${formatMXN(item.price)}</p>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
            <button onclick="updateQuantity('${item.id}', -1)" class="px-3 py-1 hover:bg-gray-200 font-bold min-h-[44px] min-w-[44px]">-</button>
            <span class="px-3 font-bold text-sm">${item.quantity}</span>
            <button onclick="updateQuantity('${item.id}', 1)" class="px-3 py-1 hover:bg-gray-200 font-bold min-h-[44px] min-w-[44px]">+</button>
          </div>

          <button onclick="removeFromCart('${item.id}')" class="px-3 py-2 text-red-700 hover:bg-red-50 border border-red-200 rounded-lg font-semibold text-sm min-h-[44px]">
            Eliminar
          </button>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;

  if (subtotalEl) subtotalEl.textContent = formatMXN(subtotal);
  if (totalEl) totalEl.textContent = formatMXN(subtotal);
}

document.addEventListener('DOMContentLoaded', () => {
  protectPrivatePage();
  updateAuthLinks();
  updateCartBadge();
  setActiveNav();
  renderCartPage();
});

function saveAccessibilityPreferences(preferences) {
  localStorage.setItem('techmobile_accessibility_preferences', JSON.stringify(preferences));
}

function getAccessibilityPreferences() {
  return JSON.parse(localStorage.getItem('techmobile_accessibility_preferences')) || {
    screenReaderOptimized: false,
    highContrastDefault: false,
    readingMode: false,
    underlineLinks: false
  };
}
