const PREVIEW_RESTAURANTS = [
    { id: 1, name: "Meghana Foods", cuisineType: "Biryani, Andhra, North Indian", city: "Bengaluru", address: "Residency Road, Ashok Nagar, Bengaluru", deliveryTime: 28, costForTwo: 650, rating: 4.7, pureVeg: false, offerTag: "20% OFF up to ₹120", imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80" },
    { id: 2, name: "Vidyarthi Bhavan", cuisineType: "South Indian, Dosa, Filter Coffee", city: "Bengaluru", address: "Gandhi Bazaar Main Rd, Basavanagudi, Bengaluru", deliveryTime: 22, costForTwo: 300, rating: 4.8, pureVeg: true, offerTag: "FREE DELIVERY", imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80" },
    { id: 3, name: "Paradise Biryani", cuisineType: "Hyderabadi Biryani, Kebabs, Mughlai", city: "Hyderabad", address: "SD Road, Secunderabad, Hyderabad", deliveryTime: 30, costForTwo: 700, rating: 4.6, pureVeg: false, offerTag: "₹100 OFF above ₹499", imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80" },
    { id: 4, name: "Karim's", cuisineType: "Mughlai, North Indian, Kebabs", city: "Delhi", address: "Gali Kababian, Jama Masjid, Old Delhi", deliveryTime: 35, costForTwo: 800, rating: 4.7, pureVeg: false, offerTag: "FLAT 15% OFF", imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80" },
    { id: 5, name: "Sardar Pav Bhaji", cuisineType: "Street Food, Pav Bhaji, Fast Food", city: "Mumbai", address: "Tardeo Road, Janata Nagar, Mumbai", deliveryTime: 24, costForTwo: 400, rating: 4.5, pureVeg: true, offerTag: "25% OFF up to ₹100", imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80" },
    { id: 6, name: "Saravana Bhavan", cuisineType: "South Indian, Thali, Tiffin", city: "Chennai", address: "Peters Road, Royapettah, Chennai", deliveryTime: 25, costForTwo: 350, rating: 4.6, pureVeg: true, offerTag: "FREE FILTER COFFEE", imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80" },
    { id: 7, name: "Peter Cat", cuisineType: "North Indian, Tandoor, Sizzlers", city: "Kolkata", address: "Park Street, Taltala, Kolkata", deliveryTime: 32, costForTwo: 950, rating: 4.7, pureVeg: false, offerTag: "₹150 OFF above ₹799", imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80" },
    { id: 8, name: "Vaishali", cuisineType: "South Indian, Street Food, Snacks", city: "Pune", address: "Fergusson College Rd, Shivajinagar, Pune", deliveryTime: 23, costForTwo: 350, rating: 4.6, pureVeg: true, offerTag: "10% OFF", imageUrl: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80" },
    { id: 9, name: "Chokhi Dhani Kitchen", cuisineType: "Rajasthani Thali, North Indian, Desserts", city: "Jaipur", address: "Tonk Road, Sitapura, Jaipur", deliveryTime: 34, costForTwo: 750, rating: 4.5, pureVeg: true, offerTag: "FREE GULAB JAMUN", imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80" },
    { id: 10, name: "Bademiya", cuisineType: "Mughlai, Rolls, Kebabs", city: "Mumbai", address: "Tulloch Road, Colaba, Mumbai", deliveryTime: 29, costForTwo: 650, rating: 4.4, pureVeg: false, offerTag: "20% OFF", imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80" }
];

const PREVIEW_MENUS = {
    1: [
        { id: 1, itemName: "Meghana Special Chicken Biryani", description: "Boneless spiced chicken layered with fragrant basmati rice", category: "Biryani", price: 340, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" },
        { id: 2, itemName: "Paneer Biryani", description: "Char-grilled paneer cubes cooked with aromatic biryani spices", category: "Biryani", price: 295, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=500&q=80" },
        { id: 3, itemName: "Andhra Chilli Chicken", description: "Fiery Guntur chilli tossed boneless chicken starter", category: "Starters", price: 285, veg: false, bestseller: false, imageUrl: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=500&q=80" },
        { id: 4, itemName: "Gulab Jamun (2 Pcs)", description: "Warm khoya dumplings soaked in saffron cardamom syrup", category: "Desserts", price: 95, veg: true, bestseller: false, imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80" }
    ],
    2: [
        { id: 5, itemName: "Benne Masala Dosa", description: "Crisp golden dosa roasted in generous white butter with potato palya", category: "South Indian", price: 110, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80" },
        { id: 6, itemName: "Rava Vada (2 Pcs)", description: "Crispy semolina lentil fritters served with coconut chutney", category: "South Indian", price: 80, veg: true, bestseller: false, imageUrl: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80" },
        { id: 7, itemName: "Madras Filter Coffee", description: "Freshly brewed decoction with frothy hot milk", category: "Beverages", price: 45, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80" }
    ],
    3: [
        { id: 8, itemName: "Hyderabadi Mutton Dum Biryani", description: "Slow-cooked kacchi dum biryani with saffron & caramelized onions", category: "Biryani", price: 420, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=80" },
        { id: 9, itemName: "Double Ka Meetha", description: "Classic Hyderabadi bread pudding with rabri & pistachios", category: "Desserts", price: 130, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80" }
    ],
    4: [
        { id: 10, itemName: "Mutton Burra Kebab", description: "Charcoal-grilled lamb chops marinated in yogurt & royal spices", category: "Mughlai", price: 460, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80" },
        { id: 11, itemName: "Old Delhi Butter Chicken", description: "Tandoori chicken simmered in velvety tomato makhani gravy", category: "North Indian", price: 390, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80" }
    ],
    5: [
        { id: 12, itemName: "Amul Butter Pav Bhaji", description: "Spicy mashed vegetable bhaji topped with generous Amul butter & 2 pavs", category: "Street Food", price: 190, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&q=80" },
        { id: 13, itemName: "Cheese Tawa Pulao", description: "Mumbai-style spiced basmati pulao loaded with melted cheese", category: "Street Food", price: 220, veg: true, bestseller: false, imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80" }
    ],
    6: [
        { id: 14, itemName: "South Indian Mini Tiffin", description: "Idli, Pongal, Mini Masala Dosa, Vada, Kesari & Filter Coffee", category: "South Indian", price: 210, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80" }
    ],
    7: [
        { id: 15, itemName: "Chelo Kebab", description: "Signature saffron butter rice with seekh & chicken reshmi kebabs", category: "North Indian", price: 495, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80" }
    ],
    8: [
        { id: 16, itemName: "SPDP (Sev Puri Dahi Puri)", description: "Pune's iconic sweet, tangy, spicy chaat topped with curd & sev", category: "Street Food", price: 115, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80" }
    ],
    9: [
        { id: 17, itemName: "Royal Rajasthani Thali", description: "Dal Baati Churma, Gatte ki Sabzi, Ker Sangri, Bajra Roti & Chaas", category: "North Indian", price: 395, veg: true, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80" }
    ],
    10: [
        { id: 18, itemName: "Chicken Bhuna Roll", description: "Flaky paratha stuffed with slow-roasted spiced chicken bhuna", category: "Mughlai", price: 240, veg: false, bestseller: true, imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80" }
    ]
};

const isStaticHost = () => location.hostname.includes("github.io") || location.protocol === "file:";
let previewOrders = JSON.parse(localStorage.getItem("bitebox_preview_orders") || "null") || [
    {
        id: 1,
        orderNumber: "BB-48210",
        restaurant: PREVIEW_RESTAURANTS[0],
        totalAmount: 666.75,
        status: "OUT_FOR_DELIVERY",
        paymentMethod: "UPI",
        deliveryAddress: "100 Feet Road, Indiranagar, Bengaluru",
        items: [{ itemName: "Meghana Special Chicken Biryani", quantity: 1 }, { itemName: "Paneer Biryani", quantity: 1 }]
    },
    {
        id: 2,
        orderNumber: "BB-39104",
        restaurant: PREVIEW_RESTAURANTS[2],
        totalAmount: 577.50,
        status: "DELIVERED",
        paymentMethod: "CARD",
        deliveryAddress: "100 Feet Road, Indiranagar, Bengaluru",
        items: [{ itemName: "Hyderabadi Mutton Dum Biryani", quantity: 1 }, { itemName: "Double Ka Meetha", quantity: 1 }]
    }
];

const state = {
    restaurants: [],
    cities: [],
    selectedCity: "All India",
    selectedCuisine: "All",
    searchQuery: "",
    pureVeg: false,
    currentRestaurant: null,
    currentMenu: [],
    cart: [],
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
    if (isStaticHost()) {
        state.cities = [...new Set(PREVIEW_RESTAURANTS.map((r) => r.city))].sort();
    } else {
        try {
            const res = await fetch("/api/restaurants/cities");
            state.cities = await res.json();
        } catch {
            state.cities = [...new Set(PREVIEW_RESTAURANTS.map((r) => r.city))].sort();
        }
    }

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
    if (isStaticHost()) {
        state.restaurants = PREVIEW_RESTAURANTS.filter((r) => {
            const cOk = state.selectedCity === "All India" || r.city === state.selectedCity;
            const cuOk = state.selectedCuisine === "All" || r.cuisineType.toLowerCase().includes(state.selectedCuisine.toLowerCase());
            const q = state.searchQuery.trim().toLowerCase();
            const qOk = !q || r.name.toLowerCase().includes(q) || r.cuisineType.toLowerCase().includes(q) || r.city.toLowerCase().includes(q);
            const vOk = !state.pureVeg || r.pureVeg;
            return cOk && cuOk && qOk && vOk;
        });
        renderRestaurants();
        return;
    }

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
    if (isStaticHost()) {
        state.currentRestaurant = PREVIEW_RESTAURANTS.find((r) => r.id === restaurantId);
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
    if (isStaticHost()) {
        const items = PREVIEW_MENUS[state.currentRestaurant.id] || [];
        state.currentMenu = vegOnly ? items.filter((i) => i.veg) : items;
    } else {
        const res = await fetch(`/api/restaurants/${state.currentRestaurant.id}/menu?vegOnly=${vegOnly}`);
        state.currentMenu = await res.json();
    }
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

    if (isStaticHost()) {
        const subtotal = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
        const deliveryFee = subtotal >= 499 ? 0 : 35;
        const gst = +(subtotal * 0.05).toFixed(2);
        const total = +(subtotal + deliveryFee + gst).toFixed(2);
        const rest = PREVIEW_RESTAURANTS.find((r) => r.id === state.cart[0].restaurantId);
        const order = {
            id: Date.now(),
            orderNumber: "BB-" + Math.floor(10000 + Math.random() * 90000),
            restaurant: rest,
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
    if (isStaticHost()) {
        state.user = { id: 1, fullName: "Indranil Soma", email: document.getElementById("loginEmail").value, address: "100 Feet Road, Indiranagar", city: "Bengaluru" };
        localStorage.setItem("bitebox_preview_user", JSON.stringify(state.user));
        updateAuthButton();
        closeModal("authModal");
        showToast(`Welcome back, ${state.user.fullName}!`);
        return;
    }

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
    if (isStaticHost()) {
        state.user = {
            id: 2,
            fullName: document.getElementById("regName").value,
            email: document.getElementById("regEmail").value,
            address: document.getElementById("regAddress").value,
            city: document.getElementById("regCity").value
        };
        localStorage.setItem("bitebox_preview_user", JSON.stringify(state.user));
        updateAuthButton();
        closeModal("authModal");
        showToast(`Account created! Welcome ${state.user.fullName}`);
        return;
    }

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
    if (isStaticHost()) {
        localStorage.removeItem("bitebox_preview_user");
    } else {
        await fetch("/api/auth/logout", { method: "POST" });
    }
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
    let orders;
    if (isStaticHost()) {
        orders = previewOrders;
    } else {
        const res = await fetch("/api/orders/my");
        orders = await res.json();
    }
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
    if (isStaticHost()) {
        const stages = ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];
        const order = previewOrders.find((o) => o.id === orderId);
        if (order) {
            const idx = stages.indexOf(order.status);
            if (idx < stages.length - 1) order.status = stages[idx + 1];
            localStorage.setItem("bitebox_preview_orders", JSON.stringify(previewOrders));
        }
        await loadMyOrders();
        showToast("Order status updated!");
        return;
    }

    await fetch(`/api/orders/${orderId}/advance`, { method: "PATCH" });
    await loadMyOrders();
    showToast("Order status updated in MySQL!");
}

/* Insights Visualization */
async function openInsightsModal() {
    document.getElementById("insightsModal").classList.add("open");
    let data;
    if (isStaticHost()) {
        const restaurantsByCity = {};
        PREVIEW_RESTAURANTS.forEach((r) => restaurantsByCity[r.city] = (restaurantsByCity[r.city] || 0) + 1);
        const ordersByStatus = { CONFIRMED: 0, PREPARING: 0, OUT_FOR_DELIVERY: 0, DELIVERED: 0 };
        let totalRevenue = 0;
        previewOrders.forEach((o) => {
            ordersByStatus[o.status] = (ordersByStatus[o.status] || 0) + 1;
            totalRevenue += Number(o.totalAmount);
        });
        data = { totalRestaurants: PREVIEW_RESTAURANTS.length, totalOrders: previewOrders.length, totalRevenue, restaurantsByCity, ordersByStatus };
    } else {
        const res = await fetch("/api/orders/analytics");
        data = await res.json();
    }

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
