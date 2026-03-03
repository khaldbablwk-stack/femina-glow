/**
 * femina glow - Natural Beauty Store
 * Pure JavaScript Implementation
 */

// ============================================
// Products Data with Mauritanian Ouguiya (MRU) prices
// ============================================
const products = [
    // Skincare
    {
        id: 1,
        nameAr: 'سيروم فيتامين C المفتح',
        descriptionAr: 'سيروم مضاد للأكسدة يفتح البشرة ويقلل البقع الداكنة',
        price: 13500,
        originalPrice: 16500,
        image: 'images/products/vitamin-c-serum.jpg',
        category: 'skincare',
        rating: 4.8,
        reviews: 324,
        badge: 'Bestseller',
        skinType: ['all', 'dull', 'aging'],
        isBestseller: true,
    },
    {
        id: 2,
        nameAr: 'كريم ترطيب الوجه',
        descriptionAr: 'كريم مرطب عميق بحمض الهيالورونيك لترطيب 24 ساعة',
        price: 11400,
        image: 'images/products/hydrating-cream.jpg',
        category: 'skincare',
        rating: 4.7,
        reviews: 256,
        skinType: ['dry', 'normal', 'combination'],
    },
    {
        id: 3,
        nameAr: 'رغوة تنظيف لطيفة',
        descriptionAr: 'رغوة تنظيف ناعمة تزيل الشوائب دون جفاف البشرة',
        price: 8400,
        image: 'images/products/cleansing-foam.jpg',
        category: 'skincare',
        rating: 4.6,
        reviews: 189,
        badge: 'New',
        skinType: ['all', 'sensitive'],
        isNew: true,
    },
    {
        id: 4,
        nameAr: 'مقشر الوجه التقشيري',
        descriptionAr: 'مقشر ناعم بحبيبات طبيعية لبشرة ناعمة ومشرقة',
        price: 9600,
        image: 'images/products/face-scrub.jpg',
        category: 'skincare',
        rating: 4.5,
        reviews: 142,
        skinType: ['normal', 'combination', 'oily'],
    },
    {
        id: 5,
        nameAr: 'كريم مكافحة التجاعيد للعين',
        descriptionAr: 'كريم غني للعين يقلل الخطوط الدقيقة والهالات السوداء',
        price: 15600,
        image: 'images/products/eye-cream.jpg',
        category: 'skincare',
        rating: 4.9,
        reviews: 198,
        skinType: ['all', 'aging'],
    },
    // Bodycare
    {
        id: 6,
        nameAr: 'زبدة الجسم المغذية',
        descriptionAr: 'زبدة جسم فاخرة بزبدة الشيا وزيت جوز الهند',
        price: 12600,
        image: 'images/products/body-butter.jpg',
        category: 'bodycare',
        rating: 4.8,
        reviews: 267,
        badge: 'Bestseller',
        skinType: ['dry', 'normal'],
        isBestseller: true,
    },
    {
        id: 7,
        nameAr: 'غسول الجسم المنعش',
        descriptionAr: 'غسول جسم منعش بزيوت عطرية طبيعية',
        price: 7200,
        image: 'images/products/body-wash.jpg',
        category: 'bodycare',
        rating: 4.6,
        reviews: 156,
        skinType: ['all'],
    },
    {
        id: 8,
        nameAr: 'مقشر الجسم التقشيري',
        descriptionAr: 'مقشر جسم بالسكر مع القهوة وجوز الهند لبشرة ناعمة',
        price: 10500,
        originalPrice: 12600,
        image: 'images/products/body-scrub.jpg',
        category: 'bodycare',
        rating: 4.7,
        reviews: 203,
        skinType: ['all', 'dry'],
    },
    {
        id: 9,
        nameAr: 'مجموعة كريم اليدين',
        descriptionAr: 'مجموعة من 3 كريمات يدين بروائح طبيعية مختلفة',
        price: 8700,
        image: 'images/products/hand-cream.jpg',
        category: 'bodycare',
        rating: 4.5,
        reviews: 134,
        badge: 'New',
        skinType: ['all'],
        isNew: true,
    },
    // Perfumes
    {
        id: 10,
        nameAr: 'عطر حديقة الورد',
        descriptionAr: 'عطر طبيعي بزيت الورد العطري النقي',
        price: 20400,
        image: 'images/products/rose-perfume.jpg',
        category: 'perfumes',
        rating: 4.9,
        reviews: 312,
        badge: 'Bestseller',
        isBestseller: true,
    },
    {
        id: 11,
        nameAr: 'أحلام الخزامى',
        descriptionAr: 'عطر الخزامى المهدئ للاسترخاء والهدوء',
        price: 17400,
        image: 'images/products/lavender-perfume.jpg',
        category: 'perfumes',
        rating: 4.7,
        reviews: 178,
    },
    {
        id: 12,
        nameAr: 'الحموض المنعش',
        descriptionAr: 'مزيج الحمضيات المنشط بالبرتقال والجريب فروت',
        price: 15600,
        image: 'images/products/citrus-perfume.jpg',
        category: 'perfumes',
        rating: 4.6,
        reviews: 145,
    },
    // Serums & Oils
    {
        id: 13,
        nameAr: 'زيت الأرجان النقي',
        descriptionAr: 'زيت أرجان مغربي نقي 100% للشعر والبشرة',
        price: 14400,
        image: 'images/products/argan-oil.jpg',
        category: 'serums',
        rating: 4.8,
        reviews: 289,
        badge: 'Bestseller',
        skinType: ['all', 'dry', 'aging'],
        isBestseller: true,
    },
    {
        id: 14,
        nameAr: 'زيت بذور الورد البرية',
        descriptionAr: 'زيت الورد البري المعصور على البارد لتجديد البشرة',
        price: 13200,
        image: 'images/products/rosehip-oil.jpg',
        category: 'serums',
        rating: 4.7,
        reviews: 234,
        skinType: ['all', 'aging', 'dull'],
    },
    {
        id: 15,
        nameAr: 'سيروم حمض الهيالورونيك',
        descriptionAr: 'سيروم ترطيب مكثف لبشرة نضرة وشابة',
        price: 16800,
        originalPrice: 19500,
        image: 'images/products/hyaluronic-serum.jpg',
        category: 'serums',
        rating: 4.9,
        reviews: 356,
        badge: 'New',
        skinType: ['all', 'dry', 'aging'],
        isNew: true,
    },
    {
        id: 16,
        nameAr: 'زيت شجرة الشاي',
        descriptionAr: 'زيت شجرة الشاي النقي للبشرة المعرضة للشوائب',
        price: 9600,
        image: 'images/products/tea-tree-oil.jpg',
        category: 'serums',
        rating: 4.6,
        reviews: 198,
        skinType: ['oily', 'combination', 'acne-prone'],
    },
    // Bundles
    {
        id: 17,
        nameAr: 'مجموعة البداية المشرقة',
        descriptionAr: 'مجموعة روتين العناية الكاملة مع 4 منتجات أساسية',
        price: 36000,
        originalPrice: 45000,
        image: 'images/products/glow-kit.jpg',
        category: 'bundles',
        rating: 4.9,
        reviews: 412,
        badge: 'Best Value',
        isBestseller: true,
    },
    {
        id: 18,
        nameAr: 'مجموعة السبا المنزلي',
        descriptionAr: 'تجربة سبا فاخرة مع أساسيات العناية بالجسم',
        price: 28500,
        image: 'images/products/spa-set.jpg',
        category: 'bundles',
        rating: 4.8,
        reviews: 267,
    },
    {
        id: 19,
        nameAr: 'صندوق الجمال الطبيعي',
        descriptionAr: 'مجموعة مختارة من أفضل منتجاتنا الطبيعية',
        price: 43500,
        originalPrice: 54000,
        image: 'images/products/beauty-box.jpg',
        category: 'bundles',
        rating: 4.9,
        reviews: 189,
        badge: 'Limited',
    },
    {
        id: 20,
        nameAr: 'مجموعة مكافحة الشيخوخة',
        descriptionAr: 'منتجات قوية مضادة للشيخوخة لبشرة شابة',
        price: 49500,
        image: 'images/products/anti-aging-set.jpg',
        category: 'bundles',
        rating: 4.7,
        reviews: 156,
    },
];

// Category names in Arabic
const categoryNames = {
    skincare: 'العناية بالبشرة',
    bodycare: 'العناية بالجسم',
    perfumes: 'عطور طبيعية',
    serums: 'سيرومات وزيوت',
    bundles: 'باقات العناية',
};

// Skin type names in Arabic
const skinTypeNames = {
    all: 'جميع أنواع البشرة',
    dry: 'جافة',
    oily: 'دهنية',
    combination: 'مختلطة',
    sensitive: 'حساسة',
    normal: 'عادية',
    aging: 'ناضجة',
    dull: 'باهتة',
    'acne-prone': 'معرضة لحب الشباب',
};

// WhatsApp number for orders
const WHATSAPP_NUMBER = '+222XXXXXXXXX';

// ============================================
// State Management
// ============================================
let cart = JSON.parse(localStorage.getItem('femina-cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('femina-wishlist')) || [];
let currentFilter = 'all';
let visibleProductsCount = 8;

// ============================================
// Utility Functions
// ============================================

// Format price in Mauritanian Ouguiya
function formatPrice(price) {
    return new Intl.NumberFormat('ar-MR').format(price) + ' أوقية';
}

// Short format for compact display
function formatPriceShort(price) {
    return new Intl.NumberFormat('ar-MR').format(price) + ' أوقية';
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let html = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            html += `<svg class="star filled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
        } else if (i === fullStars && hasHalfStar) {
            html += `<svg class="star filled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
        } else {
            html += `<svg class="star empty" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
        }
    }
    
    return html;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('femina-cart', JSON.stringify(cart));
    updateCartUI();
}

// Save wishlist to localStorage
function saveWishlist() {
    localStorage.setItem('femina-wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

// ============================================
// Cart Functions
// ============================================

// Add to cart
function addToCart(productId, quantity = 1) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id: productId, quantity });
    }
    
    saveCart();
    showToast('success', 'تمت الإضافة إلى السلة', getProductById(productId).nameAr);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

// Update cart quantity
function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            renderCart();
        }
    }
}

// Clear cart
function clearCart() {
    if (confirm('هل أنتِ متأكدة من إفراغ السلة؟')) {
        cart = [];
        saveCart();
        renderCart();
        showToast('info', 'تم إفراغ السلة');
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => {
        const product = getProductById(item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

// Get cart items count
function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Check if product is in cart
function isInCart(productId) {
    return cart.some(item => item.id === productId);
}

// Get cart quantity for product
function getCartQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
}

// ============================================
// Wishlist Functions
// ============================================

// Toggle wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        saveWishlist();
        showToast('info', 'تمت الإزالة من المفضلة');
    } else {
        wishlist.push(productId);
        saveWishlist();
        showToast('success', 'تمت الإضافة إلى المفضلة', getProductById(productId).nameAr);
    }
    
    renderProducts();
    renderWishlist();
}

// Check if product is in wishlist
function isInWishlist(productId) {
    return wishlist.includes(productId);
}

// ============================================
// Product Functions
// ============================================

// Get product by ID
function getProductById(id) {
    return products.find(p => p.id === id);
}

// Filter products
function getFilteredProducts() {
    const skinTypeFilter = document.getElementById('skin-type-filter')?.value || 'all';
    const priceFilter = document.getElementById('price-filter')?.value || 'all';
    const sortFilter = document.getElementById('sort-filter')?.value || 'newest';
    
    let filtered = [...products];
    
    // Category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    // Skin type filter
    if (skinTypeFilter !== 'all') {
        filtered = filtered.filter(p => p.skinType?.includes(skinTypeFilter) || p.skinType?.includes('all'));
    }
    
    // Price filter
    if (priceFilter !== 'all') {
        filtered = filtered.filter(p => {
            switch (priceFilter) {
                case 'under5000': return p.price < 5000;
                case '5000to10000': return p.price >= 5000 && p.price <= 10000;
                case 'over10000': return p.price > 10000;
                default: return true;
            }
        });
    }
    
    // Sort
    filtered.sort((a, b) => {
        switch (sortFilter) {
            case 'price-low': return a.price - b.price;
            case 'price-high': return b.price - a.price;
            case 'rating': return b.rating - a.rating;
            case 'bestseller': return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
            case 'newest': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
            default: return 0;
        }
    });
    
    return filtered;
}

// ============================================
// UI Rendering Functions
// ============================================

// Render products
function renderProducts() {
    const grid = document.getElementById('products-grid');
    const filtered = getFilteredProducts();
    const displayProducts = filtered.slice(0, visibleProductsCount);
    
    document.getElementById('results-count').textContent = filtered.length;
    document.getElementById('load-more-container').style.display = 
        visibleProductsCount < filtered.length ? 'block' : 'none';
    document.getElementById('no-results').style.display = 
        filtered.length === 0 ? 'block' : 'none';
    
    grid.innerHTML = displayProducts.map((product, index) => `
        <div class="product-card" style="animation-delay: ${index * 0.05}s">
            <div class="product-image-wrapper" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.nameAr}" class="product-image" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>` : ''}
                <button class="wishlist-toggle ${isInWishlist(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isInWishlist(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                </button>
                <div class="quick-add">
                    <button class="quick-add-btn ${isInCart(product.id) ? 'added' : ''}" onclick="event.stopPropagation(); quickAddToCart(${product.id}, this)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                        ${isInCart(product.id) ? 'تمت الإضافة' : 'أضيفي للسلة'}
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${categoryNames[product.category]}</p>
                <h3 class="product-name">${product.nameAr}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                ${isInCart(product.id) ? `
                    <div class="in-cart-indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        <span>في السلة (${getCartQuantity(product.id)})</span>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Quick add to cart with feedback
function quickAddToCart(productId, btn) {
    addToCart(productId);
    btn.classList.add('added');
    btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
        تمت الإضافة
    `;
    setTimeout(() => {
        renderProducts();
    }, 1500);
}

// Render cart
function renderCart() {
    const content = document.getElementById('cart-content');
    
    if (cart.length === 0) {
        content.innerHTML = `
            <div class="sidebar-empty">
                <div class="sidebar-empty-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>
                </div>
                <h3>السلة فارغة</h3>
                <p>ابدئي التسوق واكتشفي منتجاتنا الطبيعية</p>
                <button class="btn btn-primary" onclick="toggleCartSidebar()">
                    تصفحي المنتجات
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </button>
            </div>
        `;
        return;
    }
    
    content.innerHTML = cart.map(item => {
        const product = getProductById(item.id);
        if (!product) return '';
        
        return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${product.image}" alt="${product.nameAr}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${product.nameAr}</h4>
                    <p class="cart-item-price">${formatPrice(product.price)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                        <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('') + `
        <div class="cart-footer">
            <button class="clear-cart-btn" onclick="clearCart()">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                إفراغ السلة
            </button>
            <div class="cart-total">
                <span class="cart-total-label">المجموع</span>
                <span class="cart-total-value">${formatPrice(getCartTotal())}</span>
            </div>
            <button class="checkout-btn" onclick="showCheckoutForm()">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                إتمام الطلب عبر واتساب
            </button>
        </div>
    `;
}

// Render wishlist
function renderWishlist() {
    const content = document.getElementById('wishlist-content');
    
    if (wishlist.length === 0) {
        content.innerHTML = `
            <div class="sidebar-empty">
                <div class="sidebar-empty-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                </div>
                <h3>المفضلة فارغة</h3>
                <p>أضيفي منتجاتك المفضلة هنا للوصول إليها بسهولة</p>
                <button class="btn btn-primary" onclick="toggleWishlistSidebar()">
                    تصفحي المنتجات
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </button>
            </div>
        `;
        return;
    }
    
    content.innerHTML = wishlist.map(id => {
        const product = getProductById(id);
        if (!product) return '';
        
        const inCart = isInCart(id);
        
        return `
            <div class="wishlist-item">
                <div class="wishlist-item-image">
                    <img src="${product.image}" alt="${product.nameAr}">
                </div>
                <div class="wishlist-item-details">
                    <p class="wishlist-item-category">${categoryNames[product.category]}</p>
                    <h4 class="wishlist-item-name">${product.nameAr}</h4>
                    <p class="wishlist-item-price">${formatPrice(product.price)}</p>
                    <div class="wishlist-item-actions">
                        <button class="add-to-cart-btn ${inCart ? 'added' : ''}" onclick="addToCartFromWishlist(${id}, this)" ${inCart ? 'disabled' : ''}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                            ${inCart ? 'في السلة' : 'أضيفي للسلة'}
                        </button>
                        <button class="remove-item-btn" onclick="toggleWishlist(${id})">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Add to cart from wishlist
function addToCartFromWishlist(productId, btn) {
    addToCart(productId);
    btn.classList.add('added');
    btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
        تمت الإضافة
    `;
    setTimeout(() => renderWishlist(), 1500);
}

// Show checkout form
function showCheckoutForm() {
    const content = document.getElementById('cart-content');
    
    content.innerHTML = `
        <div class="checkout-form">
            <button class="checkout-back-btn" onclick="renderCart()">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                العودة للسلة
            </button>
            
            <div class="checkout-summary">
                <h4>ملخص الطلب</h4>
                <div class="summary-row">
                    <span>عدد المنتجات:</span>
                    <span>${getCartCount()}</span>
                </div>
                <div class="summary-row total">
                    <span>المجموع:</span>
                    <span>${formatPrice(getCartTotal())}</span>
                </div>
            </div>
            
            <div class="form-group">
                <label>الاسم الكامل *</label>
                <input type="text" id="checkout-name" placeholder="أدخلي اسمك الكامل">
            </div>
            
            <div class="form-group">
                <label>المدينة *</label>
                <input type="text" id="checkout-city" placeholder="أدخلي اسم المدينة">
            </div>
            
            <div class="form-group">
                <label>العنوان التفصيلي *</label>
                <textarea id="checkout-address" rows="3" placeholder="أدخلي العنوان بالتفصيل"></textarea>
            </div>
            
            <div class="form-group">
                <label>رقم الهاتف *</label>
                <input type="tel" id="checkout-phone" placeholder="مثال: 36 XX XX XX">
            </div>
            
            <div class="form-group">
                <label>ملاحظات (اختياري)</label>
                <textarea id="checkout-notes" rows="2" placeholder="أي ملاحظات إضافية..."></textarea>
            </div>
            
            <button class="checkout-btn" onclick="sendWhatsAppOrder()">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                إرسال الطلب عبر واتساب
            </button>
        </div>
    `;
}

// Send WhatsApp order
function sendWhatsAppOrder() {
    const name = document.getElementById('checkout-name').value;
    const city = document.getElementById('checkout-city').value;
    const address = document.getElementById('checkout-address').value;
    const phone = document.getElementById('checkout-phone').value;
    const notes = document.getElementById('checkout-notes').value;
    
    if (!name || !city || !address || !phone) {
        showToast('info', 'يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    let message = `مرحبًا 👋\n`;
    message += `أرغب بطلب المنتجات التالية:\n\n`;
    
    cart.forEach((item, index) => {
        const product = getProductById(item.id);
        message += `${index + 1}- ${product.nameAr}\n`;
        message += `الكمية: ${item.quantity}\n`;
        message += `السعر: ${formatPrice(product.price)}\n\n`;
    });
    
    message += `المجموع الكلي: ${formatPrice(getCartTotal())}\n`;
    message += `─────────────────\n`;
    message += `الاسم: ${name}\n`;
    message += `المدينة: ${city}\n`;
    message += `العنوان: ${address}\n`;
    message += `رقم الهاتف: ${phone}\n`;
    if (notes) {
        message += `ملاحظات: ${notes}\n`;
    }
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
}

// ============================================
// Product Modal - FIXED FOR MOBILE
// ============================================

function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const overlay = document.getElementById('product-modal-overlay');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="product-modal-content">
            <div class="modal-image-section">
                <img src="${product.image}" alt="${product.nameAr}">
            </div>
            <div class="modal-details-section">
                <div class="modal-badges">
                    <span class="modal-badge category">${categoryNames[product.category]}</span>
                    ${product.badge ? `<span class="modal-badge tag">${product.badge}</span>` : ''}
                </div>
                <h2 class="modal-product-name">${product.nameAr}</h2>
                <div class="modal-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-count">(${product.reviews} تقييم)</span>
                </div>
                <div class="modal-price">
                    <span class="modal-current-price">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="modal-original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <p class="modal-description">${product.descriptionAr}</p>
                ${product.skinType ? `
                    <div class="modal-skin-types">
                        <p>مناسب لـ:</p>
                        <div class="skin-type-tags">
                            ${product.skinType.map(type => `<span class="skin-type-tag">${skinTypeNames[type] || type}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}
                <div class="modal-actions">
                    <button class="modal-add-to-cart" onclick="addToCart(${product.id}); closeProductModal(); showToast('success', 'تمت الإضافة إلى السلة', '${product.nameAr}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        أضيفي للسلة
                    </button>
                    <button class="modal-wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id}); this.classList.toggle('active')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${isInWishlist(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    const overlay = document.getElementById('product-modal-overlay');
    
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// UI Update Functions
// ============================================

function updateCartUI() {
    const count = getCartCount();
    document.getElementById('cart-badge').textContent = count;
    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-badge').style.display = count > 0 ? 'flex' : 'none';
}

function updateWishlistUI() {
    const count = wishlist.length;
    document.getElementById('wishlist-badge').textContent = count;
    document.getElementById('wishlist-count-sidebar').textContent = count;
    document.getElementById('wishlist-badge').style.display = count > 0 ? 'flex' : 'none';
}

// ============================================
// Sidebar Toggles
// ============================================

function toggleCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    
    if (sidebar.classList.contains('active')) {
        renderCart();
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function toggleWishlistSidebar() {
    const sidebar = document.getElementById('wishlist-sidebar');
    const overlay = document.getElementById('wishlist-overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    
    if (sidebar.classList.contains('active')) {
        renderWishlist();
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// ============================================
// Filter Functions
// ============================================

function filterProducts(category) {
    currentFilter = category;
    visibleProductsCount = 8;
    
    // Update active states
    document.querySelectorAll('.nav-btn, .filter-btn, .mobile-nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
    
    renderProducts();
    
    // Scroll to products
    if (window.scrollY > 100) {
        scrollToSection('products');
    }
}

function applyFilters() {
    renderProducts();
}

function resetFilters() {
    currentFilter = 'all';
    visibleProductsCount = 8;
    
    document.getElementById('skin-type-filter').value = 'all';
    document.getElementById('price-filter').value = 'all';
    document.getElementById('sort-filter').value = 'newest';
    
    document.querySelectorAll('.nav-btn, .filter-btn, .mobile-nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        }
    });
    
    renderProducts();
}

function loadMoreProducts() {
    visibleProductsCount += 8;
    renderProducts();
}

function searchProducts(query) {
    if (!query.trim()) {
        renderProducts();
        return;
    }
    
    const filtered = products.filter(p => 
        p.nameAr.toLowerCase().includes(query.toLowerCase()) ||
        p.descriptionAr.toLowerCase().includes(query.toLowerCase())
    );
    
    const grid = document.getElementById('products-grid');
    document.getElementById('results-count').textContent = filtered.length;
    document.getElementById('load-more-container').style.display = 'none';
    document.getElementById('no-results').style.display = filtered.length === 0 ? 'block' : 'none';
    
    grid.innerHTML = filtered.map((product, index) => `
        <div class="product-card" style="animation-delay: ${index * 0.05}s">
            <div class="product-image-wrapper" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.nameAr}" class="product-image" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badge.toLowerCase().replace(' ', '-')}">${product.badge}</span>` : ''}
                <button class="wishlist-toggle ${isInWishlist(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isInWishlist(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                </button>
                <div class="quick-add">
                    <button class="quick-add-btn ${isInCart(product.id) ? 'added' : ''}" onclick="event.stopPropagation(); quickAddToCart(${product.id}, this)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                        ${isInCart(product.id) ? 'تمت الإضافة' : 'أضيفي للسلة'}
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${categoryNames[product.category]}</p>
                <h3 class="product-name">${product.nameAr}</h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                ${isInCart(product.id) ? `
                    <div class="in-cart-indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        <span>في السلة (${getCartQuantity(product.id)})</span>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// ============================================
// Other UI Functions
// ============================================

function toggleSearch() {
    document.getElementById('search-bar').classList.toggle('active');
    if (document.getElementById('search-bar').classList.contains('active')) {
        document.getElementById('search-input').focus();
    }
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('active');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toast notifications
function showToast(type, title, message = '') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' 
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>';
    
    toast.innerHTML = `
        <div class="toast-icon">${icon}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        ${type === 'success' ? `<button class="toast-action" onclick="toggleCartSidebar()">عرض السلة</button>` : ''}
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================
// Header Scroll Effect
// ============================================

window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    const scrollToTop = document.getElementById('scroll-to-top');
    
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    if (window.scrollY > 500) {
        scrollToTop.classList.add('visible');
    } else {
        scrollToTop.classList.remove('visible');
    }
});

// Close modals on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProductModal();
        document.getElementById('cart-sidebar').classList.remove('active');
        document.getElementById('cart-overlay').classList.remove('active');
        document.getElementById('wishlist-sidebar').classList.remove('active');
        document.getElementById('wishlist-overlay').classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============================================
// Initialize
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateWishlistUI();
});
