/**
 * DeliveryPro – Delivery Partner Fleet Management, Order Assignment & History
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function initDeliveryPartnersPage() {
    const grid = document.getElementById('partnersGrid');
    if (!grid || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const prefix = app.getAssetPrefix();
    const searchEl = document.getElementById('partnerSearchInput');
    const statusEl = document.getElementById('partnerStatusFilter');
    const form = document.getElementById('partnerForm');
    const assignForm = document.getElementById('assignOrderForm');

    function renderPartners() {
      const d = app.getData();
      const q = searchEl.value.trim().toLowerCase();
      const st = statusEl.value;

      const list = d.partners.filter((p) => {
        if (st && p.status !== st) return false;
        if (q && !`${p.id} ${p.name} ${p.vehicleNumber} ${p.phone}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (!list.length) {
        grid.innerHTML = `<div class="card text-center" style="grid-column:1 / -1;padding:36px;">No delivery partners match your filter.</div>`;
        return;
      }

      grid.innerHTML = list.map((p) => `
        <article class="card">
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
            <img src="${esc(p.photo)}" alt="${esc(p.name)}" style="width:62px;height:62px;border-radius:50%;object-fit:cover;border:2px solid var(--primary-light);"
                 onerror="this.onerror=null; this.src='${prefix}assets/images/fallback-avatar.svg';">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong style="font-size:1.05rem;">${esc(p.name)}</strong>
                ${app.statusBadge(p.status)}
              </div>
              <div class="text-muted" style="font-size:0.8rem;">${esc(p.id)} • ★ ${p.rating} (${p.deliveries} trips)</div>
            </div>
          </div>

          <div class="text-muted" style="font-size:0.84rem;display:flex;flex-direction:column;gap:5px;margin-bottom:14px;">
            <span><i class="fa-solid fa-phone"></i> ${esc(p.phone)}</span>
            <span><i class="fa-solid fa-motorcycle"></i> ${esc(p.vehicleType)} (${esc(p.vehicleNumber)})</span>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:12px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-primary btn-sm" onclick="window.DeliveryPartners.openAssign('${esc(p.id)}')"><i class="fa-solid fa-box"></i> Assign Order</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryPartners.viewHistory('${esc(p.id)}')">History</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryPartners.edit('${esc(p.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryPartners.remove('${esc(p.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </article>
      `).join('');
    }

    document.getElementById('openAddPartnerBtn').addEventListener('click', () => {
      form.reset();
      document.getElementById('dpEditId').value = '';
      document.getElementById('partnerModalTitle').textContent = 'Add Delivery Partner';
      app.openModal('partnerFormModal');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const editId = document.getElementById('dpEditId').value;
      const payload = {
        name: document.getElementById('dpName').value.trim(),
        phone: document.getElementById('dpPhone').value.trim(),
        vehicleType: document.getElementById('dpVehicleType').value,
        vehicleNumber: document.getElementById('dpVehicleNum').value.trim(),
        status: document.getElementById('dpStatus').value,
        rating: Number(document.getElementById('dpRating').value) || 4.8,
        deliveries: Number(document.getElementById('dpTrips').value) || 0,
        photo: `${prefix}assets/images/fallback-avatar.svg`
      };

      if (!payload.name || !payload.phone || !payload.vehicleNumber) {
        app.showToast('Please enter name, phone, and vehicle number.', 'warning');
        return;
      }

      if (editId) {
        const idx = d.partners.findIndex((p) => p.id === editId);
        if (idx !== -1) d.partners[idx] = { ...d.partners[idx], ...payload, photo: d.partners[idx].photo };
        app.showToast(`Updated ${payload.name}!`, 'success');
      } else {
        d.partners.unshift({
          id: `DP-${201 + d.partners.length + 1}`,
          lat: 11.01 + Math.random() * 0.03,
          lng: 76.95 + Math.random() * 0.03,
          ...payload
        });
        app.logActivity(`Onboarded delivery partner ${payload.name}`, 'fa-user-plus');
        app.showToast(`${payload.name} added to fleet!`, 'success');
      }

      app.saveData(d);
      app.closeModal('partnerFormModal');
      renderPartners();
    });

    assignForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const partnerId = document.getElementById('assignPartnerId').value;
      const orderId = document.getElementById('assignOrderSelect').value;
      const partner = d.partners.find((p) => p.id === partnerId);
      const order = d.orders.find((o) => o.id === orderId);
      if (!partner || !order) return;

      order.partnerId = partner.id;
      order.partnerName = partner.name;
      if (order.status === 'Pending' || order.status === 'Preparing') {
        order.status = 'Out for Delivery';
        order.trackStep = 5;
      }
      partner.status = 'On Delivery';
      app.saveData(d);
      app.logActivity(`Assigned ${order.id} to ${partner.name}`, 'fa-motorcycle');
      app.pushNotification('Partner Assigned', `${partner.name} is now delivering ${order.id}.`, true);
      app.showToast(`${order.id} assigned to ${partner.name}!`, 'success');
      app.closeModal('assignOrderModal');
      renderPartners();
    });

    searchEl.addEventListener('input', renderPartners);
    statusEl.addEventListener('change', renderPartners);

    window.DeliveryPartners = {
      openAssign(partnerId) {
        const d = app.getData();
        const partner = d.partners.find((p) => p.id === partnerId);
        const activeOrders = d.orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled');
        document.getElementById('assignPartnerId').value = partnerId;
        document.getElementById('assignPartnerLabel').textContent = `Assign an active order to ${partner.name}:`;
        const sel = document.getElementById('assignOrderSelect');
        if (!activeOrders.length) {
          sel.innerHTML = `<option value="">No active orders available</option>`;
        } else {
          sel.innerHTML = activeOrders.map((o) => `<option value="${esc(o.id)}">${esc(o.id)} • ${esc(o.restaurant)} (${esc(o.status)})</option>`).join('');
        }
        app.openModal('assignOrderModal');
      },
      viewHistory(partnerId) {
        const d = app.getData();
        const partner = d.partners.find((p) => p.id === partnerId);
        const trips = d.orders.filter((o) => o.partnerId === partnerId || o.partnerName === partner.name);
        document.getElementById('partnerHistoryBody').innerHTML = `
          <h4 class="mb-2">${esc(partner.name)} (${esc(partner.id)}) — Recent Orders</h4>
          ${trips.length ? trips.map((t) => `
            <div class="timeline-item" style="justify-content:space-between;">
              <div><strong>${esc(t.id)}</strong> • ${esc(t.restaurant)}<div class="text-muted" style="font-size:0.8rem;">${esc(t.address)}</div></div>
              ${app.statusBadge(t.status)}
            </div>
          `).join('') : `<p class="text-muted">No recent order records in current log (${partner.deliveries} lifetime trips).</p>`}
        `;
        app.openModal('partnerHistoryModal');
      },
      edit(id) {
        const p = app.getData().partners.find((x) => x.id === id);
        if (!p) return;
        document.getElementById('dpEditId').value = p.id;
        document.getElementById('dpName').value = p.name;
        document.getElementById('dpPhone').value = p.phone;
        document.getElementById('dpVehicleType').value = p.vehicleType;
        document.getElementById('dpVehicleNum').value = p.vehicleNumber;
        document.getElementById('dpStatus').value = p.status;
        document.getElementById('dpRating').value = p.rating;
        document.getElementById('dpTrips').value = p.deliveries;
        document.getElementById('partnerModalTitle').textContent = `Edit ${p.name}`;
        app.openModal('partnerFormModal');
      },
      remove(id) {
        const d = app.getData();
        d.partners = d.partners.filter((p) => p.id !== id);
        app.saveData(d);
        app.showToast('Partner removed.', 'info');
        renderPartners();
      }
    };

    renderPartners();
  }

  document.addEventListener('DOMContentLoaded', initDeliveryPartnersPage);
})(window);
