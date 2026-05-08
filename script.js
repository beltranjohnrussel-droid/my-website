/* ===========================
   SAVOR & CO. — script.js
=========================== */

// ── MENU DATA ──────────────────────────────
const menuItems = [
  // MAINS
  {
    id: 1, category: "mains", name: "Grilled Ribeye Steak",
    desc: "12oz grass-fed ribeye with herb butter, garlic mashed potato & seasonal greens.",
    price: 28.99, badge: "Chef's Pick",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80"
  },
  {
    id: 2, category: "mains", name: "Truffle Mushroom Pasta",
    desc: "Fresh pappardelle, wild mushrooms, truffle oil, aged Parmesan.",
    price: 18.50,
    img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&q=80"
  },
  {
    id: 3, category: "mains", name: "Crispy Pork Belly",
    desc: "Slow-braised pork belly, apple cider glaze, roasted root vegetables.",
    price: 22.00, badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500&q=80"
  },
  {
    id: 4, category: "mains", name: "Seafood Paella",
    desc: "Spanish saffron rice, tiger prawns, mussels, clams, chorizo.",
    price: 26.50,
    img: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&q=80"
  },
  // STARTERS
  {
    id: 5, category: "starters", name: "Burrata Bruschetta",
    desc: "Fresh burrata, heirloom tomato, basil pesto on toasted sourdough.",
    price: 12.00, badge: "New",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80"
  },
  {
    id: 6, category: "starters", name: "Caesar Salad",
    desc: "Crispy romaine, shaved Parmesan, house-made Caesar dressing, croutons.",
    price: 10.50,
    img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&q=80"
  },
  {
    id: 7, category: "starters", name: "Soup of the Day",
    desc: "Ask your server for today's freshly made artisan soup.",
    price: 8.00,
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80"
  },
  // DESSERTS
  {
    id: 8, category: "desserts", name: "Molten Lava Cake",
    desc: "Warm dark chocolate cake, vanilla bean ice cream, raspberry coulis.",
    price: 9.50, badge: "Fan Fave",
    img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&q=80"
  },
  {
    id: 9, category: "desserts", name: "Crème Brûlée",
    desc: "Classic French custard with caramelized sugar crust.",
    price: 8.50,
    img: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500&q=80"
  },
  {
    id: 10, category: "desserts", name: "Mango Panna Cotta",
    desc: "Silky Italian dessert topped with fresh mango compote.",
    price: 8.00,
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80"
  },
  // DRINKS
  {
    id: 11, category: "drinks", name: "Fresh Lemonade",
    desc: "Hand-squeezed lemons, cane sugar, fresh mint, sparkling water.",
    price: 5.00,
    img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=500&q=80"
  },
  {
    id: 12, category: "drinks", name: "Cold Brew Coffee",
    desc: "18-hour slow-steeped Ethiopian blend over ice.",
    price: 6.00, badge: "New",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80"
  },
];

// ── STATE ──────────────────────────────────
let cart = []; // { id, name, price, qty }
let activeFilter = "all";

// ── RENDER MENU ────────────────────────────
function renderMenu(filter = "all") {
  const grid = document.getElementById("menuGrid");
  const items = filter === "all" ? menuItems : menuItems.filter(i => i.category === filter);

  grid.innerHTML = items.map(item => `
    <div class="menu-card" data-id="${item.id}" data-category="${item.category}">
      <div class="card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy"/>
        ${item.badge ? `<span class="card-badge">${item.badge}</span>` : ""}
      </div>
      <div class="card-body">
        <p class="card-category">${item.category}</p>
        <h3 class="card-name">${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <p class="card-price">$${item.price.toFixed(2)}<span> /plate</span></p>
          <button class="add-btn" onclick="addToCart(${item.id})" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ── FILTER BUTTONS ─────────────────────────
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderMenu(activeFilter);
  });
});

// ── CART LOGIC ─────────────────────────────
function addToCart(itemId) {
  const item = menuItems.find(i => i.id === itemId);
  const existing = cart.find(c => c.id === itemId);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }

  updateCartUI();
  flashCartBtn();
}

function removeFromCart(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  const countEl = document.getElementById("cartCount");
  countEl.textContent = count;
  countEl.classList.toggle("show", count > 0);

  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const subtotalEl = document.getElementById("subtotal");
  const grandEl = document.getElementById("grandTotal");

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart">Your cart is empty. Add items from the menu!</p>`;
    totalEl.style.display = "none";
    return;
  }

  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <span class="cart-item-name">${c.name}</span>
      <span class="cart-item-qty">x${c.qty}</span>
      <span class="cart-item-price">$${(c.price * c.qty).toFixed(2)}</span>
      <button class="remove-item" onclick="removeFromCart(${c.id})" title="Remove">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `).join("");

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const grand = subtotal + 2.99;
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  grandEl.textContent = `$${grand.toFixed(2)}`;
  totalEl.style.display = "block";
}

function flashCartBtn() {
  const btn = document.getElementById("cartBtn");
  btn.style.transform = "scale(1.3)";
  btn.style.background = "#c8963e";
  btn.style.color = "#fff";
  setTimeout(() => {
    btn.style.transform = "";
    btn.style.background = "";
    btn.style.color = "";
  }, 300);
}

// Scroll to payment on cart click
document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("payment").scrollIntoView({ behavior: "smooth" });
});

// ── PAYMENT METHOD SWITCHER ────────────────
document.querySelectorAll(".pm-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".pm-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    const method = card.dataset.method;
    document.querySelectorAll(".form-panel").forEach(p => p.classList.add("hidden"));
    document.getElementById(`panel-${method}`).classList.remove("hidden");

    // Check the radio
    card.querySelector("input[type='radio']").checked = true;
  });
});

// ── CARD NUMBER FORMATTING ─────────────────
const cardInput = document.getElementById("cardNum");
if (cardInput) {
  cardInput.addEventListener("input", (e) => {
    let val = e.target.value.replace(/\D/g, "").substring(0, 16);
    e.target.value = val.replace(/(.{4})/g, "$1 ").trim();
  });
}

// ── PLACE ORDER ────────────────────────────
document.getElementById("placeOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add at least one item to your order before checking out!");
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    return;
  }

  // Simple validation
  const activePanel = document.querySelector(".form-panel:not(.hidden)");
  const inputs = activePanel.querySelectorAll("input");
  let valid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = "#d4522a";
      valid = false;
      setTimeout(() => input.style.borderColor = "", 2000);
    }
  });

  if (!valid) {
    inputs[0].focus();
    return;
  }

  // Show success modal
  const orderId = Math.floor(Math.random() * 90000) + 10000;
  document.getElementById("orderId").textContent = orderId;
  document.getElementById("successModal").classList.remove("hidden");
});

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("successModal").classList.add("hidden");
  cart = [];
  updateCartUI();
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
});

// Close modal on overlay click
document.getElementById("successModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("successModal")) {
    document.getElementById("successModal").classList.add("hidden");
    cart = [];
    updateCartUI();
  }
});

// ── NAVBAR SCROLL & MOBILE TOGGLE ─────────
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  updateActiveLink();
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  if (navLinks.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
  }
});

// Close mobile nav on link click
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.querySelectorAll("span").forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
  });
});

// ── ACTIVE NAV LINK ON SCROLL ──────────────
function updateActiveLink() {
  const sections = ["home", "menu", "about", "payment", "contact"];
  let current = "home";

  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY >= section.offsetTop - 120) {
      current = id;
    }
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// ── FADE-IN ON SCROLL ─────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".stat, .contact-card, .feature, .about-content > *").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ── INIT ──────────────────────────────────
renderMenu();
