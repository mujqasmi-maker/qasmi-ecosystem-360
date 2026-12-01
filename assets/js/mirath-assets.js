/* ============================================================
   assets/js/mirath-assets.js
   Mirath "By assets (in kind)" mode: the estate is written as land / gold /
   cash / animals in the family's OWN units; every heir's share comes out
   in the same units (no prices needed).
   Uses the existing engine in calculators.js (calcMirathEngine, mrLabel).
   Depends on: lang.js, lang-ma.js, calculators.js. Load AFTER calculators.js.

   HOW TO EXTEND (the "branches"):
   - New unit            -> add one line to MA_UNITS
   - New region          -> add its code to the unit's `reg` list + MA_REGIONS + MA_AREA_CHAINS
   - New asset type      -> add one line to MA_TYPES
   - Words / translation -> lang-ma.js
   ============================================================ */

/* ---------- UNITS ----------
   fam : area (base = square foot) | weight (base = gram) | count | money
   f   : how many base units in ONE of this unit
   n   : names by language (missing language -> English)
   reg : which region sets show it. gen=General, bd=Bangladesh, pk=Pakistan, in=India
   approx:true -> value differs from place to place; user is told to check/edit it  */
const MA_UNITS = [
  /* ---- area ---- */
  { id:'sqft',    fam:'area', f:1,          n:{en:'sq ft',   ur:'مربع فٹ',  bn:'বর্গফুট',   hi:'वर्ग फ़ुट'},  reg:['gen','bd','pk','in'] },
  { id:'sqyd',    fam:'area', f:9,          n:{en:'sq yd (gaj/gaz)', ur:'گز', bn:'গজ',    hi:'गज'},           reg:['gen','pk','in'] },
  { id:'sqm',     fam:'area', f:10.7639104, n:{en:'sq m',    ur:'مربع میٹر', bn:'বর্গমিটার', hi:'वर्ग मीटर'},   reg:['gen','bd','pk','in'] },
  { id:'acre',    fam:'area', f:43560,      n:{en:'Acre',    ur:'ایکڑ',     bn:'একর',      hi:'एकड़'},        reg:['gen','bd','pk','in'] },
  { id:'hectare', fam:'area', f:107639.104, n:{en:'Hectare', ur:'ہیکٹر',    bn:'হেক্টর',    hi:'हेक्टेयर'},    reg:['gen','in'] },
  { id:'shatak',  fam:'area', f:435.6,      n:{en:'Shatak / Decimal / Cent', ur:'شتک / ڈیسمل / سینٹ', bn:'শতক', hi:'डिसमिल / सेंट'}, reg:['bd','in'] },
  { id:'katha',   fam:'area', f:720,        n:{en:'Katha',   ur:'کٹھا',     bn:'কাঠা',     hi:'कट्ठा'},       reg:['bd','in'], approx:true },
  { id:'chhatak', fam:'area', f:45,         n:{en:'Chhatak', ur:'چھٹاک',    bn:'ছটাক',     hi:'छटाक'},        reg:['bd'], approx:true },
  { id:'bigha',   fam:'area', f:14400,      n:{en:'Bigha',   ur:'بیگھا',    bn:'বিঘা',     hi:'बीघा'},        reg:['bd','in'], approx:true },
  { id:'kani',    fam:'area', f:17280,      n:{en:'Kani (Chattogram/Noakhali/Sylhet)', ur:'کانی', bn:'কানি', hi:'कानी'}, reg:['bd'], approx:true },
  { id:'gonda',   fam:'area', f:864,        n:{en:'Gonda (1/20 kani)', ur:'گنڈہ', bn:'গণ্ডা', hi:'गंडा'}, reg:['bd'], approx:true },
  { id:'kora',    fam:'area', f:216,        n:{en:'Kora (1/4 gonda)', ur:'کوڑا', bn:'কড়া', hi:'कौड़ा'}, reg:['bd'], approx:true },
  { id:'kranti',  fam:'area', f:72,         n:{en:'Kranti (1/3 kora)', ur:'کرانتی', bn:'ক্রান্তি', hi:'क्रांति'}, reg:['bd'], approx:true },
  { id:'til',     fam:'area', f:3.6,        n:{en:'Til (1/20 kranti)', ur:'تل', bn:'তিল', hi:'तिल'}, reg:['bd'], approx:true },
  /* regional Bangladesh units: shown only when the chosen district profile (bd-land.js) defines them */
  { id:'pakhi',   fam:'area', f:26*435.6,    n:{en:'Pakhi',  ur:'پاکھی',  bn:'পাখি',  hi:'पाखी'},   reg:['bd'], approx:true, prof:true },
  { id:'doan',    fam:'area', f:24*435.6,    n:{en:'Doan',   ur:'دوان',   bn:'দোন',   hi:'दोन'},    reg:['bd'], approx:true, prof:true },
  { id:'poa',     fam:'area', f:6*435.6,     n:{en:'Poa',    ur:'پوا',    bn:'পোয়া',  hi:'पोआ'},    reg:['bd'], approx:true, prof:true },
  { id:'hal',     fam:'area', f:360*435.6,   n:{en:'Hal',    ur:'ہال',    bn:'হাল',   hi:'हाल'},    reg:['bd'], approx:true, prof:true },
  { id:'kedar',   fam:'area', f:30*435.6,    n:{en:'Kedar',  ur:'کیدار',  bn:'কেদার',  hi:'केदार'},  reg:['bd'], approx:true, prof:true },
  { id:'ara',     fam:'area', f:160*435.6,   n:{en:'Ara',    ur:'آرا',    bn:'আড়া',   hi:'आरा'},    reg:['bd'], approx:true, prof:true },
  { id:'butha',   fam:'area', f:50*435.6,    n:{en:'Butha',  ur:'بوتھا',  bn:'বুঠা',   hi:'बुथा'},   reg:['bd'], approx:true, prof:true },
  { id:'kati',    fam:'area', f:20*435.6,    n:{en:'Kati',   ur:'کاٹی',   bn:'কাটি',   hi:'काटी'},   reg:['bd'], approx:true, prof:true },
  { id:'gunta',   fam:'area', f:1089,       n:{en:'Gunta',   ur:'گنٹھا',    bn:'গুন্ঠা',    hi:'गुंठा'},       reg:['in'] },
  { id:'marla',   fam:'area', f:272.25,     n:{en:'Marla',   ur:'مرلہ',     bn:'মারলা',    hi:'मरला'},        reg:['pk','in'] },
  { id:'kanal',   fam:'area', f:5445,       n:{en:'Kanal',   ur:'کنال',     bn:'কানাল',    hi:'कनाल'},        reg:['pk','in'] },
  { id:'ghumaon', fam:'area', f:43560,      n:{en:'Ghumaon', ur:'گھماؤں',   bn:'ঘুমাও',    hi:'घुमाओं'},      reg:['pk'] },
  { id:'murabba', fam:'area', f:1089000,    n:{en:'Murabba', ur:'مربع',     bn:'মুরাব্বা',  hi:'मुरब्बा'},     reg:['pk'] },
  /* ---- weight (gold / silver / produce) ---- */
  { id:'g',       fam:'weight', f:1,        n:{en:'gram',    ur:'گرام',     bn:'গ্রাম',    hi:'ग्राम'},       reg:['gen','bd','pk','in'] },
  { id:'kg',      fam:'weight', f:1000,     n:{en:'kg',      ur:'کلو',      bn:'কেজি',     hi:'किलो'},        reg:['gen','bd','pk','in'] },
  { id:'tola',    fam:'weight', f:11.6638,  n:{en:'Tola',    ur:'تولہ',     bn:'ভরি/তোলা',  hi:'तोला'},        reg:['gen','bd','pk','in'] },
  { id:'masha',   fam:'weight', f:0.971983, n:{en:'Masha',   ur:'ماشہ',     bn:'আনা',      hi:'माशा'},        reg:['gen','bd','pk','in'] },
  { id:'ratti',   fam:'weight', f:0.121498, n:{en:'Ratti',   ur:'رتی',      bn:'রতি',      hi:'रत्ती'},       reg:['gen','bd','pk','in'] },
  { id:'ozt',     fam:'weight', f:31.1034768, n:{en:'troy oz', ur:'اونس',   bn:'আউন্স',    hi:'औंस'},         reg:['gen'] },
  { id:'mithqal', fam:'weight', f:4.25,     n:{en:'Mithqal', ur:'مثقال',    bn:'মিসকাল',   hi:'मिस्क़ाल'},    reg:['gen'] },
  { id:'seer',    fam:'weight', f:933.105,  n:{en:'Seer',    ur:'سیر',      bn:'সের',      hi:'सेर'},         reg:['bd','pk','in'], approx:true },
  { id:'maund',   fam:'weight', f:37324.2,  n:{en:'Maund (Mann)', ur:'من',  bn:'মণ',       hi:'मन'},          reg:['bd','pk','in'], approx:true },
  { id:'quintal', fam:'weight', f:100000,   n:{en:'Quintal', ur:'کوئنٹل',   bn:'কুইন্টাল',  hi:'क्विंटल'},     reg:['gen','in'] },
  { id:'tonne',   fam:'weight', f:1000000,  n:{en:'Tonne',   ur:'ٹن',       bn:'টন',       hi:'टन'},          reg:['gen'] },
  /* ---- count (indivisible things) ---- */
  { id:'piece',   fam:'count',  f:1,        n:{en:'piece / head', ur:'عدد', bn:'টি',        hi:'नग'},          reg:['gen','bd','pk','in'] },
  /* ---- money ---- */
  { id:'money',   fam:'money',  f:1,        n:{en:'amount',  ur:'رقم',      bn:'টাকা/অঙ্ক', hi:'रक़म'},         reg:['gen','bd','pk','in'] }
];

/* ---------- ASSET TYPES: which unit families each type may use ---------- */
const MA_TYPES = [
  { id:'land',      icon:'fa-mountain-sun',    fams:['area'],                       div:true  },
  { id:'building',  icon:'fa-house',           fams:['area','count'],               div:false },
  { id:'gold',      icon:'fa-ring',            fams:['weight'],                     div:true  },
  { id:'silver',    icon:'fa-coins',           fams:['weight'],                     div:true  },
  { id:'cash',      icon:'fa-money-bill-wave', fams:['money'],                      div:true  },
  { id:'livestock', icon:'fa-cow',             fams:['count'],                      div:false },
  { id:'produce',   icon:'fa-wheat-awn',       fams:['weight'],                     div:true  },
  { id:'other',     icon:'fa-box',             fams:['count','weight','area','money'], div:false }
];
const MA_REGIONS = ['gen','bd','pk','in'];

/* Land breakdown presets per region (largest unit first). First one is the default. */
const MA_AREA_CHAINS = {
  gen:[['acre','sqft'], ['hectare','sqm']],
  bd: [['bigha','katha','chhatak','sqft'], ['bigha','shatak'], ['kani','gonda','kora','shatak'], ['kani','shatak'], ['kati','kora','shatak'], ['ara','butha','katha','shatak'], ['pakhi','shatak'], ['hal','kedar','shatak'], ['doan','poa','shatak'], ['kani','gonda','kora','kranti','til'], ['kani','gonda','sqft'], ['katha','chhatak','sqft'], ['shatak','sqft'], ['acre','shatak']],
  pk: [['kanal','marla','sqft'], ['acre','kanal','marla'], ['murabba','acre','kanal']],
  in: [['bigha','katha','sqft'], ['acre','gunta','sqft'], ['acre','shatak'], ['kanal','marla']]
};
const MA_WEIGHT_CHAINS = { tola:['tola','masha','ratti'], masha:['tola','masha','ratti'], ratti:['tola','masha','ratti'], kg:['kg','g'], g:['g'], mithqal:['mithqal'], ozt:['ozt'] };

/* ---------- STATE ---------- */
const MA = { mode:'value', region:'gen', chainIdx:0, rows:[], nextId:1, store:{ custom:[], over:{} } };
const MA_KEY = 'qasmi_ma_store';
function maLoad(){ try{ const s = JSON.parse(localStorage.getItem(MA_KEY) || 'null'); if(s){ MA.store.custom = s.custom || []; MA.store.over = s.over || {}; if(MA_REGIONS.includes(s.region)) MA.region = s.region; } }catch(e){} }
function maSave(){ try{ localStorage.setItem(MA_KEY, JSON.stringify({ custom:MA.store.custom, over:MA.store.over, region:MA.region })); }catch(e){} }

/* ---------- unit helpers ---------- */
function maLang(){ return (document.getElementById('htmlRoot') && document.getElementById('htmlRoot').lang) || 'en'; }
function maAllUnits(){
  const po = MA.bdOver || {};   // district profile values (bd-land.js); the user's own edits still win
  const base = MA_UNITS.map(u => Object.assign({}, u, { f: (MA.store.over[u.id] > 0) ? MA.store.over[u.id] : (po[u.id] > 0 ? po[u.id] : u.f), orig:(po[u.id] > 0 ? po[u.id] : u.f) }));
  const custom = MA.store.custom.map(c => ({ id:c.id, fam:'area', f:c.f, n:{en:c.name}, reg:['gen','bd','pk','in'], custom:true, orig:c.f }));
  return base.concat(custom);
}
function maUnit(id){ return maAllUnits().find(u => u.id === id); }
function maUnitName(u){ return (u.n[maLang()] || u.n.en); }
function maVisible(u){ return u.custom || (u.reg.includes(MA.region) && (!u.prof || (MA.bdOver && u.id in MA.bdOver))); }
function maUnitsFor(fams){ return maAllUnits().filter(u => fams.includes(u.fam) && maVisible(u)); }

/* ---------- number helpers ---------- */
function maNum(x, d){ d = (d === undefined) ? 4 : d; return parseFloat(Number(x).toFixed(d)).toLocaleString(undefined, { maximumFractionDigits:d }); }
function maFrac(x){            // 0.125 -> "1/8" (denominators up to 5000), else ""
  if(x <= 0) return '';
  if(Math.abs(x-1) < 1e-9) return '1';
  let h1=1,h0=0,k1=0,k0=1,b=x;
  for(let i=0;i<20;i++){
    const a = Math.floor(b), h2=a*h1+h0, k2=a*k1+k0;
    h0=h1; h1=h2; k0=k1; k1=k2;
    if(k1 > 5000) return '';
    if(Math.abs(x - h1/k1) < 1e-9) return h1 + '/' + k1;
    if(b - a < 1e-12) break;
    b = 1/(b - a);
  }
  return '';
}
function maChainText(base, ids){      // 3.4375 acre -> "3 acre 19 shatak ..." using the chosen chain
  const units = ids.map(maUnit).filter(Boolean);
  if(units.length < 2) return '';
  let rem = base, parts = [];
  for(let i=0;i<units.length;i++){
    const u = units[i];
    if(i < units.length-1){
      const q = Math.floor(rem/u.f + 1e-9);
      if(q > 0){ parts.push(maNum(q,0) + ' ' + maUnitName(u)); rem -= q*u.f; }
    } else {
      const v = rem/u.f;
      if(v > 0.005) parts.push(maNum(v,2) + ' ' + maUnitName(u));
    }
  }
  return parts.join(' ');
}
function maWeightChain(unitId){ return MA_WEIGHT_CHAINS[unitId] || null; }

/* ---------- UI ---------- */
function maT(k){ return T('ma_' + k); }
function maOpt(v, label, sel){ return `<option value="${v}"${sel?' selected':''}>${label}</option>`; }

function maBuild(){
  const bar = document.getElementById('maModeBar'), box = document.getElementById('maAssetsBox');
  if(!bar || !box) return;
  maLoad();
  bar.innerHTML = `
    <div class="grid grid-cols-2 gap-1 bg-[var(--navy-card)] p-1 rounded-lg border border-white/10 text-[11px] font-bold">
      <button type="button" id="maTabValue" class="py-2 rounded-md" data-i18n="ma_mode_value">By value (money)</button>
      <button type="button" id="maTabAssets" class="py-2 rounded-md" data-i18n="ma_mode_assets">By assets (in kind)</button>
    </div>`;
  box.innerHTML = `
    <p class="text-[10px] text-[var(--ink-dim)] leading-relaxed" data-i18n="ma_hint"></p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div><label class="block text-[10px] text-[var(--gold)] mb-1" data-i18n="ma_region"></label>
        <select id="maRegion" class="w-full bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20"></select></div>
      <div><label class="block text-[10px] text-[var(--gold)] mb-1" data-i18n="ma_chain"></label>
        <select id="maChain" class="w-full bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20"></select></div>
    </div>
    <div id="maBdBox" class="hidden bg-[var(--navy-card)] border border-white/10 rounded-lg p-2"></div>
    <div id="maRows" class="space-y-2"></div>
    <button type="button" id="maAdd" class="w-full border border-dashed border-[var(--gold)]/60 text-[var(--gold)] text-xs font-bold py-2 rounded hover:bg-[var(--gold)]/10">
      <i class="fa-solid fa-plus"></i> <span data-i18n="ma_add">Add asset</span></button>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
      <div><label class="block text-[10px] text-[var(--gold)] mb-1" data-i18n="ma_debts"></label>
        <input type="number" min="0" id="maDebts" placeholder="0" class="w-full bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20"></div>
      <div><label class="block text-[10px] text-[var(--gold)] mb-1" data-i18n="ma_bequest"></label>
        <input type="number" min="0" max="33.33" step="0.01" id="maBequest" placeholder="0" class="w-full bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20"></div>
    </div>
    <details class="bg-[var(--navy-card)] rounded border border-white/10 p-2">
      <summary class="cursor-pointer text-[11px] font-bold text-[var(--gold)]" data-i18n="ma_units_title"></summary>
      <p class="text-[10px] text-[var(--ink-dim)] my-2 leading-relaxed" data-i18n="ma_units_note"></p>
      <div id="maUnitTable" class="space-y-1"></div>
      <div class="grid grid-cols-[1fr_5rem_auto] gap-1 mt-2">
        <input id="maCuName" data-i18n-placeholder="ma_unit_name_ph" class="bg-[var(--navy-soft)] text-xs text-white p-1.5 rounded border border-white/20 min-w-0">
        <input id="maCuF" type="number" min="0" step="any" placeholder="sq ft" class="bg-[var(--navy-soft)] text-xs text-white p-1.5 rounded border border-white/20 min-w-0">
        <button type="button" id="maCuAdd" class="bg-[var(--gold)] text-[#0F172A] text-xs font-bold px-3 rounded" data-i18n="ma_add_unit">Add unit</button>
      </div>
    </details>`;

  document.getElementById('maTabValue').onclick  = () => maSetMode('value');
  document.getElementById('maTabAssets').onclick = () => maSetMode('assets');
  document.getElementById('maAdd').onclick = () => { maAddRow(); };
  document.getElementById('maRegion').onchange = e => { MA.region = e.target.value; MA.chainIdx = 0; maSave(); maRefreshAll(); };
  document.getElementById('maChain').onchange  = e => { MA.chainIdx = parseInt(e.target.value) || 0; };
  document.getElementById('maCuAdd').onclick = maAddCustomUnit;
  maRefreshAll();
  maAddRow();                       // one empty row to start
  maSetMode('value');
}

function maSetMode(m){
  MA.mode = m;
  const v = document.getElementById('maValueBox'), a = document.getElementById('maAssetsBox');
  if(v) v.classList.toggle('hidden', m !== 'value');
  if(a) a.classList.toggle('hidden', m !== 'assets');
  const on = 'bg-[var(--gold)] text-[#0F172A]', off = 'text-[var(--ink-dim)]';
  [['maTabValue','value'],['maTabAssets','assets']].forEach(([id,mode]) => {
    const b = document.getElementById(id); if(!b) return;
    b.className = 'py-2 rounded-md ' + (m === mode ? on : off);
  });
  const r = document.getElementById('mrResult'); if(r) r.classList.add('hidden');
}

function maRefreshAll(){
  try{ if(typeof bdOnRefresh === 'function') bdOnRefresh(); }catch(e){}   // Bangladesh district profile (sets MA.bdOver first)
  // region + chain selects
  const rs = document.getElementById('maRegion');
  rs.innerHTML = MA_REGIONS.map(r => maOpt(r, maT('r_' + r), r === MA.region)).join('');
  const ch = document.getElementById('maChain');
  ch.innerHTML = (MA_AREA_CHAINS[MA.region] || []).map((c,i) => maOpt(i, c.map(id => maUnitName(maUnit(id))).join(' → '), i === MA.chainIdx)).join('');
  // rows: re-fill unit lists, keep chosen values where still valid
  MA.rows.forEach(id => maFillUnits(id));
  maDrawUnitTable();
}

function maAddRow(){
  const id = MA.nextId++; MA.rows.push(id);
  const wrap = document.getElementById('maRows');
  const d = document.createElement('div');
  d.id = 'maRow' + id;
  d.className = 'bg-[var(--navy-card)] border border-white/10 rounded-lg p-2 grid grid-cols-2 sm:grid-cols-[8rem_1fr_6rem_9rem_auto] gap-1.5 items-center';
  d.innerHTML = `
    <select id="maType${id}" class="bg-[var(--navy-soft)] text-xs text-white p-1.5 rounded border border-white/20 min-w-0">
      ${MA_TYPES.map(t => `<option value="${t.id}">${maT('t_' + t.id)}</option>`).join('')}</select>
    <input id="maName${id}" data-i18n-placeholder="ma_name_ph" class="bg-[var(--navy-soft)] text-xs text-white p-1.5 rounded border border-white/20 min-w-0">
    <input id="maQty${id}" type="number" min="0" step="any" data-i18n-placeholder="ma_qty" class="bg-[var(--navy-soft)] text-xs text-white p-1.5 rounded border border-white/20 min-w-0">
    <select id="maUnit${id}" class="bg-[var(--navy-soft)] text-xs text-white p-1.5 rounded border border-white/20 min-w-0"></select>
    <button type="button" aria-label="Remove" onclick="maRemoveRow(${id})" class="text-red-400 hover:text-red-300 text-sm px-2 col-span-2 sm:col-span-1 justify-self-end"><i class="fa-solid fa-trash"></i></button>`;
  wrap.appendChild(d);
  document.getElementById('maType' + id).onchange = () => maFillUnits(id);
  maFillUnits(id);
  d.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = T(el.getAttribute('data-i18n-placeholder')); });
}
function maRemoveRow(id){
  MA.rows = MA.rows.filter(r => r !== id);
  const el = document.getElementById('maRow' + id); if(el) el.remove();
  if(MA.rows.length === 0) maAddRow();
}
function maFillUnits(id){
  const typeSel = document.getElementById('maType' + id), unitSel = document.getElementById('maUnit' + id);
  if(!typeSel || !unitSel) return;
  const t = MA_TYPES.find(x => x.id === typeSel.value);
  const prev = unitSel.value;
  const list = maUnitsFor(t.fams);
  unitSel.innerHTML = list.map(u => maOpt(u.id, maUnitName(u), u.id === prev)).join('');
  if(!list.some(u => u.id === prev)){
    const pref = { land:MA.region==='bd'?'shatak':MA.region==='pk'?'marla':MA.region==='in'?'bigha':'acre', gold:'tola', silver:'tola', produce:'kg', cash:'money', livestock:'piece', building:'piece' }[t.id];
    if(pref && list.some(u => u.id === pref)) unitSel.value = pref;
  }
}

/* ---------- unit value editor ---------- */
function maDrawUnitTable(){
  const t = document.getElementById('maUnitTable'); if(!t) return;
  const rows = maAllUnits().filter(u => (u.fam === 'area' || u.fam === 'weight') && maVisible(u));
  t.innerHTML = rows.map(u => `
    <div class="grid grid-cols-[1fr_6rem_auto] gap-1 items-center text-[11px]">
      <span class="truncate">1 ${maUnitName(u)} ${u.approx ? '<span class="text-amber-300" title="' + maT('approx') + '">≈</span>' : ''}<span class="text-[var(--ink-dim)]"> = ${u.fam === 'area' ? maT('sqft_eq') : maT('gram_eq')}…</span></span>
      <input type="number" min="0" step="any" value="${parseFloat(u.f.toFixed(6))}" data-unit="${u.id}" class="maUF bg-[var(--navy-soft)] text-xs text-white p-1 rounded border border-white/20 min-w-0">
      ${u.custom ? `<button type="button" data-del="${u.id}" class="maUDel text-red-400 px-1"><i class="fa-solid fa-xmark"></i></button>`
                 : `<button type="button" data-reset="${u.id}" class="maUReset text-[var(--ink-dim)] text-[10px] px-1" title="${maT('reset')}"><i class="fa-solid fa-rotate-left"></i></button>`}
    </div>`).join('');
  t.querySelectorAll('.maUF').forEach(inp => inp.onchange = () => {
    const v = parseFloat(inp.value); const id = inp.dataset.unit;
    const c = MA.store.custom.find(x => x.id === id);
    if(c){ if(v > 0) c.f = v; } else { if(v > 0) MA.store.over[id] = v; else delete MA.store.over[id]; }
    maSave();
  });
  t.querySelectorAll('.maUReset').forEach(b => b.onclick = () => { delete MA.store.over[b.dataset.reset]; maSave(); maDrawUnitTable(); });
  t.querySelectorAll('.maUDel').forEach(b => b.onclick = () => { MA.store.custom = MA.store.custom.filter(c => c.id !== b.dataset.del); maSave(); maRefreshAll(); });
}
function maAddCustomUnit(){
  const name = document.getElementById('maCuName').value.trim();
  const f = parseFloat(document.getElementById('maCuF').value);
  if(!name || !(f > 0)) return;
  MA.store.custom.push({ id:'cu' + Date.now(), name, f });
  document.getElementById('maCuName').value = ''; document.getElementById('maCuF').value = '';
  maSave(); maRefreshAll();
}

/* ---------- CALCULATION + RESULT ---------- */
function maCollect(){
  const out = [];
  MA.rows.forEach(id => {
    const type = document.getElementById('maType' + id).value;
    const qty = parseFloat(document.getElementById('maQty' + id).value);
    const unit = maUnit(document.getElementById('maUnit' + id).value);
    if(!(qty > 0) || !unit) return;
    out.push({ type, name:document.getElementById('maName' + id).value.trim(), qty, unit, base:qty * unit.f });
  });
  return out;
}
/* how many persons share a group line (wives -> n wives, sons -> n sons ...) */
function maGroupCount(key, input){
  if(/^(agn|dar)_/.test(key)) return input[key.slice(4)] || 1;
  if(key === 'wives') return input.wives || 1;
  if(key === 'sons') return input.sons || 1;
  if(key.startsWith('daughters')) return input.daughters || 1;
  if(key === 'ssons') return input.sSons || 1;
  if(key.startsWith('sdaughters')) return input.sDaughters || 1;
  if(key === 'fbrothers') return input.fBrothers || 1;
  if(key.startsWith('fsisters')) return input.fSisters || 1;
  if(key === 'pbrothers') return input.pBrothers || 1;
  if(key.startsWith('psisters')) return input.pSisters || 1;
  if(key === 'msiblings_fixed') return input.mSiblings || 1;
  return 1;
}
function maAmountHtml(base, a){
  // base is in base units of the asset's family. Show in the entered unit + breakdown chain.
  const u = a.unit; const typ = MA_TYPES.find(t => t.id === a.type);
  let main = maNum(base / u.f, u.fam === 'money' ? 2 : 4);
  if(u.fam === 'money') return `<strong>${main}</strong>`;
  let html = `<strong>${main}</strong> ${maUnitName(u)}`;
  let chain = '';
  if(u.fam === 'area'){ const c = (MA_AREA_CHAINS[MA.region] || MA_AREA_CHAINS.gen)[MA.chainIdx] || MA_AREA_CHAINS.gen[0]; chain = maChainText(base, c); }
  else if(u.fam === 'weight'){ const c = maWeightChain(u.id); if(c) chain = maChainText(base, c); }
  if(chain && chain !== html.replace(/<[^>]+>/g,'')) html += ` <span class="text-[var(--gold-bright)]">= ${chain}</span>`;
  return html;
}

function maRender(shares, input){
  const assets = maCollect();
  if(assets.length === 0) return maT('e_assets');
  let notes = [];

  // 1) debts + funeral costs are paid from cash
  const debts = parseFloat(document.getElementById('maDebts').value) || 0;
  if(debts > 0){
    const cash = assets.filter(a => a.type === 'cash');
    const totalCash = cash.reduce((s,a) => s + a.base, 0);
    if(debts <= totalCash){ const k = (totalCash - debts) / totalCash; cash.forEach(a => a.base *= k); }
    else { cash.forEach(a => a.base = 0); notes.push(maT('debts_over')); }
  }
  // 2) bequest (wasiyyat), at most one third, taken equally from every asset
  let bq = parseFloat(document.getElementById('maBequest').value) || 0;
  if(bq > 33.33){ bq = 33.33; notes.push(maT('bq_cap')); }
  const bqFrac = bq / 100;
  const bequestBase = assets.map(a => a.base * bqFrac);
  assets.forEach(a => a.base *= (1 - bqFrac));

  const iconOf = t => (MA_TYPES.find(x => x.id === t) || {}).icon || 'fa-box';
  const lineFor = (a, frac, nPersons) => {
    const typ = MA_TYPES.find(t => t.id === a.type);
    const grp = frac * a.base;
    const label = `<i class="fa-solid ${iconOf(a.type)} text-[var(--gold)] w-4"></i> ${maT('t_' + a.type)}${a.name ? ' (' + a.name.replace(/</g,'&lt;') + ')' : ''}`;
    let s = `<div class="py-0.5">${label}: `;
    if(nPersons > 1) s += `${maT('group')} ${maAmountHtml(grp, a)} · ${maT('each')} (${nPersons}) ${maAmountHtml(grp / nPersons, a)}`;
    else s += maAmountHtml(grp, a);
    if(!typ.div) s += `<div class="text-[10px] text-amber-300 pl-5">${maT('indiv')}</div>`;
    return s + '</div>';
  };

  let html = '';
  if(notes.length) html += notes.map(n => `<div class="text-amber-300 text-[11px] mb-1"><i class="fa-solid fa-triangle-exclamation"></i> ${n}</div>`).join('');
  shares.forEach(([key, frac]) => {
    const n = maGroupCount(key, input);
    const fr = maFrac(frac);
    html += `<div class="border border-white/10 rounded-lg p-2 mb-2 bg-[var(--navy-soft)]">
      <div class="font-bold text-white text-[12px]">${mrLabel(key)}${n > 1 ? ' × ' + n : ''}</div>
      <div class="text-[10px] text-[var(--ink-dim)] mb-1">${maT('share')}: ${fr ? '<strong>' + fr + '</strong> · ' : ''}${(frac*100).toFixed(2)}%</div>
      ${assets.map(a => lineFor(a, frac, n)).join('')}
    </div>`;
  });
  if(bq > 0){
    html += `<div class="border border-amber-300/40 rounded-lg p-2 mb-2"><div class="font-bold text-amber-300 text-[12px]">${maT('bq_line')} — ${maNum(bq,2)}%</div>
      ${assets.map((a,i) => `<div class="py-0.5"><i class="fa-solid ${iconOf(a.type)} w-4"></i> ${maT('t_' + a.type)}: ${maAmountHtml(bequestBase[i], a)}</div>`).join('')}</div>`;
  }
  return html;
}

/* called by setLanguage() so unit names / labels follow the language */
function maOnLang(){
  if(!document.getElementById('maRegion')) return;
  const keep = {}; MA.rows.forEach(id => { const u = document.getElementById('maUnit' + id); if(u) keep[id] = u.value; });
  maRefreshAll();
  MA.rows.forEach(id => { const u = document.getElementById('maUnit' + id); if(u && keep[id]) u.value = keep[id]; });
  MA.rows.forEach(id => { const t = document.getElementById('maType' + id); if(t){ const v = t.value; t.innerHTML = MA_TYPES.map(x => `<option value="${x.id}">${maT('t_' + x.id)}</option>`).join(''); t.value = v; } });
}

document.addEventListener('DOMContentLoaded', () => {
  try{ maBuild(); }catch(e){ console.error('Mirath assets init failed:', e); }
});
