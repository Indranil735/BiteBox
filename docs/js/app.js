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

const HERO_QUOTES = [
    "“One cannot think well, love well, sleep well, if one has not dined well.”",
    "“Indian food is like classical music—every spice plays its own unforgettable note.”",
    "“Good food is the foundation of genuine happiness—delivered warm to your door.”"
];

const BRAND_MENUS = {
    "Paradise Biryani": [
        { id: 101, itemName: "Hyderabadi Mutton Dum Biryani", description: "World-famous kacchi dum biryani with tender mutton, saffron & fried onions", category: "Biryani", price: 420, veg: false, bestseller: true, spice: "Medium Spice", kcal: "640 kcal", imageUrl: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=80" },
        { id: 102, itemName: "Royal Chicken Dum Biryani", description: "Long-grain basmati rice layered with marinated chicken & mint", category: "Biryani", price: 340, veg: false, bestseller: true, spice: "Medium Spice", kcal: "560 kcal", imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" },
        { id: 103, itemName: "Hyderabadi Chicken 65", description: "Crispy curry-leaf tossed spicy chicken bites", category: "Starters", price: 290, veg: false, bestseller: false, spice: "Fiery", kcal: "390 kcal", imageUrl: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=500&q=80" },
        { id: 104, itemName: "Double Ka Meetha", description: "Warm Hyderabadi bread pudding soaked in saffron rabri & pistachios", category: "Desserts", price: 140, veg: true, bestseller: true, spice: "Sweet", kcal: "310 kcal", imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80" }
    ],
    "Meghana Foods": [
        { id: 201, itemName: "Meghana Special Chicken Biryani", description: "Signature boneless spiced chicken layered with fragrant basmati rice", category: "Biryani", price: 340, veg: false, bestseller: true, spice: "Medium Spice", kcal: "580 kcal", imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" },
        { id: 202, itemName: "Paneer Biryani", description: "Char-grilled paneer cubes cooked with aromatic Andhra spices", category: "Biryani", price: 295, veg: true, bestseller: true, spice: "Medium Spice", kcal: "510 kcal", imageUrl: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=500&q=80" },
        { id: 203, itemName: "Andhra Chilli Chicken", description: "Fiery Guntur chilli tossed boneless chicken starter", category: "Starters", price: 285, veg: false, bestseller: false, spice: "Fiery", kcal: "410 kcal", imageUrl: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=500&q=80" }
    ],
    "Vidyarthi Bhavan": [
        { id: 301, itemName: "Benne Masala Dosa", description: "Crisp golden dosa roasted in generous white butter with potato palya", category: "South Indian", price: 110, veg: true, bestseller: true, spice: "Mild Spice", kcal: "360 kcal", imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80" },
        { id: 302, itemName: "Rava Vada (2 Pcs)", description: "Crispy semolina lentil fritters with fresh coconut chutney", category: "South Indian", price: 80, veg: true, bestseller: false, spice: "Mild Spice", kcal: "240 kcal", imageUrl: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80" },
        { id: 303, itemName: "Madras Filter Coffee", description: "Traditional brass-tumbler decoction coffee with frothy milk", category: "Beverages", price: 45, veg: true, bestseller: true, spice: "Classic", kcal: "95 kcal", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80" }
    ],
    "Karim's Kitchen": [
        { id: 401, itemName: "Mutton Burra Kebab", description: "Charcoal-grilled lamb chops marinated in yogurt & royal Mughlai spices", category: "Mughlai", price: 460, veg: false, bestseller: true, spice: "Medium Spice", kcal: "520 kcal", imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80" },
        { id: 402, itemName: "Old Delhi Butter Chicken", description: "Tandoori chicken simmered in velvety tomato makhani gravy", category: "North Indian", price: 390, veg: false, bestseller: true, spice: "Mild Spice", kcal: "590 kcal", imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80" },
        { id: 403, itemName: "Khamiri Roti (2 Pcs)", description: "Soft traditional leavened Mughlai flatbread", category: "Breads", price: 70, veg: true, bestseller: false, spice: "Classic", kcal: "210 kcal", imageUrl: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=500&q=80" }
    ],
    "Truffles": [
        { id: 501, itemName: "All American Cheese Burger", description: "Juicy grilled patty with cheddar melt, house sauce & fries", category: "Burgers", price: 290, veg: false, bestseller: true, spice: "Mild Spice", kcal: "620 kcal", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" },
        { id: 502, itemName: "Peri Peri Cottage Cheese Burger", description: "Crispy herb-crusted paneer patty with spicy peri-peri mayo", category: "Burgers", price: 250, veg: true, bestseller: true, spice: "Medium Spice", kcal: "510 kcal", imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80" },
        { id: 503, itemName: "Ferrero Rocher Thick Shake", description: "Rich Belgian chocolate & hazelnut milkshake", category: "Desserts", price: 210, veg: true, bestseller: false, spice: "Sweet", kcal: "420 kcal", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80" }
    ],
    "Naturals Ice Cream": [
        { id: 601, itemName: "Tender Coconut Ice Cream", description: "Fresh malai tender coconut churned with pure cream & milk", category: "Desserts", price: 120, veg: true, bestseller: true, spice: "Sweet", kcal: "210 kcal", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80" },
        { id: 602, itemName: "Sitaphal (Custard Apple) Scoop", description: "Seasonal Indian custard apple pulp folded into rich ice cream", category: "Desserts", price: 130, veg: true, bestseller: true, spice: "Sweet", kcal: "230 kcal", imageUrl: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=500&q=80" }
    ],
    "Chai Point": [
        { id: 701, itemName: "Adrak (Ginger) Chai Flask", description: "Freshly brewed Assam tea infused with crushed ginger & cardamom", category: "Beverages", price: 145, veg: true, bestseller: true, spice: "Classic", kcal: "140 kcal", imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80" },
        { id: 702, itemName: "Punjabi Samosa & Bun Maska", description: "Crisp spiced potato samosas paired with warm buttered bun maska", category: "Street Food", price: 130, veg: true, bestseller: true, spice: "Mild Spice", kcal: "340 kcal", imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80" }
    ],
    "Haldiram's": [
        { id: 801, itemName: "Chole Bhature Platter", description: "Fluffy golden bhaturas served with Pindi chole & pickled onions", category: "North Indian", price: 195, veg: true, bestseller: true, spice: "Medium Spice", kcal: "520 kcal", imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80" },
        { id: 802, itemName: "Raj Kachori Chaat", description: "Crispy giant kachori stuffed with curd, chutneys, sev & pomegranate", category: "Street Food", price: 155, veg: true, bestseller: true, spice: "Tangy", kcal: "330 kcal", imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80" },
        { id: 803, itemName: "Kesar Rasmalai (2 Pcs)", description: "Soft cottage cheese discs soaked in saffron-pistachio milk", category: "Desserts", price: 120, veg: true, bestseller: false, spice: "Sweet", kcal: "260 kcal", imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80" }
    ]
};

const DEFAULT_INDIAN_MENU = [
    { id: 901, itemName: "Signature Special Biryani", description: "Fragrant long-grain basmati rice slow-cooked with saffron & whole spices", category: "Biryani", price: 320, veg: false, bestseller: true, spice: "Medium Spice", kcal: "540 kcal", imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" },
    { id: 902, itemName: "Paneer Tikka Butter Masala", description: "Char-grilled cottage cheese simmered in creamy tomato makhani gravy", category: "North Indian", price: 280, veg: true, bestseller: true, spice: "Mild Spice", kcal: "460 kcal", imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80" },
    { id: 903, itemName: "Ghee Roast Masala Dosa", description: "Crisp golden dosa roasted in pure desi ghee with potato masala", category: "South Indian", price: 140, veg: true, bestseller: false, spice: "Mild Spice", kcal: "340 kcal", imageUrl: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80" },
    { id: 904, itemName: "Royal Gulab Jamun (2 Pcs)", description: "Warm khoya dumplings soaked in rose-cardamom sugar syrup", category: "Desserts", price: 90, veg: true, bestseller: false, spice: "Sweet", kcal: "260 kcal", imageUrl: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80" }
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
    expressOnly: false,
    sortBy: "relevance",
    favOnly: false,
    favorites: JSON.parse(localStorage.getItem("bitebox_favs") || "[]"),
    reviews: JSON.parse(localStorage.getItem("bitebox_reviews") || "{}"),
    currentRestaurant: null,
    currentMenu: [],
    menuCategory: "All",
    orderTab: "active",
    selectedSizes: {},
    cart: [],
    couponCode: "",
    tipAmount: 0,
    noCutlery: true,
    deliverySlot: "Deliver Now (25-30 mins)",
    cookingNote: "",
    user: null
};

document.addEventListener("DOMContentLoaded", async () => {
    let qIdx = 0;
    setInterval(() => {
        qIdx = (qIdx + 1) % HERO_QUOTES.length;
        const el = document.getElementById("heroQuote");
        if (el) el.textContent = HERO_QUOTES[qIdx];
    }, 5500);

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
        document.getElementById("detectedLocLabel").textContent =
            state.selectedCity === "All India" ? "ALL INDIA — 840+ KITCHENS" : `DELIVERING TO ${state.selectedCity.toUpperCase()}`;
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

    document.querySelectorAll("#mindGrid .tag-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#mindGrid .tag-pill").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            state.selectedCuisine = btn.dataset.cuisine;
            loadRestaurants(true);
        });
    });
});

function detectUserLocation(manualClick) {
    const label = document.getElementById("detectedLocLabel");
    if (!navigator.geolocation) {
        label.textContent = "SELECT AN INDIAN CITY";
        return;
    }
    label.textContent = "DETECTING GPS LOCATION...";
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

            label.textContent = `GPS: ${areaText.toUpperCase()}`;
            state.selectedCity = nearest;
            const citySel = document.getElementById("citySelect");
            citySel.value = nearest;
            const opt = citySel.options[citySel.selectedIndex];
            if (opt) opt.textContent = areaText.toUpperCase();
            loadRestaurants(true);
            if (manualClick) showToast(`Location detected: ${areaText}`);
        },
        () => {
            label.textContent = "ALL INDIA — 840+ INDIAN KITCHENS";
            if (manualClick) showToast("Allow GPS permission or pick an Indian city");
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
        opt.textContent = `${city.toUpperCase()} (105+)`;
        select.appendChild(opt);
    });
}

function toggleExpressFilter() {
    state.expressOnly = !state.expressOnly;
    document.getElementById("expressFilterBtn").classList.toggle("active", state.expressOnly);
    renderRestaurants();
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
        else if (state.sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
        else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id);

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
    if (state.expressOnly) list = list.filter((r) => r.deliveryTime <= 24);

    heading.textContent = state.selectedCity === "All India"
        ? "INDIAN KITCHENS"
        : `${state.selectedCity.toUpperCase()} KITCHENS`;
    count.textContent = `SHOWING ${list.length} OF ${state.totalElements} RESTAURANTS`;
    loadMoreWrap.classList.toggle("hidden", !state.hasMore || state.favOnly);

    if (list.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;background:#fff;border-radius:8px;box-shadow:var(--shadow-xl-2);">No kitchens match your filter.</div>`;
        return;
    }

    grid.innerHTML = list.map((r) => {
        const isFav = state.favorites.includes(r.id);
        return `
        <article class="kitchen-card" onclick="openMenuModal(${r.id})">
            <div class="kitchen-img-wrap">
                <img src="${r.imageUrl}" alt="${r.name}" loading="lazy">
                <button class="card-fav ${isFav ? "saved" : ""}" onclick="toggleFavorite(${r.id}, event)">${isFav ? "♥" : "♡"}</button>
                <div class="card-rating">&#9733; ${r.rating}</div>
            </div>
            <h3 class="kitchen-title">${r.name}</h3>
            <div class="kitchen-cuisine">${r.cuisineType}</div>
            <div class="kitchen-meta">
                <span>${r.area || r.city} &bull; ${r.deliveryTime} MIN</span>
                <span>₹${r.costForTwo} FOR TWO</span>
            </div>
        </article>
        `;
    }).join("");
}

/* Full-Page Restaurant Detail View */
async function openMenuModal(restaurantId) {
    if (isStaticHost()) {
        state.currentRestaurant = staticRestaurants.find((r) => r.id === restaurantId) || staticRestaurants[0];
    } else {
        const restRes = await fetch(`/api/restaurants/${restaurantId}`);
        state.currentRestaurant = await restRes.json();
    }

    const r = state.currentRestaurant;
    state.menuCategory = "All";
    document.getElementById("menuVegToggle").checked = false;
    document.getElementById("menuSearchInput").value = "";
    document.getElementById("restPageBreadcrumb").textContent = `BITEBOX / ${r.city.toUpperCase()} / ${r.name.toUpperCase()}`;

    document.getElementById("restPageHero").innerHTML = `
        <img class="rest-hero-photo" src="${r.imageUrl}" alt="${r.name}">
        <div class="rest-hero-info">
            <span class="eyebrow">${r.pureVeg ? "100% PURE VEG KITCHEN" : "CURATED INDIAN KITCHEN"}</span>
            <h1>${r.name}</h1>
            <p class="rest-hero-sub">${r.cuisineType} &bull; ${r.address}</p>
            <div class="rest-hero-metrics">
                <span>★ ${r.rating} (${(r.reviewCount || 1200).toLocaleString()}+ REVIEWS)</span>
                <span>⏱ ${r.deliveryTime} MINS DELIVERY</span>
                <span>₹${r.costForTwo} FOR TWO</span>
                <span>📍 ${r.distanceKm || 2.1} KM AWAY</span>
            </div>
        </div>
    `;

    document.querySelector(".hero").classList.add("hidden");
    document.querySelector(".orange-band").classList.add("hidden");
    document.getElementById("kitchens").classList.add("hidden");
    document.getElementById("vision").classList.add("hidden");
    document.getElementById("ordersPage").classList.add("hidden");
    document.getElementById("restaurantPage").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });

    await reloadCurrentMenu();
    renderRestaurantReviews();
}

function renderRestaurantReviews() {
    const r = state.currentRestaurant;
    if (!r) return;
    const custom = state.reviews[r.id] || [];
    const defaultReviews = [
        { author: "Aarav M.", rating: 5, text: "Hot packaging, generous portions, and authentic spice balance. Delivered in 24 mins!" },
        { author: "Sneha R.", rating: 4, text: "Loved the aroma and freshness. Definitely ordering again this weekend." }
    ];
    const all = [...custom, ...defaultReviews];

    document.getElementById("restReviewsBox").innerHTML = `
        <h3>VERIFIED DINER REVIEWS (${all.length})</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <input id="newReviewText" class="editorial-input" style="flex:1;min-width:220px;" placeholder="Share your experience with ${r.name}...">
            <select id="newReviewStars" class="editorial-select">
                <option value="5">★ 5.0</option>
                <option value="4">★ 4.0</option>
                <option value="3">★ 3.0</option>
            </select>
            <button class="btn-indigo-sm" onclick="submitReview(${r.id})">POST REVIEW</button>
        </div>
        ${all.map((rev) => `
            <div class="review-item">
                <strong>${rev.author}</strong> &bull; <span style="color:#ed7328;">${"★".repeat(rev.rating)}</span>
                <p style="margin-top:3px;color:#333;">${rev.text}</p>
            </div>
        `).join("")}
    `;
}

function submitReview(restId) {
    const text = (document.getElementById("newReviewText").value || "").trim();
    const rating = parseInt(document.getElementById("newReviewStars").value, 10) || 5;
    if (!text) return showToast("Write a short review first");
    if (!state.reviews[restId]) state.reviews[restId] = [];
    state.reviews[restId].unshift({ author: state.user ? state.user.fullName : "Verified Diner", rating, text });
    localStorage.setItem("bitebox_reviews", JSON.stringify(state.reviews));
    renderRestaurantReviews();
    showToast("Review published!");
}

function closeRestaurantPage() {
    document.getElementById("restaurantPage").classList.add("hidden");
    document.querySelector(".hero").classList.remove("hidden");
    document.querySelector(".orange-band").classList.remove("hidden");
    document.getElementById("kitchens").classList.remove("hidden");
    document.getElementById("vision").classList.remove("hidden");
}

function getBrandMenu(restaurant) {
    for (const [brand, items] of Object.entries(BRAND_MENUS)) {
        if (restaurant.name.toLowerCase().includes(brand.toLowerCase())) {
            return items;
        }
    }
    return DEFAULT_INDIAN_MENU;
}

async function reloadCurrentMenu() {
    if (!state.currentRestaurant) return;
    const vegOnly = document.getElementById("menuVegToggle").checked;
    let items = getBrandMenu(state.currentRestaurant);
    if (vegOnly) items = items.filter((m) => m.veg);
    state.currentMenu = items;

    const cats = ["All", ...new Set(items.map((i) => i.category))];
    document.getElementById("menuCategoryTabs").innerHTML = cats.map((c) => `
        <button class="tag-pill ${state.menuCategory === c ? "active" : ""}" onclick="setMenuCategory('${c}')">${c.toUpperCase()}</button>
    `).join("");

    renderRestaurantMenu();
}

function setMenuCategory(cat) {
    state.menuCategory = cat;
    reloadCurrentMenu();
}

function renderRestaurantMenu() {
    const q = (document.getElementById("menuSearchInput").value || "").trim().toLowerCase();
    const list = state.currentMenu.filter((item) => {
        const catOk = state.menuCategory === "All" || item.category === state.menuCategory;
        const qOk = !q || item.itemName.toLowerCase().includes(q) || (item.description || "").toLowerCase().includes(q);
        return catOk && qOk;
    });

    const container = document.getElementById("menuItemsContainer");
    if (list.length === 0) {
        container.innerHTML = `<p style="padding:24px;text-align:center;color:#333;">No dishes match your filter.</p>`;
        return;
    }

    container.innerHTML = list.map((item) => {
        const size = state.selectedSizes[item.id] || "Regular";
        const extra = size === "Large" ? 60 : (size === "Family" ? 140 : 0);
        const finalPrice = Number(item.price) + extra;
        const cartKey = `${item.id}_${size}`;
        const inCart = state.cart.find((c) => c.cartKey === cartKey);
        const qty = inCart ? inCart.quantity : 0;

        return `
        <div class="menu-item-card">
            <div>
                <div class="dish-title">${item.veg ? "🟢" : "🔴"} ${item.itemName}</div>
                <div class="dish-price">₹${finalPrice.toFixed(2)}</div>
                <div class="dish-desc">${item.description || ""}</div>
                <div class="dish-tags">
                    <span class="micro-tag">${item.category}</span>
                    ${item.spice ? `<span class="micro-tag">${item.spice}</span>` : ""}
                    ${item.kcal ? `<span class="micro-tag">${item.kcal}</span>` : ""}
                    <span class="size-pills">
                        <button class="size-pill ${size === "Regular" ? "active" : ""}" onclick="changeDishSize(${item.id}, 'Regular')">R</button>
                        <button class="size-pill ${size === "Large" ? "active" : ""}" onclick="changeDishSize(${item.id}, 'Large')">L +₹60</button>
                        <button class="size-pill ${size === "Family" ? "active" : ""}" onclick="changeDishSize(${item.id}, 'Family')">F +₹140</button>
                    </span>
                </div>
            </div>
            <div class="dish-action">
                <img src="${item.imageUrl}" alt="${item.itemName}" loading="lazy">
                ${qty === 0
                    ? `<button class="add-btn" onclick="addToCart(${item.id})">ADD</button>`
                    : `<div class="stepper"><button onclick="updateQty('${cartKey}', -1)">-</button><span>${qty}</span><button onclick="updateQty('${cartKey}', 1)">+</button></div>`
                }
            </div>
        </div>
        `;
    }).join("");
}

function changeDishSize(itemId, size) {
    state.selectedSizes[itemId] = size;
    renderRestaurantMenu();
}

function addToCart(menuItemId) {
    const item = state.currentMenu.find((m) => m.id === menuItemId);
    if (!item || !state.currentRestaurant) return;
    if (state.cart.length > 0 && state.cart[0].restaurantId !== state.currentRestaurant.id) {
        state.cart = [];
    }
    const size = state.selectedSizes[item.id] || "Regular";
    const extra = size === "Large" ? 60 : (size === "Family" ? 140 : 0);
    const price = Number(item.price) + extra;
    const cartKey = `${item.id}_${size}`;

    const existing = state.cart.find((c) => c.cartKey === cartKey);
    if (existing) existing.quantity += 1;
    else state.cart.push({ cartKey, menuItemId: item.id, itemName: `${item.itemName} (${size})`, price, veg: item.veg, restaurantId: state.currentRestaurant.id, restaurantName: state.currentRestaurant.name, quantity: 1 });
    updateCartUI();
    renderRestaurantMenu();
    showToast(`Added ${item.itemName} (${size}) to bag`);
}

function updateQty(cartKey, delta) {
    const idx = state.cart.findIndex((c) => c.cartKey === cartKey);
    if (idx === -1) return;
    state.cart[idx].quantity += delta;
    if (state.cart[idx].quantity <= 0) state.cart.splice(idx, 1);
    updateCartUI();
    if (state.currentRestaurant) renderRestaurantMenu();
    renderCartDrawer();
}

function updateCartUI() {
    const count = state.cart.reduce((s, i) => s + i.quantity, 0);
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.quantity, 0);
    document.getElementById("cartCount").textContent = count;

    const bar = document.getElementById("floatingCartBar");
    if (count > 0) {
        bar.classList.remove("hidden");
        document.getElementById("floatingCartSummary").textContent = `${count} ITEM${count > 1 ? "S" : ""} | ₹${subtotal.toFixed(2)}`;
    } else {
        bar.classList.add("hidden");
    }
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

function applyCoupon() {
    const code = (document.getElementById("couponInput").value || "").trim().toUpperCase();
    if (code === "BITE120" || code === "VEG50") {
        state.couponCode = code;
        showToast(`Coupon ${code} applied!`);
    } else {
        state.couponCode = "";
        showToast("Try BITE120 (₹120 off above ₹299) or VEG50");
    }
    renderCartDrawer();
}

function renderCartDrawer() {
    const body = document.getElementById("cartBody");
    if (state.cart.length === 0) {
        body.innerHTML = `<div style="text-align:center;padding:50px 10px;color:#234386;"><h3>YOUR BAG IS EMPTY</h3><p style="font-size:13px;color:#333;margin-top:6px;">Select an Indian kitchen to add dishes.</p></div>`;
        return;
    }

    const subtotal = state.cart.reduce((s, c) => s + c.price * c.quantity, 0);
    let discount = 0;
    if (state.couponCode === "BITE120" && subtotal >= 299) discount = 120;
    else if (state.couponCode === "VEG50" && state.cart.every((c) => c.veg)) discount = 50;

    const discountedSub = Math.max(0, subtotal - discount);
    const deliveryFee = discountedSub >= 499 ? 0 : 35;
    const gst = +(discountedSub * 0.05).toFixed(2);
    const total = +(discountedSub + deliveryFee + gst + state.tipAmount).toFixed(2);
    const defaultAddress = state.user ? `${state.user.address}, ${state.user.city}` : `${state.selectedCity === "All India" ? "Bengaluru" : state.selectedCity}`;

    body.innerHTML = `
        <div class="eyebrow">ORDERING FROM ${state.cart[0].restaurantName}</div>
        ${state.cart.map((c) => `
            <div class="cart-item-row">
                <div><div style="font-weight:600;color:#234386;">${c.itemName}</div><div style="font-size:12px;color:#444;">₹${c.price.toFixed(2)} &times; ${c.quantity}</div></div>
                <div class="stepper"><button onclick="updateQty('${c.cartKey}', -1)">-</button><span>${c.quantity}</span><button onclick="updateQty('${c.cartKey}', 1)">+</button></div>
            </div>
        `).join("")}

        <div style="margin-top:14px;">
            <div class="coupon-row">
                <input id="couponInput" class="checkout-input" value="${state.couponCode}" placeholder="Coupon: BITE120 or VEG50">
                <button class="btn-orange-outline" style="padding:8px 14px;" onclick="applyCoupon()">APPLY</button>
            </div>
            <label class="eyebrow-sm" style="margin-bottom:6px;">TIP YOUR DELIVERY PARTNER</label>
            <div class="tip-row">
                ${[0, 10, 20, 30, 50].map((amt) => `
                    <button class="tip-btn ${state.tipAmount === amt ? "active" : ""}" onclick="setTip(${amt})">${amt === 0 ? "No Tip" : "₹" + amt}</button>
                `).join("")}
            </div>
            <label class="veg-toggle" style="margin:8px 0;">
                <input type="checkbox" ${state.noCutlery ? "checked" : ""} onchange="state.noCutlery=this.checked">
                <span class="veg-box"></span>
                <span>🌱 ECO: DON'T SEND CUTLERY</span>
            </label>
        </div>

        <div class="bill-box">
            <div class="bill-row"><span>Item Subtotal</span><span>₹${subtotal.toFixed(2)}</span></div>
            ${discount > 0 ? `<div class="bill-row" style="color:#ed7328;font-weight:600;"><span>Promo (${state.couponCode})</span><span>-₹${discount.toFixed(2)}</span></div>` : ""}
            <div class="bill-row"><span>Delivery Fee</span><span>₹${deliveryFee.toFixed(2)}</span></div>
            <div class="bill-row"><span>GST (5%)</span><span>₹${gst.toFixed(2)}</span></div>
            ${state.tipAmount > 0 ? `<div class="bill-row"><span>Partner Tip</span><span>₹${state.tipAmount.toFixed(2)}</span></div>` : ""}
            <div class="bill-row bill-total"><span>Total To Pay</span><span>₹${total.toFixed(2)}</span></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
            <input id="checkoutAddress" class="checkout-input" value="${defaultAddress}" placeholder="Delivery Address">
            <input id="cookingNote" class="checkout-input" value="${state.cookingNote}" placeholder="Cooking instructions (e.g. less spicy, ring bell)" oninput="state.cookingNote=this.value">
            <select id="deliverySlot" class="checkout-input" onchange="state.deliverySlot=this.value">
                <option value="Deliver Now (25-30 mins)" ${state.deliverySlot.includes("Now") ? "selected" : ""}>⚡ Deliver Now (25-30 mins)</option>
                <option value="Schedule Today Evening (7:30 PM)" ${state.deliverySlot.includes("Evening") ? "selected" : ""}>🕒 Schedule Today Evening (7:30 PM)</option>
                <option value="Schedule Tomorrow Lunch (1:00 PM)" ${state.deliverySlot.includes("Lunch") ? "selected" : ""}>📅 Schedule Tomorrow Lunch (1:00 PM)</option>
            </select>
            <select id="checkoutPayment" class="checkout-input">
                <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                <option value="CARD">Credit / Debit Card</option>
                <option value="COD">Cash on Delivery</option>
            </select>
            <button class="btn-indigo full" onclick="placeOrder()">PLACE ORDER &bull; ₹${total.toFixed(2)}</button>
        </div>
    `;
}

function setTip(amt) {
    state.tipAmount = amt;
    renderCartDrawer();
}

async function placeOrder() {
    if (!state.user) {
        closeCartDrawer();
        openAuthModal();
        showToast("Sign in to place your order");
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
        state.couponCode = "";
        updateCartUI();
        closeCartDrawer();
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
    state.couponCode = "";
    updateCartUI();
    closeCartDrawer();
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
        btn.textContent = `👤 ${state.user.fullName.split(" ")[0].toUpperCase()} ⎋`;
        btn.title = "Click to sign out";
        btn.onclick = logout;
    } else {
        btn.textContent = "SIGN IN";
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
        updateAuthButton(); closeModal("authModal"); showToast(`Welcome back, ${state.user.fullName}`);
        return;
    }
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: document.getElementById("loginEmail").value, password: document.getElementById("loginPassword").value }) });
    const data = await res.json();
    if (!res.ok) { document.getElementById("loginError").textContent = data.error || "Login failed"; return; }
    state.user = data; updateAuthButton(); closeModal("authModal"); showToast(`Welcome back, ${data.fullName}`);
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
    if (!state.user) { openAuthModal(); showToast("Sign in to view orders"); return; }
    document.querySelector(".hero").classList.add("hidden");
    document.querySelector(".orange-band").classList.add("hidden");
    document.getElementById("kitchens").classList.add("hidden");
    document.getElementById("vision").classList.add("hidden");
    document.getElementById("restaurantPage").classList.add("hidden");
    document.getElementById("ordersPage").classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    await loadMyOrders();
}

function closeOrdersPage() {
    document.getElementById("ordersPage").classList.add("hidden");
    document.querySelector(".hero").classList.remove("hidden");
    document.querySelector(".orange-band").classList.remove("hidden");
    document.getElementById("kitchens").classList.remove("hidden");
    document.getElementById("vision").classList.remove("hidden");
}

function switchOrderTab(tab) {
    state.orderTab = tab;
    document.getElementById("tabActiveOrders").classList.toggle("active", tab === "active");
    document.getElementById("tabPastOrders").classList.toggle("active", tab === "past");
    loadMyOrders();
}

async function loadMyOrders() {
    const allOrders = isStaticHost() ? previewOrders : await (await fetch("/api/orders/my")).json();
    const container = document.getElementById("ordersListContainer");
    const orders = Array.isArray(allOrders)
        ? allOrders.filter((o) => state.orderTab === "active" ? o.status !== "DELIVERED" : o.status === "DELIVERED")
        : [];

    if (orders.length === 0) {
        container.innerHTML = `<div class="order-track-card" style="text-align:center;padding:42px;">
            <h3 style="font-family:'Bebas Neue',sans-serif;font-size:28px;color:#234386;">NO ${state.orderTab.toUpperCase()} ORDERS</h3>
            <p style="color:#444;margin:8px 0 18px;">Explore 840+ Indian kitchens and place your next order!</p>
            <button class="btn-indigo" onclick="closeOrdersPage()">EXPLORE KITCHENS</button>
        </div>`;
        return;
    }

    const stages = ["CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];
    const labels = ["Confirmed", "Preparing", "Out for Delivery", "Delivered"];
    const etas = ["26 mins", "18 mins", "9 mins", "Arrived"];

    container.innerHTML = orders.map((o) => {
        const idx = Math.max(0, stages.indexOf(o.status));
        const pct = (idx / 3) * 100;
        const restName = o.restaurant ? o.restaurant.name : "BiteBox Kitchen";
        const restId = o.restaurant ? o.restaurant.id : 1;
        return `
        <div class="order-track-card">
            <div class="order-head">
                <div>
                    <span class="eyebrow-sm">ORDER #${o.orderNumber}</span>
                    <strong style="font-size:20px;font-family:'Bebas Neue',sans-serif;letter-spacing:0.03em;">${restName}</strong>
                </div>
                <div style="text-align:right;">
                    <strong style="font-size:18px;color:#ed7328;">₹${Number(o.totalAmount).toFixed(2)}</strong>
                    <div style="font-size:11px;color:#555;">${o.paymentMethod || "UPI"} &bull; ETA: ${etas[idx]}</div>
                </div>
            </div>

            <div class="order-route-bar">
                <div class="order-route-fill" style="width:${pct}%"></div>
                <div class="order-scooter" style="left:${Math.max(4, Math.min(96, pct))}%">🛵</div>
            </div>

            <div class="tracker">
                ${stages.map((s, i) => `<div class="step ${i < idx ? "done" : (i === idx ? (o.status === "DELIVERED" ? "done" : "current") : "")}">${labels[i]}</div>`).join("")}
            </div>

            <div class="partner-strip">
                <div><strong>Delivery Partner:</strong> Ramesh Kumar (★ 4.9) &bull; ${o.deliveryAddress || "Hyderabad"}</div>
                <div><strong>Items:</strong> ${o.items.map((i) => `${i.itemName} &times; ${i.quantity}`).join(", ")}</div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px;">
                ${o.status !== "DELIVERED"
                    ? `<button class="btn-orange-outline" style="padding:9px 18px;" onclick="advanceOrder(${o.id})">SIMULATE NEXT STAGE &rarr;</button>`
                    : `<span style="color:#2e7d32;font-weight:600;font-size:13px;">✓ Delivered safely</span>`}
                <button class="btn-indigo-sm" onclick="reorder(${restId})">↻ REORDER</button>
            </div>
        </div>`;
    }).join("");
}

async function reorder(restaurantId) {
    closeOrdersPage();
    await openMenuModal(restaurantId);
    showToast("Ready to reorder!");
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
        const cuisineCounts = {};
        staticRestaurants.forEach((r) => {
            restaurantsByCity[r.city] = (restaurantsByCity[r.city] || 0) + 1;
            const mainCuisine = r.cuisineType.split(",")[0].trim();
            cuisineCounts[mainCuisine] = (cuisineCounts[mainCuisine] || 0) + 1;
        });
        const ordersByStatus = { CONFIRMED: 0, PREPARING: 0, OUT_FOR_DELIVERY: 0, DELIVERED: 0 };
        let totalRevenue = 0;
        previewOrders.forEach((o) => { ordersByStatus[o.status] = (ordersByStatus[o.status] || 0) + 1; totalRevenue += Number(o.totalAmount); });
        data = { totalRestaurants: staticRestaurants.length, totalOrders: previewOrders.length, totalRevenue, restaurantsByCity, cuisineCounts, ordersByStatus };
    } else {
        data = await (await fetch("/api/orders/analytics")).json();
    }

    const maxCity = Math.max(1, ...Object.values(data.restaurantsByCity || { a: 1 }));
    const cuisines = Object.entries(data.cuisineCounts || { Biryani: 180, "South Indian": 160, "North Indian": 210, Mughlai: 110, Desserts: 90 }).slice(0, 6);
    const maxCuisine = Math.max(1, ...cuisines.map((c) => c[1]));
    const vegCount = isStaticHost() ? staticRestaurants.filter((r) => r.pureVeg).length : Math.round(data.totalRestaurants * 0.52);
    const vegPct = data.totalRestaurants ? Math.round((vegCount / data.totalRestaurants) * 100) : 52;

    document.getElementById("insightsContainer").innerHTML = `
        <div class="kpi-grid">
            <div class="kpi-card"><span>Indian Kitchens</span><h3>${data.totalRestaurants}</h3></div>
            <div class="kpi-card"><span>Total Orders</span><h3>${data.totalOrders}</h3></div>
            <div class="kpi-card"><span>Total Revenue</span><h3>₹${Number(data.totalRevenue).toFixed(2)}</h3></div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px;margin-bottom:20px;">
            <div class="kpi-card" style="display:flex;align-items:center;gap:18px;">
                <svg width="96" height="96" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#ed7328" stroke-width="4.2"/>
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#2e7d32" stroke-width="4.2" stroke-dasharray="${vegPct} ${100 - vegPct}" stroke-dashoffset="25"/>
                </svg>
                <div>
                    <span style="display:block;">DIETARY MIX</span>
                    <strong style="color:#2e7d32;font-size:14px;">● ${vegPct}% Pure Veg Kitchens</strong><br>
                    <strong style="color:#ed7328;font-size:14px;">● ${100 - vegPct}% Multi-Cuisine</strong>
                </div>
            </div>

            <div class="kpi-card">
                <span style="display:block;margin-bottom:8px;">TOP CUISINES ACROSS INDIA</span>
                ${cuisines.map(([cName, cVal]) => `
                    <div class="bar-row" style="margin-bottom:6px;">
                        <div class="bar-label" style="font-size:11px;"><span>${cName}</span><span>${cVal}</span></div>
                        <div class="bar-track" style="height:7px;"><div class="bar-fill" style="width:${(cVal / maxCuisine) * 100}%;background:#ed7328;"></div></div>
                    </div>
                `).join("")}
            </div>
        </div>

        <h4 style="margin-bottom:10px;color:#234386;">KITCHENS BY INDIAN CITY</h4>
        ${Object.entries(data.restaurantsByCity).map(([city, cnt]) => `
            <div class="bar-row"><div class="bar-label"><span>${city}</span><span>${cnt}</span></div><div class="bar-track"><div class="bar-fill" style="width:${(cnt / maxCity) * 100}%"></div></div></div>
        `).join("")}
    `;
}

function closeModal(id) { document.getElementById(id).classList.remove("open"); }
function showToast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }
