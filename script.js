// ========================================
// RITTIKRAI PRODUCTION SYSTEM (FINAL FIXED)
// ========================================


// =============================
// WEBSITE VISIT COUNTER
// =============================
function countWebsiteVisit() {
  let visits = parseInt(localStorage.getItem("websiteVisits")) || 0;
  visits += 1;
  localStorage.setItem("websiteVisits", visits);
}


// =============================
// FORCE LOGIN (CUSTOMER)
// =============================
function requireCustomerLogin() {
  const logged = sessionStorage.getItem("customerLogged");
  const page = window.location.href;

  if (!logged && 
     !page.includes("customer-login.html") &&
     !page.includes("login.html") &&
     !page.includes("admin.html")) {

    window.location.replace("customer-login.html");
  }
}


// =============================
// CUSTOMER LOGIN
// =============================
function customerLogin() {
  const email = document.getElementById("customer-email");
  const pass = document.getElementById("customer-password");

  if (email.value && pass.value) {
    sessionStorage.setItem("customerLogged", "true");
    showCenterMessage("เข้าสู่ระบบสำเร็จ ✅");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  } else {
    showCenterMessage("กรอกข้อมูลให้ครบ ❌");
  }
}

function customerLogout() {
  sessionStorage.removeItem("customerLogged");
  showCenterMessage("ออกจากระบบแล้ว");
  setTimeout(() => {
    window.location.href = "customer-login.html";
  }, 1500);
}


// =============================
// ADMIN LOGIN
// =============================
function requireAdminLogin() {
  const logged = sessionStorage.getItem("adminLogged");
  const page = window.location.href;

  if (!logged && !page.includes("login.html")) {
    window.location.replace("login.html");
  }
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "1234") {
    sessionStorage.setItem("adminLogged", "true");
    showCenterMessage("Login Admin สำเร็จ ✅");
    setTimeout(() => {
      window.location.href = "admin.html";
    }, 1500);
  } else {
    showCenterMessage("Username หรือ Password ผิด ❌");
  }
}

function logout() {
  sessionStorage.removeItem("adminLogged");
  showCenterMessage("ออกจากระบบแล้ว");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}


// =============================
// CENTER STATUS UI
// =============================
function showCenterMessage(text) {
  const overlay = document.createElement("div");
  overlay.className = "luxury-overlay";
  overlay.innerHTML = `
    <div class="luxury-box">
      <div class="luxury-icon">✔</div>
      <div class="luxury-text">${text}</div>
    </div>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => {
    overlay.classList.add("fade-out");
    setTimeout(() => overlay.remove(), 500);
  }, 2000);
}


// ===== DEFAULT PRODUCTS =====
const defaultProducts = [
  {
    name: "Astrophytum Asterias",
    price: 450,
    description: "กระบองเพชรดาว ขนาดเล็ก ดูแลง่าย",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
  },
  {
    name: "Golden Barrel",
    price: 890,
    description: "ทรงกลม หนามสีทอง เหมาะแต่งบ้าน",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09"
  },
  {
    name: "Mini Succulent Set",
    price: 320,
    description: "ชุดไม้อวบน้ำ 3 ต้น สำหรับโต๊ะทำงาน",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
  }
];


// =============================
// LOAD PRODUCTS (SHOP)
// =============================
function loadProducts() {
  const container = document.getElementById("product-list");
  if (!container) return;

  const products = JSON.parse(localStorage.getItem("products")) || defaultProducts;

  container.innerHTML = "";

  products.forEach((p, index) => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" class="product-img">
        <div class="card-content">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <p class="price">฿${p.price.toLocaleString()}</p>
          <button onclick="addToCart(${index})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}


// =============================
// CART SYSTEM
// =============================
function addToCart(index) {
  const products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item.name === products[index].name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...products[index], qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showCenterMessage("เพิ่มลงตะกร้าแล้ว 🛒");
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cart-count-badge");
  if (badge) badge.innerText = totalItems;
}


// =============================
// CHECKOUT
// =============================
function processPayment() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    showCenterMessage("ไม่มีสินค้าในตะกร้า ❌");
    return;
  }

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  orders.push({
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    date: new Date().toISOString()
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");

  showCenterMessage("ชำระเงินสำเร็จ 🎉");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1500);
}


// =============================
// ADMIN STATS
// =============================
function loadAdminStats() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  document.getElementById("admin-order-count").innerText = orders.length;

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  document.getElementById("admin-revenue").innerText = revenue.toLocaleString();

  const list = document.getElementById("order-list");
  list.innerHTML = "";

  orders.forEach((order, index) => {
    list.innerHTML += `
      <div style="border:1px solid #ccc;padding:10px;margin-bottom:10px;">
        <strong>Order #${index + 1}</strong><br>
        ${order.items.map(i => `${i.name} x${i.qty}`).join(", ")}<br>
        รวม: ${order.total.toLocaleString()} บาท
      </div>
    `;
  });

  const visits = parseInt(localStorage.getItem("websiteVisits")) || 0;
  const visitBox = document.getElementById("visit-count-box");

  if (!visitBox) {
    const box = document.createElement("p");
    box.id = "visit-count-box";
    box.innerHTML = "จำนวนผู้เข้าชมเว็บไซต์: " + visits.toLocaleString() + " ครั้ง";
    list.parentElement.appendChild(box);
  } else {
    visitBox.innerHTML = "จำนวนผู้เข้าชมเว็บไซต์: " + visits.toLocaleString() + " ครั้ง";
  }
}


// =============================
// ADMIN PRODUCT CONTROL
// =============================
function loadAdminProducts() {
  const container = document.getElementById("admin-product-list");
  if (!container) return;

  const products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
  container.innerHTML = "";

  products.forEach((p, index) => {
    container.innerHTML += `
      <div style="border:1px solid #ccc;padding:10px;margin-bottom:10px;">
        <img src="${p.image}" width="80"><br>
        <strong>${p.name}</strong><br>
        ฿${p.price.toLocaleString()}<br>
        ${p.description}<br><br>
        <button onclick="deleteAdminProduct(${index})" 
        style="background:red;color:white;border:none;padding:5px 10px;cursor:pointer;">
        ลบสินค้า
        </button>
      </div>
    `;
  });
}

function deleteAdminProduct(index) {
  let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  showCenterMessage("ลบสินค้าเรียบร้อย ❌");
  loadAdminProducts();
}


// =============================
// AUTO LOAD
// =============================
document.addEventListener("DOMContentLoaded", function () {

  countWebsiteVisit();

  const page = window.location.pathname;

  if (page.includes("index.html") ||
      page.includes("products.html") ||
      page.includes("cart.html")) {
    requireCustomerLogin();
  }

  loadProducts();
  updateCartCount();
});
// =============================
// PAYMENT METHOD TOGGLE
// =============================
function togglePaymentMethod() {

  const method = document.getElementById("payment-method").value;

  const sections = document.querySelectorAll(".payment-section");
  sections.forEach(sec => sec.style.display = "none");

  if (method === "card") {
    document.getElementById("card-section").style.display = "block";
  }

  if (method === "bank") {
    document.getElementById("bank-section").style.display = "block";
  }

  if (method === "promptpay") {
    document.getElementById("promptpay-section").style.display = "block";
  }

  if (method === "cod") {
    document.getElementById("cod-section").style.display = "block";
  }
}