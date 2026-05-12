// ── STORE.JS – Global State Management ──────────────────────────────────────
const Store = (() => {
  const load = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) || def; } catch { return def; } };
  const save = (key, val) => localStorage.setItem(key, JSON.stringify(val));

  let cart     = load('sg_cart', []);
  let wishlist = load('sg_wishlist', []);
  let discount = load('sg_discount', null);
  let reviews  = load('sg_reviews', []);

  // ── Cart ─────────────────────────────────────────────────────────────────
  function addToCart(productId, size = 'M', qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const key = `${productId}-${size}`;
    const existing = cart.find(i => i.key === key);
    if (existing) { existing.qty += qty; }
    else { cart.push({ key, productId, size, qty }); }
    save('sg_cart', cart);
    updateBadges();
    showToast(`🛒 "${product.name}" added to cart!`, 'success');
  }

  function removeFromCart(key) {
    cart = cart.filter(i => i.key !== key);
    save('sg_cart', cart);
    updateBadges();
  }

  function updateQty(key, qty) {
    const item = cart.find(i => i.key === key);
    if (item) { item.qty = Math.max(1, qty); }
    save('sg_cart', cart);
  }

  function clearCart() { cart = []; save('sg_cart', cart); updateBadges(); }

  function getCart() { return cart; }

  function getCartCount() { return cart.reduce((s, i) => s + i.qty, 0); }

  function getCartTotal() {
    return cart.reduce((s, i) => {
      const p = PRODUCTS.find(p => p.id === i.productId);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
  }

  function applyDiscount(code) {
    const codes = { 'SUMMER20': 20, 'SPIN10': 10, 'SCRATCH15': 15, 'WELCOME5': 5, 'SPIN25': 25 };
    if (codes[code.toUpperCase()]) {
      discount = { code: code.toUpperCase(), pct: codes[code.toUpperCase()] };
      save('sg_discount', discount);
      return discount;
    }
    return null;
  }

  function removeDiscount() { discount = null; save('sg_discount', null); }
  function getDiscount() { return discount; }

  function getFinalTotal() {
    const total = getCartTotal();
    if (!discount) return total;
    return Math.round(total * (1 - discount.pct / 100));
  }

  // ── Wishlist ──────────────────────────────────────────────────────────────
  function toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return false;
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
      wishlist.splice(idx, 1);
      save('sg_wishlist', wishlist);
      updateBadges();
      showToast(`💔 Removed from wishlist`, 'info');
      return false;
    } else {
      wishlist.push(productId);
      save('sg_wishlist', wishlist);
      updateBadges();
      showToast(`❤️ "${product.name}" added to wishlist!`, 'success');
      return true;
    }
  }

  function isWishlisted(productId) { return wishlist.includes(productId); }
  function getWishlist() { return wishlist; }
  function removeFromWishlist(productId) {
    wishlist = wishlist.filter(id => id !== productId);
    save('sg_wishlist', wishlist);
    updateBadges();
  }

  // ── Reviews ───────────────────────────────────────────────────────────────
  function addReview(review) {
    reviews.push({ ...review, id: Date.now(), date: new Date().toISOString().split('T')[0] });
    save('sg_reviews', reviews);
  }
  function getReviews(productId) {
    const base = REVIEWS.filter(r => r.productId === productId);
    const user = reviews.filter(r => r.productId === productId);
    return [...base, ...user];
  }

  // ── UI Helpers ────────────────────────────────────────────────────────────
  function updateBadges() {
    const cartCount = getCartCount();
    const wlCount   = wishlist.length;
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = cartCount; el.style.display = cartCount > 0 ? 'flex' : 'none';
    });
    document.querySelectorAll('.wl-badge').forEach(el => {
      el.textContent = wlCount; el.style.display = wlCount > 0 ? 'flex' : 'none';
    });
  }

  let toastTimer;
  function showToast(msg, type = 'success') {
    let toast = document.getElementById('sg-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sg-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.className = `sg-toast sg-toast--${type} sg-toast--show`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('sg-toast--show'), 3000);
  }

  function renderStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) html += '<span class="star filled">★</span>';
      else if (i - 0.5 <= rating) html += '<span class="star half">★</span>';
      else html += '<span class="star empty">☆</span>';
    }
    return html;
  }

  function formatPrice(p) { return '₹' + p.toLocaleString('en-IN'); }

  function buildProductCard(product, extraClass = '') {
    const wishlisted = isWishlisted(product.id);
    const discount = product.originalPrice ? Math.round((1 - product.price/product.originalPrice)*100) : 0;
    return `
    <div class="product-card ${extraClass}" data-id="${product.id}">
      <div class="card-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/FF6B35/fff?text=Summer+Wear'">
        ${product.badge ? `<span class="badge badge--${product.badge.toLowerCase().replace(' ','-')}">${product.badge}</span>` : ''}
        ${discount ? `<span class="discount-tag">-${discount}%</span>` : ''}
        <button class="wl-btn ${wishlisted ? 'active' : ''}" onclick="Store.toggleWishlistBtn(this, ${product.id})" title="Wishlist">
          ${wishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="card-body">
        <span class="card-cat">${product.category}</span>
        <h3 class="card-name"><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
        <div class="card-stars">${renderStars(product.rating)} <span class="review-count">(${product.reviews})</span></div>
        <div class="card-price">
          <span class="price-now">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="price-old">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <button class="btn-cart" onclick="Store.addToCart(${product.id})">🛒 Add to Cart</button>
      </div>
    </div>`;
  }

  function toggleWishlistBtn(btn, productId) {
    const active = toggleWishlist(productId);
    btn.classList.toggle('active', active);
    btn.textContent = active ? '❤️' : '🤍';
  }

  // Init badges on DOM ready
  document.addEventListener('DOMContentLoaded', updateBadges);

  return {
    addToCart, removeFromCart, updateQty, clearCart, getCart, getCartCount, getCartTotal,
    applyDiscount, removeDiscount, getDiscount, getFinalTotal,
    toggleWishlist, toggleWishlistBtn, isWishlisted, getWishlist, removeFromWishlist,
    addReview, getReviews,
    updateBadges, showToast, renderStars, formatPrice, buildProductCard
  };
})();
