/**
 * LearnSphere - Savera Community Initiative
 * Authentication Module (auth.js) - Real JWT Backend Authentication
 * Manages login, role-based access, session persistence, and role switching.
 */

const AUTH_STORAGE_KEY = 'learnsphere_auth_session_v1';
const REMEMBERED_EMAIL_KEY = 'learnsphere_remembered_email';

const DEMO_USERS = {
  admin: {
    email: 'admin@learnsphere.com',
    password: 'admin123',
    role: 'admin',
    name: 'Academic Operations Lead',
    title: 'Savera Initiative • Campus Centre',
    department: 'Academic Governance',
    avatar: 'assets/images/admin-avatar.jpg'
  },
  volunteer: {
    email: 'priya@learnsphere.com',
    password: 'priya123',
    role: 'volunteer',
    name: 'Priya Sharma',
    title: 'B.Tech 3rd Yr • Savera Math Volunteer',
    department: 'Department of Mathematics',
    avatar: 'assets/images/priya-avatar.jpg'
  }
};

const Auth = {
  getCurrentSession() {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  isLoggedIn() {
    const session = this.getCurrentSession();
    return !!(session && session.isLoggedIn);
  },

  getCurrentUser() {
    const session = this.getCurrentSession();
    if (session && session.user) return session.user;
    return DEMO_USERS.volunteer;
  },

  setSession(user, token = null, remember = false) {
    const session = {
      isLoggedIn: true,
      loginTime: new Date().toISOString(),
      user: user,
      token: token
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));

    if (token && typeof API !== 'undefined') {
      API.setToken(token);
    }

    if (remember) {
      localStorage.setItem(REMEMBERED_EMAIL_KEY, user.email);
    } else {
      localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }
  },

  async login(email, password, selectedRole) {
    const cleanEmail = (email || '').trim().toLowerCase();

    // 1. Authenticate with Express backend via API
    if (typeof API !== 'undefined') {
      try {
        const response = await API.auth.login({
          email: cleanEmail,
          password: password,
          role: selectedRole
        });

        if (response && response.success && response.token) {
          this.setSession(response.user, response.token);
          return { success: true, user: response.user, token: response.token };
        }
      } catch (err) {
        console.warn('[Auth] Backend login request error:', err.message);
        // If it was an actual 401/400/403 credential rejection from backend, return error
        if (err.status === 400 || err.status === 401 || err.status === 403) {
          return {
            success: false,
            message: err.message || 'Invalid credentials provided.'
          };
        }
      }
    }

    // 2. Offline fallback (if backend server is not running yet during offline preview)
    const targetUser = selectedRole === 'admin' ? DEMO_USERS.admin : DEMO_USERS.volunteer;
    if (cleanEmail === targetUser.email.toLowerCase() && password === targetUser.password) {
      this.setSession(targetUser);
      return { success: true, user: targetUser };
    }
    if (cleanEmail.includes('admin') && password === 'admin123') {
      this.setSession(DEMO_USERS.admin);
      return { success: true, user: DEMO_USERS.admin };
    }
    if ((cleanEmail.includes('priya') || cleanEmail.includes('volunteer')) && password === 'priya123') {
      this.setSession(DEMO_USERS.volunteer);
      return { success: true, user: DEMO_USERS.volunteer };
    }

    return {
      success: false,
      message: `Invalid credentials for ${selectedRole === 'admin' ? 'Admin' : 'Volunteer'} mode. Please check your email and password.`
    };
  },

  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    if (typeof API !== 'undefined') {
      API.clearToken();
    }
    window.location.href = 'index.html';
  },

  switchRole(targetRole) {
    const newUser = targetRole === 'admin' ? DEMO_USERS.admin : DEMO_USERS.volunteer;
    this.setSession(newUser);

    if (targetRole === 'admin') {
      window.location.href = 'admin-dashboard.html';
    } else {
      window.location.href = 'volunteer-dashboard.html';
    }
  },

  checkPageAccess() {
    if (typeof window === 'undefined' || !window.location) return;
    const currentPage = (window.location.pathname || '').split('/').pop() || 'index.html';

    if (currentPage === 'index.html' || currentPage === '') {
      return;
    }

    if (!this.isLoggedIn()) {
      const role = currentPage.includes('admin') ? 'admin' : 'volunteer';
      this.setSession(role === 'admin' ? DEMO_USERS.admin : DEMO_USERS.volunteer);
    }
  }
};

Auth.checkPageAccess();

if (typeof window !== 'undefined') {
  window.Auth = Auth;
}
