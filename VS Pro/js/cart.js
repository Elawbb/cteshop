// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

if (themeToggle) {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    themeToggle.addEventListener('click', () => {
        if (body.hasAttribute('data-theme')) {
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            if (themeIcon) {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
            showToast('Light mode activated', 'info');
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            if (themeIcon) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
            showToast('Dark mode activated', 'info');
        }
    });
}

// ==================== LANGUAGE TOGGLE ====================
const languageToggle = document.getElementById('languageToggle');
if (languageToggle) {
    const amharicSpan = languageToggle.querySelector('.amharic');
    const englishSpan = languageToggle.querySelector('.english');
    const amharicElements = document.querySelectorAll('.amharic');
    const englishElements = document.querySelectorAll('.english');

    const savedLanguage = localStorage.getItem('language') || 'am';
    if (savedLanguage === 'en') {
        amharicElements.forEach(el => { if (el) el.style.display = 'none'; });
        englishElements.forEach(el => { if (el) el.style.display = ''; });
        if (amharicSpan) amharicSpan.classList.remove('active');
        if (englishSpan) englishSpan.classList.add('active');
    }

    languageToggle.addEventListener('click', () => {
        const currentLang = localStorage.getItem('language') || 'am';
        const newLang = currentLang === 'am' ? 'en' : 'am';

        if (newLang === 'en') {
            amharicElements.forEach(el => { if (el) el.style.display = 'none'; });
            englishElements.forEach(el => { if (el) el.style.display = ''; });
            if (amharicSpan) amharicSpan.classList.remove('active');
            if (englishSpan) englishSpan.classList.add('active');
            showToast('Language switched to English', 'info');
        } else {
            amharicElements.forEach(el => { if (el) el.style.display = ''; });
            englishElements.forEach(el => { if (el) el.style.display = 'none'; });
            if (amharicSpan) amharicSpan.classList.add('active');
            if (englishSpan) englishSpan.classList.remove('active');
            showToast('ቋንቋ ወደ አማርኛ ተቀይሯል', 'info');
        }

        localStorage.setItem('language', newLang);
        renderCart();
    });
}

// ==================== CART DATA ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const SHIPPING_COST = 150;
const TAX_RATE = 0.15;

// DOM elements
const cartItems = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const cartBadge = document.getElementById('cartBadge');
const promoInput = document.getElementById('promoInput');
const applyPromo = document.getElementById('applyPromo');
const checkoutBtn = document.getElementById('checkoutBtn');
const receiptModal = document.getElementById('receiptModal');
const closeReceiptModal = document.getElementById('closeReceiptModal');

// Promo codes
const promoCodes = {
    'GEBEYA10': 0.1,
    'GEBEYA20': 0.2,
    'ETHIOPIA': 0.15,
    'WELCOME': 0.05,
    'HABESHA': 0.25
};

let currentDiscount = 0;
let appliedPromoCode = '';

// ==================== RENDER CART ====================
function renderCart() {
    if (!cartItems) return;

    const currentLang = localStorage.getItem('language') || 'am';
    const isEnglish = currentLang === 'en';

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>${isEnglish ? 'Your cart is empty' : 'ጋሪዎ ባዶ ነው'}</p>
                <button class="continue-shopping" onclick="window.location.href='shop.html'">
                    <i class="fas fa-arrow-left"></i>
                    ${isEnglish ? 'Go to Shop' : 'ወደ ሱቅ ይሂዱ'}
                </button>
            </div>
        `;
        updateSummary();
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-id="${item.id}">
            <div class="item-image">
                <img src="${item.image || 'https://via.placeholder.com/80x80/078930/ffffff?text=Product'}" alt="${item.nameEn}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 10px;">
            </div>
            <div class="item-details">
                <h3>${isEnglish ? (item.nameEn || item.nameAm) : item.nameAm}</h3>
                <p class="item-price">${item.price} ${isEnglish ? 'ETB' : 'ብር'}</p>
                <div class="item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity || 1}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <div class="item-total">
                <p>${(item.price * (item.quantity || 1)).toFixed(2)} ${isEnglish ? 'ETB' : 'ብር'}</p>
                <button class="remove-item" onclick="removeItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    updateSummary();
}

// ==================== UPDATE QUANTITY ====================
window.updateQuantity = function (productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        const newQty = (item.quantity || 1) + change;
        if (newQty > 0) {
            item.quantity = newQty;
        } else {
            removeItem(productId);
            return;
        }
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartBadge();
    showToast('Cart updated', 'success');
};

// ==================== REMOVE ITEM ====================
window.removeItem = function (productId) {
    cart = cart.filter(i => i.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartBadge();
    showToast('Item removed', 'success');
};

// ==================== UPDATE CART BADGE ====================
function updateCartBadge() {
    if (cartBadge) {
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// ==================== UPDATE SUMMARY ====================
function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const discountAmount = subtotal * currentDiscount;
    const afterDiscount = subtotal - discountAmount;
    const tax = afterDiscount * TAX_RATE;
    const total = afterDiscount + tax + SHIPPING_COST;

    const currentLang = localStorage.getItem('language') || 'am';
    const currency = currentLang === 'en' ? 'ETB' : 'ብር';

    if (subtotalEl) {
        subtotalEl.innerHTML = `
            ${subtotal.toFixed(2)} ${currency}
            ${currentDiscount > 0 ? `<br><small style="color: var(--ethiopian-green);">${currentLang === 'en' ? 'Discount:' : 'ቅናሽ:'} -${discountAmount.toFixed(2)} ${currency}<br>Code: ${appliedPromoCode}</small>` : ''}
        `;
    }
    if (taxEl) taxEl.textContent = `${tax.toFixed(2)} ${currency}`;
    if (totalEl) totalEl.textContent = `${total.toFixed(2)} ${currency}`;
}

// ==================== APPLY PROMO CODE ====================
applyPromo?.addEventListener('click', () => {
    const code = promoInput?.value.toUpperCase();
    const currentLang = localStorage.getItem('language') || 'am';

    if (code && promoCodes[code]) {
        currentDiscount = promoCodes[code];
        appliedPromoCode = code;
        updateSummary();
        showToast(currentLang === 'en' ? `Discount ${promoCodes[code] * 100}% applied!` : `ቅናሽ ${promoCodes[code] * 100}% ተግባራዊ ሆኗል!`, 'success');
        promoInput.value = '';
    } else {
        showToast(currentLang === 'en' ? 'Invalid promo code' : 'የማስተዋወቂያ ኮዱ ልክ አይደለም', 'error');
    }
});

// ==================== GENERATE ORDER NUMBER ====================
function generateOrderNumber() {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `GB-${timestamp}-${random}`;
}

// ==================== GENERATE RECEIPT ====================
function generateReceipt() {
    const currentLang = localStorage.getItem('language') || 'am';
    const isEnglish = currentLang === 'en';
    const orderNumber = generateOrderNumber();
    const orderDate = new Date().toLocaleString(currentLang === 'am' ? 'am-ET' : 'en-US');
    const userData = JSON.parse(localStorage.getItem('userData')) || { name: 'Guest', email: 'guest@gebeya.et', phone: '+251 912 345678' };

    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const discountAmount = subtotal * currentDiscount;
    const afterDiscount = subtotal - discountAmount;
    const tax = afterDiscount * TAX_RATE;
    const total = afterDiscount + tax + SHIPPING_COST;

    const itemsHtml = cart.map(item => `
        <div class="receipt-item">
            <div class="receipt-item-info">
                <span class="receipt-item-name">${isEnglish ? (item.nameEn || item.nameAm) : item.nameAm}</span>
                <span class="receipt-item-qty">${isEnglish ? 'Qty' : 'ብዛት'}: ${item.quantity || 1}</span>
            </div>
            <div class="receipt-item-price">${(item.price * (item.quantity || 1)).toFixed(2)} ETB</div>
        </div>
    `).join('');

    return `
        <div class="receipt-container">
            <div class="receipt-header">
                <div class="receipt-logo">
                    <i class="fas fa-tshirt"></i>
                    <h2>ገበያ / Gebeya</h2>
                </div>
                <div class="receipt-title">
                    <h3>${isEnglish ? 'PURCHASE RECEIPT' : 'የግዢ ደረሰኝ'}</h3>
                    <p>${isEnglish ? 'Thank you for shopping with us!' : 'ለግዢዎ እናመሰግናለን!'}</p>
                </div>
            </div>
            
            <div class="receipt-info">
                <div class="receipt-info-left">
                    <div class="info-line">
                        <strong>${isEnglish ? 'Order Number:' : 'የትዕዛዝ ቁጥር:'}</strong>
                        <span>${orderNumber}</span>
                    </div>
                    <div class="info-line">
                        <strong>${isEnglish ? 'Date:' : 'ቀን:'}</strong>
                        <span>${orderDate}</span>
                    </div>
                    <div class="info-line">
                        <strong>${isEnglish ? 'Payment Method:' : 'የክፍያ ዘዴ:'}</strong>
                        <span>${isEnglish ? 'Online Payment' : 'የመስመር ላይ ክፍያ'}</span>
                    </div>
                </div>
                <div class="receipt-info-right">
                    <div class="info-line">
                        <strong>${isEnglish ? 'Customer:' : 'ደንበኛ:'}</strong>
                        <span>${userData.name || 'Guest'}</span>
                    </div>
                    <div class="info-line">
                        <strong>${isEnglish ? 'Email:' : 'ኢሜይል:'}</strong>
                        <span>${userData.email || 'guest@gebeya.et'}</span>
                    </div>
                    <div class="info-line">
                        <strong>${isEnglish ? 'Phone:' : 'ስልክ:'}</strong>
                        <span>${userData.phone || '+251 912 345678'}</span>
                    </div>
                </div>
            </div>
            
            <div class="receipt-items">
                <div class="receipt-items-header">
                    <span>${isEnglish ? 'Item' : 'ምርት'}</span>
                    <span>${isEnglish ? 'Total' : 'ድምር'}</span>
                </div>
                ${itemsHtml}
            </div>
            
            <div class="receipt-summary">
                <div class="summary-line">
                    <span>${isEnglish ? 'Subtotal:' : 'ድምር:'}</span>
                    <span>${subtotal.toFixed(2)} ETB</span>
                </div>
                ${currentDiscount > 0 ? `
                <div class="summary-line discount">
                    <span>${isEnglish ? 'Discount (' + (currentDiscount * 100) + '%):' : 'ቅናሽ (' + (currentDiscount * 100) + '%):'}</span>
                    <span>-${discountAmount.toFixed(2)} ETB</span>
                </div>
                <div class="summary-line">
                    <span>${isEnglish ? 'After Discount:' : 'ከቅናሽ በኋላ:'}</span>
                    <span>${afterDiscount.toFixed(2)} ETB</span>
                </div>
                ` : ''}
                <div class="summary-line">
                    <span>${isEnglish ? 'Shipping:' : 'ማጓጓዣ:'}</span>
                    <span>${SHIPPING_COST.toFixed(2)} ETB</span>
                </div>
                <div class="summary-line">
                    <span>${isEnglish ? 'Tax (15%):' : 'ቀረጥ (15%):'}</span>
                    <span>${tax.toFixed(2)} ETB</span>
                </div>
                <div class="summary-line total">
                    <span>${isEnglish ? 'TOTAL:' : 'ጠቅላላ:'}</span>
                    <span>${total.toFixed(2)} ETB</span>
                </div>
            </div>
            
            <div class="receipt-footer">
                <p>${isEnglish ? 'Estimated Delivery: 3-7 business days' : 'የሚገመት መድረሻ: 3-7 የስራ ቀናት'}</p>
                <p>${isEnglish ? 'For inquiries, contact: support@gebeya.et | +251 911 234567' : 'ለጥያቄዎች: support@gebeya.et | +251 911 234567'}</p>
                <div class="receipt-barcode">
                    <div class="barcode">${orderNumber}</div>
                </div>
                <p class="receipt-thanks">${isEnglish ? 'Thank you for shopping at Gebeya!' : 'በገበያ መደሰትዎ እናመሰግናለን!'}</p>
            </div>
            
            <div class="receipt-actions">
                <button class="print-receipt-btn glass-btn" onclick="printReceipt()">
                    <i class="fas fa-print"></i>
                    ${isEnglish ? 'Print Receipt' : 'ደረሰኝ አትም'}
                </button>
                <button class="download-receipt-btn glass-btn" onclick="downloadReceipt()">
                    <i class="fas fa-download"></i>
                    ${isEnglish ? 'Download Receipt' : 'ደረሰኝ አውርድ'}
                </button>
                <button class="close-receipt-btn glass" onclick="closeReceipt()">
                    <i class="fas fa-times"></i>
                    ${isEnglish ? 'Close' : 'ዝጋ'}
                </button>
            </div>
        </div>
    `;
}

// ==================== SHOW RECEIPT ====================
function showReceipt() {
    const receiptContent = document.getElementById('receiptContent');
    if (receiptContent) {
        receiptContent.innerHTML = generateReceipt();
        if (receiptModal) {
            receiptModal.style.display = 'flex';
        }
    }
}

// ==================== PRINT RECEIPT ====================
window.printReceipt = function () {
    window.print();
};

// ==================== DOWNLOAD RECEIPT ====================
window.downloadReceipt = function () {
    const receiptContent = document.getElementById('receiptContent');
    if (!receiptContent) return;

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Gebeya Receipt</title>
            <style>
                body {
                    font-family: 'Poppins', sans-serif;
                    padding: 20px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .receipt-container {
                    background: white;
                    padding: 30px;
                    border-radius: 10px;
                }
                .receipt-header {
                    text-align: center;
                    border-bottom: 2px solid #078930;
                    padding-bottom: 20px;
                    margin-bottom: 20px;
                }
                .receipt-logo i {
                    font-size: 48px;
                    color: #078930;
                }
                .receipt-logo h2 {
                    color: #078930;
                    margin: 10px 0;
                }
                .receipt-title h3 {
                    color: #da121a;
                    margin: 10px 0;
                }
                .receipt-info {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                    background: #f5f5f5;
                    padding: 15px;
                    border-radius: 8px;
                    margin-bottom: 20px;
                }
                .info-line {
                    margin: 8px 0;
                }
                .receipt-items {
                    margin-bottom: 20px;
                }
                .receipt-items-header {
                    display: flex;
                    justify-content: space-between;
                    font-weight: bold;
                    border-bottom: 2px solid #ddd;
                    padding: 10px 0;
                }
                .receipt-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 10px 0;
                    border-bottom: 1px solid #eee;
                }
                .receipt-summary {
                    text-align: right;
                    margin-top: 20px;
                    padding-top: 20px;
                    border-top: 2px solid #ddd;
                }
                .summary-line {
                    margin: 8px 0;
                }
                .summary-line.total {
                    font-size: 1.2em;
                    font-weight: bold;
                    color: #da121a;
                }
                .receipt-footer {
                    text-align: center;
                    margin-top: 30px;
                    padding-top: 20px;
                    border-top: 1px solid #ddd;
                    font-size: 0.9em;
                }
                .barcode {
                    font-family: monospace;
                    letter-spacing: 2px;
                    margin: 10px 0;
                }
                @media print {
                    body {
                        padding: 0;
                    }
                }
            </style>
        </head>
        <body>
            ${receiptContent.innerHTML}
        </body>
        </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${generateOrderNumber()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    const currentLang = localStorage.getItem('language') || 'am';
    showToast(currentLang === 'en' ? 'Receipt downloaded!' : 'ደረሰኝ ተወርዷል!', 'success');
};

// ==================== CLOSE RECEIPT ====================
window.closeReceipt = function () {
    if (receiptModal) {
        receiptModal.style.display = 'none';
    }
};

// ==================== CHECKOUT ====================
checkoutBtn?.addEventListener('click', () => {
    const currentLang = localStorage.getItem('language') || 'am';

    if (cart.length === 0) {
        showToast(currentLang === 'en' ? 'Your cart is empty' : 'ጋሪዎ ባዶ ነው', 'error');
        return;
    }

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const orderNumber = generateOrderNumber();
    const orderData = {
        orderNumber: orderNumber,
        date: new Date().toISOString(),
        items: cart,
        subtotal: cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0),
        discount: currentDiscount,
        shipping: SHIPPING_COST,
        tax: (cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0) * (1 - currentDiscount)) * TAX_RATE,
        total: (cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0) * (1 - currentDiscount)) + SHIPPING_COST + ((cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0) * (1 - currentDiscount)) * TAX_RATE)
    };
    orders.unshift(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Add to notifications
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    notifications.unshift({
        id: Date.now(),
        type: 'order',
        titleAm: `አዲስ ትዕዛዝ ${orderNumber}`,
        titleEn: `New Order ${orderNumber}`,
        messageAm: `ትዕዛዝዎ ተረጋግጧል. ጠቅላላ: ${orderData.total.toFixed(2)} ብር`,
        messageEn: `Your order has been confirmed. Total: ${orderData.total.toFixed(2)} ETB`,
        time: new Date().toISOString(),
        read: false,
        icon: 'fa-check-circle'
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));

    // Show receipt
    showReceipt();

    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartBadge();

    showToast(currentLang === 'en' ? 'Order placed successfully!' : 'ግዢዎ ተጠናቅቋል!', 'success');
});

// ==================== CLOSE RECEIPT MODAL ====================
if (closeReceiptModal) {
    closeReceiptModal.addEventListener('click', () => {
        if (receiptModal) receiptModal.style.display = 'none';
    });
}

if (receiptModal) {
    window.addEventListener('click', (e) => {
        if (e.target === receiptModal) {
            receiptModal.style.display = 'none';
        }
    });
}

// ==================== TOAST NOTIFICATION ====================
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'error') icon = 'fa-exclamation-circle';

    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 3000);
}

// ==================== INITIAL RENDER ====================
renderCart();
updateCartBadge();

// ==================== CHECK LOGIN ====================
if (!localStorage.getItem('isLoggedIn') && window.location.pathname.includes('cart.html')) {
    window.location.href = 'index.html';
}