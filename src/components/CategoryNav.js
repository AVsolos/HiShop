// HiShop Category Navigation
import { categories } from '../data/products.js';

export function createCategoryNav(activeCategory = 'all') {
  const section = document.createElement('section');
  section.id = 'categories-section';
  section.className = 'categories-section';
  section.innerHTML = `
    <div class="container">
      <div class="categories-header reveal">
        <h2 class="section-title">Shop by Category</h2>
        <p class="section-subtitle">Find exactly what you're looking for</p>
      </div>
      <div class="categories-scroll" id="category-nav">
        ${categories.map(cat => `
          <button class="category-pill ${cat.id === activeCategory ? 'active' : ''}"
                  data-category="${cat.id}"
                  id="cat-${cat.id}">
            ${getCategoryIcon(cat.id)}
            <span>${cat.name}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  // Handle clicks
  section.querySelectorAll('.category-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      section.querySelectorAll('.category-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      window.dispatchEvent(new CustomEvent('category:change', {
        detail: { category: btn.dataset.category }
      }));
    });
  });

  return section;
}

function getCategoryIcon(id) {
  const icons = {
    all: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    electronics: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    fashion: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.38 3.46L16 2 12 5 8 2l-4.38 1.46a1 1 0 00-.62.94V20a2 2 0 002 2h14a2 2 0 002-2V4.4a1 1 0 00-.62-.94z"/></svg>`,
    accessories: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    footwear: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18l1.7-3.4C4.5 13 6.2 12 8 12h2l1-2 3 .5c1 .2 2 .5 2.8 1.1L20 14l2 4H2z"/></svg>`,
    watches: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/><path d="M16.5 7.5l.5-3.5h-10l.5 3.5"/><path d="M16.5 16.5l.5 3.5h-10l.5-3.5"/></svg>`,
    home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  };
  return icons[id] || icons.all;
}
