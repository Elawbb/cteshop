let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function renderWishlist() {
          const container = document.getElementById('wishlistGrid');
          if (!container) return;

          const currentLang = localStorage.getItem('language') || 'am';

          if (wishlist.length === 0) {
                    container.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart-broken"></i>
                <p>${currentLang === 'en' ? 'Your wishlist is empty' : 'ምንም ምርጫ የለም'}</p>
                <button onclick="window.location.href='shop.html'" class="glass-btn">
                    ${currentLang === 'en' ? 'Start Shopping' : 'ግዢ ጀምር'}
                </button>
            </div>
        `;
                    return;
          }

          container.innerHTML = wishlist.map(item => `
        <div class="wishlist-card glass">
            <div class="wishlist-image">
                <img src="${item.image}" alt="${item.nameEn}">
            </div>
            <div class="wishlist-info">
                <h3>${currentLang === 'en' ? item.nameEn : item.nameAm}</h3>
                <p class="price">${item.price} ETB</p>
                <div class="wishlist-actions">
                    <button onclick="addToCartFromWishlist(${item.id})" class="add-to-cart-btn glass-btn">
                        <i class="fas fa-cart-plus"></i> ${currentLang === 'en' ? 'Add to Cart' : 'ወደ ጋሪ ጨምር'}
                    </button>
                    <button onclick="removeFromWishlist(${item.id})" class="remove-btn">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCartFromWishlist(productId) {
          const product = wishlist.find(p => p.id === productId);
          if (product) {
                    let cart = JSON.parse(localStorage.getItem('cart')) || [];
                    const existing = cart.find(i => i.id === productId);
                    if (existing) {
                              existing.quantity++;
                    } else {
                              cart.push({ ...product, quantity: 1 });
                    }
                    localStorage.setItem('cart', JSON.stringify(cart));
                    showToast('Added to cart!', 'success');
                    updateCartBadge();
          }
}

function removeFromWishlist(productId) {
          wishlist = wishlist.filter(p => p.id !== productId);
          localStorage.setItem('wishlist', JSON.stringify(wishlist));
          renderWishlist();
          updateWishlistBadge();
          showToast('Removed from wishlist', 'info');
}

renderWishlist();