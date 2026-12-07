/**
 * DeliveryPro – Reviews & Ratings Management
 * Company: Data Alcott Systems | Task ID: WD-RES-005
 */

(function (window) {
  'use strict';

  function renderStars(rating) {
    let html = '<span class="stars">';
    for (let i = 1; i <= 5; i++) {
      html += `<i class="fa-${i <= rating ? 'solid' : 'regular'} fa-star"></i>`;
    }
    return html + '</span>';
  }

  function initReviewsPage() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid || !window.DeliveryApp) return;

    const app = window.DeliveryApp;
    const esc = app.escapeHtml;
    const searchEl = document.getElementById('revSearchInput');
    const typeEl = document.getElementById('revTypeFilter');
    const starEl = document.getElementById('revStarFilter');

    function renderReviews() {
      const d = app.getData();
      const restRevs = d.reviews.filter((r) => r.type === 'Restaurant');
      const partRevs = d.reviews.filter((r) => r.type === 'Delivery Partner');

      const avgRest = restRevs.length ? (restRevs.reduce((s, r) => s + r.rating, 0) / restRevs.length).toFixed(1) : '0.0';
      const avgPart = partRevs.length ? (partRevs.reduce((s, r) => s + r.rating, 0) / partRevs.length).toFixed(1) : '0.0';

      document.getElementById('avgRestRating').textContent = `${avgRest} / 5.0`;
      document.getElementById('avgPartRating').textContent = `${avgPart} / 5.0`;
      document.getElementById('totalRevCount').textContent = d.reviews.length;

      const q = searchEl.value.trim().toLowerCase();
      const tp = typeEl.value;
      const st = Number(starEl.value) || 0;

      const list = d.reviews.filter((r) => {
        if (tp && r.type !== tp) return false;
        if (st && r.rating !== st) return false;
        if (q && !`${r.target} ${r.customer} ${r.comment}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (!list.length) {
        grid.innerHTML = `<div class="card text-center" style="grid-column:1 / -1;padding:34px;">No reviews match your filter.</div>`;
        return;
      }

      grid.innerHTML = list.map((r) => `
        <article class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
            <div>
              <span class="badge ${r.type === 'Restaurant' ? 'badge-orange' : 'badge-info'}">${esc(r.type)}</span>
              <h3 class="mt-1">${esc(r.target)}</h3>
            </div>
            <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryReviews.deleteReview('${esc(r.id)}')" title="Remove Inappropriate Review">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
          <div class="mb-2">${renderStars(r.rating)} <strong style="margin-left:6px;">${r.rating}.0</strong></div>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:12px;">"${esc(r.comment)}"</p>
          <div class="text-muted" style="font-size:0.78rem;display:flex;justify-content:space-between;">
            <span>By ${esc(r.customer)}</span>
            <span>${esc(r.date)}</span>
          </div>
        </article>
      `).join('');
    }

    document.getElementById('addReviewForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const d = app.getData();
      const type = document.getElementById('newRevType').value;
      const target = document.getElementById('newRevTarget').value.trim();
      const customer = document.getElementById('newRevCustomer').value.trim();
      const rating = Number(document.getElementById('newRevRating').value) || 5;
      const comment = document.getElementById('newRevComment').value.trim();

      if (!target || !customer || !comment) {
        app.showToast('Please fill all review fields.', 'warning');
        return;
      }

      d.reviews.unshift({
        id: 'REV-' + Date.now(),
        type,
        target,
        customer,
        rating,
        comment,
        date: new Date().toISOString().slice(0, 10)
      });
      app.saveData(d);
      app.showToast('Review published!', 'success');
      app.closeModal('addReviewModal');
      e.target.reset();
      renderReviews();
    });

    [searchEl, typeEl, starEl].forEach((el) => {
      el.addEventListener('input', renderReviews);
      el.addEventListener('change', renderReviews);
    });

    window.DeliveryReviews = {
      deleteReview(id) {
        const d = app.getData();
        d.reviews = d.reviews.filter((r) => r.id !== id);
        app.saveData(d);
        app.logActivity(`Moderated & removed review ${id}`, 'fa-shield-halved');
        app.showToast('Review deleted.', 'info');
        renderReviews();
      }
    };

    renderReviews();
  }

  document.addEventListener('DOMContentLoaded', initReviewsPage);
})(window);
