/**
 * ==========================================================================
 * ScholarSathi - Shared Global JavaScript & UI Controller
 * Handles Navigation, Header State, Modals, Toasts, & Universal Interactions
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderNavigation();
  initMobileDrawer();
  initAuthStateUI();
  initGlobalModals();
  initBookmarksBadge();
});

/**
 * Sticky header shadow on scroll
 */
function initHeaderNavigation() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Highlight active nav item
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileOverlay');
  const closeBtn = document.getElementById('mobileDrawerClose');

  if (!toggleBtn || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  overlay.addEventListener('click', closeDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

/**
 * Displays user avatar / name in header if mock logged in
 */
function initAuthStateUI() {
  const user = storage.getAuthUser();
  const authContainer = document.getElementById('headerAuthContainer');
  const mobileAuthContainer = document.getElementById('mobileAuthContainer');

  if (!authContainer) return;

  if (user) {
    const initial = user.name ? user.name.charAt(0).toUpperCase() : 'S';
    authContainer.innerHTML = `
      <div class="user-menu-wrapper" style="position: relative;">
        <a href="dashboard.html" class="user-menu-btn" title="View Dashboard">
          <div class="user-avatar">${initial}</div>
          <span style="font-size: var(--text-sm); font-weight: 600; color: var(--color-gray-800);">${user.name.split(' ')[0]}</span>
        </a>
      </div>
    `;

    if (mobileAuthContainer) {
      mobileAuthContainer.innerHTML = `
        <div style="padding: 12px; background: var(--color-primary-50); border-radius: var(--radius-lg); margin-top: 12px;">
          <div style="font-weight: 700; color: var(--color-primary-900); font-size: var(--text-sm);">Signed in as ${user.name}</div>
          <div style="margin-top: 8px; display: flex; gap: 8px;">
            <a href="dashboard.html" class="btn btn-primary btn-sm" style="flex:1;">My Dashboard</a>
            <button onclick="handleLogout()" class="btn btn-secondary btn-sm">Logout</button>
          </div>
        </div>
      `;
    }
  } else {
    authContainer.innerHTML = `
      <a href="login.html" class="btn btn-outline btn-sm">Login</a>
      <a href="register.html" class="btn btn-primary btn-sm">Register Free</a>
    `;

    if (mobileAuthContainer) {
      mobileAuthContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 16px;">
          <a href="login.html" class="btn btn-outline btn-block">Student Login</a>
          <a href="register.html" class="btn btn-primary btn-block">Register Free</a>
        </div>
      `;
    }
  }
}

/**
 * Logout handler
 */
window.handleLogout = function() {
  storage.logoutUser();
  showToast("Logged Out", "You have been safely signed out.", "info");
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 500);
};

/**
 * Initializes Global Modals (backdrop click, escape dismiss, close buttons)
 */
function initGlobalModals() {
  // Delegate close buttons
  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      const modal = closeBtn.closest('.modal-backdrop');
      if (modal) closeModal(modal.id);
    }

    // Close on clicking backdrop itself
    if (e.target.classList.contains('modal-backdrop')) {
      closeModal(e.target.id);
    }
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModal = document.querySelector('.modal-backdrop.open');
      if (openModal) closeModal(openModal.id);
    }
  });
}

/**
 * Open Modal Helper
 * @param {string} modalId 
 */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/**
 * Close Modal Helper
 * @param {string} modalId 
 */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/**
 * Toast Notification Utility
 * @param {string} title 
 * @param {string} message 
 * @param {'success'|'warning'|'error'|'info'} type 
 * @param {number} duration 
 */
function showToast(title, message, type = 'info', duration = 3500) {
  let container = document.getElementById('globalToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'globalToastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconSvg = {
    success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>`,
    warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
  }[type] || '';

  toast.innerHTML = `
    <div class="toast-icon">${iconSvg}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Updates bookmark count badge in navbar if elements exist
 */
function initBookmarksBadge() {
  const badge = document.getElementById('navBookmarkCount');
  if (!badge) return;
  const count = storage.getBookmarks().length;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-block' : 'none';
}
