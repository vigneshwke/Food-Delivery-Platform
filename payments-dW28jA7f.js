import"./auth-BghzIlXZ.js";(function(l){function I(){const f=document.getElementById("paymentsTableBody");if(!f||!l.DeliveryApp)return;const e=l.DeliveryApp,o=e.escapeHtml,y=document.getElementById("paySearchInput"),g=document.getElementById("payStatusFilter"),p=document.getElementById("payMethodFilter");function r(){const a=e.getData(),s=y.value.trim().toLowerCase(),n=g.value,d=p.value,m=a.transactions.filter(t=>t.status==="Successful").reduce((t,c)=>t+Number(c.amount),0),i=a.transactions.filter(t=>t.status==="Pending").reduce((t,c)=>t+Number(c.amount),0),u=a.transactions.filter(t=>t.status==="Refunded").reduce((t,c)=>t+Number(c.amount),0),b=a.transactions.filter(t=>t.status==="Failed").length;document.getElementById("payKpiPaid").textContent=e.formatINR(m),document.getElementById("payKpiPending").textContent=e.formatINR(i),document.getElementById("payKpiRefunded").textContent=e.formatINR(u),document.getElementById("payKpiFailed").textContent=b;const $=a.transactions.filter(t=>!(n&&t.status!==n||d&&t.method!==d||s&&!`${t.id} ${t.orderId} ${t.customer} ${t.method}`.toLowerCase().includes(s)));if(!$.length){f.innerHTML='<tr><td colspan="8" class="text-center text-muted" style="padding:30px;">No transactions match your filters.</td></tr>';return}f.innerHTML=$.map(t=>`
        <tr>
          <td><strong>${o(t.id)}</strong></td>
          <td>${o(t.orderId)}</td>
          <td>${o(t.customer)}</td>
          <td>${o(t.method)}</td>
          <td><strong>${e.formatINR(t.amount)}</strong></td>
          <td>${o(t.date)}</td>
          <td>${e.statusBadge(t.status)}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost btn-sm" onclick="window.DeliveryPayments.viewTxn('${o(t.id)}')" title="Details"><i class="fa-regular fa-eye"></i></button>
              ${t.status==="Pending"||t.status==="Failed"?`<button type="button" class="btn btn-success btn-sm" onclick="window.DeliveryPayments.processPayment('${o(t.id)}')">Process</button>`:""}
              ${t.status==="Successful"?`<button type="button" class="btn btn-outline btn-sm" onclick="window.DeliveryPayments.refundPayment('${o(t.id)}')">Refund</button>`:""}
            </div>
          </td>
        </tr>
      `).join("")}document.getElementById("simPaymentForm").addEventListener("submit",a=>{a.preventDefault();const s=e.getData(),n=document.getElementById("simPayOrderId").value.trim()||"ORD-5001",d=document.getElementById("simPayCustomer").value.trim(),m=document.getElementById("simPayMethod").value,i=Number(document.getElementById("simPayAmount").value)||0;if(!d||i<=0){e.showToast("Enter customer name and valid amount.","warning");return}const u=`TXN-${9010+s.transactions.length+1}`;s.transactions.unshift({id:u,orderId:n,customer:d,method:m,amount:i,date:new Date().toISOString().slice(0,10),status:"Successful"}),e.saveData(s),e.logActivity(`Simulated ${m} payment ${u} (${e.formatINR(i)})`,"fa-credit-card"),e.pushNotification("Payment Processed",`${u} for ${n} succeeded (${e.formatINR(i)}).`,!0),e.showToast(`Payment ${u} processed successfully!`,"success"),e.closeModal("simPaymentModal"),r()}),[y,g,p].forEach(a=>{a.addEventListener("input",r),a.addEventListener("change",r)}),l.DeliveryPayments={viewTxn(a){const s=e.getData().transactions.find(n=>n.id===a);s&&(document.getElementById("txnDetailBody").innerHTML=`
          <div style="display:flex;justify-content:space-between;align-items:center;" class="mb-2">
            <h3>${o(s.id)}</h3>
            ${e.statusBadge(s.status)}
          </div>
          <p class="mb-1"><strong>Order ID:</strong> ${o(s.orderId)}</p>
          <p class="mb-1"><strong>Customer:</strong> ${o(s.customer)}</p>
          <p class="mb-1"><strong>Payment Method:</strong> ${o(s.method)}</p>
          <p class="mb-1"><strong>Amount:</strong> ${e.formatINR(s.amount)}</p>
          <p><strong>Transaction Date:</strong> ${o(s.date)}</p>
        `,e.openModal("txnDetailModal"))},processPayment(a){const s=e.getData(),n=s.transactions.find(d=>d.id===a);n&&(n.status="Successful",e.saveData(s),e.logActivity(`Processed payment ${n.id} (${e.formatINR(n.amount)})`,"fa-check"),e.showToast(`${n.id} marked Successful!`,"success"),r())},refundPayment(a){const s=e.getData(),n=s.transactions.find(d=>d.id===a);n&&(n.status="Refunded",e.saveData(s),e.logActivity(`Issued refund for ${n.id} (${e.formatINR(n.amount)})`,"fa-rotate-left"),e.pushNotification("Refund Simulated",`Refunded ${e.formatINR(n.amount)} to ${n.customer} (${n.id}).`,!0),e.showToast(`Refund issued for ${n.id}!`,"warning"),r())}},r()}document.addEventListener("DOMContentLoaded",I)})(window);
