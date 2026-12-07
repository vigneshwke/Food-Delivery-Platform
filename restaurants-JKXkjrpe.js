import"./auth-BghzIlXZ.js";(function(l){function p(){const u=document.getElementById("restaurantsGrid");if(!u||!l.DeliveryApp)return;const a=l.DeliveryApp,i=a.escapeHtml,c=a.getAssetPrefix(),m=document.getElementById("restSearchInput"),d=document.getElementById("restCuisineFilter"),g=document.getElementById("restaurantForm");function v(){const o=[...new Set(a.getData().restaurants.map(n=>n.cuisine))],t=d.value;d.innerHTML='<option value="">All Cuisines</option>'+o.map(n=>`<option value="${i(n)}">${i(n)}</option>`).join(""),d.value=t}function r(){v();const o=a.getData(),t=m.value.trim().toLowerCase(),n=d.value,s=o.restaurants.filter(e=>!(n&&e.cuisine!==n||t&&!`${e.name} ${e.cuisine} ${e.location}`.toLowerCase().includes(t)));if(!s.length){u.innerHTML='<div class="card text-center" style="grid-column:1 / -1;padding:36px;">No restaurants found matching your filter.</div>';return}u.innerHTML=s.map(e=>`
        <article class="card rest-card">
          <div class="rest-card-img">
            <img src="${i(e.image)}" alt="${i(e.name)}" loading="lazy"
                 onerror="this.onerror=null; this.src='${c}assets/images/fallback-restaurant.svg';">
            <span style="position:absolute;top:12px;left:12px;">${a.statusBadge(e.status)}</span>
            <span class="badge badge-orange" style="position:absolute;bottom:12px;right:12px;"><i class="fa-solid fa-star"></i> ${e.rating}</span>
          </div>
          <div class="rest-card-body">
            <h3>${i(e.name)}</h3>
            <p class="text-primary" style="font-size:0.84rem;font-weight:600;margin:4px 0 10px;">${i(e.cuisine)}</p>
            <div class="text-muted" style="font-size:0.84rem;display:flex;flex-direction:column;gap:5px;margin-bottom:14px;">
              <span><i class="fa-solid fa-location-dot"></i> ${i(e.location)}</span>
              <span><i class="fa-solid fa-phone"></i> ${i(e.contact)}</span>
              <span><i class="fa-regular fa-clock"></i> ${i(e.hours)} • ETA ${i(e.deliveryTime)}</span>
            </div>
            <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
              <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;font-weight:600;cursor:pointer;">
                <span class="switch">
                  <input type="checkbox" ${e.status==="Open"?"checked":""} onchange="window.DeliveryRestaurants.toggleStatus('${i(e.id)}')">
                  <span class="slider"></span>
                </span>
                ${e.status==="Open"?"Accepting Orders":"Closed"}
              </label>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryRestaurants.edit('${i(e.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryRestaurants.remove('${i(e.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
              </div>
            </div>
          </div>
        </article>
      `).join("")}document.getElementById("openAddRestBtn").addEventListener("click",()=>{g.reset(),document.getElementById("restEditId").value="",document.getElementById("restModalTitle").textContent="Add Restaurant Partner",a.openModal("restaurantFormModal")}),g.addEventListener("submit",o=>{o.preventDefault();const t=a.getData(),n=document.getElementById("restEditId").value,s={name:document.getElementById("restName").value.trim(),cuisine:document.getElementById("restCuisine").value.trim(),location:document.getElementById("restLocation").value.trim(),contact:document.getElementById("restContact").value.trim(),rating:Number(document.getElementById("restRating").value)||4.5,hours:document.getElementById("restHours").value.trim(),deliveryTime:document.getElementById("restEta").value.trim(),status:document.getElementById("restStatus").value,image:document.getElementById("restImage").value.trim()||`${c}assets/images/fallback-restaurant.svg`};if(!s.name||!s.cuisine||!s.location){a.showToast("Please complete required restaurant fields.","warning");return}if(n){const e=t.restaurants.findIndex(y=>y.id===n);e!==-1&&(t.restaurants[e]={...t.restaurants[e],...s}),a.logActivity(`Updated restaurant ${s.name}`,"fa-store"),a.showToast(`${s.name} updated!`,"success")}else t.restaurants.unshift({id:`RST-${101+t.restaurants.length+1}`,lat:11.01+Math.random()*.03,lng:76.95+Math.random()*.04,...s}),a.logActivity(`Added new restaurant ${s.name}`,"fa-store"),a.showToast(`${s.name} added!`,"success");a.saveData(t),a.closeModal("restaurantFormModal"),r()}),m.addEventListener("input",r),d.addEventListener("change",r),l.DeliveryRestaurants={toggleStatus(o){const t=a.getData(),n=t.restaurants.find(s=>s.id===o);n&&(n.status=n.status==="Open"?"Closed":"Open",a.saveData(t),a.logActivity(`${n.name} marked ${n.status}`,"fa-toggle-on"),a.showToast(`${n.name} is now ${n.status}.`,"info"),r())},edit(o){const t=a.getData().restaurants.find(n=>n.id===o);t&&(document.getElementById("restEditId").value=t.id,document.getElementById("restName").value=t.name,document.getElementById("restCuisine").value=t.cuisine,document.getElementById("restLocation").value=t.location,document.getElementById("restContact").value=t.contact,document.getElementById("restRating").value=t.rating,document.getElementById("restHours").value=t.hours,document.getElementById("restEta").value=t.deliveryTime,document.getElementById("restStatus").value=t.status,document.getElementById("restImage").value=t.image,document.getElementById("restModalTitle").textContent=`Edit ${t.name}`,a.openModal("restaurantFormModal"))},remove(o){const t=a.getData();t.restaurants=t.restaurants.filter(n=>n.id!==o),a.saveData(t),a.showToast("Restaurant removed.","info"),r()}},r()}document.addEventListener("DOMContentLoaded",p)})(window);
