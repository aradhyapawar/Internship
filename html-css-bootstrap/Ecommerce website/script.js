const products = [
  {
    id: 1,
    name: "Everyday Backpack",
    category: "Accessories",
    price: 1499,
    image: "assets/everyday-backpack.webp",
    background: "#e8dfd0"
  },
  {
    id: 2,
    name: "Classic Headphones",
    category: "Electronics",
    price: 2299,
    image: "assets/classic-headphones.webp",
    background: "#e4e8df"
  },
  {
    id: 3,
    name: "Minimal Wristwatch",
    category: "Accessories",
    price: 1899,
    image: "assets/minimal-wristwatch.webp",
    background: "#eee1d9"
  },
  {
    id: 4,
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 499,
    image: "assets/ceramic-mug.webp",
    background: "#e9e5d7"
  },
  {
    id: 5,
    name: "Running Sneakers",
    category: "Footwear",
    price: 2799,
    image: "assets/running-sneakers.webp",
    background: "#e0e7e9"
  },
  {
    id: 6,
    name: "Desk Plant",
    category: "Home",
    price: 349,
    image: "assets/desk-plant.webp",
    background: "#e1e9dc"
  }
];

const productGrid = document.getElementById("productGrid");
const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const closeCartButton = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const toast = document.getElementById("toast");

let cart = [];

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function renderProducts() {
  productGrid.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const art = document.createElement("div");
    art.className = "product-art";
    art.style.setProperty("--product-bg", product.background);
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    art.appendChild(image);

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.textContent = "Add to cart";
    addButton.addEventListener("click", () => addToCart(product.id));

    bottom.append(price, addButton);
    info.append(category, name, bottom);
    card.append(art, info);
    productGrid.appendChild(card);
  });
}

function addToCart(productId) {
  const item = cart.find(entry => entry.id === productId);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  renderCart();
  showToast("Product added to cart");
}

function updateQuantity(productId, change) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.id !== productId);
  }

  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(entry => entry.id !== productId);
  renderCart();
  showToast("Product removed from cart");
}

function renderCart() {
  cartItems.innerHTML = "";

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(totalPrice);
  checkoutButton.disabled = cart.length === 0;

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Your cart is empty. Add a product to get started.";
    cartItems.appendChild(empty);
    return;
  }

  cart.forEach(item => {
    const product = products.find(entry => entry.id === item.id);
    const row = document.createElement("div");
    row.className = "cart-item";

    const art = document.createElement("div");
    art.className = "cart-item-art";
    art.style.setProperty("--product-bg", product.background);
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    art.appendChild(image);

    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("span");
    price.className = "cart-item-price";
    price.textContent = formatPrice(product.price);

    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";

    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    decrease.addEventListener("click", () => updateQuantity(product.id, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `Increase ${product.name} quantity`);
    increase.addEventListener("click", () => updateQuantity(product.id, 1));

    quantityControl.append(decrease, quantity, increase);
    details.append(name, price, quantityControl);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeFromCart(product.id));

    row.append(art, details, remove);
    cartItems.appendChild(row);
  });
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
}

cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) return;
  showToast("Demo checkout: your cart is ready!");
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

renderProducts();
renderCart();
