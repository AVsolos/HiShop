// HiShop Product Card Component
import { cart } from '../store/cart.js';
import { formatPrice, getDiscount } from '../data/products.js';

export function createProductCard(product, index = 0) {
  const card = document.createElement('div');
  card.className = `product-card reveal reveal-delay-${(index % 4) + 1}`;
  card.dataset.productId = product.id;

  const discount = getDiscount(product);

  card.innerHTML = `
    <div class="product-card-image">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <div class="product-card-overlay">
        <button class="btn btn-primary product-quick-add" data-id="${product.id}" id="quick-add-${product.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
          </svg>
          Add to Cart
        </button>
        <button class="btn btn-secondary product-view-btn" data-id="${product.id}" id="view-${product.id}">
          Quick View
        </button>
      </div>
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      ${discount ? `<span class="product-discount">-${discount}%</span>` : ''}
    </div>
    <div class="product-card-info">
      <p class="product-card-category">${product.category}</p>
      <h3 class="product-card-name">${product.name}</h3>
      <div class="product-card-rating">
        <div class="stars">${renderStars(product.rating)}</div>
        <span class="product-card-reviews">(${product.reviews.toLocaleString()})</span>
      </div>
      <div class="product-card-pricing">
        <span class="product-card-price">${formatPrice(product.price)}</span>
        ${product.originalPrice ? `<span class="product-card-original">${formatPrice(product.originalPrice)}</span>` : ''}
      </div>
    </div>
  `;

  // Add to cart handler
  card.querySelector('.product-quick-add').addEventListener('click', (e) => {
    e.stopPropagation();
    cart.addItem(product);
    const btn = e.currentTarget;
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      Added!
    `;
    btn.classList.add('added');
    setTimeout(() => {
      btn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
        </svg>
        Add to Cart
      `;
      btn.classList.remove('added');
    }, 1500);
  });

  // View product handler
  card.querySelector('.product-view-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent('product:view', { detail: { productId: product.id } }));
  });

  // Click card to view
  card.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('product:view', { detail: { productId: product.id } }));
  });

  return card;
}

export function createProductGrid(products) {
  const grid = document.createElement('div');
  grid.className = 'product-grid';
  grid.id = 'product-grid';

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" stroke-width="1.5">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <h3>No products found</h3>
        <p>Try a different search or category</p>
      </div>
    `;
    return grid;
  }

  products.forEach((product, i) => {
    grid.appendChild(createProductCard(product, i));
  });

  return grid;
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
