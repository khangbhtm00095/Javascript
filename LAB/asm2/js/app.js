const CART_STORAGE_KEY = "techzone_cart_v1";
const REVIEW_STORAGE_KEY = "techzone_reviews_v1";

const appState = {
  cart: loadCartFromStorage(),
  reviews: loadReviewsFromStorage(),
  couponCode: "",
  discountRate: 0,
  currentSlide: 0,
  sliderTimer: null,
  searchQuery: "",
  sortBy: "default",
  activeGroup: "all",
  activeCategory: "all",
};

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Lỗi đọc giỏ hàng từ localStorage:", err);
    return [];
  }
}

function saveCartToStorage() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(appState.cart));
}

function loadReviewsFromStorage() {
  try {
    const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

function saveReviewsToStorage() {
  localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(appState.reviews));
}

function formatVND(amount) {
  return Number(amount || 0).toLocaleString("vi-VN") + "đ";
}

function getFilteredAndSortedProducts(items) {
  let result = [...items];

  if (appState.searchQuery.trim() !== "") {
    const q = appState.searchQuery.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q),
    );
  }

  switch (appState.sortBy) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      result.sort((a, b) => a.name.localeCompare(b.name, "vi"));
      break;
    default:
      break;
  }

  return result;
}

function createProductCardHTML(product) {
  const groupLabels = {
    new: "Mới",
    hot: "Hot",
    sale: "Khuyến mãi",
  };

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" />
        <div class="quick-preview">${product.shortSpec}</div>
      </div>
      <div class="product-body">
        <span class="badge">${groupLabels[product.group] || "Sản phẩm"}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="price-row">
          <span class="price-current">${formatVND(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatVND(product.oldPrice)}</span>` : ""}
        </div>
        <div class="card-actions">
          <button class="btn btn-outline btn-sm btn-detail" data-id="${product.id}" type="button">Xem chi tiết</button>
          <button class="btn btn-primary btn-sm btn-add-cart" data-id="${product.id}" type="button">Thêm giỏ</button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeProducts() {
  const newEl = document.getElementById("new-products");
  const hotEl = document.getElementById("hot-products");
  const saleEl = document.getElementById("sale-products");
  if (!newEl || !hotEl || !saleEl) return;

  const filtered = getFilteredAndSortedProducts(PRODUCTS_DATA);
  const newList = filtered.filter((p) => p.group === "new");
  const hotList = filtered.filter((p) => p.group === "hot");
  const saleList = filtered.filter((p) => p.group === "sale");

  newEl.innerHTML = newList.length
    ? newList.map(createProductCardHTML).join("")
    : "<p>Không có sản phẩm phù hợp.</p>";
  hotEl.innerHTML = hotList.length
    ? hotList.map(createProductCardHTML).join("")
    : "<p>Không có sản phẩm phù hợp.</p>";
  saleEl.innerHTML = saleList.length
    ? saleList.map(createProductCardHTML).join("")
    : "<p>Không có sản phẩm phù hợp.</p>";
}

function renderCategoryProducts() {
  const container = document.getElementById("category-products");
  if (!container) return;

  const items = PRODUCTS_DATA.filter((p) => {
    const matchGroup =
      appState.activeGroup === "all" || p.group === appState.activeGroup;
    const matchCat =
      appState.activeCategory === "all" ||
      p.category === appState.activeCategory;
    return matchGroup && matchCat;
  });

  container.innerHTML = items.length
    ? items.map(createProductCardHTML).join("")
    : "<p>Không tìm thấy sản phẩm trong danh mục đã chọn.</p>";
}

function initSlider() {
  const track = document.getElementById("slider-track");
  const dotsWrap = document.getElementById("slider-dots");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  if (!track || !dotsWrap) return;

  track.innerHTML = SLIDES_DATA.map(
    (s) => `
      <div class="slide" style="background: ${s.bg}">
        <div class="slide-content">
          <h1>${s.title}</h1>
          <p>${s.subtitle}</p>
          <a href="${s.ctaLink}" class="btn btn-primary">${s.ctaText}</a>
        </div>
      </div>
    `,
  ).join("");

  dotsWrap.innerHTML = SLIDES_DATA.map(
    (_, idx) =>
      `<button class="dot ${idx === 0 ? "active" : ""}" data-index="${idx}" type="button" aria-label="Slide ${idx + 1}"></button>`,
  ).join("");

  function goToSlide(index) {
    appState.currentSlide = (index + SLIDES_DATA.length) % SLIDES_DATA.length;
    track.style.transform = `translateX(-${appState.currentSlide * 100}%)`;
    dotsWrap.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === appState.currentSlide);
    });
  }

  prevBtn?.addEventListener("click", () => {
    goToSlide(appState.currentSlide - 1);
    resetAutoSlide();
  });

  nextBtn?.addEventListener("click", () => {
    goToSlide(appState.currentSlide + 1);
    resetAutoSlide();
  });

  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest(".dot");
    if (!dot) return;
    goToSlide(Number(dot.dataset.index));
    resetAutoSlide();
  });

  function resetAutoSlide() {
    clearInterval(appState.sliderTimer);
    appState.sliderTimer = setInterval(
      () => goToSlide(appState.currentSlide + 1),
      4500,
    );
  }

  resetAutoSlide();
}

function addToCart(productId) {
  const product = PRODUCTS_DATA.find((p) => p.id === Number(productId));
  if (!product) return;

  const existing = appState.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    appState.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
    });
  }

  saveCartToStorage();
  renderCart();
  openCartDrawer();
}

function updateCartQty(productId, delta) {
  const item = appState.cart.find((i) => i.id === Number(productId));
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    appState.cart = appState.cart.filter((i) => i.id !== Number(productId));
  }

  saveCartToStorage();
  renderCart();
}

function removeFromCart(productId) {
  appState.cart = appState.cart.filter((i) => i.id !== Number(productId));
  saveCartToStorage();
  renderCart();
}

function renderCart() {
  const countEl = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal");
  const discountEl = document.getElementById("cart-discount");
  const totalEl = document.getElementById("cart-total");

  const totalQty = appState.cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = totalQty;

  if (!listEl) return;

  if (appState.cart.length === 0) {
    listEl.innerHTML =
      "<p>Giỏ hàng đang trống. Hãy chọn sản phẩm bạn thích!</p>";
  } else {
    listEl.innerHTML = appState.cart
      .map(
        (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div><small>${formatVND(item.price)}</small></div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn btn-dec" data-id="${item.id}" type="button">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn btn-inc" data-id="${item.id}" type="button">+</button>
            <button class="btn btn-outline btn-sm btn-remove" data-id="${item.id}" type="button">Xóa</button>
          </div>
        </div>
      `,
      )
      .join("");
  }

  const subtotal = appState.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const discount = Math.round(subtotal * appState.discountRate);
  const total = Math.max(0, subtotal - discount);

  if (subtotalEl) subtotalEl.textContent = formatVND(subtotal);
  if (discountEl) discountEl.textContent = "-" + formatVND(discount);
  if (totalEl) totalEl.textContent = formatVND(total);
}

function openCartDrawer() {
  document.getElementById("cart-drawer")?.classList.remove("hidden");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer")?.classList.add("hidden");
}

function openProductModal(productId) {
  const product = PRODUCTS_DATA.find((p) => p.id === Number(productId));
  const modal = document.getElementById("product-modal");
  const body = document.getElementById("product-modal-body");
  if (!product || !modal || !body) return;

  const productReviews = appState.reviews[product.id] || [];

  body.innerHTML = `
    <div class="modal-detail-grid">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <h2>${product.name}</h2>
        <p class="price-current" style="margin: 8px 0;">${formatVND(product.price)}</p>
        <p>${product.description}</p>
        <p style="margin-top: 8px;"><small><strong>Thông số:</strong> ${product.shortSpec}</small></p>
        <button class="btn btn-primary" id="modal-add-cart" data-id="${product.id}" style="margin-top: 14px;" type="button">
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>

    <hr style="margin: 20px 0; border: none; border-top: 1px solid #e2e8f0;" />
    <h3>Đánh giá sản phẩm (${productReviews.length})</h3>
    <div id="review-list" style="margin: 10px 0;">
      ${
        productReviews.length
          ? productReviews
              .map(
                (r) =>
                  `<div style="padding:6px 0;border-bottom:1px dashed #e2e8f0;"><strong>${r.author}</strong> (${r.rating}★): ${r.comment}</div>`,
              )
              .join("")
          : "<p><small>Chưa có đánh giá nào.</small></p>"
      }
    </div>
    <form id="review-form" data-id="${product.id}" style="display:grid;gap:8px;margin-top:10px;">
      <input type="text" id="rev-author" class="input" placeholder="Tên của bạn" required />
      <select id="rev-rating" class="select">
        <option value="5">5 sao - Tuyệt vời</option>
        <option value="4">4 sao - Tốt</option>
        <option value="3">3 sao - Bình thường</option>
      </select>
      <input type="text" id="rev-comment" class="input" placeholder="Nhận xét về sản phẩm..." required />
      <button type="submit" class="btn btn-outline btn-sm">Gửi đánh giá</button>
    </form>
  `;

  modal.classList.remove("hidden");

  document.getElementById("modal-add-cart")?.addEventListener("click", () => {
    addToCart(product.id);
    modal.classList.add("hidden");
  });

  document.getElementById("review-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("rev-author").value.trim();
    const rating = document.getElementById("rev-rating").value;
    const comment = document.getElementById("rev-comment").value.trim();
    if (!author || !comment) return;

    if (!appState.reviews[product.id]) appState.reviews[product.id] = [];
    appState.reviews[product.id].push({ author, rating, comment });
    saveReviewsToStorage();
    openProductModal(product.id);
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const errFullname = document.getElementById("err-fullname");
    const errEmail = document.getElementById("err-email");
    const errPhone = document.getElementById("err-phone");
    const errMessage = document.getElementById("err-message");
    const successBox = document.getElementById("form-success");

    errFullname.textContent = "";
    errEmail.textContent = "";
    errPhone.textContent = "";
    errMessage.textContent = "";
    successBox.classList.add("hidden");

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(0|\+84)[0-9]{9}$/;

    if (fullname.length < 2) {
      errFullname.textContent = "Vui lòng nhập họ tên tối thiểu 2 ký tự.";
      isValid = false;
    }

    if (!email) {
      errEmail.textContent = "Email không được để trống.";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      errEmail.textContent = "Định dạng email không hợp lệ.";
      isValid = false;
    }

    if (!phone) {
      errPhone.textContent = "Số điện thoại không được để trống.";
      isValid = false;
    } else if (!phoneRegex.test(phone)) {
      errPhone.textContent = "Số điện thoại VN gồm 10 số (VD: 0912345678).";
      isValid = false;
    }

    if (!message) {
      errMessage.textContent = "Vui lòng nhập nội dung cần hỗ trợ.";
      isValid = false;
    }

    if (isValid) {
      successBox.textContent = `Cảm ơn ${fullname}! Thông tin của bạn đã được ghi nhận.`;
      successBox.classList.remove("hidden");
      form.reset();
    }
  });
}

function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  if (!daysEl) return;

  const targetTime = Date.now() + 2 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000;

  function tick() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(h).padStart(
      2,
      "0",
    );
    document.getElementById("cd-minutes").textContent = String(m).padStart(
      2,
      "0",
    );
    document.getElementById("cd-seconds").textContent = String(s).padStart(
      2,
      "0",
    );
  }

  tick();
  setInterval(tick, 1000);
}

function initMediaControls() {
  const video = document.getElementById("promo-video");
  const btnToggle = document.getElementById("btn-toggle-video");
  const btnMute = document.getElementById("btn-mute-video");
  if (!video || !btnToggle) return;

  btnToggle.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      btnToggle.textContent = "⏸ Tạm dừng";
    } else {
      video.pause();
      btnToggle.textContent = "▶ Phát Video";
    }
  });

  btnMute?.addEventListener("click", () => {
    video.muted = !video.muted;
    btnMute.textContent = video.muted ? "🔇 Bật tiếng" : "🔊 Tắt tiếng";
  });
}

function calcDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function initGeolocation() {
  const btnGeo = document.getElementById("btn-geo");
  const banner = document.getElementById("geo-banner");
  const msgEl = document.getElementById("geo-message");
  const btnClose = document.getElementById("btn-close-geo");
  if (!btnGeo || !banner || !msgEl) return;

  btnClose?.addEventListener("click", () => banner.classList.add("hidden"));

  btnGeo.addEventListener("click", () => {
    banner.classList.remove("hidden");
    if (!navigator.geolocation) {
      msgEl.textContent = `Trình duyệt không hỗ trợ Geolocation. Chi nhánh chính: ${STORES_DATA[0].name} (${STORES_DATA[0].address}).`;
      return;
    }

    msgEl.textContent = "Đang xác định vị trí của bạn...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let nearest = STORES_DATA[0];
        let minDist = calcDistanceKm(
          latitude,
          longitude,
          nearest.lat,
          nearest.lng,
        );

        STORES_DATA.slice(1).forEach((store) => {
          const d = calcDistanceKm(latitude, longitude, store.lat, store.lng);
          if (d < minDist) {
            minDist = d;
            nearest = store;
          }
        });

        msgEl.textContent = `Cửa hàng gần bạn nhất: ${nearest.name} - ${nearest.address} (cách khoảng ${minDist.toFixed(1)} km).`;
      },
      () => {
        msgEl.textContent = `Không thể lấy vị trí (bạn có thể đã từ chối quyền). Gợi ý: ${STORES_DATA[0].name} - ${STORES_DATA[0].address}.`;
      },
    );
  });
}

function bindGlobalEvents() {
  document.addEventListener("click", (e) => {
    const detailBtn = e.target.closest(".btn-detail");
    if (detailBtn) openProductModal(detailBtn.dataset.id);

    const addBtn = e.target.closest(".btn-add-cart");
    if (addBtn) addToCart(addBtn.dataset.id);

    const incBtn = e.target.closest(".btn-inc");
    if (incBtn) updateCartQty(incBtn.dataset.id, 1);

    const decBtn = e.target.closest(".btn-dec");
    if (decBtn) updateCartQty(decBtn.dataset.id, -1);

    const remBtn = e.target.closest(".btn-remove");
    if (remBtn) removeFromCart(remBtn.dataset.id);
  });

  document
    .getElementById("btn-open-cart")
    ?.addEventListener("click", openCartDrawer);
  document
    .getElementById("close-cart-drawer")
    ?.addEventListener("click", closeCartDrawer);
  document
    .getElementById("close-cart-backdrop")
    ?.addEventListener("click", closeCartDrawer);

  document
    .getElementById("close-product-modal")
    ?.addEventListener("click", () => {
      document.getElementById("product-modal")?.classList.add("hidden");
    });
  document
    .getElementById("close-modal-backdrop")
    ?.addEventListener("click", () => {
      document.getElementById("product-modal")?.classList.add("hidden");
    });

  document.getElementById("btn-apply-coupon")?.addEventListener("click", () => {
    const code = (document.getElementById("coupon-input")?.value || "")
      .trim()
      .toUpperCase();
    const msg = document.getElementById("coupon-msg");
    if (COUPONS_DATA[code]) {
      appState.couponCode = code;
      appState.discountRate = COUPONS_DATA[code];
      if (msg) {
        msg.style.color = "#16a34a";
        msg.textContent = `Áp dụng mã ${code} thành công (-${appState.discountRate * 100}%).`;
      }
    } else {
      appState.couponCode = "";
      appState.discountRate = 0;
      if (msg) {
        msg.style.color = "#dc2626";
        msg.textContent = "Mã giảm giá không hợp lệ (thử TECH10 hoặc SALE20).";
      }
    }
    renderCart();
  });

  document.getElementById("btn-checkout")?.addEventListener("click", () => {
    const checkoutMsg = document.getElementById("checkout-msg");
    if (appState.cart.length === 0) {
      alert("Giỏ hàng đang trống!");
      return;
    }
    appState.cart = [];
    appState.discountRate = 0;
    appState.couponCode = "";
    saveCartToStorage();
    renderCart();
    if (checkoutMsg) {
      checkoutMsg.textContent =
        "Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại TechZone.";
      checkoutMsg.classList.remove("hidden");
    }
  });

  document.getElementById("search-input")?.addEventListener("input", (e) => {
    appState.searchQuery = e.target.value;
    renderHomeProducts();
  });

  document.getElementById("sort-select")?.addEventListener("change", (e) => {
    appState.sortBy = e.target.value;
    renderHomeProducts();
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get("group")) {
    appState.activeGroup = params.get("group");
    document.querySelectorAll("#group-filters .filter-btn").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.dataset.group === appState.activeGroup,
      );
    });
  }

  document.getElementById("group-filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document
      .querySelectorAll("#group-filters .filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    appState.activeGroup = btn.dataset.group;
    renderCategoryProducts();
  });

  document
    .getElementById("category-select")
    ?.addEventListener("change", (e) => {
      appState.activeCategory = e.target.value;
      renderCategoryProducts();
    });
}

document.addEventListener("DOMContentLoaded", () => {
  bindGlobalEvents();
  initSlider();
  renderHomeProducts();
  renderCategoryProducts();
  renderCart();
  initContactForm();
  initCountdown();
  initMediaControls();
  initGeolocation();
});