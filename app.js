const products = [
  {
    id: 1,
    name: "Studio Wireless Headphones",
    price: 149.99,
    image: "https://plus.unsplash.com/premium_photo-1779667845587-3e1f1eb7cc0f?q=80&w=663&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    category: "Audio",
    rating: 4.8,
    stock: 18
  },
  {
    id: 2,
    name: "ANC Earbuds & Case",
    price: 119.0,
    image: "https://media.istockphoto.com/id/2183586044/photo/black-headphones-isolated-on-white-background.jpg?s=1024x1024&w=is&k=20&c=EmLxm4dmS3C5whEZ00iOX-Gc-rxfunDqeNFmlS8AR_E=",
    category: "Audio",
    rating: 4.6,
    stock: 25
  },
  
  {
    id: 3,
    name: "Titanium Fitness Smartwatch",
    price: 279.0,
    image: "https://images.unsplash.com/photo-1736417670848-a2b516cb9aa3?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    category: "Wearables",
    rating: 4.9,
    stock: 12
  },
  {
    id: 4,
    name: "AMOLED Sport Watch",
    price: 229.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNfzefE37Miw9fB1t9hIdDMdKz79kuz7-00bDuOd08cg&s=10",
    category: "Wearables",
    rating: 4.7,
    stock: 9
  },
  {
    id: 5,
    name: "Trail Cushion Running Shoes",
    price: 134.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHIHGdWyGx7wmFIZf-SnXqa3x5wTcLI99-pWWyV_ku0tIWOoGsH0eNViTu&s=10",
    category: "Footwear",
    rating: 4.5,
    stock: 30
  },
  {
    id: 6,
    name: "Road Tempo Trainers",
    price: 124.0,
    image: "https://media.istockphoto.com/id/2288849472/photo/running-shoe-levitating-on-blue-background-modern-athletic-footwear-for-fitness-sport-and.jpg?s=1024x1024&w=is&k=20&c=kBP4u0h5sj0qRGFUciJbMzhmMjATUCYszSUHY_KUWKw=",
    category: "Footwear",
    rating: 4.4,
    stock: 14
  },
  {
    id: 7,
    name: "Urban Commuter Backpack",
    price: 89.0,
    image: "https://aodour.pk/cdn/shop/files/O1CN01nv9moD1s546iZSHoW__2218472685714-0-cib.jpg?v=1786573561&width=800",
    category: "Bags",
    rating: 4.7,
    stock: 22
  },
  {
    id: 8,
    name: "Compact Espresso Maker",
    price: 199.0,
    image: "https://media.istockphoto.com/id/2291899968/photo/italian-coffee-machine-at-cafe-bar-counter.jpg?s=1024x1024&w=is&k=20&c=GBgUVCufOoOFm2j4oBqivLEWBdQDq-GuPiVPLiQXb24=",
    category: "Kitchen",
    rating: 4.8,
    stock: 7
  },
  {
    id: 9,
    name: "75% Mechanical Keyboard",
    price: 109.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPNZy9Aovbk0iWNKgodkmMi9yX9x1YQkm7ZRuQGONVeA&s=10",
    category: "Electronics",
    rating: 4.6,
    stock: 16
  },
  {
    id: 10,
    name: "Minimalist Wood Desk Lamp",
    price: 64.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz7iRgZom9un1Az0xJiPTRXW7P3V3zLizmjYh1MJ1_C9Ag7be4jzJkY14&s=10",
    category: "Home Office",
    rating: 4.5,
    stock: 19
  }
];

let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch {
  cart = [];
}
let discountRate = 0;
let toastTimer;

const $ = id => document.getElementById(id);
const findProduct = id => products.find(p => p.id === id);

// Open & Close Cart Drawer
function openCart() {
  $("cartDrawer").classList.add("open");
  $("cartOverlay").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("cartOverlay").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

function showToast(text) {
  const toast = $("toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// Category options
const categories = ["All", ...new Set(products.map(p => p.category))];
$("category").innerHTML = categories.map(c => `<option value="${c}">${c}</option>`).join("");

function renderProducts() {
  const text = $("search").value.toLowerCase().trim();
  const category = $("category").value;
  const order = $("sort").value;

  const list = products.filter(p =>
    p.name.toLowerCase().includes(text) &&
    (category === "All" || p.category === category)
  );
  if (order) list.sort((a, b) => order === "low" ? a.price - b.price : b.price - a.price);

  $("productList").innerHTML = list.map(p => {
    const added = cart.some(item => item.id === p.id);
    return `
      <article class="product-card">
        <div class="img-wrap">
          <img class="product-img" src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <span class="product-category">${p.category}</span>
        <h3 class="product-title">${p.name}</h3>
        <div class="price-row">
          <span class="price">$${p.price.toFixed(2)}</span>
          <span class="rating">★ ${p.rating}</span>
        </div>
        <button class="btn btn-primary full-width" type="button" data-action="add" data-id="${p.id}">
          ${added ? "Add one more" : "Add to cart"}
        </button>
      </article>
    `;
  }).join("") || `<p class="empty-state">No products found. Try another search.</p>`;
}

function renderCart() {
  $("cartItems").innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <img class="cart-img" src="${p.image}" alt="${p.name}">
          <div>
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">$${(p.price * item.quantity).toFixed(2)}</div>
          </div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-action="decrease" data-id="${p.id}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" type="button" data-action="add" data-id="${p.id}">+</button>
          <button class="qty-btn remove" type="button" data-action="remove" data-id="${p.id}">✕</button>
        </div>
      </div>
    `;
  }).join("") || `<p class="cart-empty">Your cart is empty.<br>Add products to see your total.</p>`;

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
  const discount = subtotal * discountRate;
  const delivery = subtotal === 0 || subtotal >= 300 ? 0 : 10;
  const total = subtotal - discount + delivery;

  $("cartCount").textContent = count;
  $("summary").innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div class="summary-row"><span>Discount</span><span>-$${discount.toFixed(2)}</span></div>
    <div class="summary-row"><span>Delivery <small>(free from $300)</small></span><span>$${delivery.toFixed(2)}</span></div>
    <div class="summary-row total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
  `;
}

function update() {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch {}
  renderProducts();
  renderCart();
}

$("cartToggle").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeCart();
});


document.addEventListener("click", e => {
  const button = e.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;
  const item = cart.find(i => i.id === id);
  const product = findProduct(id);

  $("message").textContent = "";
  $("message").classList.remove("error");

  if (action === "add") {
    if (!item) {
      cart.push({ id, quantity: 1 });
      showToast(`${product.name} added to cart`);
    } else if (item.quantity < product.stock) {
      item.quantity++;
      showToast(`Updated ${product.name} quantity`);
    } else {
      $("message").textContent = "No more stock for this item.";
      $("message").classList.add("error");
    }
  }
  if (action === "decrease" && item) item.quantity--;
  if (action === "remove" && item) item.quantity = 0;

  cart = cart.filter(i => i.quantity > 0);
  update();
});

$("search").addEventListener("input", renderProducts);
$("category").addEventListener("change", renderProducts);
$("sort").addEventListener("change", renderProducts);

$("applyCoupon").addEventListener("click", () => {
  const valid = $("coupon").value.trim().toUpperCase() === "SAVE10";
  discountRate = valid ? 0.1 : 0;
  $("message").textContent = valid ? "Coupon applied: 10% off!" : "Invalid coupon. Try SAVE10.";
  $("message").classList.toggle("error", !valid);
  renderCart();
});

$("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  if (cart.length === 0) {
    $("message").textContent = "Add a product before placing the order.";
    $("message").classList.add("error");
    return;
  }
  $("message").classList.remove("error");
  $("message").textContent = `Thank you, ${$("customerName").value}! Your demo order is placed.`;
  cart = [];
  discountRate = 0;
  e.target.reset();
  $("coupon").value = "";
  update();
});

update();