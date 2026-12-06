const EMERY_API_URL = "/api/emery-sync";

// نظام إشعارات احترافي (Toast) بدلاً من رسائل المتصفح التقليدية
window.showEmeryToast = function (msg, type = "success") {
  let box = document.getElementById("emery-toast-container");
  if (!box) {
    box = document.createElement("div");
    box.id = "emery-toast-container";
    box.style.cssText =
      "position:fixed; top:20px; left:20px; z-index:999999; display:flex; flex-direction:column; gap:10px;";
    document.body.appendChild(box);
  }
  const toast = document.createElement("div");
  const bg =
    type === "error" ? "#dc2626" : type === "warn" ? "#d97706" : "#166534";
  const icon = type === "error" ? "🚫" : type === "warn" ? "⚠️" : "✅";
  toast.style.cssText = `background:${bg}; color:#fff; padding:14px 20px; border-radius:12px; font-weight:700; font-size:14px; box-shadow:0 10px 25px rgba(0,0,0,0.18); display:flex; align-items:center; gap:10px; min-width:260px; max-width:380px; animation:fadeIn 0.25s ease;`;
  toast.innerHTML = `<span style="font-size:18px;">${icon}</span><span>${msg}</span>`;
  box.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "0.3s";
    setTimeout(() => toast.remove(), 300);
  }, 3800);
};

// 1. حقن لوجو الموقع في تبويب المتصفح تلقائياً في كل الصفحات
(function injectEmeryFavicon() {
  if (!document.querySelector('link[rel*="icon"]')) {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/jpeg";
    link.href = "images/logo.jpeg";
    document.head.appendChild(link);
  }
})();

// 2. تسجيل زيارة فريدة واحدة في الجلسة عبر الـ IP
(async function trackUniqueEmeryVisitor() {
  if (window.location.pathname.includes("admin")) return;
  if (sessionStorage.getItem("emery_visit_counted")) return;
  try {
    const res = await fetch(EMERY_API_URL + "/visit");
    if (res.ok) {
      const data = await res.json();
      sessionStorage.setItem("emery_visit_counted", "1");
      localStorage.setItem("emery_visitors_stats", JSON.stringify(data));
    }
  } catch (e) {}
})();

// 3. تسجيل أكثر الموديلات التي شاهدها العميل
function recordEmeryProductView(model) {
  if (!model || !model.id) return;
  const views = JSON.parse(localStorage.getItem("emery_recent_views") || "[]");
  const idx = views.findIndex((v) => v.id === model.id);
  if (idx > -1) {
    views[idx].viewsCount = (views[idx].viewsCount || 1) + 1;
    views[idx].lastViewed = Date.now();
  } else {
    views.unshift({
      id: model.id,
      title: model.title,
      price: model.price,
      img: model.img,
      cat: model.cat,
      viewsCount: 1,
      lastViewed: Date.now(),
    });
  }
  views.sort((a, b) => (b.viewsCount || 1) - (a.viewsCount || 1));
  localStorage.setItem(
    "emery_recent_views",
    JSON.stringify(views.slice(0, 12)),
  );
}

window.addEventListener("load", () => {
  if (
    window.location.pathname.includes("product") &&
    typeof getEmeryDynamicCatalog === "function"
  ) {
    const params = new URLSearchParams(window.location.search);
    const modId = params.get("id");
    const allItems = Object.values(getEmeryDynamicCatalog()).flat();
    const found = allItems.find((m) => m.id === modId);
    if (found) recordEmeryProductView(found);
  }
});
// 4. إدارة جلسة العميل وعرض اسمه في أعلى الموقع في كل الصفحات
function getEmeryCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("emery_current_user") || "null");
  } catch (e) {
    return null;
  }
}

function logoutEmeryCustomer() {
  localStorage.removeItem("emery_current_user");
  window.location.href = "index.html";
}

function updateEmeryHeaderUserUI() {
  const user = getEmeryCurrentUser();
  // البحث عن أيقونة أو رابط الحساب في الهيدر العلوي
  const accountLinks = document.querySelectorAll(
    'a[href*="account.html"], .header-account-link, #headerAccountBtn',
  );
  accountLinks.forEach((link) => {
    if (user && user.name) {
      link.href = "account.html";
      link.innerHTML = `<span style="display:inline-flex; align-items:center; gap:6px; background:#fdf2f8; color:#881337; border:1px solid #fbcfe8; padding:5px 12px; border-radius:20px; font-weight:700; font-size:13px;">👤 أهلاً، ${user.name.split(" ")[0]}</span>`;
    } else {
      link.href = "account.html";
    }
  });
}

// فحص دوري للتأكد من عدم حظر العميل أثناء تصفحه
async function verifyCustomerNotBanned() {
  const user = getEmeryCurrentUser();
  if (!user || !user.email) return;
  try {
    const res = await fetch(EMERY_API_URL + "/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "list_users" }),
    });
    const data = await res.json();
    if (data.ok && Array.isArray(data.users)) {
      const fresh = data.users.find((u) => u.email === user.email);
      if (fresh && fresh.banned) {
        alert("تم حظر حسابك من قبل إدارة المتجر.");
        logoutEmeryCustomer();
      }
    }
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  updateEmeryHeaderUserUI();
  verifyCustomerNotBanned();
});
// ربط أي طلب جديد تلقائياً ببريد العميل المسجل ورفعه للسحابة فوراً
(function autoBindOrdersToCustomerAndCloud() {
  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function (key, val) {
    if (key === "emery_orders") {
      try {
        const orders = JSON.parse(val || "[]");
        const user = getEmeryCurrentUser();
        if (Array.isArray(orders) && orders.length > 0 && user && user.email) {
          const latest = orders;
          if (latest && !latest.email) {
            latest.email = user.email;
            val = JSON.stringify(orders);
          }
        }
      } catch (e) {}
      origSetItem(key, val);
      if (typeof window.forcePushEmeryToCloud === "function") {
        window.forcePushEmeryToCloud(false);
      }
      return;
    }
    origSetItem(key, val);
  };
})();
