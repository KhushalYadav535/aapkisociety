import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg: "#060912",
  surface: "#0D1220",
  card: "#111827",
  cardHover: "#151f33",
  border: "#1a2540",
  borderLight: "#1e2d4a",
  // Accent system
  orange: "#FF6B35",
  orangeSoft: "rgba(255,107,53,0.12)",
  teal: "#00C9A7",
  tealSoft: "rgba(0,201,167,0.1)",
  blue: "#4A9EFF",
  blueSoft: "rgba(74,158,255,0.1)",
  gold: "#F5A623",
  goldSoft: "rgba(245,166,35,0.1)",
  red: "#FF4560",
  redSoft: "rgba(255,69,96,0.1)",
  green: "#00E096",
  greenSoft: "rgba(0,224,150,0.1)",
  purple: "#A78BFA",
  purpleSoft: "rgba(167,139,250,0.1)",
  // Text
  text: "#E2EAF8",
  textSub: "#94A3B8",
  textMuted: "#4A5568",
};

const FONT = "'Inter', 'DM Sans', sans-serif";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: ${C.surface}; }
    ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 4px; }
    input, button, select, textarea { font-family: ${FONT}; }
    @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes slideIn { from{transform:translateX(-8px);opacity:0} to{transform:translateX(0);opacity:1} }
    @keyframes barGrow { from{width:0} to{width:var(--w)} }
    @keyframes glow { 0%,100%{box-shadow:0 0 8px rgba(0,201,167,0.2)} 50%{box-shadow:0 0 20px rgba(0,201,167,0.5)} }
    .nav-item:hover { background: ${C.orangeSoft} !important; color: ${C.orange} !important; }
    .card-hover:hover { background: ${C.cardHover} !important; border-color: ${C.borderLight} !important; }
    .btn:hover { filter: brightness(1.15); transform: translateY(-1px); }
    .btn { transition: all 0.15s ease; cursor: pointer; }
    .fade-in { animation: fadeIn 0.35s ease both; }
    .table-row:hover td { background: ${C.surface} !important; }
  `}</style>
);

// ─── PRIMITIVE COMPONENTS ─────────────────────────────────────────────────────
function Badge({ color = "blue", children, dot }) {
  const map = { blue: C.blue, teal: C.teal, green: C.green, gold: C.gold, red: C.red, orange: C.orange, purple: C.purple, muted: C.textMuted };
  const col = map[color] || C.blue;
  return (
    <span style={{ background: col + "22", color: col, border: `1px solid ${col}33`, borderRadius: 6, padding: "2px 9px", fontSize: 10, fontWeight: 700, letterSpacing: 0.6, display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}>
      {dot && <span style={{ width: 5, height: 5, borderRadius: "50%", background: col, display: "inline-block" }} />}
      {children}
    </span>
  );
}

function Card({ children, style = {}, glow, onClick, className = "" }) {
  return (
    <div onClick={onClick} className={`${className} ${onClick ? "card-hover" : ""}`} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 22px", boxShadow: glow ? `0 0 32px ${glow}18` : "0 1px 3px rgba(0,0,0,0.4)", cursor: onClick ? "pointer" : "default", transition: "all 0.2s ease", ...style }}>
      {children}
    </div>
  );
}

function StatCard({ icon, label, value, sub, color = C.teal, trend, small }) {
  return (
    <Card glow={color} style={{ flex: 1, minWidth: small ? 120 : 160 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ background: color + "22", borderRadius: 10, padding: "8px 10px", fontSize: small ? 16 : 20 }}>{icon}</div>
        {trend !== undefined && (
          <span style={{ color: trend >= 0 ? C.green : C.red, fontSize: 11, fontWeight: 700, background: (trend >= 0 ? C.green : C.red) + "18", padding: "2px 7px", borderRadius: 20 }}>
            {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div style={{ color: C.text, fontSize: small ? 20 : 26, fontWeight: 800, letterSpacing: -0.5 }}>{value}</div>
      <div style={{ color: C.textSub, fontSize: 11, marginTop: 3, fontWeight: 500 }}>{label}</div>
      {sub && <div style={{ color, fontSize: 10, marginTop: 4, fontWeight: 600 }}>{sub}</div>}
    </Card>
  );
}

function Btn({ children, color = C.orange, onClick, full, sm, icon, disabled }) {
  return (
    <button className="btn" disabled={disabled} onClick={onClick} style={{ background: color + "22", color, border: `1px solid ${color}44`, borderRadius: 8, padding: sm ? "5px 12px" : "8px 16px", fontSize: sm ? 11 : 12, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6, width: full ? "100%" : "auto", justifyContent: "center", opacity: disabled ? 0.5 : 1, cursor: disabled ? "not-allowed" : "pointer" }}>
      {icon && <span>{icon}</span>}{children}
    </button>
  );
}

function Input({ value, onChange, placeholder, style = {}, type = "text" }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 13px", color: C.text, fontSize: 13, outline: "none", width: "100%", fontFamily: FONT, ...style }} />
  );
}

function Select({ value, onChange, options, style = {} }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 13px", color: C.text, fontSize: 12, outline: "none", fontFamily: FONT, cursor: "pointer", ...style }}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function ProgressBar({ value, max = 100, color = C.teal, height = 5 }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ background: C.border, borderRadius: 99, height, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, background: color, height: "100%", borderRadius: 99, transition: "width 1s ease" }} />
    </div>
  );
}

function Divider() {
  return <div style={{ height: 1, background: C.border, margin: "16px 0" }} />;
}

function SectionHeader({ title, sub, actions }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
      <div>
        <div style={{ color: C.text, fontSize: 15, fontWeight: 700 }}>{title}</div>
        {sub && <div style={{ color: C.textSub, fontSize: 11, marginTop: 3 }}>{sub}</div>}
      </div>
      {actions && <div style={{ display: "flex", gap: 8, alignItems: "center" }}>{actions}</div>}
    </div>
  );
}

function Table({ cols, rows, onRow }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${C.border}` }}>
            {cols.map(c => (
              <th key={c.key} style={{ textAlign: "left", padding: "8px 10px", color: C.textMuted, fontWeight: 600, fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", whiteSpace: "nowrap" }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="table-row" onClick={() => onRow && onRow(row)} style={{ borderBottom: `1px solid ${C.border}22`, cursor: onRow ? "pointer" : "default" }}>
              {cols.map(c => (
                <td key={c.key} style={{ padding: "11px 10px", color: C.textSub, verticalAlign: "middle" }}>
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Modal({ open, onClose, title, children, width = 560 }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div style={{ background: C.card, border: `1px solid ${C.borderLight}`, borderRadius: 16, width, maxWidth: "95vw", maxHeight: "90vh", overflow: "auto", padding: 28 }} onClick={e => e.stopPropagation()} className="fade-in">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div style={{ color: C.text, fontWeight: 700, fontSize: 15 }}>{title}</div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.textSub, cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 2, background: C.surface, borderRadius: 10, padding: 3, marginBottom: 20, flexWrap: "wrap" }}>
      {tabs.map(t => (
        <button key={t.id} className="btn" onClick={() => onChange(t.id)} style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: active === t.id ? C.card : "transparent", color: active === t.id ? C.text : C.textSub, fontWeight: active === t.id ? 700 : 500, fontSize: 12, boxShadow: active === t.id ? "0 1px 3px rgba(0,0,0,0.3)" : "none" }}>
          {t.icon && <span style={{ marginRight: 5 }}>{t.icon}</span>}{t.label}
        </button>
      ))}
    </div>
  );
}

function AlertBanner({ type = "info", children, onClose }) {
  const map = { info: C.blue, warn: C.gold, error: C.red, success: C.green };
  const col = map[type];
  return (
    <div style={{ background: col + "15", border: `1px solid ${col}33`, borderRadius: 10, padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
      <div style={{ color: col, fontSize: 12, flex: 1 }}>{children}</div>
      {onClose && <button onClick={onClose} style={{ background: "none", border: "none", color: col, cursor: "pointer", fontSize: 14 }}>✕</button>}
    </div>
  );
}

// ─── SIDEBAR NAV DEFINITION ───────────────────────────────────────────────────
const PLATFORM_NAV = [
  { id: "plt_dashboard", icon: "⊞", label: "Overview" },
  { id: "plt_tenants", icon: "🏢", label: "Tenants" },
  { id: "plt_billing", icon: "💳", label: "Subscriptions" },
  { id: "plt_features", icon: "🎚️", label: "Feature Flags" },
  { id: "plt_compliance", icon: "📋", label: "Compliance" },
  { id: "plt_audit", icon: "🔍", label: "Audit & Security" },
  { id: "plt_partners", icon: "🤝", label: "Partners" },
];

const TENANT_NAV = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "accounting", icon: "📒", label: "Accounting", sub: ["coa", "journal", "makerchecker", "bankreconcile"] },
  { id: "billing", icon: "₹", label: "Billing & Collections" },
  { id: "gst", icon: "🧾", label: "GST Engine" },
  { id: "tds", icon: "📑", label: "TDS Engine" },
  { id: "members", icon: "👥", label: "Members" },
  { id: "maintenance", icon: "🔧", label: "Maintenance" },
  { id: "budget", icon: "📊", label: "Budget" },
  { id: "vendors", icon: "🏭", label: "Vendors" },
  { id: "payroll", icon: "💼", label: "Payroll" },
  { id: "agm", icon: "🏛️", label: "AGM & Meetings" },
  { id: "documents", icon: "📁", label: "Documents" },
  { id: "reports", icon: "📈", label: "Reports" },
  { id: "notices", icon: "📣", label: "Notices" },
  { id: "ai", icon: "🤖", label: "AI Assistant" },
  { id: "settings", icon: "⚙️", label: "Settings & RBAC" },
];

// ─── DATA SEEDS ───────────────────────────────────────────────────────────────
const TENANTS_DATA = [
  { id: "TNT-001", name: "Shivam Heights CHS", city: "Mumbai", units: 60, plan: "AI Pro", status: "active", mrr: 18000, health: 92, joined: "Jan 2025" },
  { id: "TNT-002", name: "Greenwood Society", city: "Pune", units: 36, plan: "Compliance", status: "active", mrr: 7200, health: 88, joined: "Feb 2025" },
  { id: "TNT-003", name: "Sunrise Apartments", city: "Bangalore", units: 120, plan: "AI Pro", status: "active", mrr: 36000, health: 95, joined: "Mar 2025" },
  { id: "TNT-004", name: "Palm Grove CHS", city: "Chennai", units: 24, plan: "Core", status: "suspended", mrr: 2400, health: 40, joined: "Apr 2025" },
  { id: "TNT-005", name: "Lotus Tower", city: "Hyderabad", units: 80, plan: "Compliance", status: "trial", mrr: 0, health: 70, joined: "Feb 2026" },
  { id: "TNT-006", name: "Blue Ridge Residency", city: "Ahmedabad", units: 48, plan: "Core", status: "active", mrr: 4800, health: 83, joined: "Jun 2025" },
];

const FEATURES_DATA = [
  { key: "gst_engine", label: "GST Engine", plan: "Compliance", tenants_on: 4, desc: "GSTR-1/3B/9 filing & reconciliation" },
  { key: "tds_engine", label: "TDS Engine", plan: "Compliance", tenants_on: 4, desc: "Form 16A, 26Q filing" },
  { key: "ai_anomaly", label: "AI Anomaly Detection", plan: "AI Pro", tenants_on: 2, desc: "Real-time transaction anomaly scoring" },
  { key: "ai_chatbot", label: "AI Society Assistant", plan: "AI Pro", tenants_on: 2, desc: "Conversational AI for queries" },
  { key: "cashflow_forecast", label: "Cash Flow Forecasting", plan: "AI Pro", tenants_on: 2, desc: "90-day predictive forecasting" },
  { key: "bank_api", label: "Bank Auto-Reconciliation", plan: "Compliance", tenants_on: 3, desc: "CSV/OFX statement matching" },
  { key: "agm_mgmt", label: "AGM Management", plan: "Compliance", tenants_on: 3, desc: "Meeting scheduling & voting" },
  { key: "vendor_mgmt", label: "Vendor Management", plan: "Core", tenants_on: 5, desc: "PO, contracts, performance" },
  { key: "dms", label: "Document Management", plan: "Core", tenants_on: 5, desc: "Encrypted document store" },
  { key: "payroll", label: "Staff Payroll", plan: "Compliance", tenants_on: 3, desc: "PF/ESI/PT computation" },
];

const MEMBERS_DATA = [
  { flat: "A-01", name: "Suresh Mehta", type: "Owner", mobile: "+91 98200 11111", email: "suresh@email.com", status: "active", dues: 0, pan: "ABCDE1234F", area: 950 },
  { flat: "A-02", name: "Kavita Joshi", type: "Tenant", mobile: "+91 98200 22222", email: "kavita@email.com", status: "active", dues: 3600, pan: "FGHIJ5678K", area: 850 },
  { flat: "A-03", name: "Dinesh Patil", type: "Owner", mobile: "+91 98200 33333", email: "dinesh@email.com", status: "active", dues: 0, pan: "LMNOP9012Q", area: 1100 },
  { flat: "B-07", name: "Meena Rao", type: "Owner", mobile: "+91 98200 44444", email: "meena@email.com", status: "active", dues: 7200, pan: "RSTUV3456W", area: 950 },
  { flat: "B-12", name: "Arjun Nair", type: "Tenant", mobile: "+91 98200 55555", email: "arjun@email.com", status: "inactive", dues: 0, pan: "XYZAB7890C", area: 850 },
  { flat: "C-01", name: "Sunita Verma", type: "Owner", mobile: "+91 98200 66666", email: "sunita@email.com", status: "active", dues: 3600, pan: "DEFGH2345I", area: 750 },
  { flat: "B-03", name: "Vikram Shah", type: "Owner", mobile: "+91 98200 77777", email: "vikram@email.com", status: "active", dues: 0, pan: "JKLMN6789O", area: 1050 },
];

const LEDGER_DATA = [
  { date: "01-Mar-26", ref: "OB-0301", narration: "Opening Balance B/F", debit: null, credit: 1860000, account: "General Fund", fund: "General", locked: true },
  { date: "05-Mar-26", ref: "RCP-0305", narration: "Maintenance Collection — Wing A (20 units)", debit: null, credit: 72000, account: "Maintenance Income", fund: "General", locked: false },
  { date: "10-Mar-26", ref: "VPY-0310", narration: "MSEDCL Electricity Bill — Feb 2026", debit: 45200, credit: null, account: "Electricity Expense", fund: "General", locked: false },
  { date: "12-Mar-26", ref: "VPY-0312", narration: "CleanPro Housekeeping Service", debit: 28000, credit: null, account: "Housekeeping Expense", fund: "General", locked: false },
  { date: "15-Mar-26", ref: "RCP-0315", narration: "Maintenance Collection — Wing B (18 units)", debit: null, credit: 64800, account: "Maintenance Income", fund: "General", locked: false },
  { date: "18-Mar-26", ref: "VPY-0318", narration: "TechLift Elevator AMC", debit: 15000, credit: null, account: "AMC Expense", fund: "Sinking", locked: false },
  { date: "20-Mar-26", ref: "JV-0320", narration: "Depreciation — Common Area Assets", debit: 3500, credit: null, account: "Depreciation", fund: "General", locked: false },
  { date: "22-Mar-26", ref: "RCP-0322", narration: "Interest Income — FD", debit: null, credit: 8400, account: "Interest Income", fund: "Corpus", locked: false },
];

const TICKETS_DATA = [
  { id: "#T-291", unit: "B-14", name: "Ravi Shah", issue: "Water leakage — bathroom ceiling", cat: "Plumbing", priority: "high", status: "open", created: "02-Mar-26", assigned: "Ramesh (Plumber)", sla: "48h", cost: null },
  { id: "#T-289", unit: "A-07", name: "Sunita Desai", issue: "Lift stuck on 3rd floor", cat: "Electrical", priority: "critical", status: "in_progress", created: "01-Mar-26", assigned: "AMC Team", sla: "4h", cost: null },
  { id: "#T-288", unit: "C-03", name: "Vijay Kulkarni", issue: "Parking light not working", cat: "Electrical", priority: "low", status: "resolved", created: "28-Feb-26", assigned: "Electrician", sla: "72h", cost: 1200 },
  { id: "#T-285", unit: "B-08", name: "Poonam Singh", issue: "Wall seepage near window", cat: "Civil", priority: "medium", status: "open", created: "26-Feb-26", assigned: "Unassigned", sla: "72h", cost: null },
  { id: "#T-283", unit: "A-12", name: "Rohit Gupta", issue: "Common area cleaning missed", cat: "Housekeeping", priority: "low", status: "closed", created: "24-Feb-26", assigned: "CleanPro", sla: "24h", cost: null },
];

const VENDORS_DATA = [
  { id: "VND-001", name: "CleanPro Services", cat: "Housekeeping", gst: "27ABCDE1234F1Z5", pan: "ABCDE1234F", tds: "194C", contact: "+91 22 1234 5678", status: "active", rating: 4.2, ytd: 336000 },
  { id: "VND-002", name: "TechLift Elevators", cat: "AMC", gst: "27FGHIJ5678K1Z2", pan: "FGHIJ5678K", tds: "194C", contact: "+91 22 8765 4321", status: "active", rating: 4.6, ytd: 180000 },
  { id: "VND-003", name: "BuildRight Repairs", cat: "Civil", gst: "27LMNOP9012Q1Z8", pan: "LMNOP9012Q", tds: "194C", contact: "+91 22 5555 6666", status: "active", rating: 3.9, ytd: 582000 },
  { id: "VND-004", name: "MSEDCL", cat: "Utility", gst: "27RSTUV3456W1Z1", pan: "RSTUV3456W", tds: null, contact: "1912", status: "active", rating: null, ytd: 542400 },
];

const STAFF_DATA = [
  { id: "STF-001", name: "Ramu Shinde", designation: "Security Guard", basic: 12000, hra: 4800, conv: 1600, gross: 18400, pf: 1440, esi: 138, net: 16822, pf_uan: "100123456789" },
  { id: "STF-002", name: "Sundar Pillai", designation: "Watchman (Night)", basic: 11000, hra: 4400, conv: 1600, gross: 17000, pf: 1320, esi: 127, net: 15553, pf_uan: "100987654321" },
  { id: "STF-003", name: "Ganga Bai", designation: "Housekeeping", basic: 10000, hra: 4000, conv: 1600, gross: 15600, pf: 1200, esi: 117, net: 14283, pf_uan: "100456789123" },
];

const COA_DATA = [
  { code: "1000", name: "Cash & Bank", type: "Asset", balance: 1923600, dr_cr: "Dr" },
  { code: "1100", name: "Maintenance Receivable", type: "Asset", balance: 84000, dr_cr: "Dr" },
  { code: "1200", name: "Fixed Assets", type: "Asset", balance: 420000, dr_cr: "Dr" },
  { code: "1300", name: "TDS Recoverable", type: "Asset", balance: 2885, dr_cr: "Dr" },
  { code: "2000", name: "Maintenance Income", type: "Income", balance: 241200, dr_cr: "Cr" },
  { code: "2100", name: "Interest Income", type: "Income", balance: 8400, dr_cr: "Cr" },
  { code: "2200", name: "Non-Occupancy Charges", type: "Income", balance: 4800, dr_cr: "Cr" },
  { code: "3000", name: "Electricity Expense", type: "Expense", balance: 45200, dr_cr: "Dr" },
  { code: "3100", name: "Housekeeping Expense", type: "Expense", balance: 28000, dr_cr: "Dr" },
  { code: "3200", name: "AMC Expense", type: "Expense", balance: 15000, dr_cr: "Dr" },
  { code: "3300", name: "Depreciation", type: "Expense", balance: 3500, dr_cr: "Dr" },
  { code: "4000", name: "General Fund", type: "Liability", balance: 1860000, dr_cr: "Cr" },
  { code: "4100", name: "Sinking Fund", type: "Liability", balance: 620000, dr_cr: "Cr" },
  { code: "4200", name: "Corpus Fund", type: "Liability", balance: 280000, dr_cr: "Cr" },
  { code: "5000", name: "GST Output Payable", type: "Liability", balance: 7560, dr_cr: "Cr" },
  { code: "5100", name: "TDS Payable", type: "Liability", balance: 2885, dr_cr: "Cr" },
];

const MAKER_CHECKER_DATA = [
  { id: "TXN-4421", type: "Journal Entry", desc: "Office stationery purchase", maker: "Rajesh Kumar", amount: 48500, age: "2h", status: "pending", checkers_req: 1, docs: true },
  { id: "TXN-4419", type: "Vendor Payment", desc: "TechLift Elevator AMC — Q4", maker: "Priya Sharma", amount: 120000, age: "26h", status: "escalated", checkers_req: 2, docs: true },
  { id: "TXN-4415", type: "Maintenance Bill", desc: "BuildRight — Wall plastering B wing", maker: "Amit Patel", amount: 8200, age: "3h", status: "pending", checkers_req: 1, docs: false },
  { id: "TXN-4410", type: "Journal Entry", desc: "Month-end depreciation entry", maker: "Rajesh Kumar", amount: 3500, age: "1d", status: "approved", checkers_req: 1, docs: true },
];

const INVOICES_DATA = [
  { id: "INV-2603-001", flat: "A-01", name: "Suresh Mehta", base: 3600, gst: 0, total: 3600, due: "2026-03-10", status: "paid", mode: "UPI" },
  { id: "INV-2603-002", flat: "A-02", name: "Kavita Joshi", base: 3600, gst: 0, total: 3600, due: "2026-03-10", status: "pending", mode: null },
  { id: "INV-2603-003", flat: "B-07", name: "Meena Rao", base: 9000, gst: 1620, total: 10620, due: "2026-03-10", status: "overdue", mode: null },
  { id: "INV-2603-004", flat: "B-12", name: "Arjun Nair", base: 3600, gst: 0, total: 3600, due: "2026-03-10", status: "paid", mode: "NEFT" },
  { id: "INV-2603-005", flat: "C-01", name: "Sunita Verma", base: 3600, gst: 0, total: 3600, due: "2026-03-10", status: "partial", mode: "UPI" },
  { id: "INV-2603-006", flat: "B-03", name: "Vikram Shah", base: 3600, gst: 0, total: 3600, due: "2026-03-10", status: "paid", mode: "UPI" },
];

const BUDGET_DATA = [
  { head: "Maintenance Income", type: "Income", budget: 216000, actual: 241200, variance: 25200, pct: 112 },
  { head: "Interest Income", type: "Income", budget: 6000, actual: 8400, variance: 2400, pct: 140 },
  { head: "Electricity", type: "Expense", budget: 42000, actual: 45200, variance: -3200, pct: 108 },
  { head: "Housekeeping", type: "Expense", budget: 30000, actual: 28000, variance: 2000, pct: 93 },
  { head: "AMC - Lift", type: "Expense", budget: 18000, actual: 15000, variance: 3000, pct: 83 },
  { head: "Security Staff", type: "Expense", budget: 55200, actual: 50658, variance: 4542, pct: 92 },
  { head: "Repairs & Maintenance", type: "Expense", budget: 24000, actual: 8200, variance: 15800, pct: 34 },
  { head: "Depreciation", type: "Expense", budget: 3500, actual: 3500, variance: 0, pct: 100 },
];

const MEETINGS_DATA = [
  { id: "MTG-001", type: "AGM", title: "Annual General Meeting FY 2025-26", date: "2026-03-28", time: "11:00 AM", venue: "Community Hall, Ground Floor", status: "scheduled", quorum: 20, confirmed: 14, agenda: ["Adoption of Accounts FY25", "Election of Committee", "Approval of Maintenance Increase", "AMC Renewal Discussion"] },
  { id: "MTG-002", type: "Committee", title: "Monthly Committee Meeting", date: "2026-03-15", time: "7:00 PM", venue: "Admin Office", status: "completed", quorum: 5, confirmed: 7, agenda: ["Vendor Payment Approvals", "Maintenance Ticket Review", "Budget Q3 Review"] },
];

const DOCS_DATA = [
  { id: "DOC-001", name: "Society Registration Certificate", cat: "Legal", size: "2.1 MB", uploaded: "Jan 2025", by: "Admin", access: "Committee", expiry: null },
  { id: "DOC-002", name: "Audited Accounts FY 2024-25", cat: "Financial", size: "4.8 MB", uploaded: "Sep 2025", by: "Admin", access: "Committee", expiry: null },
  { id: "DOC-003", name: "AGM Minutes — Mar 2025", cat: "Governance", size: "1.2 MB", uploaded: "Apr 2025", by: "Admin", access: "All Members", expiry: null },
  { id: "DOC-004", name: "TechLift AMC Contract 2025-26", cat: "Vendor", size: "890 KB", uploaded: "Apr 2025", by: "Admin", access: "Committee", expiry: "2026-03-31" },
  { id: "DOC-005", name: "By-Laws of Shivam Heights CHS", cat: "Legal", size: "3.4 MB", uploaded: "Jan 2025", by: "Admin", access: "All Members", expiry: null },
];

const NOTICES_DATA = [
  { id: "NTC-031", title: "AGM Notice — FY 2025-26", date: "2026-03-15", channels: ["SMS", "Email", "WhatsApp"], sent: 60, read: 48, priority: "high" },
  { id: "NTC-030", title: "Water supply shutdown — 8 Mar 2026 (6am–2pm)", date: "2026-03-06", channels: ["SMS", "WhatsApp"], sent: 60, read: 52, priority: "medium" },
  { id: "NTC-029", title: "Maintenance dues reminder — March 2026", date: "2026-03-01", channels: ["SMS", "Email"], sent: 20, read: 14, priority: "low" },
  { id: "NTC-028", title: "Security Advisory — New visitor protocol", date: "2026-02-20", channels: ["Email"], sent: 60, read: 41, priority: "low" },
];

const COMPLIANCE_DATA = [
  { id: "CMP-001", title: "GST Rate — CHS Maintenance 18%", type: "GST", status: "live", effective: "2023-07-01", tenants: 6 },
  { id: "CMP-002", title: "TDS 194C — Contractor Rate Update", type: "TDS", status: "scheduled", effective: "2026-04-01", tenants: 4 },
  { id: "CMP-003", title: "Maharashtra CHS Act — Transfer Fee Cap", type: "CHS Act", status: "draft", effective: "TBD", tenants: 0 },
];

const AUDIT_LOG = [
  { ts: "04-Mar-26 14:32", actor: "Platform Admin", action: "Tenant suspended", target: "Palm Grove CHS", ip: "10.0.1.5", severity: "high" },
  { ts: "03-Mar-26 11:15", actor: "Compliance Mgr", action: "GST rate updated Draft→Review", target: "CMP-002", ip: "10.0.1.8", severity: "medium" },
  { ts: "02-Mar-26 09:00", actor: "Support Agent", action: "Break-glass access — dual approved", target: "TNT-005", ip: "10.0.2.1", severity: "high" },
  { ts: "01-Mar-26 18:45", actor: "System", action: "Auto-dunning triggered Day-3", target: "Palm Grove CHS", ip: "Internal", severity: "low" },
  { ts: "01-Mar-26 08:00", actor: "Platform Admin", action: "Feature flag toggled: ai_chatbot ON", target: "Sunrise Apartments", ip: "10.0.1.5", severity: "low" },
];

// ─── AI CHAT COMPONENT ────────────────────────────────────────────────────────
function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Namaste! 🙏 I'm your AapkiSociety AI Assistant. I can help you with balance enquiries, pending approvals, compliance status, generate reports, and more. What would you like to know about **Shivam Heights CHS**?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [anomalies, setAnomalies] = useState([
    { id: "ANM-001", tx: "VPY-0312", desc: "CleanPro payment ₹28,000 — 340% above 3-month mean (₹6,300)", confidence: 87, status: "pending", type: "Statistical Outlier" },
    { id: "ANM-002", tx: "RCP-0322", desc: "Interest income ₹8,400 — 2.1σ above historical FD interest", confidence: 72, status: "reviewed", type: "Unusual Amount" },
  ]);
  const [tab, setTab] = useState("chat");
  const [forecast] = useState([
    { month: "Apr", projected: 241200, collected: null },
    { month: "May", projected: 238000, collected: null },
    { month: "Jun", projected: 241200, collected: null },
    { month: "Jul", projected: 235000, collected: null },
    { month: "Aug", projected: 241200, collected: null },
    { month: "Sep", projected: 239500, collected: null },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const SYSTEM_PROMPT = `You are AapkiSociety's AI Assistant — an expert in Indian cooperative housing society management, accounting, GST, TDS, and the Maharashtra CHS Act. You assist society treasurers, admins, and committee members.

Society context: Shivam Heights CHS, 60 units (Wings A, B, C), Mumbai.
Current period: March 2026, FY 2025-26.

Key financials:
- Total maintenance demand (March): ₹3,59,400
- Collected: ₹2,41,200 (67%)
- Outstanding: ₹84,000 (20 units)
- Corpus Fund: ₹2,80,000 | Sinking Fund: ₹6,20,000 | General Fund: ₹18,60,000
- Net surplus (March YTD): ₹1,33,000
- Pending Maker-Checker approvals: 3 (oldest: 26 hours)
- Open maintenance tickets: 8 (1 critical)
- GST payable (March): ₹7,560
- TDS payable (Q4): ₹2,885

You speak in English (can mix Hindi terms naturally). Be concise, accurate, and helpful. When asked to take action, remind user that financial actions require their confirmation before posting. Always note that AI-initiated actions are tagged [AI_INITIATED] in audit logs. Use ₹ for currency and Indian number formatting (lakhs, crores).`;

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [...history, { role: "user", content: userMsg }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: "assistant", content: text }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection issue. Please try again in a moment." }]);
    } finally { setLoading(false); }
  }

  const quickPrompts = [
    "What's our collection rate this month?",
    "Show pending approvals",
    "Is there any GST due?",
    "How much is in the Corpus Fund?",
    "Any compliance alerts?",
    "Summarize maintenance tickets",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Tabs tabs={[
        { id: "chat", icon: "💬", label: "AI Chat" },
        { id: "anomaly", icon: "🔍", label: "Anomaly Detection" },
        { id: "forecast", icon: "📈", label: "Cash Flow Forecast" },
      ]} active={tab} onChange={setTab} />

      {tab === "chat" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: 20 }}>
          <Card style={{ display: "flex", flexDirection: "column", height: 560, padding: 0, overflow: "hidden" }}>
            {/* Chat header */}
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${C.purple}, ${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
              <div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>AapkiSociety AI Assistant</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, display: "inline-block", animation: "glow 2s infinite" }} />
                  <span style={{ color: C.green }}>Online</span>
                  <span style={{ color: C.textMuted }}>· Powered by Claude · Hindi + English</span>
                </div>
              </div>
              <div style={{ marginLeft: "auto" }}><Badge color="purple">AI Pro</Badge></div>
            </div>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ display: "flex", gap: 10, flexDirection: msg.role === "user" ? "row-reverse" : "row", animation: "fadeIn 0.3s ease" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: msg.role === "user" ? `linear-gradient(135deg, ${C.orange}, ${C.gold})` : `linear-gradient(135deg, ${C.purple}, ${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>
                    {msg.role === "user" ? "R" : "🤖"}
                  </div>
                  <div style={{ maxWidth: "75%", background: msg.role === "user" ? C.orangeSoft : C.surface, border: `1px solid ${msg.role === "user" ? C.orange + "33" : C.border}`, borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", padding: "10px 14px" }}>
                    <div style={{ color: C.text, fontSize: 12.5, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{msg.content}</div>
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${C.purple}, ${C.blue})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>🤖</div>
                  <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "14px 14px 14px 4px", padding: "10px 18px", display: "flex", gap: 4, alignItems: "center" }}>
                    {[0, 1, 2].map(j => <span key={j} style={{ width: 6, height: 6, borderRadius: "50%", background: C.purple, display: "inline-block", animation: `pulse 1.2s ease ${j * 0.2}s infinite` }} />)}
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            {/* Input */}
            <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Ask anything about your society finances, compliance, tickets…" style={{ flex: 1, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", color: C.text, fontSize: 12.5, outline: "none", fontFamily: FONT }} />
              <button className="btn" onClick={sendMessage} disabled={loading} style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.blue})`, border: "none", borderRadius: 10, padding: "10px 16px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: loading ? "not-allowed" : "pointer" }}>↑</button>
            </div>
          </Card>

          {/* Quick prompts */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ color: C.textSub, fontSize: 11, fontWeight: 600, letterSpacing: 0.6, textTransform: "uppercase" }}>Quick Queries</div>
            {quickPrompts.map((p, i) => (
              <button key={i} className="btn" onClick={() => { setInput(p); }} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 12px", color: C.textSub, fontSize: 11, textAlign: "left", cursor: "pointer" }}>{p}</button>
            ))}
            <Divider />
            <div style={{ color: C.textMuted, fontSize: 10, lineHeight: 1.6 }}>All AI actions are tagged <span style={{ color: C.purple }}>[AI_INITIATED]</span> in audit logs. Financial actions require your explicit confirmation.</div>
          </div>
        </div>
      )}

      {tab === "anomaly" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <AlertBanner type="warn">🔍 AI Anomaly Engine active — scanning transactions in real-time. False positive rate: <strong>6.2%</strong> (target &lt;10%).</AlertBanner>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <StatCard icon="🔴" label="Flagged This Month" value="2" color={C.red} />
            <StatCard icon="✅" label="Reviewed — No Issue" value="1" color={C.green} />
            <StatCard icon="📊" label="Confidence Avg" value="79.5%" color={C.purple} />
            <StatCard icon="🎯" label="False Positive Rate" value="6.2%" color={C.teal} />
          </div>
          {anomalies.map(a => (
            <Card key={a.id} glow={a.status === "pending" ? C.red : C.border}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    <Badge color={a.status === "pending" ? "red" : "green"}>{a.status === "pending" ? "⚠ Flagged" : "✓ Reviewed"}</Badge>
                    <Badge color="purple">{a.type}</Badge>
                    <span style={{ color: C.textMuted, fontSize: 11 }}>{a.tx}</span>
                  </div>
                  <div style={{ color: C.text, fontSize: 13, fontWeight: 600, marginBottom: 8 }}>{a.desc}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: C.textSub, fontSize: 11 }}>AI Confidence:</span>
                    <div style={{ flex: 1, maxWidth: 200 }}><ProgressBar value={a.confidence} color={a.confidence > 80 ? C.red : C.gold} /></div>
                    <span style={{ color: a.confidence > 80 ? C.red : C.gold, fontWeight: 700, fontSize: 12 }}>{a.confidence}%</span>
                  </div>
                </div>
                {a.status === "pending" && (
                  <div style={{ display: "flex", gap: 8, marginLeft: 16 }}>
                    <Btn color={C.green} sm onClick={() => setAnomalies(prev => prev.map(x => x.id === a.id ? { ...x, status: "reviewed" } : x))}>✓ No Issue</Btn>
                    <Btn color={C.red} sm>🚫 Escalate</Btn>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "forecast" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <AlertBanner type="info">📈 90-day cash flow forecast updated weekly. MAPE target: &lt;10% at 30-day horizon. Model trained on 18 months of transaction history.</AlertBanner>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <StatCard icon="💰" label="Projected Apr Collection" value="₹2.41L" color={C.teal} trend={0} />
            <StatCard icon="📉" label="Min Projected (6mo)" value="₹2.35L" color={C.blue} />
            <StatCard icon="🎯" label="30-Day MAPE" value="7.3%" color={C.green} />
            <StatCard icon="⚠️" label="Low Cash Alert" value="None" color={C.gold} />
          </div>
          <Card>
            <SectionHeader title="6-Month Cash Flow Projection" sub="Based on historical collection patterns + recurring expenses" />
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 160, marginBottom: 16 }}>
              {forecast.map((f, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ color: C.textSub, fontSize: 10, fontWeight: 600 }}>₹{(f.projected / 1000).toFixed(0)}k</div>
                  <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: 120 }}>
                    <div style={{ width: "100%", background: `linear-gradient(180deg, ${C.teal}88, ${C.blue}88)`, borderRadius: "6px 6px 0 0", height: `${(f.projected / 250000) * 100}%`, border: `1px solid ${C.teal}44`, transition: `height 1s ease ${i * 0.1}s` }} />
                  </div>
                  <div style={{ color: C.textMuted, fontSize: 10 }}>{f.month}</div>
                </div>
              ))}
            </div>
            <div style={{ background: C.redSoft, border: `1px solid ${C.red}33`, borderRadius: 8, padding: "10px 14px", fontSize: 11, color: C.textSub }}>
              🔔 <strong style={{ color: C.text }}>Alert threshold:</strong> ₹1,80,000 (1 month operating expenses). Current projection stays above threshold for all 6 months.
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

// ─── PLATFORM OWNER LAYER ─────────────────────────────────────────────────────
function PlatformDashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.purple}22, ${C.blue}22)`, border: `1px solid ${C.purple}33`, borderRadius: 14, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: C.textMuted, fontSize: 11 }}>PLATFORM OWNER CONSOLE</div>
          <div style={{ color: C.text, fontSize: 22, fontWeight: 800, marginTop: 4 }}>AapkiSociety Platform</div>
          <div style={{ color: C.textSub, fontSize: 11, marginTop: 2 }}>Multi-tenant SaaS · India · March 2026</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: C.textMuted, fontSize: 10 }}>Platform Health</div>
          <div style={{ color: C.green, fontSize: 32, fontWeight: 900 }}>99.96%</div>
          <div style={{ color: C.textMuted, fontSize: 10 }}>Uptime (30 days)</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard icon="🏢" label="Active Tenants" value="5" color={C.teal} trend={8} />
        <StatCard icon="💳" label="Monthly Recurring Revenue" value="₹68,400" color={C.green} trend={12} />
        <StatCard icon="👥" label="Total Units Managed" value="368" color={C.blue} trend={6} />
        <StatCard icon="⚠️" label="Suspended" value="1" color={C.red} />
        <StatCard icon="🧪" label="Trial Tenants" value="1" color={C.gold} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }}>
        <Card>
          <SectionHeader title="Tenant Health Overview" sub="Composite score: billing + activity + compliance" />
          {TENANTS_DATA.map(t => (
            <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: C.surface, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>🏢</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: C.text, fontSize: 12, fontWeight: 600 }}>{t.name}</span>
                  <span style={{ color: t.health > 80 ? C.green : t.health > 60 ? C.gold : C.red, fontSize: 12, fontWeight: 700 }}>{t.health}</span>
                </div>
                <ProgressBar value={t.health} color={t.health > 80 ? C.green : t.health > 60 ? C.gold : C.red} />
                <div style={{ color: C.textMuted, fontSize: 10, marginTop: 2 }}>{t.city} · {t.units} units · {t.plan}</div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <SectionHeader title="Security & Incident Alerts" />
          {AUDIT_LOG.slice(0, 4).map((a, i) => (
            <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <Badge color={a.severity === "high" ? "red" : a.severity === "medium" ? "gold" : "teal"}>{a.severity.toUpperCase()}</Badge>
                <span style={{ color: C.textMuted, fontSize: 10 }}>{a.ts}</span>
              </div>
              <div style={{ color: C.text, fontSize: 12, fontWeight: 600 }}>{a.action}</div>
              <div style={{ color: C.textSub, fontSize: 10, marginTop: 2 }}>{a.actor} · {a.target} · {a.ip}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function PlatformTenants() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modal, setModal] = useState(null);
  const filtered = TENANTS_DATA.filter(t =>
    (filter === "all" || t.status === filter) &&
    t.name.toLowerCase().includes(search.toLowerCase())
  );
  const statusColor = { active: "green", suspended: "red", trial: "gold", offboarded: "muted" };
  const planColor = { "AI Pro": "purple", Compliance: "blue", Core: "teal" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard icon="✅" label="Active" value="4" color={C.green} small />
        <StatCard icon="🧪" label="Trial" value="1" color={C.gold} small />
        <StatCard icon="🚫" label="Suspended" value="1" color={C.red} small />
        <StatCard icon="🏢" label="Total" value="6" color={C.blue} small />
      </div>
      <Card>
        <SectionHeader title="Tenant Registry" actions={<>
          <Input value={search} onChange={setSearch} placeholder="Search…" style={{ width: 180 }} />
          <Select value={filter} onChange={setFilter} options={[{ value: "all", label: "All Status" }, { value: "active", label: "Active" }, { value: "trial", label: "Trial" }, { value: "suspended", label: "Suspended" }]} />
          <Btn color={C.teal} icon="+">Onboard Tenant</Btn>
        </>} />
        <Table
          cols={[
            { key: "id", label: "Tenant ID", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
            { key: "name", label: "Society Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
            { key: "city", label: "City" },
            { key: "units", label: "Units" },
            { key: "plan", label: "Plan", render: v => <Badge color={planColor[v] || "blue"}>{v}</Badge> },
            { key: "mrr", label: "MRR", render: v => <span style={{ color: C.green, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
            { key: "status", label: "Status", render: v => <Badge color={statusColor[v] || "muted"} dot>{v}</Badge> },
            { key: "health", label: "Health", render: v => <span style={{ color: v > 80 ? C.green : v > 60 ? C.gold : C.red, fontWeight: 700 }}>{v}</span> },
            { key: "id", label: "", render: (_, row) => <Btn sm color={C.blue} onClick={() => setModal(row)}>View</Btn> },
          ]}
          rows={filtered}
        />
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.name || ""}>
        {modal && <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            {[["Tenant ID", modal.id], ["City", modal.city], ["Units", modal.units], ["Plan", modal.plan], ["Status", modal.status], ["MRR", `₹${modal.mrr.toLocaleString("en-IN")}`], ["Health Score", modal.health], ["Joined", modal.joined]].map(([k, v]) => (
              <div key={k} style={{ background: C.surface, borderRadius: 8, padding: "10px 14px" }}>
                <div style={{ color: C.textMuted, fontSize: 10, marginBottom: 3 }}>{k}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn color={C.blue} full>🔑 Switch to Tenant</Btn>
            <Btn color={modal.status === "suspended" ? C.green : C.red} full>{modal.status === "suspended" ? "Reactivate" : "Suspend"}</Btn>
          </div>
        </>}
      </Modal>
    </div>
  );
}

function PlatformFeatureFlags() {
  const [flags, setFlags] = useState(
    TENANTS_DATA.reduce((acc, t) => {
      FEATURES_DATA.forEach(f => { acc[`${t.id}_${f.key}`] = ["AI Pro", "Compliance"].includes(t.plan) || f.plan === "Core"; });
      return acc;
    }, {})
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <AlertBanner type="info">Feature flag changes take effect instantly without tenant logout. All changes are logged with admin ID, timestamp, and reason.</AlertBanner>
      <Card>
        <SectionHeader title="Feature Entitlement Matrix" sub="Toggle features per tenant · Changes auto-logged" />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                <th style={{ textAlign: "left", padding: "8px 10px", color: C.textMuted, fontWeight: 600, minWidth: 180 }}>Feature</th>
                <th style={{ textAlign: "center", padding: "8px 10px", color: C.textMuted, fontWeight: 600, fontSize: 10 }}>Plan</th>
                {TENANTS_DATA.map(t => (
                  <th key={t.id} style={{ textAlign: "center", padding: "8px 10px", color: C.textMuted, fontWeight: 600, fontSize: 10, whiteSpace: "nowrap" }}>
                    {t.name.split(" ")[0]}<br /><span style={{ color: C.textMuted, fontWeight: 400 }}>{t.plan}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES_DATA.map(f => (
                <tr key={f.key} style={{ borderBottom: `1px solid ${C.border}22` }}>
                  <td style={{ padding: "10px 10px" }}>
                    <div style={{ color: C.text, fontWeight: 600 }}>{f.label}</div>
                    <div style={{ color: C.textMuted, fontSize: 10 }}>{f.desc}</div>
                  </td>
                  <td style={{ textAlign: "center", padding: "10px 10px" }}><Badge color={f.plan === "AI Pro" ? "purple" : f.plan === "Compliance" ? "blue" : "teal"}>{f.plan}</Badge></td>
                  {TENANTS_DATA.map(t => {
                    const key = `${t.id}_${f.key}`;
                    const on = flags[key];
                    return (
                      <td key={t.id} style={{ textAlign: "center", padding: "10px 10px" }}>
                        <button className="btn" onClick={() => setFlags(p => ({ ...p, [key]: !p[key] }))} style={{ width: 40, height: 22, borderRadius: 11, border: "none", background: on ? C.green : C.border, cursor: "pointer", position: "relative", transition: "all 0.2s" }}>
                          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: on ? 21 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.3)" }} />
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function PlatformCompliance() {
  const statusColor = { live: "green", scheduled: "gold", draft: "muted" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <AlertBanner type="warn">CBIC Notification: GST rate update effective Apr 1, 2026 — CMP-002 is staged for deployment on that date.</AlertBanner>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard icon="✅" label="Live Rules" value="1" color={C.green} />
        <StatCard icon="📅" label="Scheduled" value="1" color={C.gold} />
        <StatCard icon="📝" label="Draft" value="1" color={C.textMuted} />
        <StatCard icon="🏢" label="Tenants Impacted" value="6" color={C.blue} />
      </div>
      <Card>
        <SectionHeader title="Compliance Update Registry" sub="Draft → Review → Scheduled → Live" actions={<Btn color={C.teal} icon="+" >New Update</Btn>} />
        {COMPLIANCE_DATA.map(c => (
          <div key={c.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: C.textMuted, fontSize: 10 }}>{c.id}</span>
                  <Badge color="blue">{c.type}</Badge>
                  <Badge color={statusColor[c.status] || "muted"}>{c.status.toUpperCase()}</Badge>
                </div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{c.title}</div>
                <div style={{ color: C.textSub, fontSize: 11, marginTop: 4 }}>Effective: {c.effective} · Tenants: {c.tenants}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {c.status === "draft" && <Btn sm color={C.gold}>→ Review</Btn>}
                {c.status === "scheduled" && <Btn sm color={C.red}>↩ Rollback</Btn>}
                <Btn sm color={C.blue}>Edit</Btn>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function PlatformAudit() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <StatCard icon="🔴" label="High Severity Events" value="2" color={C.red} />
        <StatCard icon="🟡" label="Medium Severity" value="1" color={C.gold} />
        <StatCard icon="🟢" label="Low Severity" value="2" color={C.green} />
        <StatCard icon="📦" label="Log Retention" value="7 Years" color={C.blue} />
      </div>
      <AlertBanner type="error">🔴 CERT-In Alert: 2 high-severity events in past 72 hours. Review and document within SLA.</AlertBanner>
      <Card>
        <SectionHeader title="Platform Audit Log" sub="Tamper-proof append-only store · 7-year retention" />
        <Table cols={[
          { key: "ts", label: "Timestamp" },
          { key: "actor", label: "Actor", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "action", label: "Action", render: v => <span style={{ color: C.textSub }}>{v}</span> },
          { key: "target", label: "Target", render: v => <span style={{ color: C.blue }}>{v}</span> },
          { key: "ip", label: "IP" },
          { key: "severity", label: "Severity", render: v => <Badge color={v === "high" ? "red" : v === "medium" ? "gold" : "teal"}>{v}</Badge> },
        ]} rows={AUDIT_LOG} />
      </Card>
      <Card>
        <SectionHeader title="Incident Response Runbook" sub="CERT-In compliant · P1–P3 classification" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { p: "P1", label: "Critical", color: C.red, items: ["Contain within 1h", "CERT-In notify within 6h", "CTO + CISO escalation", "War-room call"] },
            { p: "P2", label: "High", color: C.gold, items: ["Contain within 4h", "Internal escalation", "Affected tenants notified", "Post-mortem within 48h"] },
            { p: "P3", label: "Medium", color: C.blue, items: ["Contain within 24h", "Standard ticket", "Resolution within 72h", "Weekly summary"] },
          ].map(r => (
            <div key={r.p} style={{ background: r.color + "12", border: `1px solid ${r.color}33`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
                <span style={{ fontSize: 18 }}>🚨</span>
                <div>
                  <div style={{ color: r.color, fontWeight: 800, fontSize: 14 }}>{r.p}</div>
                  <div style={{ color: C.textSub, fontSize: 10 }}>{r.label}</div>
                </div>
              </div>
              {r.items.map((item, i) => <div key={i} style={{ color: C.textSub, fontSize: 11, marginBottom: 5 }}>• {item}</div>)}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function PlatformPartners() {
  const partners = [
    { id: "PTR-001", name: "Kiran & Associates", type: "CA Firm", tenants: 3, city: "Mumbai", status: "active", mrr: 30400 },
    { id: "PTR-002", name: "PropManage Solutions", type: "Facility Manager", tenants: 2, city: "Pune", status: "active", mrr: 19200 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card>
        <SectionHeader title="Partner / CA Firm Portal" sub="Manage multiple society clients from one login" actions={<Btn color={C.teal} icon="+">Add Partner</Btn>} />
        <Table cols={[
          { key: "id", label: "Partner ID", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
          { key: "name", label: "Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "type", label: "Type", render: v => <Badge color="purple">{v}</Badge> },
          { key: "tenants", label: "Societies", render: v => <span style={{ color: C.teal, fontWeight: 700 }}>{v}</span> },
          { key: "city", label: "City" },
          { key: "mrr", label: "Billing MRR", render: v => <span style={{ color: C.green, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
          { key: "status", label: "Status", render: v => <Badge color="green" dot>{v}</Badge> },
          { key: "id", label: "", render: () => <Btn sm color={C.blue}>Switch Context</Btn> },
        ]} rows={partners} />
      </Card>
    </div>
  );
}

// ─── TENANT MODULES ───────────────────────────────────────────────────────────
function TenantDashboard() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);
  const collections = [
    { month: "Oct", col: 82, pend: 18 }, { month: "Nov", col: 91, pend: 9 }, { month: "Dec", col: 76, pend: 24 },
    { month: "Jan", col: 88, pend: 12 }, { month: "Feb", col: 95, pend: 5 }, { month: "Mar", col: 67, pend: 33 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.orange}22 0%, ${C.blue}22 100%)`, border: `1px solid ${C.orange}33`, borderRadius: 14, padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: C.textMuted, fontSize: 11 }}>Good Morning, Treasurer Rajesh 👋</div>
          <div style={{ color: C.text, fontSize: 22, fontWeight: 800, marginTop: 4 }}>Shivam Heights CHS</div>
          <div style={{ color: C.textSub, fontSize: 12, marginTop: 2 }}>60 units · Wings A, B, C · Mumbai · FY 2025–26</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: C.textMuted, fontSize: 10 }}>Collection Rate (March)</div>
          <div style={{ color: C.green, fontSize: 40, fontWeight: 900 }}>67%</div>
          <ProgressBar value={67} color={C.green} height={6} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="💰" label="Collections (Mar)" value="₹2.41L" color={C.green} trend={4} sub="₹84k pending · 20 units" />
        <StatCard icon="⚖️" label="Net Surplus (Mar)" value="₹1.33L" color={C.teal} trend={2} />
        <StatCard icon="📋" label="Pending Approvals" value="3" color={C.gold} sub="Oldest: 26h" />
        <StatCard icon="🔧" label="Open Tickets" value="8" color={C.blue} sub="1 critical" />
        <StatCard icon="🏦" label="Corpus Fund" value="₹2.8L" color={C.purple} trend={1} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 18 }}>
        <Card>
          <SectionHeader title="Monthly Collection Rate" sub="Collected vs Pending (6 months)" />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 130 }}>
            {collections.map((c, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <div style={{ width: "100%", height: 110, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                  <div style={{ background: C.border, borderRadius: "3px 3px 0 0", height: `${c.pend}%` }} />
                  <div style={{ background: `linear-gradient(180deg, ${C.teal}, ${C.green})`, borderRadius: c.pend === 0 ? 3 : "0 0 3px 3px", height: animated ? `${c.col}%` : "0%", transition: `height 1s ease ${i * 0.1}s` }} />
                </div>
                <div style={{ color: C.textMuted, fontSize: 10 }}>{c.month}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
            {[{ c: C.teal, l: "Collected" }, { c: C.border, l: "Pending" }].map(x => (
              <div key={x.l} style={{ display: "flex", gap: 5, alignItems: "center", fontSize: 10, color: C.textMuted }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: x.c }} />{x.l}
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionHeader title="Approval Queue" actions={<Badge color="gold">3 Pending</Badge>} />
          {MAKER_CHECKER_DATA.filter(m => m.status !== "approved").map(p => (
            <div key={p.id} style={{ background: p.status === "escalated" ? C.redSoft : C.surface, border: `1px solid ${p.status === "escalated" ? C.red + "44" : C.border}`, borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: C.text, fontSize: 12, fontWeight: 700 }}>{p.type}</div>
                  <div style={{ color: C.textMuted, fontSize: 10, marginTop: 2 }}>{p.id} · {p.maker}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: p.status === "escalated" ? C.red : C.gold, fontWeight: 700, fontSize: 13 }}>₹{p.amount.toLocaleString("en-IN")}</div>
                  <div style={{ color: C.textMuted, fontSize: 10 }}>{p.age} ago</div>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <SectionHeader title="Fund Balances" />
          {[{ l: "General Fund", v: 1923600, c: C.teal, pct: 60 }, { l: "Sinking Fund", v: 620000, c: C.blue, pct: 20 }, { l: "Corpus Fund", v: 280000, c: C.gold, pct: 9 }, { l: "Reserve Fund", v: 180000, c: C.orange, pct: 6 }].map(f => (
            <div key={f.l} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ color: C.textSub, fontSize: 12 }}>{f.l}</span>
                <span style={{ color: f.c, fontWeight: 700, fontSize: 12 }}>₹{(f.v / 100000).toFixed(1)}L</span>
              </div>
              <ProgressBar value={f.pct} color={f.c} />
            </div>
          ))}
        </Card>
        <Card>
          <SectionHeader title="Arrears Ageing" sub="Outstanding by bucket" />
          {[{ l: "0–30 days", v: 36000, units: 10, c: C.gold }, { l: "31–60 days", v: 28800, units: 8, c: C.orange }, { l: "61–90 days", v: 10800, units: 3, c: C.red }, { l: "90+ days", v: 8400, units: 2, c: C.red }].map(a => (
            <div key={a.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${C.border}22` }}>
              <span style={{ color: C.textSub, fontSize: 12 }}>{a.l}</span>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: a.c, fontWeight: 700, fontSize: 12 }}>₹{a.v.toLocaleString("en-IN")}</div>
                <div style={{ color: C.textMuted, fontSize: 10 }}>{a.units} units</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function AccountingModule() {
  const [tab, setTab] = useState("ledger");
  const [showJournalModal, setShowJournalModal] = useState(false);
  const [jLines, setJLines] = useState([
    { account: "", narration: "", debit: "", credit: "" },
    { account: "", narration: "", debit: "", credit: "" },
  ]);

  const totalDr = jLines.reduce((s, l) => s + (parseFloat(l.debit) || 0), 0);
  const totalCr = jLines.reduce((s, l) => s + (parseFloat(l.credit) || 0), 0);
  const balanced = totalDr > 0 && totalDr === totalCr;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="📥" label="Total Income (Mar)" value="₹2.54L" color={C.green} />
        <StatCard icon="📤" label="Total Expenses (Mar)" value="₹1.08L" color={C.red} />
        <StatCard icon="⚖️" label="Net Surplus" value="₹1.46L" color={C.teal} />
        <StatCard icon="🔒" label="Locked Periods" value="Feb & Earlier" color={C.textMuted} />
      </div>

      <Tabs tabs={[
        { id: "ledger", icon: "📒", label: "General Ledger" },
        { id: "coa", icon: "🗂️", label: "Chart of Accounts" },
        { id: "makerchecker", icon: "✅", label: "Maker-Checker" },
        { id: "assets", icon: "🏗️", label: "Asset Register" },
        { id: "bankreconcile", icon: "🏦", label: "Bank Reconciliation" },
      ]} active={tab} onChange={setTab} />

      {tab === "ledger" && (
        <Card>
          <SectionHeader title="General Ledger — March 2026" sub="Double-entry · Period locked up to Feb 2026" actions={<>
            <Select value="" onChange={() => {}} options={[{ value: "", label: "All Funds" }, { value: "General", label: "General" }, { value: "Sinking", label: "Sinking" }, { value: "Corpus", label: "Corpus" }]} />
            <Btn color={C.teal} onClick={() => setShowJournalModal(true)} icon="✏️">New Journal</Btn>
          </>} />
          <Table cols={[
            { key: "date", label: "Date", render: (v, row) => <span style={{ color: row.locked ? C.textMuted : C.textSub }}>{v} {row.locked && "🔒"}</span> },
            { key: "ref", label: "Ref", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
            { key: "narration", label: "Narration", render: (v, row) => <span style={{ color: row.locked ? C.textMuted : C.text }}>{v}</span> },
            { key: "account", label: "Account" },
            { key: "fund", label: "Fund", render: v => <Badge color={v === "General" ? "teal" : v === "Sinking" ? "blue" : "gold"}>{v}</Badge> },
            { key: "debit", label: "Debit (₹)", render: v => v ? <span style={{ color: C.red, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> : <span style={{ color: C.textMuted }}>—</span> },
            { key: "credit", label: "Credit (₹)", render: v => v ? <span style={{ color: C.green, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> : <span style={{ color: C.textMuted }}>—</span> },
          ]} rows={LEDGER_DATA} />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 40, marginTop: 14, padding: "12px 10px", background: C.surface, borderRadius: 8 }}>
            <div style={{ textAlign: "right" }}><div style={{ color: C.textMuted, fontSize: 10 }}>TOTAL DEBITS</div><div style={{ color: C.red, fontWeight: 800, fontSize: 16 }}>₹{(91700).toLocaleString("en-IN")}</div></div>
            <div style={{ textAlign: "right" }}><div style={{ color: C.textMuted, fontSize: 10 }}>TOTAL CREDITS</div><div style={{ color: C.green, fontWeight: 800, fontSize: 16 }}>₹{(2005200).toLocaleString("en-IN")}</div></div>
          </div>
        </Card>
      )}

      {tab === "coa" && (
        <Card>
          <SectionHeader title="Chart of Accounts" sub="CHS-standard double-entry COA · Custom accounts allowed" actions={<Btn color={C.teal} icon="+">Add Account</Btn>} />
          {["Asset", "Income", "Expense", "Liability"].map(type => {
            const accounts = COA_DATA.filter(a => a.type === type);
            const typeColor = { Asset: C.teal, Income: C.green, Expense: C.red, Liability: C.blue };
            return (
              <div key={type} style={{ marginBottom: 20 }}>
                <div style={{ color: typeColor[type], fontSize: 11, fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8 }}>{type}</div>
                <Table cols={[
                  { key: "code", label: "Code", render: v => <span style={{ color: C.blue, fontFamily: "monospace", fontWeight: 700 }}>{v}</span> },
                  { key: "name", label: "Account Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
                  { key: "type", label: "Type", render: v => <Badge color={{ Asset: "teal", Income: "green", Expense: "red", Liability: "blue" }[v]}>{v}</Badge> },
                  { key: "dr_cr", label: "Normal Balance" },
                  { key: "balance", label: "Balance (₹)", render: v => <span style={{ color: typeColor[type], fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
                ]} rows={accounts} />
              </div>
            );
          })}
        </Card>
      )}

      {tab === "makerchecker" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <AlertBanner type="warn">⚠ TXN-4419 has been pending for 26 hours — SLA breach in 22 hours. Treasurer has been notified.</AlertBanner>
          {MAKER_CHECKER_DATA.map(txn => (
            <Card key={txn.id} glow={txn.status === "escalated" ? C.red : txn.status === "approved" ? C.green : C.border}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    <span style={{ color: C.blue, fontWeight: 700, fontSize: 12 }}>{txn.id}</span>
                    <Badge color={txn.status === "approved" ? "green" : txn.status === "escalated" ? "red" : "gold"}>{txn.status === "escalated" ? "⚠ Escalated" : txn.status === "approved" ? "✓ Approved" : "⏳ Pending"}</Badge>
                    <Badge color="blue">{txn.type}</Badge>
                    {!txn.docs && <Badge color="red">Docs Missing</Badge>}
                  </div>
                  <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{txn.desc}</div>
                  <div style={{ color: C.textSub, fontSize: 11, marginTop: 4 }}>
                    Maker: {txn.maker} · Amount: <strong style={{ color: C.gold }}>₹{txn.amount.toLocaleString("en-IN")}</strong> · Age: {txn.age} · Checkers required: {txn.checkers_req}
                  </div>
                </div>
                {txn.status === "pending" || txn.status === "escalated" ? (
                  <div style={{ display: "flex", gap: 8 }}>
                    <Btn color={C.green} sm icon="✓">Approve</Btn>
                    <Btn color={C.gold} sm>↩ Return</Btn>
                    <Btn color={C.red} sm>✕ Reject</Btn>
                  </div>
                ) : <Badge color="green">Posted to Ledger</Badge>}
              </div>
            </Card>
          ))}
          <Card style={{ background: C.redSoft + "66", border: `1px solid ${C.red}33` }}>
            <div style={{ color: C.red, fontWeight: 700, fontSize: 12 }}>🔒 Self-Approval Prevention Active</div>
            <div style={{ color: C.textSub, fontSize: 11, marginTop: 4 }}>System blocks Makers from approving their own transactions at the API layer. Emergency override requires 2 Admin approvals and generates a platform compliance alert.</div>
          </Card>
        </div>
      )}

      {tab === "assets" && (
        <Card>
          <SectionHeader title="Asset Register" sub="Monthly depreciation auto-posted to ledger" actions={<Btn color={C.teal} icon="+">Add Asset</Btn>} />
          <Table cols={[
            { key: "name", label: "Asset Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
            { key: "cat", label: "Category" },
            { key: "cost", label: "Cost (₹)", render: v => <span style={{ color: C.textSub }}>₹{v.toLocaleString("en-IN")}</span> },
            { key: "dep_method", label: "Method" },
            { key: "life", label: "Life (yrs)" },
            { key: "acc_dep", label: "Acc. Dep (₹)", render: v => <span style={{ color: C.red }}>₹{v.toLocaleString("en-IN")}</span> },
            { key: "wdv", label: "WDV (₹)", render: v => <span style={{ color: C.green, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
          ]} rows={[
            { name: "Lift — Wing A", cat: "Electrical", cost: 320000, dep_method: "SLM", life: 15, acc_dep: 42667, wdv: 277333 },
            { name: "Generator — DG Set", cat: "Electrical", cost: 180000, dep_method: "WDV", life: 10, acc_dep: 36000, wdv: 144000 },
            { name: "Bore Well Pump", cat: "Plumbing", cost: 45000, dep_method: "SLM", life: 7, acc_dep: 6429, wdv: 38571 },
            { name: "CCTV System", cat: "Security", cost: 85000, dep_method: "SLM", life: 5, acc_dep: 17000, wdv: 68000 },
          ]} />
        </Card>
      )}

      {tab === "bankreconcile" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <StatCard icon="✅" label="Auto-Matched" value="28" color={C.green} small />
            <StatCard icon="🟡" label="Suggested Match" value="5" color={C.gold} small />
            <StatCard icon="❌" label="Unmatched" value="3" color={C.red} small />
            <StatCard icon="📊" label="Statement Balance" value="₹19.52L" color={C.blue} small />
          </div>
          <Card>
            <SectionHeader title="Bank Reconciliation — SBI A/C …4521" sub="Matching confidence: Exact (amount+ref) | Suggested (amount only) | Unmatched" actions={<Btn color={C.teal} icon="📤">Upload Statement</Btn>} />
            <Table cols={[
              { key: "date", label: "Date" },
              { key: "bank_ref", label: "Bank Ref", render: v => <span style={{ color: C.blue }}>{v}</span> },
              { key: "narration", label: "Narration" },
              { key: "amount", label: "Amount", render: v => <span style={{ color: v > 0 ? C.green : C.red, fontWeight: 700 }}>₹{Math.abs(v).toLocaleString("en-IN")}</span> },
              { key: "match", label: "Match Status", render: v => <Badge color={v === "exact" ? "green" : v === "suggested" ? "gold" : "red"}>{v === "exact" ? "✓ Auto-Matched" : v === "suggested" ? "~ Suggested" : "✕ Unmatched"}</Badge> },
              { key: "txn_ref", label: "System Txn", render: v => v ? <span style={{ color: C.teal }}>{v}</span> : <Btn sm color={C.gold}>Map</Btn> },
            ]} rows={[
              { date: "05-Mar", bank_ref: "UPI/2026030500123", narration: "NEFT from Suresh Mehta", amount: 3600, match: "exact", txn_ref: "RCP-0305-A01" },
              { date: "10-Mar", bank_ref: "NEFT/2026031000456", narration: "MSEDCL BBPS", amount: -45200, match: "exact", txn_ref: "VPY-0310" },
              { date: "15-Mar", bank_ref: "UPI/2026031500789", narration: "Pay from unknown ref", amount: 3600, match: "suggested", txn_ref: null },
              { date: "18-Mar", bank_ref: "IMPS/2026031800012", narration: "TechLift Elevators", amount: -15000, match: "exact", txn_ref: "VPY-0318" },
              { date: "20-Mar", bank_ref: "CR/2026032000345", narration: "Interest credit", amount: 1250, match: "unmatched", txn_ref: null },
            ]} />
          </Card>
        </div>
      )}

      <Modal open={showJournalModal} onClose={() => setShowJournalModal(false)} title="New Journal Entry" width={680}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
          {[["Date", "date"], ["Reference No", "text"], ["Narration", "text"]].map(([l, t]) => (
            <div key={l}><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>{l}</div><Input value="" onChange={() => {}} placeholder={l} type={t} /></div>
          ))}
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr", gap: 8, marginBottom: 6 }}>
            {["Account", "Narration", "Debit (₹)", "Credit (₹)"].map(h => <div key={h} style={{ color: C.textMuted, fontSize: 10 }}>{h}</div>)}
          </div>
          {jLines.map((line, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr", gap: 8, marginBottom: 8 }}>
              <Select value={line.account} onChange={v => setJLines(prev => prev.map((l, j) => j === i ? { ...l, account: v } : l))} options={[{ value: "", label: "Select Account" }, ...COA_DATA.map(a => ({ value: a.code, label: `${a.code} — ${a.name}` }))]} />
              <Input value={line.narration} onChange={v => setJLines(prev => prev.map((l, j) => j === i ? { ...l, narration: v } : l))} placeholder="Narration" />
              <Input value={line.debit} onChange={v => setJLines(prev => prev.map((l, j) => j === i ? { ...l, debit: v, credit: "" } : l))} placeholder="0.00" />
              <Input value={line.credit} onChange={v => setJLines(prev => prev.map((l, j) => j === i ? { ...l, credit: v, debit: "" } : l))} placeholder="0.00" />
            </div>
          ))}
          <Btn color={C.textSub} sm onClick={() => setJLines(p => [...p, { account: "", narration: "", debit: "", credit: "" }])}>+ Add Line</Btn>
        </div>
        <div style={{ background: balanced ? C.greenSoft : C.redSoft, border: `1px solid ${balanced ? C.green : C.red}33`, borderRadius: 8, padding: "10px 14px", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: C.textSub, fontSize: 12 }}>Total Debits: <strong style={{ color: C.red }}>₹{totalDr.toFixed(2)}</strong></span>
            <span style={{ color: C.textSub, fontSize: 12 }}>Total Credits: <strong style={{ color: C.green }}>₹{totalCr.toFixed(2)}</strong></span>
            <span style={{ color: balanced ? C.green : C.red, fontSize: 12, fontWeight: 700 }}>{balanced ? "✓ Balanced" : `Out of balance: ₹${Math.abs(totalDr - totalCr).toFixed(2)}`}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn color={C.teal} full disabled={!balanced}>Submit to Checker</Btn>
          <Btn color={C.textSub} full onClick={() => setShowJournalModal(false)}>Cancel</Btn>
        </div>
      </Modal>
    </div>
  );
}

function BillingModule() {
  const [tab, setTab] = useState("invoices");
  const statusColor = { paid: "green", pending: "gold", overdue: "red", partial: "blue" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="✅" label="Collected" value="₹2.16L" color={C.green} sub="4 paid · 60%" />
        <StatCard icon="⏳" label="Pending" value="₹84,000" color={C.gold} sub="20 units" />
        <StatCard icon="❗" label="Overdue (30d+)" value="₹28,800" color={C.red} sub="8 units" />
        <StatCard icon="🧾" label="GST Collected" value="₹1,620" color={C.blue} />
      </div>
      <Tabs tabs={[
        { id: "invoices", label: "Invoice Register" },
        { id: "ageing", label: "Arrears Ageing" },
        { id: "settings", label: "Billing Config" },
      ]} active={tab} onChange={setTab} />
      {tab === "invoices" && (
        <Card>
          <SectionHeader title="Invoice Register — March 2026" actions={<>
            <Btn color={C.orange} icon="⚡">Generate Bulk Bills</Btn>
            <Btn color={C.blue} icon="📤">Export XLSX</Btn>
          </>} />
          <Table cols={[
            { key: "id", label: "Invoice No", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
            { key: "flat", label: "Flat", render: v => <span style={{ color: C.orange, fontWeight: 700 }}>{v}</span> },
            { key: "name", label: "Member" },
            { key: "base", label: "Base (₹)", render: v => `₹${v.toLocaleString("en-IN")}` },
            { key: "gst", label: "GST (₹)", render: v => v > 0 ? <span style={{ color: C.gold }}>₹{v}</span> : "Exempt" },
            { key: "total", label: "Total (₹)", render: v => <span style={{ color: C.text, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
            { key: "due", label: "Due Date" },
            { key: "mode", label: "Mode", render: v => v ? <Badge color="teal">{v}</Badge> : <span style={{ color: C.textMuted }}>—</span> },
            { key: "status", label: "Status", render: v => <Badge color={statusColor[v] || "muted"}>{v}</Badge> },
            { key: "id", label: "", render: (_, row) => row.status !== "paid" ? <Btn sm color={C.teal}>Send Reminder</Btn> : <Btn sm color={C.blue}>Receipt</Btn> },
          ]} rows={INVOICES_DATA} />
        </Card>
      )}
      {tab === "ageing" && (
        <Card>
          <SectionHeader title="Arrears Ageing Dashboard" sub="Outstanding dues by age bucket" />
          {[
            { range: "0–30 days", amount: 36000, units: 10, color: C.gold },
            { range: "31–60 days", amount: 28800, units: 8, color: C.orange },
            { range: "61–90 days", amount: 10800, units: 3, color: C.red },
            { range: "90+ days", amount: 8400, units: 2, color: C.red },
          ].map(a => (
            <div key={a.range} style={{ background: C.surface, borderRadius: 10, padding: "14px 18px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{a.range}</div>
                <div style={{ color: C.textSub, fontSize: 11, marginTop: 2 }}>{a.units} units outstanding</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: a.color, fontSize: 22, fontWeight: 800 }}>₹{a.amount.toLocaleString("en-IN")}</div>
                <Btn sm color={a.color}>Send Reminders</Btn>
              </div>
            </div>
          ))}
        </Card>
      )}
      {tab === "settings" && (
        <Card>
          <SectionHeader title="Billing Configuration" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              { label: "Billing Model", value: "Flat Rate", note: "Same amount per unit" },
              { label: "Monthly Maintenance", value: "₹3,600 / unit", note: "Excluding GST" },
              { label: "GST Threshold", value: "₹7,500/month/unit", note: "GST @ 18% above threshold" },
              { label: "Interest on Arrears", value: "18% p.a.", note: "Daily accrual post due date" },
              { label: "Billing Day", value: "1st of Month", note: "Auto-generate on this day" },
              { label: "Due Date", value: "10th of Month", note: "Grace period: 10 days" },
            ].map(f => (
              <div key={f.label} style={{ background: C.surface, borderRadius: 10, padding: "14px 16px" }}>
                <div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>{f.label}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 14 }}>{f.value}</div>
                <div style={{ color: C.textSub, fontSize: 10, marginTop: 2 }}>{f.note}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function GSTModule() {
  const [tab, setTab] = useState("summary");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="📤" label="Output GST (Mar)" value="₹12,420" color={C.red} />
        <StatCard icon="📥" label="Input Tax Credit" value="₹4,860" color={C.green} />
        <StatCard icon="💳" label="Net GST Payable" value="₹7,560" color={C.gold} />
        <StatCard icon="⚡" label="RCM Liability" value="₹0" color={C.blue} />
      </div>
      <Tabs tabs={[
        { id: "summary", label: "GST Summary" },
        { id: "register", label: "GST Register" },
        { id: "reconcile", label: "Reconciliation" },
        { id: "returns", label: "Return Filing" },
      ]} active={tab} onChange={setTab} />
      {tab === "summary" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <Card>
            <SectionHeader title="Output GST (Collected)" sub="From maintenance billing above ₹7,500/unit/month" />
            {[
              { desc: "Maintenance above ₹7,500 threshold", txn: 5, cgst: 6210, sgst: 6210, total: 12420 },
              { desc: "Non-Occupancy Charges (18% GST)", txn: 3, cgst: 432, sgst: 432, total: 864 },
            ].map((r, i) => (
              <div key={i} style={{ background: C.surface, borderRadius: 8, padding: "12px 14px", marginBottom: 8 }}>
                <div style={{ color: C.text, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{r.desc}</div>
                <div style={{ display: "flex", gap: 16 }}>
                  <span style={{ color: C.textMuted, fontSize: 11 }}>CGST: <strong style={{ color: C.gold }}>₹{r.cgst}</strong></span>
                  <span style={{ color: C.textMuted, fontSize: 11 }}>SGST: <strong style={{ color: C.gold }}>₹{r.sgst}</strong></span>
                  <span style={{ color: C.textMuted, fontSize: 11 }}>Total: <strong style={{ color: C.red }}>₹{r.total}</strong></span>
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <SectionHeader title="Input Tax Credit (ITC)" sub="GST paid on vendor invoices" />
            {[
              { vendor: "TechLift Elevators", inv: "TL-INV-2603", igst: 0, cgst: 1350, sgst: 1350, eligible: true },
              { vendor: "BuildRight Repairs", inv: "BR-INV-2603", igst: 0, cgst: 738, sgst: 738, eligible: true },
              { vendor: "CleanPro Services", inv: "CP-INV-2603", igst: 0, cgst: 252, sgst: 252, eligible: false },
            ].map((r, i) => (
              <div key={i} style={{ background: C.surface, borderRadius: 8, padding: "12px 14px", marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ color: C.text, fontSize: 12, fontWeight: 600 }}>{r.vendor}</div>
                  <Badge color={r.eligible ? "green" : "red"}>{r.eligible ? "ITC Eligible" : "Blocked"}</Badge>
                </div>
                <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
                  <span style={{ color: C.textMuted, fontSize: 11 }}>CGST: <strong style={{ color: r.eligible ? C.green : C.textMuted }}>₹{r.cgst}</strong></span>
                  <span style={{ color: C.textMuted, fontSize: 11 }}>SGST: <strong style={{ color: r.eligible ? C.green : C.textMuted }}>₹{r.sgst}</strong></span>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}
      {tab === "returns" && (
        <Card>
          <SectionHeader title="GST Return Filing" sub="GSTR-1 · GSTR-3B · GSTR-9" />
          {[
            { return: "GSTR-1", desc: "Outward Supplies (Monthly)", period: "March 2026", due: "11-Apr-26", status: "ready", records: 12 },
            { return: "GSTR-3B", desc: "Summary Return (Monthly)", period: "March 2026", due: "20-Apr-26", status: "ready", records: null },
            { return: "GSTR-9", desc: "Annual Return", period: "FY 2025-26", due: "31-Dec-26", status: "pending", records: null },
          ].map(r => (
            <div key={r.return} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                  <span style={{ color: C.blue, fontWeight: 800, fontSize: 14 }}>{r.return}</span>
                  <Badge color={r.status === "ready" ? "green" : "gold"}>{r.status}</Badge>
                </div>
                <div style={{ color: C.text, fontSize: 13 }}>{r.desc}</div>
                <div style={{ color: C.textMuted, fontSize: 11, marginTop: 2 }}>Period: {r.period} · Due: {r.due}{r.records && ` · ${r.records} records`}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn sm color={C.teal} icon="📥">Download JSON</Btn>
                {r.status === "ready" && <Btn sm color={C.orange}>File on Portal</Btn>}
              </div>
            </div>
          ))}
        </Card>
      )}
      {(tab === "register" || tab === "reconcile") && (
        <Card><div style={{ color: C.textSub, textAlign: "center", padding: 40 }}>
          {tab === "register" ? "GST transaction register with invoice-level detail" : "GSTR-1 vs GSTR-3B reconciliation with mismatch detection"}
          <br /><br /><Btn color={C.blue}>Load Data</Btn>
        </div></Card>
      )}
    </div>
  );
}

function TDSModule() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="💰" label="TDS Deducted (Q4)" value="₹2,885" color={C.gold} />
        <StatCard icon="📋" label="Vendors Covered" value="3" color={C.blue} />
        <StatCard icon="📅" label="Q4 Return Due" value="31-May-26" color={C.teal} />
        <StatCard icon="📄" label="Form 16A Due" value="15-Jun-26" color={C.orange} />
      </div>
      <Card>
        <SectionHeader title="TDS Deduction Register" sub="Sections 194C, 194J, 194I — Rate master maintained by Platform Compliance" actions={<Btn color={C.teal} icon="📄">Generate Form 26Q</Btn>} />
        <Table cols={[
          { key: "name", label: "Vendor", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "pan", label: "PAN" },
          { key: "section", label: "Section" },
          { key: "rate", label: "Rate" },
          { key: "cumulative", label: "Cumulative (₹)", render: v => `₹${v.toLocaleString("en-IN")}` },
          { key: "threshold", label: "Threshold (₹)", render: v => `₹${v.toLocaleString("en-IN")}` },
          { key: "tds_amount", label: "TDS Deducted", render: v => <span style={{ color: C.gold, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
          { key: "status", label: "Status", render: v => <Badge color={v === "deducted" ? "green" : "gold"}>{v}</Badge> },
          { key: "name", label: "", render: () => <Btn sm color={C.blue}>Form 16A</Btn> },
        ]} rows={[
          { name: "CleanPro Services", pan: "ABCDE1234F", section: "194C", rate: "2%", cumulative: 28000, threshold: 30000, tds_amount: 0, status: "below_threshold" },
          { name: "TechLift Elevators", pan: "FGHIJ5678K", section: "194C", rate: "2%", cumulative: 120000, threshold: 30000, tds_amount: 2400, status: "deducted" },
          { name: "BuildRight Repairs", pan: "LMNOP9012Q", section: "194C", rate: "1%", cumulative: 48500, threshold: 30000, tds_amount: 485, status: "deducted" },
        ]} />
        <div style={{ background: C.goldSoft, border: `1px solid ${C.gold}33`, borderRadius: 8, padding: "10px 14px", marginTop: 14 }}>
          <div style={{ color: C.gold, fontWeight: 700, fontSize: 11 }}>⚠ TDS Threshold Alert</div>
          <div style={{ color: C.textSub, fontSize: 11, marginTop: 2 }}>CleanPro Services cumulative payment ₹28,000 is approaching 194C threshold of ₹30,000. TDS will be deducted on next payment.</div>
        </div>
      </Card>
    </div>
  );
}

function MembersModule() {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const filtered = MEMBERS_DATA.filter(m => m.flat.toLowerCase().includes(search.toLowerCase()) || m.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="🏠" label="Total Units" value="60" color={C.blue} />
        <StatCard icon="👤" label="Active Members" value="57" color={C.green} />
        <StatCard icon="🔑" label="Owners" value="42" color={C.teal} />
        <StatCard icon="🏷️" label="Tenants" value="15" color={C.gold} />
        <StatCard icon="⚠️" label="Pending KYC" value="3" color={C.red} />
      </div>
      <Card>
        <SectionHeader title="Member Directory" actions={<>
          <Input value={search} onChange={setSearch} placeholder="Search flat or name…" style={{ width: 200 }} />
          <Btn color={C.teal} icon="+">Add Member</Btn>
          <Btn color={C.blue} icon="📤">Export</Btn>
        </>} />
        <Table cols={[
          { key: "flat", label: "Flat", render: v => <span style={{ color: C.orange, fontWeight: 700 }}>{v}</span> },
          { key: "name", label: "Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "type", label: "Type", render: v => <Badge color={v === "Owner" ? "teal" : "gold"}>{v}</Badge> },
          { key: "area", label: "Area (sq ft)" },
          { key: "mobile", label: "Mobile" },
          { key: "dues", label: "Outstanding", render: v => v > 0 ? <span style={{ color: C.red, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> : <span style={{ color: C.green }}>NIL</span> },
          { key: "status", label: "Status", render: v => <Badge color={v === "active" ? "green" : "red"} dot>{v}</Badge> },
          { key: "flat", label: "", render: (_, row) => <Btn sm color={C.blue} onClick={() => setModal(row)}>View</Btn> },
        ]} rows={filtered} />
      </Card>
      <Modal open={!!modal} onClose={() => setModal(null)} title={`Member — ${modal?.flat} ${modal?.name}`}>
        {modal && <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[["Flat", modal.flat], ["Name", modal.name], ["Type", modal.type], ["Mobile", modal.mobile], ["Email", modal.email], ["PAN", modal.pan], ["Area", `${modal.area} sq ft`], ["Outstanding", modal.dues > 0 ? `₹${modal.dues.toLocaleString("en-IN")}` : "NIL"]].map(([k, v]) => (
              <div key={k} style={{ background: C.surface, borderRadius: 8, padding: "10px 14px" }}>
                <div style={{ color: C.textMuted, fontSize: 10 }}>{k}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn color={C.blue} full>🧾 View Ledger</Btn>
            <Btn color={C.gold} full>📄 Download NOC</Btn>
            <Btn color={C.red} full>🔄 Transfer Unit</Btn>
          </div>
        </>}
      </Modal>
    </div>
  );
}

function MaintenanceModule() {
  const [tickets, setTickets] = useState(TICKETS_DATA);
  const [showModal, setShowModal] = useState(false);
  const prioColor = { critical: "red", high: "gold", medium: "blue", low: "teal" };
  const statColor = { open: "gold", in_progress: "blue", resolved: "green", closed: "muted" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="🆕" label="Open" value="4" color={C.gold} />
        <StatCard icon="🔨" label="In Progress" value="1" color={C.blue} />
        <StatCard icon="✅" label="Resolved (Mar)" value="14" color={C.green} trend={8} />
        <StatCard icon="⚡" label="SLA Breached" value="1" color={C.red} />
        <StatCard icon="⭐" label="Avg Rating" value="4.2/5" color={C.gold} />
      </div>
      <AlertBanner type="error">🚨 #T-289 (Lift A-07) has breached 4h SLA. AMC Team notified. Escalated to Admin.</AlertBanner>
      <Card>
        <SectionHeader title="Maintenance Ticket Register" sub="Open → Assigned → In Progress → Pending Confirmation → Resolved → Closed" actions={<Btn color={C.orange} icon="+" onClick={() => setShowModal(true)}>Raise Ticket</Btn>} />
        {tickets.map(t => (
          <div key={t.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${C[prioColor[t.priority]] || C.textMuted}`, borderRadius: 10, padding: "14px 18px", marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: C.blue, fontWeight: 700, fontSize: 12 }}>{t.id}</span>
                  <span style={{ color: C.orange, fontWeight: 700, fontSize: 12 }}>{t.unit}</span>
                  <Badge color={prioColor[t.priority]}>{t.priority}</Badge>
                  <Badge color="blue">{t.cat}</Badge>
                  {t.cost && <Badge color="gold">₹{t.cost.toLocaleString("en-IN")}</Badge>}
                </div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{t.issue}</div>
                <div style={{ color: C.textSub, fontSize: 11, marginTop: 4 }}>
                  {t.name} · Raised: {t.created} · SLA: {t.sla} · Assigned: {t.assigned}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Badge color={statColor[t.status]}>{t.status.replace("_", " ")}</Badge>
                {(t.status === "open" || t.status === "in_progress") && (
                  <Btn sm color={C.green} onClick={() => setTickets(prev => prev.map(x => x.id === t.id ? { ...x, status: "resolved" } : x))}>✓ Resolve</Btn>
                )}
              </div>
            </div>
          </div>
        ))}
      </Card>
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Raise Maintenance Ticket">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[["Unit No", "text"], ["Member Name", "text"], ["Category", "text"], ["Description", "text"]].map(([l, t]) => (
            <div key={l}><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>{l}</div><Input value="" onChange={() => {}} placeholder={l} type={t} /></div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Priority</div><Select value="" onChange={() => {}} options={["Low", "Medium", "High", "Urgent"].map(v => ({ value: v, label: v }))} /></div>
            <div><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Assign To</div><Select value="" onChange={() => {}} options={[{ value: "", label: "Unassigned" }, ...VENDORS_DATA.map(v => ({ value: v.id, label: v.name }))]} /></div>
          </div>
          <Btn color={C.teal} full onClick={() => setShowModal(false)}>Submit Ticket</Btn>
        </div>
      </Modal>
    </div>
  );
}

function BudgetModule() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="📊" label="Total Budget (FY)" value="₹3.94L" color={C.blue} />
        <StatCard icon="📈" label="Actual Spend (Mar)" value="₹1.08L" color={C.teal} />
        <StatCard icon="⚠️" label="Over Budget Lines" value="1" color={C.red} sub="Electricity +8%" />
        <StatCard icon="✅" label="Under Budget Lines" value="4" color={C.green} />
      </div>
      <Card>
        <SectionHeader title="Budget vs Actual — March 2026" sub="Approved budget FY 2025-26 · Variance threshold alert at 90%" actions={<Btn color={C.teal} icon="📊">Budget Revision</Btn>} />
        <Table cols={[
          { key: "head", label: "Account Head", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "type", label: "Type", render: v => <Badge color={v === "Income" ? "green" : "red"}>{v}</Badge> },
          { key: "budget", label: "Budget (₹)", render: v => `₹${v.toLocaleString("en-IN")}` },
          { key: "actual", label: "Actual (₹)", render: v => <span style={{ color: C.text, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
          { key: "variance", label: "Variance (₹)", render: v => <span style={{ color: v >= 0 ? C.green : C.red, fontWeight: 700 }}>₹{Math.abs(v).toLocaleString("en-IN")} {v >= 0 ? "▲" : "▼"}</span> },
          { key: "pct", label: "Achievement %", render: v => (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 60 }}><ProgressBar value={Math.min(v, 100)} color={v > 100 ? C.red : v > 85 ? C.gold : C.green} /></div>
              <span style={{ color: v > 100 ? C.red : C.text, fontWeight: 700, fontSize: 11 }}>{v}%</span>
            </div>
          )},
        ]} rows={BUDGET_DATA} />
      </Card>
    </div>
  );
}

function VendorsModule() {
  const [modal, setModal] = useState(null);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="🏭" label="Active Vendors" value="4" color={C.blue} />
        <StatCard icon="💳" label="YTD Payments" value="₹16.4L" color={C.teal} />
        <StatCard icon="📅" label="Contracts Expiring" value="1" color={C.red} sub="TechLift — Mar 31" />
        <StatCard icon="⭐" label="Avg Rating" value="4.2" color={C.gold} />
      </div>
      <Card>
        <SectionHeader title="Vendor Master" actions={<>
          <Btn color={C.teal} icon="+">Add Vendor</Btn>
          <Btn color={C.blue} icon="📋">New PO</Btn>
        </>} />
        <Table cols={[
          { key: "id", label: "Vendor ID", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
          { key: "name", label: "Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "cat", label: "Category", render: v => <Badge color="blue">{v}</Badge> },
          { key: "gst", label: "GSTIN" },
          { key: "tds", label: "TDS Section", render: v => v || <span style={{ color: C.textMuted }}>N/A</span> },
          { key: "ytd", label: "YTD Paid (₹)", render: v => <span style={{ color: C.teal, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
          { key: "rating", label: "Rating", render: v => v ? <span style={{ color: C.gold }}>⭐ {v}</span> : <span style={{ color: C.textMuted }}>—</span> },
          { key: "status", label: "Status", render: v => <Badge color="green" dot>{v}</Badge> },
          { key: "id", label: "", render: (_, row) => <Btn sm color={C.blue} onClick={() => setModal(row)}>View</Btn> },
        ]} rows={VENDORS_DATA} />
      </Card>
      <AlertBanner type="warn" onClose={() => {}}>📅 TechLift Elevators contract expires on 31-Mar-26 (in 27 days). Initiate renewal workflow.</AlertBanner>
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.name || ""}>
        {modal && <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[["Vendor ID", modal.id], ["Category", modal.cat], ["GSTIN", modal.gst], ["PAN", modal.pan], ["TDS Section", modal.tds || "N/A"], ["YTD Paid", `₹${modal.ytd.toLocaleString("en-IN")}`]].map(([k, v]) => (
              <div key={k} style={{ background: C.surface, borderRadius: 8, padding: "10px 14px" }}>
                <div style={{ color: C.textMuted, fontSize: 10 }}>{k}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn color={C.blue} full>📋 Raise PO</Btn>
            <Btn color={C.teal} full>📄 View Contracts</Btn>
            <Btn color={C.gold} full>💳 Payment History</Btn>
          </div>
        </>}
      </Modal>
    </div>
  );
}

function PayrollModule() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="👷" label="Staff Count" value="3" color={C.blue} />
        <StatCard icon="💰" label="Gross Payroll" value="₹51,000" color={C.teal} />
        <StatCard icon="📋" label="PF Liability" value="₹3,960" color={C.gold} />
        <StatCard icon="🏥" label="ESI Liability" value="₹382" color={C.green} />
        <StatCard icon="💳" label="Net Disbursed" value="₹46,658" color={C.orange} />
      </div>
      <Card>
        <SectionHeader title="Monthly Payroll — March 2026" sub="PF + ESI + PT computed · Maker-Checker required before disbursement" actions={<>
          <Btn color={C.teal} icon="⚡">Compute Payroll</Btn>
          <Btn color={C.blue} icon="📄">PF ECR</Btn>
          <Btn color={C.gold} icon="🏥">ESI Challan</Btn>
        </>} />
        <Table cols={[
          { key: "id", label: "ID", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
          { key: "name", label: "Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>{v}</span> },
          { key: "designation", label: "Designation" },
          { key: "gross", label: "Gross (₹)", render: v => `₹${v.toLocaleString("en-IN")}` },
          { key: "pf", label: "PF (₹)", render: v => <span style={{ color: C.gold }}>₹{v}</span> },
          { key: "esi", label: "ESI (₹)", render: v => <span style={{ color: C.gold }}>₹{v}</span> },
          { key: "net", label: "Net Pay (₹)", render: v => <span style={{ color: C.green, fontWeight: 700 }}>₹{v.toLocaleString("en-IN")}</span> },
          { key: "pf_uan", label: "PF UAN" },
          { key: "id", label: "", render: () => <Btn sm color={C.blue}>Salary Slip</Btn> },
        ]} rows={STAFF_DATA} />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 14 }}>
          <Btn color={C.gold}>Submit to Checker</Btn>
        </div>
      </Card>
    </div>
  );
}

function AGMModule() {
  const [activeTab, setActiveTab] = useState("meetings");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Tabs tabs={[{ id: "meetings", label: "Meetings" }, { id: "agenda", label: "Agenda & Voting" }]} active={activeTab} onChange={setActiveTab} />
      {activeTab === "meetings" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <StatCard icon="📅" label="Upcoming" value="1" color={C.blue} sub="AGM — Mar 28" />
            <StatCard icon="✅" label="Completed (FY)" value="5" color={C.green} />
            <StatCard icon="👥" label="AGM Quorum Req." value="20 members" color={C.gold} />
            <StatCard icon="✉️" label="Notices Sent" value="60 members" color={C.teal} />
          </div>
          {MEETINGS_DATA.map(m => (
            <Card key={m.id} glow={m.status === "scheduled" ? C.blue : C.border}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                    <Badge color={m.type === "AGM" ? "orange" : "blue"}>{m.type}</Badge>
                    <Badge color={m.status === "scheduled" ? "teal" : "green"}>{m.status}</Badge>
                  </div>
                  <div style={{ color: C.text, fontWeight: 700, fontSize: 14 }}>{m.title}</div>
                  <div style={{ color: C.textSub, fontSize: 12, marginTop: 4 }}>📅 {m.date} · 🕐 {m.time} · 📍 {m.venue}</div>
                  <div style={{ color: C.textSub, fontSize: 11, marginTop: 6 }}>
                    Quorum: {m.quorum} required · {m.confirmed} confirmed attendance
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>AGENDA</div>
                    {m.agenda.map((a, i) => <div key={i} style={{ color: C.textSub, fontSize: 11, marginBottom: 2 }}>• {a}</div>)}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
                  <Btn sm color={C.blue}>📨 Send Notice</Btn>
                  <Btn sm color={C.teal}>📋 Minutes</Btn>
                  {m.status === "scheduled" && <Btn sm color={C.orange}>🗳 Start Meeting</Btn>}
                </div>
              </div>
            </Card>
          ))}
          <Btn color={C.teal} icon="+" onClick={() => {}}>Schedule Meeting</Btn>
        </div>
      )}
      {activeTab === "agenda" && (
        <Card>
          <SectionHeader title="AGM 2025-26 — Agenda & Voting" sub="Real-time vote tally · Digital resolution recording" />
          {[
            { item: "AGM-2025-001", title: "Adoption of Audited Accounts FY 2024-25", yes: 38, no: 2, abstain: 3, total: 43, status: "passed" },
            { item: "AGM-2025-002", title: "Election of Managing Committee 2025-26", yes: 35, no: 5, abstain: 3, total: 43, status: "passed" },
            { item: "AGM-2025-003", title: "Maintenance Rate Revision — ₹3,200 to ₹3,600", yes: 28, no: 12, abstain: 3, total: 43, status: "passed" },
            { item: "AGM-2025-004", title: "AMC Contract Renewal — TechLift ₹1.8L p.a.", yes: 40, no: 1, abstain: 2, total: 43, status: "pending" },
          ].map(a => (
            <div key={a.item} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div>
                  <span style={{ color: C.textMuted, fontSize: 10, marginRight: 8 }}>{a.item}</span>
                  <span style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{a.title}</span>
                </div>
                <Badge color={a.status === "passed" ? "green" : a.status === "failed" ? "red" : "gold"}>{a.status}</Badge>
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                <div style={{ textAlign: "center" }}><div style={{ color: C.green, fontWeight: 800, fontSize: 18 }}>{a.yes}</div><div style={{ color: C.textMuted, fontSize: 10 }}>Yes</div></div>
                <div style={{ textAlign: "center" }}><div style={{ color: C.red, fontWeight: 800, fontSize: 18 }}>{a.no}</div><div style={{ color: C.textMuted, fontSize: 10 }}>No</div></div>
                <div style={{ textAlign: "center" }}><div style={{ color: C.textSub, fontWeight: 800, fontSize: 18 }}>{a.abstain}</div><div style={{ color: C.textMuted, fontSize: 10 }}>Abstain</div></div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Approval: {Math.round((a.yes / a.total) * 100)}%</div>
                  <ProgressBar value={a.yes} max={a.total} color={C.green} />
                </div>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

function DocumentsModule() {
  const catColor = { Legal: "orange", Financial: "green", Governance: "blue", Vendor: "gold", Member: "teal" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="📁" label="Total Documents" value="5" color={C.blue} />
        <StatCard icon="⚠️" label="Expiring Soon" value="1" color={C.red} sub="TechLift Contract" />
        <StatCard icon="💾" label="Storage Used" value="12.4 MB" color={C.teal} sub="of 5 GB" />
        <StatCard icon="🔒" label="Encrypted" value="100%" color={C.green} />
      </div>
      <Card>
        <SectionHeader title="Document Management System" sub="AES-256 encrypted · Version controlled · Role-based access" actions={<Btn color={C.teal} icon="📤">Upload Document</Btn>} />
        <Table cols={[
          { key: "id", label: "Doc ID", render: v => <span style={{ color: C.blue, fontWeight: 700 }}>{v}</span> },
          { key: "name", label: "Document Name", render: v => <span style={{ color: C.text, fontWeight: 600 }}>📄 {v}</span> },
          { key: "cat", label: "Category", render: v => <Badge color={catColor[v] || "blue"}>{v}</Badge> },
          { key: "size", label: "Size" },
          { key: "uploaded", label: "Uploaded" },
          { key: "access", label: "Access" },
          { key: "expiry", label: "Expiry", render: v => v ? <span style={{ color: C.red, fontWeight: 600 }}>⚠ {v}</span> : <span style={{ color: C.textMuted }}>No expiry</span> },
          { key: "id", label: "", render: () => <><Btn sm color={C.blue}>👁 View</Btn></> },
        ]} rows={DOCS_DATA} />
      </Card>
    </div>
  );
}

function ReportsModule() {
  const reports = [
    { name: "Trial Balance", type: "Financial", period: "Mar 2026", status: "ready" },
    { name: "Income & Expenditure", type: "Financial", period: "Mar 2026", status: "ready" },
    { name: "Balance Sheet", type: "Financial", period: "As at 31-Mar-26", status: "ready" },
    { name: "Cash Flow Statement", type: "Financial", period: "FY 2025-26", status: "ready" },
    { name: "Fund-wise Summary", type: "Financial", period: "Mar 2026", status: "ready" },
    { name: "Member Dues Ageing", type: "Billing", period: "04-Mar-26", status: "ready" },
    { name: "GSTR-1 JSON Export", type: "GST", period: "Mar 2026", status: "queued" },
    { name: "GSTR-3B Summary", type: "GST", period: "Mar 2026", status: "ready" },
    { name: "TDS Form 26Q", type: "TDS", period: "Q4 FY25-26", status: "ready" },
    { name: "Audit Trail Log", type: "Compliance", period: "Mar 2026", status: "ready" },
    { name: "Budget vs Actual", type: "Management", period: "Mar 2026", status: "ready" },
    { name: "Vendor Payment Summary", type: "Management", period: "FY 2025-26", status: "ready" },
  ];
  const typeColor = { Financial: "green", Billing: "gold", GST: "blue", TDS: "teal", Compliance: "red", Management: "purple" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <Card>
        <SectionHeader title="Financial Reporting Suite" sub="All reports are print-ready PDF + XLSX exportable · Shareable via 7-day time-limited link" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {reports.map((r, i) => (
            <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <Badge color={typeColor[r.type] || "blue"}>{r.type}</Badge>
                <Badge color={r.status === "ready" ? "green" : "gold"}>{r.status}</Badge>
              </div>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{r.name}</div>
              <div style={{ color: C.textMuted, fontSize: 10, marginBottom: 10 }}>{r.period}</div>
              <div style={{ display: "flex", gap: 6 }}>
                {r.status === "ready" ? <>
                  <Btn sm color={C.blue}>📄 PDF</Btn>
                  <Btn sm color={C.teal}>📊 XLSX</Btn>
                  <Btn sm color={C.textSub}>🔗 Share</Btn>
                </> : <Btn sm color={C.gold} disabled>Queued…</Btn>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function NoticesModule() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="📣" label="Sent (Mar)" value="4" color={C.blue} />
        <StatCard icon="👁️" label="Avg Read Rate" value="78%" color={C.green} trend={5} />
        <StatCard icon="📱" label="SMS Credits" value="420" color={C.gold} sub="~7 blasts left" />
        <StatCard icon="📧" label="Email Delivered" value="99.1%" color={C.teal} />
      </div>
      <Card>
        <SectionHeader title="Communication Log" sub="SMS · Email · WhatsApp · Push" actions={<Btn color={C.orange} icon="✉️" onClick={() => setShowModal(true)}>Compose Notice</Btn>} />
        {NOTICES_DATA.map(n => (
          <div key={n.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: C.textMuted, fontSize: 10 }}>{n.id}</span>
                  <Badge color={n.priority === "high" ? "red" : n.priority === "medium" ? "gold" : "teal"}>{n.priority}</Badge>
                  {n.channels.map(ch => <Badge key={ch} color="blue">{ch}</Badge>)}
                </div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: 13 }}>{n.title}</div>
                <div style={{ color: C.textMuted, fontSize: 11, marginTop: 2 }}>Sent: {n.date}</div>
                <div style={{ marginTop: 8 }}><ProgressBar value={n.read} max={n.sent} color={C.teal} /></div>
                <div style={{ color: C.textSub, fontSize: 10, marginTop: 4 }}>{n.read}/{n.sent} read ({Math.round((n.read / n.sent) * 100)}%)</div>
              </div>
              <div style={{ textAlign: "right", marginLeft: 16 }}>
                <div style={{ color: C.text, fontSize: 24, fontWeight: 900 }}>{Math.round((n.read / n.sent) * 100)}%</div>
                <div style={{ color: C.textMuted, fontSize: 10 }}>read rate</div>
              </div>
            </div>
          </div>
        ))}
      </Card>
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Compose Notice">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Title</div><Input value="" onChange={() => {}} placeholder="Notice title…" /></div>
          <div><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Message</div><textarea placeholder="Enter your message…" style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", color: C.text, fontSize: 12, outline: "none", width: "100%", minHeight: 100, fontFamily: FONT, resize: "vertical" }} /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Recipients</div><Select value="" onChange={() => {}} options={[{ value: "all", label: "All Residents" }, { value: "wing_a", label: "Wing A" }, { value: "wing_b", label: "Wing B" }, { value: "arrears", label: "Members with Arrears" }]} /></div>
            <div><div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Priority</div><Select value="" onChange={() => {}} options={[{ value: "low", label: "Low" }, { value: "medium", label: "Medium" }, { value: "high", label: "High — Urgent" }]} /></div>
          </div>
          <div style={{ color: C.textMuted, fontSize: 10, marginBottom: 4 }}>Channels</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["SMS", "Email", "WhatsApp", "Push"].map(ch => (
              <button key={ch} style={{ background: C.teal + "22", border: `1px solid ${C.teal}44`, borderRadius: 6, padding: "5px 12px", color: C.teal, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>{ch}</button>
            ))}
          </div>
          <Btn color={C.orange} full onClick={() => setShowModal(false)}>📤 Send Notice</Btn>
        </div>
      </Modal>
    </div>
  );
}

function SettingsModule() {
  const roles = [
    { role: "ADMIN", permissions: ["All modules", "User management", "Configuration"], mfa: true, users: 1 },
    { role: "TREASURER", permissions: ["Accounting", "Billing", "GST/TDS", "Reports", "Payroll"], mfa: true, users: 1 },
    { role: "MAKER", permissions: ["Create transactions", "Upload docs"], mfa: false, users: 2 },
    { role: "CHECKER", permissions: ["Approve/Reject transactions", "View all"], mfa: true, users: 2 },
    { role: "COMMITTEE", permissions: ["Dashboard read-only", "AGM voting", "Reports read"], mfa: false, users: 5 },
    { role: "RESIDENT", permissions: ["Self-service portal", "Tickets", "Notices"], mfa: false, users: 48 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard icon="👤" label="Total Users" value="59" color={C.blue} />
        <StatCard icon="🔐" label="MFA Enabled" value="6" color={C.green} sub="All financial roles" />
        <StatCard icon="🚫" label="Inactive (90d+)" value="2" color={C.red} sub="Auto-suspended" />
        <StatCard icon="🎭" label="Custom Roles" value="0" color={C.textMuted} />
      </div>
      <Card>
        <SectionHeader title="RBAC — Role Based Access Control" sub="Strict segregation · No role inheritance · API-layer enforcement" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {roles.map(r => (
            <div key={r.role} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                  <span style={{ color: C.text, fontWeight: 800, fontSize: 13 }}>{r.role}</span>
                  {r.mfa && <Badge color="green">MFA Required</Badge>}
                  <Badge color="blue">{r.users} user{r.users > 1 ? "s" : ""}</Badge>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {r.permissions.map(p => <Badge key={p} color="muted">{p}</Badge>)}
                </div>
              </div>
              <Btn sm color={C.blue}>Manage</Btn>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <SectionHeader title="Maker-Checker Constraint" sub="System-enforced · Cannot be overridden by configuration" />
        <div style={{ background: C.redSoft, border: `1px solid ${C.red}33`, borderRadius: 10, padding: "14px 18px" }}>
          <div style={{ color: C.red, fontWeight: 700, marginBottom: 6 }}>🔒 Strict Segregation Rules</div>
          {["Same user cannot hold MAKER + CHECKER simultaneously", "Maker cannot approve own transactions (API-layer block)", "CHECKER, TREASURER, ADMIN must have MFA before financial module access", "Accounts inactive 90+ days are auto-suspended"].map((rule, i) => (
            <div key={i} style={{ color: C.textSub, fontSize: 12, marginBottom: 4 }}>• {rule}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [layer, setLayer] = useState("tenant"); // "platform" | "tenant"
  const [activePage, setActivePage] = useState("dashboard");
  const [platformPage, setPlatformPage] = useState("plt_dashboard");
  const [notifications] = useState(3);

  const TENANT_PAGES = {
    dashboard: TenantDashboard,
    accounting: AccountingModule,
    billing: BillingModule,
    gst: GSTModule,
    tds: TDSModule,
    members: MembersModule,
    maintenance: MaintenanceModule,
    budget: BudgetModule,
    vendors: VendorsModule,
    payroll: PayrollModule,
    agm: AGMModule,
    documents: DocumentsModule,
    reports: ReportsModule,
    notices: NoticesModule,
    ai: AIAssistant,
    settings: SettingsModule,
  };

  const PLATFORM_PAGES = {
    plt_dashboard: PlatformDashboard,
    plt_tenants: PlatformTenants,
    plt_billing: () => <div style={{ color: C.textSub, padding: 40, textAlign: "center" }}>Subscription & Billing Engine — Per-unit pricing, dunning sequences, GST-compliant invoices.</div>,
    plt_features: PlatformFeatureFlags,
    plt_compliance: PlatformCompliance,
    plt_audit: PlatformAudit,
    plt_partners: PlatformPartners,
  };

  const isPlatform = layer === "platform";
  const ActivePage = isPlatform ? (PLATFORM_PAGES[platformPage] || PlatformDashboard) : (TENANT_PAGES[activePage] || TenantDashboard);
  const nav = isPlatform ? PLATFORM_NAV : TENANT_NAV;
  const currentPageId = isPlatform ? platformPage : activePage;
  const setPage = isPlatform ? setPlatformPage : setActivePage;
  const currentLabel = nav.find(n => n.id === currentPageId)?.label || "Dashboard";

  return (
    <div style={{ fontFamily: FONT, background: C.bg, color: C.text, position: "fixed", inset: 0, width: "100vw", height: "100vh", display: "flex" }}>
      <GlobalStyles />

      {/* Sidebar */}
      <div style={{ width: 220, minHeight: "100vh", background: C.surface, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh", overflow: "hidden", flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: "20px 18px 12px" }}>
          <div style={{ fontSize: 19, fontWeight: 900, letterSpacing: -0.5, background: `linear-gradient(135deg, ${C.orange}, ${C.gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AapkiSociety</div>
          <div style={{ color: C.textMuted, fontSize: 9, marginTop: 2, letterSpacing: 1, textTransform: "uppercase" }}>Society Operating System</div>
        </div>

        {/* Layer toggle */}
        <div style={{ margin: "0 10px 14px", background: C.bg, borderRadius: 8, padding: 3, display: "flex" }}>
          {[["tenant", "🏢 Society"], ["platform", "⚙️ Platform"]].map(([l, label]) => (
            <button key={l} className="btn" onClick={() => { setLayer(l); setPage(l === "platform" ? "plt_dashboard" : "dashboard"); }} style={{ flex: 1, padding: "5px 0", borderRadius: 6, border: "none", background: layer === l ? C.card : "transparent", color: layer === l ? C.text : C.textMuted, fontWeight: layer === l ? 700 : 400, fontSize: 10.5, cursor: "pointer" }}>
              {label}
            </button>
          ))}
        </div>

        {/* Tenant chip */}
        {!isPlatform && (
          <div style={{ margin: "0 10px 12px", background: C.orangeSoft, border: `1px solid ${C.orange}33`, borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ color: C.orange, fontSize: 10, fontWeight: 700 }}>🏢 Shivam Heights CHS</div>
            <div style={{ color: C.textMuted, fontSize: 9, marginTop: 1 }}>60 units · Mumbai · AI Pro</div>
          </div>
        )}
        {isPlatform && (
          <div style={{ margin: "0 10px 12px", background: C.purpleSoft, border: `1px solid ${C.purple}33`, borderRadius: 8, padding: "8px 12px" }}>
            <div style={{ color: C.purple, fontSize: 10, fontWeight: 700 }}>⚙️ Platform Admin Console</div>
            <div style={{ color: C.textMuted, fontSize: 9, marginTop: 1 }}>6 tenants · 368 units</div>
          </div>
        )}

        {/* Nav */}
        <nav style={{ flex: 1, padding: "0 8px", overflowY: "auto" }}>
          {nav.map(item => {
            const active = currentPageId === item.id;
            return (
              <button key={item.id} onClick={() => setPage(item.id)} className="nav-item" style={{ width: "100%", display: "flex", alignItems: "center", gap: 9, padding: "9px 11px", borderRadius: 8, marginBottom: 2, background: active ? C.orangeSoft : "transparent", border: `1px solid ${active ? C.orange + "44" : "transparent"}`, color: active ? C.orange : C.textSub, fontWeight: active ? 700 : 400, fontSize: 12, cursor: "pointer", textAlign: "left", transition: "all 0.15s ease" }}>
                <span style={{ fontSize: 14, flexShrink: 0 }}>{item.icon}</span>
                <span>{item.label}</span>
                {item.id === "ai" && <span style={{ marginLeft: "auto", background: C.purple + "33", color: C.purple, borderRadius: 4, padding: "1px 5px", fontSize: 9, fontWeight: 800 }}>AI</span>}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg, ${C.orange}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#fff", flexShrink: 0 }}>R</div>
            <div>
              <div style={{ color: C.text, fontSize: 11, fontWeight: 700 }}>Rajesh Treasurer</div>
              <div style={{ color: C.textMuted, fontSize: 9 }}>TREASURER · 🔐 MFA</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "12px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <div>
            <div style={{ color: C.text, fontWeight: 800, fontSize: 17 }}>{currentLabel}</div>
            <div style={{ color: C.textMuted, fontSize: 11, marginTop: 1 }}>FY 2025–26 · March 2026 · {isPlatform ? "Platform Admin" : "Shivam Heights CHS"}</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Badge color="green" dot>All Systems Operational</Badge>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 13px", fontSize: 12, color: C.textSub, cursor: "pointer", position: "relative" }}>
              🔔 <span style={{ position: "absolute", top: -4, right: -4, background: C.red, color: "#fff", fontSize: 9, fontWeight: 800, width: 14, height: 14, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{notifications}</span>
            </div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "6px 13px", fontSize: 11, color: C.textSub }}>Mar 2026</div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }} className="fade-in" key={currentPageId}>
          <ActivePage />
        </div>
      </div>
    </div>
  );
}
