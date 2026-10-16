// OfficeEssentials — product catalogue, filters, cart, and small interactions.
const products = [
  { id: 1, name: "Everyday Ball Pens", category: "Writing", price: 120, pack: "Pack of 10 pens", icon: "🖊️", description: "Smooth-flow pens for notes and big ideas.", tone: "tone-blue", badge: "BESTSELLER" },
  { id: 2, name: "The Daily Notebook", category: "Paper", price: 180, pack: "Pack of 3 notebooks", icon: "📓", description: "A fresh page for every bright thought.", tone: "tone-pink", badge: "DESK FAVOURITE" },
  { id: 3, name: "Premium A4 Paper", category: "Paper", price: 280, pack: "Pack of 500 sheets", icon: "📄", description: "Crisp, reliable sheets for everyday printing.", tone: "tone-yellow", badge: "WORKDAY HERO" },
  { id: 4, name: "Pocket Highlighters", category: "Writing", price: 95, pack: "Pack of 5 markers", icon: "🖍️", description: "Make the important bits stand out.", tone: "tone-lilac", badge: "" },
  { id: 5, name: "Archive Folder Set", category: "Files", price: 160, pack: "Pack of 10 folders", icon: "📁", description: "Keep every document in its happy place.", tone: "tone-blue", badge: "" },
  { id: 6, name: "The Mighty Stapler", category: "Accessories", price: 220, pack: "Pack of 1 stapler", icon: "📎", description: "A small tool that holds it all together.", tone: "tone-yellow", badge: "DESK HERO" },
  { id: 7, name: "Colour Pop Sticky Notes", category: "Paper", price: 85, pack: "Pack of 4 pads", icon: "🗒️", description: "Little reminders for your next big thing.", tone: "tone-pink", badge: "" },
  { id: 8, name: "Classic Paper Clips", category: "Accessories", price: 55, pack: "Pack of 100 clips", icon: "🖇️", description: "Keep loose ends and loose pages together.", tone: "tone-lilac", badge: "" },
  { id: 9, name: "Desktop Organiser", category: "Accessories", price: 340, pack: "Pack of 1 organiser", icon: "🗃️", description: "A tidy home for your everyday essentials.", tone: "tone-blue", badge: "TIDY DESK" },
  { id: 10, name: "Document Covers", category: "Files", price: 125, pack: "Pack of 5 covers", icon: "📂", description: "Give important papers a little protection.", tone: "tone-pink", badge: "" },
  { id: 11, name: "Sketch & Write Pencils", category: "Writing", price: 75, pack: "Pack of 12 pencils", icon: "✏️", description: "For quick sketches and careful planning.", tone: "tone-yellow", badge: "" },
  { id: 12, name: "Correction Tape Duo", category: "Accessories", price: 90, pack: "Pack of 2 tapes", icon: "🖇️", description: "A clean little fix for everyday edits.", tone: "tone-lilac", badge: "SMART PICK" }
];

let cart = [];
let activeCategory = "All";
let toastTimer;

const productGrid = document.getElementById("products");
const emptyState = document.getElementById("empty");
const searchInput = document.getElementById("search");
const categoryTabs = document.getElementById("filters");
const sortSelect = document.getElementById("sort-select");
const cartDrawer = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

const money = amount => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(amount);

function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = products.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const searchable = `${product.name} ${product.category} ${product.description} ${product.pack}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  if (sortSelect.value === "low") visible.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") visible.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "name") visible.sort((a, b) => a.name.localeCompare(b.name));
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.innerHTML = visible.map(product => `
    <article class="item">
      <div class="item-img ${product.tone}">
        ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
        <span class="item-emoji" aria-hidden="true">${product.icon}</span>
        <btn class="add-btn" data-add="${product.id}" aria-label="Add ${product.name} to bag">+</btn>
      </div>
      <div class="item-info">
        <div class="item-cat">${product.category}</div>
        <div class="item-title"><h3>${product.name}</h3><span class="price">${money(product.price)}</span></div>
        <p class="item-desc">${product.description}</p>
        <span class="pack"><span>▦</span>${product.pack}</span>
      </div>
    </article>
  `).join("");

  const hasProducts = visible.length > 0;
  emptyState.classList.toggle("hidden", hasProducts);
  productGrid.classList.toggle("hidden", !hasProducts);
  categoryTabs.querySelectorAll(".filter").forEach(tab => {
    if (tab.dataset.category === "All") tab.querySelector("span").textContent = products.length;
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
  showToast(`${product.name} added to your bag`);
}

function changeQuantity(id, change) {
  const item = cart.find(product => product.id === Number(id));
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== Number(id));
  renderCart();
}

function removeFromCart(id) {
  const item = cart.find(product => product.id === Number(id));
  cart = cart.filter(product => product.id !== Number(id));
  renderCart();
  if (item) showToast(`${item.name} removed from your bag`);
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cart-count").textContent = itemCount;
  document.getElementById("drawer-count").textContent = `(${itemCount})`;
  document.getElementById("cart-total").textContent = money(total);

  const empty = cart.length === 0;
  document.getElementById("cart-empty").classList.toggle("hidden", !empty);
  document.getElementById("cart-foot").classList.toggle("hidden", empty);
  document.getElementById("cart-list").innerHTML = cart.map(item => `
    <article class="cart-row">
      <div class="cart-product-icon">${item.icon}</div>
      <div>
        <div class="cart-product-name">${item.name}</div>
        <div class="cart-product-pack">${item.pack}</div>
        <div class="cart-product-price">${money(item.price * item.quantity)}</div>
        <div class="cart-qty">
          <btn data-qty="${item.id}" data-change="-1" aria-label="Decrease ${item.name} quantity">−</btn>
          <span>${item.quantity}</span>
          <btn data-qty="${item.id}" data-change="1" aria-label="Increase ${item.name} quantity">+</btn>
        </div>
        <btn class="cart-remove" data-remove="${item.id}">Remove</btn>
      </div>
      <span class="cart-product-price">${money(item.price)}</span>
    </article>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

categoryTabs.addEventListener("click", event => {
  const tab = event.target.closest("[data-category]");
  if (!tab) return;
  activeCategory = tab.dataset.category;
  categoryTabs.querySelectorAll(".filter").forEach(btn => btn.classList.toggle("active", btn === tab));
  renderProducts();
});

productGrid.addEventListener("click", event => {
  const btn = event.target.closest("[data-add]");
  if (btn) addToCart(btn.dataset.add);
});

document.getElementById("cart-list").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) changeQuantity(quantityButton.dataset.qty, Number(quantityButton.dataset.change));
  if (removeButton) removeFromCart(removeButton.dataset.remove);
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.getElementById("reset-filters").addEventListener("click", () => {
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";
  categoryTabs.querySelectorAll(".filter").forEach(tab => tab.classList.toggle("active", tab.dataset.category === "All"));
  renderProducts();
});
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("continue-shopping").addEventListener("click", () => {
  closeCart();
  document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("checkout").addEventListener("click", () => {
  showToast("Demo checkout only — payment is not enabled.");
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

document.getElementById("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("newsletter-email");
  document.getElementById("newsletter-message").textContent =
    `Thanks! ${email.value} has been added to this demo list.`;
  email.value = "";
});

document.getElementById("menu-btn").addEventListener("click", () => {
  document.querySelector(".nav").classList.toggle("open");
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".nav").classList.remove("open");
}));

renderProducts();
renderCart();
