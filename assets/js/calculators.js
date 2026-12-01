/* ============================================================
   assets/js/calculators.js
   Zakat + Mirath (inheritance) engine + Currency converter
   Depends on: lang.js (T), lang-mirath.js (mrLabel). In-kind mode lives in mirath-assets.js
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= ZAKAT CALCULATOR (real Nisab-based logic) ================= */
function calculateZakat(){
  const cash = parseFloat(document.getElementById('zCash').value) || 0;
  const business = parseFloat(document.getElementById('zBusiness').value) || 0;
  const goldGrams = parseFloat(document.getElementById('zGoldGrams').value) || 0;
  const goldPrice = parseFloat(document.getElementById('zGoldPrice').value) || 0;
  const silverGrams = parseFloat(document.getElementById('zSilverGrams').value) || 0;
  const silverPrice = parseFloat(document.getElementById('zSilverPrice').value) || 0;
  const debts = parseFloat(document.getElementById('zDebts').value) || 0;

  const goldValue = goldGrams * goldPrice;
  const silverValue = silverGrams * silverPrice;
  const totalWealth = cash + business + goldValue + silverValue - debts;

  const NISAB_SILVER_GRAMS = 612.36;
  const resultDiv = document.getElementById('zakatResult');
  resultDiv.classList.remove('hidden');

  if(totalWealth <= 0){
    resultDiv.innerHTML = T('zakat_wealth_zero');
    return;
  }
  if(silverPrice <= 0){
    resultDiv.innerHTML = `Total: <strong>${totalWealth.toLocaleString()}</strong><br>${T('zakat_enter_silver')}`;
    return;
  }
  const nisabValue = NISAB_SILVER_GRAMS * silverPrice;
  if(totalWealth >= nisabValue){
    const zakat = totalWealth * 0.025;
    resultDiv.innerHTML = `${T('zakat_due_label')}<br>Total: ${totalWealth.toLocaleString()} · Nisab: ${nisabValue.toLocaleString()}<br><strong>${zakat.toLocaleString()}</strong>`;
  } else {
    resultDiv.innerHTML = `${T('zakat_not_due')} (${totalWealth.toLocaleString()} / ${nisabValue.toLocaleString()})`;
  }
}

/* ================= INHERITANCE / MIRATH CALCULATOR (core case: spouse + parents + children) =================
   Scope: covers the most common scenario per classical Fara'idh. Siblings,
   grandparents, multiple/unusual heir combinations are NOT modeled — the UI
   note tells the user to consult a Mufti for those. */
/* ================= COMPREHENSIVE MIRATH ENGINE (validated against 8 classical Hanafi test cases) ================= */
const MR_HEIRS = [
  { key:'husband', type:'toggle' },
  { key:'wives', type:'count', max:4 },
  { key:'sons', type:'count' },
  { key:'daughters', type:'count' },
  { key:'sSons', type:'count' },
  { key:'sDaughters', type:'count' },
  { key:'father', type:'toggle' },
  { key:'mother', type:'toggle' },
  { key:'dada', type:'toggle' },
  { key:'dadi', type:'toggle' },
  { key:'nani', type:'toggle' },
  { key:'fBrothers', type:'count' },
  { key:'fSisters', type:'count' },
  { key:'pBrothers', type:'count' },
  { key:'pSisters', type:'count' },
  { key:'mSiblings', type:'count' },
  /* distant relatives (shown in a collapsible block): agnates first, then dhawil-arham */
  { key:'fbSon', type:'count', far:true },     { key:'pbSon', type:'count', far:true },
  { key:'fUncle', type:'count', far:true },    { key:'pUncle', type:'count', far:true },
  { key:'fUncleSon', type:'count', far:true }, { key:'pUncleSon', type:'count', far:true },
  { key:'dSon', type:'count', far:true },      { key:'dDaughter', type:'count', far:true },
  { key:'nana', type:'toggle', far:true },
  { key:'sisSon', type:'count', far:true },    { key:'sisDaughter', type:'count', far:true },
  { key:'broDaughter', type:'count', far:true },
  { key:'khala', type:'count', far:true },     { key:'mamu', type:'count', far:true },     { key:'phupi', type:'count', far:true }
];
const MR_AGN = ['fbSon','pbSon','fUncle','pUncle','fUncleSon','pUncleSon'];   // distant agnates, strongest first
let MR_LAST_NOTES = [];                                                        // notes raised by the last engine run

const MR_KEYMAP = { sSons:'ssons', sDaughters:'sdaughters', fBrothers:'fbro', fSisters:'fsis', pBrothers:'pbro', pSisters:'psis', mSiblings:'msib' };
function MRK(k){ return MR_KEYMAP[k] || k; }

function mrHeirName(h){ return h.far ? T('ma_h_'+h.key) : T('mr_'+MRK(h.key)); }
function buildMirathHeirGrid(){
  const grid = document.getElementById('mrHeirGrid');
  if(!grid) return;
  const cell = h => {
    if(h.type === 'toggle'){
      return `<label class="flex items-center justify-between gap-2 bg-[var(--navy-card)] border border-white/15 rounded-lg px-3 py-2.5 cursor-pointer">
        <span class="text-[var(--ink-dim)]" ${h.far?`data-i18n="ma_h_${h.key}"`:`data-i18n="mr_${MRK(h.key)}"`}>${mrHeirName(h)}</span>
        <input type="checkbox" id="mr_${h.key}" class="accent-[var(--gold)] w-4 h-4">
      </label>`;
    }
    return `<div class="flex items-center justify-between gap-2 bg-[var(--navy-card)] border border-white/15 rounded-lg px-3 py-2">
      <span class="text-[var(--ink-dim)]" ${h.far?`data-i18n="ma_h_${h.key}"`:`data-i18n="mr_${MRK(h.key)}"`}>${mrHeirName(h)}</span>
      <div class="flex items-center gap-1.5">
        <button type="button" onclick="mrStep('${h.key}',-1)" class="w-6 h-6 rounded-full bg-[var(--navy-soft)] border border-white/20 hover:border-[var(--gold)] text-xs">−</button>
        <input type="number" id="mr_${h.key}" value="0" min="0" ${h.max?`max="${h.max}"`:''} class="w-10 text-center bg-transparent text-white text-xs outline-none">
        <button type="button" onclick="mrStep('${h.key}',1)" class="w-6 h-6 rounded-full bg-[var(--navy-soft)] border border-white/20 hover:border-[var(--gold)] text-xs">+</button>
      </div>
    </div>`;
  };
  const near = MR_HEIRS.filter(h => !h.far).map(cell).join('');
  const far  = MR_HEIRS.filter(h => h.far).map(cell).join('');
  grid.innerHTML = near + `<details class="col-span-full"><summary class="cursor-pointer text-[var(--gold)] text-xs py-1" data-i18n="ma_far_t">${T('ma_far_t')}</summary>
    <div class="text-[11px] text-[var(--ink-dim)] mb-2" data-i18n="ma_far_d">${T('ma_far_d')}</div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">${far}</div></details>`;
}

function mrStep(key, dir){
  const input = document.getElementById('mr_'+key);
  const max = input.getAttribute('max');
  let val = (parseInt(input.value)||0) + dir;
  val = Math.max(0, val);
  if(max) val = Math.min(parseInt(max), val);
  input.value = val;
}

function calcMirathEngine(input){
  const {
    husband, wives, sons, daughters, sSons, sDaughters,
    father, mother, dada, dadi, nani,
    fBrothers, fSisters, pBrothers, pSisters, mSiblings
  } = input;

  MR_LAST_NOTES = [];
  const far = {}; MR_HEIRS.forEach(h => { if(h.far) far[h.key] = (typeof input[h.key]==='number') ? input[h.key] : (input[h.key] ? 1 : 0); });
  const hasChildren = sons>0 || daughters>0;
  const hasGrandkids = !hasChildren && (sSons>0 || sDaughters>0);
  const hasMaleDescendantAsaba = sons>0 || sSons>0;   // a son's son (even beside daughters) is a male-line asaba and blocks siblings
  const hasAnyDescendant = hasChildren || hasGrandkids;

  const effFather = father;
  const effDada = dada && !father;
  const effMother = mother;
  const effDadi = dadi && !mother && !father;   // father also excludes the paternal grandmother
  const effNani = nani && !mother;

  const siblingsExcluded = father || dada || hasMaleDescendantAsaba;
  let effFBrothers = siblingsExcluded ? 0 : fBrothers;
  let effFSisters  = siblingsExcluded ? 0 : fSisters;
  let effPBrothers = siblingsExcluded ? 0 : pBrothers;
  let effPSisters  = siblingsExcluded ? 0 : pSisters;
  let effMSiblings = siblingsExcluded ? 0 : mSiblings;

  const daughterLineEarly = (daughters>0) || (sDaughters>0 && sSons===0 && !hasChildren) || (daughters===1 && sDaughters>0);
  if(effFBrothers > 0){ effPBrothers = 0; effPSisters = 0; }
  else if(daughterLineEarly && effFSisters > 0){ effPBrothers = 0; effPSisters = 0; }   // full sister as Asaba ma'a al-Ghayr outranks paternal siblings
  else if(effFSisters >= 2 && effPBrothers === 0){ effPSisters = 0; }

  const shares = [];

  let spouseFrac = 0;
  if(husband){ spouseFrac = hasAnyDescendant ? 1/4 : 1/2; shares.push(['husband', spouseFrac]); }
  else if(wives > 0){ spouseFrac = hasAnyDescendant ? 1/8 : 1/4; shares.push(['wives', spouseFrac]); }

  if(effMother){
    const siblingsPresentForHajb = (fBrothers+fSisters+pBrothers+pSisters+mSiblings) >= 2;
    let motherFrac;
    if(hasAnyDescendant || siblingsPresentForHajb) motherFrac = 1/6;
    else if(father && spouseFrac>0) motherFrac = (1 - spouseFrac) / 3;
    else motherFrac = 1/3;
    shares.push(['mother', motherFrac]);
  }

  if(effFather && hasAnyDescendant) shares.push(['father_fixed', 1/6]);
  if(effDada && hasAnyDescendant) shares.push(['dada_fixed', 1/6]);

  if(effDadi && effNani){ shares.push(['dadi', 1/12]); shares.push(['nani', 1/12]); }
  else if(effDadi){ shares.push(['dadi', 1/6]); }
  else if(effNani){ shares.push(['nani', 1/6]); }

  if(daughters>0 && sons===0){
    shares.push(['daughters_fixed', daughters===1 ? 1/2 : 2/3]);
  }

  if(!hasChildren && sDaughters>0 && sSons===0){
    shares.push(['sdaughters_fixed', sDaughters===1 ? 1/2 : 2/3]);
  } else if(sons===0 && daughters===1 && sDaughters>0 && sSons===0){
    shares.push(['sdaughters_takmila', 1/6]);
  }

  // Full sister(s) with no full brother and no daughter-line: fixed 1/2 (one) or 2/3 (two+).
  // (Done here so a paternal brother can still take the remainder after them.)
  if(!daughterLineEarly && effFBrothers===0 && effFSisters>0){
    shares.push(['fsisters_fixed', effFSisters===1 ? 1/2 : 2/3]);
  }

  let totalFixedSoFar = shares.reduce((a,[,f])=>a+f, 0);
  let remaining = Math.max(0, 1 - totalFixedSoFar);   // never negative ('Awl case)

  const daughterLinePresent = (daughters>0) || (sDaughters>0 && sSons===0 && !hasChildren) || (daughters===1 && sDaughters>0);
  const asabaShares = [];
  let residueClaimed = false;

  if(sons>0){
    const parts = sons*2 + daughters;
    asabaShares.push(['sons', remaining*(sons*2/parts)]);
    if(daughters>0) asabaShares.push(['daughters_asaba', remaining*(daughters/parts)]);
    residueClaimed = true;
  } else if(sSons>0){          // son's son takes the residue after daughters' fixed share
    const parts = sSons*2 + sDaughters;
    asabaShares.push(['ssons', remaining*(sSons*2/parts)]);
    if(sDaughters>0) asabaShares.push(['sdaughters_asaba', remaining*(sDaughters/parts)]);
    residueClaimed = true;
  } else if(effFather){          // father: 1/6 + remainder when only female descendants, all remainder when none
    asabaShares.push(['father_residue', remaining]); residueClaimed = true;
  } else if(effDada){            // grandfather: same rule as father
    asabaShares.push(['dada_residue', remaining]); residueClaimed = true;
  } else if(effFBrothers>0){
    const parts = effFBrothers*2 + effFSisters;
    asabaShares.push(['fbrothers', remaining*(effFBrothers*2/parts)]);
    if(effFSisters>0) asabaShares.push(['fsisters_asaba', remaining*(effFSisters/parts)]);
    residueClaimed = true;
  } else if(effPBrothers>0){
    const parts = effPBrothers*2 + effPSisters;
    asabaShares.push(['pbrothers', remaining*(effPBrothers*2/parts)]);
    if(effPSisters>0) asabaShares.push(['psisters_asaba', remaining*(effPSisters/parts)]);
    residueClaimed = true;
  } else if(daughterLinePresent && effFSisters>0 && effFBrothers===0){
    asabaShares.push(['fsisters_maal_ghayr', remaining]); residueClaimed = true;
  } else if(daughterLinePresent && effFSisters===0 && effPSisters>0 && effPBrothers===0){
    asabaShares.push(['psisters_maal_ghayr', remaining]); residueClaimed = true;
  } else if(!daughterLinePresent && effFSisters===0 && effPSisters>0 && effPBrothers===0){
    shares.push(['psisters_fixed', effPSisters===1 ? 1/2 : 2/3]);
  }

  if(effFSisters===1 && effFBrothers===0 && effPBrothers===0 && effPSisters>0 && !daughterLinePresent){
    shares.push(['psisters_takmila', 1/6]);
  }

  if(effMSiblings>0 && !hasAnyDescendant && !father && !dada){
    shares.push(['msiblings_fixed', effMSiblings===1 ? 1/6 : 1/3]);
  }

  shares.push(...asabaShares);
  let total = shares.reduce((a,[,f])=>a+f, 0);

  // Distant agnates (asaba): only when no nearer asaba took the residue, and no son / son's son / father / grandfather exists.
  if(asabaShares.length === 0 && total < 1 - 1e-9 && !(father || dada || sons>0 || sSons>0)){
    const k = MR_AGN.find(x => far[x] > 0);
    if(k){ shares.push(['agn_' + k, 1 - total]); total = 1; }
  }

  // Dhawil-arham (Hanafi, ahl al-qarabah): only if there is no fixed-share heir (except a spouse) and no asaba at all.
  const nonSpouseNow = shares.filter(([l]) => l!=='husband' && l!=='wives');
  if(nonSpouseNow.length === 0){
    const rest = 1 - total;
    const g = k => far[k] || 0;
    let out = null;
    if(g('dSon') || g('dDaughter')){                       // class 1: daughters' children
      const p = g('dSon')*2 + g('dDaughter');
      out = [['dSon', g('dSon')*2/p], ['dDaughter', g('dDaughter')/p]];
    } else if(g('nana')){                                  // class 2: maternal grandfather
      out = [['nana', 1]];
    } else if(g('sisSon') || g('sisDaughter') || g('broDaughter')){   // class 3: children of siblings
      const w = { sisSon: g('sisSon')*2, sisDaughter: g('sisDaughter'), broDaughter: g('broDaughter') };
      const p = w.sisSon + w.sisDaughter + w.broDaughter;
      out = Object.keys(w).map(k => [k, w[k]/p]);
      if(Object.values(w).filter(x => x>0).length > 1) MR_LAST_NOTES.push('n_mix');
    } else if(g('khala') || g('mamu') || g('phupi')){      // class 4: aunts and uncles (father's side 2/3, mother's side 1/3)
      const pat = g('phupi'), mat = g('mamu')*2 + g('khala');
      const sidePat = (pat && mat) ? 2/3 : (pat ? 1 : 0), sideMat = (pat && mat) ? 1/3 : (mat ? 1 : 0);
      out = [['phupi', pat ? sidePat : 0], ['mamu', mat ? sideMat*g('mamu')*2/mat : 0], ['khala', mat ? sideMat*g('khala')/mat : 0]];
    }
    if(out){
      out.forEach(([k,f]) => { if(f > 1e-12) shares.push(['dar_' + k, rest*f]); });
      total = shares.reduce((a,[,f])=>a+f, 0);
      MR_LAST_NOTES.push('n_dar');
    }
  }

  if(total > 1.0000001){
    const factor = 1/total;
    for(let i=0;i<shares.length;i++) shares[i][1] *= factor;
    total = 1;
  }

  const leftover = 1 - total;
  if(leftover > 0.0000001){
    const nonSpouse = shares.filter(([l])=>l!=='husband' && l!=='wives');   // ('agn_'/'dar_' lines are already complete, leftover is 0)
    const nonSpouseTotal = nonSpouse.reduce((a,[,f])=>a+f,0);
    if(nonSpouseTotal > 0){
      for(let i=0;i<shares.length;i++){
        const [l,f] = shares[i];
        if(l!=='husband' && l!=='wives') shares[i][1] = f + leftover*(f/nonSpouseTotal);
      }
    }
  }
  return shares.filter(([,f]) => f > 1e-12);   // drop empty lines (e.g. nothing left for the father's remainder after 'Awl)
}



/* ---- Excluded heirs (hajb): which selected heirs got nothing, and why ---- */
function mirathNotesHtml(){
  return MR_LAST_NOTES.map(n => `<div class="mt-2 text-[11px] text-amber-300 leading-relaxed"><i class="fa-solid fa-circle-info"></i> ${T('ma_' + n)}</div>`).join('');
}
function mirathExcludedHtml(input, shares){
  const I = input, got = k => shares.some(([key]) => key === k || key.startsWith(k + '_'));
  const sonLine = I.sons>0 || I.sSons>0;
  const daughterLine = I.daughters>0 || (I.sDaughters>0 && I.sSons===0 && !(I.sons>0));
  const rows = [];
  const add = (heir, why) => rows.push('<li><strong>' + T('mr_' + MRK(heir)) + '</strong> — ' + T('ma_' + why) + '</li>');
  const present = k => (typeof I[k] === 'number') ? I[k] > 0 : !!I[k];
  const sibWhy = (k) => {
    if(k==='mSiblings') return (I.sons+I.daughters+I.sSons+I.sDaughters>0 || I.father || I.dada) ? 'x_desc' : 'x_gen';
    if(sonLine) return 'x_son';
    if(I.father) return 'x_father';
    if(I.dada) return 'x_dada';
    if((k==='pBrothers'||k==='pSisters') && I.fBrothers>0) return 'x_fbro';
    if((k==='pBrothers'||k==='pSisters') && (daughterLine && I.fSisters>0 || I.fSisters>=2)) return 'x_fsis';
    return 'x_gen';
  };
  const map = [['sSons','ssons'],['sDaughters','sdaughters'],['father','father'],['mother','mother'],['dada','dada'],['dadi','dadi'],['nani','nani'],
               ['fBrothers','fbrothers'],['fSisters','fsisters'],['pBrothers','pbrothers'],['pSisters','psisters'],['mSiblings','msiblings'],
               ['sons','sons'],['daughters','daughters'],['husband','husband'],['wives','wives']];
  MR_HEIRS.filter(h => h.far).forEach(h => {
    if(!present(h.key) || shares.some(([key]) => key.endsWith('_' + h.key))) return;
    rows.push('<li><strong>' + T('ma_h_' + h.key) + '</strong> — ' + T('ma_' + (MR_AGN.includes(h.key) ? 'x_agn' : 'x_dar')) + '</li>');
  });
  map.forEach(([heir, pre]) => {
    if(!present(heir) || got(pre) || (pre==='daughters' && got('daughters'))) return;
    if(heir==='sSons') add(heir, 'x_son');
    else if(heir==='sDaughters') add(heir, I.sons>0 ? 'x_son' : (I.daughters>=2 && I.sSons===0 ? 'x_dd' : 'x_gen'));
    else if(heir==='dada') add(heir, 'x_father');
    else if(heir==='dadi' || heir==='nani') add(heir, 'x_mother');
    else if(['fBrothers','fSisters','pBrothers','pSisters','mSiblings'].includes(heir)) add(heir, sibWhy(heir));
    else add(heir, 'x_gen');
  });
  return rows.length ? '<div class="mt-2 text-[11px] text-[var(--ink-dim)] leading-relaxed"><strong>' + T('ma_x_head') + '</strong><ul class="list-disc ms-5">' + rows.join('') + '</ul></div>' : '';
}

function calculateMirathAdvanced(){
  const estate = parseFloat(document.getElementById('mrEstate').value) || 0;
  const resultDiv = document.getElementById('mrResult');
  resultDiv.classList.remove('hidden');

  const assetsMode = (typeof MA !== 'undefined' && MA.mode === 'assets');   // see mirath-assets.js
  if(!assetsMode && estate <= 0){ resultDiv.innerHTML = T('mr_e_estate'); return; }

  const input = {};
  MR_HEIRS.forEach(h => {
    const el = document.getElementById('mr_'+h.key);
    input[h.key] = h.type === 'toggle' ? el.checked : (parseInt(el.value)||0);
  });

  const hasAnyHeir = input.husband || input.wives>0 || input.sons>0 || input.daughters>0 ||
    input.sSons>0 || input.sDaughters>0 || input.father || input.mother || input.dada || input.dadi || input.nani ||
    input.fBrothers>0 || input.fSisters>0 || input.pBrothers>0 || input.pSisters>0 || input.mSiblings>0 ||
    MR_HEIRS.some(h => h.far && input[h.key]);

  if(!hasAnyHeir){ resultDiv.innerHTML = T('mr_e_heir'); return; }

  const shares = calcMirathEngine(input);
  if(shares.length === 0){ resultDiv.innerHTML = T('mr_e_none'); return; }

  // If part of the estate has no heir in the selected list (e.g. only a spouse), say so clearly.
  const restFrac = 1 - shares.reduce((a,[,f]) => a + f, 0);
  const restNote = restFrac > 1e-6
    ? `<div class="mt-2 text-[11px] text-amber-300 leading-relaxed"><i class="fa-solid fa-triangle-exclamation"></i> ${T('ma_rest').replace('{p}', (restFrac*100).toFixed(2))}</div>` : '';

  const discNote = `<div class="mt-3 pt-2 border-t border-white/10 text-[11px] text-[var(--ink-dim)] leading-relaxed"><strong>${T('ma_disc_t')}</strong> ${T('ma_disc')}</div>`;
  if(assetsMode){ resultDiv.innerHTML = maRender(shares, input) + mirathExcludedHtml(input, shares) + mirathNotesHtml() + (typeof lawGuideHtml==='function' ? lawGuideHtml(input) : '') + restNote + discNote; return; }   // in-kind result (mirath-assets.js)

  resultDiv.innerHTML = shares.map(([key, frac]) => {
    const label = mrLabel(key);
    const amount = (frac * estate).toLocaleString(undefined,{maximumFractionDigits:2});
    const pct = (frac*100).toFixed(2);
    return `${label}: <strong>${amount}</strong> <span class="text-[var(--ink-dim)]">(${pct}%)</span>`;
  }).join('<br>') + mirathExcludedHtml(input, shares) + mirathNotesHtml() + (typeof lawGuideHtml==='function' ? lawGuideHtml(input) : '') + restNote + discNote;
}

document.addEventListener('DOMContentLoaded', () => {
  try{ buildMirathHeirGrid(); }catch(e){ console.error('Mirath grid init failed:', e); }
});

/* ================= LIVE CURRENCY CONVERTER (fawazahmed0/currency-api — free, no key) ================= */
const CUR_LIST = {
  pkr:'Pakistani Rupee', aed:'UAE Dirham', sar:'Saudi Riyal', usd:'US Dollar', eur:'Euro',
  gbp:'British Pound', inr:'Indian Rupee', bdt:'Bangladeshi Taka', try:'Turkish Lira',
  myr:'Malaysian Ringgit', idr:'Indonesian Rupiah', qar:'Qatari Riyal', kwd:'Kuwaiti Dinar', omr:'Omani Rial'
};
let curRatesCache = null;
let curRatesBase = null;

function populateCurrencySelects(){
  const from = document.getElementById('curFrom');
  const to = document.getElementById('curTo');
  Object.entries(CUR_LIST).forEach(([code, name]) => {
    from.appendChild(new Option(`${code.toUpperCase()} — ${name}`, code));
    to.appendChild(new Option(`${code.toUpperCase()} — ${name}`, code));
  });
  from.value = 'aed';   // default pair: UAE Dirham -> Bangladeshi Taka
  to.value = 'bdt';
}

async function fetchCurrencyRates(base){
  if(curRatesCache && curRatesBase === base) return curRatesCache;
  const primary = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`;
  const fallback = `https://latest.currency-api.pages.dev/v1/currencies/${base}.json`;
  let data;
  try{
    const res = await fetch(primary);
    if(!res.ok) throw new Error('primary failed');
    data = await res.json();
  }catch(e){
    const res2 = await fetch(fallback);
    data = await res2.json();
  }
  curRatesCache = data;
  curRatesBase = base;
  return data;
}

async function convertCurrency(){
  const amount = parseFloat(document.getElementById('curAmount').value) || 0;
  const from = document.getElementById('curFrom').value;
  const to = document.getElementById('curTo').value;
  const resultText = document.getElementById('curResultText');
  const note = document.getElementById('curUpdatedNote');
  try{
    const data = await fetchCurrencyRates(from);
    const rate = data[from][to];
    const converted = amount * rate;
    resultText.textContent = `${amount.toLocaleString()} ${from.toUpperCase()} = ${converted.toLocaleString(undefined,{maximumFractionDigits:2})} ${to.toUpperCase()}`;
    note.textContent = `${T('x_cur_updated')} — ${data.date} · 1 ${from.toUpperCase()} = ${rate.toLocaleString(undefined,{maximumFractionDigits:4})} ${to.toUpperCase()}`;
  }catch(e){
    resultText.textContent = '—';
    note.textContent = T('x_cur_fail');
  }
}

function swapCurrency(){
  const from = document.getElementById('curFrom');
  const to = document.getElementById('curTo');
  const tmp = from.value;
  from.value = to.value;
  to.value = tmp;
  convertCurrency();
}
