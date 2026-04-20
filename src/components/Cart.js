// HiShop Cart Panel Component
import { cart } from '../store/cart.js';
import { formatPrice } from '../data/products.js';

export function createCartPanel() {
  const panel = document.createElement('div');
  panel.id = 'cart-panel';
  panel.className = 'cart-panel';

  const backdrop = document.createElement('div');
  backdrop.className = 'backdrop';
  backdrop.id = 'cart-backdrop';

  function render() {
    const items = cart.getItems();
    const total = cart.getTotal();
    const count = cart.getCount();

    panel.innerHTML = `
      <div class="cart-header">
        <h2 class="cart-title">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
          </svg>
          Your Cart
          <span class="cart-count">(${count})</span>
        </h2>
        <button class="btn btn-ghost btn-icon cart-close" id="cart-close" aria-label="Close cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      ${items.length === 0 ? `
        <div class="cart-empty">
          <div class="cart-empty-icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
            </svg>
          </div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
          <button class="btn btn-primary cart-continue-btn" id="cart-continue-shopping">Continue Shopping</button>
        </div>
      ` : `
        <div class="cart-items" id="cart-items">
          ${items.map(item => `
            <div class="cart-item" data-id="${item.id}">
              <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy" />
              </div>
              <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
                <div class="cart-item-quantity">
                  <button class="qty-btn qty-minus" data-id="${item.id}" data-action="minus" aria-label="Decrease quantity">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </button>
                  <span class="qty-value">${item.quantity}</span>
                  <button class="qty-btn qty-plus" data-id="${item.id}" data-action="plus" aria-label="Increase quantity">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </button>
                </div>
              </div>
              <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                </svg>
              </button>
            </div>
          `).join('')}
        </div>

        <div class="cart-footer">
          <div class="cart-summary">
            <div class="cart-summary-row">
              <span>Subtotal</span>
              <span>${formatPrice(total)}</span>
            </div>
            <div class="cart-summary-row">
              <span>Shipping</span>
              <span class="cart-free-shipping">Free</span>
            </div>
            <div class="cart-summary-row cart-total-row">
              <span>Total</span>
              <span>${formatPrice(total)}</span>
            </div>
          </div>
          <button class="btn btn-primary btn-lg cart-checkout-btn" id="cart-checkout">
            Proceed to Checkout
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
          <button class="btn btn-ghost cart-clear-btn" id="cart-clear">Clear Cart</button>
        </div>
      `}
    `;

    // Attach event listeners
    panel.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const item = cart.getItems().find(i => i.id === id);
        if (!item) return;
        if (btn.dataset.action === 'minus') {
          cart.updateQuantity(id, item.quantity - 1);
        } else {
          cart.updateQuantity(id, item.quantity + 1);
        }
      });
    });

    panel.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const itemEl = btn.closest('.cart-item');
        itemEl.style.transform = 'translateX(100%)';
        itemEl.style.opacity = '0';
        setTimeout(() => cart.removeItem(id), 300);
      });
    });

    const closeBtn = panel.querySelector('#cart-close');
    if (closeBtn) closeBtn.addEventListener('click', closeCart);

    const continueBtn = panel.querySelector('#cart-continue-shopping');
    if (continueBtn) continueBtn.addEventListener('click', closeCart);

    const clearBtn = panel.querySelector('#cart-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => cart.clear());

    const checkoutBtn = panel.querySelector('#cart-checkout');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
      alert('Checkout coming soon! 🛍️');
    });
  }

  function openCart() {
    panel.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
    render();
  }

  function closeCart() {
    panel.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Subscribe to cart changes
  cart.subscribe(() => {
    if (panel.classList.contains('open')) render();
  });

  // Listen for cart toggle
  document.addEventListener('click', (e) => {
    if (e.target.closest('#cart-toggle')) {
      if (panel.classList.contains('open')) {
        closeCart();
      } else {
        openCart();
      }
    }
  });

  backdrop.addEventListener('click', closeCart);

  // Listen for cart:item-added to auto-open
  window.addEventListener('cart:item-added', () => {
    if (!panel.classList.contains('open')) {
      openCart();
    }
  });

  render();

  const wrapper = document.createDocumentFragment();
  wrapper.appendChild(backdrop);
  wrapper.appendChild(panel);
  return wrapper;
}
