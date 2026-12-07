# AgentPro – LIC Agent Management Portal

A responsive, frontend-only web application built for LIC agents to streamline client management, policy tracking, premium collection, commission calculation, renewals, claims, lead conversion, and performance reporting.

**Task ID:** `WD-LIC-001`  
**Student Code:** `DAS-LIC-001`  
**Internship Portal:** [freeinternships.in](https://freeinternships.in)

---

## 🔗 Project Links
* **Live Demo:** `[Insert Your GitHub Pages / Vercel URL Here]`
* **Video Walkthrough:** `[Insert Your YouTube Demo Video URL Here]`
* **GitHub Repository:** `[https://github.com/Hariharan417/LIC-agent-portal.git]`

---

## ✨ Key Features & Modules
1. **Role-Based Authentication:** Clean login interface supporting LIC Agent, Branch Admin, and Development Officer / Manager roles.
2. **Executive Dashboard:** Real-time KPI summary cards (Total Clients, Active Policies, Premium Collected, Total Commission), visual plan distribution bars, and LIC standard commission slab reference.
3. **Client Management (CRUD):** Add, edit, delete, and search client profiles with contact info, address, nominee details, and medical history.
4. **Policy Management (CRUD):** Create, update, and filter policies across 6 LIC plans (*Endowment, Health Insurance, Money Back, Child Plan, Pension Plan, Term Insurance*) and statuses (*Active, Pending, Matured, Lapsed, Renewal Due*).
5. **Premium Tracking:** Log incoming premium payments via UPI, Net Banking, Cheque, or Cash with receipt IDs and payment statuses.
6. **Commission Calculator & Ledger:** Instant commission estimator and ledger tracking using LIC slab rates:
   * **Year 1:** `25%`
   * **Year 2:** `15%`
   * **Year 3 – 5:** `10%`
   * **Renewal (Year 6+):** `5%`
7. **Renewal Management:** Track upcoming and due annual policy renewals and mark policies as renewed with one click.
8. **Claims Management:** Register insurance claims with amount and reason, and approve pending claims.
9. **Lead Management:** Capture prospective leads, schedule follow-up dates, and convert qualified leads directly into client records.
10. **Performance Reports & Export:** View plan-wise sum assured and annual premium volume, track lead conversion rates, and export policy reports to CSV.

---

## 🛠️ Tech Stack
* **Frontend:** HTML5, CSS3 (Responsive Grid & Flexbox, `#1E40AF` / `#FFFFFF` / `#DBEAFE` theme), Vanilla JavaScript (ES6+)
* **Icons:** Font Awesome 6
* **Storage:** Browser `localStorage` with built-in sample dataset reset

---

## 📁 Folder Structure
```text
lic-agent-portal/
├── index.html      # Semantic HTML structure for all 10 portal modules & modals
├── style.css       # Custom responsive stylesheet and theme variables
├── script.js       # State management, CRUD logic, commission math & CSV export
└── README.md       # Project documentation
```

---

## 🚀 How to Run Locally
1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/lic-agent-portal.git
   ```
2. Navigate into the project directory:
   ```bash
   cd lic-agent-portal
   ```
3. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari). No backend server or package installation is required.

---

## 🌐 Deployment (GitHub Pages)
1. Push all project files (`index.html`, `style.css`, `script.js`, `README.md`) to the root of a public GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, select the `main` branch and `/ (root)` folder, and click **Save**.
4. Access your live site at `https://<your-username>.github.io/lic-agent-portal/`.
