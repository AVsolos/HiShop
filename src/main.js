// HiShop — Main Application
import './styles/variables.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/components.css';

import { createNavbar } from './components/Navbar.js';
import { createHero } from './components/Hero.js';
import { createCategoryNav } from './components/CategoryNav.js';
import { createProductGrid } from './components/ProductCard.js';
import { createCartPanel } from './components/Cart.js';
import { createProductModal } from './components/ProductModal.js';
import { createFooter } from './components/Footer.js';
import { products, getProductsByCategory, searchProducts } from './data/products.js';

class HiShopApp {
  constructor() {
    this.currentCategory = 'all';
    this.searchQuery = '';
    this.app = document.getElementById('app');
    this.init();
  }

  init() {
    // Build the page
    this.app.appendChild(createNavbar());
    this.app.appendChild(createHero());
    this.app.appendChild(this.createProductsSection());
    this.app.appendChild(createFooter());

    // Overlays (appended to body)
    document.body.appendChild(createCartPanel());
    document.body.appendChild(createProductModal());

    // Setup interactive effects
    this.setupCursorGlow();
    this.setupScrollReveal();
    this.setupEventListeners();

    // Smooth scroll for anchor links
    this.setupSmoothScroll();
  }

  createProductsSection() {
    const section = document.createElement('section');
    section.id = 'products-section';
    section.className = 'products-section';

    const container = document.createElement('div');
    container.className = 'container';

    // Category nav
    this.categoryNav = createCategoryNav(this.currentCategory);
    container.appendChild(this.categoryNav);

    // Products header
    const header = document.createElement('div');
    header.className = 'products-header reveal';
    header.innerHTML = `
      <div>
        <h2 class="section-title" id="products-title">All Products</h2>
        <p class="products-count" id="products-count">${products.length} products</p>
      </div>
    `;
    container.appendChild(header);

    // Products grid
    this.productGridContainer = document.createElement('div');
    this.productGridContainer.id = 'product-grid-container';
    this.productGridContainer.appendChild(createProductGrid(products));
    container.appendChild(this.productGridContainer);

    section.appendChild(container);
    return section;
  }

  updateProducts() {
    let filtered;
    if (this.searchQuery) {
      filtered = searchProducts(this.searchQuery);
      if (this.currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === this.currentCategory);
      }
    } else {
      filtered = getProductsByCategory(this.currentCategory);
    }

    // Update title
    const title = document.getElementById('products-title');
    const count = document.getElementById('products-count');
    if (title) {
      const categoryNames = {
        all: 'All Products',
        electronics: 'Electronics',
        fashion: 'Fashion',
        accessories: 'Accessories',
        footwear: 'Footwear',
        watches: 'Watches',
        home: 'Home & Living',
      };
      title.textContent = this.searchQuery
        ? `Search: "${this.searchQuery}"`
        : categoryNames[this.currentCategory] || 'All Products';
    }
    if (count) {
      count.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
    }

    // Replace grid with animation
    const container = this.productGridContainer;
    const oldGrid = container.querySelector('.product-grid');
    if (oldGrid) {
      oldGrid.style.opacity = '0';
      oldGrid.style.transform = 'translateY(10px)';
      setTimeout(() => {
        container.innerHTML = '';
        const newGrid = createProductGrid(filtered);
        container.appendChild(newGrid);
        // Trigger reveal animations
        requestAnimationFrame(() => {
          this.observeNewElements(newGrid);
        });
      }, 200);
    } else {
      container.innerHTML = '';
      container.appendChild(createProductGrid(filtered));
    }
  }

  setupEventListeners() {
    // Category change
    window.addEventListener('category:change', (e) => {
      this.currentCategory = e.detail.category;
      this.updateProducts();
    });

    // Search
    window.addEventListener('search:query', (e) => {
      this.searchQuery = e.detail.query;
      this.updateProducts();
    });
  }

  setupCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animate = () => {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;
      requestAnimationFrame(animate);
    };
    animate();
  }

  setupScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    this._revealObserver = observer;
  }

  observeNewElements(container) {
    if (!this._revealObserver) return;
    container.querySelectorAll('.reveal').forEach((el) => {
      this._revealObserver.observe(el);
    });
  }

  setupSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        const targetId = link.getAttribute('href').replace('#', '');
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new HiShopApp();
});
