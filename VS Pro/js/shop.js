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
        renderProducts();
    });
}

// ==================== 70+ PRODUCT DATA ====================
const products = [
    // ========== HABESHA KEMIS (Women's Dresses) - 15 Products ==========
    {
        id: 1,
        nameAm: 'ሐበሻ ቀሚስ ወርቃማ ንግሥት',
        nameEn: 'Golden Queen Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'የንግሥት ደረጃ የሐበሻ ቀሚስ በወርቅ ክር የተጌጠ፣ ለልዩ ዝግጅቶች',
        descriptionEn: 'Royal grade Habesha Kemis with gold thread, for special occasions',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Royal Crafts',
        rating: 4.9
    },
    {
        id: 2,
        nameAm: 'ሐበሻ ቀሚስ ነጭ ንጹሕ',
        nameEn: 'Pure White Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2800,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
        descriptionAm: 'ንጹህ ነጭ የሐበሻ ቀሚስ በባህላዊ ጥልፍ፣ ለሠርግ እና በዓል',
        descriptionEn: 'Pure white Habesha Kemis with traditional embroidery, for weddings',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.8
    },
    {
        id: 3,
        nameAm: 'ሐበሻ ቀሚስ ቀይ እሳት',
        nameEn: 'Red Fire Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 3200,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
        descriptionAm: 'ደማቅ ቀይ የሐበሻ ቀሚስ በወርቅ ክር ያሸበረቀ',
        descriptionEn: 'Vibrant red Habesha Kemis with gold thread',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.7
    },
    {
        id: 4,
        nameAm: 'ሐበሻ ቀሚስ ሰማያዊ ሰላም',
        nameEn: 'Blue Peace Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2900,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
        descriptionAm: 'ሰማያዊ የሐበሻ ቀሚስ በነጭ ጥልፍ',
        descriptionEn: 'Blue Habesha Kemis with white embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.6
    },
    {
        id: 5,
        nameAm: 'ሐበሻ ቀሚስ አረንጓዴ ተስፋ',
        nameEn: 'Green Hope Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2700,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'አረንጓዴ የሐበሻ ቀሚስ በባህላዊ ጥልፍ',
        descriptionEn: 'Green Habesha Kemis with traditional patterns',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.5
    },
    {
        id: 6,
        nameAm: 'ሐበሻ ቀሚስ ጥቁር ክብር',
        nameEn: 'Black Honor Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 3100,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
        descriptionAm: 'ጥቁር የሐበሻ ቀሚስ በብር ክር የተጌጠ',
        descriptionEn: 'Black Habesha Kemis with silver thread',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.8
    },
    {
        id: 7,
        nameAm: 'ሐበሻ ቀሚስ ሮዝ ሕልም',
        nameEn: 'Pink Dream Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2600,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
        descriptionAm: 'ሮዝ የሐበሻ ቀሚስ ለወጣት ሴቶች',
        descriptionEn: 'Pink Habesha Kemis for young women',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.6
    },
    {
        id: 8,
        nameAm: 'ሐበሻ ቀሚስ ሐምራዊ ግርማ',
        nameEn: 'Purple Majesty Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 3000,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'ሐምራዊ የሐበሻ ቀሚስ በወርቅ ጥልፍ',
        descriptionEn: 'Purple Habesha Kemis with gold embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.9
    },
    {
        id: 9,
        nameAm: 'ሐበሻ ቀሚስ ቢጫ ፀሐይ',
        nameEn: 'Yellow Sun Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
        descriptionAm: 'ቢጫ የሐበሻ ቀሚስ በነጭ ጥልፍ',
        descriptionEn: 'Yellow Habesha Kemis with white embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.5
    },
    {
        id: 10,
        nameAm: 'ሐበሻ ቀሚስ ብርቱካን ደስታ',
        nameEn: 'Orange Joy Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2750,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
        descriptionAm: 'ብርቱካን የሐበሻ ቀሚስ ለበዓላት',
        descriptionEn: 'Orange Habesha Kemis for celebrations',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.6
    },
    {
        id: 11,
        nameAm: 'ሐበሻ ቀሚስ ድንግል',
        nameEn: 'Virgin White Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 3300,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'ንጹህ ነጭ የሐበሻ ቀሚስ ለክርስትና ሥነ ሥርዓት',
        descriptionEn: 'Pure white Habesha Kemis for religious ceremonies',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.9
    },
    {
        id: 12,
        nameAm: 'ሐበሻ ቀሚስ ዘመናዊ',
        nameEn: 'Modern Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2400,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
        descriptionAm: 'ዘመናዊ ዲዛይን ያለው የሐበሻ ቀሚስ',
        descriptionEn: 'Modern design Habesha Kemis',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.7
    },
    {
        id: 13,
        nameAm: 'ሐበሻ ቀሚስ ባህላዊ',
        nameEn: 'Traditional Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 2600,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
        descriptionAm: 'እንደ ቀድሞው ባህላዊ የሐበሻ ቀሚስ',
        descriptionEn: 'Authentic traditional Habesha Kemis',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Crafts',
        rating: 4.8
    },
    {
        id: 14,
        nameAm: 'ሐበሻ ቀሚስ ንግሥት ሳባ',
        nameEn: 'Queen Sheba Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 3800,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'እንደ ንግሥት ሳባ የሚያምር የሐበሻ ቀሚስ',
        descriptionEn: 'Queen Sheba inspired beautiful Habesha Kemis',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Royal Crafts',
        rating: 5.0
    },
    {
        id: 15,
        nameAm: 'ሐበሻ ቀሚስ ሙሽራ',
        nameEn: 'Bride Habesha Kemis',
        category: 'habesha-kemis',
        subcategory: 'women',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
        descriptionAm: 'ለሙሽራዎች የተሰራ ልዩ የሐበሻ ቀሚስ',
        descriptionEn: 'Special bridal Habesha Kemis',
        location: 'Addis Ababa, Ethiopia',
        shipping: 200,
        deliveryDays: '5-7 ቀናት',
        seller: 'Ethio Bridal',
        rating: 5.0
    },

    // ========== NETELA (Traditional Scarves) - 15 Products ==========
    {
        id: 16,
        nameAm: 'ነጠላ ንግሥት',
        nameEn: 'Queen Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'የንግሥት ደረጃ ነጠላ በወርቅ ጥልፍ',
        descriptionEn: 'Royal quality Netela with gold embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.8
    },
    {
        id: 17,
        nameAm: 'ነጠላ ነጭ ንጹሕ',
        nameEn: 'Pure White Netela',
        category: 'netela',
        subcategory: 'women',
        price: 850,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'ንጹህ ነጭ ነጠላ ለዕለታዊ አገልግሎት',
        descriptionEn: 'Pure white Netela for daily use',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.5
    },
    {
        id: 18,
        nameAm: 'ነጠላ ጥልፍ ወርቅ',
        nameEn: 'Gold Embroidered Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'በወርቅ ክር የተጌጠ ነጠላ',
        descriptionEn: 'Netela with gold thread embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.9
    },
    {
        id: 19,
        nameAm: 'ነጠላ ባለ ቀለም',
        nameEn: 'Colorful Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1100,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'በልዩ ልዩ ቀለማት ያሸበረቀ ነጠላ',
        descriptionEn: 'Colorful Netela with traditional patterns',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.6
    },
    {
        id: 20,
        nameAm: 'ነጠላ ቀይ',
        nameEn: 'Red Netela',
        category: 'netela',
        subcategory: 'women',
        price: 950,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'ቀይ ነጠላ በነጭ ጥልፍ',
        descriptionEn: 'Red Netela with white embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.5
    },
    {
        id: 21,
        nameAm: 'ነጠላ ሰማያዊ',
        nameEn: 'Blue Netela',
        category: 'netela',
        subcategory: 'women',
        price: 950,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'ሰማያዊ ነጠላ በባህላዊ ጥልፍ',
        descriptionEn: 'Blue Netela with traditional embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.5
    },
    {
        id: 22,
        nameAm: 'ነጠላ አረንጓዴ',
        nameEn: 'Green Netela',
        category: 'netela',
        subcategory: 'women',
        price: 950,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'አረንጓዴ ነጠላ ለልዩ አጋጣሚዎች',
        descriptionEn: 'Green Netela for special occasions',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.6
    },
    {
        id: 23,
        nameAm: 'ነጠላ ሐምራዊ',
        nameEn: 'Purple Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1000,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'ሐምራዊ ነጠላ በብር ጥልፍ',
        descriptionEn: 'Purple Netela with silver embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.7
    },
    {
        id: 24,
        nameAm: 'ነጠላ ቢጫ',
        nameEn: 'Yellow Netela',
        category: 'netela',
        subcategory: 'women',
        price: 900,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'ቢጫ ነጠላ በነጭ ጥልፍ',
        descriptionEn: 'Yellow Netela with white embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.4
    },
    {
        id: 25,
        nameAm: 'ነጠላ ጥቁር',
        nameEn: 'Black Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1100,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'ጥቁር ነጠላ በቀይ ጥልፍ',
        descriptionEn: 'Black Netela with red embroidery',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.7
    },
    {
        id: 26,
        nameAm: 'ነጠላ ሠርግ',
        nameEn: 'Wedding Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'ለሠርግ ልዩ የተሰራ ነጠላ',
        descriptionEn: 'Special wedding Netela',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '3-5 ቀናት',
        seller: 'Ethio Bridal',
        rating: 4.9
    },
    {
        id: 27,
        nameAm: 'ነጠላ በዓል',
        nameEn: 'Festival Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1300,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'ለበዓላት የሚሆን ነጠላ',
        descriptionEn: 'Festival Netela',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.7
    },
    {
        id: 28,
        nameAm: 'ነጠላ ቤተ ክርስቲያን',
        nameEn: 'Church Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1400,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'ለቤተ ክርስቲያን ሥነ ሥርዓት የሚሆን ነጠላ',
        descriptionEn: 'Church ceremony Netela',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.8
    },
    {
        id: 29,
        nameAm: 'ነጠላ ክርስትና',
        nameEn: 'Christian Netela',
        category: 'netela',
        subcategory: 'women',
        price: 1350,
        image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
        descriptionAm: 'ለክርስትና በዓላት የሚሆን ነጠላ',
        descriptionEn: 'For Christian holidays Netela',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Traditional Weavers',
        rating: 4.7
    },
    {
        id: 30,
        nameAm: 'ነጠላ ዘመናዊ',
        nameEn: 'Modern Netela',
        category: 'netela',
        subcategory: 'women',
        price: 980,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
        descriptionAm: 'ዘመናዊ ዲዛይን ያለው ነጠላ',
        descriptionEn: 'Modern design Netela',
        location: 'Addis Ababa, Ethiopia',
        shipping: 100,
        deliveryDays: '2-4 ቀናት',
        seller: 'Ethio Weavers',
        rating: 4.6
    },

    // ========== GABI (Men's Cloaks) - 10 Products ==========
    {
        id: 31,
        nameAm: 'ጋቢ ነጭ ንጉሥ',
        nameEn: 'White King Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ንጉሣዊ ደረጃ ያለው ነጭ ጋቢ',
        descriptionEn: 'Royal quality white Gabi',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.9
    },
    {
        id: 32,
        nameAm: 'ጋቢ ጥቁር',
        nameEn: 'Black Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ጥቁር ጋቢ ለልዩ አጋጣሚዎች',
        descriptionEn: 'Black Gabi for special occasions',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.7
    },
    {
        id: 33,
        nameAm: 'ጋቢ ቡናማ',
        nameEn: 'Brown Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2100,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ቡናማ ጋቢ ከከፍተኛ ጥራት ጥጥ',
        descriptionEn: 'Brown Gabi from high-quality cotton',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Heritage Clothing',
        rating: 4.6
    },
    {
        id: 34,
        nameAm: 'ጋቢ ግራጫ',
        nameEn: 'Gray Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2000,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ግራጫ ጋቢ ለዕለታዊ አገልግሎት',
        descriptionEn: 'Gray Gabi for daily use',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.5
    },
    {
        id: 35,
        nameAm: 'ጋቢ ባህላዊ',
        nameEn: 'Traditional Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2300,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'እንደ ቀድሞው ባህላዊ ጋቢ',
        descriptionEn: 'Authentic traditional Gabi',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Heritage Clothing',
        rating: 4.8
    },
    {
        id: 36,
        nameAm: 'ጋቢ ዘመናዊ',
        nameEn: 'Modern Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2150,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ዘመናዊ ዲዛይን ያለው ጋቢ',
        descriptionEn: 'Modern design Gabi',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.6
    },
    {
        id: 37,
        nameAm: 'ጋቢ ሠርግ',
        nameEn: 'Wedding Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2800,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ለሠርግ ልዩ የተሰራ ጋቢ',
        descriptionEn: 'Special wedding Gabi',
        location: 'Addis Ababa, Ethiopia',
        shipping: 200,
        deliveryDays: '4-7 ቀናት',
        seller: 'Ethio Bridal',
        rating: 4.9
    },
    {
        id: 38,
        nameAm: 'ጋቢ በዓል',
        nameEn: 'Festival Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2400,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ለበዓላት የሚሆን ጋቢ',
        descriptionEn: 'Festival Gabi',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Heritage Clothing',
        rating: 4.7
    },
    {
        id: 39,
        nameAm: 'ጋቢ ሽማግሌ',
        nameEn: 'Elder Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2600,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ለሽማግሌዎች የሚሆን ክቡር ጋቢ',
        descriptionEn: 'Respectable Gabi for elders',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.8
    },
    {
        id: 40,
        nameAm: 'ጋቢ ቤተ ክርስቲያን',
        nameEn: 'Church Gabi',
        category: 'gabi',
        subcategory: 'men',
        price: 2450,
        image: 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400',
        descriptionAm: 'ለቤተ ክርስቲያን ሥነ ሥርዓት የሚሆን ጋቢ',
        descriptionEn: 'Church ceremony Gabi',
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '3-6 ቀናት',
        seller: 'Heritage Clothing',
        rating: 4.8
    },

    // ========== MEN'S TRADITIONAL SHOES - 10 Products ==========
    {
        id: 41,
        nameAm: 'የወንዶች ባህላዊ ጫማ ቡናማ',
        nameEn: "Men's Brown Traditional Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        descriptionAm: 'የቆዳ ባህላዊ ጫማ በእጅ የተሰራ',
        descriptionEn: 'Handmade leather traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.7
    },
    {
        id: 42,
        nameAm: 'የወንዶች ባህላዊ ጫማ ጥቁር',
        nameEn: "Men's Black Traditional Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 1950,
        image: 'https://images.unsplash.com/photo-1473107823225-81b9f5cf9e02?w=400',
        descriptionAm: 'ጥቁር የቆዳ ባህላዊ ጫማ',
        descriptionEn: 'Black leather traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.8
    },
    {
        id: 43,
        nameAm: 'የወንዶች ባህላዊ ጫማ ነጭ',
        nameEn: "Men's White Traditional Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 1850,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        descriptionAm: 'ነጭ የቆዳ ባህላዊ ጫማ',
        descriptionEn: 'White leather traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.6
    },
    {
        id: 44,
        nameAm: 'የወንዶች ባህላዊ ጫማ ቀይ',
        nameEn: "Men's Red Traditional Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 1900,
        image: 'https://images.unsplash.com/photo-1473107823225-81b9f5cf9e02?w=400',
        descriptionAm: 'ቀይ የቆዳ ባህላዊ ጫማ',
        descriptionEn: 'Red leather traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.7
    },
    {
        id: 45,
        nameAm: 'የወንዶች ባህላዊ ጫማ ወርቃማ',
        nameEn: "Men's Golden Traditional Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        descriptionAm: 'ወርቃማ የቆዳ ባህላዊ ጫማ ለልዩ አጋጣሚ',
        descriptionEn: 'Golden leather shoes for special occasions',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '5-8 ቀናት',
        seller: "Men's Premium",
        rating: 4.9
    },
    {
        id: 46,
        nameAm: 'የወንዶች ባህላዊ ጫማ ባለ ጥልፍ',
        nameEn: "Men's Embroidered Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 2100,
        image: 'https://images.unsplash.com/photo-1473107823225-81b9f5cf9e02?w=400',
        descriptionAm: 'በእጅ ጥልፍ ያሸበረቀ ባህላዊ ጫማ',
        descriptionEn: 'Hand embroidered traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.8
    },
    {
        id: 47,
        nameAm: 'የወንዶች ባህላዊ ጫማ ሠርግ',
        nameEn: "Men's Wedding Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        descriptionAm: 'ለሠርግ ልዩ የተሰራ ባህላዊ ጫማ',
        descriptionEn: 'Special wedding traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '5-8 ቀናት',
        seller: "Men's Premium",
        rating: 4.9
    },
    {
        id: 48,
        nameAm: 'የወንዶች ባህላዊ ጫማ ቆዳ',
        nameEn: "Men's Leather Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 1750,
        image: 'https://images.unsplash.com/photo-1473107823225-81b9f5cf9e02?w=400',
        descriptionAm: 'ከለስላሳ ቆዳ የተሰራ ባህላዊ ጫማ',
        descriptionEn: 'Soft leather traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.7
    },
    {
        id: 49,
        nameAm: 'የወንዶች ባህላዊ ጫማ ንጉሣዊ',
        nameEn: "Men's Royal Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 2800,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        descriptionAm: 'ንጉሣዊ ደረጃ ያለው ባህላዊ ጫማ',
        descriptionEn: 'Royal quality traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '5-8 ቀናት',
        seller: "Men's Premium",
        rating: 5.0
    },
    {
        id: 50,
        nameAm: 'የወንዶች ባህላዊ ጫማ ዘመናዊ',
        nameEn: "Men's Modern Shoes",
        category: 'shoes',
        subcategory: 'men',
        price: 1650,
        image: 'https://images.unsplash.com/photo-1473107823225-81b9f5cf9e02?w=400',
        descriptionAm: 'ዘመናዊ ዲዛይን ያለው ባህላዊ ጫማ',
        descriptionEn: 'Modern design traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Men's Collection",
        rating: 4.6
    },

    // ========== WOMEN'S TRADITIONAL SHOES - 10 Products ==========
    {
        id: 51,
        nameAm: 'የሴቶች ባህላዊ ጫማ ወርቃማ',
        nameEn: "Women's Golden Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1600,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ወርቃማ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's golden traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.7
    },
    {
        id: 52,
        nameAm: 'የሴቶች ባህላዊ ጫማ ብርሃን',
        nameEn: "Women's Silver Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1650,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ብርሃን የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's silver traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.8
    },
    {
        id: 53,
        nameAm: 'የሴቶች ባህላዊ ጫማ ቀይ',
        nameEn: "Women's Red Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ቀይ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's red traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.6
    },
    {
        id: 54,
        nameAm: 'የሴቶች ባህላዊ ጫማ ሮዝ',
        nameEn: "Women's Pink Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1550,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ሮዝ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's pink traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.7
    },
    {
        id: 55,
        nameAm: 'የሴቶች ባህላዊ ጫማ ሰማያዊ',
        nameEn: "Women's Blue Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1520,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ሰማያዊ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's blue traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.6
    },
    {
        id: 56,
        nameAm: 'የሴቶች ባህላዊ ጫማ አረንጓዴ',
        nameEn: "Women's Green Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1530,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'አረንጓዴ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's green traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.7
    },
    {
        id: 57,
        nameAm: 'የሴቶች ባህላዊ ጫማ ሐምራዊ',
        nameEn: "Women's Purple Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1580,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ሐምራዊ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's purple traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.8
    },
    {
        id: 58,
        nameAm: 'የሴቶች ባህላዊ ጫማ ቢጫ',
        nameEn: "Women's Yellow Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 1480,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ቢጫ የሴቶች ባህላዊ ጫማ',
        descriptionEn: "Women's yellow traditional shoes",
        location: 'Addis Ababa, Ethiopia',
        shipping: 120,
        deliveryDays: '4-7 ቀናት',
        seller: "Women's Collection",
        rating: 4.5
    },
    {
        id: 59,
        nameAm: 'የሴቶች ባህላዊ ጫማ ሠርግ',
        nameEn: "Women's Wedding Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ለሠርግ ልዩ የተሰራ ባህላዊ ጫማ',
        descriptionEn: 'Special wedding traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '5-8 ቀናት',
        seller: "Women's Premium",
        rating: 4.9
    },
    {
        id: 60,
        nameAm: 'የሴቶች ባህላዊ ጫማ ንግሥት',
        nameEn: "Women's Queen Shoes",
        category: 'shoes',
        subcategory: 'women',
        price: 2400,
        image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
        descriptionAm: 'ንግሥታዊ ደረጃ ያለው ባህላዊ ጫማ',
        descriptionEn: 'Royal quality traditional shoes',
        location: 'Addis Ababa, Ethiopia',
        shipping: 150,
        deliveryDays: '5-8 ቀናት',
        seller: "Women's Premium",
        rating: 5.0
    },

    // ========== MEN'S FULL OUTFITS - 5 Products ==========
    {
        id: 61,
        nameAm: 'የወንዶች ሙሉ አልባሳት ነጭ',
        nameEn: "Men's White Complete Outfit",
        category: 'men',
        subcategory: 'men',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
        descriptionAm: 'ሙሉ የወንዶች ባህላዊ አልባሳት ነጭ ጋቢ እና ቀሚስ',
        descriptionEn: "Complete men's traditional white outfit with Gabi and shirt",
        location: 'Addis Ababa, Ethiopia',
        shipping: 200,
        deliveryDays: '5-8 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.9
    },
    {
        id: 62,
        nameAm: 'የወንዶች ሙሉ አልባሳት ጥቁር',
        nameEn: "Men's Black Complete Outfit",
        category: 'men',
        subcategory: 'men',
        price: 4800,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
        descriptionAm: 'ሙሉ የወንዶች ባህላዊ አልባሳት ጥቁር',
        descriptionEn: "Complete men's traditional black outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 200,
        deliveryDays: '5-8 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.8
    },
    {
        id: 63,
        nameAm: 'የወንዶች ሙሉ አልባሳት ሠርግ',
        nameEn: "Men's Wedding Complete Outfit",
        category: 'men',
        subcategory: 'men',
        price: 6500,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
        descriptionAm: 'ለሠርግ ልዩ የተሰራ ሙሉ የወንዶች አልባሳት',
        descriptionEn: "Special wedding complete men's outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 250,
        deliveryDays: '7-10 ቀናት',
        seller: 'Ethio Premium',
        rating: 5.0
    },
    {
        id: 64,
        nameAm: 'የወንዶች ሙሉ አልባሳት ንጉሣዊ',
        nameEn: "Men's Royal Complete Outfit",
        category: 'men',
        subcategory: 'men',
        price: 7200,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
        descriptionAm: 'ንጉሣዊ ደረጃ ያለው ሙሉ የወንዶች አልባሳት',
        descriptionEn: "Royal quality complete men's outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 250,
        deliveryDays: '7-10 ቀናት',
        seller: 'Ethio Premium',
        rating: 5.0
    },
    {
        id: 65,
        nameAm: 'የወንዶች ሙሉ አልባሳት ባህላዊ',
        nameEn: "Men's Traditional Complete Outfit",
        category: 'men',
        subcategory: 'men',
        price: 5200,
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
        descriptionAm: 'እንደ ቀድሞው ባህላዊ ሙሉ የወንዶች አልባሳት',
        descriptionEn: "Authentic traditional complete men's outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 200,
        deliveryDays: '5-8 ቀናት',
        seller: 'Ethio Men Style',
        rating: 4.9
    },

    // ========== WOMEN'S FULL OUTFITS - 5 Products ==========
    {
        id: 66,
        nameAm: 'የሴቶች ሙሉ አልባሳት ነጭ',
        nameEn: "Women's White Complete Outfit",
        category: 'women',
        subcategory: 'women',
        price: 5500,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'ሙሉ የሴቶች ባህላዊ አልባሳት ነጭ ቀሚስ እና ነጠላ',
        descriptionEn: "Complete women's traditional outfit with white dress and Netela",
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '4-7 ቀናት',
        seller: 'Ethio Women Style',
        rating: 4.9
    },
    {
        id: 67,
        nameAm: 'የሴቶች ሙሉ አልባሳት ቀይ',
        nameEn: "Women's Red Complete Outfit",
        category: 'women',
        subcategory: 'women',
        price: 5800,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'ሙሉ የሴቶች ባህላዊ አልባሳት ቀይ',
        descriptionEn: "Complete women's traditional red outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '4-7 ቀናት',
        seller: 'Ethio Women Style',
        rating: 4.8
    },
    {
        id: 68,
        nameAm: 'የሴቶች ሙሉ አልባሳት ሠርግ',
        nameEn: "Women's Wedding Complete Outfit",
        category: 'women',
        subcategory: 'women',
        price: 8500,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'ለሠርግ ልዩ የተሰራ ሙሉ የሴቶች አልባሳት',
        descriptionEn: "Special wedding complete women's outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 250,
        deliveryDays: '7-10 ቀናት',
        seller: 'Ethio Premium',
        rating: 5.0
    },
    {
        id: 69,
        nameAm: 'የሴቶች ሙሉ አልባሳት ንግሥት',
        nameEn: "Women's Queen Complete Outfit",
        category: 'women',
        subcategory: 'women',
        price: 9200,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'ንግሥታዊ ደረጃ ያለው ሙሉ የሴቶች አልባሳት',
        descriptionEn: "Royal quality complete women's outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 250,
        deliveryDays: '7-10 ቀናት',
        seller: 'Ethio Premium',
        rating: 5.0
    },
    {
        id: 70,
        nameAm: 'የሴቶች ሙሉ አልባሳት ባህላዊ',
        nameEn: "Women's Traditional Complete Outfit",
        category: 'women',
        subcategory: 'women',
        price: 6200,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400',
        descriptionAm: 'እንደ ቀድሞው ባህላዊ ሙሉ የሴቶች አልባሳት',
        descriptionEn: "Authentic traditional complete women's outfit",
        location: 'Addis Ababa, Ethiopia',
        shipping: 180,
        deliveryDays: '4-7 ቀናት',
        seller: 'Ethio Women Style',
        rating: 4.9
    }
];

// ==================== CART ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ==================== DOM ELEMENTS ====================
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryCards = document.querySelectorAll('.category-card');
const cartBadge = document.getElementById('cartBadge');
const notifBadge = document.getElementById('notifBadge');
const productModal = document.getElementById('productModal');
const productDetail = document.getElementById('productDetail');
const closeProductModal = document.getElementById('closeProductModal');

// ==================== CURRENT FILTERS ====================
let currentCategory = 'all';
let currentSearch = '';

// ==================== HELPER FUNCTIONS ====================
function getAmharicCategory(category) {
    const categories = {
        'habesha-kemis': 'ሐበሻ ቀሚስ',
        'netela': 'ነጠላ',
        'gabi': 'ጋቢ',
        'shoes': 'ጫማ',
        'men': 'ወንዶች',
        'women': 'ሴቶች',
        'all': 'ሁሉም'
    };
    return categories[category] || category;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// ==================== RENDER PRODUCTS ====================
function renderProducts() {
    if (!productsGrid) return;

    const filteredProducts = products.filter(product => {
        const matchesCategory = currentCategory === 'all' ||
            product.category === currentCategory ||
            product.subcategory === currentCategory;
        const productName = localStorage.getItem('language') === 'en' ? product.nameEn : product.nameAm;
        const matchesSearch = productName.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const currentLang = localStorage.getItem('language') || 'am';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">ምንም ምርት አልተገኘም / No products found</div>';
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => {
        const productName = currentLang === 'en' ? product.nameEn : product.nameAm;
        const category = currentLang === 'en' ? product.category : getAmharicCategory(product.category);
        const price = product.price + ' ' + (currentLang === 'en' ? 'ETB' : 'ብር');

        return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.nameEn}" 
                     onerror="this.src='https://via.placeholder.com/400x300/078930/ffffff?text=Ethiopian+Clothing'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${productName}</h3>
                <p class="product-category">${category}</p>
                <div class="product-footer">
                    <span class="product-price">${price}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id}, event)">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `}).join('');

    // Add click event for product details
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart')) {
                const productId = parseInt(card.dataset.id);
                showProductDetails(productId);
            }
        });
    });
}

// ==================== SHOW PRODUCT DETAILS ====================
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !productDetail || !productModal) return;

    const currentLang = localStorage.getItem('language') || 'am';
    const isEnglish = currentLang === 'en';

    productDetail.innerHTML = `
        <div class="product-detail-image">
            <img src="${product.image}" alt="${product.nameEn}" 
                 onerror="this.src='https://via.placeholder.com/500x400/078930/ffffff?text=Ethiopian+Clothing'">
        </div>
        <h2>${isEnglish ? product.nameEn : product.nameAm}</h2>
        <div class="product-detail-rating">
            ${generateStars(product.rating)} (${product.rating.toFixed(1)})
        </div>
        <p class="product-detail-description">${isEnglish ? product.descriptionEn : product.descriptionAm}</p>
        
        <div class="product-detail-info">
            <div class="info-row">
                <span class="info-label">${isEnglish ? 'Price:' : 'ዋጋ:'}</span>
                <span class="info-value price">${product.price} ${isEnglish ? 'ETB' : 'ብር'}</span>
            </div>
            <div class="info-row">
                <span class="info-label">${isEnglish ? 'Location:' : 'አድራሻ:'}</span>
                <span class="info-value">${product.location}</span>
            </div>
            <div class="info-row">
                <span class="info-label">${isEnglish ? 'Shipping:' : 'ማጓጓዣ:'}</span>
                <span class="info-value">${product.shipping} ${isEnglish ? 'ETB' : 'ብር'}</span>
            </div>
            <div class="info-row">
                <span class="info-label">${isEnglish ? 'Delivery:' : 'መድረሻ:'}</span>
                <span class="info-value">${isEnglish ? product.deliveryDays.replace('ቀናት', 'days') : product.deliveryDays}</span>
            </div>
            <div class="info-row">
                <span class="info-label">${isEnglish ? 'Seller:' : 'ሻጭ:'}</span>
                <span class="info-value">${product.seller}</span>
            </div>
        </div>
        
        <div class="product-detail-actions">
            <button class="add-to-cart-detail glass-btn" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i>
                ${isEnglish ? 'Add to Cart' : 'ወደ ጋሪ ጨምር'}
            </button>
            <button class="buy-now glass-btn" onclick="buyNow(${product.id})">
                <i class="fas fa-bolt"></i>
                ${isEnglish ? 'Buy Now' : 'አሁን ግዛ'}
            </button>
        </div>
    `;

    productModal.style.display = 'flex';
}

// ==================== CLOSE MODAL ====================
if (closeProductModal) {
    closeProductModal.addEventListener('click', () => {
        if (productModal) productModal.style.display = 'none';
    });
}

if (productModal) {
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
}

// ==================== ADD TO CART ====================
window.addToCart = function (productId, event) {
    if (event) {
        event.stopPropagation();
    }

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            id: product.id,
            nameAm: product.nameAm,
            nameEn: product.nameEn,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();

    const currentLang = localStorage.getItem('language') || 'am';
    showToast(currentLang === 'en' ? 'Item added to cart!' : 'ምርት ወደ ጋሪ ተጨምሯል!', 'success');

    // Button animation
    if (event) {
        const btn = event.target.closest('.add-to-cart');
        if (btn) {
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = 'var(--ethiopian-green)';

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
            }, 1000);
        }
    }
};

// ==================== BUY NOW ====================
window.buyNow = function (productId) {
    addToCart(productId);
    setTimeout(() => {
        window.location.href = 'cart.html';
    }, 500);
};

// ==================== UPDATE CART BADGE ====================
function updateCartBadge() {
    if (cartBadge) {
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// ==================== UPDATE NOTIFICATION BADGE ====================
function updateNotifBadge() {
    if (notifBadge) {
        const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
        const unreadCount = notifications.filter(n => !n.read).length;
        notifBadge.textContent = unreadCount;
        notifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

// ==================== CATEGORY FILTER ====================
if (categoryCards.length > 0) {
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            categoryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentCategory = card.dataset.category;
            renderProducts();
        });
    });
}

// ==================== SEARCH FILTER ====================
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        renderProducts();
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
renderProducts();
updateCartBadge();
updateNotifBadge();

// ==================== CHECK LOGIN ====================
if (!localStorage.getItem('isLoggedIn') && window.location.pathname.includes('shop.html')) {
    window.location.href = 'index.html';
}

// ==================== EXPORT FOR GLOBAL USE ====================
window.addToCart = addToCart;
window.buyNow = buyNow;

// ==================== WISHLIST FEATURE (#2) ====================
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Add to wishlist
window.addToWishlist = function (productId, event) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const exists = wishlist.some(item => item.id === productId);
    if (exists) {
        wishlist = wishlist.filter(item => item.id !== productId);
        showToast('Removed from wishlist', 'info');
    } else {
        wishlist.push({
            id: product.id,
            nameAm: product.nameAm,
            nameEn: product.nameEn,
            price: product.price,
            image: product.image
        });
        showToast('Added to wishlist!', 'success');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
};

// Update wishlist badge
function updateWishlistBadge() {
    const wishlistBadge = document.getElementById('wishlistBadge');
    if (wishlistBadge) {
        wishlistBadge.textContent = wishlist.length;
        wishlistBadge.style.display = wishlist.length > 0 ? 'flex' : 'none';
    }
}

// ==================== CUSTOMER REVIEWS & RATINGS (#3) ====================
let reviews = JSON.parse(localStorage.getItem('reviews')) || {};

// Add review
window.addReview = function (productId, rating, comment) {
    const userData = JSON.parse(localStorage.getItem('userData')) || { name: 'Guest' };

    if (!reviews[productId]) {
        reviews[productId] = [];
    }

    reviews[productId].unshift({
        id: Date.now(),
        userId: userData.name,
        rating: rating,
        comment: comment,
        date: new Date().toISOString(),
        verified: true
    });

    localStorage.setItem('reviews', JSON.stringify(reviews));
    showToast('Review added!', 'success');
    renderReviews(productId);
};

// Calculate average rating
function getAverageRating(productId) {
    if (!reviews[productId] || reviews[productId].length === 0) return 0;
    const sum = reviews[productId].reduce((acc, rev) => acc + rev.rating, 0);
    return sum / reviews[productId].length;
}

// Render reviews modal
function showReviewsModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'reviewsModal';
    modal.innerHTML = `
        <div class="modal-content glass reviews-modal">
            <button class="modal-close" onclick="closeReviewsModal()">
                <i class="fas fa-times"></i>
            </button>
            <h2>${localStorage.getItem('language') === 'en' ? product.nameEn : product.nameAm}</h2>
            <div class="reviews-container" id="reviewsContainer"></div>
            <div class="add-review-section">
                <h3>${localStorage.getItem('language') === 'en' ? 'Write a Review' : 'አስተያየት ይስጡ'}</h3>
                <div class="rating-input">
                    ${[1, 2, 3, 4, 5].map(star => `
                        <i class="far fa-star" data-rating="${star}" onclick="selectRating(${star})"></i>
                    `).join('')}
                </div>
                <textarea id="reviewComment" placeholder="${localStorage.getItem('language') === 'en' ? 'Share your experience...' : 'ልምድዎን ያካፍሉ...'}"></textarea>
                <button onclick="addReview(${productId}, selectedRating, document.getElementById('reviewComment').value)" class="glass-btn">Submit Review</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    renderReviews(productId);
}

let selectedRating = 0;
window.selectRating = function (rating) {
    selectedRating = rating;
    document.querySelectorAll('.rating-input i').forEach((star, index) => {
        if (index < rating) {
            star.className = 'fas fa-star';
        } else {
            star.className = 'far fa-star';
        }
    });
};

function renderReviews(productId) {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;

    const productReviews = reviews[productId] || [];
    const avgRating = getAverageRating(productId);
    const currentLang = localStorage.getItem('language') || 'am';

    container.innerHTML = `
        <div class="reviews-summary">
            <div class="avg-rating">
                <div class="rating-stars">${generateStars(avgRating)}</div>
                <span>${avgRating.toFixed(1)} / 5.0</span>
                <span>(${productReviews.length} reviews)</span>
            </div>
        </div>
        <div class="reviews-list">
            ${productReviews.map(review => `
                <div class="review-item">
                    <div class="review-header">
                        <strong>${review.userId}</strong>
                        <div class="review-stars">${generateStars(review.rating)}</div>
                        <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
                    </div>
                    <p class="review-comment">${review.comment}</p>
                    ${review.verified ? '<span class="verified-badge">✓ Verified Purchase</span>' : ''}
                </div>
            `).join('')}
        </div>
    `;
}

window.closeReviewsModal = function () {
    const modal = document.getElementById('reviewsModal');
    if (modal) modal.remove();
};

// ==================== LIVE CHAT SUPPORT (#4) ====================
function initChatWidget() {
    const chatWidget = document.createElement('div');
    chatWidget.className = 'chat-widget';
    chatWidget.innerHTML = `
        <div class="chat-button" onclick="toggleChat()">
            <i class="fas fa-comment-dots"></i>
            <span class="chat-badge">1</span>
        </div>
        <div class="chat-container" id="chatContainer" style="display: none;">
            <div class="chat-header">
                <h3>💬 Customer Support</h3>
                <button onclick="toggleChat()"><i class="fas fa-times"></i></button>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="message support">
                    <span class="message-time">${new Date().toLocaleTimeString()}</span>
                    <p>${localStorage.getItem('language') === 'en' ? 'Welcome! How can we help you today?' : 'እንኳን ደህና መጡ! እንዴት ልንረዳዎ እንችላለን?'}</p>
                </div>
            </div>
            <div class="chat-input">
                <input type="text" id="chatInput" placeholder="${localStorage.getItem('language') === 'en' ? 'Type your message...' : 'መልዕክት ይጻፉ...'}" onkeypress="sendChatMessage(event)">
                <button onclick="sendChatMessage()"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    document.body.appendChild(chatWidget);
}

window.toggleChat = function () {
    const container = document.getElementById('chatContainer');
    if (container) {
        container.style.display = container.style.display === 'none' ? 'flex' : 'none';
    }
};

window.sendChatMessage = function (event) {
    if (event && event.key !== 'Enter') return;

    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    const messagesContainer = document.getElementById('chatMessages');
    const currentLang = localStorage.getItem('language') || 'am';

    // Add user message
    messagesContainer.innerHTML += `
        <div class="message user">
            <span class="message-time">${new Date().toLocaleTimeString()}</span>
            <p>${message}</p>
        </div>
    `;

    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Auto response
    setTimeout(() => {
        let response = currentLang === 'en'
            ? 'Thank you for your message! Our team will get back to you shortly.'
            : 'መልዕክትዎ ደርሶናል! በቅርቡ እንመልሳለን።';

        if (message.toLowerCase().includes('order')) {
            response = currentLang === 'en'
                ? 'Please provide your order number and I\'ll help you track it!'
                : 'እባክዎ የትዕዛዝ ቁጥርዎን ይስጡን!';
        } else if (message.toLowerCase().includes('delivery')) {
            response = currentLang === 'en'
                ? 'Delivery takes 3-7 business days within Addis Ababa.'
                : 'በአዲስ አበባ ውስጥ ማድረስ 3-7 የስራ ቀናት ይወስዳል።';
        }

        messagesContainer.innerHTML += `
            <div class="message support">
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
                <p>${response}</p>
            </div>
        `;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
};

// ==================== RECENTLY VIEWED PRODUCTS (#39) ====================
let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];

function addToRecentlyViewed(product) {
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(p => p.id !== product.id);
    // Add to front
    recentlyViewed.unshift({
        id: product.id,
        nameAm: product.nameAm,
        nameEn: product.nameEn,
        price: product.price,
        image: product.image
    });
    // Keep only last 10
    recentlyViewed = recentlyViewed.slice(0, 10);
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
}

// Render recently viewed section
function renderRecentlyViewed() {
    if (recentlyViewed.length === 0) return;

    const container = document.getElementById('recentlyViewedSection');
    if (!container) return;

    const currentLang = localStorage.getItem('language') || 'am';
    container.innerHTML = `
        <div class="recently-viewed">
            <h3>${currentLang === 'en' ? 'Recently Viewed' : 'በቅርብ የተመለከቷቸው'}</h3>
            <div class="recently-viewed-grid">
                ${recentlyViewed.map(product => `
                    <div class="recently-viewed-card" onclick="window.location.href='shop.html'">
                        <img src="${product.image}" alt="${product.nameEn}">
                        <p>${currentLang === 'en' ? product.nameEn : product.nameAm}</p>
                        <span>${product.price} ETB</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    container.style.display = 'block';
}

// ==================== STOCK AVAILABILITY BADGE (#42) ====================
// Add stock data for products
const stockData = {};
products.forEach(product => {
    stockData[product.id] = {
        available: Math.floor(Math.random() * 50) + 1,
        lowStock: Math.floor(Math.random() * 5) + 1
    };
});

function getStockBadge(productId) {
    const stock = stockData[productId];
    if (!stock) return '<span class="stock-badge in-stock">In Stock ✓</span>';

    if (stock.available === 0) {
        return '<span class="stock-badge out-of-stock">Out of Stock ✗</span>';
    } else if (stock.available <= stock.lowStock) {
        return `<span class="stock-badge low-stock">Only ${stock.available} left!</span>`;
    } else {
        return '<span class="stock-badge in-stock">In Stock ✓</span>';
    }
}

// ==================== ETHIOPIAN HOLIDAYS COUNTDOWN (#50) ====================
const ethiopianHolidays = {
    'Meskel': '2024-09-27',
    'Timket': '2024-01-19',
    'Fasika (Easter)': '2024-05-05',
    'Enkutatash (New Year)': '2024-09-11',
    'Lidet (Christmas)': '2024-01-07',
    'Kiddus Yohannes': '2024-09-11'
};

function updateHolidayCountdown() {
    const now = new Date();
    let nextHoliday = null;
    let nextDate = null;

    for (const [holiday, dateStr] of Object.entries(ethiopianHolidays)) {
        const holidayDate = new Date(dateStr);
        if (holidayDate > now) {
            if (!nextDate || holidayDate < nextDate) {
                nextDate = holidayDate;
                nextHoliday = holiday;
            }
        }
    }

    if (nextDate && nextHoliday) {
        const diffTime = nextDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        const countdownElement = document.getElementById('holidayCountdown');
        if (countdownElement) {
            const currentLang = localStorage.getItem('language') || 'am';
            countdownElement.innerHTML = `
                <div class="holiday-banner">
                    <i class="fas fa-calendar-alt"></i>
                    <div class="holiday-info">
                        <strong>${currentLang === 'en' ? nextHoliday : getAmharicHoliday(nextHoliday)}</strong>
                        <span>${currentLang === 'en' ? `${diffDays} days away!` : `${diffDays} ቀን ቀርቷል!`}</span>
                    </div>
                    <a href="shop.html" class="shop-now-btn">${currentLang === 'en' ? 'Shop Now' : 'አሁን ግዛ'}</a>
                </div>
            `;
        }
    }
}

function getAmharicHoliday(holiday) {
    const holidays = {
        'Meskel': 'መስቀል',
        'Timket': 'ጥምቀት',
        'Fasika (Easter)': 'ፋሲካ',
        'Enkutatash (New Year)': 'እንቁጣጣሽ',
        'Lidet (Christmas)': 'ልደት',
        'Kiddus Yohannes': 'ቅዱስ ዮሐንስ'
    };
    return holidays[holiday] || holiday;
}

// ==================== BUNDLE DEALS (#26) ====================
const bundleDeals = [
    {
        id: 'bundle1',
        nameAm: 'ሙሉ ሠርግ ፓኬጅ',
        nameEn: 'Complete Wedding Package',
        products: [1, 2, 6, 7, 8, 9, 66, 67],
        originalPrice: 35000,
        bundlePrice: 29999,
        descriptionAm: 'ሙሉ የሠርግ አልባሳት ለሙሽራ እና ሙሽራይቱ',
        descriptionEn: 'Complete wedding outfits for bride and groom',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400'
    },
    {
        id: 'bundle2',
        nameAm: 'ቤተሰብ ፓኬጅ',
        nameEn: 'Family Package',
        products: [4, 5, 16, 17, 18],
        originalPrice: 8500,
        bundlePrice: 6999,
        descriptionAm: 'ለቤተሰብ ሁሉ የሚሆኑ ነጠላዎች',
        descriptionEn: 'Netela scarves for the whole family',
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400'
    },
    {
        id: 'bundle3',
        nameAm: 'ባህላዊ ጫማ ፓኬጅ',
        nameEn: 'Traditional Shoes Package',
        products: [7, 8, 9, 41, 42, 43, 51, 52, 53],
        originalPrice: 12500,
        bundlePrice: 9999,
        descriptionAm: 'ለወንዶች እና ሴቶች ባህላዊ ጫማዎች',
        descriptionEn: 'Traditional shoes for men and women',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'
    }
];

function renderBundles() {
    const container = document.getElementById('bundleDealsSection');
    if (!container) return;

    const currentLang = localStorage.getItem('language') || 'am';
    const isEnglish = currentLang === 'en';

    container.innerHTML = `
        <div class="bundle-deals">
            <h2>${isEnglish ? '🔥 Bundle Deals' : '🔥 የጥቅል ቅናሾች'}</h2>
            <div class="bundle-grid">
                ${bundleDeals.map(bundle => `
                    <div class="bundle-card glass">
                        <div class="bundle-badge">${isEnglish ? 'Save ' + (bundle.originalPrice - bundle.bundlePrice).toFixed(0) + ' ETB' : (bundle.originalPrice - bundle.bundlePrice).toFixed(0) + ' ብር ይቆጥቡ'}</div>
                        <img src="${bundle.image}" alt="${isEnglish ? bundle.nameEn : bundle.nameAm}">
                        <h3>${isEnglish ? bundle.nameEn : bundle.nameAm}</h3>
                        <p>${isEnglish ? bundle.descriptionEn : bundle.descriptionAm}</p>
                        <div class="bundle-price">
                            <span class="original-price">${bundle.originalPrice} ETB</span>
                            <span class="bundle-price-value">${bundle.bundlePrice} ETB</span>
                        </div>
                        <button onclick="addBundleToCart('${bundle.id}')" class="glass-btn">
                            <i class="fas fa-shopping-cart"></i>
                            ${isEnglish ? 'Buy Bundle' : 'ጥቅሉን ግዛ'}
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

window.addBundleToCart = function (bundleId) {
    const bundle = bundleDeals.find(b => b.id === bundleId);
    if (!bundle) return;

    bundle.products.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (product) {
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity = (existingItem.quantity || 1) + 1;
            } else {
                cart.push({
                    id: product.id,
                    nameAm: product.nameAm,
                    nameEn: product.nameEn,
                    price: bundle.bundlePrice / bundle.products.length,
                    quantity: 1,
                    image: product.image
                });
            }
        }
    });

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();

    const currentLang = localStorage.getItem('language') || 'am';
    showToast(currentLang === 'en' ? 'Bundle added to cart!' : 'ጥቅሉ ወደ ጋሪ ተጨምሯል!', 'success');
};

// ==================== LOYALTY POINTS PROGRAM (#23) ====================
let loyaltyPoints = parseInt(localStorage.getItem('loyaltyPoints')) || 0;

function addLoyaltyPoints(amount) {
    // 1 point per 10 ETB spent
    const pointsEarned = Math.floor(amount / 10);
    loyaltyPoints += pointsEarned;
    localStorage.setItem('loyaltyPoints', loyaltyPoints);

    // Show points earned notification
    const currentLang = localStorage.getItem('language') || 'am';
    showToast(currentLang === 'en' ? `You earned ${pointsEarned} loyalty points!` : `${pointsEarned} የታማኝነት ነጥብ አግኝተዋል!`, 'success');

    updateLoyaltyDisplay();
}

function redeemPoints(discountAmount) {
    const pointsNeeded = discountAmount * 10; // 10 points = 1 ETB discount
    if (loyaltyPoints >= pointsNeeded) {
        loyaltyPoints -= pointsNeeded;
        localStorage.setItem('loyaltyPoints', loyaltyPoints);
        currentDiscount = discountAmount / subtotal;
        updateLoyaltyDisplay();
        return true;
    }
    return false;
}

function updateLoyaltyDisplay() {
    const loyaltyDisplay = document.getElementById('loyaltyPointsDisplay');
    if (loyaltyDisplay) {
        const currentLang = localStorage.getItem('language') || 'am';
        loyaltyDisplay.innerHTML = `
            <div class="loyalty-card glass">
                <i class="fas fa-star"></i>
                <div class="loyalty-info">
                    <strong>${currentLang === 'en' ? 'Loyalty Points' : 'የታማኝነት ነጥብ'}</strong>
                    <span>${loyaltyPoints} ${currentLang === 'en' ? 'points' : 'ነጥብ'}</span>
                </div>
                <button onclick="showRedeemModal()" class="redeem-btn">${currentLang === 'en' ? 'Redeem' : 'ተጠቀም'}</button>
            </div>
        `;
    }
}

function showRedeemModal() {
    const currentLang = localStorage.getItem('language') || 'am';
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content glass">
            <h3>${currentLang === 'en' ? 'Redeem Points' : 'ነጥቦችን ተጠቀም'}</h3>
            <p>${currentLang === 'en' ? 'You have' : 'አለዎት'} ${loyaltyPoints} ${currentLang === 'en' ? 'points' : 'ነጥብ'}</p>
            <p>${currentLang === 'en' ? '10 points = 1 ETB discount' : '10 ነጥብ = 1 ብር ቅናሽ'}</p>
            <input type="number" id="redeemAmount" placeholder="${currentLang === 'en' ? 'Enter amount to redeem (ETB)' : 'የሚፈልጉትን ገንዘብ ያስገቡ (ብር)'}">
            <div class="modal-actions">
                <button onclick="applyPointsRedeem()" class="glass-btn">${currentLang === 'en' ? 'Redeem' : 'ተጠቀም'}</button>
                <button onclick="closeModal()" class="cancel-btn">${currentLang === 'en' ? 'Cancel' : 'ዝጋ'}</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'flex';
}

function applyPointsRedeem() {
    const amount = parseInt(document.getElementById('redeemAmount')?.value);
    if (amount && redeemPoints(amount)) {
        showToast('Points redeemed successfully!', 'success');
        closeModal();
    } else {
        showToast('Not enough points!', 'error');
    }
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.remove());
}

// ==================== DELIVERY TRACKING (#21) ====================
let orders = JSON.parse(localStorage.getItem('orders')) || [];

function updateDeliveryTracking(orderNumber, status) {
    const order = orders.find(o => o.orderNumber === orderNumber);
    if (order) {
        order.status = status;
        order.lastUpdate = new Date().toISOString();
        localStorage.setItem('orders', JSON.stringify(orders));
    }
}

function renderDeliveryTracking() {
    const container = document.getElementById('deliveryTracking');
    if (!container) return;

    const currentLang = localStorage.getItem('language') || 'am';
    const activeOrders = orders.filter(o => o.status !== 'delivered');

    container.innerHTML = `
        <div class="delivery-tracking">
            <h3>${currentLang === 'en' ? '📦 Track Your Orders' : '📦 ትዕዛዞችዎን ይከታተሉ'}</h3>
            ${activeOrders.map(order => `
                <div class="tracking-card glass">
                    <div class="tracking-header">
                        <strong>${currentLang === 'en' ? 'Order' : 'ትዕዛዝ'}: ${order.orderNumber}</strong>
                        <span class="tracking-status status-${order.status || 'pending'}">${currentLang === 'en' ? order.status || 'Pending' : getAmharicStatus(order.status)}</span>
                    </div>
                    <div class="tracking-progress">
                        <div class="progress-step ${order.status === 'pending' ? 'active' : 'completed'}">
                            <i class="fas fa-check-circle"></i>
                            <span>${currentLang === 'en' ? 'Ordered' : 'ትዕዛዝ ተላከ'}</span>
                        </div>
                        <div class="progress-step ${order.status === 'processing' ? 'active' : order.status === 'pending' ? '' : 'completed'}">
                            <i class="fas fa-cog"></i>
                            <span>${currentLang === 'en' ? 'Processing' : 'በሂደት ላይ'}</span>
                        </div>
                        <div class="progress-step ${order.status === 'shipped' ? 'active' : order.status === 'delivered' ? 'completed' : ''}">
                            <i class="fas fa-truck"></i>
                            <span>${currentLang === 'en' ? 'Shipped' : 'ተልኳል'}</span>
                        </div>
                        <div class="progress-step ${order.status === 'delivered' ? 'completed' : ''}">
                            <i class="fas fa-home"></i>
                            <span>${currentLang === 'en' ? 'Delivered' : 'ደርሷል'}</span>
                        </div>
                    </div>
                    <p class="tracking-estimate">
                        ${currentLang === 'en' ? 'Estimated delivery:' : 'የሚገመት መድረሻ:'}
                        ${order.estimatedDelivery || '3-7 business days'}
                    </p>
                </div>
            `).join('')}
        </div>
    `;
}

function getAmharicStatus(status) {
    const statuses = {
        'pending': 'በመጠባበቅ ላይ',
        'processing': 'በሂደት ላይ',
        'shipped': 'ተልኳል',
        'out-for-delivery': 'ለማድረስ ተዘጋጅቷል',
        'delivered': 'ደርሷል'
    };
    return statuses[status] || status;
}

// ==================== UPDATE EXISTING FUNCTIONS ====================
// Modify existing addToCart to add loyalty points on purchase
const originalAddToCart = window.addToCart;
window.addToCart = function (productId, event) {
    originalAddToCart(productId, event);
    // Add to recently viewed when clicked from product card
    const product = products.find(p => p.id === productId);
    if (product) addToRecentlyViewed(product);
};

// Modify checkout to add loyalty points
const originalCheckout = window.checkoutBtn?.click;
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
        addLoyaltyPoints(subtotal);
    });
}

// ==================== INITIALIZE ALL FEATURES ====================
document.addEventListener('DOMContentLoaded', () => {
    // Add wishlist badge to navbar
    const navIcons = document.querySelector('.nav-icons');
    if (navIcons && !document.getElementById('wishlistBadge')) {
        const wishlistIcon = document.createElement('a');
        wishlistIcon.href = 'wishlist.html';
        wishlistIcon.className = 'nav-icon';
        wishlistIcon.innerHTML = `
            <i class="fas fa-heart"></i>
            <span>Wishlist</span>
            <span class="cart-badge" id="wishlistBadge">${wishlist.length}</span>
        `;
        navIcons.insertBefore(wishlistIcon, navIcons.children[1]);
    }

    // Add recently viewed section to shop page
    const productsSection = document.querySelector('.products-section');
    if (productsSection && !document.getElementById('recentlyViewedSection')) {
        const recentlyDiv = document.createElement('div');
        recentlyDiv.id = 'recentlyViewedSection';
        productsSection.insertAdjacentElement('afterend', recentlyDiv);
        renderRecentlyViewed();
    }

    // Add bundle deals section
    const categories = document.querySelector('.categories');
    if (categories && !document.getElementById('bundleDealsSection')) {
        const bundleDiv = document.createElement('div');
        bundleDiv.id = 'bundleDealsSection';
        categories.insertAdjacentElement('afterend', bundleDiv);
        renderBundles();
    }

    // Add holiday countdown
    const hero = document.querySelector('.hero-section');
    if (hero && !document.getElementById('holidayCountdown')) {
        const holidayDiv = document.createElement('div');
        holidayDiv.id = 'holidayCountdown';
        hero.insertAdjacentElement('afterend', holidayDiv);
        updateHolidayCountdown();
        setInterval(updateHolidayCountdown, 3600000); // Update every hour
    }

    // Add loyalty points display to account page
    const accountContainer = document.querySelector('.account-container');
    if (accountContainer && !document.getElementById('loyaltyPointsDisplay')) {
        const loyaltyDiv = document.createElement('div');
        loyaltyDiv.id = 'loyaltyPointsDisplay';
        loyaltyDiv.className = 'loyalty-section';
        accountContainer.insertBefore(loyaltyDiv, accountContainer.firstChild);
        updateLoyaltyDisplay();
    }

    // Add delivery tracking to account page
    const accountGrid = document.querySelector('.account-grid');
    if (accountGrid && !document.getElementById('deliveryTracking')) {
        const trackingDiv = document.createElement('div');
        trackingDiv.id = 'deliveryTracking';
        trackingDiv.className = 'tracking-section';
        accountGrid.parentNode.insertBefore(trackingDiv, accountGrid);
        renderDeliveryTracking();
    }

    // Initialize chat widget
    initChatWidget();

    // Add reviews button to product cards
    updateProductCardsForReviews();
});

function updateProductCardsForReviews() {
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            const footer = card.querySelector('.product-footer');
            if (footer && !card.querySelector('.review-btn')) {
                const reviewBtn = document.createElement('button');
                reviewBtn.className = 'review-btn';
                reviewBtn.innerHTML = '<i class="fas fa-star"></i>';
                reviewBtn.onclick = (e) => {
                    e.stopPropagation();
                    const productId = parseInt(card.dataset.id);
                    showReviewsModal(productId);
                };
                footer.appendChild(reviewBtn);
            }

            // Add stock badge
            const productId = parseInt(card.dataset.id);
            const productImage = card.querySelector('.product-image');
            if (productImage && !card.querySelector('.stock-badge')) {
                const badge = document.createElement('div');
                badge.className = 'stock-badge';
                badge.innerHTML = getStockBadge(productId);
                productImage.appendChild(badge);
            }
        });
    }, 100);
}