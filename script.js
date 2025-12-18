// Product Data (Using external URLs)
const products = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Minimalist Smart Watch",
        price: 249.50,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Ergonomic Mouse",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Leather Laptop Bag",
        price: 110.99,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Portable Bluetooth Speaker",
        price: 59.99,
        image: "data:image/jpeg;base64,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"
    }
];

// Cart state
let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalAmount = document.getElementById('cart-total-amount');

// Initialize Store
function initStore() {
    renderProducts();
    setupEventListeners();
}

// Render products to the grid
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
    openCartSidebar();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Update Cart UI
function updateCart() {
    // Update count
    cartCount.innerText = cart.length;

    // Render cart items
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
                <span class="remove-item" onclick="removeFromCart(${index})">Remove</span>
            </div>
        </div>
    `).join('');

    // Update Total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalAmount.innerText = `$${total.toFixed(2)}`;
}

// UI Toggles
function openCartSidebar() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

// Event Listeners
function setupEventListeners() {
    cartIcon.addEventListener('click', openCartSidebar);
    closeCart.addEventListener('click', closeCartSidebar);
    overlay.addEventListener('click', closeCartSidebar);
}

// Run the app
initStore();