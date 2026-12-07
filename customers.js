/**
 * DeliveryPro – Customer Management Module (CRUD, Profile & Order History)
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function initCustomersPage() {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const searchEl = document.getElementById('custSearchInput');
    const form = document.getElementById('customerForm');

    function getCustomerMetrics(d, customer) {
      const custOrders = d.orders.filter((o) => o.customerId === customer.id || o.customerName === customer.name);
      const totalSpend = custOrders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.amount), 0);
      return { count: custOrders.length, totalSpend, orders: custOrders };
    }

    function renderCustomers() {
      const d = app.getData();
      const q = searchEl.value.trim().toLowerCase();

      const list = d.customers.filter((c) => {
        if (!q) return true;
        return `${c.id} ${c.name} ${c.email} ${c.phone} ${c.address}`.toLowerCase().includes(q);
      });

      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted" style="padding:30px;">No customers found.</td></tr>`;
        return;
      }

      tbody.innerHTML = list.map((c) => {
        const m = getCustomerMetrics(d, c);
        return `
          <tr>
            <td><strong>${esc(c.id)}</strong></td>
            <td><strong>${esc(c.name)}</strong><div class="text-muted" style="font-size:0.78rem;">${esc(c.email)}</div></td>
            <td>${esc(c.phone)}</td>
            <td>${esc(c.address)}</td>
            <td><span class="badge badge-info">${m.count} Orders</span></td>
            <td><strong>${app.formatINR(m.totalSpend)}</strong></td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryCustomers.view('${esc(c.id)}')" title="Profile & History"><i class="fa-regular fa-eye"></i></button>
                <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryCustomers.edit('${esc(c.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryCustomers.remove('${esc(c.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    document.getElementById('openAddCustBtn').addEventListener('click', () => {
      form.reset();
      document.getElementById('custEditId').value = '';
      document.getElementById('custModalTitle').textContent = 'Add New Customer';
      app.openModal('customerFormModal');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const editId = document.getElementById('custEditId').value;
      const payload = {
        name: document.getElementById('custName').value.trim(),
        email: document.getElementById('custEmail').value.trim(),
        phone: document.getElementById('custPhone').value.trim(),
        address: document.getElementById('custAddress').value.trim()
      };

      if (!payload.name || !payload.email || !payload.phone) {
        app.showToast('Please enter customer name, email, and phone.', 'warning');
        return;
      }

      if (editId) {
        const idx = d.customers.findIndex((c) => c.id === editId);
        if (idx !== -1) d.customers[idx] = { ...d.customers[idx], ...payload };
        app.showToast(`Customer ${payload.name} updated!`, 'success');
      } else {
        d.customers.unshift({
          id: `CUST-${301 + d.customers.length + 1}`,
          regDate: new Date().toISOString().slice(0, 10),
          ...payload
        });
        app.logActivity(`Registered new customer ${payload.name}`, 'fa-user-plus');
        app.showToast(`Customer ${payload.name} added!`, 'success');
      }

      app.saveData(d);
      app.closeModal('customerFormModal');
      renderCustomers();
    });

    searchEl.addEventListener('input', renderCustomers);

    window.DeliveryCustomers = {
      view(id) {
        const d = app.getData();
        const c = d.customers.find((x) => x.id === id);
        if (!c) return;
        const m = getCustomerMetrics(d, c);
        document.getElementById('custDetailBody').innerHTML = `
          <div class="mb-3">
            <h3>${esc(c.name)} <span class="badge badge-orange">${esc(c.id)}</span></h3>
            <p class="text-muted">${esc(c.email)} • ${esc(c.phone)}</p>
            <p class="text-muted">${esc(c.address)} • Joined ${esc(c.regDate)}</p>
          </div>
          <div style="display:flex;gap:12px;margin-bottom:16px;">
            <div class="card" style="flex:1;padding:12px;"><span>Total Orders</span><strong style="display:block;font-size:1.3rem;">${m.count}</strong></div>
            <div class="card" style="flex:1;padding:12px;"><span>Total Spending</span><strong style="display:block;font-size:1.3rem;color:var(--primary);">${app.formatINR(m.totalSpend)}</strong></div>
          </div>
          <h4 class="mb-2">Order History</h4>
          ${m.orders.length ? m.orders.map((o) => `
            <div class="timeline-item" style="justify-content:space-between;">
              <div><strong>${esc(o.id)}</strong> • ${esc(o.restaurant)}<div class="text-muted" style="font-size:0.78rem;">${esc(o.items)} (${esc(o.date)})</div></div>
              <div style="text-align:right;"><strong>${app.formatINR(o.amount)}</strong><div>${app.statusBadge(o.status)}</div></div>
            </div>
          `).join('') : '<p class="text-muted">No orders placed yet.</p>'}
        `;
        app.openModal('custDetailModal');
      },
      edit(id) {
        const c = app.getData().customers.find((x) => x.id === id);
        if (!c) return;
        document.getElementById('custEditId').value = c.id;
        document.getElementById('custName').value = c.name;
        document.getElementById('custEmail').value = c.email;
        document.getElementById('custPhone').value = c.phone;
        document.getElementById('custAddress').value = c.address;
        document.getElementById('custModalTitle').textContent = `Edit ${c.name}`;
        app.openModal('customerFormModal');
      },
      remove(id) {
        const d = app.getData();
        d.customers = d.customers.filter((c) => c.id !== id);
        app.saveData(d);
        app.showToast('Customer deleted.', 'info');
        renderCustomers();
      }
    };

    renderCustomers();
  }

  document.addEventListener('DOMContentLoaded', initCustomersPage);
})(window);
