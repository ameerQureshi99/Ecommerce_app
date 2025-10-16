const products = [
    { id: 1, name: 'Designer Jacket', price: 129.99, category: 'clothing', icon: '🧥', rating: 5 },
    { id: 2, name: 'Luxury Watch', price: 299.99, category: 'accessories', icon: '⌚', rating: 5 },
    { id: 3, name: 'Running Shoes', price: 89.99, category: 'shoes', icon: '👟', rating: 4 },
    { id: 4, name: 'Leather Bag', price: 159.99, category: 'accessories', icon: '👜', rating: 5 },
    { id: 5, name: 'Denim Jeans', price: 79.99, category: 'clothing', icon: '👖', rating: 4 },
    { id: 6, name: 'Sunglasses', price: 119.99, category: 'accessories', icon: '🕶️', rating: 5 },
    { id: 7, name: 'Casual Sneakers', price: 99.99, category: 'shoes', icon: '👞', rating: 4 },
    { id: 8, name: 'Summer Dress', price: 149.99, category: 'clothing', icon: '👗', rating: 5 },
    { id: 9, name: 'Leather Boots', price: 189.99, category: 'shoes', icon: '🥾', rating: 5 },
    { id: 10, name: 'Wool Scarf', price: 49.99, category: 'accessories', icon: '🧣', rating: 4 },
    { id: 11, name: 'Winter Coat', price: 249.99, category: 'clothing', icon: '🧥', rating: 5 },
    { id: 12, name: 'Baseball Cap', price: 34.99, category: 'accessories', icon: '🧢', rating: 4 }
];

let cart = [];
let currentFilter = 'all';

function displayProducts(filter = 'all') {
    const container = document.getElementById('productsContainer');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${'⭐'.repeat(product.rating)}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts(category) {
    currentFilter = category;
    displayProducts(category);
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartCount();
    showNotification('Added to cart!');
}

function updateCartCount() {
    document.querySelector('.cart-count').textContent = cart.length;
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    if (modal.style.display === 'flex') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'flex';
        displayCart();
    }
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.innerHTML = '';
        return;
    }
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-icon">${item.icon}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.innerHTML = `Total: $${total.toFixed(2)}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your purchase! Total: $' + cart.reduce((sum, item) => sum + item.price, 0).toFixed(2));
    cart = [];
    updateCartCount();
    toggleCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 2000;
        animation: slideIn 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Initial display
displayProducts();
