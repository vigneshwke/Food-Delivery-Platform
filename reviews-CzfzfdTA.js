import"./auth-BghzIlXZ.js";(function(m){function R(r){let t='<span class="stars">';for(let a=1;a<=5;a++)t+=`<i class="fa-${a<=r?"solid":"regular"} fa-star"></i>`;return t+"</span>"}function h(){const r=document.getElementById("reviewsGrid");if(!r||!m.DeliveryApp)return;const t=m.DeliveryApp,a=t.escapeHtml,g=document.getElementById("revSearchInput"),p=document.getElementById("revTypeFilter"),y=document.getElementById("revStarFilter");function o(){const n=t.getData(),s=n.reviews.filter(e=>e.type==="Restaurant"),i=n.reviews.filter(e=>e.type==="Delivery Partner"),d=s.length?(s.reduce((e,u)=>e+u.rating,0)/s.length).toFixed(1):"0.0",c=i.length?(i.reduce((e,u)=>e+u.rating,0)/i.length).toFixed(1):"0.0";document.getElementById("avgRestRating").textContent=`${d} / 5.0`,document.getElementById("avgPartRating").textContent=`${c} / 5.0`,document.getElementById("totalRevCount").textContent=n.reviews.length;const v=g.value.trim().toLowerCase(),l=p.value,f=Number(y.value)||0,w=n.reviews.filter(e=>!(l&&e.type!==l||f&&e.rating!==f||v&&!`${e.target} ${e.customer} ${e.comment}`.toLowerCase().includes(v)));if(!w.length){r.innerHTML='<div class="card text-center" style="grid-column:1 / -1;padding:34px;">No reviews match your filter.</div>';return}r.innerHTML=w.map(e=>`
        <article class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
            <div>
              <span class="badge ${e.type==="Restaurant"?"badge-orange":"badge-info"}">${a(e.type)}</span>
              <h3 class="mt-1">${a(e.target)}</h3>
            </div>
            <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryReviews.deleteReview('${a(e.id)}')" title="Remove Inappropriate Review">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
          <div class="mb-2">${R(e.rating)} <strong style="margin-left:6px;">${e.rating}.0</strong></div>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:12px;">"${a(e.comment)}"</p>
          <div class="text-muted" style="font-size:0.78rem;display:flex;justify-content:space-between;">
            <span>By ${a(e.customer)}</span>
            <span>${a(e.date)}</span>
          </div>
        </article>
      `).join("")}document.getElementById("addReviewForm").addEventListener("submit",n=>{n.preventDefault();const s=t.getData(),i=document.getElementById("newRevType").value,d=document.getElementById("newRevTarget").value.trim(),c=document.getElementById("newRevCustomer").value.trim(),v=Number(document.getElementById("newRevRating").value)||5,l=document.getElementById("newRevComment").value.trim();if(!d||!c||!l){t.showToast("Please fill all review fields.","warning");return}s.reviews.unshift({id:"REV-"+Date.now(),type:i,target:d,customer:c,rating:v,comment:l,date:new Date().toISOString().slice(0,10)}),t.saveData(s),t.showToast("Review published!","success"),t.closeModal("addReviewModal"),n.target.reset(),o()}),[g,p,y].forEach(n=>{n.addEventListener("input",o),n.addEventListener("change",o)}),m.DeliveryReviews={deleteReview(n){const s=t.getData();s.reviews=s.reviews.filter(i=>i.id!==n),t.saveData(s),t.logActivity(`Moderated & removed review ${n}`,"fa-shield-halved"),t.showToast("Review deleted.","info"),o()}},o()}document.addEventListener("DOMContentLoaded",h)})(window);
