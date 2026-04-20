// HiShop Footer Component

export function createFooter() {
  const footer = document.createElement('footer');
  footer.id = 'footer';
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footer-glow"></div>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="#/" class="footer-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            <span>HiShop</span>
          </a>
          <p class="footer-tagline">Curated premium products for the discerning shopper. Quality, style, and innovation — all in one place.</p>
          <div class="footer-socials">
            <a href="#" class="footer-social" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" class="footer-social" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" class="footer-social" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

        <div class="footer-links">
          <h4>Shop</h4>
          <ul>
            <li><a href="#/">All Products</a></li>
            <li><a href="#/">Electronics</a></li>
            <li><a href="#/">Fashion</a></li>
            <li><a href="#/">Accessories</a></li>
            <li><a href="#/">Footwear</a></li>
          </ul>
        </div>

        <div class="footer-links">
          <h4>Company</h4>
          <ul>
            <li><a href="#/">About Us</a></li>
            <li><a href="#/">Careers</a></li>
            <li><a href="#/">Blog</a></li>
            <li><a href="#/">Press</a></li>
          </ul>
        </div>

        <div class="footer-links">
          <h4>Support</h4>
          <ul>
            <li><a href="#/">Help Center</a></li>
            <li><a href="#/">Shipping</a></li>
            <li><a href="#/">Returns</a></li>
            <li><a href="#/">Contact Us</a></li>
          </ul>
        </div>

        <div class="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>Get the latest products and exclusive offers.</p>
          <form class="newsletter-form" id="newsletter-form">
            <input type="email" placeholder="Enter your email" required id="newsletter-email" />
            <button type="submit" class="btn btn-primary newsletter-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 HiShop. All rights reserved.</p>
        <div class="footer-bottom-links">
          <a href="#/">Privacy</a>
          <a href="#/">Terms</a>
          <a href="#/">Cookies</a>
        </div>
      </div>
    </div>
  `;

  // Newsletter form
  setTimeout(() => {
    const form = footer.querySelector('#newsletter-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = footer.querySelector('#newsletter-email');
        input.value = '';
        input.placeholder = 'Thanks for subscribing! ✨';
        setTimeout(() => { input.placeholder = 'Enter your email'; }, 3000);
      });
    }
  }, 0);

  return footer;
}
