import"./auth-BghzIlXZ.js";(function(r){function g(){if(!document.getElementById("dashKpiGrid")||!r.DeliveryApp)return;const n=r.DeliveryApp,t=n.getData(),s=n.escapeHtml,u=t.orders.length,i=t.orders.filter(e=>e.status!=="Cancelled").reduce((e,c)=>e+Number(c.amount),0),d=t.orders.filter(e=>["Pending","Preparing","Out for Delivery"].includes(e.status)).length,o=t.restaurants.length,a=t.customers.length,m=t.partners.filter(e=>e.status==="Available").length;document.getElementById("kpiTotalOrders").textContent=u,document.getElementById("kpiTotalRevenue").textContent=n.formatINR(i),document.getElementById("kpiActiveDeliveries").textContent=d,document.getElementById("kpiTotalRestaurants").textContent=o,document.getElementById("kpiTotalCustomers").textContent=a,document.getElementById("kpiAvailablePartners").textContent=m;const p=document.getElementById("dashRecentOrdersBody");p.innerHTML=t.orders.slice(0,6).map(e=>`
      <tr>
        <td><strong>${s(e.id)}</strong></td>
        <td>${s(e.customerName)}</td>
        <td>${s(e.restaurant)}</td>
        <td>${n.formatINR(e.amount)}</td>
        <td>${n.statusBadge(e.status)}</td>
        <td><a href="tracking.html?order=${s(e.id)}" class="btn btn-ghost btn-sm"><i class="fa-solid fa-location-crosshairs"></i> Track</a></td>
      </tr>
    `).join("");const l={};t.orders.forEach(e=>{e.status!=="Cancelled"&&(l[e.restaurant]=(l[e.restaurant]||0)+Number(e.amount))});const f=[...t.restaurants].sort((e,c)=>(l[c.name]||0)-(l[e.name]||0)).slice(0,5);document.getElementById("dashTopRestaurants").innerHTML=f.map(e=>`
      <div class="timeline-item" style="justify-content:space-between;align-items:center;">
        <div>
          <strong>${s(e.name)}</strong>
          <div class="text-muted" style="font-size:0.8rem;">${s(e.cuisine)} • ★ ${e.rating}</div>
        </div>
        <div style="text-align:right;">
          <strong class="text-primary">${n.formatINR(l[e.name]||0)}</strong>
          <div>${n.statusBadge(e.status)}</div>
        </div>
      </div>
    `).join("");const y=[...t.partners].sort((e,c)=>c.deliveries-e.deliveries).slice(0,5);document.getElementById("dashPartnerPerf").innerHTML=y.map(e=>`
      <div class="timeline-item" style="justify-content:space-between;align-items:center;">
        <div>
          <strong>${s(e.name)}</strong>
          <div class="text-muted" style="font-size:0.8rem;">${e.deliveries} deliveries • ★ ${e.rating}</div>
        </div>
        ${n.statusBadge(e.status)}
      </div>
    `).join(""),document.getElementById("dashActivities").innerHTML=t.activities.slice(0,6).map(e=>`
      <div class="timeline-item">
        <div class="timeline-icon"><i class="fa-solid ${s(e.icon||"fa-bolt")}"></i></div>
        <div>
          <div style="font-size:0.86rem;">${s(e.text)}</div>
          <span class="text-muted" style="font-size:0.76rem;">${s(e.time)}</span>
        </div>
      </div>
    `).join(""),v(t)}function v(n){if(typeof r.Chart>"u")return;const t=document.getElementById("dailyRevenueChart");if(t){const i=["Dec 01","Dec 02","Dec 03","Dec 04","Dec 05","Dec 06","Dec 07"],d=n.orders.filter(a=>a.date==="2026-12-07"&&a.status!=="Cancelled").reduce((a,m)=>a+Number(m.amount),0),o=[4200,5150,4800,6100,5400,7250,Math.max(d,2770)];new r.Chart(t,{type:"line",data:{labels:i,datasets:[{label:"Daily Revenue (₹)",data:o,borderColor:"#F97316",backgroundColor:"rgba(249, 115, 22, 0.16)",fill:!0,tension:.36,borderWidth:3}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}})}const s=document.getElementById("orderStatusChart");if(s){const i=["Pending","Preparing","Out for Delivery","Delivered","Cancelled"],d=i.map(o=>n.orders.filter(a=>a.status===o).length);new r.Chart(s,{type:"doughnut",data:{labels:i,datasets:[{data:d,backgroundColor:["#F59E0B","#FB923C","#3B82F6","#22C55E","#EF4444"]}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom"}}}})}const u=document.getElementById("weeklyOrdersChart");u&&new r.Chart(u,{type:"bar",data:{labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],datasets:[{label:"Orders Completed",data:[38,44,41,53,68,82,n.orders.length+54],backgroundColor:"#1A1A2E",hoverBackgroundColor:"#F97316",borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}}}})}document.addEventListener("DOMContentLoaded",g)})(window);
