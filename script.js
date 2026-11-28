/* =================================================================
   ملف التشغيل الرئيسي لموقع مصنع Emery (شامل قسم الأكثر مبيعاً ولوحة التحكم)
   ================================================================= */

const categoryTitlesMap = {
  all: "جميع تشكيلة منتجات Emery",
  best: "الأكثر مبيعاً",
  bra: "قسم حمالات الصدر (Bras)",
  panty: "قسم الاندرات والملابس الداخلية",
  set: "قسم الأطقم الكاملة",
  lingerie: "قسم اللانجيري الفاخر",
};

const emeryFullCatalog = {
  bra: [
    {
      id: "BRA_509",
      cat: "bra",
      title: "موديل 509 - حمالة صدر قطن",
      desc: "تصميم مريح للاستخدام اليومي بخامة قطنية ناعمة",
      price: 260,
      sizes: "75,80,85,90,95",
      img: "images/products/bras/model-509/white1.jpeg",
      colors: [
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-509/white1.jpeg",
            "images/products/bras/model-509/white2.jpeg",
            "images/products/bras/model-509/white3.jpeg",
          ],
        },
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-509/black1.jpeg",
            "images/products/bras/model-509/black2.jpeg",
            "images/products/bras/model-509/black3.jpeg",
          ],
        },
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-509/beige1.jpeg",
            "images/products/bras/model-509/beige2.jpeg",
            "images/products/bras/model-509/beige3.jpeg",
          ],
        },
      ],
    },
    {
      id: "BRA_510",
      cat: "bra",
      title: "موديل 510 - برا دانتيل مبطن",
      desc: "دانتيل ناعم مع دعم مثالي وتصميم أنيق",
      price: 295,
      sizes: "75,80,85,90,95",
      img: "images/products/bras/model-510/black1.jpeg",
      colors: [
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-510/black1.jpeg",
            "images/products/bras/model-510/black2.jpeg",
            "images/products/bras/model-510/black3.jpeg",
          ],
        },
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-510/white1.jpeg",
            "images/products/bras/model-510/white2.jpeg",
            "images/products/bras/model-510/white3.jpeg",
          ],
        },
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-510/beige1.jpeg",
            "images/products/bras/model-510/beige2.jpeg",
            "images/products/bras/model-510/beige3.jpeg",
          ],
        },
      ],
    },
    {
      id: "BRA_512",
      cat: "bra",
      title: "موديل 512 - برا سادة ناعم",
      desc: "مرونة عالية ولا يظهر تحت الملابس الضيقة",
      price: 280,
      sizes: "75,80,85,90,95",
      img: "images/products/bras/model-512/beige1.jpeg",
      colors: [
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-512/beige1.jpeg",
            "images/products/bras/model-512/beige2.jpeg",
            "images/products/bras/model-512/beige3.jpeg",
          ],
        },
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-512/white1.jpeg",
            "images/products/bras/model-512/white2.jpeg",
            "images/products/bras/model-512/white3.jpeg",
          ],
        },
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-512/black1.jpeg",
            "images/products/bras/model-512/black2.jpeg",
            "images/products/bras/model-512/black3.jpeg",
          ],
        },
      ],
    },
    {
      id: "BRA_515",
      cat: "bra",
      title: "موديل 515 - برا كلاسيك قطن",
      desc: "راحة فائقة وتهوية ممتازة طوال اليوم",
      price: 250,
      sizes: "80,85,90,95,100",
      img: "images/products/bras/model-515/white1.jpeg",
      colors: [
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-515/white1.jpeg",
            "images/products/bras/model-515/white2.jpeg",
            "images/products/bras/model-515/white3.jpeg",
          ],
        },
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-515/black1.jpeg",
            "images/products/bras/model-515/black2.jpeg",
            "images/products/bras/model-515/black3.jpeg",
          ],
        },
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-515/beige1.jpeg",
            "images/products/bras/model-515/beige2.jpeg",
            "images/products/bras/model-515/beige3.jpeg",
          ],
        },
      ],
    },
  ],
  panty: [
    {
      id: "PNT_101",
      cat: "panty",
      title: "موديل 101 - اندر قطن كلاسيك",
      desc: "قطن مصري 100% ناعم على البشرة",
      price: 110,
      sizes: "M,L,XL,XXL",
      img: "images/panty1-beige1.jpeg",
      colors: [
        { code: "#ffffff", name: "أبيض", imgs: ["images/panty1-beige1.jpeg"] },
        { code: "#000000", name: "أسود", imgs: ["images/panty1-black1.jpeg"] },
        { code: "#e8d5b7", name: "بيج", imgs: ["images/panty1-beige1.jpeg"] },
      ],
    },
    {
      id: "PNT_102",
      cat: "panty",
      title: "موديل 102 - اندر دانتيل جانبي",
      desc: "لمسة دانتيل رقيقة مع خياطة غير ظاهرة",
      price: 130,
      sizes: "M,L,XL,XXL",
      img: "images/panty1-black1.jpeg",
      colors: [
        { code: "#ffffff", name: "أبيض", imgs: ["images/panty1-beige1.jpeg"] },
        { code: "#000000", name: "أسود", imgs: ["images/panty1-black1.jpeg"] },
        { code: "#e8d5b7", name: "بيج", imgs: ["images/panty1-beige1.jpeg"] },
      ],
    },
  ],
  set: [
    {
      id: "SET_301",
      cat: "set",
      title: "طقم دانتيل فاخر 301",
      desc: "طقم متكامل بتفاصيل دانتيل راقية",
      price: 390,
      sizes: "M,L,XL,XXL",
      img: "images/set1-pink1.jpeg",
      colors: [
        { code: "#ffffff", name: "أبيض", imgs: ["images/set1-pink1.jpeg"] },
        { code: "#000000", name: "أسود", imgs: ["images/set1-black1.jpeg"] },
        { code: "#e8d5b7", name: "بيج", imgs: ["images/set1-pink1.jpeg"] },
      ],
    },
    {
      id: "SET_302",
      cat: "set",
      title: "طقم قطن مطرز 302",
      desc: "نعومة القطن مع تطريز أنيق للارتداء اليومي",
      price: 350,
      sizes: "M,L,XL,XXL",
      img: "images/set1-black1.jpeg",
      colors: [
        { code: "#ffffff", name: "أبيض", imgs: ["images/set1-pink1.jpeg"] },
        { code: "#000000", name: "أسود", imgs: ["images/set1-black1.jpeg"] },
        { code: "#e8d5b7", name: "بيج", imgs: ["images/set1-pink1.jpeg"] },
      ],
    },
  ],
  lingerie: [
    {
      id: "LNG_401",
      cat: "lingerie",
      title: "لانجيري سهرة ناعم 401",
      desc: "قصة انسيابية بخامة حريرية ناعمة",
      price: 420,
      sizes: "S,M,L,XL",
      img: "images/lingerie1-red1.jpeg",
      colors: [
        { code: "#ffffff", name: "أبيض", imgs: ["images/lingerie1-red1.jpeg"] },
        {
          code: "#000000",
          name: "أسود",
          imgs: ["images/lingerie1-black1.jpeg"],
        },
        { code: "#e8d5b7", name: "بيج", imgs: ["images/lingerie1-red1.jpeg"] },
      ],
    },
    {
      id: "LNG_402",
      cat: "lingerie",
      title: "بيبي دول دانتيل 402",
      desc: "تصميم رقيق بتفاصيل دانتيل فرنسي",
      price: 450,
      sizes: "M,L,XL",
      img: "images/lingerie1-black1.jpeg",
      colors: [
        { code: "#ffffff", name: "أبيض", imgs: ["images/lingerie1-red1.jpeg"] },
        {
          code: "#000000",
          name: "أسود",
          imgs: ["images/lingerie1-black1.jpeg"],
        },
        { code: "#e8d5b7", name: "بيج", imgs: ["images/lingerie1-red1.jpeg"] },
      ],
    },
  ],
  best: [
    {
      id: "BEST_509",
      cat: "best",
      title: "موديل 509 - حمالة صدر قطن",
      desc: "تصميم مريح للاستخدام اليومي بخامة قطنية ناعمة",
      price: 260,
      sizes: "75,80,85,90,95",
      img: "images/products/bras/model-509/white1.jpeg",
      colors: [
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-509/white1.jpeg",
            "images/products/bras/model-509/white2.jpeg",
            "images/products/bras/model-509/white3.jpeg",
          ],
        },
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-509/black1.jpeg",
            "images/products/bras/model-509/black2.jpeg",
            "images/products/bras/model-509/black3.jpeg",
          ],
        },
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-509/beige1.jpeg",
            "images/products/bras/model-509/beige2.jpeg",
            "images/products/bras/model-509/beige3.jpeg",
          ],
        },
      ],
    },
    {
      id: "BEST_510",
      cat: "best",
      title: "موديل 510 - برا دانتيل مبطن",
      desc: "دانتيل ناعم مع دعم مثالي وتصميم أنيق",
      price: 295,
      sizes: "75,80,85,90,95",
      img: "images/products/bras/model-510/black1.jpeg",
      colors: [
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-510/black1.jpeg",
            "images/products/bras/model-510/black2.jpeg",
            "images/products/bras/model-510/black3.jpeg",
          ],
        },
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-510/white1.jpeg",
            "images/products/bras/model-510/white2.jpeg",
            "images/products/bras/model-510/white3.jpeg",
          ],
        },
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-510/beige1.jpeg",
            "images/products/bras/model-510/beige2.jpeg",
            "images/products/bras/model-510/beige3.jpeg",
          ],
        },
      ],
    },
    {
      id: "BEST_512",
      cat: "best",
      title: "موديل 512 - برا سادة ناعم",
      desc: "خامة ناعمة لا تظهر تحت الملابس الضيقة",
      price: 280,
      sizes: "75,80,85,90,95",
      img: "images/products/bras/model-512/beige1.jpeg",
      colors: [
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-512/beige1.jpeg",
            "images/products/bras/model-512/beige2.jpeg",
            "images/products/bras/model-512/beige3.jpeg",
          ],
        },
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-512/white1.jpeg",
            "images/products/bras/model-512/white2.jpeg",
            "images/products/bras/model-512/white3.jpeg",
          ],
        },
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-512/black1.jpeg",
            "images/products/bras/model-512/black2.jpeg",
            "images/products/bras/model-512/black3.jpeg",
          ],
        },
      ],
    },
    {
      id: "BEST_515",
      cat: "best",
      title: "موديل 515 - برا كلاسيك قطن",
      desc: "راحة فائقة وتهوية ممتازة طوال اليوم",
      price: 250,
      sizes: "80,85,90,95,100",
      img: "images/products/bras/model-515/white1.jpeg",
      colors: [
        {
          code: "#ffffff",
          name: "أبيض",
          imgs: [
            "images/products/bras/model-515/white1.jpeg",
            "images/products/bras/model-515/white2.jpeg",
            "images/products/bras/model-515/white3.jpeg",
          ],
        },
        {
          code: "#000000",
          name: "أسود",
          imgs: [
            "images/products/bras/model-515/black1.jpeg",
            "images/products/bras/model-515/black2.jpeg",
            "images/products/bras/model-515/black3.jpeg",
          ],
        },
        {
          code: "#e8d5b7",
          name: "بيج",
          imgs: [
            "images/products/bras/model-515/beige1.jpeg",
            "images/products/bras/model-515/beige2.jpeg",
            "images/products/bras/model-515/beige3.jpeg",
          ],
        },
      ],
    },
  ],
};
/* ================= تشغيل السلايدر تلقائياً كل ثانيتين ================= */
(function () {
  let heroIdx = 0;
  let heroInterval = null;

  function updateHeroView(newIdx) {
    const slides = document.querySelectorAll("#mainHeroSlider .slide");
    const dots = document.querySelectorAll("#mainHeroSlider .s-dot");
    if (!slides || slides.length === 0) return;

    heroIdx = (newIdx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === heroIdx));
    dots.forEach((d, i) => d.classList.toggle("active", i === heroIdx));
  }

  function startHeroAuto() {
    if (heroInterval) clearInterval(heroInterval);
    heroInterval = setInterval(() => {
      updateHeroView(heroIdx + 1);
    }, 2000);
  }

  window.moveHeroSlide = function (step) {
    updateHeroView(heroIdx + step);
    startHeroAuto();
  };

  window.jumpHeroSlide = function (idx) {
    updateHeroView(idx);
    startHeroAuto();
  };

  document.addEventListener("DOMContentLoaded", startHeroAuto);
  if (document.readyState !== "loading") startHeroAuto();
})();

/* ================= منيو الموبايل الجانبية ================= */
window.openMobileDrawer = function () {
  const overlay = document.getElementById("mobileDrawerOverlay");
  const box = document.getElementById("mobileDrawerBox");
  if (overlay && box) {
    overlay.style.display = "block";
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  }
};

window.closeMobileDrawer = function () {
  const overlay = document.getElementById("mobileDrawerOverlay");
  const box = document.getElementById("mobileDrawerBox");
  if (overlay && box) {
    overlay.style.display = "none";
    box.classList.remove("open");
    document.body.style.overflow = "auto";
  }
};

window.switchDrawerTab = function (tab) {
  const isMenu = tab === "menu";
  const tabMenuBtn = document.getElementById("tabMenuBtn");
  const tabCatBtn = document.getElementById("tabCatBtn");
  const menuList = document.getElementById("drawerMenuList");
  const catsList = document.getElementById("drawerCatsList");

  if (tabMenuBtn) tabMenuBtn.classList.toggle("active", isMenu);
  if (tabCatBtn) tabCatBtn.classList.toggle("active", !isMenu);
  if (menuList) menuList.style.display = isMenu ? "block" : "none";
  if (catsList) catsList.style.display = isMenu ? "none" : "block";
};

/* ================= تبديل الصور وفلترة التبويبات ================= */
window.swapImage = function (imgId, newSrc) {
  const imgEl = document.getElementById(imgId);
  if (imgEl && newSrc) imgEl.src = newSrc;
};

window.filterProducts = function (cat, btnEl) {
  document
    .querySelectorAll(".lux-tab")
    .forEach((t) => t.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  document.querySelectorAll("#mainProductsGrid .lux-card").forEach((card) => {
    const cardCat = card.getAttribute("data-cat");
    card.style.display = cat === "all" || cardCat === cat ? "flex" : "none";
  });
};

window.openCategoryPage = function (cat) {
  window.location.href = `category.html?cat=${encodeURIComponent(cat || "all")}`;
};
window.extractProductData = function (card, idx) {
  const id = card.getAttribute("data-id") || "M_" + idx;
  const cat = card.getAttribute("data-cat") || "all";
  const imgEl = card.querySelector(".lux-img-box img");
  const img = imgEl ? imgEl.getAttribute("src") : "images/logo.jpeg";
  const title = card.querySelector(".lux-title")
    ? card.querySelector(".lux-title").innerText.trim()
    : "موديل Emery";
  const desc = card.querySelector(".lux-desc")
    ? card.querySelector(".lux-desc").innerText.trim()
    : "";
  const sizes = card.getAttribute("data-sizes") || "M,L,XL,XXL";
  const priceSpan = card.querySelector(".lux-price span");
  const price = priceSpan ? parseFloat(priceSpan.innerText) || 0 : 0;

  const colors = [];
  card.querySelectorAll(".lux-swatches .swatch").forEach((sw, i) => {
    const bg = sw.style.backgroundColor || sw.style.background || "#ccc";
    const cName = sw.getAttribute("data-name") || "لون " + (i + 1);
    const gal = sw.getAttribute("data-gallery");
    const imgs = gal
      ? gal
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [img];
    colors.push({ code: bg, name: cName, imgs: imgs });
  });

  return { id, cat, title, desc, price, img, colors, sizes };
};

document.addEventListener("click", function (e) {
  const wishBtn = e.target.closest(".lux-side-tools button");
  if (wishBtn) {
    e.preventDefault();
    e.stopPropagation();

    const card = wishBtn.closest(".lux-card");
    if (!card) return;

    const prod = extractProductData(card, 1);
    let list = JSON.parse(localStorage.getItem("emery_wishlist")) || [];
    const idx = list.findIndex((item) => item.id === prod.id);
    const isAdded = idx === -1;

    if (isAdded) {
      list.push({ ...prod, name: prod.title });
      if (typeof showEmeryToast === "function")
        showEmeryToast("تمت الإضافة إلى المفضلة");
    } else {
      list.splice(idx, 1);
      if (typeof showEmeryToast === "function")
        showEmeryToast("تمت الإزالة من المفضلة");
    }

    localStorage.setItem("emery_wishlist", JSON.stringify(list));

    document
      .querySelectorAll(
        `.lux-card[data-id="${prod.id}"] .lux-side-tools button`,
      )
      .forEach((b) => {
        b.classList.toggle("in-wishlist", isAdded);
      });

    syncCartUI();
    return;
  }

  if (e.target.closest(".swatch")) return;

  const bestCard = e.target.closest("#bestSellersGrid .lux-card");
  if (bestCard) {
    e.preventDefault();
    const prod = extractProductData(bestCard, 1);
    localStorage.setItem("emery_selected_product", JSON.stringify(prod));
    window.location.href = "product.html";
  }
});
window.syncCartUI = function () {
  const cart = JSON.parse(localStorage.getItem("emery_cart")) || [];
  const wishlist = JSON.parse(localStorage.getItem("emery_wishlist")) || [];
  const user = JSON.parse(localStorage.getItem("emery_user")) || null;

  const totalQty = cart.reduce(
    (sum, item) => sum + (parseInt(item.qty) || 1),
    0,
  );
  const totalAmount = cart.reduce(
    (sum, item) =>
      sum + (parseFloat(item.price) || 0) * (parseInt(item.qty) || 1),
    0,
  );

  const cartCountEl = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("headerCartTotal");
  const wishCountEl = document.getElementById("wishlistCount");
  const userLabelEl = document.getElementById("userHeaderLabel");

  if (cartCountEl) cartCountEl.innerText = totalQty;
  if (cartTotalEl) cartTotalEl.innerText = `EGP ${totalAmount.toFixed(2)}`;
  if (wishCountEl) wishCountEl.innerText = wishlist.length;
  if (userLabelEl && user && user.name) {
    userLabelEl.innerText = `مرحباً، ${user.name.split(" ")}`;
  }

  wishlist.forEach((item) => {
    document
      .querySelectorAll(
        `.lux-card[data-id="${item.id}"] .lux-side-tools button`,
      )
      .forEach((b) => {
        b.classList.add("in-wishlist");
      });
  });
};

document.addEventListener("DOMContentLoaded", syncCartUI);

/* تمرير انسيابي متوازن ببكرة الماوس */
(function () {
  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let isRunning = false;
  let lastTime = 0;
  const speed = 0.25;

  window.addEventListener(
    "wheel",
    function (e) {
      const el = e.target;
      if (
        el instanceof Element &&
        (el.closest("#imgLightboxModal") ||
          el.closest(".mobile-drawer-box") ||
          el.tagName === "SELECT")
      ) {
        return;
      }
      e.preventDefault();

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      if (e.deltaMode === 2) delta *= window.innerHeight;

      if (!isRunning) {
        currentY = window.scrollY;
        targetY = currentY;
      }

      targetY += delta * speed;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetY = Math.max(0, Math.min(targetY, maxScroll));

      if (!isRunning) {
        isRunning = true;
        lastTime = performance.now();
        window.requestAnimationFrame(renderScroll);
      }
    },
    { passive: false },
  );

  function renderScroll(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.15) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      isRunning = false;
      return;
    }

    currentY += diff * (1 - Math.exp(-11 * dt));
    window.scrollTo(0, currentY);
    window.requestAnimationFrame(renderScroll);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!isRunning) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true },
  );
})();
/* =================================================================
   إشعار عائم أنيق (Toast Notification) يختفي تلقائياً بعد ثانيتين
   ================================================================= */
window.showEmeryToast = function (message) {
  let toast = document.getElementById("emeryToastNotification");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "emeryToastNotification";
    toast.style.cssText = `
            position: fixed;
            top: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(-20px);
            background: #242424;
            color: #ffffff;
            padding: 13px 26px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
            border-bottom: 3px solid #a8205a;
            z-index: 9999999;
            opacity: 0;
            pointer-events: none;
            transition: all 0.3s ease;
            white-space: nowrap;
            max-width: 92vw;
        `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
        <span style="width:22px; height:22px; background:#25D366; color:#fff; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
        <span style="overflow:hidden; text-overflow:ellipsis;">${message}</span>
    `;

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });

  clearTimeout(window.emeryToastTimer);
  window.emeryToastTimer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(-20px)";
  }, 2000);
};

/* =================================================================
   دمج الكتالوج الأساسي مع تعديلات وإضافات لوحة الإدارة (admin.html)
   ================================================================= */
window.getEmeryDynamicCatalog = function () {
  const customSaved = JSON.parse(localStorage.getItem("emery_custom_catalog"));
  if (customSaved && typeof customSaved === "object") {
    if (
      !Array.isArray(customSaved.best) &&
      typeof emeryFullCatalog !== "undefined"
    ) {
      customSaved.best = JSON.parse(
        JSON.stringify(emeryFullCatalog.best || []),
      );
    }
    return customSaved;
  }
  return typeof emeryFullCatalog !== "undefined"
    ? emeryFullCatalog
    : { bra: [], panty: [], set: [], lingerie: [], best: [] };
};
/* =================================================================
   محرك تطبيق إعدادات لوحة الإدارة الشاملة (السلايدر + البيانات + الأكثر مبيعاً)
   ================================================================= */
/* =================================================================
   محرك تطبيق إعدادات لوحة الإدارة الشاملة (الموديلات + الأقسام + النبذة + الإيميل)
   ================================================================= */
window.getEmeryCustomSections = function () {
  const settings =
    JSON.parse(localStorage.getItem("emery_site_settings")) || {};
  const defaults = [
    {
      key: "best",
      name: "الأكثر مبيعاً",
      desc: "الأكثر طلباً من عملائنا",
      img: "images/products/bras/model-509/white1.jpeg",
    },
    {
      key: "bra",
      name: "حمالات الصدر (Bras)",
      desc: "تشكيلة متنوعة من الموديلات القطنية والدانتيل",
      img: "images/products/bras/model-509/white1.jpeg",
    },
    {
      key: "panty",
      name: "الاندرات والملابس الداخلية",
      desc: "قطن مصري 100% ناعم ومريح",
      img: "images/panty1-beige1.jpeg",
    },
    {
      key: "set",
      name: "الأطقم الكاملة",
      desc: "قطعتين متناسقتين بتفاصيل دانتيل راقية",
      img: "images/set1-pink1.jpeg",
    },
    {
      key: "lingerie",
      name: "اللانجيري الفاخر",
      desc: "تصميمات أنثوية بخامات حريرية ناعمة",
      img: "images/lingerie1-red1.jpeg",
    },
  ];
  return Array.isArray(settings.sections) && settings.sections.length > 0
    ? settings.sections
    : defaults;
};

/* =================================================================
   محرك تطبيق إعدادات لوحة الإدارة الشاملة (الموديلات + الأقسام + النبذة + الإيميل)
   ================================================================= */
window.getEmeryCustomSections = function () {
  const settings =
    JSON.parse(localStorage.getItem("emery_site_settings")) || {};
  const defaults = [
    {
      key: "best",
      name: "الأكثر مبيعاً",
      desc: "الأكثر طلباً من عملائنا",
      img: "images/products/bras/model-509/white1.jpeg",
    },
    {
      key: "bra",
      name: "حمالات الصدر (Bras)",
      desc: "تشكيلة متنوعة من الموديلات القطنية والدانتيل",
      img: "images/products/bras/model-509/white1.jpeg",
    },
    {
      key: "panty",
      name: "الاندرات والملابس الداخلية",
      desc: "قطن مصري 100% ناعم ومريح",
      img: "images/panty1-beige1.jpeg",
    },
    {
      key: "set",
      name: "الأطقم الكاملة",
      desc: "قطعتين متناسقتين بتفاصيل دانتيل راقية",
      img: "images/set1-pink1.jpeg",
    },
    {
      key: "lingerie",
      name: "اللانجيري الفاخر",
      desc: "تصميمات أنثوية بخامات حريرية ناعمة",
      img: "images/lingerie1-red1.jpeg",
    },
  ];
  return Array.isArray(settings.sections) && settings.sections.length > 0
    ? settings.sections
    : defaults;
};

window.applyEmeryAdminSettings = function () {
  const settings =
    JSON.parse(localStorage.getItem("emery_site_settings")) || {};

  if (settings.whatsapp) {
    const cleanWa = settings.whatsapp.replace(/^0/, "20");
    document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
      a.href = a.href.replace(/wa\.me\/\d+/, `wa.me/${cleanWa}`);
    });
  }

  if (settings.email1 || settings.email2) {
    const emailsHtml = [settings.email1, settings.email2]
      .filter(Boolean)
      .join(" &nbsp;|&nbsp; ");
    document.querySelectorAll(".soft-footer-col p").forEach((p) => {
      if (p.innerHTML.includes("@") || p.querySelector(".fa-envelope")) {
        p.innerHTML = `<i class="far fa-envelope" style="margin-right:6px;"></i> ${emailsHtml}`;
      }
    });
  }

  if (settings.aboutText) {
    const aboutEl = document.querySelector(
      "#about-section p, .about-text-content",
    );
    if (aboutEl) aboutEl.innerText = settings.aboutText;
  }

  if (Array.isArray(settings.sliders) && settings.sliders.length === 4) {
    const slideImgs = document.querySelectorAll("#mainHeroSlider .slide img");
    const slideBtns = document.querySelectorAll(
      "#mainHeroSlider .slide a.slide-bottom-btn",
    );
    settings.sliders.forEach((sl, idx) => {
      if (slideImgs[idx] && sl.img) slideImgs[idx].src = sl.img;
      if (slideBtns[idx] && sl.link)
        slideBtns[idx].setAttribute("href", sl.link);
    });
  }

  const sections = getEmeryCustomSections().filter((s) => s.key !== "best");
  const navDrop = document.querySelector(".has-dropdown .dropdown-menu");
  if (navDrop) {
    navDrop.innerHTML =
      `<li><a href="category.html?cat=all">جميع المنتجات</a></li>` +
      sections
        .map(
          (s) => `<li><a href="category.html?cat=${s.key}">${s.name}</a></li>`,
        )
        .join("");
  }

  const bestGrid = document.getElementById("bestSellersGrid");
  if (bestGrid && typeof getEmeryDynamicCatalog === "function") {
    const cat = getEmeryDynamicCatalog();
    const allItems = Object.values(cat).flat();
    const featured =
      cat.best && cat.best.length > 0
        ? cat.best
        : allItems.filter((m) => m.isBestSeller);
    if (featured.length > 0) {
      bestGrid.innerHTML = featured
        .map((m, idx) => {
          const isOut = Boolean(m.isOutOfStock);
          const swatches = (m.colors || [])
            .map((c) => {
              const first =
                Array.isArray(c.imgs) && c.imgs.length > 0
                  ? c.imgs.at(0)
                  : c.imgs || m.img;
              const gal = Array.isArray(c.imgs)
                ? c.imgs.join(",")
                : c.imgs || m.img;
              return `<span class="swatch" style="background:${c.code};" data-name="${c.name}" data-gallery="${gal}" onclick="event.stopPropagation(); swapImage('dyn-best-${idx}','${first}')"></span>`;
            })
            .join("");
          return `
                    <div class="lux-card" data-id="${m.id}" data-cat="${m.cat}" data-sizes="${m.sizes}" style="${isOut ? "opacity:0.72;" : ""}">
                        <div class="lux-img-box">
                            ${isOut ? `<span style="position:absolute; top:10px; right:10px; background:#c62828; color:#fff; padding:4px 10px; border-radius:4px; font-size:12px; font-weight:800; z-index:5;">غير متوفر حالياً</span>` : ""}
                            <img src="${m.img}" onerror="this.src='images/logo.jpeg'" alt="${m.title}" id="dyn-best-${idx}">
                            <div class="lux-side-tools">
                                <button type="button" title="أضف للمفضلة"><svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>
                            </div>
                            <button type="button" class="lux-add-btn" style="${isOut ? "background:#64748b;" : ""}">${isOut ? "غير متوفر حالياً" : "عرض التفاصيل والطلب"}</button>
                        </div>
                        <div class="lux-details">
                            <div class="lux-swatches">${swatches}</div>
                            <h3 class="lux-title">${m.title}</h3>
                            <p class="lux-desc">${m.desc || ""}</p>
                            <div class="lux-price">EGP <span>${m.price}</span></div>
                        </div>
                    </div>
                `;
        })
        .join("");
      if (typeof syncCartUI === "function") syncCartUI();
    }
  }
  // 4. عرض الأقسام الجديدة في المكان المختار بالصفحة الرئيسية
  document
    .querySelectorAll(".dynamic-custom-home-sec")
    .forEach((el) => el.remove());
  if (
    typeof getEmeryDynamicCatalog === "function" &&
    typeof getEmeryCustomSections === "function"
  ) {
    const fullCat = getEmeryDynamicCatalog();
    const customSecs = getEmeryCustomSections().filter(
      (s) =>
        !["best", "bra", "panty", "set", "lingerie"].includes(s.key) &&
        s.pos &&
        s.pos !== "menu_only",
    );

    customSecs.forEach((sec) => {
      const items = fullCat[sec.key] || [];
      if (items.length === 0) return;

      const cardsHtml = items
        .map((m, idx) => {
          const isOut = Boolean(m.isOutOfStock);
          const swatches = (m.colors || [])
            .map((c) => {
              const first =
                Array.isArray(c.imgs) && c.imgs.length > 0
                  ? c.imgs.at(0)
                  : c.imgs || m.img;
              const gal = Array.isArray(c.imgs)
                ? c.imgs.join(",")
                : c.imgs || m.img;
              return `<span class="swatch" style="background:${c.code};" data-name="${c.name}" data-gallery="${gal}" onclick="event.stopPropagation(); swapImage('csec-${sec.key}-${idx}','${first}')"></span>`;
            })
            .join("");

          return `
                    <div class="lux-card" data-id="${m.id}" data-cat="${m.cat}" data-sizes="${m.sizes}" style="${isOut ? "opacity:0.72;" : ""}">
                        <div class="lux-img-box">
                            ${isOut ? `<span style="position:absolute; top:10px; right:10px; background:#c62828; color:#fff; padding:4px 10px; border-radius:4px; font-size:12px; font-weight:800; z-index:5;">غير متوفر حالياً</span>` : ""}
                            <img src="${m.img}" onerror="this.src='images/logo.jpeg'" alt="${m.title}" id="csec-${sec.key}-${idx}">
                            <div class="lux-side-tools">
                                <button type="button" title="أضف للمفضلة"><svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>
                            </div>
                            <button type="button" class="lux-add-btn" style="${isOut ? "background:#64748b;" : ""}">${isOut ? "غير متوفر حالياً" : "عرض التفاصيل والطلب"}</button>
                        </div>
                        <div class="lux-details">
                            <div class="lux-swatches">${swatches}</div>
                            <h3 class="lux-title">${m.title}</h3>
                            <p class="lux-desc">${m.desc || ""}</p>
                            <div class="lux-price">EGP <span>${m.price}</span></div>
                        </div>
                    </div>
                `;
        })
        .join("");

      const secEl = document.createElement("section");
      secEl.className = "lux-section dynamic-custom-home-sec";
      secEl.innerHTML = `
                <div class="container">
                    <div class="lux-sec-header" style="text-align:center; margin-bottom:28px;">
                        <h2 style="font-size:26px; font-weight:800; color:#1e1b24;">${sec.name}</h2>
                        ${sec.desc ? `<p style="color:#666; font-size:14px; margin-top:6px;">${sec.desc}</p>` : ""}
                    </div>
                    <div class="lux-grid">${cardsHtml}</div>
                </div>
            `;

      const bestSec = document
        .getElementById("bestSellersGrid")
        ?.closest("section");
      const prodSec = document.getElementById("products-section");

      if (sec.pos === "before_best" && bestSec) bestSec.before(secEl);
      else if (sec.pos === "after_best" && bestSec) bestSec.after(secEl);
      else if (sec.pos === "after_products" && prodSec) prodSec.after(secEl);
      else if (bestSec) bestSec.after(secEl);
    });
  }
};
document.addEventListener("DOMContentLoaded", applyEmeryAdminSettings);
