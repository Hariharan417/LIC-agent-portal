// --- DEFAULT SAMPLE DATA (Matches Internship Data Structure) ---
const defaultData = {
  clients: [
    { id: 1, name: "Amit Sharma", email: "amit@email.com", phone: "+91 9876543210", address: "123, Mumbai", nominee: "Mrs. Sharma", nominee_relation: "Wife", medical_history: "No major issues" },
    { id: 2, name: "Priya Patel", email: "priya@email.com", phone: "+91 9876543211", address: "456, Delhi", nominee: "Mr. Patel", nominee_relation: "Husband", medical_history: "Diabetes" },
    { id: 3, name: "Suresh Iyer", email: "suresh@email.com", phone: "+91 9876543212", address: "78, Chennai", nominee: "Ananya Iyer", nominee_relation: "Daughter", medical_history: "No major issues" }
  ],
  policies: [
    { id: 101, client_id: 1, policy_type: "Endowment Plan", premium_amount: 12000, term: 20, sum_assured: 500000, start_date: "2025-01-15", end_date: "2045-01-15", status: "Active" },
    { id: 102, client_id: 2, policy_type: "Health Insurance", premium_amount: 18000, term: 10, sum_assured: 300000, start_date: "2024-06-10", end_date: "2034-06-10", status: "Renewal Due" },
    { id: 103, client_id: 3, policy_type: "Child Plan", premium_amount: 25000, term: 15, sum_assured: 800000, start_date: "2026-02-01", end_date: "2041-02-01", status: "Active" }
  ],
  premiums: [
    { id: 501, policy_id: 101, payment_date: "2026-01-15", amount: 12000, payment_method: "UPI / Online", status: "Paid" },
    { id: 502, policy_id: 103, payment_date: "2026-02-01", amount: 25000, payment_method: "Net Banking", status: "Paid" },
    { id: 503, policy_id: 102, payment_date: "2026-06-10", amount: 18000, payment_method: "Pending", status: "Overdue" }
  ],
  commissions: [
    { id: 901, policy_id: 101, commission_percentage: 15, commission_amount: 1800, paid_date: "2026-01-18" },
    { id: 902, policy_id: 103, commission_percentage: 25, commission_amount: 6250, paid_date: "2026-02-05" }
  ],
  claims: [
    { id: 701, policy_id: 102, claim_date: "2026-03-12", amount: 45000, status: "In Review", description: "Hospitalization reimbursement" }
  ],
  leads: [
    { id: 301, name: "Vikram Menon", contact: "+91 9123456780", interest: "Term Insurance", status: "Follow-up", follow_up_date: "2026-12-12" },
    { id: 302, name: "Kavita Nair", contact: "kavita@email.com", interest: "Pension Plan", status: "New", follow_up_date: "2026-12-15" }
  ]
};

let store = JSON.parse(localStorage.getItem("agentProData")) || JSON.parse(JSON.stringify(defaultData));

function saveStore() {
  localStorage.setItem("agentProData", JSON.stringify(store));
  renderAll();
}

// --- AUTHENTICATION ---
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("auth-user").value;
  const role = document.getElementById("auth-role").value;
  document.getElementById("logged-user-badge").innerHTML = `<i class="fa-solid fa-user-tie"></i> ${user} (${role})`;
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-wrapper").classList.remove("hidden");
  renderAll();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  document.getElementById("app-wrapper").classList.add("hidden");
  document.getElementById("auth-screen").classList.remove("hidden");
});

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  if (confirm("Reset all portal data back to default sample records?")) {
    store = JSON.parse(JSON.stringify(defaultData));
    saveStore();
  }
});

// --- NAVIGATION & MOBILE SIDEBAR ---
document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
    link.classList.add("active");

    const target = link.dataset.target;
    document.querySelectorAll(".module-section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(target).classList.add("active");
    document.getElementById("page-title").textContent = link.textContent.trim();
    document.getElementById("sidebar").classList.remove("open");
  });
});

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
});
document.getElementById("close-sidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open");
});

// --- HELPERS ---
const formatINR = (num) => "₹" + Number(num).toLocaleString("en-IN");
const getClientName = (id) => (store.clients.find(c => c.id == id) || { name: "Unknown" }).name;
const getPolicyLabel = (id) => {
  const p = store.policies.find(pol => pol.id == id);
  return p ? `#${p.id} - ${p.policy_type} (${getClientName(p.client_id)})` : `Policy #${id}`;
};

function statusBadge(status) {
  const map = {
    "Active": "badge-green", "Paid": "badge-green", "Approved": "badge-green", "Converted": "badge-green",
    "Pending": "badge-yellow", "Renewal Due": "badge-yellow", "In Review": "badge-yellow", "Follow-up": "badge-yellow",
    "Lapsed": "badge-red", "Overdue": "badge-red", "Rejected": "badge-red",
    "Matured": "badge-blue", "New": "badge-blue"
  };
  return `<span class="badge ${map[status] || "badge-blue"}">${status}</span>`;
}

// --- 1. DASHBOARD RENDER ---
function renderDashboard() {
  document.getElementById("kpi-clients").textContent = store.clients.length;
  document.getElementById("kpi-policies").textContent = store.policies.filter(p => p.status === "Active").length;

  const totalPrem = store.premiums.filter(p => p.status === "Paid").reduce((sum, p) => sum + Number(p.amount), 0);
  const totalComm = store.commissions.reduce((sum, c) => sum + Number(c.commission_amount), 0);

  document.getElementById("kpi-premiums").textContent = formatINR(totalPrem);
  document.getElementById("kpi-commission").textContent = formatINR(totalComm);

  const types = ["Endowment Plan", "Health Insurance", "Money Back Plan", "Child Plan", "Pension Plan", "Term Insurance"];
  const totalPol = store.policies.length || 1;
  document.getElementById("policy-breakdown").innerHTML = types.map(type => {
    const count = store.policies.filter(p => p.policy_type === type).length;
    const pct = Math.round((count / totalPol) * 100);
    return `
      <div class="breakdown-item">
        <div class="breakdown-header"><span>${type}</span><span>${count} (${pct}%)</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join("");
}

// --- 2. CLIENT MANAGEMENT (CRUD) ---
function renderClients() {
  const query = document.getElementById("client-search").value.toLowerCase();
  const filtered = store.clients.filter(c =>
    c.name.toLowerCase().includes(query) || c.phone.includes(query) || c.nominee.toLowerCase().includes(query)
  );

  document.getElementById("clients-tbody").innerHTML = filtered.map(c => `
    <tr>
      <td>#${c.id}</td>
      <td><strong>${c.name}</strong><br><small>${c.email}</small></td>
      <td>${c.phone}</td>
      <td>${c.address}</td>
      <td>${c.nominee} (${c.nominee_relation})</td>
      <td>${c.medical_history}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openClientModal(${c.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteClient(${c.id})"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("client-search").addEventListener("input", renderClients);

function openClientModal(id = null) {
  document.getElementById("client-form").reset();
  document.getElementById("client-id").value = id || "";
  document.getElementById("client-modal-title").textContent = id ? "Edit Client" : "Add New Client";
  if (id) {
    const c = store.clients.find(item => item.id == id);
    document.getElementById("client-name").value = c.name;
    document.getElementById("client-email").value = c.email;
    document.getElementById("client-phone").value = c.phone;
    document.getElementById("client-address").value = c.address;
    document.getElementById("client-nominee").value = c.nominee;
    document.getElementById("client-relation").value = c.nominee_relation;
    document.getElementById("client-medical").value = c.medical_history;
  }
  document.getElementById("client-modal").classList.remove("hidden");
}

document.getElementById("client-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("client-id").value;
  const payload = {
    id: id ? Number(id) : Date.now(),
    name: document.getElementById("client-name").value,
    email: document.getElementById("client-email").value,
    phone: document.getElementById("client-phone").value,
    address: document.getElementById("client-address").value,
    nominee: document.getElementById("client-nominee").value,
    nominee_relation: document.getElementById("client-relation").value,
    medical_history: document.getElementById("client-medical").value
  };
  if (id) {
    const idx = store.clients.findIndex(c => c.id == id);
    store.clients[idx] = payload;
  } else {
    store.clients.push(payload);
  }
  closeModals();
  saveStore();
});

function deleteClient(id) {
  if (confirm("Delete this client?")) {
    store.clients = store.clients.filter(c => c.id !== id);
    saveStore();
  }
}

// --- 3. POLICY MANAGEMENT (CRUD) ---
function renderPolicies() {
  const typeFilter = document.getElementById("policy-type-filter").value;
  const statusFilter = document.getElementById("policy-status-filter").value;

  const filtered = store.policies.filter(p =>
    (typeFilter === "All" || p.policy_type === typeFilter) &&
    (statusFilter === "All" || p.status === statusFilter)
  );

  document.getElementById("policies-tbody").innerHTML = filtered.map(p => `
    <tr>
      <td>#${p.id}</td>
      <td>${getClientName(p.client_id)}</td>
      <td><strong>${p.policy_type}</strong></td>
      <td>${formatINR(p.premium_amount)}/yr</td>
      <td>${p.term} Yrs</td>
      <td>${formatINR(p.sum_assured)}</td>
      <td><small>${p.start_date} to ${p.end_date}</small></td>
      <td>${statusBadge(p.status)}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openPolicyModal(${p.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deletePolicy(${p.id})"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("policy-type-filter").addEventListener("change", renderPolicies);
document.getElementById("policy-status-filter").addEventListener("change", renderPolicies);

function openPolicyModal(id = null) {
  document.getElementById("policy-form").reset();
  document.getElementById("policy-client-id").innerHTML = store.clients.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
  document.getElementById("policy-id").value = id || "";
  document.getElementById("policy-modal-title").textContent = id ? "Edit Policy" : "Create New Policy";

  if (id) {
    const p = store.policies.find(item => item.id == id);
    document.getElementById("policy-client-id").value = p.client_id;
    document.getElementById("policy-type").value = p.policy_type;
    document.getElementById("policy-status").value = p.status;
    document.getElementById("policy-premium").value = p.premium_amount;
    document.getElementById("policy-term").value = p.term;
    document.getElementById("policy-sum").value = p.sum_assured;
    document.getElementById("policy-start").value = p.start_date;
    document.getElementById("policy-end").value = p.end_date;
  }
  document.getElementById("policy-modal").classList.remove("hidden");
}

document.getElementById("policy-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("policy-id").value;
  const payload = {
    id: id ? Number(id) : Math.floor(100 + Math.random() * 900),
    client_id: Number(document.getElementById("policy-client-id").value),
    policy_type: document.getElementById("policy-type").value,
    status: document.getElementById("policy-status").value,
    premium_amount: Number(document.getElementById("policy-premium").value),
    term: Number(document.getElementById("policy-term").value),
    sum_assured: Number(document.getElementById("policy-sum").value),
    start_date: document.getElementById("policy-start").value,
    end_date: document.getElementById("policy-end").value
  };
  if (id) {
    const idx = store.policies.findIndex(p => p.id == id);
    store.policies[idx] = payload;
  } else {
    store.policies.push(payload);
  }
  closeModals();
  saveStore();
});

function deletePolicy(id) {
  if (confirm("Delete this policy?")) {
    store.policies = store.policies.filter(p => p.id !== id);
    saveStore();
  }
}

function closeModals() {
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
}

// --- 4. PREMIUM TRACKING ---
function renderPremiums() {
  const options = store.policies.map(p => `<option value="${p.id}">${getPolicyLabel(p.id)} - ${formatINR(p.premium_amount)}</option>`).join("");
  document.getElementById("prem-policy-id").innerHTML = options;
  document.getElementById("comm-policy-id").innerHTML = options;
  document.getElementById("claim-policy-id").innerHTML = options;

  document.getElementById("premiums-tbody").innerHTML = store.premiums.map(pr => `
    <tr>
      <td>#RCP-${pr.id}</td>
      <td>${getPolicyLabel(pr.policy_id)}</td>
      <td>${pr.payment_date}</td>
      <td><strong>${formatINR(pr.amount)}</strong></td>
      <td>${pr.payment_method}</td>
      <td>${statusBadge(pr.status)}</td>
    </tr>
  `).join("");
}

document.getElementById("premium-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.premiums.unshift({
    id: Math.floor(500 + Math.random() * 500),
    policy_id: Number(document.getElementById("prem-policy-id").value),
    amount: Number(document.getElementById("prem-amount").value),
    payment_method: document.getElementById("prem-method").value,
    payment_date: document.getElementById("prem-date").value,
    status: document.getElementById("prem-status").value
  });
  e.target.reset();
  saveStore();
});

// --- 5. COMMISSION CALCULATOR & LEDGER ---
document.getElementById("calc-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const prem = Number(document.getElementById("calc-premium").value);
  const rate = Number(document.getElementById("calc-year").value);
  const earned = (prem * rate) / 100;
  document.getElementById("calc-output").innerHTML = `Estimated Commission: <strong>${formatINR(earned)}</strong> (${rate}%)`;
});

document.getElementById("add-comm-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const polId = Number(document.getElementById("comm-policy-id").value);
  const rate = Number(document.getElementById("comm-rate").value);
  const pol = store.policies.find(p => p.id === polId);
  const earned = (pol.premium_amount * rate) / 100;

  store.commissions.unshift({
    id: Math.floor(900 + Math.random() * 900),
    policy_id: polId,
    commission_percentage: rate,
    commission_amount: earned,
    paid_date: new Date().toISOString().split("T")[0]
  });
  saveStore();
});

function renderCommissions() {
  document.getElementById("commissions-tbody").innerHTML = store.commissions.map(c => {
    const pol = store.policies.find(p => p.id === c.policy_id) || { premium_amount: 0 };
    return `
      <tr>
        <td>#COM-${c.id}</td>
        <td>${getPolicyLabel(c.policy_id)}</td>
        <td>${formatINR(pol.premium_amount)}</td>
        <td><span class="badge badge-blue">${c.commission_percentage}%</span></td>
        <td><strong>${formatINR(c.commission_amount)}</strong></td>
        <td>${c.paid_date}</td>
      </tr>
    `;
  }).join("");
}

// --- 6. RENEWAL MANAGEMENT ---
function renderRenewals() {
  document.getElementById("renewals-tbody").innerHTML = store.policies.map(p => `
    <tr>
      <td>#${p.id}</td>
      <td>${getClientName(p.client_id)}</td>
      <td>${p.policy_type}</td>
      <td>${p.start_date.slice(5)} (Annual)</td>
      <td>${formatINR(p.premium_amount)}</td>
      <td>${statusBadge(p.status)}</td>
      <td>
        <button class="btn btn-primary btn-sm" onclick="markRenewed(${p.id})">Send Reminder / Renew</button>
      </td>
    </tr>
  `).join("");
}

function markRenewed(id) {
  const pol = store.policies.find(p => p.id === id);
  if (pol) {
    pol.status = "Active";
    alert(`Renewal reminder logged & Policy #${id} marked Active!`);
    saveStore();
  }
}

// --- 7. CLAIMS MANAGEMENT ---
document.getElementById("claim-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.claims.unshift({
    id: Math.floor(700 + Math.random() * 300),
    policy_id: Number(document.getElementById("claim-policy-id").value),
    amount: Number(document.getElementById("claim-amount").value),
    description: document.getElementById("claim-desc").value,
    claim_date: new Date().toISOString().split("T")[0],
    status: "In Review"
  });
  e.target.reset();
  saveStore();
});

function renderClaims() {
  document.getElementById("claims-tbody").innerHTML = store.claims.map(cl => `
    <tr>
      <td>#CLM-${cl.id}</td>
      <td>${getPolicyLabel(cl.policy_id)}</td>
      <td>${cl.claim_date}</td>
      <td><strong>${formatINR(cl.amount)}</strong></td>
      <td>${cl.description}</td>
      <td>${statusBadge(cl.status)}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="approveClaim(${cl.id})">Approve</button>
      </td>
    </tr>
  `).join("");
}

function approveClaim(id) {
  const cl = store.claims.find(c => c.id === id);
  if (cl) { cl.status = "Approved"; saveStore(); }
}

// --- 8. LEAD MANAGEMENT ---
document.getElementById("lead-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.leads.unshift({
    id: Math.floor(300 + Math.random() * 300),
    name: document.getElementById("lead-name").value,
    contact: document.getElementById("lead-contact").value,
    interest: document.getElementById("lead-interest").value,
    follow_up_date: document.getElementById("lead-followup").value,
    status: "New"
  });
  e.target.reset();
  saveStore();
});

function renderLeads() {
  document.getElementById("leads-tbody").innerHTML = store.leads.map(l => `
    <tr>
      <td>#LD-${l.id}</td>
      <td><strong>${l.name}</strong></td>
      <td>${l.contact}</td>
      <td>${l.interest}</td>
      <td>${l.follow_up_date}</td>
      <td>${statusBadge(l.status)}</td>
      <td>
        ${l.status !== "Converted" ? `<button class="btn btn-primary btn-sm" onclick="convertLead(${l.id})">Convert to Client</button>` : "—"}
      </td>
    </tr>
  `).join("");
}

function convertLead(id) {
  const lead = store.leads.find(l => l.id === id);
  if (lead) {
    lead.status = "Converted";
    store.clients.push({
      id: Date.now(),
      name: lead.name,
      email: lead.contact.includes("@") ? lead.contact : "pending@email.com",
      phone: lead.contact,
      address: "Address Pending",
      nominee: "Nominee Pending",
      nominee_relation: "Spouse",
      medical_history: "No major issues"
    });
    alert(`${lead.name} converted to Client Management!`);
    saveStore();
  }
}

// --- 9. PERFORMANCE REPORTS & CSV EXPORT ---
function renderReports() {
  const totalSumAssured = store.policies.reduce((s, p) => s + Number(p.sum_assured), 0);
  const conversionRate = store.leads.length
    ? Math.round((store.leads.filter(l => l.status === "Converted").length / store.leads.length) * 100)
    : 0;

  document.getElementById("report-summary-cards").innerHTML = `
    <div class="kpi-card"><div class="kpi-icon"><i class="fa-solid fa-shield-halved"></i></div><div><p class="kpi-label">Total Sum Assured</p><h3>${formatINR(totalSumAssured)}</h3></div></div>
    <div class="kpi-card"><div class="kpi-icon"><i class="fa-solid fa-bullseye"></i></div><div><p class="kpi-label">Lead Conversion Rate</p><h3>${conversionRate}%</h3></div></div>
  `;

  const types = ["Endowment Plan", "Health Insurance", "Money Back Plan", "Child Plan", "Pension Plan", "Term Insurance"];
  document.getElementById("report-tbody").innerHTML = types.map(type => {
    const matching = store.policies.filter(p => p.policy_type === type);
    const sum = matching.reduce((s, p) => s + Number(p.sum_assured), 0);
    const prem = matching.reduce((s, p) => s + Number(p.premium_amount), 0);
    return `<tr><td>${type}</td><td>${matching.length}</td><td>${formatINR(sum)}</td><td>${formatINR(prem)}</td></tr>`;
  }).join("");
}

function exportCSV() {
  let csv = "Policy ID,Client Name,Policy Type,Annual Premium,Sum Assured,Status\n";
  store.policies.forEach(p => {
    csv += `${p.id},"${getClientName(p.client_id)}",${p.policy_type},${p.premium_amount},${p.sum_assured},${p.status}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "AgentPro_LIC_Report.csv";
  a.click();
}

function renderAll() {
  renderDashboard();
  renderClients();
  renderPolicies();
  renderPremiums();
  renderCommissions();
  renderRenewals();
  renderClaims();
  renderLeads();
  renderReports();
}

renderAll();
