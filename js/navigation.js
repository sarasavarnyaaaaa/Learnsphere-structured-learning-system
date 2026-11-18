/**
 * LearnSphere - Savera Community Initiative
 * Shared Navigation & UI Controller (navigation.js)
 * Manages sidebar active states, quick role switcher, user dropdown, mobile menu, and toasts.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initUserHeader();
  initMobileSidebar();
  initQuickRoleSwitcher();
});

function initNavigation() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initUserHeader() {
  const user = Auth.getCurrentUser();
  const userNameEl = document.getElementById('header-user-name');
  const userSubEl = document.getElementById('header-user-sub');
  const userAvatarEl = document.getElementById('header-user-avatar');
  const userProfileWrap = document.getElementById('header-user-profile');
  const userDropdown = document.getElementById('user-dropdown-menu');

  if (userNameEl) {
    if (user.role === 'admin') {
      userNameEl.textContent = 'Admin: Operations Lead';
    } else {
      userNameEl.textContent = `Volunteer: ${user.name}`;
    }
  }

  if (userSubEl) {
    userSubEl.textContent = user.department || 'Department of Mathematics';
  }

  if (userAvatarEl) {
    // If avatar image fails or is fallback, display initials
    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('') : 'PS';
    userAvatarEl.textContent = initials;
  }

  // Toggle user dropdown
  if (userProfileWrap && userDropdown) {
    userProfileWrap.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      userDropdown.classList.remove('active');
    });
  }

  // Handle Logout button inside dropdown
  const logoutBtn = document.getElementById('btn-header-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      Auth.logout();
    });
  }

  // Handle Reset Data option
  const resetBtn = document.getElementById('btn-header-reset-data');
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Are you sure you want to reset all mock data to the initial demonstration state?')) {
        DataStore.resetToDefaults();
        showToast('Demo data reset successfully!', 'success');
        setTimeout(() => window.location.reload(), 700);
      }
    });
  }
}

function initMobileSidebar() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  let backdrop = document.querySelector('.sidebar-backdrop');

  if (!backdrop && sidebar) {
    backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);
  }

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (backdrop) backdrop.classList.toggle('active');
    });

    if (backdrop) {
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('open');
        backdrop.classList.remove('active');
      });
    }
  }
}

function initQuickRoleSwitcher() {
  const currentUser = Auth.getCurrentUser();
  const volunteerBtn = document.getElementById('quick-switch-volunteer');
  const adminBtn = document.getElementById('quick-switch-admin');

  if (volunteerBtn && adminBtn) {
    if (currentUser.role === 'admin') {
      adminBtn.classList.add('active');
      volunteerBtn.classList.remove('active');
    } else {
      volunteerBtn.classList.add('active');
      adminBtn.classList.remove('active');
    }

    volunteerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentUser.role !== 'volunteer') {
        Auth.switchRole('volunteer');
      } else {
        window.location.href = 'volunteer-dashboard.html';
      }
    });

    adminBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentUser.role !== 'admin') {
        Auth.switchRole('admin');
      } else {
        window.location.href = 'admin-dashboard.html';
      }
    });
  }
}

/**
 * Global Toast Notification Generator
 */
function showToast(message, type = 'success', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let iconClass = 'fa-circle-check';
  if (type === 'warning') iconClass = 'fa-triangle-exclamation';
  if (type === 'error') iconClass = 'fa-circle-xmark';
  if (type === 'info') iconClass = 'fa-circle-info';

  toast.innerHTML = `
    <i class="fa-solid ${iconClass}"></i>
    <span class="toast-message">${message}</span>
    <button class="toast-close" aria-label="Close">&times;</button>
  `;

  container.appendChild(toast);

  const closeToast = () => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 250);
  };

  toast.querySelector('.toast-close').addEventListener('click', closeToast);
  setTimeout(closeToast, duration);
}

// Make showToast available globally
window.showToast = showToast;
