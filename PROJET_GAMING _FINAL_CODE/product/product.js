// Initialize products data from store.js
let allProducts = [
    {
        id: 'ps5',
        name: 'PlayStation 5',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&auto=format&fit=crop&w=1352&q=80',
        category: 'playstation',
        brand: 'Sony',
        rating: 4.8,
        tags: ['4K', 'SSD', '3D Audio', 'Ray Tracing']
    },
    {
        id: 'ps4pro',
        name: 'PlayStation 4 Pro',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1507457379470-08b800bebc67?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1509',
        category: 'playstation',
        brand: 'Sony',
        rating: 4.5,
        tags: ['4K', 'Enhanced Graphics', '1TB']
    },
    {
        id: 'psvr2',
        name: 'PlayStation VR 2',
        price: 549.99,
        image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=878',
        category: 'vr',
        brand: 'Sony',
        rating: 4.7,
        tags: ['VR', '4K HDR', 'Eye Tracking']
    },
    {
        id: 'xboxsx',
        name: 'Xbox Series X',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1693456281728-8f7b29d85303?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1632',
        category: 'xbox',
        brand: 'Microsoft',
        rating: 4.8,
        tags: ['4K', 'Game Pass', 'Quick Resume']
    },
    {
        id: 'xboxss',
        name: 'Xbox Series S',
        price: 299.99,
        image: 'https://images.pexels.com/photos/12718988/pexels-photo-12718988.jpeg',
        category: 'xbox',
        brand: 'Microsoft',
        rating: 4.3,
        tags: ['Digital', '1440p', 'Game Pass']
    },
    {
        id: 'ps5pro',
        name: 'PlayStation 5 PRO',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1731405816630-ee493e354b5d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332',
        category: 'playstation',
        brand: 'Sony',
        rating: 4.6,
        tags: ['Enhanced', '1TB SSD', 'Cooling']
    },
    {
        id: 'switcholed',
        name: 'Nintendo Switch OLED',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
        category: 'nintendo',
        brand: 'Nintendo',
        rating: 4.7,
        tags: ['Handheld', 'OLED', '64GB']
    },
    {
        id: 'switchlite',
        name: 'Nintendo Switch Lite',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1680007966627-d49ae18dbbae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470',
        category: 'nintendo',
        brand: 'Nintendo',
        rating: 4.4,
        tags: ['Portable', 'Lightweight', 'Colors']
    },
    {
        id: 'switch2',
        name: 'Nintendo Switch 2',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1749264292585-858660898055?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470',
        category: 'nintendo',
        brand: 'Nintendo',
        rating: 4.9,
        tags: ['Coming Soon', 'Enhanced', '1080p']
    }
];

// Create a copy of all products for filtering without modifying the original array
let filteredProducts = [...allProducts];

// Array to store products selected for comparison feature
let comparisonProducts = [];

// Execute when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count display
    updateCartCount();
    
    // Render all products to the page
    renderProducts();
    
    // Update the comparison section display
    updateComparisonSection();
    
    // Theme toggle functionality for light/dark mode
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Listen for theme toggle changes
        themeToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('light-mode');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.classList.remove('light-mode');
                localStorage.setItem('theme', 'dark');
            }
        });
        
        // Apply saved theme preference from localStorage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            themeToggle.checked = true;
            document.body.classList.add('light-mode');
        }
    }
});

// Function to render products to the products grid
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const productCount = document.getElementById('productCount');
    const noResults = document.getElementById('noResults');
    
    // If no products match the filters, show "no results" message
    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        productCount.innerHTML = 'Showing <span>0</span> products';
        return;
    }
    
    // Show products grid and hide "no results" message
    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    // Generate HTML for each product card
    let html = '';
    filteredProducts.forEach(product => {
        html += `
            <div class="product-card" onclick="showProductDetails('${product.id}')">
                <div class="product-card-image">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-badge">
                        ${product.brand}
                    </div>
                </div>
                <div class="product-card-content">
                    <h3>${product.name}</h3>
                    <div class="product-rating">
                        ${generateStarRating(product.rating)}
                        <span class="rating-value">${product.rating}</span>
                    </div>
                    <div class="product-tags">
                        ${product.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="price">$${product.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <!-- Fixed Add to Cart button with event.stopPropagation() -->
                        <button class="btn" onclick="event.stopPropagation(); addProductToCart('${product.id}')">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                        <button class="compare-btn" onclick="event.stopPropagation(); addToComparison('${product.id}')" title="Add to comparison">
                            <i class="fas fa-balance-scale"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Insert generated HTML into the products grid
    productsGrid.innerHTML = html;
    
    // Update the product count display
    productCount.innerHTML = `Showing <span>${filteredProducts.length}</span> products`;
}

// Function to generate star rating HTML based on numerical rating
function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Function to filter products based on selected category and price range
function filterProducts() {
    const category = document.getElementById('categoryFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    
    // Filter products array based on criteria
    filteredProducts = allProducts.filter(product => {
        // Filter by category
        if (category !== 'all' && product.category !== category) {
            return false;
        }
        
        // Filter by price range
        if (priceRange !== 'all') {
            const [min, max] = priceRange === '500+' 
                ? [500, Infinity] 
                : priceRange.split('-').map(Number);
            
            if (product.price < min || product.price > max) {
                return false;
            }
        }
        
        return true;
    });
    
    // Re-render filtered products
    renderProducts();
}

// Function to search products by name, brand, or tags
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        // If search is empty, show all products
        filteredProducts = [...allProducts];
    } else {
        // Filter products that match search term
        filteredProducts = allProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }
    
    // Re-render search results
    renderProducts();
}

// Function to sort products by various criteria
function sortProducts() {
    const sortValue = document.getElementById('sortFilter').value;
    
    // Sort filteredProducts array based on selected criteria
    filteredProducts.sort((a, b) => {
        switch(sortValue) {
            case 'price-low':
                return a.price - b.price; // Ascending price
            case 'price-high':
                return b.price - a.price; // Descending price
            case 'name-asc':
                return a.name.localeCompare(b.name); // A-Z
            case 'name-desc':
                return b.name.localeCompare(a.name); // Z-A
            case 'popular':
                return b.rating - a.rating; // Highest rating first
            default:
                return 0; // Default order
        }
    });
    
    // Re-render sorted products
    renderProducts();
}

// Function to reset all filters and search to default values
function resetFilters() {
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    document.getElementById('sortFilter').value = 'default';
    document.getElementById('searchInput').value = '';
    
    // Reset filtered products to show all products
    filteredProducts = [...allProducts];
    
    // Re-render all products
    renderProducts();
}

// Function to add a product to cart from the product page
function addProductToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        // Use the addToCart function from store.js if available
        if (typeof addToCart === 'function') {
            addToCart(product.id, product.name, product.price, product.image, 1);
        } else {
            // Fallback if store.js isn't loaded
            addToCartFallback(product.id, product.name, product.price, product.image);
        }
    }
}

// Fallback function to add to cart if store.js isn't loaded
function addToCartFallback(id, title, price, image = '') {
    // Get cart from localStorage or create empty array
    const cart = JSON.parse(localStorage.getItem("cart_console") || "[]");
    const existingItem = cart.find(item => item.id === id);
    
    // If item already exists, increment quantity
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        // Otherwise add new item
        cart.push({ id, title, price, image, qty: 1 });
    }
    
    // Save updated cart to localStorage
    localStorage.setItem("cart_console", JSON.stringify(cart));
    
    // Update cart count display
    updateCartCount();
    
    // Show success notification
    showNotification('✅ Product added to cart!');
}

// Function to add a product to the comparison list
function addToComparison(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    // Check if product exists and isn't already in comparison
    if (product && !comparisonProducts.find(p => p.id === productId)) {
        // Limit to 4 products for comparison
        if (comparisonProducts.length >= 4) {
            alert('You can compare up to 4 products at once.');
            return;
        }
        
        // Add product to comparison array
        comparisonProducts.push(product);
        
        // Update comparison section display
        updateComparisonSection();
        
        // Show notification
        showNotification(`Added ${product.name} to comparison`);
    }
}

// Function to update the comparison section display
function updateComparisonSection() {
    const comparisonGrid = document.getElementById('comparisonGrid');
    
    // If no products in comparison, show empty state
    if (comparisonProducts.length === 0) {
        comparisonGrid.innerHTML = `
            <div class="empty-comparison">
                <i class="fas fa-balance-scale"></i>
                <p>Add products to compare features and prices</p>
            </div>
        `;
        return;
    }
    
    // Generate HTML for each product in comparison
    let html = '';
    comparisonProducts.forEach(product => {
        html += `
            <div class="comparison-card">
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="remove-btn" onclick="removeFromComparison('${product.id}')">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    });
    
    // Add "Compare Now" button if at least 2 products in comparison
    if (comparisonProducts.length >= 2) {
        html += `
            <div class="compare-action">
                <button class="btn compare-now-btn" onclick="openComparisonModal()">
                    Compare Now (${comparisonProducts.length})
                </button>
            </div>
        `;
    }
    
    // Insert generated HTML into comparison grid
    comparisonGrid.innerHTML = html;
}

// Function to remove a product from comparison
function removeFromComparison(productId) {
    // Filter out the product with matching ID
    comparisonProducts = comparisonProducts.filter(p => p.id !== productId);
    
    // Update comparison section display
    updateComparisonSection();
}

// Function to open the comparison modal with comparison table
function openComparisonModal() {
    const modal = document.getElementById('comparisonModal');
    const table = document.getElementById('comparisonTable');
    
    // Require at least 2 products for comparison
    if (comparisonProducts.length < 2) {
        alert('Please add at least 2 products to compare.');
        return;
    }
    
    // Generate comparison table HTML
    let html = `
        <table>
            <thead>
                <tr>
                    <th>Feature</th>
                    ${comparisonProducts.map(p => `<th>${p.name}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Price</td>
                    ${comparisonProducts.map(p => `<td>$${p.price.toFixed(2)}</td>`).join('')}
                </tr>
                <tr>
                    <td>Brand</td>
                    ${comparisonProducts.map(p => `<td>${p.brand}</td>`).join('')}
                </tr>
                <tr>
                    <td>Rating</td>
                    ${comparisonProducts.map(p => `<td>${p.rating}/5</td>`).join('')}
                </tr>
                <tr>
                    <td>Category</td>
                    ${comparisonProducts.map(p => `<td>${p.category}</td>`).join('')}
                </tr>
                <tr>
                    <td>Tags</td>
                    ${comparisonProducts.map(p => `<td>${p.tags.join(', ')}</td>`).join('')}
                </tr>
            </tbody>
        </table>
    `;
    
    // Insert table HTML and show modal
    table.innerHTML = html;
    modal.classList.add('show');
}

// Function to close the comparison modal
function closeComparisonModal(event) {
    // Only close if clicking on overlay or close button
    if (event && event.target !== event.currentTarget && !event.target.classList.contains('modal-close')) {
        return;
    }
    
    const modal = document.getElementById('comparisonModal');
    modal.classList.remove('show');
}

// Function to show temporary notification messages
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
    
    // Add notification to page
    document.body.appendChild(notification);
    
    // Animate notification in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove notification after 3 seconds with animation
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Function to update cart count in header
function updateCartCount() {
    // Get cart from localStorage
    const cart = JSON.parse(localStorage.getItem("cart_console") || "[]");
    
    // Calculate total quantity of all items
    const totalItems = cart.reduce((total, item) => total + item.qty, 0);
    
    // Update all cart count elements on page
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Make functions available globally for onclick attributes
window.showProductDetails = function(productId) {
    // This function is defined in store.js for showing product details modal
    if (typeof showProductDetails === 'function') {
        showProductDetails(productId);
    }
};