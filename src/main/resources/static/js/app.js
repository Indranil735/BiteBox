const state = {
    restaurants: [],
    cities: [],
    selectedCity: "All India",
    selectedCuisine: "All",
    searchQuery: "",
    pureVeg: false,
    currentRestaurant: null,
    currentMenu: [],
    cart: [], // [{ menuItemId, itemName, price, veg, restaurantId, restaurantName, quantity }]
    user: null
};

document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all([loadCities(), checkSession()]);
    await loadRestaurants();

    document.getElementById("citySelect").addEventListener("change", (e) => {
        state.selectedCity = e.target.value;
        loadRestaurants();
    });

    document.getElementById("navSearchInput").addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        loadRestaurants();
    });

    document.getElementById("pureVegToggle").addEventListener("change", (e) => {
        state.pureVeg = e.target.checked;
        loadRestaurants();
    });

    document.querySelectorAll("#cuisineChips .chip").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#cuisineChips .chip").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            state.selectedCuisine = btn.dataset.cuisine;
            loadRestaurants();
        });
    });
});

function showHome() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadCities() {
    const res = await fetch("/api/restaurants/cities");
    state.cities = await res.json();

    const select = document.getElementById("citySelect");
    const heroChips = document.getElementById("heroCityChips");
    heroChips.innerHTML = "";

    state.cities.forEach((city) => {
        const opt = document.createElement("option");
        opt.value = city;
        opt.textContent = city;
        select.appendChild(opt);

        const btn = document.createElement("button");
        btn.className = "hero-city-btn";
        btn.textContent = city;
        btn.onclick = () => {
            state.selectedCity = city;
            select.value = city;
            loadRestaurants();
            document.querySelector(".restaurants-section").scrollIntoView({ behavior: "smooth" });
        };
        heroChips.appendChild(btn);
    });
}

function applyHeroSearch() {
    state.searchQuery = document.getElementById("heroSearchInput").value;
    document.getElementById("navSearchInput").value = state.searchQuery;
    loadRestaurants();
    document.querySelector(".restaurants-section").scrollIntoView({ behavior: "smooth" });
}

async function loadRestaurants() {
    const params = new URLSearchParams();
    if (state.selectedCity !== "All India") params.set("city", state.selectedCity);
    if (state.selectedCuisine !== "All") params.set("cuisine", state.selectedCuisine);
    if (state.searchQuery.trim()) params.set("search", state.searchQuery.trim());
    if (state.pureVeg) params.set("pureVeg", "true");

    const res = await fetch(`/api/restaurants?${params.toString()}`);
    state.restaurants = await res.json();
    renderRestaurants();
}

function renderRestaurants() {
    const grid = document.getElementById("restaurantGrid");
    const heading = document.getElementById("restaurantsHeading");
    const count = document.getElementById("resultCount");

    heading.textContent = state.selectedCity === "All India"
        ? "Top Restaurants in India"
        : `Top Restaurants in ${state.selectedCity}`;
    count.textContent = `${state.restaurants.length} restaurant${state.restaurants.length === 1 ? "" : "s"}`;

    if (state.restaurants.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;background:#fff;border-radius:14px;">No Indian restaurants match your filter. Try clearing search or city!</div>`;
        return;
    }

    grid.innerHTML = state.restaurants.map((r) => `
        <div class="rest-card" onclick="openMenuModal(${r.id})">
            <div class="rest-img-wrap">
                <img src="${r.imageUrl}" alt="${r.name}" loading="lazy">
                ${r.offerTag ? `<div class="offer-badge">${r.offerTag}</div>` : ""}
                ${r.pureVeg ? `<div class="veg-pill">PURE VEG</div>` : ""}
            </div>
            <div class="rest-body">
                <div class="rest-top">
                    <div class="rest-name">${r.name}</div>
                    <div class="rating-pill">&#9733; ${r.rating}</div>
                </div>
                <div class="rest-cuisine">${r.cuisineType}</div>
                <div class="rest-meta">
                    <span>📍 ${r.city}</span>
                    <span>🕒 ${r.deliveryTime} mins</span>
                    <span>₹${r.costForTwo} for two</span>
                </div>
            </div>
        </div>
    `).join("");
}

async function openMenuModal(restaurantId) {
    const restRes = await fetch(`/api/restaurants/${restaurantId}`);
    state.currentRestaurant = await restRes.json();
    document.getElementById("menuVegToggle").checked = false;

    document.getElementById("menuModalHeader").innerHTML = `
        <h2>${state.currentRestaurant.name}</h2>
        <p>${state.currentRestaurant.cuisineType} &bull; ${state.currentRestaurant.address} &bull; ★ ${state.currentRestaurant.rating} &bull; ${state.currentRestaurant.deliveryTime} mins</p>
    `;

    await reloadCurrentMenu();
    document.getElementById("menuModal").classList.add("open");
}

async function reloadCurrentMenu() {
    if (!state.currentRestaurant) return;
    const vegOnly = document.getElementById("menuVegToggle").checked;
    const res = await fetch(`/api/restaurants/${state.currentRestaurant.id}/menu?vegOnly=${vegOnly}`);
    state.currentMenu = await res.json();
    renderMenuItems();
}

function renderMenuItems() {
    const container = document.getElementById("menuItemsContainer");
    if (state.currentMenu.length === 0) {
        container.innerHTML = `<p style="padding:20px;text-align:center;color:#6b7280;">No matching dishes found.</p>`;
        return;
    }

    container.innerHTML = state.currentMenu.map((item) => {
        const inCart = state.cart.find((c) => c.menuItemId === item.id);
        const qty = inCart ? inCart.quantity : 0;

        return `
        <div class="menu-item-card">
            <div>
                <div class="dish-flags">
                    <span class="${item.veg ? "veg-dot" : "nonveg-dot"}"></span>
                    ${item.bestseller ? `<span class="bestseller-tag">★ Bestseller</span>` : ""}
                    <span style="font-size:0.75rem;color:#6b7280;font-weight:600;">${item.category}</span>
                </div>
                <div class="dish-title">${item.itemName}</div>
                <div class="dish-price">₹${Number(item.price).toFixed(2)}</div>
                <div class="dish-desc">${item.description || ""}</div>
            </div>
            <div class="dish-action">
                <img src="${item.imageUrl}" alt="${item.itemName}" loading="lazy">
                ${qty === 0
                    ? `<button class="add-btn" onclick="addToCart(${item.id})">ADD</button>`
                    : `<div class="stepper">
                            <button onclick="updateQty(${item.id}, -1)">-</button>
                            <span>${qty}</span>
                            <button onclick="updateQty(${item.id}, 1)">+</button>
                       </div>`
                }
            </div>
        </div>
        `;
    }).join("");
}

function addToCart(menuItemId) {
    const item = state.currentMenu.find((m) => m.id === menuItemId);
    if (!item || !state.currentRestaurant) return;

    if (state.cart.length > 0 && state.cart[0].restaurantId !== state.currentRestaurant.id) {
        state.cart = [];
        showToast(`Cleared previous cart for ${state.currentRestaurant.name}`);
    }

    const existing = state.cart.find((c) => c.menuItemId === item.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({
            menuItemId: item.id,
            itemName: item.itemName,
            price: Number(item.price),
            veg: item.veg,
            restaurantId: state.currentRestaurant.id,
            restaurantName: state.currentRestaurant.name,
            quantity: 1
        });
    }

    updateCartUI();
    renderMenuItems();
    showToast(`Added ${item.itemName} to cart`);
}

function updateQty(menuItemId, delta) {
    const idx = state.cart.findIndex((c) => c.menuItemId === menuItemId);
    if (idx === -1) return;
    state.cart[idx].quantity += delta;
    if (state.cart[idx].quantity <= 0) {
        state.cart.splice(idx, 1);
    }
    updateCartUI();
    if (state.currentRestaurant) renderMenuItems();
    renderCartDrawer();
}

function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cartCount").textContent = totalCount;
}

function openCartDrawer() {
    renderCartDrawer();
    document.getElementById("cartBackdrop").classList.add("open");
    document.getElementById("cartDrawer").classList.add("open");
}

function closeCartDrawer() {
    document.getElementById("cartBackdrop").classList.remove("open");
    document.getElementById("cartDrawer").classList.remove("open");
}

function renderCartDrawer() {
    const body = document.getElementById("cartBody");
    if (state.cart.length === 0) {
        body.innerHTML = `<div style="text-align:center;padding:50px 10px;color:#6b7280;">
            <div style="font-size:2.4rem;margin-bottom:10px;">🍽️</div>
            <h3>Your cart is empty</h3>
            <p style="font-size:0.88rem;margin-top:6px;">Pick an Indian restaurant and add your favourite dishes!</p>
        </div>`;
        return;
    }

    const subtotal = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
    const deliveryFee = subtotal >= 499 ? 0 : 35;
    const gst = +(subtotal * 0.05).toFixed(2);
    const total = +(subtotal + deliveryFee + gst).toFixed(2);
    const defaultAddress = state.user ? `${state.user.address}, ${state.user.city}` : "100 Feet Road, Indiranagar, Bengaluru";

    body.innerHTML = `
        <div style="font-weight:800;font-size:0.95rem;margin-bottom:12px;color:#fc8019;">
            Ordering from ${state.cart[0].restaurantName}
        </div>
        ${state.cart.map((c) => `
            <div class="cart-item-row">
                <div>
                    <div style="font-weight:600;font-size:0.92rem;">${c.itemName}</div>
                    <div style="font-size:0.82rem;color:#6b7280;">₹${c.price.toFixed(2)} &times; ${c.quantity}</div>
                </div>
                <div class="stepper">
                    <button onclick="updateQty(${c.menuItemId}, -1)">-</button>
                    <span>${c.quantity}</span>
                    <button onclick="updateQty(${c.menuItemId}, 1)">+</button>
                </div>
            </div>
        `).join("")}

        <div class="bill-box">
            <div class="bill-row"><span>Item Subtotal</span><span>₹${subtotal.toFixed(2)}</span></div>
            <div class="bill-row"><span>Delivery Fee ${deliveryFee === 0 ? "(Free above ₹499)" : ""}</span><span>₹${deliveryFee.toFixed(2)}</span></div>
            <div class="bill-row"><span>GST (5%)</span><span>₹${gst.toFixed(2)}</span></div>
            <div class="bill-row bill-total"><span>To Pay</span><span>₹${total.toFixed(2)}</span></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
            <label style="font-size:0.84rem;font-weight:700;">Delivery Address</label>
            <input id="checkoutAddress" class="checkout-input" value="${defaultAddress}">
            <label style="font-size:0.84rem;font-weight:700;">Payment Method</label>
            <select id="checkoutPayment" class="checkout-input">
                <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                <option value="CARD">Credit / Debit Card</option>
                <option value="COD">Cash on Delivery</option>
            </select>
            <button class="btn-primary full" onclick="placeOrder()">Place Order &bull; ₹${total.toFixed(2)}</button>
        </div>
    `;
}

async function placeOrder() {
    if (!state.user) {
        closeCartDrawer();
        openAuthModal();
        showToast("Please sign in to place your order");
        return;
    }

    const payload = {
        restaurantId: state.cart[0].restaurantId,
        deliveryAddress: document.getElementById("checkoutAddress").value,
        paymentMethod: document.getElementById("checkoutPayment").value,
        items: state.cart.map((c) => ({ menuItemId: c.menuItemId, quantity: c.quantity }))
    };

    const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    if (!res.ok) {
        const err = await res.json();
        showToast(err.error || "Failed to place order");
        return;
    }

    const order = await res.json();
    state.cart = [];
    updateCartUI();
    closeCartDrawer();
    closeModal("menuModal");
    showToast(`Order ${order.orderNumber} placed!`);
    openOrdersModal();
}

/* Auth */
async function checkSession() {
    const res = await fetch("/api/auth/me");
    const data = await res.json();
    if (data && data.id) {
        state.user = data;
    } else {
        state.user = null;
    }
    updateAuthButton();
}

function updateAuthButton() {
    const btn = document.getElementById("authBtn");
    if (state.user) {
        btn.textContent = `👤 ${state.user.fullName.split(" ")[0]} (Logout)`;
        btn.onclick = logout;
    } else {
        btn.textContent = "👤 Sign In";
        btn.onclick = openAuthModal;
    }
}

function openAuthModal() {
    document.getElementById("authModal").classList.add("open");
}

function switchAuthTab(tab) {
    document.getElementById("tabLogin").classList.toggle("active", tab === "login");
    document.getElementById("tabRegister").classList.toggle("active", tab === "register");
    document.getElementById("loginForm").classList.toggle("hidden", tab !== "login");
    document.getElementById("registerForm").classList.toggle("hidden", tab !== "register");
}

function fillDemoLogin() {
    document.getElementById("loginEmail").value = "indra@bitebox.in";
    document.getElementById("loginPassword").value = "bitebox123";
}

async function handleLogin(e) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        })
    });
    const data = await res.json();
    if (!res.ok) {
        document.getElementById("loginError").textContent = data.error || "Login failed";
        return;
    }
    state.user = data;
    updateAuthButton();
    closeModal("authModal");
    showToast(`Welcome back, ${data.fullName}!`);
}

async function handleRegister(e) {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            fullName: document.getElementById("regName").value,
            email: document.getElementById("regEmail").value,
            password: document.getElementById("regPassword").value,
            phone: document.getElementById("regPhone").value,
            address: document.getElementById("regAddress").value,
            city: document.getElementById("regCity").value
        })
    });
    const data = await res.json();
    if (!res.ok) {
        document.getElementById("regError").textContent = data.error || "Registration failed";
        return;
    }
    state.user = data;
    updateAuthButton();
    closeModal("authModal");
    showToast(`Account created! Welcome ${data.fullName}`);
}

async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    state.user = null;
    updateAuthButton();
    showToast("Signed out");
}

/* Order Tracking */
async function openOrdersModal() {
    if (!state.user) {
        openAuthModal();
        showToast("Sign in to view your orders");
        return;
    }
    document.getElementById("ordersModal").classList.add("open");
    await loadMyOrders();
}

async function loadMyOrders() {
    const res = await fetch("/api/orders/my");
    const orders = await res.json();
    const container = document.getElementById("ordersListContainer");

    if (!Array.isArray(orders) || orders.length === 0) {
        container.innerHTML = `<p style="text-align:center;padding:30px;color:#6b7280;">No orders placed yet.</p>`;
        return;
    }

    const stages = ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];
    const labels = ["Confirmed", "Preparing", "Out for Delivery", "Delivered"];

    container.innerHTML = orders.map((o) => {
        const idx = stages.indexOf(o.status);
        return `
        <div class="order-card">
            <div class="order-head">
                <div>
                    <strong>${o.restaurant.name}</strong> &bull; <span style="color:#6b7280;font-size:0.85rem;">${o.orderNumber}</span>
                </div>
                <div style="font-weight:800;">₹${Number(o.totalAmount).toFixed(2)} (${o.paymentMethod})</div>
            </div>
            <div style="font-size:0.84rem;color:#6b7280;">
                ${o.items.map((i) => `${i.itemName} &times; ${i.quantity}`).join(", ")}
            </div>
            <div class="tracker">
                ${stages.map((s, sIdx) => {
                    const cls = sIdx < idx ? "done" : (sIdx === idx ? (o.status === "DELIVERED" ? "done" : "current") : "");
                    return `<div class="step ${cls}">${labels[sIdx]}</div>`;
                }).join("")}
            </div>
            ${o.status !== "DELIVERED"
                ? `<button class="btn-outline" onclick="advanceOrder(${o.id})">⚡ Simulate Next Delivery Stage</button>`
                : `<span style="color:#15803d;font-weight:700;font-size:0.85rem;">✓ Delivered to ${o.deliveryAddress}</span>`
            }
        </div>
        `;
    }).join("");
}

async function advanceOrder(orderId) {
    await fetch(`/api/orders/${orderId}/advance`, { method: "PATCH" });
    await loadMyOrders();
    showToast("Order status updated in MySQL!");
}

/* Insights Visualization */
async function openInsightsModal() {
    document.getElementById("insightsModal").classList.add("open");
    const res = await fetch("/api/orders/analytics");
    const data = await res.json();

    const maxCity = Math.max(1, ...Object.values(data.restaurantsByCity || { a: 1 }));
    const maxStatus = Math.max(1, ...Object.values(data.ordersByStatus || { a: 1 }));

    document.getElementById("insightsContainer").innerHTML = `
        <div class="kpi-grid">
            <div class="kpi-card"><span>Indian Restaurants</span><h3>${data.totalRestaurants}</h3></div>
            <div class="kpi-card"><span>Total Orders</span><h3>${data.totalOrders}</h3></div>
            <div class="kpi-card"><span>Total Revenue</span><h3>₹${Number(data.totalRevenue).toFixed(2)}</h3></div>
        </div>

        <h4 style="margin-bottom:10px;">Restaurants by Indian City</h4>
        ${Object.entries(data.restaurantsByCity).map(([city, cnt]) => `
            <div class="bar-row">
                <div class="bar-label"><span>${city}</span><span>${cnt}</span></div>
                <div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxCity) * 100}%"></div></div>
            </div>
        `).join("")}

        <h4 style="margin:20px 0 10px;">Live Order Pipeline Status</h4>
        ${Object.entries(data.ordersByStatus).map(([status, cnt]) => `
            <div class="bar-row">
                <div class="bar-label"><span>${status.replaceAll("_", " ")}</span><span>${cnt}</span></div>
                <div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxStatus) * 100}%;background:#15803d;"></div></div>
            </div>
        `).join("")}
    `;
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2600);
}
