
const products = [
    {
        id: 1,
        name: "Premium Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Classic Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Urban Sneakers",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Travel Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Digital Camera",
        price: 3999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 6,
        name: "Classic Sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    }
];

let cart = [];

// Display products
function displayProducts() {
    const container = document.getElementById("products-container");

    container.innerHTML = products.map(product => `
        <div class="product">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-details">
                <h3>${product.name}</h3>
                <p>₹${product.price.toLocaleString("en-IN")}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    + Add to Cart
                </button>
            </div>
        </div>
    `).join("");
}

// Add product
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Increase quantity
function increaseQuantity(id) {
    const item = cart.find(p => p.id === id);
    if (item) item.quantity++;
    updateCart();
}

// Decrease quantity
function decreaseQuantity(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== id);
        }
    }

    updateCart();
}

// Remove product
function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

// Update cart
function updateCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const countElement = document.getElementById("cart-count");

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    countElement.textContent = totalItems;
    totalElement.textContent = totalPrice.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <span>🛍️</span>
                <h3>Your cart is waiting</h3>
                <p>Add something you love to get started.</p>
            </div>
        `;
        return;
    }

    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString("en-IN")} per item</p>
            </div>

            <div class="quantity">
                <button onclick="decreaseQuantity(${item.id})">−</button>
                <span>${item.quantity}</span>
                <button onclick="increaseQuantity(${item.id})">+</button>
            </div>

            <strong class="item-price">
                ₹${(item.price * item.quantity).toLocaleString("en-IN")}
            </strong>

            <button class="remove"
                onclick="removeItem(${item.id})">
                Remove ✕
            </button>

        </div>
    `).join("");
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Thank you for shopping with VERDANT!\n" +
        "Your total amount is ₹" + total.toLocaleString("en-IN")
    );

    cart = [];
    updateCart();
}

// Initialize
displayProducts();
updateCart();
