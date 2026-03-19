import { useState, useEffect, useCallback } from "react";

// ── Google Fonts ──────────────────────────────────────────────────────────────
const FontLink = () => (
<link
href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap"
rel="stylesheet"
/>
);

// ── Palette & global styles ───────────────────────────────────────────────────
const STYLES = `
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
--bg: #0e0c0a;
--surface: #161310;
--card: #1c1814;
--border: #2e2820;
--gold: #c9a84c;
--gold2: #e8d08a;
--cream: #f0e6d0;
--muted: #7a6e60;
--red: #c0392b;
--green: #2ecc71;
--amber: #e67e22;
--font-d: 'Cormorant Garamond', serif;
--font-b: 'Jost', sans-serif;
}
body { background: var(--bg); color: var(--cream); font-family: var(--font-b); }
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
@keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
@keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.4; } }
@keyframes slideIn { from { transform:translateX(100%); } to { transform:translateX(0); } }
.fade-in { animation: fadeIn .4s ease both; }
`;

// ── Seed data ─────────────────────────────────────────────────────────────────
const SEED_INVENTORY = [
// Wine
{ id:"w1", cat:"Wine – Red", name:"Cabernet Sauvignon, Napa", unit:"bottle", qty:24, par:12, cost:45, supplier:"Southern Wine" },
{ id:"w2", cat:"Wine – Red", name:"Pinot Noir, Willamette", unit:"bottle", qty:8, par:12, cost:38, supplier:"Southern Wine" },
{ id:"w3", cat:"Wine – White", name:"Chardonnay, Burgundy", unit:"bottle", qty:18, par:12, cost:52, supplier:"Southern Wine" },
{ id:"w4", cat:"Wine – White", name:"Sauvignon Blanc, Sancerre", unit:"bottle", qty:5, par:12, cost:48, supplier:"Southern Wine" },
{ id:"w5", cat:"Wine – Sparkling",name:"Champagne, Billecart-Salmon",unit:"bottle", qty:12, par:8, cost:85, supplier:"Southern Wine" },
// Spirits
{ id:"s1", cat:"Spirits", name:"Grey Goose Vodka", unit:"750ml", qty:6, par:4, cost:28, supplier:"Republic National" },
{ id:"s2", cat:"Spirits", name:"Hendrick's Gin", unit:"750ml", qty:4, par:4, cost:32, supplier:"Republic National" },
{ id:"s3", cat:"Spirits", name:"Macallan 12 Scotch", unit:"750ml", qty:3, par:4, cost:65, supplier:"Republic National" },
{ id:"s4", cat:"Spirits", name:"Casamigos Blanco", unit:"750ml", qty:7, par:4, cost:34, supplier:"Republic National" },
// Proteins
{ id:"p1", cat:"Protein", name:"Wagyu Beef Tenderloin", unit:"lb", qty:14, par:10, cost:85, supplier:"US Foods" },
{ id:"p2", cat:"Protein", name:"Diver Scallops", unit:"lb", qty:6, par:8, cost:28, supplier:"True World" },
{ id:"p3", cat:"Protein", name:"Halibut Fillet", unit:"lb", qty:4, par:8, cost:22, supplier:"True World" },
{ id:"p4", cat:"Protein", name:"Duck Breast", unit:"lb", qty:8, par:6, cost:14, supplier:"US Foods" },
// Produce
{ id:"v1", cat:"Produce", name:"Heirloom Tomatoes", unit:"lb", qty:12, par:8, cost:4, supplier:"Sysco" },
{ id:"v2", cat:"Produce", name:"Microgreens", unit:"oz", qty:18, par:16, cost:2, supplier:"Local Farm" },
{ id:"v3", cat:"Produce", name:"Black Truffle", unit:"oz", qty:3, par:4, cost:120, supplier:"Specialty Foods" },
// Dry
{ id:"d1", cat:"Dry Goods", name:"Arborio Rice", unit:"lb", qty:20, par:10, cost:3, supplier:"Sysco" },
{ id:"d2", cat:"Dry Goods", name:"Pasta – Fresh Sheets", unit:"lb", qty:8, par:6, cost:5, supplier:"Sysco" },
// Dairy
{ id:"y1", cat:"Dairy", name:"Heavy Cream", unit:"qt", qty:10, par:8, cost:4, supplier:"Sysco" },
{ id:"y2", cat:"Dairy", name:"Cultured Butter", unit:"lb", qty:6, par:6, cost:8, supplier:"Sysco" },
];

const SEED_MENU = [
{ id:"m1", name:"Wagyu Tenderloin", category:"Entrée", price:68, ingredients:[{id:"p1",qty:.5},{id:"v3",qty:.25},{id:"y2",qty:.1}] },
{ id:"m2", name:"Seared Scallops", category:"Entrée", price:48, ingredients:[{id:"p2",qty:.4},{id:"y1",qty:.2},{id:"v2",qty:.5}] },
{ id:"m3", name:"Duck Confit", category:"Entrée", price:44, ingredients:[{id:"p4",qty:.5},{id:"d1",qty:.3}] },
{ id:"m4", name:"Halibut Provençal",category:"Entrée", price:46, ingredients:[{id:"p3",qty:.5},{id:"v1",qty:.3}] },
{ id:"m5", name:"Truffle Risotto", category:"Starter", price:28, ingredients:[{id:"d1",qty:.5},{id:"v3",qty:.2},{id:"y1",qty:.2}] },
{ id:"m6", name:"Pasta Carbonara", category:"Starter", price:22, ingredients:[{id:"d2",qty:.4},{id:"y1",qty:.1},{id:"y2",qty:.05}] },
{ id:"m7", name:"Cab Sauvignon", category:"Wine", price:18, ingredients:[{id:"w1",qty:.2}] },
{ id:"m8", name:"Pinot Noir", category:"Wine", price:16, ingredients:[{id:"w2",qty:.2}] },
{ id:"m9", name:"Champagne", category:"Wine", price:22, ingredients:[{id:"w5",qty:.2}] },
{ id:"m10",name:"Negroni", category:"Cocktail", price:16, ingredients:[{id:"s2",qty:.1},{id:"s4",qty:.05}] },
{ id:"m11",name:"Old Fashioned", category:"Cocktail", price:16, ingredients:[{id:"s3",qty:.12}] },
{ id:"m12",name:"Vodka Martini", category:"Cocktail", price:15, ingredients:[{id:"s1",qty:.1}] },
];

const SEED_ORDERS = [
{ id:"po1", date:"2026-03-10", supplier:"US Foods", status:"received", items:[{id:"p1",qty:10},{id:"p4",qty:8}], total:1062 },
{ id:"po2", date:"2026-03-12", supplier:"Southern Wine", status:"pending", items:[{id:"w2",qty:12},{id:"w4",qty:12}], total:1032 },
{ id:"po3", date:"2026-03-14", supplier:"Republic National", status:"pending", items:[{id:"s3",qty:6}], total:390 },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const fmt = (n, d=2) => Number(n).toFixed(d);
const currency = n => `$${fmt(n)}`;
const stockPct = item => Math.min(100, (item.qty / (item.par * 2)) * 100);
const stockColor = item => {
const pct = item.qty / item.par;
if (pct <= 0.3) return "var(--red)";
if (pct <= 0.75) return "var(--amber)";
return "var(--green)";
};

// ── Shared UI components ──────────────────────────────────────────────────────
const Card = ({ children, style={} }) => (
<div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:16, ...style }}>
{children}
</div>
);

const Badge = ({ label, color }) => (
<span style={{ background:`${color}22`, color, border:`1px solid ${color}44`, borderRadius:4, padding:"2px 8px", fontSize:11, fontFamily:"var(--font-b)", letterSpacing:1, textTransform:"uppercase" }}>
{label}
</span>
);

const StatusBadge = ({ status }) => {
const map = { received:["var(--green)","Received"], pending:["var(--amber)","Pending"], cancelled:["var(--red)","Cancelled"] };
const [c,l] = map[status] || ["var(--muted)","Unknown"];
return <Badge label={l} color={c} />;
};

const Toast = ({ toasts }) => (
<div style={{ position:"fixed", bottom:20, right:20, zIndex:9999, display:"flex", flexDirection:"column", gap:8 }}>
{toasts.map(t => (
<div key={t.id} style={{ background:"var(--card)", border:`1px solid ${t.color||"var(--gold)"}`, borderLeft:`3px solid ${t.color||"var(--gold)"}`, borderRadius:6, padding:"10px 14px", minWidth:260, animation:"slideIn .3s ease", fontFamily:"var(--font-b)", fontSize:13, color:"var(--cream)" }}>
{t.msg}
</div>
))}
</div>
);

const ProgressBar = ({ pct, color }) => (
<div style={{ background:"var(--border)", borderRadius:4, height:4, overflow:"hidden" }}>
<div style={{ width:`${pct}%`, height:"100%", background:color, borderRadius:4, transition:"width .5s ease" }} />
</div>
);

const SectionTitle = ({ children }) => (
<h2 style={{ fontFamily:"var(--font-d)", fontWeight:300, fontSize:28, color:"var(--gold)", letterSpacing:2, marginBottom:20, borderBottom:"1px solid var(--border)", paddingBottom:10 }}>
{children}
</h2>
);

// ══════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
const Dashboard = ({ inventory, sales, logs }) => {
const lowStock = inventory.filter(i => i.qty <= i.par * 0.5);
const totalValue = inventory.reduce((s,i) => s + i.qty * i.cost, 0);
const todaySales = sales.reduce((s,t) => s + t.total, 0);
const todayCoGS = sales.reduce((s,t) => s + (t.cogs||0), 0);

const recentActivity = [...logs].reverse().slice(0,5);

const cats = [...new Set(inventory.map(i=>i.cat))];
const catTotals = cats.map(c => ({
cat: c,
val: inventory.filter(i=>i.cat===c).reduce((s,i)=>s+i.qty*i.cost,0)
})).sort((a,b)=>b.val-a.val);

return (
<div className="fade-in" style={{ display:"flex", flexDirection:"column", gap:20 }}>
<SectionTitle>Overview</SectionTitle>

{/* KPI row */}
<div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:12 }}>
{[
{ label:"Inventory Value", val:currency(totalValue), sub:"on hand" },
{ label:"Today's Revenue", val:currency(todaySales), sub:"POS synced" },
{ label:"Cost of Goods", val:currency(todayCoGS), sub:`${todaySales>0?fmt(todayCoGS/todaySales*100,1):0}% CoGS` },
{ label:"Low Stock Items", val:lowStock.length, sub:"need attention", alert:lowStock.length>0 },
].map(k => (
<Card key={k.label} style={{ textAlign:"center" }}>
<div style={{ fontFamily:"var(--font-b)", fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:6 }}>{k.label}</div>
<div style={{ fontFamily:"var(--font-d)", fontSize:32, color: k.alert ? "var(--amber)" : "var(--gold)", fontWeight:500 }}>{k.val}</div>
<div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>{k.sub}</div>
</Card>
))}
</div>

<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
{/* Low stock alerts */}
<Card>
<div style={{ fontFamily:"var(--font-b)", fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:14 }}>⚠ Low Stock Alerts</div>
{lowStock.length === 0
? <div style={{ color:"var(--green)", fontSize:13, textAlign:"center", padding:"20px 0" }}>All items above par ✓</div>
: lowStock.slice(0,6).map(i => (
<div key={i.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
<div>
<div style={{ fontSize:13 }}>{i.name}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{i.cat}</div>
</div>
<div style={{ textAlign:"right" }}>
<div style={{ color:stockColor(i), fontSize:13, fontWeight:500 }}>{fmt(i.qty,1)} {i.unit}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>par {i.par}</div>
</div>
</div>
))
}
</Card>

{/* Category breakdown */}
<Card>
<div style={{ fontFamily:"var(--font-b)", fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:14 }}>Inventory by Category</div>
{catTotals.slice(0,6).map(({ cat, val }) => (
<div key={cat} style={{ marginBottom:12 }}>
<div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
<span style={{ fontSize:12 }}>{cat}</span>
<span style={{ fontSize:12, color:"var(--gold)" }}>{currency(val)}</span>
</div>
<ProgressBar pct={(val/totalValue)*100} color="var(--gold)" />
</div>
))}
</Card>
</div>

{/* Recent activity */}
<Card>
<div style={{ fontFamily:"var(--font-b)", fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:14 }}>Recent Activity</div>
{recentActivity.length === 0
? <div style={{ color:"var(--muted)", fontSize:13, textAlign:"center", padding:"10px 0" }}>No activity yet</div>
: recentActivity.map((l,i) => (
<div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
<div style={{ width:6, height:6, borderRadius:"50%", background: l.type==="sale"?"var(--gold)":l.type==="waste"?"var(--red)":"var(--green)", marginTop:5, flexShrink:0 }} />
<div>
<div style={{ fontSize:13 }}>{l.msg}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{l.time}</div>
</div>
</div>
))
}
</Card>
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// INVENTORY
// ══════════════════════════════════════════════════════════════════════════════
const InventoryView = ({ inventory, setInventory, addLog, addToast }) => {
const [search, setSearch] = useState("");
const [catFilter, setCatFilter] = useState("All");
const [editItem, setEditItem] = useState(null);
const [editVal, setEditVal] = useState("");

const cats = ["All", ...new Set(inventory.map(i => i.cat))];
const filtered = inventory.filter(i =>
(catFilter === "All" || i.cat === catFilter) &&
i.name.toLowerCase().includes(search.toLowerCase())
);

const saveEdit = () => {
const newQty = parseFloat(editVal);
if (isNaN(newQty) || newQty < 0) return;
setInventory(prev => prev.map(i => i.id === editItem.id ? { ...i, qty: newQty } : i));
addLog({ type:"adjust", msg:`Adjusted ${editItem.name}: ${fmt(editItem.qty,1)} → ${fmt(newQty,1)} ${editItem.unit}`, time: new Date().toLocaleTimeString() });
addToast({ msg:`Updated ${editItem.name}`, color:"var(--green)" });
setEditItem(null);
};

const inputStyle = { background:"var(--surface)", border:"1px solid var(--border)", borderRadius:6, padding:"8px 12px", color:"var(--cream)", fontFamily:"var(--font-b)", fontSize:13, outline:"none" };

return (
<div className="fade-in">
<SectionTitle>Inventory</SectionTitle>

{/* Controls */}
<div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
<input placeholder="Search items…" value={search} onChange={e=>setSearch(e.target.value)} style={{ ...inputStyle, flex:1, minWidth:160 }} />
<select value={catFilter} onChange={e=>setCatFilter(e.target.value)} style={{ ...inputStyle }}>
{cats.map(c => <option key={c}>{c}</option>)}
</select>
</div>

{/* Items */}
<div style={{ display:"flex", flexDirection:"column", gap:8 }}>
{filtered.map(item => {
const pct = stockPct(item);
const color = stockColor(item);
return (
<Card key={item.id} style={{ padding:"12px 16px" }}>
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
<div style={{ flex:1, minWidth:0 }}>
<div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
<span style={{ fontSize:14, fontWeight:500 }}>{item.name}</span>
<span style={{ fontSize:11, color:"var(--muted)" }}>{item.cat}</span>
</div>
<div style={{ marginTop:6 }}>
<ProgressBar pct={pct} color={color} />
</div>
<div style={{ display:"flex", gap:16, marginTop:6, fontSize:11, color:"var(--muted)" }}>
<span>Cost: {currency(item.cost)}/{item.unit}</span>
<span>Par: {item.par} {item.unit}</span>
<span>Supplier: {item.supplier}</span>
</div>
</div>
<div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6, marginLeft:12 }}>
<div style={{ color, fontSize:16, fontWeight:600 }}>{fmt(item.qty,1)}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{item.unit}</div>
<button
onClick={() => { setEditItem(item); setEditVal(String(item.qty)); }}
style={{ background:"none", border:"1px solid var(--border)", borderRadius:4, color:"var(--gold)", fontSize:11, padding:"3px 8px", cursor:"pointer", fontFamily:"var(--font-b)" }}
>Edit</button>
</div>
</div>
</Card>
);
})}
</div>

{/* Edit modal */}
{editItem && (
<div style={{ position:"fixed", inset:0, background:"#0009", display:"flex", alignItems:"center", justifyContent:"center", zIndex:999, padding:20 }}>
<Card style={{ width:"100%", maxWidth:360 }}>
<div style={{ fontFamily:"var(--font-d)", fontSize:22, color:"var(--gold)", marginBottom:16 }}>Adjust Quantity</div>
<div style={{ fontSize:14, marginBottom:12 }}>{editItem.name}</div>
<input
type="number" value={editVal} onChange={e=>setEditVal(e.target.value)}
style={{ ...inputStyle, width:"100%", marginBottom:16 }}
autoFocus
/>
<div style={{ display:"flex", gap:10 }}>
<button onClick={saveEdit} style={{ flex:1, background:"var(--gold)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"10px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer", fontSize:13 }}>Save</button>
<button onClick={()=>setEditItem(null)} style={{ flex:1, background:"none", border:"1px solid var(--border)", borderRadius:6, color:"var(--cream)", padding:"10px", fontFamily:"var(--font-b)", cursor:"pointer", fontSize:13 }}>Cancel</button>
</div>
</Card>
</div>
)}
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// POS FEED (Toast simulation)
// ══════════════════════════════════════════════════════════════════════════════
const POSFeed = ({ menu, inventory, setInventory, sales, setSales, addLog, addToast }) => {
const [live, setLive] = useState(false);
const [manualItems, setManualItems] = useState([]);
const [selMenu, setSelMenu] = useState("");

// Simulate a random sale
const fireSale = useCallback((items) => {
const saleItems = items || [menu[Math.floor(Math.random() * menu.length)]];
let cogs = 0;
let total = 0;
const deductions = [];

saleItems.forEach(menuItem => {
total += menuItem.price;
menuItem.ingredients.forEach(({ id, qty }) => {
const inv = inventory.find(i => i.id === id);
if (inv) {
cogs += inv.cost * qty;
deductions.push({ id, qty });
}
});
});

setInventory(prev => prev.map(i => {
const d = deductions.filter(x=>x.id===i.id).reduce((s,x)=>s+x.qty,0);
return d ? { ...i, qty: Math.max(0, i.qty - d) } : i;
}));

const tx = {
id: `tx${Date.now()}`,
time: new Date().toLocaleTimeString(),
items: saleItems.map(i=>i.name),
total,
cogs,
source:"Toast POS"
};
setSales(prev => [...prev, tx]);
addLog({ type:"sale", msg:`Sale: ${saleItems.map(i=>i.name).join(", ")} — ${currency(total)}`, time: tx.time });

// Check for newly low stock
saleItems.forEach(menuItem => {
menuItem.ingredients.forEach(({ id }) => {
const inv = inventory.find(i=>i.id===id);
if (inv && inv.qty - deductions.filter(x=>x.id===id).reduce((s,x)=>s+x.qty,0) <= inv.par * 0.3) {
addToast({ msg:`🔴 Critical: ${inv.name} below 30% par`, color:"var(--red)" });
}
});
});
}, [inventory, menu, setInventory, setSales, addLog, addToast]);

// Auto-fire sales every 6s when live
useEffect(() => {
if (!live) return;
const t = setInterval(() => fireSale(), 6000);
return () => clearInterval(t);
}, [live, fireSale]);

const addManual = () => {
if (!selMenu) return;
const item = menu.find(m=>m.id===selMenu);
if (item) setManualItems(prev => [...prev, item]);
};
const submitManual = () => {
if (manualItems.length === 0) return;
fireSale(manualItems);
setManualItems([]);
addToast({ msg:`Manual sale recorded — ${currency(manualItems.reduce((s,i)=>s+i.price,0))}`, color:"var(--gold)" });
};

const inputStyle = { background:"var(--surface)", border:"1px solid var(--border)", borderRadius:6, padding:"8px 12px", color:"var(--cream)", fontFamily:"var(--font-b)", fontSize:13, outline:"none" };

return (
<div className="fade-in">
<SectionTitle>POS Feed – Toast</SectionTitle>

{/* Live toggle */}
<Card style={{ marginBottom:16, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
<div>
<div style={{ fontSize:14, fontWeight:500 }}>Live Toast Simulation</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>Auto-fires random sales every 6s</div>
</div>
<div style={{ display:"flex", alignItems:"center", gap:12 }}>
{live && <div style={{ width:8, height:8, borderRadius:"50%", background:"var(--green)", animation:"pulse 1.5s infinite" }} />}
<button
onClick={() => setLive(l=>!l)}
style={{ background: live ? "var(--red)" : "var(--green)", border:"none", borderRadius:6, color:"#fff", padding:"8px 16px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer", fontSize:13 }}
>{live ? "Stop" : "Go Live"}</button>
</div>
</Card>

{/* Manual sale */}
<Card style={{ marginBottom:16 }}>
<div style={{ fontSize:12, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>Manual Sale Entry</div>
<div style={{ display:"flex", gap:8, marginBottom:10 }}>
<select value={selMenu} onChange={e=>setSelMenu(e.target.value)} style={{ ...inputStyle, flex:1 }}>
<option value="">— Select item —</option>
{menu.map(m => <option key={m.id} value={m.id}>{m.name} ({m.category}) {currency(m.price)}</option>)}
</select>
<button onClick={addManual} style={{ background:"var(--gold)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"8px 14px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer" }}>+</button>
</div>
{manualItems.length > 0 && (
<>
<div style={{ marginBottom:10 }}>
{manualItems.map((item,i) => (
<div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"4px 0", fontSize:13, borderBottom:"1px solid var(--border)" }}>
<span>{item.name}</span>
<span style={{ color:"var(--gold)" }}>{currency(item.price)}</span>
</div>
))}
<div style={{ textAlign:"right", marginTop:8, fontSize:14, color:"var(--gold2)" }}>
Total: {currency(manualItems.reduce((s,i)=>s+i.price,0))}
</div>
</div>
<button onClick={submitManual} style={{ width:"100%", background:"var(--gold)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"10px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer", fontSize:13 }}>
Post Sale → Deduct Inventory
</button>
</>
)}
</Card>

{/* Transaction feed */}
<div style={{ fontSize:12, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>Today's Transactions</div>
<div style={{ display:"flex", flexDirection:"column", gap:8 }}>
{[...sales].reverse().map(tx => (
<Card key={tx.id} style={{ padding:"10px 14px" }}>
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
<div>
<div style={{ fontSize:13 }}>{tx.items.join(", ")}</div>
<div style={{ fontSize:11, color:"var(--muted)", marginTop:3 }}>{tx.time} · {tx.source}</div>
</div>
<div style={{ textAlign:"right" }}>
<div style={{ color:"var(--gold)", fontSize:14, fontWeight:500 }}>{currency(tx.total)}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>CoGS {currency(tx.cogs)}</div>
</div>
</div>
</Card>
))}
{sales.length === 0 && (
<div style={{ textAlign:"center", color:"var(--muted)", padding:"30px 0", fontSize:13 }}>No transactions yet. Go Live or enter a manual sale.</div>
)}
</div>
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// MENU → INGREDIENT MAP
// ══════════════════════════════════════════════════════════════════════════════
const RecipeMap = ({ menu, inventory }) => {
const [selected, setSelected] = useState(null);
const item = menu.find(m => m.id === selected);

return (
<div className="fade-in">
<SectionTitle>Menu & Recipe Map</SectionTitle>
<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
<div>
<div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:10 }}>Menu Items</div>
<div style={{ display:"flex", flexDirection:"column", gap:6 }}>
{menu.map(m => (
<button key={m.id} onClick={() => setSelected(m.id)}
style={{ background: selected===m.id ? "var(--border)" : "none", border:`1px solid ${selected===m.id?"var(--gold)":"var(--border)"}`, borderRadius:6, padding:"10px 12px", color:"var(--cream)", fontFamily:"var(--font-b)", cursor:"pointer", textAlign:"left", fontSize:13, display:"flex", justifyContent:"space-between" }}>
<span>{m.name}</span>
<span style={{ color:"var(--muted)", fontSize:11 }}>{m.category}</span>
</button>
))}
</div>
</div>

<div>
{item ? (
<Card>
<div style={{ fontFamily:"var(--font-d)", fontSize:22, color:"var(--gold)", marginBottom:4 }}>{item.name}</div>
<div style={{ fontSize:11, color:"var(--muted)", marginBottom:16 }}>{item.category} · {currency(item.price)}</div>
<div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:10 }}>Ingredients per Serving</div>
{item.ingredients.map(({ id, qty }) => {
const inv = inventory.find(i=>i.id===id);
if (!inv) return null;
return (
<div key={id} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)", fontSize:13 }}>
<div>
<div>{inv.name}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{inv.cat}</div>
</div>
<div style={{ textAlign:"right" }}>
<div style={{ color:stockColor(inv) }}>{fmt(qty,2)} {inv.unit}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{currency(inv.cost * qty)} cost</div>
</div>
</div>
);
})}
<div style={{ marginTop:12, textAlign:"right", fontSize:12, color:"var(--muted)" }}>
Total cost: <span style={{ color:"var(--gold)" }}>{currency(item.ingredients.reduce((s,{id,qty})=>{ const inv=inventory.find(i=>i.id===id); return s+(inv?inv.cost*qty:0); },0))}</span>
{" · "}
Margin: <span style={{ color:"var(--green)" }}>{fmt((1 - item.ingredients.reduce((s,{id,qty})=>{ const inv=inventory.find(i=>i.id===id); return s+(inv?inv.cost*qty:0); },0)/item.price)*100,1)}%</span>
</div>
</Card>
) : (
<div style={{ color:"var(--muted)", fontSize:13, textAlign:"center", paddingTop:60 }}>← Select a menu item to view its recipe & costs</div>
)}
</div>
</div>
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// PURCHASE ORDERS
// ══════════════════════════════════════════════════════════════════════════════
const PurchaseOrders = ({ orders, setOrders, inventory, setInventory, addLog, addToast }) => {
const [showNew, setShowNew] = useState(false);
const [newOrder, setNewOrder] = useState({ supplier:"", items:[] });
const [selItem, setSelItem] = useState("");
const [selQty, setSelQty] = useState("1");

const inputStyle = { background:"var(--surface)", border:"1px solid var(--border)", borderRadius:6, padding:"8px 12px", color:"var(--cream)", fontFamily:"var(--font-b)", fontSize:13, outline:"none", width:"100%" };

const receiveOrder = (order) => {
setInventory(prev => prev.map(i => {
const d = order.items.find(x=>x.id===i.id);
return d ? { ...i, qty: i.qty + d.qty } : i;
}));
setOrders(prev => prev.map(o => o.id===order.id ? { ...o, status:"received" } : o));
addLog({ type:"receive", msg:`Received PO from ${order.supplier}`, time: new Date().toLocaleTimeString() });
addToast({ msg:`Order from ${order.supplier} received ✓`, color:"var(--green)" });
};

const addOrderItem = () => {
if (!selItem) return;
const qty = parseFloat(selQty);
if (isNaN(qty) || qty <= 0) return;
setNewOrder(o => ({ ...o, items:[...o.items.filter(x=>x.id!==selItem), { id:selItem, qty }] }));
};

const submitOrder = () => {
if (!newOrder.supplier || newOrder.items.length===0) return;
const total = newOrder.items.reduce((s,{id,qty}) => {
const inv = inventory.find(i=>i.id===id);
return s + (inv ? inv.cost * qty : 0);
},0);
const po = { id:`po${Date.now()}`, date: new Date().toISOString().slice(0,10), supplier:newOrder.supplier, status:"pending", items:newOrder.items, total };
setOrders(prev => [...prev, po]);
addToast({ msg:`PO created for ${newOrder.supplier}`, color:"var(--gold)" });
setNewOrder({ supplier:"", items:[] });
setShowNew(false);
};

return (
<div className="fade-in">
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
<SectionTitle style={{ marginBottom:0 }}>Purchase Orders</SectionTitle>
<button onClick={()=>setShowNew(s=>!s)} style={{ background:"var(--gold)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"8px 16px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer", fontSize:13 }}>
+ New Order
</button>
</div>

{showNew && (
<Card style={{ marginBottom:16 }}>
<div style={{ fontSize:12, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>New Purchase Order</div>
<input placeholder="Supplier name" value={newOrder.supplier} onChange={e=>setNewOrder(o=>({...o,supplier:e.target.value}))} style={{ ...inputStyle, marginBottom:10 }} />
<div style={{ display:"flex", gap:8, marginBottom:10 }}>
<select value={selItem} onChange={e=>setSelItem(e.target.value)} style={{ ...inputStyle, flex:2 }}>
<option value="">— Select item —</option>
{inventory.map(i => <option key={i.id} value={i.id}>{i.name} ({i.unit})</option>)}
</select>
<input type="number" value={selQty} onChange={e=>setSelQty(e.target.value)} placeholder="Qty" style={{ ...inputStyle, flex:1 }} />
<button onClick={addOrderItem} style={{ background:"var(--gold)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"8px 12px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer" }}>+</button>
</div>
{newOrder.items.map(({id,qty}) => {
const inv = inventory.find(i=>i.id===id);
return inv ? (
<div key={id} style={{ display:"flex", justifyContent:"space-between", padding:"4px 0", fontSize:13, borderBottom:"1px solid var(--border)" }}>
<span>{inv.name}</span>
<span style={{ color:"var(--gold)" }}>{qty} {inv.unit} — {currency(inv.cost*qty)}</span>
</div>
) : null;
})}
{newOrder.items.length > 0 && (
<button onClick={submitOrder} style={{ width:"100%", marginTop:12, background:"var(--gold)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"10px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer", fontSize:13 }}>
Submit Order
</button>
)}
</Card>
)}

<div style={{ display:"flex", flexDirection:"column", gap:10 }}>
{[...orders].reverse().map(order => (
<Card key={order.id} style={{ padding:"12px 16px" }}>
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
<div>
<div style={{ fontWeight:500, fontSize:14 }}>{order.supplier}</div>
<div style={{ fontSize:11, color:"var(--muted)", margin:"3px 0" }}>{order.date} · {order.items.length} line items</div>
<StatusBadge status={order.status} />
</div>
<div style={{ textAlign:"right" }}>
<div style={{ color:"var(--gold)", fontSize:16 }}>{currency(order.total)}</div>
{order.status === "pending" && (
<button onClick={()=>receiveOrder(order)} style={{ marginTop:8, background:"none", border:"1px solid var(--green)", borderRadius:4, color:"var(--green)", fontSize:11, padding:"4px 10px", cursor:"pointer", fontFamily:"var(--font-b)" }}>
Receive ✓
</button>
)}
</div>
</div>
</Card>
))}
</div>
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// WASTE LOG
// ══════════════════════════════════════════════════════════════════════════════
const WasteLog = ({ inventory, setInventory, wastes, setWastes, addLog, addToast }) => {
const [item, setItem] = useState("");
const [qty, setQty] = useState("");
const [reason, setReason] = useState("Spoilage");
const reasons = ["Spoilage","Breakage","Over-prep","Contamination","Theft","Other"];

const inputStyle = { background:"var(--surface)", border:"1px solid var(--border)", borderRadius:6, padding:"8px 12px", color:"var(--cream)", fontFamily:"var(--font-b)", fontSize:13, outline:"none", width:"100%" };

const submit = () => {
const q = parseFloat(qty);
const inv = inventory.find(i=>i.id===item);
if (!inv || isNaN(q) || q<=0) return;
setInventory(prev => prev.map(i => i.id===item ? { ...i, qty: Math.max(0, i.qty-q) } : i));
const entry = { id:`w${Date.now()}`, time:new Date().toLocaleTimeString(), date:new Date().toLocaleDateString(), item:inv.name, qty:q, unit:inv.unit, reason, cost:inv.cost*q };
setWastes(prev => [...prev, entry]);
addLog({ type:"waste", msg:`Waste: ${inv.name} −${q} ${inv.unit} (${reason})`, time: entry.time });
addToast({ msg:`Waste logged: ${inv.name}`, color:"var(--amber)" });
setItem(""); setQty("");
};

const totalWaste = wastes.reduce((s,w)=>s+w.cost,0);

return (
<div className="fade-in">
<SectionTitle>Waste & Adjustments</SectionTitle>

<Card style={{ marginBottom:16 }}>
<div style={{ fontSize:12, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>Log Waste / Adjustment</div>
<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
<select value={item} onChange={e=>setItem(e.target.value)} style={{ ...inputStyle }}>
<option value="">— Item —</option>
{inventory.map(i=><option key={i.id} value={i.id}>{i.name}</option>)}
</select>
<input type="number" placeholder="Quantity" value={qty} onChange={e=>setQty(e.target.value)} style={inputStyle} />
</div>
<select value={reason} onChange={e=>setReason(e.target.value)} style={{ ...inputStyle, marginBottom:10 }}>
{reasons.map(r=><option key={r}>{r}</option>)}
</select>
<button onClick={submit} style={{ width:"100%", background:"var(--amber)", border:"none", borderRadius:6, color:"#0e0c0a", padding:"10px", fontFamily:"var(--font-b)", fontWeight:500, cursor:"pointer", fontSize:13 }}>
Log Waste
</button>
</Card>

<div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
<div style={{ fontSize:12, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)" }}>Waste History</div>
<div style={{ fontSize:13, color:"var(--red)" }}>Total loss: {currency(totalWaste)}</div>
</div>

<div style={{ display:"flex", flexDirection:"column", gap:8 }}>
{[...wastes].reverse().map(w => (
<Card key={w.id} style={{ padding:"10px 14px" }}>
<div style={{ display:"flex", justifyContent:"space-between" }}>
<div>
<div style={{ fontSize:13 }}>{w.item}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{w.date} {w.time} · {w.reason}</div>
</div>
<div style={{ textAlign:"right" }}>
<div style={{ color:"var(--red)", fontSize:13 }}>−{w.qty} {w.unit}</div>
<div style={{ fontSize:11, color:"var(--muted)" }}>{currency(w.cost)}</div>
</div>
</div>
</Card>
))}
{wastes.length===0 && <div style={{ textAlign:"center", color:"var(--muted)", padding:"30px 0", fontSize:13 }}>No waste logged yet.</div>}
</div>
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// REPORTS
// ══════════════════════════════════════════════════════════════════════════════
const Reports = ({ inventory, sales, wastes }) => {
const totalSales = sales.reduce((s,t)=>s+t.total,0);
const totalCoGS = sales.reduce((s,t)=>s+(t.cogs||0),0);
const totalWaste = wastes.reduce((s,w)=>s+w.cost,0);
const grossProfit = totalSales - totalCoGS;
const cogsPct = totalSales > 0 ? (totalCoGS/totalSales*100) : 0;
const grossPct = totalSales > 0 ? (grossProfit/totalSales*100) : 0;

// Top selling items
const itemCounts = {};
sales.forEach(tx => tx.items.forEach(name => { itemCounts[name] = (itemCounts[name]||0)+1; }));
const topItems = Object.entries(itemCounts).sort((a,b)=>b[1]-a[1]).slice(0,5);

// Top waste categories
const wasteCats = {};
wastes.forEach(w => { wasteCats[w.reason] = (wasteCats[w.reason]||0)+w.cost; });
const topWaste = Object.entries(wasteCats).sort((a,b)=>b[1]-a[1]);

// Wine & spirits value
const wineBarVal = inventory.filter(i=>["Wine – Red","Wine – White","Wine – Sparkling","Spirits"].includes(i.cat)).reduce((s,i)=>s+i.qty*i.cost,0);

const MetricRow = ({ label, val, sub, color="var(--gold)" }) => (
<div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
<div>
<div style={{ fontSize:13 }}>{label}</div>
{sub && <div style={{ fontSize:11, color:"var(--muted)" }}>{sub}</div>}
</div>
<div style={{ color, fontSize:16, fontWeight:500, fontFamily:"var(--font-d)" }}>{val}</div>
</div>
);

return (
<div className="fade-in">
<SectionTitle>Reports & Analytics</SectionTitle>
<div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
<Card>
<div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>P&L Summary (Today)</div>
<MetricRow label="Total Revenue" val={currency(totalSales)} />
<MetricRow label="Cost of Goods" val={currency(totalCoGS)} sub={`${fmt(cogsPct,1)}% of revenue`} color="var(--amber)" />
<MetricRow label="Gross Profit" val={currency(grossProfit)} sub={`${fmt(grossPct,1)}% margin`} color={grossProfit>=0?"var(--green)":"var(--red)"} />
<MetricRow label="Waste Cost" val={currency(totalWaste)} color="var(--red)" />
<MetricRow label="Net (est.)" val={currency(grossProfit - totalWaste)} color={grossProfit-totalWaste>=0?"var(--green)":"var(--red)"} />
</Card>

<Card>
<div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>Inventory Snapshot</div>
<MetricRow label="Total Inv. Value" val={currency(inventory.reduce((s,i)=>s+i.qty*i.cost,0))} />
<MetricRow label="Wine & Bar Value" val={currency(wineBarVal)} />
<MetricRow label="Low Stock Items" val={inventory.filter(i=>i.qty<=i.par*0.5).length} color="var(--amber)" />
<MetricRow label="Transactions" val={sales.length} />
<MetricRow label="Waste Entries" val={wastes.length} color="var(--amber)" />
</Card>

<Card>
<div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>Top Selling Items</div>
{topItems.length === 0
? <div style={{ color:"var(--muted)", fontSize:13 }}>No sales data yet.</div>
: topItems.map(([name,count]) => (
<div key={name} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)", fontSize:13 }}>
<span>{name}</span>
<span style={{ color:"var(--gold)" }}>{count}×</span>
</div>
))
}
</Card>

<Card>
<div style={{ fontSize:11, letterSpacing:2, textTransform:"uppercase", color:"var(--muted)", marginBottom:12 }}>Waste by Reason</div>
{topWaste.length === 0
? <div style={{ color:"var(--muted)", fontSize:13 }}>No waste logged.</div>
: topWaste.map(([reason,cost]) => (
<div key={reason} style={{ marginBottom:10 }}>
<div style={{ display:"flex", justifyContent:"space-between", marginBottom:4, fontSize:13 }}>
<span>{reason}</span>
<span style={{ color:"var(--red)" }}>{currency(cost)}</span>
</div>
<ProgressBar pct={(cost/totalWaste)*100} color="var(--red)" />
</div>
))
}
</Card>
</div>
</div>
);
};

// ══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
const [tab, setTab] = useState("dashboard");
const [inventory, setInventory] = useState(SEED_INVENTORY);
const [menu] = useState(SEED_MENU);
const [sales, setSales] = useState([]);
const [orders, setOrders] = useState(SEED_ORDERS);
const [wastes, setWastes] = useState([]);
const [logs, setLogs] = useState([]);
const [toasts, setToasts] = useState([]);

const addLog = useCallback(entry => setLogs(l => [...l.slice(-49), entry]), []);
const addToast = useCallback(({ msg, color }) => {
const id = Date.now();
setToasts(t => [...t, { id, msg, color }]);
setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
}, []);

const TABS = [
{ id:"dashboard", label:"Dashboard", icon:"◈" },
{ id:"inventory", label:"Inventory", icon:"▦" },
{ id:"pos", label:"POS Feed", icon:"⚡" },
{ id:"recipes", label:"Recipes", icon:"✦" },
{ id:"orders", label:"Orders", icon:"↗" },
{ id:"waste", label:"Waste", icon:"⚠" },
{ id:"reports", label:"Reports", icon:"◉" },
];

return (
<>
<style>{STYLES}</style>
<FontLink />
<div style={{ minHeight:"100vh", background:"var(--bg)", paddingBottom:70 }}>

{/* Header */}
<div style={{ background:"var(--surface)", borderBottom:"1px solid var(--border)", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 }}>
<div>
<div style={{ fontFamily:"var(--font-d)", fontSize:20, color:"var(--gold)", letterSpacing:3, fontStyle:"italic" }}>Casa Juani</div>
<div style={{ fontSize:10, letterSpacing:3, textTransform:"uppercase", color:"var(--muted)" }}>Inventory System</div>
</div>
<div style={{ display:"flex", alignItems:"center", gap:8 }}>
<div style={{ width:7, height:7, borderRadius:"50%", background:"var(--green)", animation:"pulse 2s infinite" }} />
<span style={{ fontSize:11, color:"var(--muted)", letterSpacing:1 }}>Toast Connected</span>
</div>
</div>

{/* Content */}
<div style={{ padding:"20px 16px", maxWidth:640, margin:"0 auto" }}>
{tab === "dashboard" && <Dashboard inventory={inventory} sales={sales} logs={logs} />}
{tab === "inventory" && <InventoryView inventory={inventory} setInventory={setInventory} addLog={addLog} addToast={addToast} />}
{tab === "pos" && <POSFeed menu={menu} inventory={inventory} setInventory={setInventory} sales={sales} setSales={setSales} addLog={addLog} addToast={addToast} />}
{tab === "recipes" && <RecipeMap menu={menu} inventory={inventory} />}
{tab === "orders" && <PurchaseOrders orders={orders} setOrders={setOrders} inventory={inventory} setInventory={setInventory} addLog={addLog} addToast={addToast} />}
{tab === "waste" && <WasteLog inventory={inventory} setInventory={setInventory} wastes={wastes} setWastes={setWastes} addLog={addLog} addToast={addToast} />}
{tab === "reports" && <Reports inventory={inventory} sales={sales} wastes={wastes} />}
</div>

{/* Bottom nav */}
<div style={{ position:"fixed", bottom:0, left:0, right:0, background:"var(--surface)", borderTop:"1px solid var(--border)", display:"flex", zIndex:100 }}>
{TABS.map(t => (
<button key={t.id} onClick={() => setTab(t.id)} style={{
flex:1, background:"none", border:"none", padding:"10px 4px 8px",
color: tab===t.id ? "var(--gold)" : "var(--muted)",
cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:2,
borderTop: tab===t.id ? "2px solid var(--gold)" : "2px solid transparent",
transition:"color .2s"
}}>
<span style={{ fontSize:14 }}>{t.icon}</span>
<span style={{ fontSize:9, fontFamily:"var(--font-b)", letterSpacing:1, textTransform:"uppercase" }}>{t.label}</span>
</button>
))}
</div>
</div>
<Toast toasts={toasts} />
</>
);
}
