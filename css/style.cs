:root{
  --bg-1:#211A2F;
  --bg-2:#2E243D;
  --panel:#3A2E4E;
  --panel-2:#4A3B61;
  --line:#5D4B78;
  --text:#F7F3EE;
  --muted:#B6A6C9;
  --peach:#F4C99B;
  --peach-2:#F7D8B5;
  --peach-ink:#3A2B22;
  --ok:#8FD8A8;
  --warn:#F4C99B;
  --bad:#F08A8A;
  --accent:#C9A7F5;
  --radius:24px;
  --radius-sm:16px;
}

*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%}
body{
  font-family:'Segoe UI',system-ui,-apple-system,sans-serif;
  background:var(--bg-1);
  color:var(--text);
  min-height:100vh;
  padding:24px;
  padding-bottom:calc(24px + env(safe-area-inset-bottom));
  -webkit-text-size-adjust:100%;
  overflow-x:hidden;
  position:relative;
}
.app-bg{
  position:fixed;inset:0;z-index:-1;
  background:
    radial-gradient(600px 400px at 85% 5%, rgba(244,201,155,.14), transparent 60%),
    radial-gradient(700px 500px at 10% 95%, rgba(201,167,245,.12), transparent 60%),
    linear-gradient(160deg, var(--bg-2), var(--bg-1));
}
.wrap{max-width:1080px;margin:0 auto}

/* --- Header --- */
header{
  display:flex;align-items:center;justify-content:space-between;
  flex-wrap:wrap;gap:16px;margin-bottom:22px;
}
.brand{display:flex;align-items:center;gap:12px}
.brand-icon{
  width:46px;height:46px;border-radius:15px;
  background:linear-gradient(145deg, var(--peach-2), var(--peach));
  display:grid;place-items:center;font-size:22px;
  box-shadow:0 8px 20px rgba(244,201,155,.25);
  flex-shrink:0;
}
h1{font-size:26px;letter-spacing:.3px;font-weight:700}
.brand-sub{font-size:12px;color:var(--muted);margin-top:1px}

.stats{display:flex;gap:10px;flex-wrap:wrap}
.stat{
  background:linear-gradient(145deg, var(--panel), var(--panel-2));
  border:1px solid var(--line);
  padding:9px 12px;border-radius:18px;font-size:11px;color:var(--muted);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  min-width:82px;text-align:center;line-height:1.25;
  overflow-wrap:break-word;word-break:break-word;
  box-shadow:0 6px 16px rgba(0,0,0,.18);
}
.stat b{font-size:19px;color:var(--text);line-height:1.2;margin-top:2px}
.stat.ok b{color:var(--ok)}
.stat.warn b{color:var(--warn)}
.stat.bad b{color:var(--bad)}

/* --- Panels --- */
.panel{
  background:linear-gradient(160deg, var(--panel), var(--panel-2));
  border:1px solid var(--line);
  border-radius:var(--radius);
  padding:18px;
  margin-bottom:18px;
  box-shadow:0 12px 32px rgba(0,0,0,.22);
}
.panel-head{
  display:flex;justify-content:space-between;align-items:center;gap:10px;
  margin-bottom:14px;flex-wrap:wrap;
}
.panel-head h2{font-size:16px;font-weight:600}

.add-grid{display:grid;grid-template-columns:2fr 1.1fr 1fr 1fr auto;gap:10px}
input,select{
  font-family:inherit;font-size:16px;
  border-radius:14px;border:1px solid var(--line);
  background:rgba(33,26,47,.55);color:var(--text);
  padding:12px 14px;outline:none;transition:.2s;width:100%;min-width:0;
}
input::placeholder{color:var(--muted)}
input:focus,select:focus{
  border-color:var(--peach);
  box-shadow:0 0 0 3px rgba(244,201,155,.18);
}
select option{background:var(--panel);color:var(--text)}
button{
  font-family:inherit;font-size:16px;cursor:pointer;border:none;
  transition:.2s;width:auto;
}
button:active{transform:scale(.97)}

.btn-primary{
  background:linear-gradient(145deg, var(--peach-2), var(--peach));
  color:var(--peach-ink);font-weight:700;padding:12px 20px;
  border-radius:14px;white-space:nowrap;
  box-shadow:0 8px 20px rgba(244,201,155,.25);
}
.btn-primary:hover{filter:brightness(1.04)}

.pill-btn{
  background:transparent;border:1px solid var(--line);color:var(--text);
  padding:10px 15px;border-radius:999px;font-size:13px;font-weight:600;
  white-space:nowrap;
}
.pill-btn:hover{border-color:var(--peach);color:var(--peach)}
.pill-btn.peach{
  background:linear-gradient(145deg,var(--peach-2),var(--peach));
  color:var(--peach-ink);border:none;padding:9px 15px;
}

.ghost{
  background:transparent;border:1px solid var(--line);color:var(--muted);
  font-weight:500;padding:9px 14px;font-size:13px;border-radius:999px;
}
.ghost:hover{border-color:var(--peach);color:var(--peach)}
.danger{
  background:linear-gradient(145deg,#F08A8A,#C96464);
  color:#2a1414;font-weight:700;padding:11px 18px;border-radius:14px;
}

.hint{font-size:12px;color:var(--muted);margin-top:12px;line-height:1.4}

/* --- Actions --- */
.top-actions{
  display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px;
}
.btn-checkout{
  background:linear-gradient(145deg,var(--peach-2),var(--peach));
  color:var(--peach-ink);font-weight:700;
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  padding:13px 20px;border-radius:18px;font-size:14px;
  white-space:nowrap;flex-wrap:wrap;
  box-shadow:0 10px 24px rgba(244,201,155,.22);
}
.btn-checkout:disabled{opacity:.45;cursor:not-allowed;filter:none;box-shadow:none}
.btn-checkout .count{
  background:rgba(58,43,34,.18);padding:2px 9px;border-radius:999px;font-size:12px;
}
.backup-group{display:flex;gap:8px;flex-wrap:wrap}

/* --- Toolbar --- */
.toolbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px}
.toolbar input{flex:1;min-width:180px}
.chips{display:flex;gap:8px;flex-wrap:wrap}
.chip{
  padding:9px 15px;border-radius:999px;font-size:13px;cursor:pointer;
  border:1px solid var(--line);color:var(--muted);background:rgba(58,46,78,.45);
  white-space:nowrap;max-width:100%;
}
.chip.active{
  background:linear-gradient(145deg,var(--peach-2),var(--peach));
  color:var(--peach-ink);border-color:transparent;font-weight:700;
}

/* --- Table (ПК) --- */
.table-wrap{
  background:linear-gradient(160deg,var(--panel),var(--panel-2));
  border:1px solid var(--line);border-radius:var(--radius);
  padding:6px 4px;overflow-x:auto;box-shadow:0 12px 32px rgba(0,0,0,.22);
}
table{width:100%;border-collapse:collapse;min-width:520px}
th{
  text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.7px;
  color:var(--muted);padding:12px;border-bottom:1px solid var(--line);
}
td{padding:13px 12px;border-bottom:1px solid rgba(93,75,120,.45);font-size:14px;vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:rgba(244,201,155,.05)}

.name{font-weight:600;overflow-wrap:break-word;word-break:break-word}
.cat{font-size:12px;color:var(--muted);margin-top:3px}

.badge{
  display:inline-flex;align-items:center;gap:6px;
  padding:5px 11px;border-radius:999px;font-size:12px;font-weight:700;
  white-space:nowrap;max-width:100%;
}
.badge.ok{background:rgba(143,216,168,.16);color:var(--ok)}
.badge.warn{background:rgba(244,201,155,.18);color:var(--warn)}
.badge.bad{background:rgba(240,138,138,.18);color:var(--bad)}
.dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex-shrink:0}

.stepper{
  display:inline-flex;align-items:center;gap:2px;
  background:rgba(33,26,47,.6);border:1px solid var(--line);
  border-radius:999px;padding:3px;
}
.stepper button{
  padding:0;width:32px;height:32px;font-size:18px;line-height:1;
  background:transparent;color:var(--muted);border-radius:50%;font-weight:700;
  display:grid;place-items:center;flex-shrink:0;
}
.stepper button:hover{background:var(--line);color:var(--text)}
.stepper .val{min-width:34px;text-align:center;font-weight:700;font-size:15px}

.actions{display:flex;gap:6px;justify-content:flex-end}

/* --- Карточки (телефон) --- */
.cards{display:none}
.item-card{
  position:relative;
  background:linear-gradient(160deg,var(--panel),var(--panel-2));
  border:1px solid var(--line);
  border-radius:var(--radius);
  padding:16px;
  margin-bottom:14px;
  box-shadow:0 12px 28px rgba(0,0,0,.25);
  overflow:hidden;
}
/* декоративные «вырезы» чека */
.item-card::before,
.item-card::after{
  content:"";position:absolute;top:50%;width:18px;height:18px;
  background:var(--bg-1);border-radius:50%;
  transform:translateY(-50%);
  border:1px solid var(--line);
}
.item-card::before{left:-10px}
.item-card::after{right:-10px}

.item-card .top{
  display:flex;justify-content:space-between;align-items:flex-start;gap:10px;
}
.item-card .info{min-width:0;flex:1}
.item-card .name{font-size:17px;font-weight:700}
.item-card .row{
  display:flex;justify-content:space-between;align-items:center;
  margin-top:14px;gap:10px;flex-wrap:wrap;
}
.item-card .qty-box{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.item-card .min{font-size:12px;color:var(--muted)}

/* --- Empty / Toast --- */
.empty{text-align:center;padding:46px 20px;color:var(--muted)}
.empty .big{font-size:46px;margin-bottom:10px;opacity:.7}
.toast{
  position:fixed;bottom:24px;left:50%;transform:translateX(-50%) translateY(80px);
  background:var(--panel-2);border:1px solid var(--peach);color:var(--text);
  padding:12px 22px;border-radius:16px;font-size:14px;opacity:0;
  transition:.35s;pointer-events:none;z-index:99;max-width:90vw;text-align:center;
  box-shadow:0 12px 30px rgba(0,0,0,.35);
}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}

/* --- Modal --- */
.modal-backdrop{
  position:fixed;inset:0;background:rgba(18,13,28,.72);
  backdrop-filter:blur(4px);
  display:none;align-items:center;justify-content:center;
  padding:20px;z-index:100;
}
.modal-backdrop.show{display:flex;animation:fadeIn .18s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}

.modal{
  width:100%;max-width:420px;
  background:linear-gradient(160deg,var(--panel),var(--panel-2));
  border:1px solid var(--line);
  border-radius:26px;padding:22px;
  box-shadow:0 24px 60px rgba(0,0,0,.45);
  animation:popIn .2s ease;
}
@keyframes popIn{from{transform:scale(.94);opacity:0}to{transform:scale(1);opacity:1}}
.modal h2{font-size:19px;margin-bottom:8px}
.modal-sub{font-size:13px;color:var(--muted);line-height:1.4;margin-bottom:16px}
.modal input{margin-bottom:8px}
.modal-error{font-size:12px;color:var(--bad);min-height:16px;margin-bottom:10px}
.modal-actions{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap}

/* --- Адаптив --- */
@media(max-width:900px){
  .add-grid{grid-template-columns:1fr 1fr}
  .add-grid button{grid-column:1 / -1}
}
@media(max-width:720px){
  body{padding:14px;padding-bottom:calc(14px + env(safe-area-inset-bottom))}
  h1{font-size:22px}
  .brand-icon{width:40px;height:40px;font-size:19px;border-radius:13px}
  .stats{
    width:100%;display:grid;
    grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;
  }
  .stat{min-width:0;padding:8px 4px;font-size:10px;border-radius:14px}
  .stat b{font-size:16px}
  .table-wrap{display:none}
  .cards{display:block}
  .toolbar input{min-width:100%}
  .chips{
    width:100%;overflow-x:auto;flex-wrap:nowrap;
    padding-bottom:4px;-webkit-overflow-scrolling:touch;
  }
  .chip{flex-shrink:0}
  .top-actions{width:100%}
  .btn-checkout{flex:1 1 100%}
  .backup-group{flex:1 1 100%}
  .backup-group .pill-btn{flex:1;text-align:center}
}
@media(max-width:380px){
  .add-grid{grid-template-columns:1fr}
  .item-card .row{flex-direction:column;align-items:stretch}
  .item-card .qty-box{justify-content:space-between}
  .stats{grid-template-columns:repeat(2,minmax(0,1fr))}
}

/* --- Печать --- */
@media print{
  body{background:#fff;color:#000;padding:0}
  .app-bg{display:none}
  .wrap{max-width:none}
  header,.panel,.top-actions,.toolbar,.table-wrap,.cards,.empty,.toast,.modal-backdrop{
    display:none !important;
  }
  #printArea{display:block !important}
}
#printArea{display:none}
.print-doc{padding:24px;max-width:800px;margin:0 auto;color:#000;font-family:'Segoe UI',sans-serif}
.print-doc h1{font-size:22px;margin-bottom:6px;color:#000}
.print-doc .meta{font-size:13px;color:#555;margin-bottom:20px}
.print-doc table{width:100%;border-collapse:collapse;font-size:14px}
.print-doc th{
  text-align:left;border-bottom:2px solid #000;padding:8px 6px;font-size:12px;
  text-transform:uppercase;letter-spacing:.5px;color:#000;
}
.print-doc td{padding:8px 6px;border-bottom:1px solid #ccc;color:#000;vertical-align:top}
.print-doc .num{text-align:center;width:40px}
.print-doc .qty{text-align:right;white-space:nowrap}
.print-doc .empty-note{padding:30px;text-align:center;color:#777;font-style:italic}
