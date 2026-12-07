/**
 * DeliveryPro – Payment Management, Simulated Processing & Refunds
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function initPaymentsPage() {
    const tbody = document.getElementById('paymentsTableBody');
    if (!tbody || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const searchEl = document.getElementById('paySearchInput');
    const statusEl = document.getElementById('payStatusFilter');
    const methodEl = document.getElementById('payMethodFilter');

    function renderPayments() {
      const d = app.getData();
      const q = searchEl.value.trim().toLowerCase();
      const st = statusEl.value;
      const mth = methodEl.value;

      const totalPaid = d.transactions.filter((t) => t.status === 'Successful').reduce((s, t) => s + Number(t.amount), 0);
      const totalPending = d.transactions.filter((t) => t.status === 'Pending').reduce((s, t) => s + Number(t.amount), 0);
      const totalRefunded = d.transactions.filter((t) => t.status === 'Refunded').reduce((s, t) => s + Number(t.amount), 0);
      const totalFailed = d.transactions.filter((t) => t.status === 'Failed').length;

      document.getElementById('payKpiPaid').textContent = app.formatINR(totalPaid);
      document.getElementById('payKpiPending').textContent = app.formatINR(totalPending);
      document.getElementById('payKpiRefunded').textContent = app.formatINR(totalRefunded);
      document.getElementById('payKpiFailed').textContent = totalFailed;

      const list = d.transactions.filter((t) => {
        if (st && t.status !== st) return false;
        if (mth && t.method !== mth) return false;
        if (q && !`${t.id} ${t.orderId} ${t.customer} ${t.method}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted" style="padding:30px;">No transactions match your filters.</td></tr>`;
        return;
      }

      tbody.innerHTML = list.map((t) => `
        <tr>
          <td><strong>${esc(t.id)}</strong></td>
          <td>${esc(t.orderId)}</td>
          <td>${esc(t.customer)}</td>
          <td>${esc(t.method)}</td>
          <td><strong>${app.formatINR(t.amount)}</strong></td>
          <td>${esc(t.date)}</td>
          <td>${app.statusBadge(t.status)}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryPayments.viewTxn('${esc(t.id)}')" title="Details"><i class="fa-regular fa-eye"></i></button>
              ${t.status === 'Pending' || t.status === 'Failed' ? `<button type="button" class="btn btn-success btn-sm" onclick="window.DeliveryPayments.processPayment('${esc(t.id)}')">Process</button>` : ''}
              ${t.status === 'Successful' ? `<button type="button" class="btn btn-outline btn-sm" onclick="window.DeliveryPayments.refundPayment('${esc(t.id)}')">Refund</button>` : ''}
            </div>
          </td>
        </tr>
      `).join('');
    }

    document.getElementById('simPaymentForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const orderId = document.getElementById('simPayOrderId').value.trim() || 'ORD-5001';
      const customer = document.getElementById('simPayCustomer').value.trim();
      const method = document.getElementById('simPayMethod').value;
      const amount = Number(document.getElementById('simPayAmount').value) || 0;

      if (!customer || amount <= 0) {
        app.showToast('Enter customer name and valid amount.', 'warning');
        return;
      }

      const txnId = `TXN-${9010 + d.transactions.length + 1}`;
      d.transactions.unshift({
        id: txnId,
        orderId,
        customer,
        method,
        amount,
        date: new Date().toISOString().slice(0, 10),
        status: 'Successful'
      });
      app.saveData(d);
      app.logActivity(`Simulated ${method} payment ${txnId} (${app.formatINR(amount)})`, 'fa-credit-card');
      app.pushNotification('Payment Processed', `${txnId} for ${orderId} succeeded (${app.formatINR(amount)}).`, true);
      app.showToast(`Payment ${txnId} processed successfully!`, 'success');
      app.closeModal('simPaymentModal');
      renderPayments();
    });

    [searchEl, statusEl, methodEl].forEach((el) => {
      el.addEventListener('input', renderPayments);
      el.addEventListener('change', renderPayments);
    });

    window.DeliveryPayments = {
      viewTxn(id) {
        const t = app.getData().transactions.find((x) => x.id === id);
        if (!t) return;
        document.getElementById('txnDetailBody').innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;" class="mb-2">
            <h3>${esc(t.id)}</h3>
            ${app.statusBadge(t.status)}
          </div>
          <p class="mb-1"><strong>Order ID:</strong> ${esc(t.orderId)}</p>
          <p class="mb-1"><strong>Customer:</strong> ${esc(t.customer)}</p>
          <p class="mb-1"><strong>Payment Method:</strong> ${esc(t.method)}</p>
          <p class="mb-1"><strong>Amount:</strong> ${app.formatINR(t.amount)}</p>
          <p><strong>Transaction Date:</strong> ${esc(t.date)}</p>
        `;
        app.openModal('txnDetailModal');
      },
      processPayment(id) {
        const d = app.getData();
        const t = d.transactions.find((x) => x.id === id);
        if (!t) return;
        t.status = 'Successful';
        app.saveData(d);
        app.logActivity(`Processed payment ${t.id} (${app.formatINR(t.amount)})`, 'fa-check');
        app.showToast(`${t.id} marked Successful!`, 'success');
        renderPayments();
      },
      refundPayment(id) {
        const d = app.getData();
        const t = d.transactions.find((x) => x.id === id);
        if (!t) return;
        t.status = 'Refunded';
        app.saveData(d);
        app.logActivity(`Issued refund for ${t.id} (${app.formatINR(t.amount)})`, 'fa-rotate-left');
        app.pushNotification('Refund Simulated', `Refunded ${app.formatINR(t.amount)} to ${t.customer} (${t.id}).`, true);
        app.showToast(`Refund issued for ${t.id}!`, 'warning');
        renderPayments();
      }
    };

    renderPayments();
  }

  document.addEventListener('DOMContentLoaded', initPaymentsPage);
})(window);
