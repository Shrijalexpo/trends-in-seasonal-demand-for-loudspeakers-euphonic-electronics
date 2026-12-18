const MONTHLY_DATA = [
  { m: "Apr-24", sales: 163181, qty: 7459, peak: false },
  { m: "May-24", sales: 159250, qty: 8084, peak: false },
  { m: "Jun-24", sales: 212222, qty: 9040, peak: false },
  { m: "Jul-24", sales: 141465, qty: 7068, peak: false },
  { m: "Aug-24", sales: 228806, qty: 10714, peak: false },
  { m: "Sep-24", sales: 184429, qty: 8719, peak: false },
  { m: "Oct-24", sales: 228174, qty: 10068, peak: true },
  { m: "Nov-24", sales: 220900, qty: 10057, peak: true },
  { m: "Dec-24", sales: 180750, qty: 8516, peak: false },
  { m: "Jan-25", sales: 181294, qty: 9257, peak: false },
  { m: "Feb-25", sales: 164523, qty: 7360, peak: false },
  { m: "Mar-25", sales: 249334, qty: 11398, peak: true },
  { m: "Apr-25", sales: null, qty: null, peak: false },
  { m: "May-25", sales: 94422, qty: 3340, peak: false },
  { m: "Jun-25", sales: 128285, qty: 5500, peak: false },
  { m: "Jul-25", sales: 247745, qty: 12197, peak: false },
  { m: "Aug-25", sales: 197492, qty: 8841, peak: false },
  { m: "Sep-25", sales: 163732, qty: 7656, peak: false },
  { m: "Oct-25", sales: 200006, qty: 8601, peak: true },
  { m: "Nov-25", sales: 199749, qty: 9751, peak: true },
  { m: "Dec-25", sales: 127985, qty: 6778, peak: false },
  { m: "Jan-26", sales: 140720, qty: 5992, peak: false },
  { m: "Feb-26", sales: 197234, qty: 8160, peak: false },
  { m: "Mar-26", sales: 234196, qty: 10112, peak: true }
];

const OVERTIME_DATA = [
  { m: "May-25", sales: 94422, ot: 6.20 },
  { m: "Jun-25", sales: 128285, ot: 4.88 },
  { m: "Jul-25", sales: 247745, ot: 9.50 },
  { m: "Aug-25", sales: 197492, ot: 12.65 },
  { m: "Sep-25", sales: 163732, ot: 16.45 },
  { m: "Oct-25", sales: 200006, ot: 19.28 },
  { m: "Nov-25", sales: 199749, ot: 24.35 },
  { m: "Dec-25", sales: 127985, ot: 13.11 },
  { m: "Jan-26", sales: 140720, ot: 3.93 },
  { m: "Feb-26", sales: 197234, ot: 17.38 },
  { m: "Mar-26", sales: 234196, ot: 13.54 }
];

const CUSTOMERS = [
  { name: "Customer AP", share: 38.18, sales: "₹16.21L" },
  { name: "Customer SS", share: 14.22, sales: "₹6.04L" },
  { name: "Customer SE", share: 11.88, sales: "₹5.04L" },
  { name: "Customer AES", share: 7.33, sales: "₹3.11L" },
  { name: "Customer MC", share: 6.22, sales: "₹2.64L" },
  { name: "Other 20 Customers", share: 22.17, sales: "₹9.41L" }
];

function renderMonthlyChart() {
  const el = document.getElementById("chart-monthly");
  if (!el) return;
  const W = 860, H = 290, padL = 58, padR = 20, padT = 22, padB = 46;
  const maxSales = 260000;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const barW = plotW / MONTHLY_DATA.length - 6;

  let bars = "", labels = "", grid = "";
  [0, 100000, 200000, 250000].forEach(v => {
    const y = padT + plotH - (v / maxSales) * plotH;
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12" />`;
    grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity="0.65">₹${(v/100000).toFixed(1)}L</text>`;
  });

  MONTHLY_DATA.forEach((d, i) => {
    const x = padL + i * (plotW / MONTHLY_DATA.length) + 3;
    if (d.sales !== null) {
      const h = (d.sales / maxSales) * plotH;
      const y = padT + plotH - h;
      const fill = d.peak ? "#800000" : "#2563eb";
      bars += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${fill}" opacity="0.88"><title>${d.m}: ₹${d.sales.toLocaleString("en-IN")} (${d.qty.toLocaleString("en-IN")} units)</title></rect>`;
    } else {
      bars += `<text x="${x + barW/2}" y="${padT + plotH - 8}" text-anchor="middle" font-size="10" fill="#b45309">N/A</text>`;
    }
    if (i % 2 === 0 || d.m === "Mar-26") {
      labels += `<text x="${x + barW/2}" y="${H - 16}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.72">${d.m}</text>`;
    }
  });

  el.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly Net Sales Bar Chart">
    ${grid}${bars}${labels}
    <rect x="${W - 255}" y="4" width="11" height="11" rx="2" fill="#800000" opacity="0.88"/>
    <text x="${W - 240}" y="13" font-size="11" fill="currentColor" opacity="0.8">Selected Peak (Mar/Oct/Nov)</text>
    <rect x="${W - 95}" y="4" width="11" height="11" rx="2" fill="#2563eb" opacity="0.88"/>
    <text x="${W - 80}" y="13" font-size="11" fill="currentColor" opacity="0.8">Other Months</text>
  </svg>`;
}

function renderCustomerChart() {
  const el = document.getElementById("chart-customers");
  if (!el) return;
  const W = 760, rowH = 34, padL = 180, padR = 90, padT = 10;
  const H = padT + CUSTOMERS.length * rowH + 10;
  const maxShare = 42;
  const plotW = W - padL - padR;

  let rows = "";
  CUSTOMERS.forEach((c, i) => {
    const y = padT + i * rowH;
    const w = (c.share / maxShare) * plotW;
    const fill = i < 3 ? "#800000" : "#64748b";
    rows += `<text x="${padL - 10}" y="${y + 18}" text-anchor="end" font-size="12.5" fill="currentColor">${c.name}</text>`;
    rows += `<rect x="${padL}" y="${y + 4}" width="${w}" height="20" rx="4" fill="${fill}" opacity="0.88" />`;
    rows += `<text x="${padL + w + 8}" y="${y + 18}" font-size="12" font-weight="600" fill="currentColor">${c.share.toFixed(1)}% (${c.sales})</text>`;
  });

  el.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Customer Concentration Chart">${rows}</svg>`;
}

function renderOvertimeChart() {
  const el = document.getElementById("chart-overtime");
  if (!el) return;
  const W = 820, H = 260, padL = 56, padR = 54, padT = 22, padB = 38;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const maxSales = 260000, maxOt = 28;
  const step = plotW / OVERTIME_DATA.length;

  let bars = "", linePts = [], dots = "", labels = "", grid = "";
  [0, 100000, 200000].forEach(v => {
    const y = padT + plotH - (v / maxSales) * plotH;
    grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12" />`;
    grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity="0.65">₹${(v/100000).toFixed(1)}L</text>`;
  });

  OVERTIME_DATA.forEach((d, i) => {
    const cx = padL + i * step + step / 2;
    const bh = (d.sales / maxSales) * plotH;
    const by = padT + plotH - bh;
    bars += `<rect x="${cx - 16}" y="${by}" width="32" height="${bh}" rx="3" fill="#3b82f6" opacity="0.35"><title>${d.m}: ₹${d.sales.toLocaleString("en-IN")} | ${d.ot} hrs OT</title></rect>`;
    const oy = padT + plotH - (d.ot / maxOt) * plotH;
    linePts.push(`${cx},${oy}`);
    dots += `<circle cx="${cx}" cy="${oy}" r="4.5" fill="#0f766e" /><text x="${cx}" y="${oy - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">${d.ot}h</text>`;
    labels += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.75">${d.m}</text>`;
  });

  el.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sales vs Allocated Overtime">
    ${grid}${bars}
    <polyline fill="none" stroke="#0f766e" stroke-width="2.5" points="${linePts.join(" ")}" />
    ${dots}${labels}
  </svg>`;
}

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("bdm-wiki-theme");
if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    localStorage.setItem("bdm-wiki-theme", isDark ? "light" : "dark");
  });
}

// Mobile drawer
const menuBtn = document.getElementById("menu-toggle");
const sidebar = document.querySelector(".sidebar");
if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach(a =>
    a.addEventListener("click", () => sidebar.classList.remove("open"))
  );
}

// Wiki instant search filter
const searchInput = document.getElementById("wiki-search");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll("section.wiki-section").forEach(sec => {
      const match = !q || sec.textContent.toLowerCase().includes(q);
      sec.classList.toggle("hidden-by-search", !match);
    });
  });
}

renderMonthlyChart();
renderCustomerChart();
renderOvertimeChart();
