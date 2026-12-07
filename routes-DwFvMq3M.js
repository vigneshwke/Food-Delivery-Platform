import"./auth-BghzIlXZ.js";(function(f){function g(l,o,s,m){const r=e=>e*Math.PI/180,c=r(s-l),i=r(m-o),n=Math.sin(c/2)*Math.sin(c/2)+Math.cos(r(l))*Math.cos(r(s))*Math.sin(i/2)*Math.sin(i/2);return 6371*(2*Math.atan2(Math.sqrt(n),Math.sqrt(1-n)))}function y(){const l=document.getElementById("routesRoot");if(!l||!f.DeliveryApp)return;const o=f.DeliveryApp,s=o.escapeHtml,m=document.getElementById("routeOrderSelect"),r=document.getElementById("routePartnerSelect");function v(){const i=o.getData(),n=i.orders.filter(e=>e.status!=="Cancelled");m.innerHTML=n.map(e=>`<option value="${s(e.id)}">${s(e.id)} • ${s(e.restaurant)} → ${s(e.customerName)}</option>`).join(""),r.innerHTML=i.partners.map(e=>`<option value="${s(e.id)}">${s(e.name)} (${s(e.status)})</option>`).join("")}function c(){const i=o.getData(),n=i.orders.find(t=>t.id===m.value)||i.orders[0],e=i.partners.find(t=>t.id===r.value)||i.partners[0],d=i.restaurants.find(t=>t.name===n.restaurant)||i.restaurants[0],b=Math.max(.8,g(e.lat,e.lng,d.lat,d.lng)),x=Math.max(1.2,g(d.lat,d.lng,n.lat||d.lat+.014,n.lng||d.lng+.018)),u=b+x,h=[{id:"Route A",name:"Direct City Arterial Route",distanceKm:Number(u.toFixed(2)),trafficFactor:1,speedKmph:26,color:"#22C55E",path:"M80 190 L280 120 L540 165"},{id:"Route B",name:"Inner Ring Road Corridor",distanceKm:Number((u*1.18).toFixed(2)),trafficFactor:.92,speedKmph:28,color:"#3B82F6",path:"M80 190 Q280 35 540 165"},{id:"Route C",name:"Bypass Express Highway",distanceKm:Number((u*1.34).toFixed(2)),trafficFactor:1.08,speedKmph:31,color:"#F59E0B",path:"M80 190 Q310 265 540 165"}].map(t=>({...t,etaMins:Math.max(8,Math.round(t.distanceKm/t.speedKmph*60*t.trafficFactor))})),a=[...h].sort((t,p)=>t.distanceKm-p.distanceKm)[0];l.innerHTML=`
        <div class="grid-2 mb-3">
          <div class="map-canvas-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:#fff;">
              <strong><i class="fa-solid fa-route text-primary"></i> Coordinate Route Comparison Map</strong>
              <span class="badge badge-success">Optimal: ${a.id} (${a.distanceKm} km)</span>
            </div>
            <svg viewBox="0 0 620 260" style="width:100%;height:auto;background:#0B1120;border-radius:10px;border:1px solid #26334D;">
              <path d="M0 65 H620 M0 130 H620 M0 195 H620 M155 0 V260 M310 0 V260 M465 0 V260" stroke="#1E293B" stroke-width="1"/>
              ${h.map(t=>`
                <path d="${t.path}" stroke="${t.color}" stroke-width="${t.id===a.id?5:2.5}" stroke-dasharray="${t.id===a.id?"none":"7 5"}" fill="none" opacity="${t.id===a.id?1:.65}"/>
              `).join("")}
              <circle cx="80" cy="190" r="13" fill="#3B82F6" stroke="#fff" stroke-width="2"/>
              <text x="80" y="220" fill="#93C5FD" font-size="11" text-anchor="middle">Partner: ${s(e.name.split(" ")[0])}</text>

              <circle cx="280" cy="120" r="13" fill="#F97316" stroke="#fff" stroke-width="2"/>
              <text x="280" y="100" fill="#FED7AA" font-size="11" text-anchor="middle">${s(d.name)}</text>

              <circle cx="540" cy="165" r="13" fill="#22C55E" stroke="#fff" stroke-width="2"/>
              <text x="540" y="198" fill="#BBF7D0" font-size="11" text-anchor="middle">${s(n.customerName.split(" ")[0])}</text>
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
              Order <strong>${s(n.id)}</strong> • Pickup at <strong>${s(d.name)}</strong> (${d.lat.toFixed(3)}, ${d.lng.toFixed(3)}) → Drop at <strong>${s(n.address)}</strong>.
            </p>
            <div class="kpi-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:16px;">
              <div style="background:var(--surface-alt);padding:12px;border-radius:10px;">
                <span class="text-muted" style="font-size:0.78rem;">Shortest Distance</span>
                <strong style="display:block;font-size:1.35rem;color:var(--success);">${a.distanceKm} km</strong>
              </div>
              <div style="background:var(--surface-alt);padding:12px;border-radius:10px;">
                <span class="text-muted" style="font-size:0.78rem;">Estimated Travel Time</span>
                <strong style="display:block;font-size:1.35rem;color:var(--primary);">${a.etaMins} mins</strong>
              </div>
            </div>
            <button type="button" class="btn btn-primary" id="dispatchOptimalBtn" style="width:100%;">
              <i class="fa-solid fa-paper-plane"></i> Dispatch ${s(e.name)} via ${a.id}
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
                ${h.map(t=>`
                  <tr>
                    <td><strong>${t.id}</strong></td>
                    <td>${t.name}</td>
                    <td>${t.distanceKm} km</td>
                    <td>${t.speedKmph} km/h</td>
                    <td>${t.etaMins} mins</td>
                    <td>${t.id===a.id?'<span class="badge badge-success">Shortest Route</span>':'<span class="badge badge-neutral">Alternate</span>'}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `,document.getElementById("dispatchOptimalBtn").addEventListener("click",()=>{const t=o.getData(),p=t.orders.find($=>$.id===n.id);p&&(p.partnerId=e.id,p.partnerName=e.name,o.saveData(t)),o.logActivity(`Optimized ${n.id} via ${a.id} (${a.distanceKm} km, ${a.etaMins} mins)`,"fa-route"),o.showToast(`Dispatched ${e.name} on ${a.id} (${a.distanceKm} km)!`,"success")})}v(),document.getElementById("optimizeRouteBtn").addEventListener("click",()=>{c(),o.showToast("Shortest route computed using coordinate distances.","info")}),m.addEventListener("change",c),r.addEventListener("change",c),c()}document.addEventListener("DOMContentLoaded",y)})(window);
