// HiShop Product Modal Component
import { cart } from '../store/cart.js';
import { getProductById, formatPrice, getDiscount } from '../data/products.js';

export function createProductModal() {
  const modal = document.createElement('div');
  modal.id = 'product-modal';
  modal.className = 'product-modal';

  const backdrop = document.createElement('div');
  backdrop.className = 'backdrop';
  backdrop.id = 'modal-backdrop';

  let currentImageIndex = 0;

  function open(productId) {
    const product = getProductById(productId);
    if (!product) return;

    currentImageIndex = 0;
    const discount = getDiscount(product);

    modal.innerHTML = `
      <div class="modal-content glass-heavy animate-fade-in-scale">
        <button class="btn btn-ghost btn-icon modal-close" id="modal-close" aria-label="Close">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div class="modal-body">
          <div class="modal-gallery">
            <div class="modal-main-image">
              <img src="${product.images[0]}" alt="${product.name}" id="modal-main-img" />
              ${discount ? `<span class="product-discount modal-discount">-${discount}%</span>` : ''}
              ${product.badge ? `<span class="product-badge modal-badge">${product.badge}</span>` : ''}
            </div>
            ${product.images.length > 1 ? `
              <div class="modal-thumbnails">
                ${product.images.map((img, i) => `
                  <button class="modal-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
                    <img src="${img}" alt="${product.name} view ${i + 1}" />
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="modal-details">
            <p class="modal-category">${product.category}</p>
            <h2 class="modal-title">${product.name}</h2>

            <div class="modal-rating">
              <div class="stars">${renderStars(product.rating)}</div>
              <span>${product.rating}</span>
              <span class="modal-reviews">(${product.reviews.toLocaleString()} reviews)</span>
            </div>

            <div class="modal-pricing">
              <span class="modal-price">${formatPrice(product.price)}</span>
              ${product.originalPrice ? `<span class="modal-original">${formatPrice(product.originalPrice)}</span>` : ''}
              ${discount ? `<span class="modal-save">Save ${discount}%</span>` : ''}
            </div>

            <p class="modal-description">${product.description}</p>

            ${product.features ? `
              <div class="modal-features">
                <h4>Key Features</h4>
                <div class="modal-features-grid">
                  ${product.features.map(f => `
                    <div class="modal-feature">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span>${f}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${product.colors ? `
              <div class="modal-option">
                <h4>Color</h4>
                <div class="modal-colors">
                  ${product.colors.map((c, i) => `
                    <button class="modal-color-btn ${i === 0 ? 'active' : ''}" data-color="${c}" title="${c}">
                      ${c}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${product.sizes ? `
              <div class="modal-option">
                <h4>Size</h4>
                <div class="modal-sizes">
                  ${product.sizes.map((s, i) => `
                    <button class="modal-size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">
                      ${s}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="modal-actions">
              <div class="modal-quantity">
                <button class="qty-btn" id="modal-qty-minus" aria-label="Decrease">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <span class="qty-value" id="modal-qty-value">1</span>
                <button class="qty-btn" id="modal-qty-plus" aria-label="Increase">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
              </div>
              <button class="btn btn-primary btn-lg modal-add-btn" id="modal-add-to-cart">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
                </svg>
                Add to Cart — ${formatPrice(product.price)}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Thumbnail clicks
    modal.querySelectorAll('.modal-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        currentImageIndex = parseInt(thumb.dataset.index);
        modal.querySelector('#modal-main-img').src = product.images[currentImageIndex];
        modal.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    // Color selection
    modal.querySelectorAll('.modal-color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.modal-color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Size selection
    modal.querySelectorAll('.modal-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.modal-size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Quantity
    let qty = 1;
    const qtyValue = modal.querySelector('#modal-qty-value');
    modal.querySelector('#modal-qty-minus').addEventListener('click', () => {
      if (qty > 1) { qty--; qtyValue.textContent = qty; }
    });
    modal.querySelector('#modal-qty-plus').addEventListener('click', () => {
      qty++; qtyValue.textContent = qty;
    });

    // Add to cart
    modal.querySelector('#modal-add-to-cart').addEventListener('click', () => {
      cart.addItem(product, qty);
      close();
    });

    // Close
    modal.querySelector('#modal-close').addEventListener('click', close);

    modal.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  backdrop.addEventListener('click', close);

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      close();
    }
  });

  // Listen for product:view events
  window.addEventListener('product:view', (e) => {
    open(e.detail.productId);
  });

  const wrapper = document.createDocumentFragment();
  wrapper.appendChild(backdrop);
  wrapper.appendChild(modal);
  return wrapper;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = '';
  for (let i = 0; i < full; i++) html += '★';
  if (half) html += '★';
  for (let i = 0; i < empty; i++) html += '<span style="opacity:0.3">★</span>';
  return html;
}
