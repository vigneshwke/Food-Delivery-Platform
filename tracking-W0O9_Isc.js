import"./auth-BghzIlXZ.js";(function(m){const d=[{step:1,title:"Order Placed",status:"Pending",eta:"32 mins",icon:"fa-receipt"},{step:2,title:"Restaurant Confirmed",status:"Preparing",eta:"28 mins",icon:"fa-store"},{step:3,title:"Food Preparing",status:"Preparing",eta:"22 mins",icon:"fa-fire-burner"},{step:4,title:"Picked Up",status:"Out for Delivery",eta:"15 mins",icon:"fa-box"},{step:5,title:"Out for Delivery",status:"Out for Delivery",eta:"8 mins",icon:"fa-motorcycle"},{step:6,title:"Delivered",status:"Delivered",eta:"Arrived",icon:"fa-circle-check"}];function $(){const u=document.getElementById("trackingRoot");if(!u||!m.DeliveryApp)return;const r=m.DeliveryApp,i=r.escapeHtml,f=document.getElementById("trackOrderInput"),h=document.getElementById("trackQuickChips");let n=null,c=new URLSearchParams(m.location.search).get("order")||"ORD-5001";function S(){const s=r.getData();h.innerHTML=s.orders.slice(0,6).map(t=>`
        <button type="button" class="btn ${t.id===c?"btn-primary":"btn-ghost"} btn-sm" data-track-chip="${i(t.id)}">
          ${i(t.id)} (${i(t.status)})
        </button>
      `).join(""),h.querySelectorAll("[data-track-chip]").forEach(t=>{t.addEventListener("click",()=>{o(),c=t.getAttribute("data-track-chip"),f.value=c,l()})})}function o(){n&&(clearInterval(n),n=null);const s=document.getElementById("toggleSimBtn");s&&(s.innerHTML='<i class="fa-solid fa-play"></i> Start Live Simulation')}function l(){S();const s=r.getData(),t=s.orders.find(a=>a.id.toLowerCase()===c.toLowerCase());if(!t){u.innerHTML=`<div class="card text-center" style="padding:40px;"><i class="fa-solid fa-magnifying-glass text-primary" style="font-size:2rem;"></i><h3 class="mt-2">Order "${i(c)}" Not Found</h3><p class="text-muted">Try selecting one of the active Order IDs above.</p></div>`;return}const e=Number(t.trackStep)||1,v=d[e-1]||d[0],g=s.restaurants.find(a=>a.name===t.restaurant)||s.restaurants[0],p=s.partners.find(a=>a.name===t.partnerName)||s.partners[0],y=(e-1)/5,x=90+y*440,k=175-Math.sin(y*Math.PI)*75;u.innerHTML=`
        <div class="card mb-3">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
            <div>
              <div style="display:flex;align-items:center;gap:10px;">
                <h2>${i(t.id)}</h2>
                ${r.statusBadge(t.status)}
              </div>
              <p class="text-muted mt-1">Customer: <strong>${i(t.customerName)}</strong> • ${i(t.address)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <div class="badge badge-orange" style="padding:8px 14px;font-size:0.86rem;">
                <i class="fa-regular fa-clock"></i> ETA: ${i(v.eta)}
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="toggleSimBtn">
                <i class="fa-solid ${n?"fa-pause":"fa-play"}"></i> ${n?"Pause Simulation":"Start Live Simulation"}
              </button>
              <button type="button" class="btn btn-ghost btn-sm" id="stepForwardBtn" ${e>=6?"disabled":""}>
                Next Stage <i class="fa-solid fa-forward-step"></i>
              </button>
            </div>
          </div>

          <!-- 6-Stage Stepper -->
          <div class="tracking-stepper">
            ${d.map(a=>`
                <div class="track-step ${a.step<e?"done":a.step===e?"current":""}">
                  <div class="track-dot"><i class="fa-solid ${a.icon}"></i></div>
                  <span>${a.step}. ${a.title}</span>
                </div>
              `).join("")}
          </div>
        </div>

        <div class="grid-2">
          <!-- Simulated Visual Map -->
          <div class="map-canvas-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:#fff;">
              <strong><i class="fa-solid fa-map-location-dot text-primary"></i> Simulated Live Delivery Route</strong>
              <span class="badge badge-info">Step ${e} / 6</span>
            </div>
            <svg viewBox="0 0 620 240" style="width:100%;height:auto;background:#0B1120;border-radius:10px;border:1px solid #26334D;">
              <!-- Grid lines -->
              <path d="M0 60 H620 M0 120 H620 M0 180 H620 M155 0 V240 M310 0 V240 M465 0 V240" stroke="#1E293B" stroke-width="1"/>
              <!-- Route Curve -->
              <path d="M90 175 Q310 25 530 175" stroke="#475569" stroke-width="5" stroke-dasharray="8 6" fill="none"/>
              <path d="M90 175 Q310 25 530 175" stroke="#F97316" stroke-width="5" stroke-dasharray="520" stroke-dashoffset="${520-y*520}" fill="none"/>
              <!-- Restaurant Pin -->
              <circle cx="90" cy="175" r="14" fill="#F97316"/>
              <text x="90" y="210" fill="#FED7AA" font-size="11" text-anchor="middle">${i(g.name)}</text>
              <!-- Customer Pin -->
              <circle cx="530" cy="175" r="14" fill="#22C55E"/>
              <text x="530" y="210" fill="#BBF7D0" font-size="11" text-anchor="middle">${i(t.customerName.split(" ")[0])}</text>
              <!-- Moving Rider Marker -->
              <circle cx="${x}" cy="${k}" r="16" fill="#3B82F6" stroke="#fff" stroke-width="3"/>
              <text x="${x}" y="${k+4}" fill="#fff" font-size="12" text-anchor="middle">🛵</text>
            </svg>
            <div class="map-legend">
              <span><i class="fa-solid fa-circle text-primary"></i> Restaurant Hub</span>
              <span><i class="fa-solid fa-circle" style="color:#3B82F6;"></i> Delivery Partner (${i(p.name)})</span>
              <span><i class="fa-solid fa-circle text-success"></i> Customer Drop-off</span>
            </div>
          </div>

          <!-- Timeline, Restaurant & Partner Info -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="card">
              <h3 class="mb-2">Restaurant & Rider Details</h3>
              <p class="mb-1"><strong>Restaurant:</strong> ${i(g.name)} (${i(g.location)})</p>
              <p class="mb-1"><strong>Order Items:</strong> ${i(t.items)}</p>
              <p class="mb-1"><strong>Assigned Partner:</strong> ${i(p.name)} • ${i(p.vehicleNumber)}</p>
              <p><strong>Partner Contact:</strong> ${i(p.phone)} (★ ${p.rating})</p>
            </div>
            <div class="card">
              <h3 class="mb-2">Order Timeline</h3>
              <div class="timeline-list">
                ${d.slice(0,e).reverse().map(a=>`
                  <div class="timeline-item">
                    <div class="timeline-icon"><i class="fa-solid ${a.icon}"></i></div>
                    <div><strong>${a.title}</strong><div class="text-muted" style="font-size:0.78rem;">Completed • Telemetry synced</div></div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      `,document.getElementById("toggleSimBtn").addEventListener("click",()=>{n?(o(),r.showToast("Tracking simulation paused.","info")):(Number(t.trackStep)>=6&&(t.trackStep=1,t.status="Pending",r.saveData(s)),n=setInterval(()=>b(t.id),1800),l(),r.showToast("Live order tracking simulation started!","success"))}),document.getElementById("stepForwardBtn").addEventListener("click",()=>b(t.id))}function b(s){const t=r.getData(),e=t.orders.find(v=>v.id===s);e&&(e.trackStep<6?(e.trackStep+=1,e.status=d[e.trackStep-1].status,r.saveData(t),e.trackStep===6&&(o(),r.logActivity(`${e.id} delivered by ${e.partnerName}`,"fa-circle-check"),r.pushNotification("Order Delivered",`${e.id} reached ${e.customerName}!`,!0),r.showToast(`${e.id} has been Delivered!`,"success")),l()):o())}document.getElementById("trackSearchForm").addEventListener("submit",s=>{s.preventDefault(),o(),c=f.value.trim(),l()}),f.value=c,l()}document.addEventListener("DOMContentLoaded",$)})(window);
