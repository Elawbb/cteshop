// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    themeIcon?.classList.remove('fa-moon');
    themeIcon?.classList.add('fa-sun');
}

themeToggle?.addEventListener('click', () => {
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeIcon?.classList.remove('fa-sun');
        themeIcon?.classList.add('fa-moon');
        showToast('Light mode activated', 'info');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeIcon?.classList.remove('fa-moon');
        themeIcon?.classList.add('fa-sun');
        showToast('Dark mode activated', 'info');
    }
});

// Language Toggle
const languageToggle = document.getElementById('languageToggle');
if (languageToggle) {
    const amharicSpan = languageToggle.querySelector('.amharic');
    const englishSpan = languageToggle.querySelector('.english');
    const amharicElements = document.querySelectorAll('.amharic');
    const englishElements = document.querySelectorAll('.english');

    const savedLanguage = localStorage.getItem('language') || 'am';
    if (savedLanguage === 'en') {
        amharicElements.forEach(el => el.style.display = 'none');
        englishElements.forEach(el => el.style.display = '');
        amharicSpan?.classList.remove('active');
        englishSpan?.classList.add('active');
    }

    languageToggle.addEventListener('click', () => {
        const currentLang = localStorage.getItem('language') || 'am';
        const newLang = currentLang === 'am' ? 'en' : 'am';

        if (newLang === 'en') {
            amharicElements.forEach(el => el.style.display = 'none');
            englishElements.forEach(el => el.style.display = '');
            amharicSpan?.classList.remove('active');
            englishSpan?.classList.add('active');
        } else {
            amharicElements.forEach(el => el.style.display = '');
            englishElements.forEach(el => el.style.display = 'none');
            amharicSpan?.classList.add('active');
            englishSpan?.classList.remove('active');
        }

        localStorage.setItem('language', newLang);
        renderNotifications();
    });
}

// Initialize notifications if empty
if (!localStorage.getItem('notifications')) {
    const initialNotifications = [
        {
            id: 1,
            type: 'order',
            titleAm: 'ትዕዛዝ ተረጋገጠ',
            titleEn: 'Order Confirmed',
            messageAm: 'ትዕዛዝ #1234 ተረጋግጧል',
            messageEn: 'Order #1234 has been confirmed',
            time: new Date(Date.now() - 5 * 60000).toISOString(),
            read: false,
            icon: 'fa-check-circle'
        },
        {
            id: 2,
            type: 'order',
            titleAm: 'ምርት ተልኳል',
            titleEn: 'Item Shipped',
            messageAm: 'የሐበሻ ቀሚስዎ ተልኳል',
            messageEn: 'Your Habesha Kemis has been shipped',
            time: new Date(Date.now() - 60 * 60000).toISOString(),
            read: false,
            icon: 'fa-truck'
        },
        {
            id: 3,
            type: 'promo',
            titleAm: 'ልዩ ቅናሽ',
            titleEn: 'Special Offer',
            messageAm: '20% ቅናሽ በሁሉም ጫማዎች ላይ',
            messageEn: '20% off on all shoes',
            time: new Date(Date.now() - 180 * 60000).toISOString(),
            read: true,
            icon: 'fa-gift'
        },
        {
            id: 4,
            type: 'order',
            titleAm: 'አዲስ ምርት',
            titleEn: 'New Arrival',
            messageAm: 'አዲስ የሐበሻ ቀሚሶች ጨምረናል',
            messageEn: 'New Habesha Kemis styles added',
            time: new Date(Date.now() - 24 * 3600000).toISOString(),
            read: true,
            icon: 'fa-tshirt'
        },
        {
            id: 5,
            type: 'promo',
            titleAm: 'የእንኳን ደህና መጣችሁ ቅናሽ',
            titleEn: 'Welcome Discount',
            messageAm: 'ለአዲስ ተመዝጋቢዎች 10% ቅናሽ',
            messageEn: '10% off for new members',
            time: new Date(Date.now() - 48 * 3600000).toISOString(),
            read: false,
            icon: 'fa-percent'
        }
    ];
    localStorage.setItem('notifications', JSON.stringify(initialNotifications));
}

// Get notifications
let notifications = JSON.parse(localStorage.getItem('notifications')) || [];

// DOM elements
const notificationsList = document.getElementById('notificationsList');
const filterBtns = document.querySelectorAll('.filter-btn');
const markAllReadBtn = document.getElementById('markAllRead');
const notifBadge = document.getElementById('notifBadge');
const cartBadge = document.getElementById('cartBadge');

let currentFilter = 'all';

// Format time
function formatTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    const currentLang = localStorage.getItem('language') || 'am';

    if (diffMins < 60) {
        return currentLang === 'en' ? `${diffMins} min ago` : `${diffMins} ደቂቃ በፊት`;
    } else if (diffHours < 24) {
        return currentLang === 'en' ? `${diffHours} hour ago` : `${diffHours} ሰዓት በፊት`;
    } else {
        return currentLang === 'en' ? `${diffDays} day ago` : `${diffDays} ቀን በፊት`;
    }
}

// Render notifications
function renderNotifications() {
    if (!notificationsList) return;

    const filtered = notifications.filter(n => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'unread') return !n.read;
        return n.type === currentFilter;
    });

    const currentLang = localStorage.getItem('language') || 'am';
    const isEnglish = currentLang === 'en';

    if (filtered.length === 0) {
        notificationsList.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <p>${isEnglish ? 'No notifications' : 'ምንም ማሳወቂያ የለም'}</p>
            </div>
        `;
        updateBadge();
        return;
    }

    notificationsList.innerHTML = filtered.map(n => `
        <div class="notification-item ${n.read ? '' : 'unread'}" data-id="${n.id}">
            <div class="notification-icon ${n.type}">
                <i class="fas ${n.icon}"></i>
            </div>
            <div class="notification-content">
                <h4>${isEnglish ? n.titleEn : n.titleAm}</h4>
                <p>${isEnglish ? n.messageEn : n.messageAm}</p>
                <span class="notification-time">${formatTime(n.time)}</span>
            </div>
            <div class="notification-actions">
                ${!n.read ? `<button class="mark-read-btn" onclick="markAsRead(${n.id})" title="${isEnglish ? 'Mark as read' : 'እንደተነበበ ምልክት አድርግ'}">
                    <i class="fas fa-check"></i>
                </button>` : ''}
                <button class="delete-btn" onclick="deleteNotification(${n.id})" title="${isEnglish ? 'Delete' : 'ሰርዝ'}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    updateBadge();
}

// Mark as read
window.markAsRead = function (id) {
    const notif = notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        localStorage.setItem('notifications', JSON.stringify(notifications));
        renderNotifications();
        updateBadge();
        showToast('Marked as read', 'success');
    }
};

// Delete notification
window.deleteNotification = function (id) {
    const currentLang = localStorage.getItem('language') || 'am';
    if (confirm(currentLang === 'en' ? 'Delete this notification?' : 'ይህን ማሳወቂያ መሰረዝ ይፈልጋሉ?')) {
        notifications = notifications.filter(n => n.id !== id);
        localStorage.setItem('notifications', JSON.stringify(notifications));
        renderNotifications();
        updateBadge();
        showToast('Notification deleted', 'success');
    }
};

// Mark all as read - FIXED: Now works properly
if (markAllReadBtn) {
    markAllReadBtn.addEventListener('click', () => {
        const hasUnread = notifications.some(n => !n.read);
        if (!hasUnread) {
            const currentLang = localStorage.getItem('language') || 'am';
            showToast(currentLang === 'en' ? 'No unread notifications' : 'ምንም ያልተነበበ ማሳወቂያ የለም', 'info');
            return;
        }

        notifications = notifications.map(n => ({ ...n, read: true }));
        localStorage.setItem('notifications', JSON.stringify(notifications));
        renderNotifications();
        updateBadge();

        const currentLang = localStorage.getItem('language') || 'am';
        showToast(currentLang === 'en' ? 'All marked as read' : 'ሁሉም እንደተነበበ ምልክት ተደርጓል', 'success');
    });
}

// Filter notifications
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderNotifications();
    });
});

// Update badge
function updateBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    if (notifBadge) {
        notifBadge.textContent = unreadCount;
        notifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

// Update cart badge
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    if (cartBadge) {
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Toast Notification System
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
            toast.remove();
        }, 300);
    }, 3000);
}

// Initial render
renderNotifications();
updateBadge();
updateCartBadge();

// Check login
if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'index.html';
}