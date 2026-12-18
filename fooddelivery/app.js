const menuItems = [
  { id: 1, name: "Margherita Pizza", category: "Pizza", price: 299, time: "25 min", rating: "4.8", description: "Classic tomato, mozzarella and fresh basil.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Smoky Paneer Burger", category: "Burgers", price: 219, time: "20 min", rating: "4.7", description: "Grilled paneer, crunchy slaw and smoky sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Garden Pesto Pasta", category: "Pasta", price: 249, time: "22 min", rating: "4.9", description: "Penne, basil pesto, cherry tomato and parmesan.", image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Dragon Roll", category: "Asian", price: 349, time: "30 min", rating: "4.8", description: "Avocado, cucumber and spicy sushi roll.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Green Goddess Bowl", category: "Healthy", price: 239, time: "18 min", rating: "4.6", description: "Avocado, quinoa, greens and sesame dressing.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Peri Peri Chicken", category: "Chicken", price: 329, time: "28 min", rating: "4.9", description: "Flame-grilled chicken with spicy peri peri.", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "Loaded Veggie Tacos", category: "Mexican", price: 199, time: "19 min", rating: "4.7", description: "Three tacos packed with beans and fresh salsa.", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "Chocolate Dream", category: "Desserts", price: 179, time: "15 min", rating: "4.9", description: "Rich chocolate cake with silky ganache.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80" }
];

const getCart = () => JSON.parse(localStorage.getItem("quickbiteCart") || "[]");
const saveCart = (cart) => localStorage.setItem("quickbiteCart", JSON.stringify(cart));
const money = (value) => `₹${value.toLocaleString("en-IN")}`;

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("#cartCount").forEach((element) => element.textContent = count);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(id) {
  const item = menuItems.find((food) => food.id === id);
  const cart = getCart();
  const existing = cart.find((entry) => entry.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...item, quantity: 1 });
  saveCart(cart);
  updateCartCount();
  showToast(`${item.name} added to cart`);
}

function initHome() {
  const grid = document.getElementById("menuGrid");
  const categoryRow = document.getElementById("categoryRow");
  const search = document.getElementById("searchInput");
  const empty = document.getElementById("emptyState");
  let activeCategory = "All";

  ["All", ...new Set(menuItems.map((item) => item.category))].forEach((category) => {
    const button = document.createElement("button");
    button.className = `category${category === "All" ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      categoryRow.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      renderMenu();
    });
    categoryRow.appendChild(button);
  });

  function renderMenu() {
    const query = search.value.trim().toLowerCase();
    const filtered = menuItems.filter((item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      (`${item.name} ${item.description}`.toLowerCase().includes(query))
    );
    grid.innerHTML = filtered.map((item) => `
      <article class="food-card">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="food-card-body">
          <div class="food-card-meta"><span>${item.time}</span><span>★ ${item.rating}</span></div>
          <h3>${item.name}</h3><p>${item.description}</p>
          <div class="food-card-bottom"><strong>${money(item.price)}</strong><button class="add-button" data-id="${item.id}" aria-label="Add ${item.name} to cart">+</button></div>
        </div>
      </article>`).join("");
    empty.hidden = filtered.length > 0;
  }

  grid.addEventListener("click", (event) => {
    const button = event.target.closest(".add-button");
    if (button) addToCart(Number(button.dataset.id));
  });
  search.addEventListener("input", renderMenu);
  renderMenu();
}

function changeQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  saveCart(cart);
  initCart();
}

function initCart() {
  const cart = getCart();
  const container = document.getElementById("cartItems");
  const empty = document.getElementById("emptyCart");
  const checkout = document.querySelector(".checkout-card");
  container.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><h3>${item.name}</h3><p>${item.category}</p><div class="quantity">
        <button data-action="minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
        <b>${item.quantity}</b>
        <button data-action="plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
      </div></div>
      <div class="cart-price"><strong>${money(item.price * item.quantity)}</strong><button class="remove" data-action="remove" data-id="${item.id}">Remove</button></div>
    </article>`).join("");
  empty.hidden = cart.length > 0;
  checkout.hidden = cart.length === 0;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal > 0 ? 49 : 0;
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("delivery").textContent = money(delivery);
  document.getElementById("total").textContent = money(subtotal + delivery);
  updateCartCount();

  container.onclick = (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === "plus") changeQuantity(id, 1);
    if (button.dataset.action === "minus") changeQuantity(id, -1);
    if (button.dataset.action === "remove") {
      saveCart(getCart().filter((item) => item.id !== id));
      initCart();
    }
  };

  document.getElementById("checkoutForm").onsubmit = async (event) => {
    event.preventDefault();
    const message = document.getElementById("formMessage");
    const submit = event.currentTarget.querySelector("button");
    submit.disabled = true;
    submit.textContent = "Placing order...";
    const form = new FormData(event.currentTarget);
    const order = {
      customerName: form.get("name"),
      address: form.get("address"),
      items: cart,
      total: subtotal + delivery
    };
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });
      if (!response.ok) throw new Error("Unable to place order");
      saveCart([]);
      window.location.href = "/orders";
    } catch (error) {
      message.textContent = "Could not place your order. Please try again.";
      submit.disabled = false;
      submit.innerHTML = "Place order <span>→</span>";
    }
  };
}

async function initOrders() {
  const container = document.getElementById("ordersList");
  try {
    const response = await fetch("/api/orders");
    if (!response.ok) throw new Error();
    const orders = await response.json();
    if (!orders.length) {
      container.innerHTML = `<div class="no-orders"><h2>No orders yet</h2><p>Your delicious journey starts with the first bite.</p><a class="button primary" href="/#menu">Browse menu</a></div>`;
      return;
    }
    container.innerHTML = orders.reverse().map((order) => `
      <article class="order-card">
        <div class="order-head"><h3>Order #${order.id}</h3><span class="status">${order.status}</span></div>
        <div class="order-details">
          <div><p><b>${order.customerName}</b> · ${order.address}</p><p class="order-items">${order.items.map((item) => `${item.quantity}× ${item.name}`).join(", ")}</p><p>${new Date(order.createdAt).toLocaleString("en-IN")}</p></div>
          <strong>${money(order.total)}</strong>
        </div>
      </article>`).join("");
  } catch {
    container.innerHTML = `<div class="no-orders"><h2>Orders unavailable</h2><p>Please refresh the page to try again.</p></div>`;
  }
}

updateCartCount();
if (document.body.dataset.page === "home") initHome();
if (document.body.dataset.page === "cart") initCart();
if (document.body.dataset.page === "orders") initOrders();
