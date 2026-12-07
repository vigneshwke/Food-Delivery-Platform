/**
 * DeliveryPro – Reports & Analytics (Charts, Date Filter, CSV & PDF Export)
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function initReportsPage() {
    if (!document.getElementById('reportsRoot') || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const fromEl = document.getElementById('repFromDate');
    const toEl = document.getElementById('repToDate');

    function getFilteredOrders() {
      const d = app.getData();
      const from = fromEl.value;
      const to = toEl.value;
      return d.orders.filter((o) => {
        if (from && o.date < from) return false;
        if (to && o.date > to) return false;
        return true;
      });
    }

    function renderReports() {
      const d = app.getData();
      const orders = getFilteredOrders();
      const revenue = orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.amount), 0);
      const delivered = orders.filter((o) => o.status === 'Delivered').length;

      document.getElementById('repOrdersCount').textContent = orders.length;
      document.getElementById('repRevenueSum').textContent = app.formatINR(revenue);
      document.getElementById('repDeliveredCount').textContent = delivered;
      document.getElementById('repCustomersCount').textContent = d.customers.length;

      // Restaurant Performance Table
      const restPerfBody = document.getElementById('repRestPerfBody');
      restPerfBody.innerHTML = d.restaurants.map((r) => {
        const rOrders = orders.filter((o) => o.restaurant === r.name && o.status !== 'Cancelled');
        const rRev = rOrders.reduce((s, o) => s + Number(o.amount), 0);
        return `<tr><td><strong>${esc(r.name)}</strong></td><td>${esc(r.cuisine)}</td><td>${rOrders.length}</td><td>${app.formatINR(rRev)}</td><td>★ ${r.rating}</td></tr>`;
      }).join('');

      // Partner Performance Table
      const partPerfBody = document.getElementById('repPartnerPerfBody');
      partPerfBody.innerHTML = d.partners.map((p) => {
        const pOrders = orders.filter((o) => o.partnerName === p.name);
        return `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.vehicleType)}</td><td>${pOrders.length}</td><td>${p.deliveries}</td><td>★ ${p.rating}</td></tr>`;
      }).join('');

      renderReportCharts(d, orders);
    }

    let revChart = null;
    let payChart = null;

    function renderReportCharts(d, orders) {
      if (typeof window.Chart === 'undefined') return;

      const revCanvas = document.getElementById('repMonthlyRevenueChart');
      if (revCanvas) {
        if (revChart) revChart.destroy();
        const curMonth = orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.amount), 0);
        revChart = new window.Chart(revCanvas, {
          type: 'bar',
          data: {
            labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
              { label: 'Monthly Revenue (₹)', data: [42000, 48500, 53200, 61000, 68900, Math.max(curMonth, 5230)], backgroundColor: '#F97316', borderRadius: 6 },
              { label: 'Customer Signups', data: [45, 58, 64, 79, 95, d.customers.length * 14], backgroundColor: '#1A1A2E', borderRadius: 6 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }

      const payCanvas = document.getElementById('repPaymentChart');
      if (payCanvas) {
        if (payChart) payChart.destroy();
        const methods = ['UPI', 'Credit Card', 'Cash on Delivery', 'Net Banking', 'Mobile Wallet'];
        const totals = methods.map((m) => d.transactions.filter((t) => t.method === m).reduce((s, t) => s + Number(t.amount), 0));
        payChart = new window.Chart(payCanvas, {
          type: 'pie',
          data: {
            labels: methods,
            datasets: [{ data: totals, backgroundColor: ['#F97316', '#3B82F6', '#22C55E', '#1A1A2E', '#F59E0B'] }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
        });
      }
    }

    // Export CSV
    document.getElementById('exportCsvBtn').addEventListener('click', () => {
      const orders = getFilteredOrders();
      const headers = ['Order ID', 'Customer', 'Restaurant', 'Items', 'Qty', 'Amount', 'Payment Method', 'Partner', 'Date', 'Status'];
      const rows = orders.map((o) => [o.id, o.customerName, o.restaurant, o.items, o.qty, o.amount, o.paymentMethod, o.partnerName, o.date, o.status]
        .map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','));
      const csv = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DeliveryPro_Report_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      app.showToast('CSV report downloaded!', 'success');
    });

    // Generate Downloadable PDF Report
    document.getElementById('exportPdfBtn').addEventListener('click', () => {
      const orders = getFilteredOrders();
      const revenue = orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.amount), 0);

      if (window.jspdf && window.jspdf.jsPDF) {
        const doc = new window.jspdf.jsPDF();
        doc.setFontSize(18);
        doc.text('DeliveryPro - Logistics & Revenue Report', 14, 20);
        doc.setFontSize(11);
        doc.text(`Company: Data Alcott Systems | Task ID: WD-RES-005`, 14, 28);
        doc.text(`Generated: ${new Date().toLocaleDateString()} | Total Orders: ${orders.length} | Revenue: INR ${revenue}`, 14, 35);
        let y = 48;
        doc.setFontSize(10);
        orders.slice(0, 22).forEach((o) => {
          doc.text(`${o.id} | ${o.customerName} | ${o.restaurant} | INR ${o.amount} | ${o.status}`, 14, y);
          y += 7;
        });
        doc.save(`DeliveryPro_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
        app.showToast('PDF report downloaded!', 'success');
      } else {
        app.showToast('Opening print-to-PDF view...', 'info');
        window.print();
      }
    });

    document.getElementById('applyReportFilterBtn').addEventListener('click', () => {
      renderReports();
      app.showToast('Report date filters applied!', 'info');
    });

    renderReports();
  }

  document.addEventListener('DOMContentLoaded', initReportsPage);
})(window);
