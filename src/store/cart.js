// HiShop Cart State Management

const CART_STORAGE_KEY = 'hishop_cart';

class CartStore {
  constructor() {
    this.items = this._load();
    this.listeners = new Set();
  }

  _load() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  _save() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    this._notify();
  }

  _notify() {
    this.listeners.forEach(fn => fn(this.items, this.getTotal(), this.getCount()));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  addItem(product, quantity = 1) {
    const existing = this.items.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      });
    }
    this._save();

    // Dispatch event for animations
    window.dispatchEvent(new CustomEvent('cart:item-added', { detail: { product } }));
  }

  removeItem(productId) {
    this.items = this.items.filter(i => i.id !== productId);
    this._save();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(i => i.id === productId);
    if (!item) return;
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    item.quantity = quantity;
    this._save();
  }

  clear() {
    this.items = [];
    this._save();
  }

  getItems() {
    return this.items;
  }

  getCount() {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  hasItem(productId) {
    return this.items.some(i => i.id === productId);
  }
}

// Singleton
export const cart = new CartStore();
