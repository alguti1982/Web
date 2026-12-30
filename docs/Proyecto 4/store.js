// Sample product catalog
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "./Imagenes/MQTR3.jpg",
    alt: "Wireless over-ear headphones"
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 129.50,
    image: "./Imagenes/s-l1200.jpg",
    alt: "Compact mechanical keyboard"
  },
  {
    id: 3,
    name: "USB-C Hub",
    price: 34.00,
    image: "./Imagenes/61Nb935ZpsL.jpg",
    alt: "Aluminum USB-C multiport hub"
  }
];

// Load existing cart from localStorage or initialize empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Render product catalog
function renderProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.alt}" class="product-img" />
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join("");
}

// Add item or increment quantity
function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, quantity: 1 });
  }
  saveAndRenderCart();
}

// Change item quantity (+1 or -1)
function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveAndRenderCart();
  }
}

// Remove item completely
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveAndRenderCart();
}

// Save to localStorage and update UI
function saveAndRenderCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.textContent = "0.00";
    cartCount.textContent = "0";
    return;
  }

  let total = 0;
  let count = 0;

  cartItems.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    count += item.quantity;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.alt}" style="width: 40px; height: 40px; object-fit: cover;" />
        <strong>${item.name}</strong> - $${item.price.toFixed(2)} x ${item.quantity}
        <div>
          <button onclick="updateQuantity(${item.id}, -1)">-</button>
          <button onclick="updateQuantity(${item.id}, 1)">+</button>
          <button onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = count;
}

// Simulated checkout
function checkout() {
  if (cart.length === 0) return alert("Your cart is empty!");
  alert(`Order placed! Total charged: $${document.getElementById("cart-total").textContent}`);
  cart = [];
  saveAndRenderCart();
}

// Initialize store
renderProducts();
saveAndRenderCart();