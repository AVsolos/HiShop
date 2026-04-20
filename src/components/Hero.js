// HiShop Hero Component

export function createHero() {
  const section = document.createElement('section');
  section.id = 'hero';
  section.className = 'hero';
  section.innerHTML = `
    <div class="hero-bg">
      <div class="hero-gradient-orb hero-orb-1"></div>
      <div class="hero-gradient-orb hero-orb-2"></div>
      <div class="hero-gradient-orb hero-orb-3"></div>
    </div>
    <div class="hero-content container">
      <div class="hero-text">
        <div class="hero-badge animate-fade-in">
          <span class="hero-badge-dot"></span>
          New Collection 2026
        </div>
        <h1 class="hero-title">
          <span class="hero-title-line animate-fade-in-up" style="animation-delay: 0.1s">Discover</span>
          <span class="hero-title-line hero-title-accent animate-fade-in-up" style="animation-delay: 0.2s">Premium</span>
          <span class="hero-title-line animate-fade-in-up" style="animation-delay: 0.3s">Products</span>
        </h1>
        <p class="hero-subtitle animate-fade-in-up" style="animation-delay: 0.4s">
          Curated collections of the finest electronics, fashion, and lifestyle products — designed for those who appreciate quality.
        </p>
        <div class="hero-actions animate-fade-in-up" style="animation-delay: 0.5s">
          <a href="#products-section" class="btn btn-primary btn-lg" id="hero-cta">
            Shop Now
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
          <a href="#categories-section" class="btn btn-secondary btn-lg" id="hero-browse">
            Browse Categories
          </a>
        </div>
        <div class="hero-stats animate-fade-in-up" style="animation-delay: 0.6s">
          <div class="hero-stat">
            <span class="hero-stat-value">2K+</span>
            <span class="hero-stat-label">Products</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <span class="hero-stat-value">50K+</span>
            <span class="hero-stat-label">Customers</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <span class="hero-stat-value">4.9</span>
            <span class="hero-stat-label">Rating</span>
          </div>
        </div>
      </div>
      <div class="hero-visual animate-fade-in-scale" style="animation-delay: 0.3s">
        <div class="hero-card hero-card-main animate-float">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" alt="Premium Headphones" loading="eager" />
        </div>
        <div class="hero-card hero-card-secondary animate-float-delayed">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" alt="Smart Watch" loading="eager" />
        </div>
        <div class="hero-card hero-card-tertiary animate-float">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80" alt="Sneakers" loading="eager" />
          <div class="hero-card-price">$159.99</div>
        </div>
        <div class="hero-glow-ring"></div>
      </div>
    </div>
  `;

  return section;
}
