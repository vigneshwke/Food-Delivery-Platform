/**
 * DeliveryPro – Route Optimization Algorithm & Coordinate Map Visualizer
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  // Haversine formula to compute distance in km between two lat/lng coordinates
  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function initRoutesPage() {
    const root = document.getElementById('routesRoot');
    if (!root || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const orderSel = document.getElementById('routeOrderSelect');
    const partnerSel = document.getElementById('routePartnerSelect');

    function populateSelectors() {
      const d = app.getData();
      const active = d.orders.filter((o) => o.status !== 'Cancelled');
      orderSel.innerHTML = active.map((o) => `<option value="${esc(o.id)}">${esc(o.id)} • ${esc(o.restaurant)} → ${esc(o.customerName)}</option>`).join('');
      partnerSel.innerHTML = d.partners.map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${esc(p.status)})</option>`).join('');
    }

    function calculateAndRenderRoutes() {
      const d = app.getData();
      const order = d.orders.find((o) => o.id === orderSel.value) || d.orders[0];
      const partner = d.partners.find((p) => p.id === partnerSel.value) || d.partners[0];
      const rest = d.restaurants.find((r) => r.name === order.restaurant) || d.restaurants[0];

      // Distance from Partner -> Restaurant -> Customer
      const leg1 = Math.max(0.8, haversineKm(partner.lat, partner.lng, rest.lat, rest.lng));
      const leg2 = Math.max(1.2, haversineKm(rest.lat, rest.lng, order.lat || rest.lat + 0.014, order.lng || rest.lng + 0.018));
      const baseDist = leg1 + leg2;

      const candidates = [
        {
          id: 'Route A',
          name: 'Direct City Arterial Route',
          distanceKm: Number(baseDist.toFixed(2)),
          trafficFactor: 1.0,
          speedKmph: 26,
          color: '#22C55E',
          path: 'M80 190 L280 120 L540 165'
        },
        {
          id: 'Route B',
          name: 'Inner Ring Road Corridor',
          distanceKm: Number((baseDist * 1.18).toFixed(2)),
          trafficFactor: 0.92,
          speedKmph: 28,
          color: '#3B82F6',
          path: 'M80 190 Q280 35 540 165'
        },
        {
          id: 'Route C',
          name: 'Bypass Express Highway',
          distanceKm: Number((baseDist * 1.34).toFixed(2)),
          trafficFactor: 1.08,
          speedKmph: 31,
          color: '#F59E0B',
          path: 'M80 190 Q310 265 540 165'
        }
      ].map((r) => ({
        ...r,
        etaMins: Math.max(8, Math.round((r.distanceKm / r.speedKmph) * 60 * r.trafficFactor))
      }));

      // Pick shortest distance + fastest ETA
      const best = [...candidates].sort((a, b) => a.distanceKm - b.distanceKm)[0];

      root.innerHTML = `
        <div class="grid-2 mb-3">
          <div class="map-canvas-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:#fff;">
              <strong><i class="fa-solid fa-route text-primary"></i> Coordinate Route Comparison Map</strong>
              <span class="badge badge-success">Optimal: ${best.id} (${best.distanceKm} km)</span>
            </div>
            <svg viewBox="0 0 620 260" style="width:100%;height:auto;background:#0B1120;border-radius:10px;border:1px solid #26334D;">
              <path d="M0 65 H620 M0 130 H620 M0 195 H620 M155 0 V260 M310 0 V260 M465 0 V260" stroke="#1E293B" stroke-width="1"/>
              ${candidates.map((c) => `
                <path d="${c.path}" stroke="${c.color}" stroke-width="${c.id === best.id ? 5 : 2.5}" stroke-dasharray="${c.id === best.id ? 'none' : '7 5'}" fill="none" opacity="${c.id === best.id ? 1 : 0.65}"/>
              `).join('')}
              <circle cx="80" cy="190" r="13" fill="#3B82F6" stroke="#fff" stroke-width="2"/>
              <text x="80" y="220" fill="#93C5FD" font-size="11" text-anchor="middle">Partner: ${esc(partner.name.split(' ')[0])}</text>

              <circle cx="280" cy="120" r="13" fill="#F97316" stroke="#fff" stroke-width="2"/>
              <text x="280" y="100" fill="#FED7AA" font-size="11" text-anchor="middle">${esc(rest.name)}</text>

              <circle cx="540" cy="165" r="13" fill="#22C55E" stroke="#fff" stroke-width="2"/>
              <text x="540" y="198" fill="#BBF7D0" font-size="11" text-anchor="middle">${esc(order.customerName.split(' ')[0])}</text>
            </svg>
            <div class="map-legend">
              <span><i class="fa-solid fa-minus text-success"></i> Route A (Shortest)</span>
              <span><i class="fa-solid fa-minus" style="color:#3B82F6;"></i> Route B (Ring Road)</span>
              <span><i class="fa-solid fa-minus" style="color:#F59E0B;"></i> Route C (Bypass)</span>
            </div>
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;" class="mb-2">
              <h3>Recommended Shortest Route</h3>
              <span class="badge badge-success"><i class="fa-solid fa-award"></i> Best Choice</span>
            </div>
            <p class="text-muted mb-2">
              Order <strong>${esc(order.id)}</strong> • Pickup at <strong>${esc(rest.name)}</strong> (${rest.lat.toFixed(3)}, ${rest.lng.toFixed(3)}) → Drop at <strong>${esc(order.address)}</strong>.
            </p>
            <div class="kpi-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:16px;">
              <div style="background:var(--surface-alt);padding:12px;border-radius:10px;">
                <span class="text-muted" style="font-size:0.78rem;">Shortest Distance</span>
                <strong style="display:block;font-size:1.35rem;color:var(--success);">${best.distanceKm} km</strong>
              </div>
              <div style="background:var(--surface-alt);padding:12px;border-radius:10px;">
                <span class="text-muted" style="font-size:0.78rem;">Estimated Travel Time</span>
                <strong style="display:block;font-size:1.35rem;color:var(--primary);">${best.etaMins} mins</strong>
              </div>
            </div>
            <button type="button" class="btn btn-primary" id="dispatchOptimalBtn" style="width:100%;">
              <i class="fa-solid fa-paper-plane"></i> Dispatch ${esc(partner.name)} via ${best.id}
            </button>
          </div>
        </div>

        <div class="card">
          <h3 class="mb-2">Route Comparison Table</h3>
          <div class="table-responsive">
            <table class="dp-table">
              <thead>
                <tr><th>Route</th><th>Corridor</th><th>Distance</th><th>Avg Speed</th><th>Est. Travel Time</th><th>Recommendation</th></tr>
              </thead>
              <tbody>
                ${candidates.map((c) => `
                  <tr>
                    <td><strong>${c.id}</strong></td>
                    <td>${c.name}</td>
                    <td>${c.distanceKm} km</td>
                    <td>${c.speedKmph} km/h</td>
                    <td>${c.etaMins} mins</td>
                    <td>${c.id === best.id ? '<span class="badge badge-success">Shortest Route</span>' : '<span class="badge badge-neutral">Alternate</span>'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      document.getElementById('dispatchOptimalBtn').addEventListener('click', () => {
        const currentData = app.getData();
        const targetOrder = currentData.orders.find((o) => o.id === order.id);
        if (targetOrder) {
          targetOrder.partnerId = partner.id;
          targetOrder.partnerName = partner.name;
          app.saveData(currentData);
        }
        app.logActivity(`Optimized ${order.id} via ${best.id} (${best.distanceKm} km, ${best.etaMins} mins)`, 'fa-route');
        app.showToast(`Dispatched ${partner.name} on ${best.id} (${best.distanceKm} km)!`, 'success');
      });
    }

    populateSelectors();
    document.getElementById('optimizeRouteBtn').addEventListener('click', () => {
      calculateAndRenderRoutes();
      app.showToast('Shortest route computed using coordinate distances.', 'info');
    });
    orderSel.addEventListener('change', calculateAndRenderRoutes);
    partnerSel.addEventListener('change', calculateAndRenderRoutes);

    calculateAndRenderRoutes();
  }

  document.addEventListener('DOMContentLoaded', initRoutesPage);
})(window);
