/**
 * LearnSphere - Savera Community Initiative
 * Centralized API Client (api.js)
 * Manages all asynchronous HTTP communication with the Express/MongoDB backend.
 */

const API_BASE_URL = 'http://localhost:5000/api';
const TOKEN_KEY = 'learnsphere_jwt_token';

const API = {
  baseUrl: API_BASE_URL,

  getToken() {
    return localStorage.getItem(TOKEN_KEY) || null;
  },

  setToken(token) {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  },

  clearToken() {
    localStorage.removeItem(TOKEN_KEY);
  },

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const error = new Error(data.message || `HTTP error! status: ${response.status}`);
        error.status = response.status;
        error.data = data;
        throw error;
      }

      return data;
    } catch (err) {
      console.warn(`[API] Request to ${endpoint} failed:`, err.message);
      throw err;
    }
  },

  // Health check
  health() {
    return this.request('/health', { method: 'GET' });
  },

  // Authentication
  auth: {
    login(credentials) {
      return API.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
      });
    },
    register(userData) {
      return API.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
    },
    getMe() {
      return API.request('/auth/me', { method: 'GET' });
    }
  },

  // Students (MongoDB)
  students: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.request(`/students${query ? `?${query}` : ''}`, { method: 'GET' });
    },
    getById(id) {
      return API.request(`/students/${id}`, { method: 'GET' });
    },
    create(data) {
      return API.request('/students', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    update(id, data) {
      return API.request(`/students/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    },
    delete(id) {
      return API.request(`/students/${id}`, { method: 'DELETE' });
    }
  },

  // Volunteers / Mentors (MongoDB)
  volunteers: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.request(`/volunteers${query ? `?${query}` : ''}`, { method: 'GET' });
    },
    getById(id) {
      return API.request(`/volunteers/${id}`, { method: 'GET' });
    },
    create(data) {
      return API.request('/volunteers', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    update(id, data) {
      return API.request(`/volunteers/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    },
    delete(id) {
      return API.request(`/volunteers/${id}`, { method: 'DELETE' });
    }
  },

  // Teaching Sessions (MongoDB)
  teaching: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.request(`/teaching-sessions${query ? `?${query}` : ''}`, { method: 'GET' });
    },
    getById(id) {
      return API.request(`/teaching-sessions/${id}`, { method: 'GET' });
    },
    create(data) {
      return API.request('/teaching-sessions', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    update(id, data) {
      return API.request(`/teaching-sessions/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    },
    delete(id) {
      return API.request(`/teaching-sessions/${id}`, { method: 'DELETE' });
    }
  },

  // Assessments (MongoDB)
  assessments: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.request(`/assessments${query ? `?${query}` : ''}`, { method: 'GET' });
    },
    getById(id) {
      return API.request(`/assessments/${id}`, { method: 'GET' });
    },
    create(data) {
      return API.request('/assessments', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    update(id, data) {
      return API.request(`/assessments/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    },
    delete(id) {
      return API.request(`/assessments/${id}`, { method: 'DELETE' });
    }
  },

  // Homework (MongoDB)
  homework: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.request(`/homework${query ? `?${query}` : ''}`, { method: 'GET' });
    },
    getById(id) {
      return API.request(`/homework/${id}`, { method: 'GET' });
    },
    create(data) {
      return API.request('/homework', {
        method: 'POST',
        body: JSON.stringify(data)
      });
    },
    update(id, data) {
      return API.request(`/homework/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data)
      });
    },
    delete(id) {
      return API.request(`/homework/${id}`, { method: 'DELETE' });
    }
  },

  // Dashboard Stats
  stats: {
    getDashboard() {
      return API.request('/stats', { method: 'GET' });
    }
  },

  // External APIs
  external: {
    getQuote() {
      return API.request('/external/quote', { method: 'GET' });
    },
    getStemFact() {
      return API.request('/external/stem-fact', { method: 'GET' });
    }
  },

  // JSON File Storage APIs (Demonstrable independently)
  json: {
    students: {
      getAll: () => API.request('/json/students', { method: 'GET' }),
      getById: (id) => API.request(`/json/students/${id}`, { method: 'GET' }),
      create: (data) => API.request('/json/students', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => API.request(`/json/students/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => API.request(`/json/students/${id}`, { method: 'DELETE' })
    },
    volunteers: {
      getAll: () => API.request('/json/volunteers', { method: 'GET' }),
      create: (data) => API.request('/json/volunteers', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => API.request(`/json/volunteers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => API.request(`/json/volunteers/${id}`, { method: 'DELETE' })
    },
    teaching: {
      getAll: () => API.request('/json/teaching-sessions', { method: 'GET' }),
      create: (data) => API.request('/json/teaching-sessions', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => API.request(`/json/teaching-sessions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => API.request(`/json/teaching-sessions/${id}`, { method: 'DELETE' })
    },
    assessments: {
      getAll: () => API.request('/json/assessments', { method: 'GET' }),
      create: (data) => API.request('/json/assessments', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => API.request(`/json/assessments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => API.request(`/json/assessments/${id}`, { method: 'DELETE' })
    },
    homework: {
      getAll: () => API.request('/json/homework', { method: 'GET' }),
      create: (data) => API.request('/json/homework', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => API.request(`/json/homework/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => API.request(`/json/homework/${id}`, { method: 'DELETE' })
    }
  }
};

window.API = API;
