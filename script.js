//javascript
console.log('script.js loaded successfully');

// Sample product data
const products = [
    // Non-discounted products (20 for shop.html)
    { id: 1, name: "Men's Casual Shirt", price: 34.99, image: "images/mens-casual-shirt.jpg", description: "Stylish casual shirt for men.", category: "Men's", sizes: ["M", "L", "XL"], colors: ["Blue", "White", "Black"] },
    { id: 2, name: "Women's Top", price: 29.99, image: "images/womens-top.jpg", description: "Chic top for women.", category: "Women's", sizes: ["S", "M", "L"], colors: ["Red", "White", "Black"] },
    { id: 3, name: "Kids' Hoodie", price: 24.99, image: "images/kids-hoodie.jpg", description: "Cozy hoodie for kids.", category: "Kids'", sizes: ["S", "M"], colors: ["Blue", "Green"] },
    { id: 4, name: "Men's Jeans", price: 49.99, image: "images/mens-jeans.jpg", description: "Durable jeans for men.", category: "Men's", sizes: ["M", "L", "XL"], colors: ["Blue", "Black"] },
    { id: 5, name: "Women's Skirt", price: 39.99, image: "images/womens-skirt.jpg", description: "Elegant skirt for women.", category: "Women's", sizes: ["S", "M", "L"], colors: ["Black", "White"] },
    { id: 6, name: "Kids' Shorts", price: 19.99, image: "images/kids-short.jpg", description: "Comfortable shorts for kids.", category: "Kids'", sizes: ["S", "M"], colors: ["Red", "Blue"] },
    { id: 7, name: "Men's Jacket", price: 79.99, image: "images/mens-jacket.jpg", description: "Warm jacket for men.", category: "Men's", sizes: ["M", "L", "XL"], colors: ["Black", "Green"] },
    { id: 8, name: "Women's Cardigan", price: 44.99, image: "images/womens-cardigan.jpg", description: "Soft cardigan for women.", category: "Women's", sizes: ["S", "M", "L"], colors: ["White", "Pink"] },
    { id: 9, name: "Kids' Cap", price: 14.99, image: "images/kids-cap.jpg", description: "Trendy cap for kids.", category: "Kids'", sizes: ["S"], colors: ["Red", "Blue"] },
    { id: 10, name: "Unisex Backpack", price: 59.99, image: "images/unisex-backpack.jpg", description: "Durable backpack for all.", category: "Unisex", sizes: ["One Size"], colors: ["Black", "Grey"] },
    { id: 11, name: "Men's Polo Shirt", price: 29.99, image: "images/mens-poloshirt.jpg", description: "Classic polo shirt for men.", category: "Men's", sizes: ["M", "L", "XL"], colors: ["White", "Blue"] },
    { id: 12, name: "Women's Leggings", price: 24.99, image: "images/womens-leggings.jpg", description: "Comfortable leggings for women.", category: "Women's", sizes: ["S", "M", "L"], colors: ["Black", "Grey"] },
    { id: 13, name: "Kids' Sweater", price: 29.99, image: "images/kids-sweater.jpg", description: "Warm sweater for kids.", category: "Kids'", sizes: ["S", "M"], colors: ["Red", "Blue"] },
    { id: 14, name: "Men's Chinos", price: 44.99, image: "images/mens-chinos.jpg", description: "Stylish chinos for men.", category: "Men's", sizes: ["M", "L", "XL"], colors: ["Beige", "Black"] },
    { id: 15, name: "Women's Blazer", price: 69.99, image: "images/womens-blazer.jpg", description: "Professional blazer for women.", category: "Women's", sizes: ["S", "M", "L"], colors: ["Black", "Navy"] },
    { id: 16, name: "Unisex Watch", price: 99.99, image: "images/unisex-watch.jpg", description: "Elegant watch for all.", category: "Unisex", sizes: ["One Size"], colors: ["Silver", "Gold"] },
    { id: 17, name: "Men's Socks", price: 9.99, image: "images/mens-socks.jpg", description: "Comfortable socks for men.", category: "Men's", sizes: ["One Size"], colors: ["Black", "White"] },
    { id: 18, name: "Women's Hat", price: 19.99, image: "images/womens-hat.jpg", description: "Stylish hat for women.", category: "Women's", sizes: ["One Size"], colors: ["White", "Beige"] },
    { id: 19, name: "Kids' Sandals", price: 22.99, image: "images/kids-sendals.jpg", description: "Light sandals for kids.", category: "Kids'", sizes: ["S", "M"], colors: ["Blue", "Red"] },
    { id: 20, name: "Men's Vest", price: 39.99, image: "images/mens-vest.jpg", description: "Sleek vest for men.", category: "Men's", sizes: ["M", "L", "XL"], colors: ["Black", "Grey"] },
    // Discounted products (10 for sales.html)
    { id: 21, name: "Men's T-Shirt", price: 29.99, image: "images/mens-t-shirts.jpg", description: "Comfortable t-shirt for men.", saleDiscount: 20, category: "Men's", sizes: ["S", "M", "L"], colors: ["Black", "White"] },
    { id: 22, name: "Women's Dress", price: 49.99, image: "images/womens-dress.jpg", description: "Elegant summer dress for women.", saleDiscount: 15, category: "Women's", sizes: ["S", "M", "L"], colors: ["Red", "Blue"] },
    { id: 23, name: "Kids' Jacket", price: 39.99, image: "images/kids-jacket.jpg", description: "Warm and stylish jacket for kids.", saleDiscount: 10, category: "Kids'", sizes: ["S", "M"], colors: ["Green", "Blue"] },
    { id: 24, name: "Men's Sneakers", price: 69.99, image: "images/mens-sneakers.jpg", description: "Stylish sneakers for men.", saleDiscount: 25, category: "Men's", sizes: ["M", "L", "XL"], colors: ["White", "Black"] },
    { id: 25, name: "Women's Handbag", price: 39.99, image: "images/womens-handbag.jpg", description: "Chic handbag for women.", saleDiscount: 10, category: "Women's", sizes: ["One Size"], colors: ["Black", "Brown"] },
    { id: 26, name: "Unisex Sunglasses", price: 34.99, image: "images/unisex-sunglasses.jpg", description: "Trendy sunglasses for all.", saleDiscount: 15, category: "Unisex", sizes: ["One Size"], colors: ["Black", "Brown"] },
    { id: 27, name: "Men's Hoodie", price: 59.99, image: "images/mens-hoodie.jpg", description: "Cozy hoodie for men.", saleDiscount: 20, category: "Men's", sizes: ["M", "L", "XL"], colors: ["Grey", "Black"] },
    { id: 28, name: "Women's Jeans", price: 44.99, image: "images/womens-jeans.jpg", description: "Trendy jeans for women.", saleDiscount: 15, category: "Women's", sizes: ["S", "M", "L"], colors: ["Blue", "Black"] },
    { id: 29, name: "Kids' T-Shirt", price: 19.99, image: "images/kids-t-shirt.jpg", description: "Soft t-shirt for kids.", saleDiscount: 10, category: "Kids'", sizes: ["S", "M"], colors: ["White", "Red"] },
    { id: 30, name: "Women's Boots", price: 69.99, image: "images/womens-boots.jpg", description: "Stylish winter boots.", saleDiscount: 25, category: "Women's", sizes: ["S", "M", "L"], colors: ["Black", "Brown"] }
];

// Cart and wishlist arrays
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Save to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Debounce utility
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Show popup with debounce
const debouncedShowPopup = debounce(function (message) {
    console.log('showPopup called with message:', message);
    const popupModal = document.getElementById('popupModal');
    const popupMessage = document.getElementById('popupMessage');
    if (popupModal && popupMessage) {
        popupMessage.textContent = message;
        popupModal.classList.remove('hidden');
    } else {
        console.error('Popup modal or message element not found');
    }
}, 300);

function showPopup(message) {
    debouncedShowPopup(message);
}

// Close popup
function closePopup() {
    console.log('closePopup called');
    const popupModal = document.getElementById('popupModal');
    if (popupModal) {
        popupModal.classList.add('hidden');
    }
}

// Theme toggle
function toggleTheme() {
    console.log('toggleTheme called');
    const themeSwitch = document.getElementById('themeSwitch');
    if (themeSwitch) {
        const isDarkMode = themeSwitch.checked;
        document.documentElement.classList.toggle('dark', isDarkMode);
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        console.log(`Theme set to: ${isDarkMode ? 'dark' : 'light'}`);
    }
}

// Initialize theme
function initializeTheme() {
    console.log('initializeTheme called');
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const themeSwitch = document.getElementById('themeSwitch');
    
    let isDarkMode = savedTheme ? savedTheme === 'dark' : prefersDarkScheme;
    
    document.documentElement.classList.toggle('dark', isDarkMode);
    console.log(`Theme applied: ${isDarkMode ? 'dark' : 'light'}, savedTheme: ${savedTheme}, prefersDarkScheme: ${prefersDarkScheme}`);
    
    if (themeSwitch) {
        themeSwitch.checked = isDarkMode;
        console.log('themeSwitch found and updated');
    } else {
        console.log('themeSwitch not found on this page');
    }
}

// Currency Converter
const currencyRates = {
    USD: 1,
    PKR: 278.50
};

let currentCurrency = localStorage.getItem('currency') || 'USD';

// Set currency without popup
function setCurrencyWithoutPopup(currency) {
    console.log(`setCurrencyWithoutPopup called with currency: ${currency}`);
    if (!currencyRates[currency]) {
        console.error('Invalid currency:', currency);
        return;
    }

    currentCurrency = currency;
    localStorage.setItem('currency', currentCurrency);

    const priceElements = document.querySelectorAll('.product-card p, #cartTotal, #orderTotal, #productPrice, .price');
    priceElements.forEach(element => {
        const priceMatch = element.textContent.match(/[$₨]?([\d.]+)/);
        if (priceMatch) {
            let price = parseFloat(priceMatch[1]);
            let usdPrice = currentCurrency === 'PKR' ? price / currencyRates[currentCurrency] : price;
            let convertedPrice = (usdPrice * currencyRates[currency]).toFixed(2);
            let symbol = currency === 'USD' ? '$' : '₨';
            element.textContent = element.textContent.replace(/[$₨]?[\d.]+/, `${symbol}${convertedPrice}`);
        }
    });

    updateCart();
    updateWishlist();
    if (document.getElementById('productName')) loadProductDetails();
    if (document.getElementById('orderId')) showOrderDetails();
}

// Convert currency with popup
function convertCurrency() {
    console.log('convertCurrency called');
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        const selectedCurrency = currencySelect.value;
        setCurrencyWithoutPopup(selectedCurrency);
        showPopup(`Prices converted to ${selectedCurrency}`);
    }
}

// User registration
function registerUser() {
    console.log('registerUser called');
    const nameInput = document.getElementById('registerName');
    const emailInput = document.getElementById('registerEmail');
    const passwordInput = document.getElementById('registerPassword');
    
    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const password = passwordInput?.value.trim() || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) return showPopup('Please enter your name.');
    if (!email) return showPopup('Please enter your email.');
    if (!emailRegex.test(email)) return showPopup('Please enter a valid email address.');
    if (!password || password.length < 6) return showPopup('Please enter a password (minimum 6 characters).');

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) return showPopup('This email is already registered.');

    users.push({ email, name, password, orderHistory: [] });
    localStorage.setItem('users', JSON.stringify(users));

    nameInput.value = '';
    emailInput.value = '';
    passwordInput.value = '';
    showPopup('Registration successful! Please log in.');
    setTimeout(() => window.location.href = 'login.html', 2000);
}

// User login
function loginUser() {
    console.log('loginUser called');
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    
    const email = emailInput?.value.trim() || '';
    const password = passwordInput?.value.trim() || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) return showPopup('Please enter your email.');
    if (!emailRegex.test(email)) return showPopup('Please enter a valid email address.');
    if (!password) return showPopup('Please enter your password.');

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) return showPopup('Invalid email or password.');

    localStorage.setItem('loggedInUser', JSON.stringify(user));
    emailInput.value = '';
    passwordInput.value = '';
    showPopup('Login successful!');
    setTimeout(() => window.location.href = 'index.html', 2000);
}

// User logout
function logoutUser() {
    console.log('logoutUser called');
    localStorage.removeItem('loggedInUser');
    cart = [];
    saveCart();
    showPopup('Logged out successfully!');
    setTimeout(() => window.location.href = 'index.html', 2000);
}

// Update account
function updateAccount() {
    console.log('updateAccount called');
    const nameInput = document.getElementById('profileName');
    const emailInput = document.getElementById('profileEmail');
    const passwordInput = document.getElementById('profilePassword');
    
    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const password = passwordInput?.value.trim() || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) return showPopup('Please enter your name.');
    if (!email) return showPopup('Please enter your email.');
    if (!emailRegex.test(email)) return showPopup('Please enter a valid email address.');
    if (password && password.length < 6) return showPopup('Password must be at least 6 characters.');

    let users = JSON.parse(localStorage.getItem('users')) || [];
    let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const oldEmail = loggedInUser.email;

    if (users.find(u => u.email === email && email !== oldEmail)) return showPopup('This email is already registered.');

    users = users.map(u => u.email === oldEmail ? { ...u, name, email, password: password || u.password } : u);
    loggedInUser = { ...loggedInUser, name, email, password: password || loggedInUser.password };
    
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
    
    showPopup('Account updated successfully!');
}

// Load profile
function loadProfile() {
    console.log('loadProfile called');
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        window.location.href = 'login.html';
        return;
    }

    const nameInput = document.getElementById('profileName');
    const emailInput = document.getElementById('profileEmail');

    if (nameInput && emailInput) {
        nameInput.value = loggedInUser.name;
        emailInput.value = loggedInUser.email;
    }
}

// Show order history
function showOrderHistory() {
    console.log('showOrderHistory called');
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const orderHistoryDiv = document.getElementById('orderHistory');

    if (!loggedInUser) {
        showPopup('Please log in to view order history.');
        window.location.href = 'login.html';
        return;
    }

    if (orderHistoryDiv) {
        orderHistoryDiv.innerHTML = '';
        const orders = loggedInUser.orderHistory || [];
        if (orders.length === 0) {
            orderHistoryDiv.innerHTML = '<p class="text-gray-600">No orders yet.</p>';
        } else {
            orders.forEach(order => {
                const div = document.createElement('div');
                div.className = 'order-card';
                div.innerHTML = `
                    <div class="order-header">
                        <div>
                            <p><strong>Order ID:</strong> ${order.id}</p>
                            <p><strong>Date:</strong> ${new Date(order.timestamp).toLocaleString()}</p>
                            <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                        </div>
                        <span class="order-toggle">Details ▼</span>
                    </div>
                    <div class="order-details">
                        <p><strong>Items:</strong></p>
                        <ul class="list-disc ml-5">
                            ${order.items.map(item => `<li>${item.name} (${item.size || 'N/A'}, ${item.color || 'N/A'}) - $${item.effectivePrice} x ${item.quantity}</li>`).join('')}
                        </ul>
                    </div>
                `;
                orderHistoryDiv.appendChild(div);
            });

            document.querySelectorAll('.order-card').forEach(card => {
                card.querySelector('.order-header').addEventListener('click', () => {
                    card.classList.toggle('active');
                });
            });
        }
    }
}

// Update navigation
function updateNavigation() {
    console.log('updateNavigation called');
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const topbar = document.getElementById('topbar');
    if (topbar) {
        topbar.innerHTML = loggedInUser ? `
            <div class="flex space-x-4">
                <a href="faqs.html" class="text-gray-300 hover:text-white">Help & FAQs</a>
                <a href="profile.html" class="text-gray-300 hover:text-white">Profile</a>
                <button onclick="logoutUser()" class="text-gray-300 hover:text-white">Logout</button>
                <a href="profile.html" class="text-gray-300 hover:text-white">
                    <i class="fas fa-user-circle"></i>
                </a>
            </div>
        ` : `
            <div class="flex space-x-4">
                <a href="faqs.html" class="text-gray-300 hover:text-white">Help & FAQs</a>
                <a href="login.html" class="text-gray-300 hover:text-white">Login</a>
                <a href="register.html" class="text-gray-300 hover:text-white">Register</a>
                <a href="profile.html" class="text-gray-300 hover:text-white">
                    <i class="fas fa-user-circle"></i>
                </a>
            </div>
        `;
    }
}

// Send contact message
function sendMessage() {
    console.log('sendMessage called');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    
    const name = nameInput?.value.trim() || '';
    const email = emailInput?.value.trim() || '';
    const message = messageInput?.value.trim() || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) return showPopup('Please enter your name.');
    if (!email) return showPopup('Please enter your email.');
    if (!emailRegex.test(email)) return showPopup('Please enter a valid email address.');
    if (!message) return showPopup('Please enter your message.');

    let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    messages.push({ name, email, message, timestamp: new Date().toISOString() });
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';
    showPopup('Message sent successfully! We will get back to you soon.');
}

// Get sale price
function getSalePrice(product) {
    return product.saleDiscount ? (product.price * (1 - product.saleDiscount / 100)).toFixed(2) : product.price.toFixed(2);
}

// Add to cart
function addToCart(productId) {
    console.log(`addToCart called with productId: ${productId}`);
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showPopup('Please log in to add items to cart.');
        setTimeout(() => window.location.href = 'login.html', 2000);
        return;
    }

    const product = products.find(p => p.id === productId);
    if (product) {
        const cartItem = cart.find(item => item.id === productId);
        const price = parseFloat(getSalePrice(product));
        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1, effectivePrice: price, size: null, color: null });
        }
        saveCart();
        showPopup(`${product.name} added to cart!`);
        updateCart();
    } else {
        console.error(`Product with ID ${productId} not found`);
    }
}

// Add to cart from product detail
function addToCartFromDetail() {
    console.log('addToCartFromDetail called');
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showPopup('Please log in to add items to cart.');
        setTimeout(() => window.location.href = 'login.html', 2000);
        return;
    }
    const productId = parseInt(new URLSearchParams(window.location.search).get('id'));
    addToCart(productId);
}

// Add to wishlist
function addToWishlist(productId) {
    console.log(`addToWishlist called with productId: ${productId}`);
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showPopup('Please log in to add items to wishlist.');
        setTimeout(() => window.location.href = 'login.html', 2000);
        return;
    }

    const product = products.find(p => p.id === productId);
    if (product && !wishlist.find(item => item.id === productId)) {
        wishlist.push(product);
        saveWishlist();
        showPopup(`${product.name} added to wishlist!`);
        updateWishlist();
    }
}

// Add to wishlist from product detail
function addToWishlistFromDetail() {
    console.log('addToWishlistFromDetail called');
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showPopup('Please log in to add items to wishlist.');
        setTimeout(() => window.location.href = 'login.html', 2000);
        return;
    }
    const productId = parseInt(new URLSearchParams(window.location.search).get('id'));
    addToWishlist(productId);
}

// Update cart item size or color
function updateCartItem(productId, field, value) {
    console.log(`updateCartItem called with productId: ${productId}, field: ${field}, value: ${value}`);
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex !== -1) {
        cart[itemIndex] = { ...cart[itemIndex], [field]: value || null };
        saveCart();
        updateCart();
        console.log(`Updated cart item:`, cart[itemIndex]);
    }
}

// Update cart display with size, color, quantity control, and minimized image
function updateCart() {
    console.log('updateCart called');
    const cartItems = document.getElementById('cartItems');
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        const isDarkMode = document.documentElement.classList.contains('dark'); // Check if dark mode is active
        cart.forEach(item => {
            const itemTotal = item.effectivePrice * item.quantity;
            total += itemTotal;
            // Get product-specific sizes and colors
            const product = products.find(p => p.id === item.id);
            const availableSizes = product.sizes || ['S', 'M', 'L', 'XL'];
            const availableColors = product.colors || ['Black', 'White', 'Blue', 'Red'];
            const div = document.createElement('div');
            div.className = 'cart-item flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white rounded-lg shadow-md mb-4';
            div.innerHTML = `
                <div class="flex items-center space-x-4 flex-1">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded" onerror="this.src='https://via.placeholder.com/64';">
                    <div>
                        <h4 class="font-semibold">${item.name}</h4>
                        <p class="text-gray-600">${currentCurrency === 'USD' ? '$' : '₨'}${(item.effectivePrice * currencyRates[currentCurrency]).toFixed(2)}</p>
                        <div class="mt-2">
                            <label class="mr-2">Size:</label>
                            <select id="size-${item.id}" class="border rounded-lg py-1 px-2" onchange="updateCartItem(${item.id}, 'size', this.value)">
                                <option value="" ${!item.size ? 'selected' : ''}>Select Size</option>
                                ${availableSizes.map(size => `<option value="${size}" ${item.size === size ? 'selected' : ''}>${size}</option>`).join('')}
                            </select>
                        </div>
                        <div class="mt-2">
                            <label class="mr-2">Color:</label>
                            <select id="color-${item.id}" class="border rounded-lg py-1 px-2" onchange="updateCartItem(${item.id}, 'color', this.value)">
                                <option value="" ${!item.color ? 'selected' : ''}>Select Color</option>
                                ${availableColors.map(color => `<option value="${color}" ${item.color === color ? 'selected' : ''}>${color}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>
                <div class="flex items-center space-x-2 mt-2 sm:mt-0">
                    <button onclick="updateQuantity(${item.id}, -1)" class="${isDarkMode ? 'bg-gray-600 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'} py-1 px-2 rounded">-</button>
                    <span class="text-lg">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="${isDarkMode ? 'bg-gray-600 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'} py-1 px-2 rounded">+</button>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(div);
        });
        const totalElement = document.getElementById('cartTotal');
        if (totalElement) {
            const convertedTotal = (total * currencyRates[currentCurrency]).toFixed(2);
            totalElement.textContent = `${currentCurrency === 'USD' ? '$' : '₨'}${convertedTotal}`;
        }
    }
}

// Update cart item quantity
function updateQuantity(productId, change) {
    console.log(`updateQuantity called with productId: ${productId}, change: ${change}`);
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        saveCart();
        updateCart();
    }
}

// Validate cart for checkout
function validateCart() {
    console.log('validateCart called, current cart:', cart);
    for (const item of cart) {
        if (!item.size || item.size === "") {
            showPopup(`Please select a size for ${item.name}.`);
            return false;
        }
        if (!item.color || item.color === "") {
            showPopup(`Please select a color for ${item.name}.`);
            return false;
        }
    }
    return true;
}

// Remove from cart
function removeFromCart(productId) {
    console.log(`removeFromCart called with productId: ${productId}`);
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

// Update wishlist display
function updateWishlist() {
    console.log('updateWishlist called');
    const wishlistItems = document.getElementById('wishlistItems');
    if (wishlistItems) {
        wishlistItems.innerHTML = '';
        wishlist.forEach(item => {
            const salePrice = getSalePrice(item);
            const convertedPrice = (salePrice * currencyRates[currentCurrency]).toFixed(2);
            const div = document.createElement('div');
            div.className = 'wishlist-item flex justify-between items-center';
            div.innerHTML = `
                <div>
                    <h4 class="font-semibold">${item.name}</h4>
                    <p>${currentCurrency === 'USD' ? '$' : '₨'}${convertedPrice}</p>
                </div>
                <div class="space-x-2">
                    <button onclick="addToCart(${item.id})" class="bg-blue-600 hover:bg-blue-700 text-white py-1 px-2 rounded-lg">Add to Cart</button>
                    <button onclick="removeFromWishlist(${item.id})" class="text-red-500 hover:text-red-700">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            wishlistItems.appendChild(div);
        });
    }
}

// Remove from wishlist
function removeFromWishlist(productId) {
    console.log(`removeFromWishlist called with productId: ${productId}`);
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    updateWishlist();
}

// Load product details
function loadProductDetails() {
    console.log('loadProductDetails called');
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));
    const product = products.find(p => p.id === productId);
    if (product) {
        document.getElementById('productName').textContent = product.name;
        const salePrice = getSalePrice(product);
        const convertedPrice = (salePrice * currencyRates[currentCurrency]).toFixed(2);
        const convertedOriginalPrice = (product.price * currencyRates[currentCurrency]).toFixed(2);
        const priceElement = document.getElementById('productPrice');
        const symbol = currentCurrency === 'USD' ? '$' : '₨';
        if (salePrice < product.price.toFixed(2)) {
            priceElement.innerHTML = `<span class="line-through text-gray-500">${symbol}${convertedOriginalPrice}</span> ${symbol}${convertedPrice}`;
        } else {
            priceElement.textContent = `${symbol}${convertedPrice}`;
        }
        document.getElementById('productDescription').textContent = product.description;
        const productImage = document.getElementById('productImage');
        if (productImage) {
            productImage.src = product.image;
            productImage.onerror = () => {
                productImage.src = 'https://via.placeholder.com/150';
                console.log(`Image not found for product ID ${productId}, using placeholder`);
            };
        }
    } else {
        console.error(`Product with ID ${productId} not found`);
    }
}

// Process payment
function processPayment() {
    console.log('processPayment called');
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showPopup('Please log in to complete your purchase.');
        setTimeout(() => window.location.href = 'login.html', 2000);
        return;
    }

    if (!validateCart()) return;

    const paymentMethod = document.getElementById('paymentMethod')?.value;
    if (!paymentMethod) {
        showPopup('Please select a payment method.');
        return;
    }
    if (paymentMethod === 'creditCard') {
        const cardNumber = document.getElementById('cardNumber')?.value;
        if (!cardNumber || cardNumber.length < 16) {
            showPopup('Please enter a valid card number.');
            return;
        }
    }

    const success = Math.random() > 0.3;
    if (success) {
        const order = {
            id: `ORD${Math.floor(Math.random() * 1000000)}`,
            items: [...cart],
            total: cart.reduce((sum, item) => sum + item.effectivePrice * item.quantity, 0),
            timestamp: new Date().toISOString()
        };
        
        let users = JSON.parse(localStorage.getItem('users')) || [];
        users = users.map(u => u.email === loggedInUser.email ? { ...u, orderHistory: [...(u.orderHistory || []), order] } : u);
        localStorage.setItem('users', JSON.stringify(users));
        
        let updatedUser = JSON.parse(localStorage.getItem('loggedInUser'));
        updatedUser.orderHistory = [...(updatedUser.orderHistory || []), order];
        localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));
        
        localStorage.setItem('lastOrder', JSON.stringify(order));
        cart = [];
        saveCart();
        window.location.href = 'ordersuccess.html';
    } else {
        localStorage.setItem('failureReason', 'Payment declined. Please check your payment details.');
        window.location.href = 'orderfailed.html';
    }
}

// Show order details
function showOrderDetails() {
    console.log('showOrderDetails called');
    const order = JSON.parse(localStorage.getItem('lastOrder'));
    if (order) {
        document.getElementById('orderId').textContent = order.id;
        const orderItems = document.getElementById('orderItems');
        orderItems.innerHTML = '';
        order.items.forEach(item => {
            const convertedPrice = (item.effectivePrice * currencyRates[currentCurrency]).toFixed(2);
            const div = document.createElement('div');
            div.innerHTML = `<p>${item.name} (${item.size || 'N/A'}, ${item.color || 'N/A'}) - ${currentCurrency === 'USD' ? '$' : '₨'}${convertedPrice} x ${item.quantity}</p>`;
            orderItems.appendChild(div);
        });
        const convertedTotal = (order.total * currencyRates[currentCurrency]).toFixed(2);
        document.getElementById('orderTotal').textContent = `${currentCurrency === 'USD' ? '$' : '₨'}${convertedTotal}`;

        // Add cancel order button and timer
        const cancelButton = document.getElementById('cancelOrderButton');
        if (cancelButton) {
            let timeLeft = 10; // 10 seconds
            cancelButton.disabled = false;
            const timerDisplay = document.getElementById('cancelTimer');
            if (timerDisplay) timerDisplay.textContent = `(${timeLeft}s)`;

            const timer = setInterval(() => {
                timeLeft--;
                if (timerDisplay) timerDisplay.textContent = `(${timeLeft}s)`;
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    cancelButton.disabled = true;
                    if (timerDisplay) timerDisplay.textContent = '(Expired)';
                }
            }, 1000);

            cancelButton.addEventListener('click', () => cancelOrder(order.id, timer));
        }
    }
}

// Cancel order
function cancelOrder(orderId, timer) {
    console.log(`cancelOrder called with orderId: ${orderId}`);
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        showPopup('Please log in to cancel the order.');
        return;
    }

    const cancelButton = document.getElementById('cancelOrderButton');
    if (cancelButton && !cancelButton.disabled) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        users = users.map(u => {
            if (u.email === loggedInUser.email) {
                u.orderHistory = u.orderHistory.filter(order => order.id !== orderId);
            }
            return u;
        });
        localStorage.setItem('users', JSON.stringify(users));

        let updatedUser = JSON.parse(localStorage.getItem('loggedInUser'));
        updatedUser.orderHistory = updatedUser.orderHistory.filter(order => order.id !== orderId);
        localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));

        localStorage.removeItem('lastOrder');
        clearInterval(timer);
        showPopup('Order cancelled successfully!');
        setTimeout(() => window.location.href = 'index.html', 2000);
    } else {
        showPopup('Cancellation window has expired.');
    }
}

// Load failure reason
function loadFailureReason() {
    console.log('loadFailureReason called');
    const reason = localStorage.getItem('failureReason') || 'Unknown error occurred.';
    document.getElementById('failureReason').textContent = reason;
}

// Subscribe to newsletter
function subscribeNewsletter() {
    console.log('subscribeNewsletter called');
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput?.value.trim() || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) return showPopup('Please enter an email address.');
    if (!emailRegex.test(email)) return showPopup('Please enter a valid email address.');

    let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
    if (subscribers.includes(email)) return showPopup('This email is already subscribed!');

    subscribers.push(email);
    localStorage.setItem('subscribers', JSON.stringify(subscribers));

    emailInput.value = '';
    showPopup('Subscribed successfully! Thank you for joining our newsletter.');
}

// Perform search
function performSearch() {
    console.log('performSearch called');
    let searchResults = document.getElementById('searchResults');
    const searchInput = document.getElementById('searchInput');

    if (!searchInput) {
        console.error('Search input element not found');
        showPopup('Search functionality is not available.');
        return;
    }

    if (!searchResults) {
        console.log('searchResults not found, creating dynamically');
        searchResults = document.createElement('div');
        searchResults.id = 'searchResults';
        searchResults.className = 'mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6';
        const mainContent = document.querySelector('main') || document.querySelector('section') || document.body;
        mainContent.insertBefore(searchResults, mainContent.firstChild);
    }

    const query = searchInput.value.trim().toLowerCase();
    console.log('Search query:', query);

    // Hide page-specific grids
    const grids = ['featuredProducts', 'shopProducts', 'salesProducts', 'cartItems'];
    grids.forEach(gridId => {
        const grid = document.getElementById(gridId);
        if (grid) grid.classList.add('hidden');
    });

    searchResults.innerHTML = '';
    if (!query) {
        showPopup('Please enter a search query.');
        searchResults.classList.add('hidden');
        grids.forEach(gridId => {
            const grid = document.getElementById(gridId);
            if (grid) grid.classList.remove('hidden');
        });
        return;
    }

    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(query));
    console.log('Filtered products:', filteredProducts);

    if (filteredProducts.length === 0) {
        searchResults.innerHTML = '<p class="text-gray-600">No products found.</p>';
    } else {
        filteredProducts.forEach(product => {
            const salePrice = getSalePrice(product);
            const convertedPrice = (salePrice * currencyRates[currentCurrency]).toFixed(2);
            const convertedOriginalPrice = (product.price * currencyRates[currentCurrency]).toFixed(2);
            const symbol = currentCurrency === 'USD' ? '$' : '₨';
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg shadow-md overflow-hidden';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/150';">
                <div class="p-4">
                    <h3 class="text-lg font-semibold">${product.name}</h3>
                    <div class="flex items-center mt-2">
                        <p class="text-gray-600 ${salePrice < product.price.toFixed(2) ? 'line-through' : ''}">${symbol}${convertedOriginalPrice}</p>
                        ${salePrice < product.price.toFixed(2) ? `<p class="text-red-600 ml-2">${symbol}${convertedPrice}</p>` : ''}
                    </div>
                    ${salePrice < product.price.toFixed(2) ? `<span class="sale-badge">${product.saleDiscount}% OFF</span>` : ''}
                    <div class="mt-4 flex justify-between">
                        <button onclick="addToCart(${product.id})" class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                            Add to Cart
                        </button>
                        <button onclick="addToWishlist(${product.id})" class="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            `;
            searchResults.appendChild(productCard);
        });
    }

    searchResults.classList.remove('hidden');
}

// Load sales products
function loadSalesProducts(category = 'All') {
    console.log(`loadSalesProducts called with category: ${category}`);
    const productGrid = document.getElementById('salesProducts');
    if (!productGrid) return;

    const searchResults = document.getElementById('searchResults');
    if (searchResults) searchResults.classList.add('hidden');

    productGrid.innerHTML = '';
    let saleProducts = products.filter(p => p.saleDiscount);
    if (category !== 'All') {
        saleProducts = saleProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (saleProducts.length === 0) {
        productGrid.innerHTML = '<p class="text-gray-600">No sale products available in this category.</p>';
    } else {
        saleProducts.forEach(product => {
            const salePrice = getSalePrice(product);
            const convertedPrice = (salePrice * currencyRates[currentCurrency]).toFixed(2);
            const convertedOriginalPrice = (product.price * currencyRates[currentCurrency]).toFixed(2);
            const symbol = currentCurrency === 'USD' ? '$' : '₨';
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg shadow-md overflow-hidden';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/150';">
                <div class="p-4">
                    <h3 class="text-lg font-semibold">${product.name}</h3>
                    <div class="flex items-center mt-2">
                        <p class="text-gray-600 line-through">${symbol}${convertedOriginalPrice}</p>
                        <p class="text-red-600 ml-2">${symbol}${convertedPrice}</p>
                    </div>
                    <span class="sale-badge">${product.saleDiscount}% OFF</span>
                    <div class="mt-4 flex justify-between">
                        <button onclick="addToCart(${product.id})" class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                            Add to Cart
                        </button>
                        <button onclick="addToWishlist(${product.id})" class="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }
    productGrid.classList.remove('hidden');
}

// Load shop products
function loadShopProducts(category = 'All') {
    console.log(`loadShopProducts called with category: ${category}`);
    const productGrid = document.getElementById('shopProducts');
    if (!productGrid) return;

    const searchResults = document.getElementById('searchResults');
    if (searchResults) searchResults.classList.add('hidden');

    productGrid.innerHTML = '';
    let filteredProducts = products.filter(p => !p.saleDiscount);
    if (category !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p class="text-gray-600">No products available in this category.</p>';
    } else {
        filteredProducts.forEach(product => {
            const salePrice = getSalePrice(product);
            const convertedPrice = (salePrice * currencyRates[currentCurrency]).toFixed(2);
            const symbol = currentCurrency === 'USD' ? '$' : '₨';
            const productCard = document.createElement('div');
            productCard.className = 'product-card bg-white rounded-lg shadow-md overflow-hidden';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/150';">
                <div class="p-4">
                    <h3 class="text-lg font-semibold">${product.name}</h3>
                    <div class="flex items-center mt-2">
                        <p class="text-gray-600">${symbol}${convertedPrice}</p>
                    </div>
                    <div class="mt-4 flex justify-between">
                        <button onclick="addToCart(${product.id})" class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                            Add to Cart
                        </button>
                        <button onclick="addToWishlist(${product.id})" class="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }
    productGrid.classList.remove('hidden');
}

// Load featured products
function loadFeaturedProducts() {
    console.log('loadFeaturedProducts called');
    const featuredGrid = document.getElementById('featuredProducts');
    if (!featuredGrid) return;

    const searchResults = document.getElementById('searchResults');
    if (searchResults) searchResults.classList.add('hidden');

    const featuredProducts = [products[0], products[1], products[20], products[21]];
    featuredGrid.innerHTML = '';
    featuredProducts.forEach(product => {
        const salePrice = getSalePrice(product);
        const convertedPrice = (salePrice * currencyRates[currentCurrency]).toFixed(2);
        const convertedOriginalPrice = (product.price * currencyRates[currentCurrency]).toFixed(2);
        const symbol = currentCurrency === 'USD' ? '$' : '₨';
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-white rounded-lg shadow-md overflow-hidden';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover" onerror="this.src='https://via.placeholder.com/150';">
            <div class="p-4">
                <h3 class="text-lg font-semibold">${product.name}</h3>
                <div class="flex items-center mt-2">
                    <p class="text-gray-600 ${salePrice < product.price.toFixed(2) ? 'line-through' : ''}">${symbol}${convertedOriginalPrice}</p>
                    ${salePrice < product.price.toFixed(2) ? `<p class="text-red-600 ml-2">${symbol}${convertedPrice}</p>` : ''}
                </div>
                ${salePrice < product.price.toFixed(2) ? `<span class="sale-badge">${product.saleDiscount}% OFF</span>` : ''}
                <div class="mt-4 flex justify-between">
                    <button onclick="addToCart(${product.id})" class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded">
                        Add to Cart
                    </button>
                    <button onclick="addToWishlist(${product.id})" class="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        featuredGrid.appendChild(productCard);
    });
    featuredGrid.classList.remove('hidden');
}

// Filter products
function filterProducts(category, page) {
    console.log(`filterProducts called with category: ${category}, page: ${page}`);
    if (page === 'shop') loadShopProducts(category);
    else if (page === 'sales') loadSalesProducts(category);
}

// Slideshow functionality
function initSlideshow() {
    console.log('initSlideshow called');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval = setInterval(nextSlide, 5000);

    function showSlide(index) {
        slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        currentSlide = index;
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) next = 0;
        showSlide(next);
    }

    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) prev = slides.length - 1;
        showSlide(prev);
    }

    const nextButton = document.querySelector('.next');
    const prevButton = document.querySelector('.prev');
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });
    }

    dots.forEach(dot => {
        if (dot) {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                showSlide(parseInt(dot.getAttribute('data-slide')));
                slideInterval = setInterval(nextSlide, 5000);
            });
        }
    });

    const slideshow = document.querySelector('.hero-slideshow');
    if (slideshow) {
        slideshow.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slideshow.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));
    }
}

// Add logo and social icons
function addLogoAndSocialIcons() {
    console.log('addLogoAndSocialIcons called');
    const nav = document.querySelector('nav');
    if (nav) {
        const logoContainer = nav.querySelector('.flex.items-center.space-x-6');
        if (logoContainer && !logoContainer.querySelector('a.logo-link')) {
            const logoLink = document.createElement('a');
            logoLink.href = 'index.html';
            logoLink.className = 'logo-link flex items-center space-x-2';
            logoLink.innerHTML = `
                <img src="images/HAWAII CLOTHING-logo (3).png" alt="HAWAII Clothing Logo" class="h-10 w-auto">
                <span class="text-xl font-bold text-gray-800">HAWAII CLOTHING</span>
            `;
            logoContainer.insertBefore(logoLink, logoContainer.firstChild);
            console.log('Logo added to header');
        }
    }

    const footer = document.querySelector('footer');
    if (footer) {
        const socialIconsContainer = footer.querySelector('div.grid > div:first-child .flex.space-x-4.mt-2');
        if (socialIconsContainer && socialIconsContainer.children.length === 0) {
            socialIconsContainer.innerHTML = `
                <a href="https://facebook.com" target="_blank">
                    <img src="images/facebook-icon.jpg" alt="Facebook Icon" class="h-6 w-6" onerror="this.src='https://via.placeholder.com/24';">
                </a>
                <a href="https://twitter.com" target="_blank">
                    <img src="images/twitter-icon.jpg" alt="Twitter Icon" class="h-6 w-6" onerror="this.src='https://via.placeholder.com/24';">
                </a>
                <a href="https://instagram.com" target="_blank">
                    <img src="images/instagram-icon.jpg" alt="Instagram Icon" class="h-6 w-6" onerror="this.src='https://via.placeholder.com/24';">
                </a>
            `;
            console.log('Social icons added to footer');
        }
    }
}

// Back button functionality
function goBack() {
    console.log('goBack called');
    window.history.back();
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded');
    try {
        addLogoAndSocialIcons();
        updateNavigation();
        if (document.getElementById('cartItems')) updateCart();
        if (document.getElementById('wishlistItems')) updateWishlist();
        if (document.getElementById('productName')) loadProductDetails();
        if (document.getElementById('orderId')) showOrderDetails();
        if (document.getElementById('failureReason')) loadFailureReason();
        if (document.getElementById('salesProducts')) loadSalesProducts();
        if (document.getElementById('shopProducts')) loadShopProducts();
        if (document.getElementById('featuredProducts')) loadFeaturedProducts();
        if (document.getElementById('profileName')) loadProfile();
        if (document.querySelector('.hero-slideshow')) initSlideshow();
        initializeTheme();

        // Initialize currency
        const savedCurrency = localStorage.getItem('currency') || 'USD';
        currentCurrency = savedCurrency;
        const currencySelect = document.getElementById('currencySelect');
        if (currencySelect) {
            currencySelect.value = savedCurrency;
        }
        setCurrencyWithoutPopup(savedCurrency);

        // Search event listeners
        const debouncedPerformSearch = debounce(performSearch, 300);
        const searchInput = document.getElementById('searchInput');
        const searchButton = document.getElementById('searchButton');
        if (searchInput) {
            searchInput.addEventListener('keypress', (event) => {
                if (event.key === 'Enter') debouncedPerformSearch();
            });
        }
        if (searchButton) {
            searchButton.addEventListener('click', debouncedPerformSearch);
        }

        // Theme switch listener
        const themeSwitch = document.getElementById('themeSwitch');
        if (themeSwitch) {
            themeSwitch.addEventListener('change', toggleTheme);
        }

        // Add keyboard shortcut for theme toggle
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 't') {
                console.log('Theme toggle triggered by Ctrl + T');
                e.preventDefault();
                toggleTheme();
            }
        });

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === '/') {
        event.preventDefault();
        console.log('Search bar focused via Ctrl + /');
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
    if (event.ctrlKey && event.shiftKey && event.key === 'C') {
        event.preventDefault();
        console.log('Navigating to cart via Ctrl + Shift + C');
        window.location.href = 'cart.html';
    }
});

        // Back button listener
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.addEventListener('click', goBack);
        }

        // Checkout validation
        const checkoutButton = document.getElementById('checkoutButton');
        if (checkoutButton) {
            checkoutButton.addEventListener('click', () => {
                if (cart.length === 0) {
                    showPopup('Your cart is empty.');
                    return;
                }
                if (validateCart()) {
                    window.location.href = 'payment.html';
                }
            });
        }
    } catch (error) {
        console.error('Initialization error:', error);
    }
});