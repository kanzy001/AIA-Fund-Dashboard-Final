import { useState, useMemo, useEffect } from "react";

const STORAGE_KEY = "aia_fund_dashboard_v2";

const INITIAL_DATA = {
  "2026-03-15": [
    { name: "AIA Acorns of Asia Fund", risk: "Medium to High", performance: 3.86, nav: 4.226 },
    { name: "AIA Adventurous Index Fund (USD)", risk: "Higher", performance: 0.93, nav: 1.191 },
    { name: "AIA Adventurous Index Fund", risk: "Higher", performance: -0.17, nav: 1.164 },
    { name: "AIA Elite Adventurous Fund (USD)", risk: "Higher", performance: -0.21, nav: 1.867 },
    { name: "AIA Elite Adventurous Fund", risk: "Higher", performance: -1.32, nav: 1.723 },
    { name: "AIA Elite Balanced Fund (USD)", risk: "Medium to High", performance: -0.06, nav: 1.597 },
    { name: "AIA Elite Balanced Fund", risk: "Medium to High", performance: -1.14, nav: 1.390 },
    { name: "AIA Elite Conservative Fund (USD)", risk: "Low to Medium", performance: 0.16, nav: 1.253 },
    { name: "AIA Elite Conservative Fund", risk: "Low to Medium", performance: -0.94, nav: 1.162 },
    { name: "AIA Emerging Markets Balanced Fund", risk: "Medium to High", performance: 3.91, nav: 1.858 },
    { name: "AIA Emerging Markets Equity Fund", risk: "Higher", performance: 5.96, nav: 1.867 },
    { name: "AIA European Equity Fund", risk: "Higher", performance: -0.13, nav: 1.484 },
    { name: "AIA Global Adventurous Income Fund", risk: "Higher", performance: -0.57, nav: 1.054 },
    { name: "AIA Global Balanced Fund", risk: "Medium to High", performance: -3.60, nav: 1.872 },
    { name: "AIA Global Bond Fund", risk: "Low to Medium", performance: 0.34, nav: 1.188 },
    { name: "AIA Global Dynamic Income Fund", risk: "Medium to High", performance: -0.76, nav: 0.917 },
    { name: "AIA Global Equity Fund", risk: "Higher", performance: -1.84, nav: 2.672 },
    { name: "AIA Global Property Returns Fund", risk: "Higher", performance: 6.18, nav: 1.580 },
    { name: "AIA Global Technology Fund", risk: "Higher", performance: -3.29, nav: 5.348 },
    { name: "AIA Greater China Balanced Fund", risk: "Medium to High", performance: 0.99, nav: 3.355 },
    { name: "AIA Greater China Equity Fund", risk: "Higher", performance: 1.42, nav: 4.515 },
    { name: "AIA Growth Fund", risk: "Medium to High", performance: -0.68, nav: 3.793 },
    { name: "AIA India Balanced Fund", risk: "Medium to High", performance: -7.12, nav: 2.519 },
    { name: "AIA India Equity Fund", risk: "Higher", performance: -8.59, nav: 4.510 },
    { name: "AIA India Opportunities Fund", risk: "Higher", performance: -11.54, nav: 2.897 },
    { name: "AIA International Health Care Fund", risk: "Higher", performance: -1.64, nav: 3.237 },
    { name: "AIA Japan Balanced Fund", risk: "Medium to High", performance: 5.77, nav: 1.869 },
    { name: "AIA Japan Equity Fund", risk: "Higher", performance: 8.60, nav: 1.301 },
    { name: "AIA Multi Select 30", risk: "Low to Medium", performance: -0.22, nav: 1.370 },
    { name: "AIA Multi Select 50", risk: "Medium to High", performance: 1.37, nav: 2.065 },
    { name: "AIA Multi Select 70", risk: "Medium to High", performance: 2.27, nav: 2.299 },
    { name: "AIA Portfolio 100", risk: "Higher", performance: 0.53, nav: 2.481 },
    { name: "AIA Portfolio 30", risk: "Low to Medium", performance: 0.46, nav: 2.194 },
    { name: "AIA Portfolio 50", risk: "Medium to High", performance: -0.36, nav: 2.233 },
    { name: "AIA Portfolio 70", risk: "Medium to High", performance: -1.11, nav: 2.485 },
    { name: "AIA Regional Equity Fund", risk: "Higher", performance: 5.68, nav: 8.905 },
    { name: "AIA Regional Fixed Income Fund", risk: "Low to Medium", performance: 0.60, nav: 2.676 },
    { name: "AIA S$ Money Market Fund", risk: "Lower", performance: 0.16, nav: 1.233 },
    { name: "AIA Shariah Global Diversified Fund", risk: "Medium to High", performance: 1.19, nav: 1.280 },
    { name: "AIA Sustainable Multi-Thematic Fund", risk: "Higher", performance: 2.09, nav: 1.268 },
    { name: "AIA US Equity Fund", risk: "Higher", performance: -2.69, nav: 2.383 },
  ],
  "2026-03-11": [
    { name: "AIA Acorns of Asia Fund", risk: "Medium to High", performance: 1.74, nav: 4.140 },
    { name: "AIA Adventurous Index Fund (USD)", risk: "Higher", performance: -1.19, nav: 1.166 },
    { name: "AIA Adventurous Index Fund", risk: "Higher", performance: -1.46, nav: 1.149 },
    { name: "AIA Elite Adventurous Fund (USD)", risk: "Higher", performance: -2.30, nav: 1.828 },
    { name: "AIA Elite Adventurous Fund", risk: "Higher", performance: -2.58, nav: 1.701 },
    { name: "AIA Elite Balanced Fund (USD)", risk: "Medium to High", performance: -1.69, nav: 1.571 },
    { name: "AIA Elite Balanced Fund", risk: "Medium to High", performance: -1.85, nav: 1.380 },
    { name: "AIA Elite Conservative Fund (USD)", risk: "Low to Medium", performance: -0.96, nav: 1.239 },
    { name: "AIA Elite Conservative Fund", risk: "Low to Medium", performance: -1.19, nav: 1.159 },
    { name: "AIA Emerging Markets Balanced Fund", risk: "Medium to High", performance: 2.01, nav: 1.824 },
    { name: "AIA Emerging Markets Equity Fund", risk: "Higher", performance: 2.84, nav: 1.812 },
    { name: "AIA European Equity Fund", risk: "Higher", performance: -1.35, nav: 1.466 },
    { name: "AIA Global Adventurous Income Fund", risk: "Higher", performance: -1.23, nav: 1.047 },
    { name: "AIA Global Balanced Fund", risk: "Medium to High", performance: -3.60, nav: 1.872 },
    { name: "AIA Global Bond Fund", risk: "Low to Medium", performance: 0.42, nav: 1.189 },
    { name: "AIA Global Dynamic Income Fund", risk: "Medium to High", performance: -1.30, nav: 0.912 },
    { name: "AIA Global Equity Fund", risk: "Higher", performance: -1.73, nav: 2.675 },
    { name: "AIA Global Property Returns Fund", risk: "Higher", performance: 4.23, nav: 1.551 },
    { name: "AIA Global Technology Fund", risk: "Higher", performance: -2.55, nav: 5.389 },
    { name: "AIA Greater China Balanced Fund", risk: "Medium to High", performance: 0.09, nav: 3.325 },
    { name: "AIA Greater China Equity Fund", risk: "Higher", performance: 0.00, nav: 4.452 },
    { name: "AIA Growth Fund", risk: "Medium to High", performance: -1.65, nav: 3.756 },
    { name: "AIA India Balanced Fund", risk: "Medium to High", performance: -7.52, nav: 2.508 },
    { name: "AIA India Equity Fund", risk: "Higher", performance: -9.51, nav: 4.465 },
    { name: "AIA India Opportunities Fund", risk: "Higher", performance: -12.12, nav: 2.878 },
    { name: "AIA International Health Care Fund", risk: "Higher", performance: -0.24, nav: 3.283 },
    { name: "AIA Japan Balanced Fund", risk: "Medium to High", performance: 4.24, nav: 1.842 },
    { name: "AIA Japan Equity Fund", risk: "Higher", performance: 6.09, nav: 1.271 },
    { name: "AIA Multi Select 30", risk: "Low to Medium", performance: -0.29, nav: 1.369 },
    { name: "AIA Multi Select 50", risk: "Medium to High", performance: 0.54, nav: 2.048 },
    { name: "AIA Multi Select 70", risk: "Medium to High", performance: 0.93, nav: 2.269 },
    { name: "AIA Portfolio 100", risk: "Higher", performance: 0.53, nav: 2.481 },
    { name: "AIA Portfolio 30", risk: "Low to Medium", performance: -0.50, nav: 2.173 },
    { name: "AIA Portfolio 50", risk: "Medium to High", performance: -1.43, nav: 2.209 },
    { name: "AIA Portfolio 70", risk: "Medium to High", performance: -2.35, nav: 2.454 },
    { name: "AIA Regional Equity Fund", risk: "Higher", performance: 2.62, nav: 8.647 },
    { name: "AIA Regional Fixed Income Fund", risk: "Low to Medium", performance: 0.38, nav: 2.670 },
    { name: "AIA S$ Money Market Fund", risk: "Lower", performance: 0.16, nav: 1.233 },
    { name: "AIA Shariah Global Diversified Fund", risk: "Medium to High", performance: 1.82, nav: 1.288 },
    { name: "AIA Sustainable Multi-Thematic Fund", risk: "Higher", performance: -0.16, nav: 1.240 },
    { name: "AIA US Equity Fund", risk: "Higher", performance: -1.59, nav: 2.410 },
  ],
  "2026-03-10": [
    { name: "AIA Acorns of Asia Fund", risk: "Medium to High", performance: 4.55, nav: 4.254 },
    { name: "AIA Adventurous Index Fund (USD)", risk: "Higher", performance: -0.34, nav: 1.176 },
    { name: "AIA Adventurous Index Fund", risk: "Higher", performance: -0.94, nav: 1.155 },
    { name: "AIA Elite Adventurous Fund (USD)", risk: "Higher", performance: -1.60, nav: 1.841 },
    { name: "AIA Elite Adventurous Fund", risk: "Higher", performance: -2.23, nav: 1.707 },
    { name: "AIA Elite Balanced Fund (USD)", risk: "Medium to High", performance: -1.13, nav: 1.580 },
    { name: "AIA Elite Balanced Fund", risk: "Medium to High", performance: -1.64, nav: 1.383 },
    { name: "AIA Elite Conservative Fund (USD)", risk: "Low to Medium", performance: -0.56, nav: 1.244 },
    { name: "AIA Elite Conservative Fund", risk: "Low to Medium", performance: -1.11, nav: 1.160 },
    { name: "AIA Emerging Markets Balanced Fund", risk: "Medium to High", performance: 3.08, nav: 1.843 },
    { name: "AIA Emerging Markets Equity Fund", risk: "Higher", performance: 4.20, nav: 1.836 },
    { name: "AIA European Equity Fund", risk: "Higher", performance: -1.21, nav: 1.468 },
    { name: "AIA Global Adventurous Income Fund", risk: "Higher", performance: -0.94, nav: 1.050 },
    { name: "AIA Global Balanced Fund", risk: "Medium to High", performance: -2.99, nav: 1.884 },
    { name: "AIA Global Bond Fund", risk: "Low to Medium", performance: 0.51, nav: 1.190 },
    { name: "AIA Global Dynamic Income Fund", risk: "Medium to High", performance: -0.97, nav: 0.915 },
    { name: "AIA Global Equity Fund", risk: "Higher", performance: -2.06, nav: 2.666 },
    { name: "AIA Global Property Returns Fund", risk: "Higher", performance: 6.18, nav: 1.580 },
    { name: "AIA Global Technology Fund", risk: "Higher", performance: -4.90, nav: 5.259 },
    { name: "AIA Greater China Balanced Fund", risk: "Medium to High", performance: 0.15, nav: 3.327 },
    { name: "AIA Greater China Equity Fund", risk: "Higher", performance: -0.29, nav: 4.439 },
    { name: "AIA Growth Fund", risk: "Medium to High", performance: -0.26, nav: 3.809 },
    { name: "AIA India Balanced Fund", risk: "Medium to High", performance: -6.45, nav: 2.537 },
    { name: "AIA India Equity Fund", risk: "Higher", performance: -7.84, nav: 4.547 },
    { name: "AIA India Opportunities Fund", risk: "Higher", performance: -10.84, nav: 2.920 },
    { name: "AIA International Health Care Fund", risk: "Higher", performance: -1.58, nav: 3.239 },
    { name: "AIA Japan Balanced Fund", risk: "Medium to High", performance: 7.53, nav: 1.900 },
    { name: "AIA Japan Equity Fund", risk: "Higher", performance: 11.19, nav: 1.332 },
    { name: "AIA Multi Select 30", risk: "Low to Medium", performance: -0.07, nav: 1.372 },
    { name: "AIA Multi Select 50", risk: "Medium to High", performance: 0.98, nav: 2.057 },
    { name: "AIA Multi Select 70", risk: "Medium to High", performance: 1.51, nav: 2.282 },
    { name: "AIA Portfolio 100", risk: "Higher", performance: 0.36, nav: 2.477 },
    { name: "AIA Portfolio 30", risk: "Low to Medium", performance: 0.55, nav: 2.196 },
    { name: "AIA Portfolio 50", risk: "Medium to High", performance: -0.27, nav: 2.235 },
    { name: "AIA Portfolio 70", risk: "Medium to High", performance: -0.92, nav: 2.490 },
    { name: "AIA Regional Equity Fund", risk: "Higher", performance: 3.62, nav: 8.731 },
    { name: "AIA Regional Fixed Income Fund", risk: "Low to Medium", performance: 1.05, nav: 2.688 },
    { name: "AIA S$ Money Market Fund", risk: "Lower", performance: 0.16, nav: 1.233 },
    { name: "AIA Shariah Global Diversified Fund", risk: "Medium to High", performance: 0.71, nav: 1.274 },
    { name: "AIA Sustainable Multi-Thematic Fund", risk: "Higher", performance: 0.72, nav: 1.251 },
    { name: "AIA US Equity Fund", risk: "Higher", performance: -2.61, nav: 2.385 },
  ],
};

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...parsed, ...INITIAL_DATA };
    }
  } catch (e) {}
  return INITIAL_DATA;
}

const RISK_ORDER = ["Lower", "Low to Medium", "Medium to High", "Higher"];
const RISK_COLORS = { "Lower": "#4ade80", "Low to Medium": "#86efac", "Medium to High": "#fb923c", "Higher": "#f87171" };
const RISK_BG = { "Lower": "rgba(74,222,128,0.12)", "Low to Medium": "rgba(134,239,172,0.12)", "Medium to High": "rgba(251,146,60,0.12)", "Higher": "rgba(248,113,113,0.12)" };
const MA_WINDOWS = [
  { label: "1M",  days: 30,   color: "#f59e0b" },
  { label: "3M",  days: 90,   color: "#60a5fa" },
  { label: "6M",  days: 180,  color: "#a78bfa" },
  { label: "12M", days: 365,  color: "#f472b6" },
  { label: "24M", days: 730,  color: "#34d399" },
  { label: "36M", days: 1095, color: "#fb923c" },
  { label: "48M", days: 1461, color: "#e879f9" },
  { label: "60M", days: 1825, color: "#38bdf8" },
];

function Sparkline({ entries, width = 100, height = 28 }) {
  if (!entries || entries.length < 2) return <span style={{ color: "#374151", fontSize: 11 }}>—</span>;
  const vals = entries.map(e => e.performance);
  const min = Math.min(...vals), max = Math.max(...vals);
  const range = max - min || 1;
  const pts = entries.map((e, i) => {
    const x = (i / (entries.length - 1)) * width;
    const y = height - ((e.performance - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(" ");
  const lastVal = vals[vals.length - 1];
  const color = lastVal >= 0 ? "#4ade80" : "#f87171";
  const lx = width, ly = height - ((lastVal - min) / range) * (height - 4) - 2;
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" opacity="0.8" />
      <circle cx={lx} cy={ly} r="2.5" fill={color} />
    </svg>
  );
}

export default function AIADashboard() {
  const [allData, setAllData] = useState(() => loadData());
  const [selectedDate, setSelectedDate] = useState(() => {
    const data = loadData();
    const dates = Object.keys(data).sort((a, b) => b.localeCompare(a));
    return dates[0] || "2026-03-15";
  });
  const [sortBy, setSortBy] = useState("performance");
  const [sortDir, setSortDir] = useState("desc");
  const [filterRisk, setFilterRisk] = useState("All");
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDate, setNewDate] = useState("");
  const [newEntries, setNewEntries] = useState("");
  const [activeTab, setActiveTab] = useState("table");
  const [selectedFund, setSelectedFund] = useState(null);
  const [maSort, setMaSort] = useState("1M");

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(allData)); } catch (e) {}
  }, [allData]);

  const dates = Object.keys(allData).sort((a, b) => b.localeCompare(a));
  const funds = allData[selectedDate] || [];

  const filtered = useMemo(() => {
    let f = funds;
    if (filterRisk !== "All") f = f.filter(x => x.risk === filterRisk);
    if (search) f = f.filter(x => x.name.toLowerCase().includes(search.toLowerCase()));
    return [...f].sort((a, b) => {
      const mul = sortDir === "desc" ? -1 : 1;
      if (sortBy === "name") return mul * a.name.localeCompare(b.name);
      if (sortBy === "risk") return mul * (RISK_ORDER.indexOf(a.risk) - RISK_ORDER.indexOf(b.risk));
      return mul * (a[sortBy] - b[sortBy]);
    });
  }, [funds, filterRisk, search, sortBy, sortDir]);

  const stats = useMemo(() => {
    const perfs = funds.map(f => f.performance);
    if (!perfs.length) return { avg: 0, gainers: 0, losers: 0, top: [], bottom: [], maxGain: 0 };
    return {
      avg: perfs.reduce((a, b) => a + b, 0) / perfs.length,
      gainers: funds.filter(f => f.performance > 0).length,
      losers: funds.filter(f => f.performance < 0).length,
      top: [...funds].sort((a, b) => b.performance - a.performance).slice(0, 3),
      bottom: [...funds].sort((a, b) => a.performance - b.performance).slice(0, 3),
      maxGain: Math.max(...perfs),
    };
  }, [funds]);

  const riskGroups = useMemo(() => {
    const g = {};
    filtered.forEach(f => { if (!g[f.risk]) g[f.risk] = []; g[f.risk].push(f); });
    return g;
  }, [filtered]);

  const fundMAs = useMemo(() => {
    const sortedDates = Object.keys(allData).sort();
    const latestDateObj = new Date(sortedDates[sortedDates.length - 1]);
    const allFundNames = [...new Set(sortedDates.flatMap(d => (allData[d] || []).map(f => f.name)))].sort();
    return allFundNames.map(name => {
      const risk = sortedDates.map(d => (allData[d] || []).find(f => f.name === name)?.risk).find(Boolean);
      const allEntries = sortedDates.map(d => {
        const fund = (allData[d] || []).find(f => f.name === name);
        return fund ? { date: d, dateObj: new Date(d), performance: fund.performance, nav: fund.nav } : null;
      }).filter(Boolean);
      if (!allEntries.length) return null;
      const mas = MA_WINDOWS.map(({ label, days, color }) => {
        const cutoff = new Date(latestDateObj);
        cutoff.setDate(cutoff.getDate() - days);
        const win = allEntries.filter(e => e.dateObj >= cutoff);
        if (!win.length) return { label, color, avg: null, count: 0 };
        return { label, color, avg: win.reduce((s, e) => s + e.performance, 0) / win.length, count: win.length };
      });
      return { name, risk, latest: allEntries[allEntries.length - 1], allEntries, mas };
    }).filter(Boolean);
  }, [allData]);

  function toggleSort(col) {
    if (sortBy === col) setSortDir(d => d === "desc" ? "asc" : "desc");
    else { setSortBy(col); setSortDir("desc"); }
  }

  function handleAddDate() {
    if (!newDate || !newEntries.trim()) return;
    const lines = newEntries.trim().split("\n").map(l => {
      const parts = l.split("|");
      if (parts.length < 3) return null;
      return { name: parts[0].trim(), risk: parts[1].trim(), performance: parseFloat(parts[2]), nav: parseFloat(parts[3] || "0") };
    }).filter(Boolean);
    if (!lines.length) return;
    setAllData(prev => ({ ...prev, [newDate]: lines }));
    setSelectedDate(newDate);
    setShowAddModal(false);
    setNewDate(""); setNewEntries("");
  }

  function handleReset() {
    if (window.confirm("Reset all added dates? Built-in snapshots (Mar 10, 11, 15) will remain.")) {
      localStorage.removeItem(STORAGE_KEY);
      const fresh = loadData();
      setAllData(fresh);
      const d = Object.keys(fresh).sort((a, b) => b.localeCompare(a));
      setSelectedDate(d[0] || "2026-03-15");
    }
  }

  const maSortIdx = MA_WINDOWS.findIndex(w => w.label === maSort);
  const sortedFundMAs = [...fundMAs].sort((a, b) => (b.mas[maSortIdx]?.avg ?? -999) - (a.mas[maSortIdx]?.avg ?? -999));
  const drillFund = selectedFund ? fundMAs.find(f => f.name === selectedFund) : null;
  const sortedDatesAll = Object.keys(allData).sort();
  const latestDate = sortedDatesAll[sortedDatesAll.length - 1];

  const PF = s => ({ fontFamily: "'Playfair Display', serif", ...s });
  const TS = { fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "#374151" };
  const G = p => p >= 0 ? "#4ade80" : "#f87171";
  const fmt = p => (p >= 0 ? "+" : "") + p.toFixed(2) + "%";

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#0a0e1a", minHeight: "100vh", color: "#e8e2d4", fontSize: 13 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: #111827; }
        ::-webkit-scrollbar-thumb { background: #1f2937; border-radius: 3px; }
        .hov:hover { background: rgba(255,255,255,0.04) !important; }
        .row-hov:hover { background: rgba(245,158,11,0.04) !important; cursor: pointer; }
        input, textarea, select { font-family: 'DM Sans', sans-serif; outline: none; }
      `}</style>

      <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div style={PF({ fontSize: 22, fontWeight: 700, color: "#f8f4ec", letterSpacing: "-0.02em" })}>
            AIA <span style={{ color: "#f59e0b" }}>Fund</span> Dashboard
          </div>
          <div style={{ fontSize: 10, color: "#4b5563", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: 2 }}>Investment Performance Tracker</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          <select value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#e8e2d4", padding: "6px 10px", borderRadius: 6, fontSize: 12 }}>
            {dates.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <button onClick={() => setShowAddModal(true)}
            style={{ background: "rgba(245,158,11,0.15)", border: "1px solid #f59e0b", color: "#f59e0b", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>
            + Add Date
          </button>
          <button onClick={handleReset}
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "#4b5563", padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>
            ↺ Reset
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#4b5563" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80" }} />
            {sortedDatesAll.length} snapshots · auto-saved
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {[
          { label: "Total Funds", value: funds.length },
          { label: "Avg Performance", value: fmt(stats.avg), color: G(stats.avg) },
          { label: "Gainers", value: stats.gainers, color: "#4ade80" },
          { label: "Losers", value: stats.losers, color: "#f87171" },
          { label: "Best Fund", value: "+" + stats.maxGain.toFixed(2) + "%", color: "#4ade80" },
        ].map((s, i) => (
          <div key={s.label} style={{ padding: "14px 20px", borderRight: i < 4 ? "1px solid rgba(255,255,255,0.04)" : "none", background: "rgba(255,255,255,0.01)" }}>
            <div style={{ ...TS, marginBottom: 4 }}>{s.label}</div>
            <div style={PF({ fontSize: 24, fontWeight: 700, color: s.color || "#e8e2d4" })}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px" }}>
        {[["table", "All Funds"], ["heatmap", "Risk Map"], ["movers", "Top Movers"], ["trend", "Moving Averages"]].map(([t, label]) => (
          <button key={t} onClick={() => setActiveTab(t)}
            style={{ background: "none", border: "none", borderBottom: activeTab === t ? "2px solid #f59e0b" : "2px solid transparent", color: activeTab === t ? "#f59e0b" : "#4b5563", padding: "10px 16px", cursor: "pointer", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 24px" }}>
        {(activeTab === "table" || activeTab === "heatmap") && (
          <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
            <input placeholder="Search funds…" value={search} onChange={e => setSearch(e.target.value)}
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#e8e2d4", padding: "6px 12px", borderRadius: 20, fontSize: 12, width: 200 }} />
            {["All", ...RISK_ORDER].map(r => (
              <button key={r} onClick={() => setFilterRisk(r)}
                style={{ background: filterRisk === r ? "rgba(245,158,11,0.12)" : "rgba(255,255,255,0.03)", border: `1px solid ${filterRisk === r ? "#f59e0b" : "rgba(255,255,255,0.08)"}`, color: filterRisk === r ? "#f59e0b" : "#6b7280", padding: "4px 12px", borderRadius: 20, cursor: "pointer", fontSize: 11 }}>
                {r}
              </button>
            ))}
            <span style={{ marginLeft: "auto", fontSize: 11, color: "#374151" }}>{filtered.length} funds</span>
          </div>
        )}

        {activeTab === "table" && (
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                  {[["name", "Fund"], ["risk", "Risk"], ["performance", "Perf %"], ["nav", "NAV"]].map(([col, label]) => (
                    <th key={col} onClick={() => toggleSort(col)}
                      style={{ padding: "10px 14px", textAlign: col === "name" ? "left" : "right", ...TS, color: sortBy === col ? "#f59e0b" : "#374151", cursor: "pointer", userSelect: "none" }}>
                      {label} {sortBy === col ? (sortDir === "desc" ? "▼" : "▲") : ""}
                    </th>
                  ))}
                  <th style={{ padding: "10px 14px", ...TS }}>Bar</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((fund, i) => {
                  const isPos = fund.performance >= 0;
                  const barW = Math.min(100, (Math.abs(fund.performance) / 12) * 100);
                  return (
                    <tr key={fund.name} className="hov" style={{ borderBottom: "1px solid rgba(255,255,255,0.03)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)" }}>
                      <td style={{ padding: "9px 14px", color: "#d1cfc9" }}>{fund.name.replace("AIA ", "")}</td>
                      <td style={{ padding: "9px 14px", textAlign: "right" }}>
                        <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 10, background: RISK_BG[fund.risk], color: RISK_COLORS[fund.risk] }}>{fund.risk}</span>
                      </td>
                      <td style={{ padding: "9px 14px", textAlign: "right", ...PF({ fontSize: 14, fontWeight: 700, color: G(fund.performance) }) }}>{fmt(fund.performance)}</td>
                      <td style={{ padding: "9px 14px", textAlign: "right", color: "#6b7280", fontSize: 12 }}>{fund.nav.toFixed(3)}</td>
                      <td style={{ padding: "9px 14px", width: 110 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 2, height: 14 }}>
                          <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                            {!isPos && <div style={{ height: 4, width: `${barW}%`, background: "#f87171", borderRadius: 2, opacity: 0.6 }} />}
                          </div>
                          <div style={{ width: 1, height: 10, background: "rgba(255,255,255,0.12)" }} />
                          <div style={{ flex: 1 }}>
                            {isPos && <div style={{ height: 4, width: `${barW}%`, background: "#4ade80", borderRadius: 2, opacity: 0.6 }} />}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "heatmap" && (
          <div>
            {RISK_ORDER.slice().reverse().map(risk => {
              const group = riskGroups[risk];
              if (!group?.length) return null;
              return (
                <div key={risk} style={{ marginBottom: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: RISK_COLORS[risk] }} />
                    <span style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: RISK_COLORS[risk] }}>{risk} Risk</span>
                    <span style={{ fontSize: 10, color: "#374151" }}>— {group.length} funds</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(155px,1fr))", gap: 7 }}>
                    {group.map(fund => {
                      const isPos = fund.performance >= 0;
                      const intensity = Math.min(1, Math.abs(fund.performance) / 12);
                      const bg = isPos ? `rgba(74,222,128,${0.05 + intensity * 0.22})` : `rgba(248,113,113,${0.05 + intensity * 0.22})`;
                      const border = isPos ? `rgba(74,222,128,${0.15 + intensity * 0.4})` : `rgba(248,113,113,${0.15 + intensity * 0.4})`;
                      return (
                        <div key={fund.name} style={{ padding: "10px 12px", background: bg, border: `1px solid ${border}`, borderRadius: 6 }}>
                          <div style={{ fontSize: 10, color: "#9ca3af", marginBottom: 3, lineHeight: 1.3 }}>{fund.name.replace("AIA ", "")}</div>
                          <div style={PF({ fontSize: 18, fontWeight: 700, color: G(fund.performance) })}>{fmt(fund.performance)}</div>
                          <div style={{ fontSize: 9, color: "#4b5563", marginTop: 2 }}>NAV {fund.nav.toFixed(3)}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "movers" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[["Top Gainers", stats.top, true], ["Worst Performers", stats.bottom, false]].map(([title, list, isGain]) => (
              <div key={title} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, overflow: "hidden" }}>
                <div style={{ padding: "12px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: isGain ? "#4ade80" : "#f87171" }} />
                  <span style={{ ...TS }}>{title}</span>
                </div>
                {list.map((fund, i) => (
                  <div key={fund.name} style={{ padding: "13px 18px", borderBottom: "1px solid rgba(255,255,255,0.03)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ color: "#d1cfc9" }}>{fund.name.replace("AIA ", "")}</div>
                      <div style={{ fontSize: 10, color: "#374151", marginTop: 2 }}>{fund.risk}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ textAlign: "right" }}>
                        <div style={PF({ fontSize: 20, fontWeight: 700, color: G(fund.performance) })}>{fmt(fund.performance)}</div>
                        <div style={{ fontSize: 10, color: "#374151" }}>NAV {fund.nav.toFixed(3)}</div>
                      </div>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: `rgba(${fund.performance >= 0 ? "74,222,128" : "248,113,113"},0.1)`, border: `1px solid rgba(${fund.performance >= 0 ? "74,222,128" : "248,113,113"},0.25)`, display: "flex", alignItems: "center", justifyContent: "center", ...PF({ fontSize: 13, fontWeight: 700, color: G(fund.performance) }) }}>
                        {i + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <div style={{ gridColumn: "span 2", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 18 }}>
              <div style={{ ...TS, marginBottom: 14 }}>Avg performance by risk category</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                {RISK_ORDER.map(risk => {
                  const group = funds.filter(f => f.risk === risk);
                  if (!group.length) return null;
                  const avg = group.reduce((a, f) => a + f.performance, 0) / group.length;
                  const pos = group.filter(f => f.performance > 0).length;
                  return (
                    <div key={risk} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: RISK_COLORS[risk], marginBottom: 6 }}>{risk}</div>
                      <div style={PF({ fontSize: 26, fontWeight: 700, color: G(avg) })}>{fmt(avg)}</div>
                      <div style={{ fontSize: 10, color: "#374151", marginTop: 3 }}>{group.length} funds · {pos}↑ {group.length - pos}↓</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === "trend" && (
          <div>
            <div style={{ background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 7, padding: "10px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#f59e0b", flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: "#9ca3af" }}>
                <strong style={{ color: "#d1cfc9" }}>{sortedDatesAll.length} snapshots</strong> stored ({sortedDatesAll[0]} → {latestDate}). MAs deepen automatically as you add more data over time.
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ ...TS }}>Sort by:</span>
              {MA_WINDOWS.map(w => (
                <button key={w.label} onClick={() => setMaSort(w.label)}
                  style={{ background: maSort === w.label ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)", border: `1px solid ${maSort === w.label ? w.color : "rgba(255,255,255,0.07)"}`, color: maSort === w.label ? w.color : "#4b5563", padding: "4px 12px", borderRadius: 20, cursor: "pointer", fontSize: 11, display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 16, height: 2, background: w.color, display: "inline-block", borderRadius: 1 }} />
                  {w.label} avg
                </button>
              ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, overflowX: "auto", marginBottom: 20 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    <th style={{ padding: "10px 14px", textAlign: "left", ...TS }}>Fund</th>
                    <th style={{ padding: "10px 14px", textAlign: "right", ...TS }}>Risk</th>
                    <th style={{ padding: "10px 14px", textAlign: "right", ...TS }}>Latest</th>
                    {MA_WINDOWS.map(w => (
                      <th key={w.label} onClick={() => setMaSort(w.label)}
                        style={{ padding: "10px 14px", textAlign: "right", ...TS, color: maSort === w.label ? w.color : "#374151", cursor: "pointer", whiteSpace: "nowrap" }}>
                        {w.label} MA {maSort === w.label ? "▼" : ""}
                      </th>
                    ))}
                    <th style={{ padding: "10px 14px", textAlign: "right", ...TS }}>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedFundMAs.map((row, i) => (
                    <tr key={row.name} className="row-hov"
                      onClick={() => setSelectedFund(selectedFund === row.name ? null : row.name)}
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.03)", background: selectedFund === row.name ? "rgba(245,158,11,0.06)" : i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)", borderLeft: selectedFund === row.name ? "2px solid #f59e0b" : "2px solid transparent" }}>
                      <td style={{ padding: "8px 14px", color: "#d1cfc9", whiteSpace: "nowrap" }}>{row.name.replace("AIA ", "")}</td>
                      <td style={{ padding: "8px 14px", textAlign: "right" }}>
                        <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 10, background: RISK_BG[row.risk], color: RISK_COLORS[row.risk], whiteSpace: "nowrap" }}>{row.risk}</span>
                      </td>
                      <td style={{ padding: "8px 14px", textAlign: "right", ...PF({ fontSize: 13, fontWeight: 700, color: G(row.latest.performance) }) }}>
                        {fmt(row.latest.performance)}
                      </td>
                      {row.mas.map(ma => (
                        <td key={ma.label} style={{ padding: "8px 14px", textAlign: "right" }}>
                          {ma.avg !== null
                            ? <><span style={PF({ fontSize: 13, fontWeight: 700, color: G(ma.avg) })}>{fmt(ma.avg)}</span>
                              <div style={{ fontSize: 9, color: "#374151", marginTop: 1 }}>{ma.count}pt{ma.count !== 1 ? "s" : ""}</div></>
                            : <span style={{ color: "#374151", fontSize: 11 }}>n/a</span>}
                        </td>
                      ))}
                      <td style={{ padding: "8px 14px", textAlign: "right" }}>
                        <Sparkline entries={row.allEntries} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {drillFund && (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,158,11,0.18)", borderRadius: 8, padding: 18, marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={PF({ fontSize: 17, color: "#f8f4ec" })}>{drillFund.name.replace("AIA ", "")}</div>
                    <div style={{ fontSize: 10, color: "#4b5563", marginTop: 2 }}>{drillFund.name} · {drillFund.risk} Risk</div>
                  </div>
                  <button onClick={() => setSelectedFund(null)}
                    style={{ background: "none", border: "1px solid rgba(255,255,255,0.08)", color: "#6b7280", padding: "3px 10px", borderRadius: 5, cursor: "pointer", fontSize: 11 }}>✕ Close</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
                  {drillFund.mas.map(ma => (
                    <div key={ma.label} style={{ padding: "12px 14px", background: "rgba(255,255,255,0.02)", border: `1px solid ${ma.avg !== null ? ma.color + "35" : "rgba(255,255,255,0.05)"}`, borderRadius: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 7 }}>
                        <span style={{ width: 16, height: 2, background: ma.color, display: "inline-block", borderRadius: 1 }} />
                        <span style={{ fontSize: 9, color: ma.color, letterSpacing: "0.1em", textTransform: "uppercase" }}>{ma.label} MA</span>
                      </div>
                      {ma.avg !== null ? (
                        <>
                          <div style={PF({ fontSize: 22, fontWeight: 700, color: G(ma.avg) })}>{fmt(ma.avg)}</div>
                          <div style={{ fontSize: 10, color: "#374151", marginTop: 3 }}>{ma.count} reading{ma.count !== 1 ? "s" : ""}</div>
                          <div style={{ fontSize: 10, marginTop: 2, color: ma.avg >= drillFund.latest.performance ? "#4ade80" : "#f87171" }}>
                            {ma.avg >= drillFund.latest.performance ? "▲ above" : "▼ below"} latest by {Math.abs(ma.avg - drillFund.latest.performance).toFixed(2)}pp
                          </div>
                        </>
                      ) : (
                        <div style={{ fontSize: 12, color: "#374151", marginTop: 4 }}>Not enough data yet</div>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ ...TS, marginBottom: 8 }}>All data points</div>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {drillFund.allEntries.map(e => (
                    <div key={e.date} style={{ padding: "7px 10px", background: "rgba(255,255,255,0.03)", border: `1px solid ${e.performance >= 0 ? "rgba(74,222,128,0.18)" : "rgba(248,113,113,0.18)"}`, borderRadius: 6, minWidth: 80 }}>
                      <div style={{ fontSize: 9, color: "#374151", marginBottom: 2 }}>{e.date.slice(5)}</div>
                      <div style={PF({ fontSize: 15, fontWeight: 700, color: G(e.performance) })}>{fmt(e.performance)}</div>
                      <div style={{ fontSize: 9, color: "#4b5563", marginTop: 1 }}>NAV {e.nav.toFixed(3)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 18 }}>
              <div style={{ ...TS, marginBottom: 14 }}>Moving average summary by risk category</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
                {RISK_ORDER.map(risk => {
                  const group = fundMAs.filter(f => f.risk === risk);
                  if (!group.length) return null;
                  return (
                    <div key={risk}>
                      <div style={{ fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: RISK_COLORS[risk], marginBottom: 8 }}>{risk}</div>
                      {MA_WINDOWS.map(w => {
                        const avgs = group.map(f => f.mas.find(m => m.label === w.label)?.avg).filter(v => v != null);
                        if (!avgs.length) return null;
                        const avg = avgs.reduce((a, b) => a + b, 0) / avgs.length;
                        return (
                          <div key={w.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                            <span style={{ fontSize: 10, color: w.color, display: "flex", alignItems: "center", gap: 4 }}>
                              <span style={{ width: 10, height: 2, background: w.color, display: "inline-block", borderRadius: 1 }} />{w.label}
                            </span>
                            <span style={PF({ fontSize: 12, fontWeight: 700, color: G(avg) })}>{fmt(avg)}</span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {showAddModal && (
        <div onClick={e => e.target === e.currentTarget && setShowAddModal(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: 24, width: 480 }}>
            <div style={PF({ fontSize: 18, marginBottom: 5, color: "#f8f4ec" })}>Add New Date</div>
            <div style={{ fontSize: 11, color: "#374151", marginBottom: 16 }}>One fund per line: Fund Name | Risk Level | Performance % | NAV</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#e8e2d4", padding: "7px 10px", borderRadius: 6, fontSize: 12 }} />
              <textarea rows={7} placeholder={"AIA Japan Equity Fund | Higher | 8.60 | 1.301\nAIA US Equity Fund | Higher | -2.69 | 2.383"} value={newEntries} onChange={e => setNewEntries(e.target.value)}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#e8e2d4", padding: "7px 10px", borderRadius: 6, fontFamily: "monospace", fontSize: 11, resize: "vertical" }} />
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <button onClick={() => setShowAddModal(false)}
                  style={{ background: "none", border: "1px solid rgba(255,255,255,0.08)", color: "#6b7280", padding: "7px 16px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>Cancel</button>
                <button onClick={handleAddDate}
                  style={{ background: "rgba(245,158,11,0.15)", border: "1px solid #f59e0b", color: "#f59e0b", padding: "7px 16px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>Add Data</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
