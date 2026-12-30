/**
 * AgroMarket Core Application Utilities (app.js)
 */

const API_BASE = "https://mini-project-s7.onrender.com/api";
// Authentication state management
const Auth = {
  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem('agromarket_user')) || null;
    } catch (e) {
      return null;
    }
  },

  getToken: () => localStorage.getItem('agromarket_token') || null,

  setUser: (user, token) => {
    localStorage.setItem('agromarket_user', JSON.stringify(user));
    if (token) localStorage.setItem('agromarket_token', token);
  },

  clear: () => {
    localStorage.removeItem('agromarket_user');
    localStorage.removeItem('agromarket_token');
  },

  isLoggedIn: () => !!localStorage.getItem('agromarket_user'),

  getRole: () => {
    const u = Auth.getUser();
    return u ? u.role : null;
  },

  requireRole: (expectedRole) => {
    const user = Auth.getUser();
    if (!user) {
      window.location.href = "auth.html";
      return false;
    }
    if (user.role !== expectedRole) {
      // Redirect to user's matching dashboard
      if (user.role === 'FARMER') window.location.href = "farmer-dashboard.html";
      else if (user.role === 'BUYER') window.location.href = "buyer-dashboard.html";
      else if (user.role === 'DELIVERY') window.location.href = "delivery-dashboard.html";
      else if (user.role === 'ADVISORY') window.location.href = "advisory-dashboard.html";
      else window.location.href = "index.html";
      return false;
    }
    return true;
  },

  logout: () => {
    Auth.clear();
showToast(
  typeof t === 'function'
    ? t('logged_out_successfully')
    : 'Logged out successfully',
  "info"
);
    setTimeout(() => {
      window.location.href = "auth.html";
    }, 600);
  }
};

// Notification Toasts
function showToast(message, type = "success") {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = "✓";
  if (type === "error") icon = "✕";
  if (type === "info") icon = "ℹ";

  toast.innerHTML = `<strong>${icon}</strong> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Helpers
function formatCurrency(amount) {
  if (amount === undefined || amount === null) return "₹0.00";
  return "₹" + Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}


function formatDate(dateStr) {
    if (!dateStr) return "";

    let value = String(dateStr).trim();

    // Backend LocalDateTime values have no timezone.
    // Treat them as IST rather than letting the browser guess.
    if (!/(Z|[+-]\d{2}:\d{2})$/i.test(value)) {
        value = value.replace(" ", "T") + "+05:30";
    }

    const d = new Date(value);

    if (Number.isNaN(d.getTime())) return "";

    return d.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}


// Global initialization
// Global initialization
// Global initialization
document.addEventListener('DOMContentLoaded', () => {

  // Load the saved language
  const savedLang =
    localStorage.getItem('agromarket_lang') || 'en';

  if (typeof applyLanguage === 'function') {
    applyLanguage(savedLang);
  }

  // Language selector
  const langSelect = document.getElementById('lang-select');

  if (langSelect) {
    langSelect.value = savedLang;
  }

  const navAuthArea = document.getElementById('nav-auth-area');

  if (!navAuthArea) return;

  const currentPage = window.location.pathname
    .split('/')
    .pop()
    .toLowerCase();

  const user = Auth.getUser();

  // Always show Login and Register on the Home page
  if (currentPage === 'index.html' || currentPage === '') {

navAuthArea.innerHTML = `
  <a href="auth.html" class="btn btn-outline btn-sm" data-i18n="login">
    ${typeof t === 'function' ? t('login') : 'Login'}
  </a>

  <a href="auth.html" class="btn btn-primary btn-sm" data-i18n="register">
    ${typeof t === 'function' ? t('register') : 'Register'}
  </a>
`;

    return;
  }

  // Show user information only on dashboard pages
  if (user) {

    let roleClass = 'role-' + user.role.toLowerCase();

    let dashboardUrl = 'index.html';

    if (user.role === 'FARMER') {
      dashboardUrl = 'farmer-dashboard.html';
    } else if (user.role === 'BUYER') {
      dashboardUrl = 'buyer-dashboard.html';
    } else if (user.role === 'DELIVERY') {
      dashboardUrl = 'delivery-dashboard.html';
    } else if (user.role === 'ADVISORY') {
      dashboardUrl = 'advisory-dashboard.html';
    }

    navAuthArea.innerHTML = `
      <div class="user-badge">

        <span class="role-pill ${roleClass}">
          ${user.role}
        </span>

        <span style="font-weight:600; font-size:0.9rem;">
          ${user.fullName}
        </span>

<a href="${dashboardUrl}" class="btn btn-outline btn-sm" data-i18n="dashboard">
  ${typeof t === 'function' ? t('dashboard') : 'Dashboard'}
</a>

<button
  onclick="Auth.logout()"
  class="btn btn-danger btn-sm"
  data-i18n="logout">
  ${typeof t === 'function' ? t('logout') : 'Logout'}
</button>

      </div>
    `;

  } else {

    // Show Login and Register for users who are not logged in
navAuthArea.innerHTML = `
  <a href="auth.html" class="btn btn-outline btn-sm" data-i18n="login">
    ${typeof t === 'function' ? t('login') : 'Login'}
  </a>

  <a href="auth.html" class="btn btn-primary btn-sm" data-i18n="register">
    ${typeof t === 'function' ? t('register') : 'Register'}
  </a>
`;

  }

  
});
function toggleDetails(id) {
    const el = document.getElementById(id);

    if (!el) {
        console.error("Details section not found:", id);
        return;
    }

    el.hidden = !el.hidden;
    el.classList.toggle("active", !el.hidden);
}

/* =========================================================
   IFMAP WELCOME SPLASH SCREEN
   ========================================================= */

function showWelcomeSplashScreen() {

    const splashData = sessionStorage.getItem("ifmap_welcome");

    if (!splashData) {
        return;
    }

    sessionStorage.removeItem("ifmap_welcome");

    let data;

    try {
        data = JSON.parse(splashData);
    } catch (error) {
        console.error("Invalid welcome splash data");
        return;
    }

    const role = data.role || "USER";

const roleNames = {
    FARMER: typeof t === 'function' ? t('farmer') : 'FARMER',
    BUYER: typeof t === 'function' ? t('buyer') : 'BUYER',
    DELIVERY: typeof t === 'function' ? t('delivery_boy') : 'DELIVERY BOY',
    ADVISORY: typeof t === 'function' ? t('advisor') : 'ADVISOR'
};

    const roleName = roleNames[role] || "USER";

    const splash = document.createElement("div");

    splash.id = "ifmap-welcome-splash";

    splash.innerHTML = `
        <div class="ifmap-splash-content">

            <img
                src="images/ifmap-logo.png"
                class="ifmap-splash-logo"
                alt="IFMAP Logo">

         <div class="ifmap-splash-title">
    ${typeof t === 'function' ? t('welcome_back') : 'WELCOME BACK'}
</div>

            <div class="ifmap-splash-role">
                ${roleName}
            </div>

            <div class="ifmap-splash-line"></div>

            <div class="ifmap-splash-subtitle">
    ${typeof t === 'function'
        ? t('integrated_farmer_marketplace')
        : 'Integrated Farmer Marketplace'}
</div>

        </div>
    `;

    document.body.appendChild(splash);

    requestAnimationFrame(() => {
        splash.classList.add("show");
    });

    setTimeout(() => {

        splash.classList.remove("show");

        setTimeout(() => {
            splash.remove();
        }, 500);

    }, 3000);
}


document.addEventListener("DOMContentLoaded", () => {
    showWelcomeSplashScreen();
});

function showFeatureDetails(feature) {
    const details = document.getElementById(`${feature}-details`);

    if (!details) {
        console.error(`Feature details not found: ${feature}`);
        return;
    }

    details.hidden = !details.hidden;

    if (!details.hidden) {
        details.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('marketplace-toggle');

    if (button) {
        button.addEventListener('click', () => {
            toggleDetails('marketplace-details');
        });
    }
});