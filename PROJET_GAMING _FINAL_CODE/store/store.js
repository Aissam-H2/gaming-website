//------------------------------------------------------------------------------------- Carousel -----------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    // Carousel functionality
    const carousel = document.querySelector('.carousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    const themeToggle = document.getElementById('theme-toggle');
    
    let currentIndex = 0;
    const cardCount = document.querySelectorAll('.card').length || 4;

    // Theme toggle functionality
    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('light-mode');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.classList.remove('light-mode');
                localStorage.setItem('theme', 'dark');
            }
        });
        
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            themeToggle.checked = true;
            document.body.classList.add('light-mode');
        }
    }
    
    // Carousel functions
    function updateCarousel() {
        if (carousel) {
            carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            indicators.forEach((indicator, index) => {
                if (index === currentIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
    }
    
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % cardCount;
            updateCarousel();
        });
        
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + cardCount) % cardCount;
            updateCarousel();
        });
    }
    
    if (indicators.length > 0) {
        indicators.forEach(indicator => {
            indicator.addEventListener('click', function() {
                currentIndex = parseInt(this.getAttribute('data-index'));
                updateCarousel();
            });
        });
    }
    
    // Auto-advance carousel
    if (cardCount > 0) {
        setInterval(function() {
            currentIndex = (currentIndex + 1) % cardCount;
            updateCarousel();
        }, 5000);
    }

    // Initialize cart count
    updateCartCount();
});
//---------------------------------------------------------------------------------- Fin Caroussel -----------------------------------------------------------------------------------------





//----------------------------------------------------------------------------------- Cart -------------------------------------------------------------------------------------------------

// Cart functions
function getCart() {
    const cart = localStorage.getItem("cart_console");
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem("cart_console", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + item.qty, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

function addToCart(id, title, price, image = '', quantity = 1) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.qty += quantity;
    } else {
        cart.push({ id, title, price, image, qty: quantity });
    }
    
    saveCart(cart);
    
    // Show success message
    showNotification('✅ Product added to cart!');
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
    renderCart();
}

function changeQuantity(id, delta) {
    const cart = getCart();
    const item = cart.find(item => item.id === id);
    
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            saveCart(cart);
            renderCart();
        }
    }
}

function renderCart() {
    const container = document.getElementById('cartContainer');
    const cart = getCart();
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="success">
                Your cart is empty 😢<br><br>
                <a href="./product/product.html">← Return to store</a>
            </div>
        `;
        return;
    }
    
    let total = 0;
    let html = `
        <div class="cart-items">
            <h3 style="text-align: center; margin-bottom: 2rem; color: var(--accent);">Your Items</h3>
    `;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <div style="display: flex; align-items: center; gap: 1rem; flex: 1;">
                    ${item.image ? `<img src="${item.image}" alt="${item.title}" style="width: 60px; height: 60px; border-radius: 10px; object-fit: cover;">` : ''}
                    <div>
                        <h3>${item.title}</h3>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                </div>
                <p>$${(item.price * item.qty).toFixed(2)}</p>
                <div class="cart-item-actions">
                    <button onclick="changeQuantity('${item.id}', -1)">-</button>
                    <span style="min-width: 30px; text-align: center;">${item.qty}</span>
                    <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')" title="Remove item">🗑️</button>
                </div>
            </div>
        `;
    });
    
    html += `
        <div style="text-align: right; margin-top: 2rem; padding-top: 1.5rem; border-top: 2px solid var(--gray);">
            <h2 style="color: var(--accent); margin-bottom: 1.5rem;">Total: $${total.toFixed(2)}</h2>
            <button class="btn" style="padding: 1rem 2rem; font-size: 1.1rem;" onclick="window.location.href='ORDER.html'">
                🧾 Proceed to Checkout
            </button>
        </div>
    `;
    
    container.innerHTML = html;
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        font-weight: 600;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

//---------------------------------------------------------------------------------- Fin Cart -----------------------------------------------------------------------------------------





//---------------------------------------------------------------------------------- Product Modal -----------------------------------------------------------------------------------------

const productData = {
    ps5: {
        id: 'ps5',
        name: 'PlayStation 5',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&auto=format&fit=crop&w=1352&q=80',
        description: 'Experience lightning-fast loading with an ultra-high-speed SSD, deeper immersion with support for haptic feedback, adaptive triggers and 3D Audio, and an all-new generation of incredible PlayStation games.',
        colors: [
            { name: 'White', hex: '#ffffff' },
            { name: 'Black', hex: '#000000' },
            { name: 'Red', hex: '#e74c3c' },
            { name: 'Blue', hex: '#3498db' }
        ],
        specs: {
            'CPU': 'AMD Zen 2, 8-core, 3.5GHz',
            'GPU': '10.28 TFLOPs, 36 CUs @ 2.23GHz',
            'Memory': '16GB GDDR6',
            'Storage': '825GB SSD',
            'Resolution': 'Up to 8K',
            'Frame Rate': 'Up to 120fps'
        }
    },
    ps4pro: {
        id: 'ps4pro',
        name: 'PlayStation 4 Pro',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1507457379470-08b800bebc67?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1509',
        description: 'The most advanced PlayStation system ever. PS4 Pro is designed to take your favorite PS4 games and add to them with more power for graphics, performance, or features for your 4K, HDR TV.',
        colors: [
            { name: 'Black', hex: '#000000' },
            { name: 'White', hex: '#ffffff' },
            { name: 'Silver', hex: '#c0c0c0' }
        ],
        specs: {
            'CPU': 'AMD Jaguar, 8-core, 2.1GHz',
            'GPU': '4.20 TFLOPs, 36 CUs @ 911MHz',
            'Memory': '8GB GDDR5',
            'Storage': '1TB HDD',
            'Resolution': 'Up to 4K',
            'Frame Rate': 'Up to 60fps'
        }
    },
    psvr2: {
        id: 'psvr2',
        name: 'PlayStation VR 2',
        price: 549.99,
        image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=878',
        description: 'A next-gen VR experience with stunning 4K HDR visuals, new sensory features, and enhanced tracking. Feel every moment with eye tracking, headset feedback, 3D Audio, and adaptive triggers.',
        colors: [
            { name: 'White', hex: '#ffffff' },
            { name: 'Black', hex: '#1a1a1a' }
        ],
        specs: {
            'Display': 'OLED 4K HDR',
            'Resolution': '2000 x 2040 per eye',
            'FOV': 'Approximately 110°',
            'Tracking': 'Inside-out tracking',
            'Refresh Rate': '90Hz, 120Hz',
            'Connection': 'USB Type-C'
        }
    },
    xboxsx: {
        id: 'xboxsx',
        name: 'Xbox Series X',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1693456281728-8f7b29d85303?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1632',
        description: 'The fastest, most powerful Xbox ever. Explore rich new worlds with 12 teraflops of raw graphic processing power, DirectX ray tracing, a custom SSD, and 4K gaming.',
        colors: [
            { name: 'Black', hex: '#000000' },
            { name: 'White', hex: '#ffffff' },
            { name: 'Carbon', hex: '#2c3e50' }
        ],
        specs: {
            'CPU': 'AMD Zen 2, 8-core, 3.8GHz',
            'GPU': '12 TFLOPs, 52 CUs @ 1.825GHz',
            'Memory': '16GB GDDR6',
            'Storage': '1TB NVMe SSD',
            'Resolution': 'Up to 8K',
            'Frame Rate': 'Up to 120fps'
        }
    },
    xboxss: {
        id: 'xboxss',
        name: 'Xbox Series S',
        price: 299.99,
        image: 'https://images.pexels.com/photos/12718988/pexels-photo-12718988.jpeg',
        description: 'Next-gen performance in the smallest Xbox ever. Experience the speed and performance of a next-gen all-digital console at an accessible price point.',
        colors: [
            { name: 'White', hex: '#ffffff' },
            { name: 'Black', hex: '#000000' },
            { name: 'Blue', hex: '#3498db' },
            { name: 'Red', hex: '#e74c3c' }
        ],
        specs: {
            'CPU': 'AMD Zen 2, 8-core, 3.6GHz',
            'GPU': '4 TFLOPs, 20 CUs @ 1.565GHz',
            'Memory': '10GB GDDR6',
            'Storage': '512GB NVMe SSD',
            'Resolution': 'Up to 1440p',
            'Frame Rate': 'Up to 120fps'
        }
    },
    ps5pro: {
        id: 'ps5pro',
        name: 'PlayStation 5 PRO',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1731405816630-ee493e354b5d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332',
        description: 'Enhanced performance edition of the PS5 with upgraded cooling and storage. Perfect for serious gamers who demand the best performance.',
        colors: [
            { name: 'White', hex: '#ffffff' },
            { name: 'Black', hex: '#000000' },
            { name: 'Blue', hex: '#2980b9' },
            { name: 'Silver', hex: '#95a5a6' }
        ],
        specs: {
            'CPU': 'AMD Zen 2, 8-core, 3.6GHz',
            'GPU': '11 TFLOPs Enhanced',
            'Memory': '16GB GDDR6',
            'Storage': '1TB SSD',
            'Resolution': 'Up to 8K',
            'Frame Rate': 'Up to 120fps'
        }
    },
    switcholed: {
        id: 'switcholed',
        name: 'Nintendo Switch OLED',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        description: 'Meet the newest member of the Nintendo Switch family. The system features a vibrant 7-inch OLED screen, a wide adjustable stand, a dock with a wired LAN port, 64 GB of internal storage, and enhanced audio.',
        colors: [
            { name: 'Neon', hex: '#e74c3c' },
            { name: 'White', hex: '#ffffff' },
            { name: 'Blue', hex: '#3498db' },
            { name: 'Yellow', hex: '#f1c40f' },
            { name: 'Green', hex: '#2ecc71' }
        ],
        specs: {
            'Display': '7-inch OLED',
            'Resolution': '1280 x 720',
            'Storage': '64GB',
            'Battery': '4.5 - 9 hours',
            'CPU': 'NVIDIA Custom Tegra',
            'Weight': '420g (with Joy-Con)'
        }
    },
    switchlite: {
        id: 'switchlite',
        name: 'Nintendo Switch Lite',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1680007966627-d49ae18dbbae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470',
        description: 'A compact, lightweight Nintendo Switch system dedicated to handheld play. With a built-in +Control Pad and a sleek, unibody design, Nintendo Switch Lite is great for on-the-go gaming.',
        colors: [
            { name: 'Turquoise', hex: '#1abc9c' },
            { name: 'Yellow', hex: '#f39c12' },
            { name: 'Gray', hex: '#95a5a6' },
            { name: 'Coral', hex: '#e67e22' },
            { name: 'Blue', hex: '#3498db' }
        ],
        specs: {
            'Display': '5.5-inch LCD',
            'Resolution': '1280 x 720',
            'Storage': '32GB',
            'Battery': '3 - 7 hours',
            'CPU': 'NVIDIA Custom Tegra',
            'Weight': '275g'
        }
    },
    switch2: {
        id: 'switch2',
        name: 'Nintendo Switch 2',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1749264292585-858660898055?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470',
        description: 'The next generation of Nintendo Switch (Coming Soon). Expected to feature enhanced graphics, larger screen, improved battery life, and exclusive titles. Pre-order now for early access!',
        colors: [
            { name: 'Neon Red', hex: '#e74c3c' },
            { name: 'Neon Blue', hex: '#3498db' },
            { name: 'White', hex: '#ffffff' },
            { name: 'Black', hex: '#000000' }
        ],
        specs: {
            'Display': '8-inch OLED (Expected)',
            'Resolution': '1920 x 1080 (Expected)',
            'Storage': '128GB (Expected)',
            'Battery': '6 - 10 hours (Expected)',
            'CPU': 'Enhanced Processor',
            'Release': 'Q4 2025 (Expected)'
        }
    }
};

let currentQuantity = 1;
let currentColor = null;
let currentProductId = null;

function showProductDetails(productId) {
    const product = productData[productId];
    if (!product) return;
    
    currentProductId = productId;
    currentQuantity = 1;
    currentColor = product.colors[0].name;

    const modalBody = document.getElementById('modalBody');
    
    const specsHTML = Object.entries(product.specs)
        .map(([key, value]) => `
            <div class="spec-item">
                <span class="spec-label">${key}</span>
                <span class="spec-value">${value}</span>
            </div>
        `).join('');

    const colorsHTML = product.colors
        .map((color, index) => `
            <div class="color-option ${index === 0 ? 'selected' : ''}" 
                 style="background: ${color.hex}; ${color.hex === '#ffffff' ? 'border: 2px solid #333;' : ''}"
                 data-color-name="${color.name}"
                 onclick="selectColor('${color.name}', this)">
            </div>
        `).join('');

    modalBody.innerHTML = `
        <div class="modal-grid">
            <div class="modal-image-section">
                <img src="${product.image}" alt="${product.name}" class="modal-main-image">
            </div>
            <div class="modal-info-section">
                <h2 class="modal-title">${product.name}</h2>
                <p class="modal-price">$${product.price}</p>
                <p class="modal-description">${product.description}</p>
                
                <div class="color-section">
                    <h3 class="color-title">Available Colors</h3>
                    <div class="color-options">
                        ${colorsHTML}
                    </div>
                </div>

                <div class="quantity-section">
                    <span class="quantity-label">Quantity:</span>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="changeModalQuantity(-1)">-</button>
                        <span class="quantity-value" id="quantityValue">1</span>
                        <button class="quantity-btn" onclick="changeModalQuantity(1)">+</button>
                    </div>
                </div>

                <button class="modal-purchase-btn" onclick="addToCartFromModal()">
                    Add to Cart - $${(product.price * currentQuantity).toFixed(2)}
                </button>
            </div>
        </div>

        <div class="specs-section">
            <h3 class="specs-title">Technical Specifications</h3>
            ${specsHTML}
        </div>
    `;

    const container = document.querySelector('.container');
    if (container) container.style.display = 'none';

    const modal = document.getElementById('modal');
    modal.classList.add('show');
}

function addToCartFromModal() {
    const product = productData[currentProductId];
    if (product) {
        addToCart(product.id, product.name, product.price, product.image, currentQuantity);
        closeModal();
    }
}

function closeModal(event) {
    if (event && event.target !== event.currentTarget && !event.target.classList.contains('modal-close')) {
        return;
    }

    const container = document.querySelector('.container');
    if (container) container.style.display = 'block';

    const modal = document.getElementById('modal');
    modal.classList.remove('show');
}

function selectColor(colorName, element) {
    currentColor = colorName;
    document.querySelectorAll('.color-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    element.classList.add('selected');
}

function changeModalQuantity(delta) {
    currentQuantity = Math.max(1, currentQuantity + delta);
    const quantityElement = document.getElementById('quantityValue');
    if (quantityElement) {
        quantityElement.textContent = currentQuantity;
    }
    
    const product = productData[currentProductId];
    if (product) {
        const totalPrice = (product.price * currentQuantity).toFixed(2);
        const button = document.querySelector('.modal-purchase-btn');
        if (button) {
            button.textContent = `Add to Cart - $${totalPrice}`;
        }
    }
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});



    // Make addToCart function available globally
    window.addToCart = function(id, title, price, image = '', quantity = 1) {
        const cart = getCart();
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.qty += quantity;
        } else {
            cart.push({ id, title, price, image, qty: quantity });
        }
        
        saveCart(cart);
        
        // Show success message
        showNotification('✅ Product added to cart!');
    };


// Initialize cart on page load
updateCartCount();