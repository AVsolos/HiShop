// HiShop Navbar Component
import { cart } from '../store/cart.js';

export function createNavbar() {
  const nav = document.createElement('nav');
  nav.id = 'navbar';
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="navbar-inner container">
      <a href="#/" class="navbar-logo" id="nav-logo">
        <span class="logo-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
        </span>
        <span class="logo-text">HiShop</span>
      </a>

      <div class="navbar-search" id="nav-search">
        <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" id="search-input" placeholder="Search products..." autocomplete="off" />
        <kbd class="search-kbd">⌘K</kbd>
      </div>

      <div class="navbar-actions">
        <button class="btn btn-ghost btn-icon navbar-cart-btn" id="cart-toggle" aria-label="Open cart">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
          </svg>
          <span class="cart-badge" id="cart-badge" style="display:none">0</span>
        </button>
      </div>

      <button class="navbar-mobile-toggle" id="mobile-menu-toggle" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  `;

  // Cart badge update
  const updateBadge = () => {
    const badge = nav.querySelector('#cart-badge');
    const count = cart.getCount();
    if (count > 0) {
      badge.textContent = count;
      badge.style.display = 'flex';
      badge.classList.remove('animate-count-pop');
      void badge.offsetWidth; // force reflow
      badge.classList.add('animate-count-pop');
    } else {
      badge.style.display = 'none';
    }
  };

  cart.subscribe(updateBadge);
  updateBadge();

  // Search functionality
  setTimeout(() => {
    const searchInput = nav.querySelector('#search-input');
    searchInput.addEventListener('input', (e) => {
      window.dispatchEvent(new CustomEvent('search:query', { detail: { query: e.target.value } }));
    });

    // Keyboard shortcut (Cmd/Ctrl + K)
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.key === 'Escape') {
        searchInput.blur();
        searchInput.value = '';
        window.dispatchEvent(new CustomEvent('search:query', { detail: { query: '' } }));
      }
    });
  }, 0);

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    if (currentScroll > lastScroll && currentScroll > 200) {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }
    lastScroll = currentScroll;
  });

  return nav;
}
