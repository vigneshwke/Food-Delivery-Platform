/**
 * DeliveryPro – Smart Food Delivery & Logistics Management System
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 * Core State Engine, Sample Seed Data, Shell UI, Global Search, Notifications & Live Chat
 */

(function (window) {
  'use strict';

  const STORAGE_KEYS = {
    DATA: 'dp_platform_data_v1',
    THEME: 'dp_theme',
    USERS: 'dp_users_v1',
    SESSION: 'dp_current_user_v1'
  };

  function getAssetPrefix() {
    return window.location.pathname.includes('/pages/') ? '../' : '';
  }

  function getSeedData() {
    return {
      restaurants: [
        { id: 'RST-101', name: 'Kovai Kitchen', cuisine: 'Kongunadu South Indian', location: 'RS Puram, Coimbatore', contact: '+91 422 254 1122', rating: 4.8, hours: '07:00 AM - 10:30 PM', deliveryTime: '28 mins', status: 'Open', lat: 11.009, lng: 76.951, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-102', name: 'Chennai Spice House', cuisine: 'Chettinad & Biryani', location: 'T. Nagar, Chennai', contact: '+91 44 2815 4400', rating: 4.7, hours: '11:00 AM - 11:00 PM', deliveryTime: '32 mins', status: 'Open', lat: 13.041, lng: 80.234, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-103', name: 'Madurai Mess', cuisine: 'Traditional Madurai Non-Veg', location: 'Anna Nagar, Madurai', contact: '+91 452 253 8899', rating: 4.9, hours: '11:30 AM - 10:30 PM', deliveryTime: '25 mins', status: 'Open', lat: 9.925, lng: 78.119, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-104', name: 'Coimbatore Food Court', cuisine: 'Multi-Cuisine & Tiffin', location: 'Gandhipuram, Coimbatore', contact: '+91 422 249 7700', rating: 4.5, hours: '08:00 AM - 11:00 PM', deliveryTime: '30 mins', status: 'Open', lat: 11.018, lng: 76.968, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-105', name: 'Anjappar', cuisine: 'Authentic Chettinad', location: 'Adyar, Chennai', contact: '+91 44 2441 6677', rating: 4.6, hours: '11:00 AM - 11:30 PM', deliveryTime: '35 mins', status: 'Open', lat: 13.006, lng: 80.256, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-106', name: 'Salem Dosa Corner', cuisine: 'Vegetarian Tiffin & Dosas', location: 'Fairlands, Salem', contact: '+91 427 244 3311', rating: 4.7, hours: '06:30 AM - 10:00 PM', deliveryTime: '20 mins', status: 'Open', lat: 11.674, lng: 78.146, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-107', name: 'Kongu Flavours', cuisine: 'Kongunadu South Indian', location: 'Peelamedu, Coimbatore', contact: '+91 422 257 9011', rating: 4.6, hours: '11:00 AM - 10:30 PM', deliveryTime: '27 mins', status: 'Open', lat: 11.028, lng: 77.002, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80' },
        { id: 'RST-108', name: 'Tandoori Treats', cuisine: 'North Indian & Tandoor', location: 'Velachery, Chennai', contact: '+91 44 2243 9988', rating: 4.4, hours: '12:00 PM - 11:30 PM', deliveryTime: '38 mins', status: 'Closed', lat: 12.975, lng: 80.221, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80' }
      ],
      partners: [
        { id: 'DP-201', name: 'Karthikeyan S', phone: '+91 98422 11001', vehicleType: 'Electric Scooter', vehicleNumber: 'TN 38 EV 4521', deliveries: 412, rating: 4.9, status: 'On Delivery', lat: 11.012, lng: 76.958, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-202', name: 'Murugan R', phone: '+91 98422 11002', vehicleType: 'Motorcycle', vehicleNumber: 'TN 09 CK 8832', deliveries: 358, rating: 4.8, status: 'Available', lat: 13.035, lng: 80.241, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-203', name: 'Vigneshwari K', phone: '+91 98422 11003', vehicleType: 'Electric Scooter', vehicleNumber: 'TN 38 EV 1920', deliveries: 289, rating: 4.9, status: 'On Delivery', lat: 11.021, lng: 76.982, photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-204', name: 'Senthil Nathan', phone: '+91 98422 11004', vehicleType: 'Motorcycle', vehicleNumber: 'TN 58 AB 7710', deliveries: 510, rating: 4.7, status: 'Available', lat: 9.930, lng: 78.125, photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-205', name: 'Prakash Raj', phone: '+91 98422 11005', vehicleType: 'Scooter', vehicleNumber: 'TN 01 DX 5514', deliveries: 245, rating: 4.6, status: 'Break', lat: 13.012, lng: 80.250, photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-206', name: 'Aravindhan M', phone: '+91 98422 11006', vehicleType: 'Electric Scooter', vehicleNumber: 'TN 30 EV 6092', deliveries: 198, rating: 4.8, status: 'Available', lat: 11.668, lng: 78.140, photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-207', name: 'Deepa Lakshmi', phone: '+91 98422 11007', vehicleType: 'Scooter', vehicleNumber: 'TN 38 BL 3412', deliveries: 174, rating: 4.9, status: 'Available', lat: 11.015, lng: 76.972, photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80' },
        { id: 'DP-208', name: 'Rajesh Kumar', phone: '+91 98422 11008', vehicleType: 'Motorcycle', vehicleNumber: 'TN 07 ZZ 9021', deliveries: 320, rating: 4.5, status: 'Offline', lat: 12.980, lng: 80.228, photo: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=300&q=80' }
      ],
      customers: [
        { id: 'CUST-301', name: 'Anitha Krishnan', email: 'anitha.k@gmail.com', phone: '+91 98940 22101', address: '18 Race Course Rd, Coimbatore', regDate: '2026-01-12' },
        { id: 'CUST-302', name: 'Balaji Venkat', email: 'balaji.v@outlook.com', phone: '+91 98401 33402', address: '45 Habibullah Rd, T. Nagar, Chennai', regDate: '2026-02-05' },
        { id: 'CUST-303', name: 'Charulatha M', email: 'charu.m@gmail.com', phone: '+91 97900 44503', address: '12 KK Nagar, Madurai', regDate: '2026-02-19' },
        { id: 'CUST-304', name: 'Dinesh Babu', email: 'dinesh.b@yahoo.com', phone: '+91 99441 55604', address: '72 Avinashi Rd, Peelamedu, Coimbatore', regDate: '2026-03-08' },
        { id: 'CUST-305', name: 'Ezhil Arasan', email: 'ezhil.a@gmail.com', phone: '+91 94430 66705', address: '9 Besant Nagar, Chennai', regDate: '2026-04-14' },
        { id: 'CUST-306', name: 'Gayathri S', email: 'gayathri.s@gmail.com', phone: '+91 98421 77806', address: '28 Fairlands Main Rd, Salem', regDate: '2026-05-22' },
        { id: 'CUST-307', name: 'Harishankar P', email: 'hari.p@gmail.com', phone: '+91 97890 88907', address: '104 Sai Baba Colony, Coimbatore', regDate: '2026-06-11' },
        { id: 'CUST-308', name: 'Janani Devi', email: 'janani.d@gmail.com', phone: '+91 98409 99008', address: '55 Velachery Bypass Rd, Chennai', regDate: '2026-07-03' }
      ],
      orders: [
        { id: 'ORD-5001', customerId: 'CUST-301', customerName: 'Anitha Krishnan', restaurant: 'Kovai Kitchen', items: 'Kongu Mutton Biryani, Elaneer Payasam', qty: 2, amount: 640, paymentMethod: 'UPI', partnerId: 'DP-201', partnerName: 'Karthikeyan S', date: '2026-12-07', address: '18 Race Course Rd, Coimbatore', status: 'Out for Delivery', trackStep: 5, lat: 11.003, lng: 76.969 },
        { id: 'ORD-5002', customerId: 'CUST-302', customerName: 'Balaji Venkat', restaurant: 'Chennai Spice House', items: 'Chettinad Chicken Biryani, Chicken 65', qty: 3, amount: 890, paymentMethod: 'Credit Card', partnerId: 'DP-202', partnerName: 'Murugan R', date: '2026-12-07', address: '45 Habibullah Rd, T. Nagar, Chennai', status: 'Preparing', trackStep: 3, lat: 13.048, lng: 80.242 },
        { id: 'ORD-5003', customerId: 'CUST-303', customerName: 'Charulatha M', restaurant: 'Madurai Mess', items: 'Kari Dosa, Mutton Chukka, Jigarthanda', qty: 3, amount: 720, paymentMethod: 'UPI', partnerId: 'DP-204', partnerName: 'Senthil Nathan', date: '2026-12-07', address: '12 KK Nagar, Madurai', status: 'Delivered', trackStep: 6, lat: 9.936, lng: 78.141 },
        { id: 'ORD-5004', customerId: 'CUST-304', customerName: 'Dinesh Babu', restaurant: 'Kongu Flavours', items: 'Arisi Paruppu Sadam, Pepper Chicken', qty: 2, amount: 520, paymentMethod: 'Mobile Wallet', partnerId: 'DP-203', partnerName: 'Vigneshwari K', date: '2026-12-07', address: '72 Avinashi Rd, Peelamedu, Coimbatore', status: 'Out for Delivery', trackStep: 4, lat: 11.024, lng: 77.015 },
        { id: 'ORD-5005', customerId: 'CUST-305', customerName: 'Ezhil Arasan', restaurant: 'Anjappar', items: 'Chettinad Meals, Fish Fry', qty: 2, amount: 780, paymentMethod: 'Net Banking', partnerId: 'DP-205', partnerName: 'Prakash Raj', date: '2026-12-06', address: '9 Besant Nagar, Chennai', status: 'Delivered', trackStep: 6, lat: 13.000, lng: 80.266 },
        { id: 'ORD-5006', customerId: 'CUST-306', customerName: 'Gayathri S', restaurant: 'Salem Dosa Corner', items: 'Ghee Roast Dosa, Pongal, Filter Coffee', qty: 4, amount: 380, paymentMethod: 'Cash on Delivery', partnerId: 'DP-206', partnerName: 'Aravindhan M', date: '2026-12-07', address: '28 Fairlands Main Rd, Salem', status: 'Pending', trackStep: 1, lat: 11.678, lng: 78.152 },
        { id: 'ORD-5007', customerId: 'CUST-307', customerName: 'Harishankar P', restaurant: 'Coimbatore Food Court', items: 'Mini Tiffin Combo, Masala Chai', qty: 2, amount: 410, paymentMethod: 'UPI', partnerId: 'DP-207', partnerName: 'Deepa Lakshmi', date: '2026-12-06', address: '104 Sai Baba Colony, Coimbatore', status: 'Delivered', trackStep: 6, lat: 11.025, lng: 76.946 },
        { id: 'ORD-5008', customerId: 'CUST-308', customerName: 'Janani Devi', restaurant: 'Tandoori Treats', items: 'Paneer Tikka Masala, Garlic Naan', qty: 3, amount: 690, paymentMethod: 'Credit Card', partnerId: 'DP-208', partnerName: 'Rajesh Kumar', date: '2026-12-05', address: '55 Velachery Bypass Rd, Chennai', status: 'Cancelled', trackStep: 1, lat: 12.982, lng: 80.225 },
        { id: 'ORD-5009', customerId: 'CUST-301', customerName: 'Anitha Krishnan', restaurant: 'Coimbatore Food Court', items: 'Kothu Parotta, Salna', qty: 2, amount: 340, paymentMethod: 'UPI', partnerId: 'DP-201', partnerName: 'Karthikeyan S', date: '2026-12-04', address: '18 Race Course Rd, Coimbatore', status: 'Delivered', trackStep: 6, lat: 11.003, lng: 76.969 },
        { id: 'ORD-5010', customerId: 'CUST-302', customerName: 'Balaji Venkat', restaurant: 'Anjappar', items: 'Mutton Pepper Fry, Appam', qty: 2, amount: 650, paymentMethod: 'Mobile Wallet', partnerId: 'DP-202', partnerName: 'Murugan R', date: '2026-12-03', address: '45 Habibullah Rd, T. Nagar, Chennai', status: 'Delivered', trackStep: 6, lat: 13.048, lng: 80.242 }
      ],
      transactions: [
        { id: 'TXN-9001', orderId: 'ORD-5001', customer: 'Anitha Krishnan', method: 'UPI', amount: 640, date: '2026-12-07', status: 'Successful' },
        { id: 'TXN-9002', orderId: 'ORD-5002', customer: 'Balaji Venkat', method: 'Credit Card', amount: 890, date: '2026-12-07', status: 'Successful' },
        { id: 'TXN-9003', orderId: 'ORD-5003', customer: 'Charulatha M', method: 'UPI', amount: 720, date: '2026-12-07', status: 'Successful' },
        { id: 'TXN-9004', orderId: 'ORD-5004', customer: 'Dinesh Babu', method: 'Mobile Wallet', amount: 520, date: '2026-12-07', status: 'Successful' },
        { id: 'TXN-9005', orderId: 'ORD-5005', customer: 'Ezhil Arasan', method: 'Net Banking', amount: 780, date: '2026-12-06', status: 'Successful' },
        { id: 'TXN-9006', orderId: 'ORD-5006', customer: 'Gayathri S', method: 'Cash on Delivery', amount: 380, date: '2026-12-07', status: 'Pending' },
        { id: 'TXN-9007', orderId: 'ORD-5007', customer: 'Harishankar P', method: 'UPI', amount: 410, date: '2026-12-06', status: 'Successful' },
        { id: 'TXN-9008', orderId: 'ORD-5008', customer: 'Janani Devi', method: 'Credit Card', amount: 690, date: '2026-12-05', status: 'Refunded' },
        { id: 'TXN-9009', orderId: 'ORD-5009', customer: 'Anitha Krishnan', method: 'UPI', amount: 340, date: '2026-12-04', status: 'Successful' },
        { id: 'TXN-9010', orderId: 'ORD-5010', customer: 'Balaji Venkat', method: 'Mobile Wallet', amount: 650, date: '2026-12-03', status: 'Failed' }
      ],
      reviews: [
        { id: 'REV-1', type: 'Restaurant', target: 'Kovai Kitchen', customer: 'Anitha Krishnan', rating: 5, comment: 'Authentic Kongunadu flavors and piping hot delivery!', date: '2026-12-06' },
        { id: 'REV-2', type: 'Delivery Partner', target: 'Karthikeyan S', customer: 'Anitha Krishnan', rating: 5, comment: 'Very polite rider, arrived 5 minutes ahead of ETA.', date: '2026-12-06' },
        { id: 'REV-3', type: 'Restaurant', target: 'Madurai Mess', customer: 'Charulatha M', rating: 5, comment: 'Best Kari Dosa and Jigarthanda in Madurai!', date: '2026-12-07' },
        { id: 'REV-4', type: 'Restaurant', target: 'Chennai Spice House', customer: 'Balaji Venkat', rating: 4, comment: 'Great Chettinad biryani, generous portion size.', date: '2026-12-05' },
        { id: 'REV-5', type: 'Delivery Partner', target: 'Vigneshwari K', customer: 'Dinesh Babu', rating: 5, comment: 'Zero spill packaging and super smooth handover.', date: '2026-12-07' },
        { id: 'REV-6', type: 'Restaurant', target: 'Salem Dosa Corner', customer: 'Gayathri S', rating: 5, comment: 'Crispy ghee roast and fresh coconut chutney.', date: '2026-12-04' },
        { id: 'REV-7', type: 'Delivery Partner', target: 'Senthil Nathan', customer: 'Charulatha M', rating: 4, comment: 'Quick and courteous delivery.', date: '2026-12-07' },
        { id: 'REV-8', type: 'Restaurant', target: 'Tandoori Treats', customer: 'Janani Devi', rating: 3, comment: 'Food was tasty though delivery took slightly longer during peak rain.', date: '2026-12-03' }
      ],
      activities: [
        { text: 'Order ORD-5001 dispatched via Karthikeyan S (Kovai Kitchen)', time: '5 mins ago', icon: 'fa-motorcycle' },
        { text: 'Payment TXN-9003 (₹720 via UPI) settled for ORD-5003', time: '22 mins ago', icon: 'fa-indian-rupee-sign' },
        { text: 'Madurai Mess rated 5★ by Charulatha M', time: '1 hour ago', icon: 'fa-star' },
        { text: 'New order ORD-5006 placed at Salem Dosa Corner', time: '2 hours ago', icon: 'fa-bag-shopping' }
      ],
      notifications: [
        { id: 1, title: 'Live Dispatch Active', body: 'ORD-5001 is Out for Delivery in Coimbatore.', time: '5m ago', read: false },
        { id: 2, title: 'Pending Order Alert', body: 'ORD-5006 at Salem Dosa Corner awaits kitchen confirmation.', time: '18m ago', read: false },
        { id: 3, title: 'Simulated Email Sent', body: 'Daily summary dispatched to admin@deliverypro.in', time: '1h ago', read: true }
      ]
    };
  }

  function getData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DATA);
      if (!raw) {
        const seed = getSeedData();
        localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (e) {
      return getSeedData();
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(data));
    } catch (e) {
      console.warn('Could not persist state:', e);
    }
  }

  function resetDemoData() {
    const seed = getSeedData();
    saveData(seed);
    showToast('Demo dataset restored to initial state!', 'success');
    setTimeout(() => window.location.reload(), 500);
  }

  function logActivity(text, icon = 'fa-bolt') {
    const data = getData();
    data.activities.unshift({ text, time: 'Just now', icon });
    data.activities = data.activities.slice(0, 12);
    saveData(data);
  }

  function pushNotification(title, body, simulateEmail = false) {
    const data = getData();
    data.notifications.unshift({ id: Date.now(), title, body, time: 'Just now', read: false });
    if (simulateEmail) {
      data.notifications.unshift({
        id: Date.now() + 1,
        title: 'Simulated Email Notification',
        body: `Email alert queued: "${title} — ${body}"`,
        time: 'Just now',
        read: false
      });
    }
    data.notifications = data.notifications.slice(0, 15);
    saveData(data);
    renderNotificationBadge();
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function statusBadge(status) {
    const map = {
      Delivered: 'badge-success',
      Successful: 'badge-success',
      Open: 'badge-success',
      Available: 'badge-success',
      Preparing: 'badge-warning',
      Pending: 'badge-warning',
      Break: 'badge-warning',
      'Out for Delivery': 'badge-info',
      'On Delivery': 'badge-info',
      Refunded: 'badge-orange',
      Cancelled: 'badge-danger',
      Failed: 'badge-danger',
      Closed: 'badge-danger',
      Offline: 'badge-neutral'
    };
    const cls = map[status] || 'badge-neutral';
    return `<span class="badge ${cls}">${escapeHtml(status)}</span>`;
  }

  function showToast(message, type = 'info') {
    let container = document.getElementById('dpToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'dpToastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = { success: 'fa-circle-check', error: 'fa-circle-exclamation', warning: 'fa-triangle-exclamation', info: 'fa-bell' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${icons[type] || 'fa-bell'}"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  /* Theme Management */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.querySelectorAll('[data-dp-theme-toggle] i').forEach((ic) => {
      ic.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    applyTheme(saved);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-dp-theme-toggle]')) {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        showToast(next === 'dark' ? 'Dark Mode Activated' : 'Light Mode Activated', 'info');
      }
    });
  }

  /* Navigation Permissions & Sidebar Shell */
  const NAV_ITEMS = [
    { key: 'dashboard', label: 'Dashboard', href: 'dashboard.html', icon: 'fa-chart-pie', roles: ['Admin', 'Restaurant Manager', 'Delivery Partner', 'Customer'] },
    { key: 'orders', label: 'Order Management', href: 'orders.html', icon: 'fa-box-open', roles: ['Admin', 'Restaurant Manager', 'Delivery Partner', 'Customer'] },
    { key: 'restaurants', label: 'Restaurants', href: 'restaurants.html', icon: 'fa-store', roles: ['Admin', 'Restaurant Manager', 'Customer'] },
    { key: 'delivery', label: 'Delivery Partners', href: 'delivery-partners.html', icon: 'fa-motorcycle', roles: ['Admin', 'Restaurant Manager'] },
    { key: 'tracking', label: 'Live Order Tracking', href: 'tracking.html', icon: 'fa-location-crosshairs', roles: ['Admin', 'Restaurant Manager', 'Delivery Partner', 'Customer'] },
    { key: 'routes', label: 'Route Optimization', href: 'routes.html', icon: 'fa-route', roles: ['Admin', 'Delivery Partner'] },
    { key: 'payments', label: 'Payments & Refunds', href: 'payments.html', icon: 'fa-credit-card', roles: ['Admin', 'Customer'] },
    { key: 'customers', label: 'Customers', href: 'customers.html', icon: 'fa-users', roles: ['Admin', 'Restaurant Manager'] },
    { key: 'reviews', label: 'Reviews & Ratings', href: 'reviews.html', icon: 'fa-star', roles: ['Admin', 'Restaurant Manager', 'Delivery Partner', 'Customer'] },
    { key: 'reports', label: 'Reports & Analytics', href: 'reports.html', icon: 'fa-file-chart-column', roles: ['Admin', 'Restaurant Manager'] }
  ];

  function renderNotificationBadge() {
    const dot = document.getElementById('notifCountBadge');
    const list = document.getElementById('notifListBody');
    if (!dot || !list) return;
    const data = getData();
    const unread = data.notifications.filter((n) => !n.read).length;
    dot.textContent = unread;
    dot.style.display = unread > 0 ? 'grid' : 'none';

    list.innerHTML = data.notifications.slice(0, 6).map((n) => `
      <div style="padding:10px 14px;border-bottom:1px solid var(--border);background:${n.read ? 'transparent' : 'var(--primary-soft)'};">
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;">
          <strong>${escapeHtml(n.title)}</strong>
          <span class="text-muted">${escapeHtml(n.time)}</span>
        </div>
        <p style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;">${escapeHtml(n.body)}</p>
      </div>
    `).join('');
  }

  function initShell() {
    const sidebar = document.getElementById('dpSidebar');
    const topbar = document.getElementById('dpTopbar');
    if (!sidebar || !topbar) return;

    const activeKey = document.body.getAttribute('data-page') || 'dashboard';
    const user = window.DeliveryAuth ? window.DeliveryAuth.getCurrentUser() : { fullName: 'Vikram Admin', role: 'Admin', email: 'admin@deliverypro.in' };
    const role = user.role || 'Admin';
    const prefix = getAssetPrefix();

    sidebar.innerHTML = `
      <div class="sidebar-header">
        <a href="${prefix}index.html" class="brand-mark">
          <img src="${prefix}assets/icons/logo.svg" alt="DeliveryPro">
          <div>Delivery<span>Pro</span></div>
        </a>
        <button type="button" class="sidebar-close" id="sidebarCloseBtn" aria-label="Close Sidebar"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="sidebar-role-pill">
        <span><i class="fa-solid fa-user-shield text-primary"></i> <strong>${escapeHtml(role)}</strong></span>
        <a href="${prefix}login.html" style="color:var(--primary-light);text-decoration:underline;">Switch</a>
      </div>
      <nav class="sidebar-nav" aria-label="Dashboard Modules">
        <div class="sidebar-section-label">Operations & Logistics</div>
        ${NAV_ITEMS.map((item) => {
          const allowed = item.roles.includes(role);
          return `
            <a href="${item.href}" class="sidebar-link ${activeKey === item.key ? 'active' : ''} ${allowed ? '' : 'restricted'}" title="${allowed ? item.label : `Restricted for ${role} (Preview enabled)`}">
              <i class="fa-solid ${item.icon}"></i>
              <span>${item.label}</span>
            </a>
          `;
        }).join('')}
      </nav>
      <div class="sidebar-footer">
        <div>Data Alcott Systems • WD-RES-005</div>
        <div style="margin-top:4px;"><a href="${prefix}index.html" style="color:var(--primary-light);"><i class="fa-solid fa-arrow-left"></i> Back to Home</a></div>
      </div>
    `;

    const initials = (user.fullName || 'DP').split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase();

    topbar.innerHTML = `
      <div class="topbar-left">
        <button type="button" class="sidebar-toggle" id="sidebarOpenBtn" aria-label="Open Menu"><i class="fa-solid fa-bars"></i></button>
        <div class="global-search-wrap">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="globalSearchInput" class="global-search-input" placeholder="Search orders, restaurants, partners, customers...">
          <div class="global-search-results" id="globalSearchResults"></div>
        </div>
      </div>
      <div class="topbar-right">
        <button type="button" class="topbar-btn" data-dp-theme-toggle title="Toggle Dark Mode" aria-label="Toggle Dark Mode">
          <i class="fa-solid fa-moon"></i>
        </button>

        <div style="position:relative;">
          <button type="button" class="topbar-btn" id="notifBellBtn" title="Notification Center" aria-label="Notifications">
            <i class="fa-regular fa-bell"></i>
            <span class="notif-dot" id="notifCountBadge">0</span>
          </button>
          <div class="dropdown-panel" id="notifDropdown">
            <div style="padding:12px 14px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
              <strong>Notification Center</strong>
              <button type="button" id="markAllReadBtn" class="btn btn-ghost btn-sm" style="padding:3px 8px;font-size:0.74rem;">Mark Read</button>
            </div>
            <div id="notifListBody" style="max-height:260px;overflow-y:auto;"></div>
          </div>
        </div>

        <div style="position:relative;">
          <button type="button" class="user-chip" id="userMenuBtn">
            <span class="user-avatar-circle">${escapeHtml(initials)}</span>
            <span class="user-chip-name" style="font-size:0.86rem;font-weight:600;">${escapeHtml(user.fullName)}</span>
            <i class="fa-solid fa-chevron-down" style="font-size:0.7rem;"></i>
          </button>
          <div class="dropdown-panel" id="userMenuDropdown" style="width:220px;">
            <div style="padding:12px 14px;border-bottom:1px solid var(--border);">
              <strong style="font-size:0.88rem;">${escapeHtml(user.fullName)}</strong>
              <div class="text-muted" style="font-size:0.76rem;">${escapeHtml(role)} • ${escapeHtml(user.email)}</div>
            </div>
            <button type="button" id="openSettingsModalBtn" class="search-hit" style="width:100%;border:none;background:none;cursor:pointer;color:var(--text-main);">
              <span><i class="fa-solid fa-gear text-primary"></i> Profile Settings</span>
            </button>
            <button type="button" id="resetDemoBtn" class="search-hit" style="width:100%;border:none;background:none;cursor:pointer;color:var(--text-main);">
              <span><i class="fa-solid fa-rotate-left text-warning"></i> Reset Demo Data</span>
            </button>
            <button type="button" id="dpLogoutBtn" class="search-hit" style="width:100%;border:none;background:none;cursor:pointer;color:var(--danger);">
              <span><i class="fa-solid fa-right-from-bracket"></i> Logout</span>
            </button>
          </div>
        </div>
      </div>
    `;

    // Profile Settings Modal & Floating Live Chat Support Widget
    injectGlobalWidgets(user);

    // Sidebar Mobile Toggles
    document.getElementById('sidebarOpenBtn').addEventListener('click', () => sidebar.classList.add('open'));
    document.getElementById('sidebarCloseBtn').addEventListener('click', () => sidebar.classList.remove('open'));

    // Notification Dropdown
    const notifBtn = document.getElementById('notifBellBtn');
    const notifPanel = document.getElementById('notifDropdown');
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPanel.classList.toggle('open');
      document.getElementById('userMenuDropdown').classList.remove('open');
    });
    document.getElementById('markAllReadBtn').addEventListener('click', () => {
      const d = getData();
      d.notifications.forEach((n) => (n.read = true));
      saveData(d);
      renderNotificationBadge();
      showToast('All notifications marked as read.', 'info');
    });

    // User Menu Dropdown
    const userBtn = document.getElementById('userMenuBtn');
    const userPanel = document.getElementById('userMenuDropdown');
    userBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userPanel.classList.toggle('open');
      notifPanel.classList.remove('open');
    });
    document.addEventListener('click', () => {
      notifPanel.classList.remove('open');
      userPanel.classList.remove('open');
      const gsr = document.getElementById('globalSearchResults');
      if (gsr) gsr.classList.remove('open');
    });

    document.getElementById('dpLogoutBtn').addEventListener('click', () => {
      if (window.DeliveryAuth) window.DeliveryAuth.logout();
    });
    document.getElementById('resetDemoBtn').addEventListener('click', resetDemoData);
    document.getElementById('openSettingsModalBtn').addEventListener('click', () => openModal('dpProfileSettingsModal'));

    // Global Search
    initGlobalSearch();
    renderNotificationBadge();
    applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || 'light');
  }

  function initGlobalSearch() {
    const input = document.getElementById('globalSearchInput');
    const box = document.getElementById('globalSearchResults');
    if (!input || !box) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        box.classList.remove('open');
        return;
      }
      const d = getData();
      const hits = [];
      d.orders.filter((o) => o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.restaurant.toLowerCase().includes(q))
        .slice(0, 3).forEach((o) => hits.push({ label: `${o.id} • ${o.customerName}`, tag: 'Order', href: `orders.html` }));
      d.restaurants.filter((r) => r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q))
        .slice(0, 3).forEach((r) => hits.push({ label: `${r.name} • ${r.location}`, tag: 'Restaurant', href: `restaurants.html` }));
      d.partners.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
        .slice(0, 2).forEach((p) => hits.push({ label: `${p.name} (${p.status})`, tag: 'Partner', href: `delivery-partners.html` }));
      d.customers.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
        .slice(0, 2).forEach((c) => hits.push({ label: `${c.name}`, tag: 'Customer', href: `customers.html` }));

      box.innerHTML = hits.length
        ? hits.map((h) => `<a href="${h.href}" class="search-hit"><span>${escapeHtml(h.label)}</span><span class="badge badge-orange">${h.tag}</span></a>`).join('')
        : `<div class="search-hit text-muted">No matches found for "${escapeHtml(q)}"</div>`;
      box.classList.add('open');
    });
  }

  function injectGlobalWidgets(user) {
    if (document.getElementById('dpSupportChatFab')) return;

    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <!-- Profile Settings Modal -->
      <div class="modal-backdrop" id="dpProfileSettingsModal">
        <div class="modal-box">
          <div class="modal-header">
            <h3><i class="fa-solid fa-user-gear text-primary"></i> Profile Settings</h3>
            <button type="button" class="modal-close" onclick="window.DeliveryApp.closeModal('dpProfileSettingsModal')"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <form id="dpProfileSettingsForm">
            <div class="form-group mb-2">
              <label for="psFullName">Display Name</label>
              <input type="text" id="psFullName" class="form-control" value="${escapeHtml(user.fullName || '')}" required>
            </div>
            <div class="form-group mb-2">
              <label for="psEmail">Email</label>
              <input type="email" id="psEmail" class="form-control" value="${escapeHtml(user.email || '')}" required>
            </div>
            <div class="form-group mb-3">
              <label for="psRole">Active Workspace Role</label>
              <select id="psRole" class="form-control">
                <option value="Admin" ${user.role === 'Admin' ? 'selected' : ''}>Admin</option>
                <option value="Restaurant Manager" ${user.role === 'Restaurant Manager' ? 'selected' : ''}>Restaurant Manager</option>
                <option value="Delivery Partner" ${user.role === 'Delivery Partner' ? 'selected' : ''}>Delivery Partner</option>
                <option value="Customer" ${user.role === 'Customer' ? 'selected' : ''}>Customer</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Save & Reload Workspace</button>
          </form>
        </div>
      </div>

      <!-- Live Support Chat FAB -->
      <div class="chat-fab no-print" id="dpSupportChatFab">
        <button type="button" class="chat-fab-btn" id="openSupportChatBtn" title="Live Logistics Support" aria-label="Live Support Chat">
          <i class="fa-solid fa-headset"></i>
        </button>
      </div>
      <div class="support-chat-box no-print" id="supportChatBox">
        <div class="support-chat-head">
          <strong><i class="fa-solid fa-headset"></i> DeliveryPro Support</strong>
          <button type="button" id="closeSupportChatBtn" style="background:none;border:none;color:#fff;cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="support-chat-body" id="supportChatBody">
          <div class="support-msg bot">Hello! Need help dispatching an order, checking a route, or simulating a refund?</div>
        </div>
        <form id="supportChatForm" style="display:flex;gap:6px;padding:10px;border-top:1px solid var(--border);background:var(--surface);">
          <input type="text" id="supportChatInput" class="form-control" placeholder="Ask dispatch support..." style="padding:7px 10px;font-size:0.84rem;" required>
          <button type="submit" class="btn btn-primary btn-sm"><i class="fa-solid fa-paper-plane"></i></button>
        </form>
      </div>
    `;
    document.body.appendChild(wrap);

    document.getElementById('dpProfileSettingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        ...user,
        fullName: document.getElementById('psFullName').value.trim(),
        email: document.getElementById('psEmail').value.trim(),
        role: document.getElementById('psRole').value
      };
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(updated));
      showToast('Profile settings saved!', 'success');
      setTimeout(() => window.location.reload(), 450);
    });

    const chatBox = document.getElementById('supportChatBox');
    document.getElementById('openSupportChatBtn').addEventListener('click', () => chatBox.classList.toggle('open'));
    document.getElementById('closeSupportChatBtn').addEventListener('click', () => chatBox.classList.remove('open'));
    document.getElementById('supportChatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('supportChatInput');
      const body = document.getElementById('supportChatBody');
      const txt = inp.value.trim();
      if (!txt) return;
      body.innerHTML += `<div class="support-msg user">${escapeHtml(txt)}</div>`;
      inp.value = '';
      body.scrollTop = body.scrollHeight;
      setTimeout(() => {
        body.innerHTML += `<div class="support-msg bot">Dispatch Desk received: "${escapeHtml(txt)}". Live telemetry & order updates are synced!</div>`;
        body.scrollTop = body.scrollHeight;
      }, 600);
    });
  }

  function initLoader() {
    const loader = document.getElementById('dpLoader');
    if (loader) {
      setTimeout(() => loader.classList.add('done'), 200);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initShell();
    initLoader();

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeBtn.closest('.modal-backdrop').classList.remove('open');
      }
    });
  });

  window.DeliveryApp = {
    STORAGE_KEYS,
    getAssetPrefix,
    getData,
    saveData,
    resetDemoData,
    logActivity,
    pushNotification,
    escapeHtml,
    formatINR,
    statusBadge,
    showToast,
    openModal,
    closeModal,
    renderNotificationBadge
  };
})(window);
