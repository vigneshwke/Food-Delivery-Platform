/**
 * DeliveryPro – Authentication, Demo Roles & Role-Based Navigation
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  const DEFAULT_USERS = [
    { id: 'USR-1', fullName: 'Vikram Narayanan', email: 'admin@deliverypro.in', password: 'Password@123', role: 'Admin' },
    { id: 'USR-2', fullName: 'Meenakshi Sundaram', email: 'manager@kovaikitchen.in', password: 'Password@123', role: 'Restaurant Manager' },
    { id: 'USR-3', fullName: 'Karthikeyan S', email: 'rider@deliverypro.in', password: 'Password@123', role: 'Delivery Partner' },
    { id: 'USR-4', fullName: 'Anitha Krishnan', email: 'anitha@gmail.com', password: 'Password@123', role: 'Customer' }
  ];

  function seedUsers() {
    try {
      const raw = localStorage.getItem('dp_users_v1');
      if (!raw) {
        localStorage.setItem('dp_users_v1', JSON.stringify(DEFAULT_USERS));
      }
    } catch (e) {
      console.warn(e);
    }
  }

  function getUsers() {
    seedUsers();
    try {
      return JSON.parse(localStorage.getItem('dp_users_v1')) || DEFAULT_USERS;
    } catch (e) {
      return DEFAULT_USERS;
    }
  }

  function getCurrentUser() {
    try {
      const raw = localStorage.getItem('dp_current_user_v1');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    // Default session fallback for seamless dashboard preview
    return DEFAULT_USERS[0];
  }

  function getLandingRouteByRole(role) {
    const inPages = window.location.pathname.includes('/pages/');
    const prefix = inPages ? '' : 'pages/';
    if (role === 'Delivery Partner') return `${prefix}delivery-partners.html`;
    if (role === 'Restaurant Manager') return `${prefix}restaurants.html`;
    if (role === 'Customer') return `${prefix}tracking.html`;
    return `${prefix}dashboard.html`;
  }

  function loginWithDemoRole(role) {
    const users = getUsers();
    const match = users.find((u) => u.role === role) || DEFAULT_USERS[0];
    localStorage.setItem('dp_current_user_v1', JSON.stringify(match));
    if (window.DeliveryApp) {
      window.DeliveryApp.showToast(`Signed in as ${match.fullName} (${match.role})`, 'success');
    }
    setTimeout(() => {
      window.location.href = getLandingRouteByRole(match.role);
    }, 500);
  }

  function logout() {
    localStorage.removeItem('dp_current_user_v1');
    const inPages = window.location.pathname.includes('/pages/');
    window.location.href = inPages ? '../login.html' : 'login.html';
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('data-toggle-password'));
        if (!input) return;
        const isPwd = input.type === 'password';
        input.type = isPwd ? 'text' : 'password';
        btn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
      });
    });
  }

  function initLoginForm() {
    const form = document.getElementById('dpLoginForm');
    if (!form) return;

    document.querySelectorAll('[data-demo-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const role = btn.getAttribute('data-demo-role');
        const user = getUsers().find((u) => u.role === role);
        if (user) {
          document.getElementById('dpLoginEmail').value = user.email;
          document.getElementById('dpLoginPassword').value = user.password;
          window.DeliveryApp.showToast(`Filled ${role} credentials! Click Sign In or wait...`, 'info');
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('dpLoginEmail').value.trim().toLowerCase();
      const pwd = document.getElementById('dpLoginPassword').value;
      const err = document.getElementById('dpLoginErr');

      if (!email || !pwd) {
        err.textContent = 'Please enter email and password.';
        return;
      }

      const user = getUsers().find((u) => u.email.toLowerCase() === email && u.password === pwd);
      if (!user) {
        err.textContent = 'Invalid email or password. Try one of the Demo Role buttons.';
        return;
      }

      err.textContent = '';
      localStorage.setItem('dp_current_user_v1', JSON.stringify(user));
      window.DeliveryApp.showToast(`Welcome back, ${user.fullName}!`, 'success');
      setTimeout(() => {
        window.location.href = getLandingRouteByRole(user.role);
      }, 550);
    });
  }

  function initRegisterForm() {
    const form = document.getElementById('dpRegisterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('dpRegName').value.trim();
      const email = document.getElementById('dpRegEmail').value.trim().toLowerCase();
      const role = document.getElementById('dpRegRole').value;
      const pwd = document.getElementById('dpRegPassword').value;
      const err = document.getElementById('dpRegErr');

      if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || pwd.length < 6) {
        err.textContent = 'Please provide a valid name, email, and password (min 6 chars).';
        return;
      }

      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        err.textContent = 'An account with this email already exists.';
        return;
      }

      const newUser = { id: 'USR-' + Date.now(), fullName, email, password: pwd, role };
      users.push(newUser);
      localStorage.setItem('dp_users_v1', JSON.stringify(users));
      localStorage.setItem('dp_current_user_v1', JSON.stringify(newUser));
      window.DeliveryApp.showToast(`Account created as ${role}!`, 'success');
      setTimeout(() => {
        window.location.href = getLandingRouteByRole(role);
      }, 600);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    seedUsers();
    initPasswordToggles();
    initLoginForm();
    initRegisterForm();
  });

  window.DeliveryAuth = {
    getCurrentUser,
    loginWithDemoRole,
    logout
  };
})(window);
