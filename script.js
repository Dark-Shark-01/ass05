// Product Data with Premium Details
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        brand: "Sony",
        category: "electronics",
        description: "Noise-canceling with 30hr battery",
        price: 2999,
        originalPrice: 5999,
        rating: 4.5,
        reviews: 2341,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=533&fit=crop"
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        brand: "Apple",
        category: "electronics",
        description: "GPS + Cellular, Always-On Retina",
        price: 4999,
        originalPrice: 7999,
        rating: 4.8,
        reviews: 5621,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=533&fit=crop"
    },
    {
        id: 3,
        name: "Leather Laptop Backpack",
        brand: "Wildcraft",
        category: "fashion",
        description: "Water-resistant with USB port",
        price: 1499,
        originalPrice: 2999,
        rating: 4.3,
        reviews: 1892,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=533&fit=crop"
    },
    {
        id: 4,
        name: "Portable Bluetooth Speaker",
        brand: "JBL",
        category: "electronics",
        description: "Waterproof with 360° sound",
        price: 1999,
        originalPrice: 3499,
        rating: 4.6,
        reviews: 3241,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=533&fit=crop"
    },
    {
        id: 5,
        name: "Running Shoes Air Max",
        brand: "Nike",
        category: "fashion",
        description: "Lightweight breathable mesh",
        price: 3499,
        originalPrice: 6999,
        rating: 4.7,
        reviews: 4521,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=533&fit=crop"
    },
    {
        id: 6,
        name: "Espresso Coffee Maker",
        brand: "Philips",
        category: "home",
        description: "Programmable with thermal carafe",
        price: 4499,
        originalPrice: 7999,
        rating: 4.4,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=533&fit=crop"
    },
    {
        id: 7,
        name: "LED Desk Lamp Pro",
        brand: "Xiaomi",
        category: "home",
        description: "Wireless charging, 5 color modes",
        price: 1299,
        originalPrice: 2499,
        rating: 4.2,
        reviews: 892,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=533&fit=crop"
    },
    {
        id: 8,
        name: "Mechanical Gaming Keyboard",
        brand: "Logitech",
        category: "electronics",
        description: "RGB backlit, tactile switches",
        price: 5499,
        originalPrice: 8999,
        rating: 4.9,
        reviews: 6789,
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=533&fit=crop"
    },
    {
        id: 9,
        name: "Cotton Casual Shirt",
        brand: "H&M",
        category: "fashion",
        description: "Slim fit, premium cotton",
        price: 899,
        originalPrice: 1799,
        rating: 4.1,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=533&fit=crop"
    },
    {
        id: 10,
        name: "Skincare Gift Set",
        brand: "L'Oreal",
        category: "beauty",
        description: "Complete 7-step routine",
        price: 2499,
        originalPrice: 4999,
        rating: 4.5,
        reviews: 2134,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=533&fit=crop"
    },
    {
        id: 11,
        name: "Yoga Mat Pro",
        brand: "Nike",
        category: "sports",
        description: "Non-slip, 6mm thick, eco-friendly",
        price: 999,
        originalPrice: 1999,
        rating: 4.3,
        reviews: 789,
        image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400&h=533&fit=crop"
    },
    {
        id: 12,
        name: "DSLR Camera EOS",
        brand: "Canon",
        category: "electronics",
        description: "24.2MP, 4K video, WiFi",
        price: 4599,
        originalPrice: 8999,
        rating: 4.7,
        reviews: 3456,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=533&fit=crop"
    }
];

// Coupon Codes
const coupons = {
    "SAVE10": 10,
    "SAVE20": 20,
    "FIRST50": 50,
    "DIWALI25": 25,
    "WELCOME15": 15
};

// Cart State
let cart = [];
let appliedCoupon = null;
let currentCategory = 'all';
let searchQuery = '';

// Constants
const GST_RATE = 18;
const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_CHARGE = 99;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updateCartDisplay();
});

// Display Products
function displayProducts() {
    const grid = document.getElementById('productsGrid');

    let filteredProducts = products;

    // Filter by category
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Filter by search
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (filteredProducts.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--gray);">
                <i class="fas fa-search" style="font-size: 48px; margin-bottom: 20px;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredProducts.map(product => {
        const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        return `
            <div class="product-card">
                <div class="product-image-wrapper">
                    <span class="discount-badge">${discountPercent}% OFF</span>
                    <div class="wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(this)">
                        <i class="fas fa-heart"></i>
                    </div>
                    <img src="${product.image}" alt="${product.name}" class="product-image" 
                         onerror="this.src='https://via.placeholder.com/400x533?text=${encodeURIComponent(product.name)}'">
                    <button class="quick-add-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <i class="fas fa-shopping-bag"></i> Quick Add
                    </button>
                </div>
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span class="rating-badge">
                            ${product.rating} <i class="fas fa-star"></i>
                        </span>
                        <span class="rating-count">(${product.reviews.toLocaleString()})</span>
                    </div>
                    <div class="product-price-row">
                        <span class="current-price">₹${product.price.toLocaleString()}</span>
                        <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                        <span class="discount-percent">${discountPercent}% off</span>
                    </div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-bag"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Search Products
function searchProducts() {
    searchQuery = document.getElementById('searchInput').value;
    displayProducts();
}

// Filter by Category
function filterCategory(category) {
    currentCategory = category;

    // Update active pill
    document.querySelectorAll('.pill').forEach(pill => {
        pill.classList.remove('active');
    });
    event.target.classList.add('active');

    displayProducts();
}

// Sort Products
function sortProducts() {
    const sortBy = document.getElementById('sortSelect').value;

    switch(sortBy) {
        case 'low-high':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'high-low':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
        default:
            products.sort((a, b) => b.reviews - a.reviews);
    }

    displayProducts();
}

// Toggle Wishlist
function toggleWishlist(btn) {
    btn.classList.toggle('active');
    if (btn.classList.contains('active')) {
        btn.style.background = 'var(--danger)';
        btn.querySelector('i').style.color = 'white';
        showToast('Added to wishlist');
    } else {
        btn.style.background = 'var(--white)';
        btn.querySelector('i').style.color = 'var(--secondary)';
        showToast('Removed from wishlist');
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
        showToast(`${product.name} quantity updated!`);
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
        showToast(`${product.name} added to cart!`);
    }

    updateCartDisplay();

    // Animate cart icon
    const cartBadge = document.getElementById('cartCount');
    cartBadge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 200);
}

// Remove from Cart
function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    cart = cart.filter(item => item.id !== productId);
    showToast(`${product.name} removed from cart!`);
    updateCartDisplay();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
        }
    }
}

// Toggle Cart Sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
}

// Toggle Coupon Box
function toggleCouponBox() {
    const couponBox = document.getElementById('couponBox');
    const couponHeader = document.querySelector('.coupon-header');
    couponBox.classList.toggle('expanded');
    couponHeader.classList.toggle('expanded');
}

// Apply Coupon
function applyCoupon() {
    const couponInput = document.getElementById('couponInput');
    const couponMessage = document.getElementById('couponMessage');
    const code = couponInput.value.trim().toUpperCase();

    if (!code) {
        couponMessage.textContent = 'Please enter a coupon code';
        couponMessage.className = 'coupon-message error';
        return;
    }

    if (coupons[code]) {
        appliedCoupon = {
            code: code,
            discount: coupons[code]
        };
        couponMessage.textContent = `Coupon applied! You saved ${coupons[code]}%`;
        couponMessage.className = 'coupon-message success';
        couponInput.value = '';
        showToast(`Coupon ${code} applied successfully!`);
        updateCartDisplay();
    } else {
        couponMessage.textContent = 'Invalid coupon code. Try SAVE10, SAVE20, or FIRST50';
        couponMessage.className = 'coupon-message error';
    }
}

// Quick Apply Coupon
function applyQuickCoupon(code) {
    document.getElementById('couponInput').value = code;
    applyCoupon();
}

// Remove Coupon
function removeCoupon() {
    appliedCoupon = null;
    document.getElementById('couponMessage').textContent = '';
    showToast('Coupon removed');
    updateCartDisplay();
}

// Calculate Totals
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const mrpTotal = cart.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0);

    let couponDiscount = 0;
    if (appliedCoupon) {
        couponDiscount = (subtotal * appliedCoupon.discount) / 100;
    }

    const discountedSubtotal = subtotal - couponDiscount;
    const gst = (discountedSubtotal * GST_RATE) / 100;

    // Delivery charges
    let deliveryCharges = SHIPPING_CHARGE;
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        deliveryCharges = 0;
    }

    const grandTotal = discountedSubtotal + gst + deliveryCharges;

    const totalSavings = mrpTotal - subtotal + couponDiscount;

    return {
        subtotal,
        mrpTotal,
        couponDiscount,
        gst,
        deliveryCharges,
        grandTotal,
        totalSavings,
        discountPercent: appliedCoupon ? appliedCoupon.discount : 0
    };
}

// Update Cart Display
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartCount = document.getElementById('cartCount');
    const cartItemCount = document.getElementById('cartItemCount');
    const cartFooter = document.getElementById('cartFooter');
    const freeShippingBar = document.getElementById('freeShippingBar');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartItemCount.textContent = `(${totalItems})`;

    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
        freeShippingBar.style.display = 'none';
        return;
    }

    cartItems.style.display = 'block';
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';
    freeShippingBar.style.display = 'block';

    // Display cart items
    cartItems.innerHTML = cart.map(item => {
        const itemDiscount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image" 
                     onerror="this.src='https://via.placeholder.com/90x110?text=${encodeURIComponent(item.name)}'">
                <div class="cart-item-details">
                    <div class="cart-item-brand">${item.brand}</div>
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price-row">
                        <span class="cart-item-current-price">₹${item.price.toLocaleString()}</span>
                        <span class="cart-item-original-price">₹${item.originalPrice.toLocaleString()}</span>
                        <span class="cart-item-discount">${itemDiscount}% off</span>
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    }).join('');

    // Update bill summary
    const totals = calculateTotals();

    document.getElementById('itemCount').textContent = totalItems;
    document.getElementById('subtotal').textContent = `₹${totals.subtotal.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

    // Show/hide discount row
    const discountRow = document.getElementById('discountRow');
    if (appliedCoupon && totals.couponDiscount > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('discountAmount').textContent = `-₹${totals.couponDiscount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    } else {
        discountRow.style.display = 'none';
    }

    // Delivery charges
    const deliveryElement = document.getElementById('deliveryCharges');
    if (totals.deliveryCharges === 0) {
        deliveryElement.innerHTML = '<span style="color: var(--success); font-weight: 600;">FREE</span>';
    } else {
        deliveryElement.textContent = `₹${totals.deliveryCharges.toFixed(2)}`;
    }

    document.getElementById('gstAmount').textContent = `₹${totals.gst.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById('grandTotal').textContent = `₹${totals.grandTotal.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

    // Update free shipping progress
    const progressPercent = Math.min((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
    document.getElementById('progressFill').style.width = progressPercent + '%';

    const shippingMessage = document.getElementById('shippingMessage');
    if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingMessage.innerHTML = '<i class="fas fa-check-circle"></i> Congratulations! You get FREE shipping';
        shippingMessage.style.color = 'var(--success)';
    } else {
        const remaining = FREE_SHIPPING_THRESHOLD - totals.subtotal;
        shippingMessage.innerHTML = `Add ₹${remaining.toLocaleString()} more for <strong>FREE shipping</strong>`;
        shippingMessage.style.color = 'var(--accent)';
    }

    // Update savings message
    const savingsMessage = document.getElementById('savingsMessage');
    if (totals.totalSavings > 0) {
        savingsMessage.style.display = 'flex';
        document.getElementById('totalSavings').textContent = `₹${totals.totalSavings.toLocaleString()}`;
    } else {
        savingsMessage.style.display = 'none';
    }

    // Update applied coupon display
    const appliedCouponDiv = document.getElementById('appliedCoupon');
    if (appliedCoupon) {
        appliedCouponDiv.style.display = 'flex';
        document.getElementById('appliedCouponCode').textContent = appliedCoupon.code;
    } else {
        appliedCouponDiv.style.display = 'none';
    }
}

// Show Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Checkout
function checkout() {
    const totals = calculateTotals();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    alert(`Thank you for shopping with ShopLux!\n\nOrder Summary:\n─────────────────\nItems: ${totalItems}\nSubtotal: ₹${totals.subtotal.toFixed(2)}\nCoupon Discount: -₹${totals.couponDiscount.toFixed(2)}\nDelivery: ${totals.deliveryCharges === 0 ? 'FREE' : '₹' + totals.deliveryCharges.toFixed(2)}\nGST (18%): ₹${totals.gst.toFixed(2)}\n─────────────────\nTotal: ₹${totals.grandTotal.toFixed(2)}\n\nYou saved ₹${totals.totalSavings.toFixed(2)}!\n\nYour order has been placed successfully!`);

    // Clear cart after checkout
    cart = [];
    appliedCoupon = null;
    updateCartDisplay();
    toggleCart();
}

// Keyboard shortcut - Escape to close cart
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }
});
