const HERO_SLIDES = [
    { price: "₹320", limited: "ONLY FOR LIMITED TIME • FLAT 20% OFF", giant: "BITEBOX", title: "MEGHANA SPECIAL BIRYANI", desc: "Fragrant long-grain basmati rice layered with signature Indian spices, slow-cooked fresh to order across 840+ Indian kitchens.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80" },
    { price: "₹110", limited: "BENGALURU CLASSIC • FREE DELIVERY", giant: "DOSA", title: "BENNE MASALA DOSA", desc: "Crisp golden dosa roasted in generous white butter, served with coconut chutney & hot sambar.", img: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80" },
    { price: "₹390", limited: "OLD DELHI SPECIAL • 15% OFF", giant: "MUGHLAI", title: "OLD DELHI BUTTER CHICKEN", desc: "Charcoal-grilled tandoori chicken simmered in velvety tomato makhani gravy with khamiri roti.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80" }
];
let heroSlideIdx = 0;

function renderHeroSlide() {
    const s = HERO_SLIDES[heroSlideIdx];
    document.getElementById("heroPrice").textContent = s.price;
    document.getElementById("heroLimited").textContent = s.limited;
    document.getElementById("heroGiantTitle").textContent = s.giant;
    document.getElementById("heroFeatureTitle").textContent = s.title;
    document.getElementById("heroFeatureDesc").textContent = s.desc;
    document.getElementById("heroDishImg").src = s.img;
}
function nextHeroSlide() { heroSlideIdx = (heroSlideIdx + 1) % HERO_SLIDES.length; renderHeroSlide(); }
function prevHeroSlide() { heroSlideIdx = (heroSlideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length; renderHeroSlide(); }
function scrollToRestaurants() { document.getElementById("restaurants").scrollIntoView({ behavior: "smooth" }); }

const CITY_COORDS = {
    "Bengaluru": [12.9716, 77.5946],
    "Mumbai": [19.0760, 72.8777],
    "Delhi": [28.6139, 77.2090],
    "Hyderabad": [17.3850, 78.4867],
    "Chennai": [13.0827, 80.2707],
    "Kolkata": [22.5726, 88.3639],
    "Pune": [18.5204, 73.8567],
    "Jaipur": [26.9124, 75.7873]
};

const FALLBACK_MENUS = [
    { id: 1, itemName: "Signature Special Biryani", description: "Fragrant long-grain basmati rice slow-cooked with saffron & whole spices", category: "Biryani", price: 320, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" },
    { id: 2, itemName: "Paneer Tikka Butter Masala", description: "Char-grilled cottage cheese simmered in creamy tomato makhani gravy", category: "North Indian", price: 280, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80" },
    { id: 3, itemName: "Ghee Roast Masala Dosa", description: "Crisp golden dosa roasted in pure desi ghee with potato masala & chutneys", category: "South Indian", price: 140, veg: true, bestseller: false, imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80" },
    { id: 4, itemName: "Royal Gulab Jamun (2 Pcs)", description: "Warm khoya dumplings soaked in rose-cardamom sugar syrup", category: "Desserts", price: 90, veg: true, bestseller: false, imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80" }
];

const isStaticHost = () => location.hostname.includes("github.io") || location.protocol === "file:";
let staticRestaurants = [];
let previewOrders = JSON.parse(localStorage.getItem("bitebox_preview_orders") || "null") || [];

const state = {
    restaurants: [],
    totalElements: 0,
    page: 0,
    size: 24,
    hasMore: false,
    cities: Object.keys(CITY_COORDS),
    selectedCity: "All India",
    selectedCuisine: "All",
    searchQuery: "",
    pureVeg: false,
    sortBy: "relevance",
    favOnly: false,
    favorites: JSON.parse(localStorage.getItem("bitebox_favs") || "[]"),
    currentRestaurant: null,
    currentMenu: [],
    cart: [],
    user: null
};

document.addEventListener("DOMContentLoaded", async () => {
    if (isStaticHost()) {
        try {
            const res = await fetch("data/restaurants.json");
            staticRestaurants = await res.json();
        } catch {
            staticRestaurants = [];
        }
    }

    await Promise.all([loadCities(), checkSession()]);
    detectUserLocation(false);
    await loadRestaurants(true);

    document.getElementById("citySelect").addEventListener("change", (e) => {
        state.selectedCity = e.target.value;
        document.getElementById("detectedLocLabel").textContent = state.selectedCity === "All India" ? "All India" : `Selected: ${state.selectedCity}`;
        loadRestaurants(true);
    });

    document.getElementById("navSearchInput").addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        loadRestaurants(true);
    });

    document.getElementById("pureVegToggle").addEventListener("change", (e) => {
        state.pureVeg = e.target.checked;
        loadRestaurants(true);
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        loadRestaurants(true);
    });

    document.querySelectorAll("#mindGrid .c-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#mindGrid .c-pill").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            state.selectedCuisine = btn.dataset.cuisine;
            loadRestaurants(true);
        });
    });
});

function detectUserLocation(manualClick) {
    const label = document.getElementById("detectedLocLabel");
    if (!navigator.geolocation) {
        label.textContent = "Choose Indian City";
        return;
    }
    label.textContent = "Detecting GPS...";
    navigator.geolocation.getCurrentPosition(
        async (pos) => {
            const { latitude, longitude } = pos.coords;
            const nearest = findNearestIndianCity(latitude, longitude);
            let areaText = nearest;

            try {
                const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                const geo = await geoRes.json();
                const addr = geo.address || {};
                const sub = addr.suburb || addr.neighbourhood || addr.city_district || addr.city || nearest;
                areaText = `${sub}, ${nearest}`;
            } catch {
                areaText = `Near ${nearest}`;
            }

            label.textContent = `GPS: ${areaText}`;
            state.selectedCity = nearest;
            document.getElementById("citySelect").value = nearest;
            const badge = document.getElementById("heroLocationBadge");
            if (badge) badge.textContent = `Delivering in ${areaText} • 100+ Top Restaurants`;
            loadRestaurants(true);
            if (manualClick) showToast(`Location set to ${areaText}`);
        },
        () => {
            label.textContent = "All India (GPS off)";
            if (manualClick) showToast("Please allow location permission or pick a city");
        },
        { timeout: 6000 }
    );
}

function findNearestIndianCity(lat, lon) {
    let bestCity = "Bengaluru";
    let bestDist = Infinity;
    for (const [city, [cLat, cLon]] of Object.entries(CITY_COORDS)) {
        const d = Math.hypot(lat - cLat, lon - cLon);
        if (d < bestDist) {
            bestDist = d;
            bestCity = city;
        }
    }
    return bestCity;
}

async function loadCities() {
    if (!isStaticHost()) {
        try {
            const res = await fetch("/api/restaurants/cities");
            const apiCities = await res.json();
            if (Array.isArray(apiCities) && apiCities.length) state.cities = apiCities;
        } catch {}
    }

    const select = document.getElementById("citySelect");
    state.cities.forEach((city) => {
        const opt = document.createElement("option");
        opt.value = city;
        opt.textContent = `${city} (105+)`;
        select.appendChild(opt);
    });
}

function applyHeroSearch() {
    state.searchQuery = document.getElementById("navSearchInput").value;
    loadRestaurants(true);
    document.getElementById("restaurants").scrollIntoView({ behavior: "smooth" });
}

function toggleFavFilter() {
    state.favOnly = !state.favOnly;
    document.getElementById("favFilterBtn").classList.toggle("active", state.favOnly);
    renderRestaurants();
}

function toggleFavorite(id, e) {
    e.stopPropagation();
    const idx = state.favorites.indexOf(id);
    if (idx >= 0) state.favorites.splice(idx, 1);
    else state.favorites.push(id);
    localStorage.setItem("bitebox_favs", JSON.stringify(state.favorites));
    renderRestaurants();
}

async function loadRestaurants(reset = false) {
    if (reset) {
        state.page = 0;
        state.restaurants = [];
    }

    if (isStaticHost()) {
        let list = staticRestaurants.filter((r) => {
            const cOk = state.selectedCity === "All India" || r.city === state.selectedCity;
            const cuOk = state.selectedCuisine === "All" || r.cuisineType.toLowerCase().includes(state.selectedCuisine.toLowerCase());
            const q = state.searchQuery.trim().toLowerCase();
            const qOk = !q || r.name.toLowerCase().includes(q) || r.cuisineType.toLowerCase().includes(q) || (r.area || "").toLowerCase().includes(q) || r.city.toLowerCase().includes(q);
            const vOk = !state.pureVeg || r.pureVeg;
            return cOk && cuOk && qOk && vOk;
        });

        if (state.sortBy === "deliveryTime") list.sort((a, b) => a.deliveryTime - b.deliveryTime);
        else if (state.sortBy === "costLow") list.sort((a, b) => a.costForTwo - b.costForTwo);
        else if (state.sortBy === "costHigh") list.sort((a, b) => b.costForTwo - a.costForTwo);
        else list.sort((a, b) => b.rating - a.rating);

        state.totalElements = list.length;
        const from = state.page * state.size;
        const slice = list.slice(from, from + state.size);
        state.restaurants = reset ? slice : state.restaurants.concat(slice);
        state.hasMore = from + state.size < list.length;
        renderRestaurants();
        return;
    }

    const params = new URLSearchParams({ page: state.page, size: state.size, sortBy: state.sortBy });
    if (state.selectedCity !== "All India") params.set("city", state.selectedCity);
    if (state.selectedCuisine !== "All") params.set("cuisine", state.selectedCuisine);
    if (state.searchQuery.trim()) params.set("search", state.searchQuery.trim());
    if (state.pureVeg) params.set("pureVeg", "true");

    const res = await fetch(`/api/restaurants?${params.toString()}`);
    const data = await res.json();
    state.restaurants = reset ? data.content : state.restaurants.concat(data.content);
    state.totalElements = data.totalElements;
    state.hasMore = data.hasMore;
    renderRestaurants();
}

function loadMoreRestaurants() {
    state.page += 1;
    loadRestaurants(false);
}

function renderRestaurants() {
    const grid = document.getElementById("restaurantGrid");
    const heading = document.getElementById("restaurantsHeading");
    const count = document.getElementById("resultCount");
    const loadMoreWrap = document.getElementById("loadMoreWrap");

    let list = state.restaurants;
    if (state.favOnly) list = list.filter((r) => state.favorites.includes(r.id));

    heading.textContent = state.selectedCity === "All India" ? "INDIAN" : state.selectedCity.toUpperCase();
    count.textContent = `Showing ${list.length} of ${state.totalElements} restaurants`;
    loadMoreWrap.classList.toggle("hidden", !state.hasMore || state.favOnly);

    if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;background:#1a1a1a;border-radius:8px;color:#9e9e9e;">No restaurants match your filters.</div>`;
        return;
    }

    grid.innerHTML = list.map((r, idx) => {
        const isFav = state.favorites.includes(r.id);
        return `
        <div class="dark-card ${idx === 0 ? "featured" : ""}" onclick="openMenuModal(${r.id})">
            <div class="dark-card-img">
                <img src="${r.imageUrl}" alt="${r.name}" loading="lazy">
                <button class="card-fav ${isFav ? "saved" : ""}" onclick="toggleFavorite(${r.id}, event)">${isFav ? "♥" : "♡"}</button>
                <div class="card-rating">&#9733; ${r.rating}</div>
            </div>
            <div class="dark-card-bar">
                <div class="dark-card-name">${r.name}</div>
                <div class="dark-card-price">₹${r.costForTwo}</div>
            </div>
            <div class="dark-card-sub">
                <span>${r.area || r.city} &bull; ${r.deliveryTime} mins</span>
                <span>${r.pureVeg ? "🌿 VEG" : r.offerTag || ""}</span>
            </div>
        </div>
        `;
    }).join("");
}

async function openMenuModal(restaurantId) {
    if (isStaticHost()) {
        state.currentRestaurant = staticRestaurants.find((r) => r.id === restaurantId);
    } else {
        const restRes = await fetch(`/api/restaurants/${restaurantId}`);
        state.currentRestaurant = await restRes.json();
    }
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
    let items = [];
    if (!isStaticHost()) {
        try {
            const res = await fetch(`/api/restaurants/${state.currentRestaurant.id}/menu?vegOnly=${vegOnly}`);
            items = await res.json();
        } catch {}
    }
    if (!items || items.length === 0) {
        items = vegOnly ? FALLBACK_MENUS.filter((m) => m.veg) : FALLBACK_MENUS;
    }
    state.currentMenu = items;
    renderMenuItems();
}

function renderMenuItems() {
    const container = document.getElementById("menuItemsContainer");
    container.innerHTML = state.currentMenu.map((item) => {
        const inCart = state.cart.find((c) => c.menuItemId === item.id);
        const qty = inCart ? inCart.quantity : 0;
        return `
        <div class="menu-item-card">
            <div>
                <div class="dish-flags">
                    <span class="${item.veg ? "veg-dot" : "nonveg-dot"}"></span>
                    ${item.bestseller ? `<span class="bestseller-tag">★ Bestseller</span>` : ""}
                    <span style="font-size:0.75rem;color:#64748b;font-weight:600;">${item.category}</span>
                </div>
                <div class="dish-title">${item.itemName}</div>
                <div class="dish-price">₹${Number(item.price).toFixed(2)}</div>
                <div class="dish-desc">${item.description || ""}</div>
            </div>
            <div class="dish-action">
                <img src="${item.imageUrl}" alt="${item.itemName}" loading="lazy">
                ${qty === 0
                    ? `<button class="add-btn" onclick="addToCart(${item.id})">ADD</button>`
                    : `<div class="stepper"><button onclick="updateQty(${item.id}, -1)">-</button><span>${qty}</span><button onclick="updateQty(${item.id}, 1)">+</button></div>`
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
    }
    const existing = state.cart.find((c) => c.menuItemId === item.id);
    if (existing) existing.quantity += 1;
    else state.cart.push({ menuItemId: item.id, itemName: item.itemName, price: Number(item.price), veg: item.veg, restaurantId: state.currentRestaurant.id, restaurantName: state.currentRestaurant.name, quantity: 1 });
    updateCartUI();
    renderMenuItems();
    showToast(`Added ${item.itemName} to cart`);
}

function updateQty(menuItemId, delta) {
    const idx = state.cart.findIndex((c) => c.menuItemId === menuItemId);
    if (idx === -1) return;
    state.cart[idx].quantity += delta;
    if (state.cart[idx].quantity <= 0) state.cart.splice(idx, 1);
    updateCartUI();
    if (state.currentRestaurant) renderMenuItems();
    renderCartDrawer();
}

function updateCartUI() {
    document.getElementById("cartCount").textContent = state.cart.reduce((s, i) => s + i.quantity, 0);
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
        body.innerHTML = `<div style="text-align:center;padding:50px 10px;color:#64748b;"><div style="font-size:2.4rem;">🍽️</div><h3>Your cart is empty</h3></div>`;
        return;
    }
    const subtotal = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
    const deliveryFee = subtotal >= 499 ? 0 : 35;
    const gst = +(subtotal * 0.05).toFixed(2);
    const total = +(subtotal + deliveryFee + gst).toFixed(2);
    const defaultAddress = state.user ? `${state.user.address}, ${state.user.city}` : `Indiranagar, ${state.selectedCity === "All India" ? "Bengaluru" : state.selectedCity}`;

    body.innerHTML = `
        <div style="font-weight:800;margin-bottom:12px;color:#fc8019;">Ordering from ${state.cart[0].restaurantName}</div>
        ${state.cart.map((c) => `
            <div class="cart-item-row">
                <div><div style="font-weight:600;">${c.itemName}</div><div style="font-size:0.82rem;color:#64748b;">₹${c.price.toFixed(2)} &times; ${c.quantity}</div></div>
                <div class="stepper"><button onclick="updateQty(${c.menuItemId}, -1)">-</button><span>${c.quantity}</span><button onclick="updateQty(${c.menuItemId}, 1)">+</button></div>
            </div>
        `).join("")}
        <div class="bill-box">
            <div class="bill-row"><span>Item Subtotal</span><span>₹${subtotal.toFixed(2)}</span></div>
            <div class="bill-row"><span>Delivery Fee</span><span>₹${deliveryFee.toFixed(2)}</span></div>
            <div class="bill-row"><span>GST (5%)</span><span>₹${gst.toFixed(2)}</span></div>
            <div class="bill-row bill-total"><span>To Pay</span><span>₹${total.toFixed(2)}</span></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
            <input id="checkoutAddress" class="checkout-input" value="${defaultAddress}">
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
    if (isStaticHost()) {
        const subtotal = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
        const total = +(subtotal + (subtotal >= 499 ? 0 : 35) + subtotal * 0.05).toFixed(2);
        const order = {
            id: Date.now(),
            orderNumber: "BB-" + Math.floor(10000 + Math.random() * 90000),
            restaurant: state.currentRestaurant,
            totalAmount: total,
            status: "CONFIRMED",
            paymentMethod: document.getElementById("checkoutPayment").value,
            deliveryAddress: document.getElementById("checkoutAddress").value,
            items: state.cart.map((c) => ({ itemName: c.itemName, quantity: c.quantity }))
        };
        previewOrders.unshift(order);
        localStorage.setItem("bitebox_preview_orders", JSON.stringify(previewOrders));
        state.cart = [];
        updateCartUI();
        closeCartDrawer();
        closeModal("menuModal");
        showToast(`Order ${order.orderNumber} placed!`);
        openOrdersModal();
        return;
    }

    const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            restaurantId: state.cart[0].restaurantId,
            deliveryAddress: document.getElementById("checkoutAddress").value,
            paymentMethod: document.getElementById("checkoutPayment").value,
            items: state.cart.map((c) => ({ menuItemId: c.menuItemId, quantity: c.quantity }))
        })
    });
    const order = await res.json();
    state.cart = [];
    updateCartUI();
    closeCartDrawer();
    closeModal("menuModal");
    showToast(`Order ${order.orderNumber} placed!`);
    openOrdersModal();
}

async function checkSession() {
    if (isStaticHost()) {
        state.user = JSON.parse(localStorage.getItem("bitebox_preview_user") || "null");
        updateAuthButton();
        return;
    }
    const res = await fetch("/api/auth/me");
    const data = await res.json();
    state.user = (data && data.id) ? data : null;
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

function openAuthModal() { document.getElementById("authModal").classList.add("open"); }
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
    if (isStaticHost()) {
        state.user = { id: 1, fullName: "Indranil Soma", email: document.getElementById("loginEmail").value, address: "100 Feet Road, Indiranagar", city: "Bengaluru" };
        localStorage.setItem("bitebox_preview_user", JSON.stringify(state.user));
        updateAuthButton(); closeModal("authModal"); showToast(`Welcome back, ${state.user.fullName}!`);
        return;
    }
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: document.getElementById("loginEmail").value, password: document.getElementById("loginPassword").value }) });
    const data = await res.json();
    if (!res.ok) { document.getElementById("loginError").textContent = data.error || "Login failed"; return; }
    state.user = data; updateAuthButton(); closeModal("authModal"); showToast(`Welcome back, ${data.fullName}!`);
}
async function handleRegister(e) {
    e.preventDefault();
    if (isStaticHost()) {
        state.user = { id: 2, fullName: document.getElementById("regName").value, email: document.getElementById("regEmail").value, address: document.getElementById("regAddress").value, city: document.getElementById("regCity").value };
        localStorage.setItem("bitebox_preview_user", JSON.stringify(state.user));
        updateAuthButton(); closeModal("authModal"); showToast(`Account created! Welcome ${state.user.fullName}`);
        return;
    }
    const res = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName: document.getElementById("regName").value, email: document.getElementById("regEmail").value, password: document.getElementById("regPassword").value, phone: document.getElementById("regPhone").value, address: document.getElementById("regAddress").value, city: document.getElementById("regCity").value }) });
    const data = await res.json();
    if (!res.ok) { document.getElementById("regError").textContent = data.error || "Registration failed"; return; }
    state.user = data; updateAuthButton(); closeModal("authModal"); showToast(`Account created! Welcome ${data.fullName}`);
}
async function logout() {
    if (isStaticHost()) localStorage.removeItem("bitebox_preview_user");
    else await fetch("/api/auth/logout", { method: "POST" });
    state.user = null; updateAuthButton(); showToast("Signed out");
}

async function openOrdersModal() {
    if (!state.user) { openAuthModal(); showToast("Sign in to view your orders"); return; }
    document.getElementById("ordersModal").classList.add("open");
    await loadMyOrders();
}

async function loadMyOrders() {
    const orders = isStaticHost() ? previewOrders : await (await fetch("/api/orders/my")).json();
    const container = document.getElementById("ordersListContainer");
    if (!Array.isArray(orders) || orders.length === 0) {
        container.innerHTML = `<p style="text-align:center;padding:30px;color:#64748b;">No orders placed yet.</p>`;
        return;
    }
    const stages = ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];
    const labels = ["Confirmed", "Preparing", "Out for Delivery", "Delivered"];
    container.innerHTML = orders.map((o) => {
        const idx = stages.indexOf(o.status);
        return `
        <div class="order-card">
            <div class="order-head"><div><strong>${o.restaurant.name}</strong> &bull; ${o.orderNumber}</div><div><strong>₹${Number(o.totalAmount).toFixed(2)}</strong></div></div>
            <div style="font-size:0.84rem;color:#64748b;">${o.items.map((i) => `${i.itemName} &times; ${i.quantity}`).join(", ")}</div>
            <div class="tracker">${stages.map((s, i) => `<div class="step ${i < idx ? "done" : (i === idx ? (o.status === "DELIVERED" ? "done" : "current") : "")}">${labels[i]}</div>`).join("")}</div>
            ${o.status !== "DELIVERED" ? `<button class="btn-outline" onclick="advanceOrder(${o.id})">⚡ Simulate Next Delivery Stage</button>` : `<span style="color:#16a34a;font-weight:700;font-size:0.85rem;">✓ Delivered</span>`}
        </div>`;
    }).join("");
}

async function advanceOrder(orderId) {
    if (isStaticHost()) {
        const stages = ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];
        const o = previewOrders.find((x) => x.id === orderId);
        if (o && stages.indexOf(o.status) < 3) o.status = stages[stages.indexOf(o.status) + 1];
        localStorage.setItem("bitebox_preview_orders", JSON.stringify(previewOrders));
        await loadMyOrders();
        return;
    }
    await fetch(`/api/orders/${orderId}/advance`, { method: "PATCH" });
    await loadMyOrders();
}

async function openInsightsModal() {
    document.getElementById("insightsModal").classList.add("open");
    let data;
    if (isStaticHost()) {
        const restaurantsByCity = {};
        staticRestaurants.forEach((r) => restaurantsByCity[r.city] = (restaurantsByCity[r.city] || 0) + 1);
        const ordersByStatus = { CONFIRMED: 0, PREPARING: 0, OUT_FOR_DELIVERY: 0, DELIVERED: 0 };
        let totalRevenue = 0;
        previewOrders.forEach((o) => { ordersByStatus[o.status] = (ordersByStatus[o.status] || 0) + 1; totalRevenue += Number(o.totalAmount); });
        data = { totalRestaurants: staticRestaurants.length, totalOrders: previewOrders.length, totalRevenue, restaurantsByCity, ordersByStatus };
    } else {
        data = await (await fetch("/api/orders/analytics")).json();
    }
    const maxCity = Math.max(1, ...Object.values(data.restaurantsByCity || { a: 1 }));
    document.getElementById("insightsContainer").innerHTML = `
        <div class="kpi-grid">
            <div class="kpi-card"><span>Indian Restaurants</span><h3>${data.totalRestaurants}</h3></div>
            <div class="kpi-card"><span>Total Orders</span><h3>${data.totalOrders}</h3></div>
            <div class="kpi-card"><span>Total Revenue</span><h3>₹${Number(data.totalRevenue).toFixed(2)}</h3></div>
        </div>
        <h4 style="margin-bottom:10px;">Restaurants by Indian City (105+ per city)</h4>
        ${Object.entries(data.restaurantsByCity).map(([city, cnt]) => `
            <div class="bar-row"><div class="bar-label"><span>${city}</span><span>${cnt}</span></div><div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxCity) * 100}%"></div></div></div>
        `).join("")}
    `;
}

function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function showToast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }
