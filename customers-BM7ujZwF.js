import"./auth-BghzIlXZ.js";(function(i){function p(){const l=document.getElementById("customersTableBody");if(!l||!i.DeliveryApp)return;const d=i.DeliveryApp,o=d.escapeHtml,u=document.getElementById("custSearchInput"),c=document.getElementById("customerForm");function g(a,e){const s=a.orders.filter(n=>n.customerId===e.id||n.customerName===e.name),t=s.filter(n=>n.status!=="Cancelled").reduce((n,m)=>n+Number(m.amount),0);return{count:s.length,totalSpend:t,orders:s}}function r(){const a=d.getData(),e=u.value.trim().toLowerCase(),s=a.customers.filter(t=>e?`${t.id} ${t.name} ${t.email} ${t.phone} ${t.address}`.toLowerCase().includes(e):!0);if(!s.length){l.innerHTML='<tr><td colspan="7" class="text-center text-muted" style="padding:30px;">No customers found.</td></tr>';return}l.innerHTML=s.map(t=>{const n=g(a,t);return`
          <tr>
            <td><strong>${o(t.id)}</strong></td>
            <td><strong>${o(t.name)}</strong><div class="text-muted" style="font-size:0.78rem;">${o(t.email)}</div></td>
            <td>${o(t.phone)}</td>
            <td>${o(t.address)}</td>
            <td><span class="badge badge-info">${n.count} Orders</span></td>
            <td><strong>${d.formatINR(n.totalSpend)}</strong></td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryCustomers.view('${o(t.id)}')" title="Profile & History"><i class="fa-regular fa-eye"></i></button>
                <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryCustomers.edit('${o(t.id)}')" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="btn btn-ghost btn-sm text-danger" onclick="window.DeliveryCustomers.remove('${o(t.id)}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
              </div>
            </td>
          </tr>
        `}).join("")}document.getElementById("openAddCustBtn").addEventListener("click",()=>{c.reset(),document.getElementById("custEditId").value="",document.getElementById("custModalTitle").textContent="Add New Customer",d.openModal("customerFormModal")}),c.addEventListener("submit",a=>{a.preventDefault();const e=d.getData(),s=document.getElementById("custEditId").value,t={name:document.getElementById("custName").value.trim(),email:document.getElementById("custEmail").value.trim(),phone:document.getElementById("custPhone").value.trim(),address:document.getElementById("custAddress").value.trim()};if(!t.name||!t.email||!t.phone){d.showToast("Please enter customer name, email, and phone.","warning");return}if(s){const n=e.customers.findIndex(m=>m.id===s);n!==-1&&(e.customers[n]={...e.customers[n],...t}),d.showToast(`Customer ${t.name} updated!`,"success")}else e.customers.unshift({id:`CUST-${301+e.customers.length+1}`,regDate:new Date().toISOString().slice(0,10),...t}),d.logActivity(`Registered new customer ${t.name}`,"fa-user-plus"),d.showToast(`Customer ${t.name} added!`,"success");d.saveData(e),d.closeModal("customerFormModal"),r()}),u.addEventListener("input",r),i.DeliveryCustomers={view(a){const e=d.getData(),s=e.customers.find(n=>n.id===a);if(!s)return;const t=g(e,s);document.getElementById("custDetailBody").innerHTML=`
          <div class="mb-3">
            <h3>${o(s.name)} <span class="badge badge-orange">${o(s.id)}</span></h3>
            <p class="text-muted">${o(s.email)} • ${o(s.phone)}</p>
            <p class="text-muted">${o(s.address)} • Joined ${o(s.regDate)}</p>
          </div>
          <div style="display:flex;gap:12px;margin-bottom:16px;">
            <div class="card" style="flex:1;padding:12px;"><span>Total Orders</span><strong style="display:block;font-size:1.3rem;">${t.count}</strong></div>
            <div class="card" style="flex:1;padding:12px;"><span>Total Spending</span><strong style="display:block;font-size:1.3rem;color:var(--primary);">${d.formatINR(t.totalSpend)}</strong></div>
          </div>
          <h4 class="mb-2">Order History</h4>
          ${t.orders.length?t.orders.map(n=>`
            <div class="timeline-item" style="justify-content:space-between;">
              <div><strong>${o(n.id)}</strong> • ${o(n.restaurant)}<div class="text-muted" style="font-size:0.78rem;">${o(n.items)} (${o(n.date)})</div></div>
              <div style="text-align:right;"><strong>${d.formatINR(n.amount)}</strong><div>${d.statusBadge(n.status)}</div></div>
            </div>
          `).join(""):'<p class="text-muted">No orders placed yet.</p>'}
        `,d.openModal("custDetailModal")},edit(a){const e=d.getData().customers.find(s=>s.id===a);e&&(document.getElementById("custEditId").value=e.id,document.getElementById("custName").value=e.name,document.getElementById("custEmail").value=e.email,document.getElementById("custPhone").value=e.phone,document.getElementById("custAddress").value=e.address,document.getElementById("custModalTitle").textContent=`Edit ${e.name}`,d.openModal("customerFormModal"))},remove(a){const e=d.getData();e.customers=e.customers.filter(s=>s.id!==a),d.saveData(e),d.showToast("Customer deleted.","info"),r()}},r()}document.addEventListener("DOMContentLoaded",p)})(window);
