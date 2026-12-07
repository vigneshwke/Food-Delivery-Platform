/**
 * DeliveryPro – Admin Dashboard KPIs, Chart.js Analytics & Live Tables
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function renderDashboard() {
    if (!document.getElementById('dashKpiGrid') || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const d = app.getData();
    const esc = app.escapeHtml;

    const totalOrders = d.orders.length;
    const totalRevenue = d.orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + Number(o.amount), 0);
    const activeDeliveries = d.orders.filter((o) => ['Pending', 'Preparing', 'Out for Delivery'].includes(o.status)).length;
    const totalRestaurants = d.restaurants.length;
    const totalCustomers = d.customers.length;
    const availablePartners = d.partners.filter((p) => p.status === 'Available').length;

    document.getElementById('kpiTotalOrders').textContent = totalOrders;
    document.getElementById('kpiTotalRevenue').textContent = app.formatINR(totalRevenue);
    document.getElementById('kpiActiveDeliveries').textContent = activeDeliveries;
    document.getElementById('kpiTotalRestaurants').textContent = totalRestaurants;
    document.getElementById('kpiTotalCustomers').textContent = totalCustomers;
    document.getElementById('kpiAvailablePartners').textContent = availablePartners;

    // Recent Orders Table
    const recentBody = document.getElementById('dashRecentOrdersBody');
    recentBody.innerHTML = d.orders.slice(0, 6).map((o) => `
      <tr>
        <td><strong>${esc(o.id)}</strong></td>
        <td>${esc(o.customerName)}</td>
        <td>${esc(o.restaurant)}</td>
        <td>${app.formatINR(o.amount)}</td>
        <td>${app.statusBadge(o.status)}</td>
        <td><a href="tracking.html?order=${esc(o.id)}" class="btn btn-ghost btn-sm"><i class="fa-solid fa-location-crosshairs"></i> Track</a></td>
      </tr>
    `).join('');

    // Top Performing Restaurants (calculated from orders + ratings)
    const restRevenue = {};
    d.orders.forEach((o) => {
      if (o.status !== 'Cancelled') {
        restRevenue[o.restaurant] = (restRevenue[o.restaurant] || 0) + Number(o.amount);
      }
    });
    const topRest = [...d.restaurants].sort((a, b) => (restRevenue[b.name] || 0) - (restRevenue[a.name] || 0)).slice(0, 5);
    document.getElementById('dashTopRestaurants').innerHTML = topRest.map((r) => `
      <div class="timeline-item" style="justify-content:space-between;align-items:center;">
        <div>
          <strong>${esc(r.name)}</strong>
          <div class="text-muted" style="font-size:0.8rem;">${esc(r.cuisine)} • ★ ${r.rating}</div>
        </div>
        <div style="text-align:right;">
          <strong class="text-primary">${app.formatINR(restRevenue[r.name] || 0)}</strong>
          <div>${app.statusBadge(r.status)}</div>
        </div>
      </div>
    `).join('');

    // Delivery Partner Performance
    const topPartners = [...d.partners].sort((a, b) => b.deliveries - a.deliveries).slice(0, 5);
    document.getElementById('dashPartnerPerf').innerHTML = topPartners.map((p) => `
      <div class="timeline-item" style="justify-content:space-between;align-items:center;">
        <div>
          <strong>${esc(p.name)}</strong>
          <div class="text-muted" style="font-size:0.8rem;">${p.deliveries} deliveries • ★ ${p.rating}</div>
        </div>
        ${app.statusBadge(p.status)}
      </div>
    `).join('');

    // Recent Activities
    document.getElementById('dashActivities').innerHTML = d.activities.slice(0, 6).map((a) => `
      <div class="timeline-item">
        <div class="timeline-icon"><i class="fa-solid ${esc(a.icon || 'fa-bolt')}"></i></div>
        <div>
          <div style="font-size:0.86rem;">${esc(a.text)}</div>
          <span class="text-muted" style="font-size:0.76rem;">${esc(a.time)}</span>
        </div>
      </div>
    `).join('');

    renderDashboardCharts(d);
  }

  function renderDashboardCharts(d) {
    if (typeof window.Chart === 'undefined') return;

    // 1. Daily Revenue Chart
    const revCtx = document.getElementById('dailyRevenueChart');
    if (revCtx) {
      const dates = ['Dec 01', 'Dec 02', 'Dec 03', 'Dec 04', 'Dec 05', 'Dec 06', 'Dec 07'];
      const todayTotal = d.orders.filter((o) => o.date === '2026-12-07' && o.status !== 'Cancelled').reduce((s, o) => s + Number(o.amount), 0);
      const revValues = [4200, 5150, 4800, 6100, 5400, 7250, Math.max(todayTotal, 2770)];
      new window.Chart(revCtx, {
        type: 'line',
        data: {
          labels: dates,
          datasets: [{
            label: 'Daily Revenue (₹)',
            data: revValues,
            borderColor: '#F97316',
            backgroundColor: 'rgba(249, 115, 22, 0.16)',
            fill: true,
            tension: 0.36,
            borderWidth: 3
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
    }

    // 2. Order Status Distribution (live from orders!)
    const statusCtx = document.getElementById('orderStatusChart');
    if (statusCtx) {
      const statuses = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
      const counts = statuses.map((s) => d.orders.filter((o) => o.status === s).length);
      new window.Chart(statusCtx, {
        type: 'doughnut',
        data: {
          labels: statuses,
          datasets: [{
            data: counts,
            backgroundColor: ['#F59E0B', '#FB923C', '#3B82F6', '#22C55E', '#EF4444']
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
      });
    }

    // 3. Weekly Order Statistics
    const weekCtx = document.getElementById('weeklyOrdersChart');
    if (weekCtx) {
      new window.Chart(weekCtx, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Orders Completed',
            data: [38, 44, 41, 53, 68, 82, d.orders.length + 54],
            backgroundColor: '#1A1A2E',
            hoverBackgroundColor: '#F97316',
            borderRadius: 6
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', renderDashboard);
})(window);
