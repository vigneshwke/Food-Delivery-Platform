/**
 * DeliveryPro – Restaurant Management (CRUD, Cuisine Filter & Availability Toggle)
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function initRestaurantsPage() {
    const grid = document.getElementById('restaurantsGrid');
    if (!grid || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const prefix = app.getAssetPrefix();
    const searchEl = document.getElementById('restSearchInput');
    const cuisineEl = document.getElementById('restCuisineFilter');
    const form = document.getElementById('restaurantForm');

    function populateCuisineOptions() {
      const cuisines = [...new Set(app.getData().restaurants.map((r) => r.cuisine))];
      const current = cuisineEl.value;
      cuisineEl.innerHTML = `<option value="">All Cuisines</option>` + cuisines.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      cuisineEl.value = current;
    }

    function renderRestaurants() {
      populateCuisineOptions();
      const d = app.getData();
      const q = searchEl.value.trim().toLowerCase();
      const cuis = cuisineEl.value;

      const list = d.restaurants.filter((r) => {
        if (cuis && r.cuisine !== cuis) return false;
        if (q && !`${r.name} ${r.cuisine} ${r.location}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (!list.length) {
        grid.innerHTML = `<div class="card text-center" style="grid-column:1 / -1;padding:36px;">No restaurants found matching your filter.</div>`;
        return;
      }

      grid.innerHTML = list.map((r) => `
        <article class="card rest-card">
          <div class="rest-card-img">
            <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy"
                 onerror="this.onerror=null; this.src='${prefix}assets/images/fallback-restaurant.svg';">
            <span style="position:absolute;top:12px;left:12px;">${app.statusBadge(r.status)}</span>
            <span class="badge badge-orange" style="position:absolute;bottom:12px;right:12px;"><i class="fa-solid fa-star"></i> ${r.rating}</span>
          </div>
          <div class="rest-card-body">
            <h3>${esc(r.name)}</h3>
            <p class="text-primary" style="font-size:0.84rem;font-weight:600;margin:4px 0 10px;">${esc(r.cuisine)}</p>
            <div class="text-muted" style="font-size:0.84rem;display:flex;flex-direction:column;gap:5px;margin-bottom:14px;">
              <span><i class="fa-solid fa-location-dot"></i> ${esc(r.location)}</span>
              <span><i class="fa-solid fa-phone"></i> ${esc(r.contact)}</span>
              <span><i class="fa-regular fa-clock"></i> ${esc(r.hours)} • ETA ${esc(r.deliveryTime)}</span>
            </div>
            <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
              <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">
                <span class="switch">
                  <input type="checkbox" ${r.status === 'Open' ? 'checked' : ''} onchange="window.DeliveryRestaurants.toggleStatus('${esc(r.id)}')">
                  <span class="slider"></span>
                </span>
                ${r.status === 'Open' ? 'Accepting Orders' : 'Closed'}
              </label>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryRestaurants.edit('${esc(r.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryRestaurants.remove('${esc(r.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
              </div>
            </div>
          </div>
        </article>
      `).join('');
    }

    document.getElementById('openAddRestBtn').addEventListener('click', () => {
      form.reset();
      document.getElementById('restEditId').value = '';
      document.getElementById('restModalTitle').textContent = 'Add Restaurant Partner';
      app.openModal('restaurantFormModal');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const editId = document.getElementById('restEditId').value;
      const payload = {
        name: document.getElementById('restName').value.trim(),
        cuisine: document.getElementById('restCuisine').value.trim(),
        location: document.getElementById('restLocation').value.trim(),
        contact: document.getElementById('restContact').value.trim(),
        rating: Number(document.getElementById('restRating').value) || 4.5,
        hours: document.getElementById('restHours').value.trim(),
        deliveryTime: document.getElementById('restEta').value.trim(),
        status: document.getElementById('restStatus').value,
        image: document.getElementById('restImage').value.trim() || `${prefix}assets/images/fallback-restaurant.svg`
      };

      if (!payload.name || !payload.cuisine || !payload.location) {
        app.showToast('Please complete required restaurant fields.', 'warning');
        return;
      }

      if (editId) {
        const idx = d.restaurants.findIndex((r) => r.id === editId);
        if (idx !== -1) d.restaurants[idx] = { ...d.restaurants[idx], ...payload };
        app.logActivity(`Updated restaurant ${payload.name}`, 'fa-store');
        app.showToast(`${payload.name} updated!`, 'success');
      } else {
        d.restaurants.unshift({
          id: `RST-${101 + d.restaurants.length + 1}`,
          lat: 11.01 + Math.random() * 0.03,
          lng: 76.95 + Math.random() * 0.04,
          ...payload
        });
        app.logActivity(`Added new restaurant ${payload.name}`, 'fa-store');
        app.showToast(`${payload.name} added!`, 'success');
      }

      app.saveData(d);
      app.closeModal('restaurantFormModal');
      renderRestaurants();
    });

    searchEl.addEventListener('input', renderRestaurants);
    cuisineEl.addEventListener('change', renderRestaurants);

    window.DeliveryRestaurants = {
      toggleStatus(id) {
        const d = app.getData();
        const r = d.restaurants.find((x) => x.id === id);
        if (!r) return;
        r.status = r.status === 'Open' ? 'Closed' : 'Open';
        app.saveData(d);
        app.logActivity(`${r.name} marked ${r.status}`, 'fa-toggle-on');
        app.showToast(`${r.name} is now ${r.status}.`, 'info');
        renderRestaurants();
      },
      edit(id) {
        const r = app.getData().restaurants.find((x) => x.id === id);
        if (!r) return;
        document.getElementById('restEditId').value = r.id;
        document.getElementById('restName').value = r.name;
        document.getElementById('restCuisine').value = r.cuisine;
        document.getElementById('restLocation').value = r.location;
        document.getElementById('restContact').value = r.contact;
        document.getElementById('restRating').value = r.rating;
        document.getElementById('restHours').value = r.hours;
        document.getElementById('restEta').value = r.deliveryTime;
        document.getElementById('restStatus').value = r.status;
        document.getElementById('restImage').value = r.image;
        document.getElementById('restModalTitle').textContent = `Edit ${r.name}`;
        app.openModal('restaurantFormModal');
      },
      remove(id) {
        const d = app.getData();
        d.restaurants = d.restaurants.filter((r) => r.id !== id);
        app.saveData(d);
        app.showToast('Restaurant removed.', 'info');
        renderRestaurants();
      }
    };

    renderRestaurants();
  }

  document.addEventListener('DOMContentLoaded', initRestaurantsPage);
})(window);
