/**
 * DeliveryPro – Order Management Module (Full CRUD, Filters & Details)
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  const TRACK_MAP = { Pending: 1, Preparing: 3, 'Out for Delivery': 5, Delivered: 6, Cancelled: 1 };

  function initOrdersPage() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const searchEl = document.getElementById('orderSearchInput');
    const statusEl = document.getElementById('orderStatusFilter');
    const dateEl = document.getElementById('orderDateFilter');
    const form = document.getElementById('orderForm');

    function populateOrderSelects() {
      const d = app.getData();
      document.getElementById('ordCustomer').innerHTML = d.customers.map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('');
      document.getElementById('ordRestaurant').innerHTML = d.restaurants.map((r) => `<option value="${esc(r.name)}">${esc(r.name)}</option>`).join('');
      document.getElementById('ordPartner').innerHTML = d.partners.map((p) => `<option value="${esc(p.name)}">${esc(p.name)} (${esc(p.status)})</option>`).join('');
    }

    function renderOrders() {
      const d = app.getData();
      const q = searchEl.value.trim().toLowerCase();
      const st = statusEl.value;
      const dt = dateEl.value;

      const list = d.orders.filter((o) => {
        if (st && o.status !== st) return false;
        if (dt && o.date !== dt) return false;
        if (q) {
          const hay = `${o.id} ${o.customerName} ${o.restaurant} ${o.items} ${o.partnerName}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      document.getElementById('ordersCountLabel').textContent = `Showing ${list.length} of ${d.orders.length} orders`;

      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted" style="padding:32px;">No orders match your filters.</td></tr>`;
        return;
      }

      tbody.innerHTML = list.map((o) => `
        <tr>
          <td><strong>${esc(o.id)}</strong></td>
          <td>${esc(o.customerName)}</td>
          <td>${esc(o.restaurant)}</td>
          <td>${esc(o.items)} <span class="text-muted">(x${o.qty})</span></td>
          <td><strong>${app.formatINR(o.amount)}</strong><div class="text-muted" style="font-size:0.74rem;">${esc(o.paymentMethod)}</div></td>
          <td>${esc(o.partnerName || 'Unassigned')}</td>
          <td>${esc(o.date)}</td>
          <td>${app.statusBadge(o.status)}</td>
          <td>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryOrders.viewOrder('${esc(o.id)}')" title="View Details"><i class="fa-regular fa-eye"></i></button>
              <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryOrders.editOrder('${esc(o.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryOrders.deleteOrder('${esc(o.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    document.getElementById('openCreateOrderBtn').addEventListener('click', () => {
      populateOrderSelects();
      form.reset();
      document.getElementById('ordEditId').value = '';
      document.getElementById('ordDate').value = new Date().toISOString().slice(0, 10);
      document.getElementById('orderModalTitle').textContent = 'Create New Order';
      app.openModal('orderFormModal');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const editId = document.getElementById('ordEditId').value;
      const customerName = document.getElementById('ordCustomer').value;
      const restaurant = document.getElementById('ordRestaurant').value;
      const items = document.getElementById('ordItems').value.trim();
      const qty = Number(document.getElementById('ordQty').value) || 1;
      const amount = Number(document.getElementById('ordAmount').value) || 0;
      const paymentMethod = document.getElementById('ordPayment').value;
      const partnerName = document.getElementById('ordPartner').value;
      const date = document.getElementById('ordDate').value;
      const address = document.getElementById('ordAddress').value.trim();
      const status = document.getElementById('ordStatus').value;

      if (!items || amount <= 0 || !address) {
        app.showToast('Please enter valid food items, amount, and delivery address.', 'warning');
        return;
      }

      const cust = d.customers.find((c) => c.name === customerName);
      const partner = d.partners.find((p) => p.name === partnerName);

      if (editId) {
        const idx = d.orders.findIndex((o) => o.id === editId);
        if (idx !== -1) {
          d.orders[idx] = {
            ...d.orders[idx],
            customerId: cust ? cust.id : d.orders[idx].customerId,
            customerName,
            restaurant,
            items,
            qty,
            amount,
            paymentMethod,
            partnerId: partner ? partner.id : '',
            partnerName,
            date,
            address,
            status,
            trackStep: TRACK_MAP[status] || 1
          };
          app.saveData(d);
          app.logActivity(`Updated order ${editId} (${status})`, 'fa-pen-to-square');
          app.showToast(`Order ${editId} updated!`, 'success');
        }
      } else {
        const nextNum = 5001 + d.orders.length + Math.floor(Math.random() * 50);
        const newId = `ORD-${nextNum}`;
        const restObj = d.restaurants.find((r) => r.name === restaurant);
        d.orders.unshift({
          id: newId,
          customerId: cust ? cust.id : 'CUST-NEW',
          customerName,
          restaurant,
          items,
          qty,
          amount,
          paymentMethod,
          partnerId: partner ? partner.id : '',
          partnerName,
          date,
          address,
          status,
          trackStep: TRACK_MAP[status] || 1,
          lat: restObj ? restObj.lat + 0.008 : 11.01,
          lng: restObj ? restObj.lng + 0.01 : 76.96
        });

        // Automatically record a payment transaction for the new order
        d.transactions.unshift({
          id: `TXN-${9010 + d.transactions.length + 1}`,
          orderId: newId,
          customer: customerName,
          method: paymentMethod,
          amount,
          date,
          status: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Successful'
        });

        app.saveData(d);
        app.logActivity(`Created new order ${newId} for ${customerName}`, 'fa-plus');
        app.pushNotification('New Order Created', `${newId} at ${restaurant} (${app.formatINR(amount)})`, true);
        app.showToast(`Order ${newId} created successfully!`, 'success');
      }

      app.closeModal('orderFormModal');
      renderOrders();
    });

    [searchEl, statusEl, dateEl].forEach((el) => {
      el.addEventListener('input', renderOrders);
      el.addEventListener('change', renderOrders);
    });

    document.getElementById('clearOrderFiltersBtn').addEventListener('click', () => {
      searchEl.value = '';
      statusEl.value = '';
      dateEl.value = '';
      renderOrders();
    });

    window.DeliveryOrders = {
      viewOrder(id) {
        const o = app.getData().orders.find((x) => x.id === id);
        if (!o) return;
        document.getElementById('orderDetailBody').innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;" class="mb-2">
            <h3>${esc(o.id)}</h3>
            ${app.statusBadge(o.status)}
          </div>
          <p class="mb-1"><strong>Customer:</strong> ${esc(o.customerName)}</p>
          <p class="mb-1"><strong>Restaurant:</strong> ${esc(o.restaurant)}</p>
          <p class="mb-1"><strong>Items:</strong> ${esc(o.items)} (Qty: ${o.qty})</p>
          <p class="mb-1"><strong>Total Amount:</strong> ${app.formatINR(o.amount)} (${esc(o.paymentMethod)})</p>
          <p class="mb-1"><strong>Delivery Partner:</strong> ${esc(o.partnerName || 'Unassigned')}</p>
          <p class="mb-1"><strong>Order Date:</strong> ${esc(o.date)}</p>
          <p class="mb-3"><strong>Delivery Address:</strong> ${esc(o.address)}</p>
          <a href="tracking.html?order=${esc(o.id)}" class="btn btn-primary" style="width:100%;"><i class="fa-solid fa-location-crosshairs"></i> Track Order Live</a>
        `;
        app.openModal('orderDetailModal');
      },
      editOrder(id) {
        populateOrderSelects();
        const o = app.getData().orders.find((x) => x.id === id);
        if (!o) return;
        document.getElementById('ordEditId').value = o.id;
        document.getElementById('ordCustomer').value = o.customerName;
        document.getElementById('ordRestaurant').value = o.restaurant;
        document.getElementById('ordItems').value = o.items;
        document.getElementById('ordQty').value = o.qty;
        document.getElementById('ordAmount').value = o.amount;
        document.getElementById('ordPayment').value = o.paymentMethod;
        document.getElementById('ordPartner').value = o.partnerName;
        document.getElementById('ordDate').value = o.date;
        document.getElementById('ordAddress').value = o.address;
        document.getElementById('ordStatus').value = o.status;
        document.getElementById('orderModalTitle').textContent = `Edit Order ${o.id}`;
        app.openModal('orderFormModal');
      },
      deleteOrder(id) {
        const d = app.getData();
        d.orders = d.orders.filter((o) => o.id !== id);
        app.saveData(d);
        app.logActivity(`Deleted order ${id}`, 'fa-trash');
        app.showToast(`Order ${id} deleted.`, 'info');
        renderOrders();
      }
    };

    renderOrders();
  }

  document.addEventListener('DOMContentLoaded', initOrdersPage);
})(window);
