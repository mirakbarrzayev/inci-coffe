// ==========================================
// TELEGRAM BOT AYARLARI (İstəyə bağlı)
// ==========================================
const TELEGRAM_BOT_TOKEN = ""; // Məsələn: "7123456789:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw"
const TELEGRAM_CHAT_ID = "";   // Məsələn: "123456789"

const FALLBACK_IMG = "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80";
const BRAND_SVG_ICON = `<svg class="brand-mini-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="20" height="20" fill="none" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#14110F"/><path d="M22 18c0-4 6-4 6-8M32 20c0-5 7-5 7-11M40 16c4 0 6-2 6-4" stroke="#C8A96E" stroke-width="2.4" stroke-linecap="round"/><path d="M16 26h26v9a13 13 0 0 1-13 13h0a13 13 0 0 1-13-13V26z" stroke="#F5EFE6" stroke-width="2.4" stroke-linejoin="round"/><path d="M42 30h4a5.5 5.5 0 0 1 0 11h-4" stroke="#F5EFE6" stroke-width="2.4" stroke-linecap="round"/><line x1="14" y1="53" x2="44" y2="53" stroke="#C8A96E" stroke-width="2.2" stroke-linecap="round"/></svg>`;

async function sendTelegramNotification(messageText) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;
  try {
    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageText,
        parse_mode: "HTML"
      })
    });
  } catch (err) {
    console.error("Telegram bildiriş xətası:", err);
  }
}

// 1. Xəzri & Dəm Tam Menyu (8 Kateqoriya — 42 Məhsul)
const defaultMenuData = [
  // 1. İsti Qəhvələr (Hot Coffees)
  {
    id: 101,
    name: "Caffè Americano",
    category: "hot",
    type: "drink",
    price: 3.80,
    desc: "Espresso və qaynar su.",
    img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 102,
    name: "Caffè Latte",
    category: "hot",
    type: "drink",
    price: 5.20,
    desc: "Espresso, buxarda isidilmiş süd və yüngül süd köpüyü.",
    img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 103,
    name: "Cappuccino",
    category: "hot",
    type: "drink",
    price: 5.00,
    desc: "Bərabər nisbətdə espresso, buxarda isidilmiş süd və sıx köpük.",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 104,
    name: "Caffè Mocha",
    category: "hot",
    type: "drink",
    price: 6.20,
    desc: "Espresso, şokolad sousu, isidilmiş süd və krem.",
    img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 105,
    name: "White Chocolate Mocha",
    category: "hot",
    type: "drink",
    price: 6.50,
    desc: "Espresso, ağ şokolad sousu, isidilmiş süd və krem.",
    img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 106,
    name: "Caramel Macchiato",
    category: "hot",
    type: "drink",
    price: 6.30,
    desc: "Vanil siropu, süd, üzərinə əlavə olunan espresso və karamel toru.",
    img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 107,
    name: "Flat White",
    category: "hot",
    type: "drink",
    price: 5.50,
    desc: "Ristretto/espresso shot-lar və incə, məxməri mikro-köpük (microfoam).",
    img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 108,
    name: "Pike Place Roast / Brewed Coffee",
    category: "hot",
    type: "drink",
    price: 3.60,
    desc: "Klassik filtr/dəmlənmiş qara qəhvə.",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"
  },

  // 2. Soyuq Qəhvələr (Cold Coffees)
  {
    id: 201,
    name: "Iced Caffè Latte / Iced Caramel Macchiato",
    category: "cold",
    type: "drink",
    price: 6.20,
    desc: "Buzlu klassik süd-espresso içkiləri.",
    img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 202,
    name: "Cold Brew Coffee",
    category: "cold",
    type: "drink",
    price: 5.50,
    desc: "Soyuq suda uzun müddət dəmlənmiş qəhvə.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 203,
    name: "Vanilla Sweet Cream Cold Brew",
    category: "cold",
    type: "drink",
    price: 6.40,
    desc: "Cold brew üzərində vanilli şirin krem.",
    img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 204,
    name: "Salted Caramel Cream Cold Brew",
    category: "cold",
    type: "drink",
    price: 6.60,
    desc: "Duzlu karamel köpüklü cold brew.",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 205,
    name: "Iced Shaken Espresso",
    category: "cold",
    type: "drink",
    price: 5.80,
    desc: "Buz və siropla çalxalanmış espresso, üzərində az süd.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 206,
    name: "Nitro Cold Brew",
    category: "cold",
    type: "drink",
    price: 6.50,
    desc: "Azotla qazlaşdırılmış, kremli teksturalı soyuq qəhvə.",
    img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
  },

  // 3. Frappuccino® (Buzlu Blend İçkilər)
  {
    id: 301,
    name: "Caramel Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 6.80,
    desc: "Karamel siropu və sousu ilə buzlu blend içki.",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 302,
    name: "Mocha Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 6.80,
    desc: "Şokolad və qəhvə əsaslı buzlu içki.",
    img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 303,
    name: "Java Chip Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 7.20,
    desc: "Qəhvə, şokolad çipləri və buzlu qarışıq.",
    img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 304,
    name: "White Chocolate Mocha Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 7.20,
    desc: "Ağ şokoladlı buzlu versiya.",
    img: "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 305,
    name: "Matcha Crème Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 7.00,
    desc: "Yaşıl çay (matcha) əsaslı, qəhvəsiz buzlu içki.",
    img: "https://images.unsplash.com/photo-1536256263955-0c4a99ce09bd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 306,
    name: "Strawberries & Crème Frappuccino",
    category: "frappuccino",
    type: "drink",
    price: 6.90,
    desc: "Çiyələk və krem dadlı buzlu içki.",
    img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
  },

  // 4. Çaylar və Matcha (Teas & Matcha)
  {
    id: 401,
    name: "Matcha Tea Latte (İsti və ya Buzlu)",
    category: "tea",
    type: "drink",
    price: 6.50,
    desc: "Yaşıl çay tozu və süd.",
    img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 402,
    name: "Chai Tea Latte (İsti və ya Buzlu)",
    category: "tea",
    type: "drink",
    price: 6.00,
    desc: "Ədviyyatlı çay konsentratı və süd.",
    img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 403,
    name: "English Breakfast Tea",
    category: "tea",
    type: "drink",
    price: 4.20,
    desc: "Klassik qara çay.",
    img: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 404,
    name: "Earl Grey Tea",
    category: "tea",
    type: "drink",
    price: 4.40,
    desc: "Berqamot ətirli qara çay.",
    img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 405,
    name: "Mint / Herbal Infusions",
    category: "tea",
    type: "drink",
    price: 4.50,
    desc: "Nanə və bitki çayları.",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
  },

  // 5. Refreshers və Digər İsti/Soyuq İçkilər
  {
    id: 501,
    name: "Strawberry Açaí Refresher",
    category: "refreshers",
    type: "drink",
    price: 6.20,
    desc: "Meyvə dadlı, yüngül kofeinli soyuq içki.",
    img: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 502,
    name: "Mango Dragonfruit Refresher",
    category: "refreshers",
    type: "drink",
    price: 6.20,
    desc: "Manqo və əjdaha meyvəsi (dragonfruit) aromalı içki.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 503,
    name: "Pink Drink / Paradise Drink",
    category: "refreshers",
    type: "drink",
    price: 6.60,
    desc: "Refresher bazasının hindqozu südü ilə hazırlanmış versiyası.",
    img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 504,
    name: "Hot Chocolate / Signature Chocolate",
    category: "refreshers",
    type: "drink",
    price: 5.50,
    desc: "İsti şokolad içkiləri.",
    img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 505,
    name: "Steamed Milk",
    category: "refreshers",
    type: "drink",
    price: 3.50,
    desc: "Sadə isidilmiş və ya vanilli/ballı süd.",
    img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80"
  },

  // 6. Un Məmulatları və Şirniyyatlar (Bakery & Pastries)
  {
    id: 601,
    name: "Butter Croissant",
    category: "bakery",
    type: "food",
    price: 4.20,
    desc: "Yağlı klassik kruasan.",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 602,
    name: "Chocolate Croissant (Pain au Chocolat)",
    category: "bakery",
    type: "food",
    price: 4.80,
    desc: "Şokoladlı kruasan.",
    img: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 603,
    name: "Almond Croissant",
    category: "bakery",
    type: "food",
    price: 5.40,
    desc: "Badamlı kruasan.",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 604,
    name: "Banana Walnut Bread / Lemon Loaf",
    category: "bakery",
    type: "food",
    price: 4.90,
    desc: "Dilimlənmiş kekslər.",
    img: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 605,
    name: "Blueberry / Chocolate Chip Muffin",
    category: "bakery",
    type: "food",
    price: 4.70,
    desc: "Maffin növləri.",
    img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 606,
    name: "Cinnamon Roll / Pastry",
    category: "bakery",
    type: "food",
    price: 5.20,
    desc: "Darçınlı bulkalar və şirniyyatlar.",
    img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 607,
    name: "Cookies & Brownies",
    category: "bakery",
    type: "food",
    price: 4.60,
    desc: "Peçenye və brauni.",
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
  },

  // 7. Səhər Yeməkləri, Sendviçlər və Qəlyanaltılar
  {
    id: 701,
    name: "Egg Bites",
    category: "breakfast",
    type: "food",
    price: 6.40,
    desc: "Yumurtalı kiçik omlet/qəlyanaltı porsiyaları (pendirli, göbələkli və ya ətli variantlar).",
    img: "https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 702,
    name: "Breakfast Sandwiches & Wraps",
    category: "breakfast",
    type: "food",
    price: 7.50,
    desc: "Səhər sendviçləri və lavaş/wrap-lər.",
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 703,
    name: "Panini / Toasties",
    category: "breakfast",
    type: "food",
    price: 7.80,
    desc: "İsti sendviçlər və tostlar.",
    img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 704,
    name: "Oatmeal / Granola Cups",
    category: "breakfast",
    type: "food",
    price: 5.90,
    desc: "Yulaf sıyığı və qranola.",
    img: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=600&q=80"
  },

  // 8. Ev Üçün Qəhvə və Aksesuarlar (At Home)
  {
    id: 801,
    name: "Whole Bean / Ground Coffee",
    category: "athome",
    type: "food",
    price: 18.00,
    desc: "Dənəvər və ya üyüdülmüş paket qəhvələr (Light, Medium, Dark roast).",
    img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 802,
    name: "VIA® Instant Coffee",
    category: "athome",
    type: "food",
    price: 12.50,
    desc: "Ani həll olan qəhvə paketləri.",
    img: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 803,
    name: "Tumblers, Mugs & Cold Cups",
    category: "athome",
    type: "food",
    price: 22.00,
    desc: "Termos stəkanlar, keramika fincanlar və soyuq içki stəkanları.",
    img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80"
  }
];

if (!localStorage.getItem("xezri_menu")) {
  localStorage.setItem("xezri_menu", JSON.stringify(defaultMenuData));
}

function getMenuData() {
  return JSON.parse(localStorage.getItem("xezri_menu")) || defaultMenuData;
}

// State
let cart = JSON.parse(localStorage.getItem("xezri_cart")) || [];
let activeCategory = "all";
let userPoints = Number(localStorage.getItem("xezri_points")) || 0;
let promoDiscountRate = 0;

let selectedProduct = null;
let customState = { size: "S (250ml)", sizePrice: 0, milk: "Adi süd", milkPrice: 0, syrup: "Siropsuz", syrupPrice: 0 };

function saveCart() {
  localStorage.setItem("xezri_cart", JSON.stringify(cart));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// Mobil menyu
const navLinks = document.getElementById("navLinks");
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 2. Menyunu Render Etmək
const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");

function renderMenu() {
  const menuData = getMenuData();
  const query = searchInput.value.toLowerCase().trim();
  const filtered = menuData.filter(item => {
    const matchCat = activeCategory === "all" || item.category === activeCategory;
    const matchText = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  menuGrid.innerHTML = filtered.length ? filtered.map(item => `
    <div class="menu-card">
      <img src="${item.img || FALLBACK_IMG}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';">
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title-with-icon">${BRAND_SVG_ICON}<span>${item.name}</span></h3>
          <span class="price">${Number(item.price).toFixed(2)} ₼</span>
        </div>
        <p class="card-desc">${item.desc}</p>
        <button class="add-btn" onclick="openCustomizeModal(${item.id})">
          ${item.type === "drink" ? "🎛️ Seç və Əlavə Et" : "+ Səbətə Əlavə Et"}
        </button>
      </div>
    </div>
  `).join("") : `<p class="muted-text">Axtarışa uyğun məhsul tapılmadı.</p>`;
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});
searchInput.addEventListener("input", renderMenu);

// 3. Fərdiləşdirmə Modalı
const customModal = document.getElementById("customModal");

function openCustomizeModal(id) {
  selectedProduct = getMenuData().find(p => p.id === id);
  if (!selectedProduct) return;

  if (selectedProduct.type === "food") {
    addItemToCart({
      cartKey: `${selectedProduct.id}-std`,
      id: selectedProduct.id,
      name: selectedProduct.name,
      unitPrice: Number(selectedProduct.price),
      details: "Standart porsiya",
      qty: 1
    });
    return;
  }

  const modalImg = document.getElementById("modalImg");
  modalImg.onerror = () => { modalImg.src = FALLBACK_IMG; };
  modalImg.src = selectedProduct.img || FALLBACK_IMG;
  document.getElementById("modalTitle").textContent = selectedProduct.name;
  document.getElementById("modalDesc").textContent = selectedProduct.desc;

  customState = { size: "S (250ml)", sizePrice: 0, milk: "Adi süd", milkPrice: 0, syrup: "Siropsuz", syrupPrice: 0 };
  document.querySelectorAll(".option-pills").forEach(group => {
    group.querySelectorAll(".pill").forEach((p, idx) => p.classList.toggle("active", idx === 0));
  });

  updateModalPrice();
  customModal.classList.add("open");
}

function setupPillGroup(containerId, keyName, priceKey) {
  const container = document.getElementById(containerId);
  container.querySelectorAll(".pill").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      customState[keyName] = pill.dataset.val;
      customState[priceKey] = parseFloat(pill.dataset.price);
      updateModalPrice();
    });
  });
}

setupPillGroup("sizeOptions", "size", "sizePrice");
setupPillGroup("milkOptions", "milk", "milkPrice");
setupPillGroup("syrupOptions", "syrup", "syrupPrice");

function updateModalPrice() {
  const total = Number(selectedProduct.price) + customState.sizePrice + customState.milkPrice + customState.syrupPrice;
  document.getElementById("modalTotalPrice").textContent = `${total.toFixed(2)} ₼`;
}

document.getElementById("confirmCustomBtn").addEventListener("click", () => {
  const unitPrice = Number(selectedProduct.price) + customState.sizePrice + customState.milkPrice + customState.syrupPrice;
  const details = `${customState.size} • ${customState.milk} • ${customState.syrup}`;
  const cartKey = `${selectedProduct.id}-${details}`;

  addItemToCart({
    cartKey,
    id: selectedProduct.id,
    name: selectedProduct.name,
    unitPrice,
    details,
    qty: 1
  });

  customModal.classList.remove("open");
});

document.getElementById("closeCustomModal").addEventListener("click", () => customModal.classList.remove("open"));

// 4. Səbət, Promo-kod və Bonus Endirimi
function addItemToCart(newItem) {
  const existing = cart.find(i => i.cartKey === newItem.cartKey);
  if (existing) existing.qty += 1;
  else cart.push(newItem);
  saveCart();
  updateCartUI();
  showToast(`✔ ${newItem.name} səbətə əlavə olundu`);
}

function changeQty(cartKey, delta) {
  const item = cart.find(i => i.cartKey === cartKey);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.cartKey !== cartKey);
  saveCart();
  updateCartUI();
}

document.getElementById("applyPromoBtn").addEventListener("click", () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  if (code === "XEZRI10") {
    promoDiscountRate = 0.10;
    showToast("🎉 XEZRI10 tətbiq edildi! 10% endirim");
  } else {
    promoDiscountRate = 0;
    showToast("❌ Yanlış promo-kod");
  }
  updateCartUI();
});

document.getElementById("useBonusCheck").addEventListener("change", updateCartUI);

function updateCartUI() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subTotal = cart.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  const redeemBox = document.getElementById("redeemBox");
  const useBonusCheck = document.getElementById("useBonusCheck");
  redeemBox.style.display = userPoints >= 200 ? "flex" : "none";
  if (userPoints < 200) useBonusCheck.checked = false;

  let discount = subTotal * promoDiscountRate;
  if (useBonusCheck.checked && userPoints >= 200) discount += 5.00;
  const finalTotal = Math.max(0, subTotal - discount);

  document.getElementById("cartCount").textContent = totalCount;
  document.getElementById("subTotal").textContent = `${subTotal.toFixed(2)} ₼`;
  document.getElementById("discountAmount").textContent = `-${discount.toFixed(2)} ₼`;
  document.getElementById("cartTotal").textContent = `${finalTotal.toFixed(2)} ₼`;

  const cartItemsContainer = document.getElementById("cartItems");
  if (!cart.length) {
    cartItemsContainer.innerHTML = `<p class="muted-text" style="text-align:center; margin-top:40px;">Səbətiniz boşdur.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div class="item-meta">${item.details}</div>
        <div style="color:var(--accent); font-weight:700; font-size:0.9rem;">${(item.unitPrice * item.qty).toFixed(2)} ₼</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.cartKey}', -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.cartKey}', 1)">+</button>
      </div>
    </div>
  `).join("");
}

// 5. Loyallıq UI
function updateLoyaltyUI() {
  document.getElementById("userPoints").textContent = userPoints;
  const pct = Math.min(100, (userPoints / 200) * 100);
  document.getElementById("pointsProgress").style.width = `${pct}%`;

  const hint = document.getElementById("pointsHint");
  const tier = document.getElementById("tierBadge");

  if (userPoints >= 500) tier.textContent = "Qızıl Üzv";
  else if (userPoints >= 200) tier.textContent = "Gümüş Üzv";
  else tier.textContent = "Bürünc Üzv";

  hint.textContent = userPoints >= 200
    ? "🎉 Təbriklər! Səbətdə 5.00 ₼ bonus endirimi aktivdir."
    : `Endirim üçün daha ${200 - userPoints} xal lazımdır`;
}

// 6. Sifariş Təsdiqi
document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!cart.length) return showToast("⚠️ Səbətiniz boşdur!");

  const customer = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const orderType = document.querySelector('input[name="orderType"]:checked').value;
  const finalAmount = parseFloat(document.getElementById("cartTotal").textContent);
  const usedBonus = document.getElementById("useBonusCheck").checked;

  if (orderType === "Çatdırılma" && !address) {
    return showToast("⚠️ Çatdırılma üçün ünvan daxil edin!");
  }

  if (usedBonus) userPoints = Math.max(0, userPoints - 200);
  const earnedPoints = Math.round(finalAmount * 10);
  userPoints += earnedPoints;
  localStorage.setItem("xezri_points", userPoints);

  const itemsSummary = cart.map(i => `${i.name} (${i.details}) x${i.qty}`).join(" | ");
  const orderId = Math.floor(1000 + Math.random() * 9000);

  const newOrder = {
    id: orderId,
    date: new Date().toLocaleString("az-AZ"),
    customer,
    phone,
    address,
    items: itemsSummary,
    total: `${finalAmount.toFixed(2)} ₼`,
    type: orderType,
    status: "Gözləyir"
  };

  const history = JSON.parse(localStorage.getItem("xezri_history")) || [];
  history.unshift(newOrder);
  localStorage.setItem("xezri_history", JSON.stringify(history));

  const tgMsg = `☕ <b>XƏZRİ &amp; DƏM — YENİ SİFARİŞ #${orderId}</b>\n\n` +
                `👤 <b>Müştəri:</b> ${customer}\n` +
                `📞 <b>Telefon:</b> ${phone}\n` +
                `🚚 <b>Növ:</b> ${orderType} ${address ? '(' + address + ')' : ''}\n` +
                `🧾 <b>Məhsullar:</b>\n${cart.map(i => `• ${i.name} (${i.details}) x${i.qty}`).join("\n")}\n\n` +
                `💰 <b>Yekun Məbləğ:</b> ${finalAmount.toFixed(2)} ₼`;
  await sendTelegramNotification(tgMsg);

  showToast(`✅ Sifariş #${orderId} qəbul edildi! +${earnedPoints} xal qazandınız.`);

  cart = [];
  saveCart();
  promoDiscountRate = 0;
  document.getElementById("promoInput").value = "";
  updateCartUI();
  updateLoyaltyUI();
  e.target.reset();
  syncAddressField();
  closeCart();
});

// 7. İnteraktiv Kofe və Məhsul Testi (4 Sual + Cavablara Uyğun Tövsiyə)
const quizSteps = [
  {
    q: "1. İndi nə istəyirsiniz?",
    options: [
      { text: "☕ İçki (kofe, çay və ya sərinləşdirici)", val: "drink", label: "İçki" },
      { text: "🥐 Yemək, qəlyanaltı və ya ev üçün məhsul", val: "food", label: "Yemək / Ev" }
    ]
  },
  {
    q: "2. Temperatur və ya vaxt seçiminiz?",
    options: [
      { text: "🔥 İsti / Səhər enerjisi", val: "hot", label: "İsti / Səhər" },
      { text: "🧊 Soyuq / Təravətli / Evdə", val: "cold", label: "Soyuq / Evdə" }
    ]
  },
  {
    q: "3. Dad və xarakter seçiminiz?",
    options: [
      { text: "🍫 Şirin, kremli və ya şokoladlı", val: "sweet", label: "Şirin & Kremli" },
      { text: "⚡ Tünd, kofeinli və ya balanslı", val: "strong", label: "Tünd & Balanslı" }
    ]
  },
  {
    q: "4. Əhvalınız hansına yaxındır?",
    options: [
      { text: "✨ Xüsusi və fərqli ləzzət", val: "special", label: "Xüsusi Ləzzət" },
      { text: "🌿 Klassik və rahat seçim", val: "classic", label: "Klassik Seçim" }
    ]
  }
];
let quizAnswers = [];

function resolveQuizRecommendation(answers, menuItems) {
  const [kind, temp, taste, mood] = answers;
  let recId = 103;

  if (kind === "drink") {
    if (temp === "hot" && taste === "sweet") {
      recId = mood === "special" ? 105 : 104;
    } else if (temp === "hot" && taste === "strong") {
      recId = mood === "special" ? 107 : 101;
    } else if (temp === "cold" && taste === "sweet") {
      recId = mood === "special" ? 303 : 203;
    } else if (temp === "cold" && taste === "strong") {
      recId = mood === "special" ? 206 : 202;
    }
  } else {
    if (temp === "hot" && taste === "sweet") {
      recId = mood === "special" ? 603 : 602;
    } else if (temp === "hot" && taste === "strong") {
      recId = mood === "special" ? 701 : 702;
    } else if (temp === "cold" && taste === "sweet") {
      recId = mood === "special" ? 704 : 605;
    } else if (temp === "cold" && taste === "strong") {
      recId = mood === "special" ? 801 : 802;
    }
  }

  return menuItems.find(p => p.id === recId) || menuItems[0];
}

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  if (quizAnswers.length < quizSteps.length) {
    const stepIdx = quizAnswers.length;
    const step = quizSteps[stepIdx];
    container.innerHTML = `
      <div class="quiz-progress-row">
        <span>Sual ${stepIdx + 1} / ${quizSteps.length}</span>
        ${stepIdx > 0 ? `<button type="button" class="btn-small" style="padding:4px 10px; font-size:0.75rem;" onclick="stepBackQuiz()">← Geri</button>` : ""}
      </div>
      <h4>${step.q}</h4>
      <div class="quiz-options">
        ${step.options.map(o => `<button class="quiz-opt-btn" onclick="answerQuiz('${o.val}')">${o.text}</button>`).join("")}
      </div>
    `;
  } else {
    const menuItems = getMenuData();
    const rec = resolveQuizRecommendation(quizAnswers, menuItems);
    const chosenLabels = quizAnswers.map((val, idx) => {
      const found = quizSteps[idx]?.options.find(o => o.val === val);
      return found ? found.label : val;
    });

    container.innerHTML = `
      <span class="badge">Cavablarınıza Uyğun Tövsiyə</span>
      <div class="quiz-summary-tags">
        ${chosenLabels.map(lbl => `<span class="quiz-tag">✔ ${lbl}</span>`).join("")}
      </div>
      <h3 class="card-title-with-icon" style="font-size:1.3rem;">${BRAND_SVG_ICON}<span>${rec.name} — ${Number(rec.price).toFixed(2)} ₼</span></h3>
      <p class="muted-text" style="margin:8px 0 16px;">${rec.desc}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="openCustomizeModal(${rec.id})">${rec.type === "drink" ? "Seç və Sifariş Et" : "Səbətə Əlavə Et"}</button>
        <button class="btn btn-outline" onclick="resetQuiz()">Yenidən Test Et</button>
      </div>
    `;
  }
}

function answerQuiz(val) { quizAnswers.push(val); renderQuiz(); }
function stepBackQuiz() { quizAnswers.pop(); renderQuiz(); }
function resetQuiz() { quizAnswers = []; renderQuiz(); }

// 8. Masa Rezervasiyası
document.getElementById("reservationForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const resObj = {
    name: document.getElementById("resName").value.trim(),
    phone: document.getElementById("resPhone").value.trim(),
    date: document.getElementById("resDate").value,
    time: document.getElementById("resTime").value,
    guests: document.getElementById("resGuests").value,
    zone: document.getElementById("resZone").value
  };

  const reservations = JSON.parse(localStorage.getItem("xezri_reservations")) || [];
  reservations.unshift(resObj);
  localStorage.setItem("xezri_reservations", JSON.stringify(reservations));

  const tgResMsg = `📅 <b>XƏZRİ &amp; DƏM — YENİ MASA REZERVASİYASI</b>\n\n` +
                   `👤 <b>Ad:</b> ${resObj.name}\n` +
                   `📞 <b>Telefon:</b> ${resObj.phone}\n` +
                   `🗓 <b>Tarix / Saat:</b> ${resObj.date} — ${resObj.time}\n` +
                   `👥 <b>Qonaq:</b> ${resObj.guests} (${resObj.zone})`;
  await sendTelegramNotification(tgResMsg);

  showToast(`📅 ${resObj.name}, ${resObj.date} saat ${resObj.time} üçün masanız rezerv edildi!`);
  e.target.reset();
});

// 9. Səbət və Sifariş Tarixçəsi
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
document.getElementById("openCartBtn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
});
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

const historyModal = document.getElementById("historyModal");
document.getElementById("openHistoryBtn").addEventListener("click", () => {
  const orderHistory = JSON.parse(localStorage.getItem("xezri_history")) || [];
  const list = document.getElementById("historyList");
  list.innerHTML = orderHistory.length ? orderHistory.map(o => `
    <div class="history-card">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong style="color:var(--accent);">Sifariş #${o.id} (${o.type})</strong>
        <span class="status-badge">${o.status || 'Gözləyir'}</span>
      </div>
      <div class="muted-text" style="font-size:0.78rem; margin:4px 0;">${o.date} • <strong>${o.total}</strong></div>
      <div>${o.items}</div>
    </div>
  `).join("") : `<p class="muted-text">Hələ ki, heç bir sifarişiniz yoxdur.</p>`;
  historyModal.classList.add("open");
});
document.getElementById("closeHistoryModal").addEventListener("click", () => historyModal.classList.remove("open"));

window.addEventListener("storage", renderMenu);

// 10. Çatdırılma Ünvanı və Rezervasiya Tarix Məhdudiyyəti
const addressInput = document.getElementById("customerAddress");
const orderRadios = document.querySelectorAll('input[name="orderType"]');

function syncAddressField() {
  const selected = document.querySelector('input[name="orderType"]:checked')?.value;
  const isDelivery = selected === "Çatdırılma";
  addressInput.required = isDelivery;
  addressInput.style.display = isDelivery ? "block" : "none";
  if (!isDelivery) addressInput.value = "";
}

orderRadios.forEach(radio => radio.addEventListener("change", syncAddressField));
syncAddressField();

const resDateInput = document.getElementById("resDate");
if (resDateInput) {
  resDateInput.min = new Date().toISOString().split("T")[0];
}

// İlkin yüklənmə
renderMenu();
renderQuiz();
updateLoyaltyUI();
updateCartUI();