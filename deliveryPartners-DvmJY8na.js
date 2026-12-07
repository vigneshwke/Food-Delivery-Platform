import"./auth-BghzIlXZ.js";(function(l){function y(){const c=document.getElementById("partnersGrid");if(!c||!l.DeliveryApp)return;const n=l.DeliveryApp,r=n.escapeHtml,u=n.getAssetPrefix(),p=document.getElementById("partnerSearchInput"),g=document.getElementById("partnerStatusFilter"),v=document.getElementById("partnerForm"),f=document.getElementById("assignOrderForm");function o(){const d=n.getData(),t=p.value.trim().toLowerCase(),i=g.value,s=d.partners.filter(e=>!(i&&e.status!==i||t&&!`${e.id} ${e.name} ${e.vehicleNumber} ${e.phone}`.toLowerCase().includes(t)));if(!s.length){c.innerHTML='<div class="card text-center" style="grid-column:1 / -1;padding:36px;">No delivery partners match your filter.</div>';return}c.innerHTML=s.map(e=>`
        <article class="card">
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
            <img src="${r(e.photo)}" alt="${r(e.name)}" style="width:62px;height:62px;border-radius:50%;object-fit:cover;border:2px solid var(--primary-light);"
                 onerror="this.onerror=null; this.src='${u}assets/images/fallback-avatar.svg';">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong style="font-size:1.05rem;">${r(e.name)}</strong>
                ${n.statusBadge(e.status)}
              </div>
              <div class="text-muted" style="font-size:0.8rem;">${r(e.id)} • ★ ${e.rating} (${e.deliveries} trips)</div>
            </div>
          </div>

          <div class="text-muted" style="font-size:0.84rem;display:flex;flex-direction:column;gap:5px;margin-bottom:14px;">
            <span><i class="fa-solid fa-phone"></i> ${r(e.phone)}</span>
            <span><i class="fa-solid fa-motorcycle"></i> ${r(e.vehicleType)} (${r(e.vehicleNumber)})</span>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:12px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-primary btn-sm" onclick="window.DeliveryPartners.openAssign('${r(e.id)}')"><i class="fa-solid fa-box"></i> Assign Order</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryPartners.viewHistory('${r(e.id)}')">History</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryPartners.edit('${r(e.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryPartners.remove('${r(e.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
          </div>
        </article>
      `).join("")}document.getElementById("openAddPartnerBtn").addEventListener("click",()=>{v.reset(),document.getElementById("dpEditId").value="",document.getElementById("partnerModalTitle").textContent="Add Delivery Partner",n.openModal("partnerFormModal")}),v.addEventListener("submit",d=>{d.preventDefault();const t=n.getData(),i=document.getElementById("dpEditId").value,s={name:document.getElementById("dpName").value.trim(),phone:document.getElementById("dpPhone").value.trim(),vehicleType:document.getElementById("dpVehicleType").value,vehicleNumber:document.getElementById("dpVehicleNum").value.trim(),status:document.getElementById("dpStatus").value,rating:Number(document.getElementById("dpRating").value)||4.8,deliveries:Number(document.getElementById("dpTrips").value)||0,photo:`${u}assets/images/fallback-avatar.svg`};if(!s.name||!s.phone||!s.vehicleNumber){n.showToast("Please enter name, phone, and vehicle number.","warning");return}if(i){const e=t.partners.findIndex(a=>a.id===i);e!==-1&&(t.partners[e]={...t.partners[e],...s,photo:t.partners[e].photo}),n.showToast(`Updated ${s.name}!`,"success")}else t.partners.unshift({id:`DP-${201+t.partners.length+1}`,lat:11.01+Math.random()*.03,lng:76.95+Math.random()*.03,...s}),n.logActivity(`Onboarded delivery partner ${s.name}`,"fa-user-plus"),n.showToast(`${s.name} added to fleet!`,"success");n.saveData(t),n.closeModal("partnerFormModal"),o()}),f.addEventListener("submit",d=>{d.preventDefault();const t=n.getData(),i=document.getElementById("assignPartnerId").value,s=document.getElementById("assignOrderSelect").value,e=t.partners.find(m=>m.id===i),a=t.orders.find(m=>m.id===s);!e||!a||(a.partnerId=e.id,a.partnerName=e.name,(a.status==="Pending"||a.status==="Preparing")&&(a.status="Out for Delivery",a.trackStep=5),e.status="On Delivery",n.saveData(t),n.logActivity(`Assigned ${a.id} to ${e.name}`,"fa-motorcycle"),n.pushNotification("Partner Assigned",`${e.name} is now delivering ${a.id}.`,!0),n.showToast(`${a.id} assigned to ${e.name}!`,"success"),n.closeModal("assignOrderModal"),o())}),p.addEventListener("input",o),g.addEventListener("change",o),l.DeliveryPartners={openAssign(d){const t=n.getData(),i=t.partners.find(a=>a.id===d),s=t.orders.filter(a=>a.status!=="Delivered"&&a.status!=="Cancelled");document.getElementById("assignPartnerId").value=d,document.getElementById("assignPartnerLabel").textContent=`Assign an active order to ${i.name}:`;const e=document.getElementById("assignOrderSelect");s.length?e.innerHTML=s.map(a=>`<option value="${r(a.id)}">${r(a.id)} • ${r(a.restaurant)} (${r(a.status)})</option>`).join(""):e.innerHTML='<option value="">No active orders available</option>',n.openModal("assignOrderModal")},viewHistory(d){const t=n.getData(),i=t.partners.find(e=>e.id===d),s=t.orders.filter(e=>e.partnerId===d||e.partnerName===i.name);document.getElementById("partnerHistoryBody").innerHTML=`
          <h4 class="mb-2">${r(i.name)} (${r(i.id)}) — Recent Orders</h4>
          ${s.length?s.map(e=>`
            <div class="timeline-item" style="justify-content:space-between;">
              <div><strong>${r(e.id)}</strong> • ${r(e.restaurant)}<div class="text-muted" style="font-size:0.8rem;">${r(e.address)}</div></div>
              ${n.statusBadge(e.status)}
            </div>
          `).join(""):`<p class="text-muted">No recent order records in current log (${i.deliveries} lifetime trips).</p>`}
        `,n.openModal("partnerHistoryModal")},edit(d){const t=n.getData().partners.find(i=>i.id===d);t&&(document.getElementById("dpEditId").value=t.id,document.getElementById("dpName").value=t.name,document.getElementById("dpPhone").value=t.phone,document.getElementById("dpVehicleType").value=t.vehicleType,document.getElementById("dpVehicleNum").value=t.vehicleNumber,document.getElementById("dpStatus").value=t.status,document.getElementById("dpRating").value=t.rating,document.getElementById("dpTrips").value=t.deliveries,document.getElementById("partnerModalTitle").textContent=`Edit ${t.name}`,n.openModal("partnerFormModal"))},remove(d){const t=n.getData();t.partners=t.partners.filter(i=>i.id!==d),n.saveData(t),n.showToast("Partner removed.","info"),o()}},o()}document.addEventListener("DOMContentLoaded",y)})(window);
