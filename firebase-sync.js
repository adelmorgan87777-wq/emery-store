// إخفاء شبكة الموديلات لأجزاء من الثانية حتى تصل أحدث البيانات من السحابة لمنع ظهور الموديلات القديمة
const antiFlickerStyle = document.createElement("style");
antiFlickerStyle.id = "emery-anti-flicker";
antiFlickerStyle.innerHTML =
  "#bestSellersGrid, #mainProductsGrid, #categoryProductsGrid { visibility: hidden; }";
document.head.appendChild(antiFlickerStyle);

function revealEmeryGrids() {
  const st = document.getElementById("emery-anti-flicker");
  if (st) st.remove();
}
setTimeout(revealEmeryGrids, 900);

// 2. محرك المزامنة السحابية الفورية عبر Cloudflare Workers KV
(function () {
  const CLOUD_KEYS = [
    "emery_custom_catalog",
    "emery_stock_overrides",
    "emery_site_settings",
    "emery_orders",
    "emery_banned_phones",
  ];

  function applyCloudUIUpdate() {
    const executeDraw = () => {
      if (typeof applyEmeryAdminSettings === "function")
        applyEmeryAdminSettings();
      if (typeof renderCategoryProducts === "function")
        renderCategoryProducts();
      if (typeof bindHomeRandomTabs === "function") bindHomeRandomTabs();
      if (
        typeof renderAdminDashboard === "function" &&
        sessionStorage.getItem("emery_admin_logged") === "1"
      ) {
        renderAdminDashboard();
      }
      if (typeof syncCartUI === "function") syncCartUI();
      revealEmeryGrids();
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () =>
        setTimeout(executeDraw, 80),
      );
    } else {
      setTimeout(executeDraw, 80);
    }
  }

  async function pushToCloudflareKV(payload) {
    try {
      await fetch("/api/emery-sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (e) {}
  }

  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function (key, value) {
    origSetItem(key, value);
    if (CLOUD_KEYS.includes(key)) {
      pushToCloudflareKV({ [key]: value });
    }
  };

  async function pullFromCloudflareKV() {
    try {
      const res = await fetch("/api/emery-sync?t=" + Date.now(), {
        cache: "no-store",
      });
      if (!res.ok) {
        revealEmeryGrids();
        return;
      }
      const cloudData = await res.json();

      if (!cloudData || Object.keys(cloudData).length === 0) {
        const initialPayload = {};
        CLOUD_KEYS.forEach((k) => {
          const v = localStorage.getItem(k);
          if (v) initialPayload[k] = v;
        });
        if (Object.keys(initialPayload).length > 0)
          await pushToCloudflareKV(initialPayload);
        revealEmeryGrids();
        return;
      }

      let hasChanges = false;
      CLOUD_KEYS.forEach((k) => {
        if (
          cloudData[k] !== undefined &&
          cloudData[k] !== localStorage.getItem(k)
        ) {
          origSetItem(k, cloudData[k]);
          hasChanges = true;
        }
      });

      applyCloudUIUpdate();
      revealEmeryGrids();

      if (hasChanges && window.location.pathname.includes("product.html")) {
        window.location.reload();
      }
    } catch (e) {
      revealEmeryGrids();
    }
  }

  pullFromCloudflareKV();
})();
// 3. دالة استخراج أول مسار صورة صحيح لأي موديل
// 3. دالة استخراج أول مسار صورة صحيح لأي موديل أو لون
// 3. دالة استخراج أول مسار صورة صحيح (العنصر [0] من المصفوفة)
function extractEmeryFirstImg(model, fallbackImg) {
  if (!model) return fallbackImg || "images/logo.jpeg";
  if (Array.isArray(model.colors) && model.colors.length > 0) {
    const firstColor = model.colors[0];
    if (
      firstColor &&
      Array.isArray(firstColor.imgs) &&
      firstColor.imgs.length > 0 &&
      firstColor.imgs[0]
    ) {
      return String(firstColor.imgs[0]).trim();
    }
    if (
      firstColor &&
      typeof firstColor.imgs === "string" &&
      firstColor.imgs.trim()
    ) {
      return firstColor.imgs.split(",")[0].trim();
    }
  }
  return model.img || fallbackImg || "images/logo.jpeg";
}

// 4. التحكم الموحد في دوائر الألوان (يأخذ الصورة الأولى [0] بدقة تامة)
window.swapImage = function (imgId, newSrc) {
  const imgEl = document.getElementById(imgId);
  if (!imgEl || !newSrc) return;
  const clean = Array.isArray(newSrc)
    ? String(newSrc[0]).trim()
    : String(newSrc).split(",")[0].trim();
  if (clean && clean !== "undefined" && clean !== "null") {
    imgEl.src = clean;
  }
};

document.addEventListener(
  "click",
  function (e) {
    const swatch = e.target.closest(".swatch");
    if (!swatch) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const card = swatch.closest(".lux-card");
    if (!card) return;
    const imgEl = card.querySelector(".lux-img-box img");
    if (!imgEl) return;

    const swatchesBox = swatch.parentElement;
    const swatchIndex = swatchesBox
      ? Array.from(swatchesBox.children).indexOf(swatch)
      : 0;
    const colorName = (
      swatch.getAttribute("data-name") ||
      swatch.getAttribute("title") ||
      ""
    ).trim();
    const modId = card.getAttribute("data-id");
    const catKey = card.getAttribute("data-cat");

    let targetImg = "";

    if (typeof getEmeryDynamicCatalog === "function") {
      const cat = getEmeryDynamicCatalog();
      const allItems = Object.values(cat).flat();
      let model = modId ? allItems.find((m) => m.id === modId) : null;

      if (!model && catKey && Array.isArray(cat[catKey])) {
        const available = cat[catKey].filter((m) => !m.isOutOfStock);
        const pool = available.length > 0 ? available : cat[catKey];
        let minP = Infinity;
        pool.forEach((m) => {
          const p = parseFloat(m.price);
          if (!isNaN(p) && p > 0 && p < minP) {
            minP = p;
            model = m;
          }
        });
      }

      if (model && Array.isArray(model.colors) && model.colors.length > 0) {
        const matchedColor =
          model.colors[swatchIndex] ||
          model.colors.find((c) => c.name === colorName) ||
          model.colors[0];
        if (matchedColor) {
          if (
            Array.isArray(matchedColor.imgs) &&
            matchedColor.imgs.length > 0
          ) {
            targetImg = String(matchedColor.imgs[0]).trim();
          } else if (
            typeof matchedColor.imgs === "string" &&
            matchedColor.imgs.trim()
          ) {
            targetImg = matchedColor.imgs.split(",")[0].trim();
          }
        }
      }
    }

    if (!targetImg) {
      const gal = swatch.getAttribute("data-gallery") || "";
      targetImg = gal.split(",")[0].trim();
    }

    if (targetImg && targetImg !== "undefined" && targetImg !== "null") {
      imgEl.src = targetImg;
    }
  },
  true,
);

// 5. عرض أرخص موديل وصورته تحت "الكل"، و4 موديلات عشوائية متجددة تحت كل قسم
function renderRandomCategorySelection(catKey) {
  const grid = document.getElementById("mainProductsGrid");
  if (!grid) return;

  const cat =
    typeof getEmeryDynamicCatalog === "function"
      ? getEmeryDynamicCatalog()
      : {};
  const totalModels = Object.values(cat).flat().length;
  if (totalModels === 0) return;
  const sections =
    typeof getEmeryCustomSections === "function"
      ? getEmeryCustomSections().filter((s) => s.key !== "best")
      : [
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

  if (catKey === "all") {
    grid.innerHTML = sections
      .map((sec, idx) => {
        const allSecItems = Array.isArray(cat[sec.key]) ? cat[sec.key] : [];
        const availableItems = allSecItems.filter((m) => !m.isOutOfStock);
        const pool = availableItems.length > 0 ? availableItems : allSecItems;

        let cheapestModel = null;
        let minPrice = Infinity;
        pool.forEach((m) => {
          const p = parseFloat(m.price);
          if (!isNaN(p) && p > 0 && p < minPrice) {
            minPrice = p;
            cheapestModel = m;
          }
        });

        const coverImg = extractEmeryFirstImg(cheapestModel, sec.img);
        const displayPrice = minPrice < Infinity ? minPrice : 200;

        const swatches =
          cheapestModel && Array.isArray(cheapestModel.colors)
            ? cheapestModel.colors
                .map((c) => {
                  const cImg =
                    Array.isArray(c.imgs) && c.imgs.length > 0
                      ? String(c.imgs).trim()
                      : typeof c.imgs === "string"
                        ? c.imgs.split(",").trim()
                        : coverImg;
                  const cGal = Array.isArray(c.imgs)
                    ? c.imgs.join(",")
                    : c.imgs || coverImg;
                  return `<span class="swatch" style="background:${c.code};" data-name="${c.name}" data-gallery="${cGal}" title="${c.name}" onclick="event.stopPropagation(); document.getElementById('cat-cheap-img-${idx}').src='${cImg}';"></span>`;
                })
                .join("")
            : "";

        return `
                <div class="lux-card" data-cat="${sec.key}" onclick="window.location.href='category.html?cat=${sec.key}'" style="cursor:pointer;">
                    <div class="lux-img-box">
                        <img src="${coverImg}" onerror="this.src='images/logo.jpeg'" alt="${sec.name}" id="cat-cheap-img-${idx}" />
                        <button type="button" class="lux-add-btn">تصفح القسم</button>
                    </div>
                    <div class="lux-details">
                        <div class="lux-swatches">${swatches}</div>
                        <h3 class="lux-title">${sec.name}</h3>
                        <p class="lux-desc">${sec.desc || ""}</p>
                        <div class="lux-price">تبدأ من EGP <span>${displayPrice}</span></div>
                    </div>
                </div>
            `;
      })
      .join("");
    return;
  }
  const allItems = Array.isArray(cat[catKey]) ? [...cat[catKey]] : [];
  if (allItems.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:30px; color:#64748b;">لا توجد موديلات مضافة في هذا القسم حالياً.</p>`;
    return;
  }

  for (let i = allItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allItems[i], allItems[j]] = [allItems[j], allItems[i]];
  }
  const randomFour = allItems.slice(0, 4);

  grid.innerHTML = randomFour
    .map((m, idx) => {
      const isOut = Boolean(m.isOutOfStock);
      const mainImg = extractEmeryFirstImg(m, "images/logo.jpeg");

      const swatches = (m.colors || [])
        .map((c) => {
          const first =
            Array.isArray(c.imgs) && c.imgs.length > 0
              ? String(c.imgs).trim()
              : typeof c.imgs === "string"
                ? c.imgs.split(",").trim()
                : mainImg;
          const gal = Array.isArray(c.imgs)
            ? c.imgs.join(",")
            : c.imgs || mainImg;
          return `<span class="swatch" style="background:${c.code};" data-name="${c.name}" data-gallery="${gal}" onclick="event.stopPropagation(); document.getElementById('tab-rnd-${idx}').src='${first}';"></span>`;
        })
        .join("");

      return `
            <div class="lux-card" data-id="${m.id}" data-cat="${m.cat}" data-sizes="${m.sizes}" style="${isOut ? "opacity:0.72;" : ""}">
                <div class="lux-img-box">
                    ${isOut ? `<span style="position:absolute; top:10px; right:10px; background:#c62828; color:#fff; padding:4px 10px; border-radius:4px; font-size:12px; font-weight:800; z-index:5;">غير متوفر حالياً</span>` : ""}
                    <img src="${mainImg}" onerror="this.src='images/logo.jpeg'" alt="${m.title}" id="tab-rnd-${idx}" />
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

function bindHomeRandomTabs() {
  const tabsBox = document.querySelector("#products-section .lux-tabs");
  if (!tabsBox) return;

  renderRandomCategorySelection("all");

  const oldBtns = tabsBox.querySelectorAll(".lux-tab");
  oldBtns.forEach((oldBtn) => {
    const newBtn = oldBtn.cloneNode(true);
    oldBtn.parentNode.replaceChild(newBtn, oldBtn);

    newBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      tabsBox
        .querySelectorAll(".lux-tab")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      const txt = this.innerText.trim();
      let catKey = "all";
      if (txt.includes("حمالات")) catKey = "bra";
      else if (txt.includes("الاندرات")) catKey = "panty";
      else if (txt.includes("الأطقم")) catKey = "set";
      else if (txt.includes("اللانجيري")) catKey = "lingerie";

      renderRandomCategorySelection(catKey);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(bindHomeRandomTabs, 150);
});
// 1. إرسال جميع مفاتيح المتجر من الأدمن إلى Cloudflare KV مباشرةً
window.forcePushEmeryToCloud = async function (showAlert = false) {
  const payload = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("emery_")) {
      payload[k] = localStorage.getItem(k);
    }
  }

  try {
    const res = await fetch("https:///api/emery-sync", {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(payload),
    });
    if (res.ok && showAlert) {
      alert("تمت المزامنة بنجاح 100% إلى سحابة Cloudflare!");
    }
  } catch (e) {
    if (showAlert) alert("تعذر الاتصال بالسحابة، تحقق من الإنترنت.");
  }
};

// 2. ربط زر المزامنة وإعادة تطبيق بيانات السحابة بعد تحميل الصفحة
window.addEventListener("load", function () {
  document.querySelectorAll("button").forEach((btn) => {
    if (btn.innerText && btn.innerText.includes("مزامنة")) {
      btn.onclick = function (e) {
        e.preventDefault();
        window.forcePushEmeryToCloud(true);
      };
    }
  });

  setTimeout(async () => {
    try {
      const res = await fetch("https:///api/emery-sync?t=" + Date.now(), {
        cache: "no-store",
      });
      const data = await res.json();
      if (data && Object.keys(data).length > 0) {
        Object.keys(data).forEach((k) => {
          if (k.startsWith("emery_")) localStorage.setItem(k, data[k]);
        });
        if (typeof applyEmeryAdminSettings === "function")
          applyEmeryAdminSettings();
        if (typeof renderCategoryProducts === "function")
          renderCategoryProducts();
        if (typeof bindHomeRandomTabs === "function") bindHomeRandomTabs();
        applyOutOfStockBadgesToCards();
      }
    } catch (e) {}
  }, 400);
});

// 3. إظهار شارة "غير متوفر حالياً" وتعطيل الزر على الكروت الخارجية في المتجر
// 3. إظهار شارة "غير متوفر حالياً" على صورة المنتج في صفحة المنتجات وجميع الصفحات
function applyOutOfStockBadgesToCards() {
  if (typeof getEmeryDynamicCatalog !== "function") return;
  const cat = getEmeryDynamicCatalog();
  const allItems = Object.values(cat).flat();

  document.querySelectorAll(".lux-card").forEach((card) => {
    const modId = card.getAttribute("data-id");
    const titleEl = card.querySelector(".lux-title");
    const cardTitle = titleEl ? titleEl.innerText.trim() : "";

    // مطابقة الموديل برقم المعرّف أو بالاسم الظاهر على الكارت
    const m = allItems.find(
      (item) =>
        (modId && String(item.id) === String(modId)) ||
        (cardTitle && item.title && cardTitle === item.title.trim()),
    );
    if (!m) return;

    const imgBox = card.querySelector(".lux-img-box");
    const imgEl = imgBox ? imgBox.querySelector("img") : null;
    const addBtn = card.querySelector(".lux-add-btn");
    let badge = card.querySelector(".emery-out-badge");

    if (m.isOutOfStock) {
      if (imgBox) {
        imgBox.style.position = "relative";
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "emery-out-badge";
          badge.style.cssText =
            "position:absolute; top:12px; right:12px; background:#c62828; color:#fff; padding:5px 12px; border-radius:4px; font-size:12px; font-weight:800; z-index:10; box-shadow:0 2px 6px rgba(0,0,0,0.25); pointer-events:none;";
          badge.innerText = "غير متوفر حالياً";
          imgBox.appendChild(badge);
        }
      }
      if (imgEl) imgEl.style.opacity = "0.65";
      if (addBtn) {
        addBtn.innerText = "غير متوفر حالياً";
        addBtn.style.background = "#64748b";
      }
    } else {
      if (badge) badge.remove();
      if (imgEl) imgEl.style.opacity = "1";
      if (addBtn && addBtn.innerText.trim() === "غير متوفر حالياً") {
        addBtn.innerText = "عرض التفاصيل والطلب";
        addBtn.style.background = "";
      }
    }
  });
}

// تشغيل الفحص تلقائياً عند تحميل الصفحة وعند تغيير الفلاتر أو الأقسام
setInterval(applyOutOfStockBadgesToCards, 500);

// 4. منع شراء الموديلات غير المتوفرة من داخل صفحة تفاصيل المنتج (product.html)
function enforceOutOfStockOnProductPage() {
  if (!window.location.pathname.includes("product")) return;
  if (typeof getEmeryDynamicCatalog !== "function") return;

  const cat = getEmeryDynamicCatalog();
  const allItems = Object.values(cat).flat();

  const params = new URLSearchParams(window.location.search);
  const modId = params.get("id");
  const pageTitleEl = document.querySelector(
    "h1, h2, .product-title, #productTitle",
  );
  const pageTitle = pageTitleEl ? pageTitleEl.innerText.trim() : "";

  const model = allItems.find(
    (m) =>
      (modId && m.id === modId) ||
      (pageTitle && m.title && pageTitle.includes(m.title.trim())),
  );

  if (!model || !model.isOutOfStock) return;

  window.emeryCurrentModelOutOfStock = true;

  document
    .querySelectorAll('button, a.btn, input[type="submit"]')
    .forEach((btn) => {
      const txt = (btn.innerText || btn.value || "").trim();
      if (
        txt.includes("أضف") ||
        txt.includes("السلة") ||
        txt.includes("اطلب") ||
        txt.includes("شراء")
      ) {
        btn.disabled = true;
        btn.innerText = "غير متوفر حالياً";
        btn.style.cssText +=
          "background:#64748b !important; border-color:#64748b !important; color:#fff !important; cursor:not-allowed !important; opacity:0.85 !important;";
      }
    });

  if (pageTitleEl && !document.getElementById("emery-detail-out-alert")) {
    const alertBadge = document.createElement("div");
    alertBadge.id = "emery-detail-out-alert";
    alertBadge.style.cssText =
      "display:inline-block; background:#fef2f2; color:#c62828; border:1px solid #fecaca; padding:8px 16px; border-radius:6px; font-weight:800; font-size:15px; margin:10px 0;";
    alertBadge.innerText = "⚠️ عذراً، هذا الموديل غير متوفر حالياً";
    pageTitleEl.parentNode.insertBefore(alertBadge, pageTitleEl.nextSibling);
  }
}

document.addEventListener(
  "click",
  function (e) {
    if (!window.emeryCurrentModelOutOfStock) return;
    const btn = e.target.closest('button, a.btn, input[type="submit"]');
    if (!btn) return;
    const txt = (btn.innerText || btn.value || "").trim();
    if (
      txt.includes("غير متوفر") ||
      txt.includes("أضف") ||
      txt.includes("السلة") ||
      txt.includes("اطلب") ||
      txt.includes("شراء")
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
      alert("عذراً، هذا الموديل غير متوفر حالياً.");
      return false;
    }
  },
  true,
);

setInterval(enforceOutOfStockOnProductPage, 350);
// تطبيق روابط السوشيال ميديا المحفوظة من الأدمن على أيقونات أسفل الصفحة (Footer)
function applyEmeryFooterSocialLinks() {
  let social = {};
  try {
    social = JSON.parse(localStorage.getItem("emery_social_links") || "{}");
  } catch (e) {}

  const footerArea =
    document.querySelector("footer, .footer, .site-footer") || document.body;
  footerArea.querySelectorAll("a").forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    const html = (link.innerHTML || "").toLowerCase();
    const aria = (
      link.getAttribute("aria-label") ||
      link.title ||
      ""
    ).toLowerCase();

    if (
      social.facebook &&
      (href.includes("facebook") ||
        html.includes("facebook") ||
        aria.includes("facebook") ||
        aria.includes("فيس"))
    ) {
      link.href = social.facebook;
      link.target = "_blank";
    } else if (
      social.instagram &&
      (href.includes("instagram") ||
        html.includes("instagram") ||
        aria.includes("instagram") ||
        aria.includes("انست"))
    ) {
      link.href = social.instagram;
      link.target = "_blank";
    } else if (
      social.tiktok &&
      (href.includes("tiktok") ||
        html.includes("tiktok") ||
        aria.includes("tiktok") ||
        aria.includes("تيك"))
    ) {
      link.href = social.tiktok;
      link.target = "_blank";
    } else if (
      social.whatsapp &&
      (href.includes("wa.me") ||
        href.includes("whatsapp") ||
        html.includes("whatsapp") ||
        aria.includes("واتس"))
    ) {
      link.href = social.whatsapp;
      link.target = "_blank";
    }
  });
}

setInterval(applyEmeryFooterSocialLinks, 800);
// تلوين الدوائر اللونية المخصصة التي تم ابتكارها من لوحة الأدمن
function applyEmeryCustomColorSwatches() {
  let customColors = {};
  try {
    customColors = JSON.parse(
      localStorage.getItem("emery_custom_colors_map") || "{}",
    );
  } catch (e) {}

  if (Object.keys(customColors).length === 0) return;

  document
    .querySelectorAll("[data-color], .color-dot, .color-swatch, .color-option")
    .forEach((el) => {
      const cName = (
        el.getAttribute("data-color") ||
        el.getAttribute("title") ||
        el.innerText ||
        ""
      ).trim();
      if (cName && customColors[cName]) {
        el.style.backgroundColor = customColors[cName];
        el.title = cName;
      }
    });
}

setInterval(applyEmeryCustomColorSwatches, 700);
// تقليص وصف المنتجات داخل بطاقات الشبكة فقط وتركه كاملاً في صفحة التفاصيل أو نافذة المعاينة
// تقليص وصف المنتجات بصرياً (CSS) داخل بطاقات الرئيسية والأقسام فقط دون قص النص الأصلي
function truncateCatalogDescriptions() {
  if (window.location.pathname.includes("product")) return;

  document.querySelectorAll("p, div").forEach((el) => {
    if (el.children.length === 0) {
      const txt = (el.textContent || "").trim();
      if (
        txt.length > 85 &&
        !el.closest(
          'footer, .footer, header, nav, #about, .about, [class*="modal"], [id*="modal"]',
        )
      ) {
        el.style.display = "-webkit-box";
        el.style.webkitLineClamp = "2";
        el.style.webkitBoxOrient = "vertical";
        el.style.overflow = "hidden";
        el.style.textOverflow = "ellipsis";
        el.style.lineHeight = "1.5";
        el.style.maxHeight = "3em";
      }
    }
  });
}

setInterval(truncateCatalogDescriptions, 400);
