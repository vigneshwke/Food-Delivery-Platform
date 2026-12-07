/**
 * DeliveryPro – Real-Time Order Tracking Simulation & Visual Map Route
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  const STAGES = [
    { step: 1, title: 'Order Placed', status: 'Pending', eta: '32 mins', icon: 'fa-receipt' },
    { step: 2, title: 'Restaurant Confirmed', status: 'Preparing', eta: '28 mins', icon: 'fa-store' },
    { step: 3, title: 'Food Preparing', status: 'Preparing', eta: '22 mins', icon: 'fa-fire-burner' },
    { step: 4, title: 'Picked Up', status: 'Out for Delivery', eta: '15 mins', icon: 'fa-box' },
    { step: 5, title: 'Out for Delivery', status: 'Out for Delivery', eta: '8 mins', icon: 'fa-motorcycle' },
    { step: 6, title: 'Delivered', status: 'Delivered', eta: 'Arrived', icon: 'fa-circle-check' }
  ];

  function initTrackingPage() {
    const root = document.getElementById('trackingRoot');
    if (!root || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const searchInput = document.getElementById('trackOrderInput');
    const quickChips = document.getElementById('trackQuickChips');
    let timerId = null;
    let activeOrderId = new URLSearchParams(window.location.search).get('order') || 'ORD-5001';

    function renderQuickChips() {
      const d = app.getData();
      quickChips.innerHTML = d.orders.slice(0, 6).map((o) => `
        <button type="button" class="btn ${o.id === activeOrderId ? 'btn-primary' : 'btn-ghost'} btn-sm" data-track-chip="${esc(o.id)}">
          ${esc(o.id)} (${esc(o.status)})
        </button>
      `).join('');

      quickChips.querySelectorAll('[data-track-chip]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopSim();
          activeOrderId = btn.getAttribute('data-track-chip');
          searchInput.value = activeOrderId;
          renderTrackingView();
        });
      });
    }

    function stopSim() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
      const simBtn = document.getElementById('toggleSimBtn');
      if (simBtn) simBtn.innerHTML = '<i class="fa-solid fa-play"></i> Start Live Simulation';
    }

    function renderTrackingView() {
      renderQuickChips();
      const d = app.getData();
      const order = d.orders.find((o) => o.id.toLowerCase() === activeOrderId.toLowerCase());

      if (!order) {
        root.innerHTML = `<div class="card text-center" style="padding:40px;"><i class="fa-solid fa-magnifying-glass text-primary" style="font-size:2rem;"></i><h3 class="mt-2">Order "${esc(activeOrderId)}" Not Found</h3><p class="text-muted">Try selecting one of the active Order IDs above.</p></div>`;
        return;
      }

      const currentStep = Number(order.trackStep) || 1;
      const stageMeta = STAGES[currentStep - 1] || STAGES[0];
      const rest = d.restaurants.find((r) => r.name === order.restaurant) || d.restaurants[0];
      const partner = d.partners.find((p) => p.name === order.partnerName) || d.partners[0];

      // Rider SVG coordinates along route path (x from 90 to 530)
      const pct = (currentStep - 1) / 5;
      const riderX = 90 + pct * 440;
      const riderY = 175 - Math.sin(pct * Math.PI) * 75;

      root.innerHTML = `
        <div class="card mb-3">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
            <div>
              <div style="display:flex;align-items:center;gap:10px;">
                <h2>${esc(order.id)}</h2>
                ${app.statusBadge(order.status)}
              </div>
              <p class="text-muted mt-1">Customer: <strong>${esc(order.customerName)}</strong> • ${esc(order.address)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <div class="badge badge-orange" style="padding:8px 14px;font-size:0.86rem;">
                <i class="fa-regular fa-clock"></i> ETA: ${esc(stageMeta.eta)}
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="toggleSimBtn">
                <i class="fa-solid ${timerId ? 'fa-pause' : 'fa-play'}"></i> ${timerId ? 'Pause Simulation' : 'Start Live Simulation'}
              </button>
              <button type="button" class="btn btn-ghost btn-sm" id="stepForwardBtn" ${currentStep >= 6 ? 'disabled' : ''}>
                Next Stage <i class="fa-solid fa-forward-step"></i>
              </button>
            </div>
          </div>

          <!-- 6-Stage Stepper -->
          <div class="tracking-stepper">
            ${STAGES.map((s) => {
              const cls = s.step < currentStep ? 'done' : s.step === currentStep ? 'current' : '';
              return `
                <div class="track-step ${cls}">
                  <div class="track-dot"><i class="fa-solid ${s.icon}"></i></div>
                  <span>${s.step}. ${s.title}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="grid-2">
          <!-- Simulated Visual Map -->
          <div class="map-canvas-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:#fff;">
              <strong><i class="fa-solid fa-map-location-dot text-primary"></i> Simulated Live Delivery Route</strong>
              <span class="badge badge-info">Step ${currentStep} / 6</span>
            </div>
            <svg viewBox="0 0 620 240" style="width:100%;height:auto;background:#0B1120;border-radius:10px;border:1px solid #26334D;">
              <!-- Grid lines -->
              <path d="M0 60 H620 M0 120 H620 M0 180 H620 M155 0 V240 M310 0 V240 M465 0 V240" stroke="#1E293B" stroke-width="1"/>
              <!-- Route Curve -->
              <path d="M90 175 Q310 25 530 175" stroke="#475569" stroke-width="5" stroke-dasharray="8 6" fill="none"/>
              <path d="M90 175 Q310 25 530 175" stroke="#F97316" stroke-width="5" stroke-dasharray="520" stroke-dashoffset="${520 - pct * 520}" fill="none"/>
              <!-- Restaurant Pin -->
              <circle cx="90" cy="175" r="14" fill="#F97316"/>
              <text x="90" y="210" fill="#FED7AA" font-size="11" text-anchor="middle">${esc(rest.name)}</text>
              <!-- Customer Pin -->
              <circle cx="530" cy="175" r="14" fill="#22C55E"/>
              <text x="530" y="210" fill="#BBF7D0" font-size="11" text-anchor="middle">${esc(order.customerName.split(' ')[0])}</text>
              <!-- Moving Rider Marker -->
              <circle cx="${riderX}" cy="${riderY}" r="16" fill="#3B82F6" stroke="#fff" stroke-width="3"/>
              <text x="${riderX}" y="${riderY + 4}" fill="#fff" font-size="12" text-anchor="middle">🛵</text>
            </svg>
            <div class="map-legend">
              <span><i class="fa-solid fa-circle text-primary"></i> Restaurant Hub</span>
              <span><i class="fa-solid fa-circle" style="color:#3B82F6;"></i> Delivery Partner (${esc(partner.name)})</span>
              <span><i class="fa-solid fa-circle text-success"></i> Customer Drop-off</span>
            </div>
          </div>

          <!-- Timeline, Restaurant & Partner Info -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="card">
              <h3 class="mb-2">Restaurant & Rider Details</h3>
              <p class="mb-1"><strong>Restaurant:</strong> ${esc(rest.name)} (${esc(rest.location)})</p>
              <p class="mb-1"><strong>Order Items:</strong> ${esc(order.items)}</p>
              <p class="mb-1"><strong>Assigned Partner:</strong> ${esc(partner.name)} • ${esc(partner.vehicleNumber)}</p>
              <p><strong>Partner Contact:</strong> ${esc(partner.phone)} (★ ${partner.rating})</p>
            </div>
            <div class="card">
              <h3 class="mb-2">Order Timeline</h3>
              <div class="timeline-list">
                ${STAGES.slice(0, currentStep).reverse().map((s) => `
                  <div class="timeline-item">
                    <div class="timeline-icon"><i class="fa-solid ${s.icon}"></i></div>
                    <div><strong>${s.title}</strong><div class="text-muted" style="font-size:0.78rem;">Completed • Telemetry synced</div></div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('toggleSimBtn').addEventListener('click', () => {
        if (timerId) {
          stopSim();
          app.showToast('Tracking simulation paused.', 'info');
        } else {
          if (Number(order.trackStep) >= 6) {
            order.trackStep = 1;
            order.status = 'Pending';
            app.saveData(d);
          }
          timerId = setInterval(() => advanceOrderStep(order.id), 1800);
          renderTrackingView();
          app.showToast('Live order tracking simulation started!', 'success');
        }
      });

      document.getElementById('stepForwardBtn').addEventListener('click', () => advanceOrderStep(order.id));
    }

    function advanceOrderStep(orderId) {
      const d = app.getData();
      const ord = d.orders.find((o) => o.id === orderId);
      if (!ord) return;
      if (ord.trackStep < 6) {
        ord.trackStep += 1;
        ord.status = STAGES[ord.trackStep - 1].status;
        app.saveData(d);
        if (ord.trackStep === 6) {
          stopSim();
          app.logActivity(`${ord.id} delivered by ${ord.partnerName}`, 'fa-circle-check');
          app.pushNotification('Order Delivered', `${ord.id} reached ${ord.customerName}!`, true);
          app.showToast(`${ord.id} has been Delivered!`, 'success');
        }
        renderTrackingView();
      } else {
        stopSim();
      }
    }

    document.getElementById('trackSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      stopSim();
      activeOrderId = searchInput.value.trim();
      renderTrackingView();
    });

    searchInput.value = activeOrderId;
    renderTrackingView();
  }

  document.addEventListener('DOMContentLoaded', initTrackingPage);
})(window);
