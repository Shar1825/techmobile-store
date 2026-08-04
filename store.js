// Catálogo unificado en Pesos Mexicanos (MXN)
const PRODUCTS = [
  { id: '1', name: 'Vision Pro Plus', price: 6800.00, desc: 'Pantalla 6.8" Alto Contraste | Lector de Voz', img: '📱' },
  { id: '2', name: 'EasyConnect S10', price: 4500.00, desc: 'Botón SOS integrado | Audífonos T4/M4', img: '📱' },
  { id: '3', name: 'SmartSimple Alpha', price: 5200.00, desc: 'Interfaz Simplificada | Batería 3 Días', img: '📱' }
];

const formatMXN = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2
  }).format(amount);
};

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
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = totalCount;
  });
}

// FUNCIÓN PARA AGREGAR PRODUCTOS DESDE EL INICIO O CATÁLOGO
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existingProduct = cart.find(p => p.id === productId);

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
  cart = cart.filter(p => p.id !== productId);
  saveCart(cart);
  renderCartPage();
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const product = cart.find(p => p.id === productId);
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

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    html += `
      <article class="bg-white p-4 rounded-xl border border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4 items-center shadow-sm">
        <div class="flex items-center gap-4 col-span-2">
          <div class="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">${item.img}</div>
          <div>
            <h2 class="font-bold text-slate-900 text-lg">${item.name}</h2>
            <p class="text-xs text-slate-500">${item.desc}</p>
            <p class="text-sm text-slate-700 mt-2">Precio unitario: <span class="font-bold">${formatMXN(item.price)} MXN</span></p>
          </div>
        </div>

        <div class="flex items-center justify-between md:justify-end gap-4">
          <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50" role="group" aria-label="Controles de cantidad">
            <button onclick="updateQuantity('${item.id}', -1)" aria-label="Disminuir cantidad de ${item.name}" class="px-3 py-1 hover:bg-gray-200 font-bold min-h-[40px] min-w-[40px]">-</button>
            <span class="px-4 font-bold text-sm" aria-live="polite">${item.quantity}</span>
            <button onclick="updateQuantity('${item.id}', 1)" aria-label="Aumentar cantidad de ${item.name}" class="px-3 py-1 hover:bg-gray-200 font-bold min-h-[40px] min-w-[40px]">+</button>
          </div>

          <div class="text-right">
            <div class="text-sm text-slate-600">Total:</div>
            <div class="font-bold text-slate-900">${formatMXN(itemTotal)} MXN</div>
          </div>

          <button onclick="removeFromCart('${item.id}')" aria-label="Eliminar ${item.name} del carrito" class="px-3 py-2 text-red-700 hover:bg-red-50 border border-red-200 rounded-lg font-semibold text-sm">
            Eliminar
          </button>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;
  if (subtotalEl) subtotalEl.textContent = `${formatMXN(subtotal)} MXN`;
  if (totalEl) totalEl.textContent = `${formatMXN(subtotal)} MXN`;
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartPage();
});