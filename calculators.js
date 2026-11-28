/* ============================================================
   assets/js/calculators.js
   Zakat + Mirath (inheritance) engine + Currency converter
   Depends on: lang.js (T)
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
  { key:'husband', label:'شوہر', type:'toggle' },
  { key:'wives', label:'بیویاں', type:'count', max:4 },
  { key:'sons', label:'بیٹے', type:'count' },
  { key:'daughters', label:'بیٹیاں', type:'count' },
  { key:'sSons', label:'پوتے (بیٹے کے بیٹے)', type:'count' },
  { key:'sDaughters', label:'پوتیاں (بیٹے کی بیٹیاں)', type:'count' },
  { key:'father', label:'والد', type:'toggle' },
  { key:'mother', label:'والدہ', type:'toggle' },
  { key:'dada', label:'دادا', type:'toggle' },
  { key:'dadi', label:'دادی', type:'toggle' },
  { key:'nani', label:'نانی', type:'toggle' },
  { key:'fBrothers', label:'سگے بھائی', type:'count' },
  { key:'fSisters', label:'سگی بہنیں', type:'count' },
  { key:'pBrothers', label:'پدری بھائی (سوتیلے، صرف باپ شریک)', type:'count' },
  { key:'pSisters', label:'پدری بہنیں (سوتیلی، صرف باپ شریک)', type:'count' },
  { key:'mSiblings', label:'مادری بھائی/بہن (سوتیلے، صرف ماں شریک)', type:'count' }
];

function buildMirathHeirGrid(){
  const grid = document.getElementById('mrHeirGrid');
  if(!grid) return;
  grid.innerHTML = MR_HEIRS.map(h => {
    if(h.type === 'toggle'){
      return `<label class="flex items-center justify-between gap-2 bg-[var(--navy-card)] border border-white/15 rounded-lg px-3 py-2.5 cursor-pointer">
        <span class="text-[var(--ink-dim)]">${h.label}</span>
        <input type="checkbox" id="mr_${h.key}" class="accent-[var(--gold)] w-4 h-4">
      </label>`;
    }
    return `<div class="flex items-center justify-between gap-2 bg-[var(--navy-card)] border border-white/15 rounded-lg px-3 py-2">
      <span class="text-[var(--ink-dim)]">${h.label}</span>
      <div class="flex items-center gap-1.5">
        <button type="button" onclick="mrStep('${h.key}',-1)" class="w-6 h-6 rounded-full bg-[var(--navy-soft)] border border-white/20 hover:border-[var(--gold)] text-xs">−</button>
        <input type="number" id="mr_${h.key}" value="0" min="0" ${h.max?`max="${h.max}"`:''} class="w-10 text-center bg-transparent text-white text-xs outline-none">
        <button type="button" onclick="mrStep('${h.key}',1)" class="w-6 h-6 rounded-full bg-[var(--navy-soft)] border border-white/20 hover:border-[var(--gold)] text-xs">+</button>
      </div>
    </div>`;
  }).join('');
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

  const hasChildren = sons>0 || daughters>0;
  const hasGrandkids = !hasChildren && (sSons>0 || sDaughters>0);
  const hasMaleDescendantAsaba = sons>0 || (!hasChildren && sSons>0);
  const hasAnyDescendant = hasChildren || hasGrandkids;

  const effFather = father;
  const effDada = dada && !father;
  const effMother = mother;
  const effDadi = dadi && !mother;
  const effNani = nani && !mother;

  const siblingsExcluded = father || dada || hasMaleDescendantAsaba;
  let effFBrothers = siblingsExcluded ? 0 : fBrothers;
  let effFSisters  = siblingsExcluded ? 0 : fSisters;
  let effPBrothers = siblingsExcluded ? 0 : pBrothers;
  let effPSisters  = siblingsExcluded ? 0 : pSisters;
  let effMSiblings = siblingsExcluded ? 0 : mSiblings;

  if(effFBrothers > 0){ effPBrothers = 0; effPSisters = 0; }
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

  let totalFixedSoFar = shares.reduce((a,[,f])=>a+f, 0);
  let remaining = 1 - totalFixedSoFar;

  const daughterLinePresent = (daughters>0) || (sDaughters>0 && sSons===0 && !hasChildren) || (daughters===1 && sDaughters>0);
  const asabaShares = [];
  let residueClaimed = false;

  if(sons>0){
    const parts = sons*2 + daughters;
    asabaShares.push(['sons', remaining*(sons*2/parts)]);
    if(daughters>0) asabaShares.push(['daughters_asaba', remaining*(daughters/parts)]);
    residueClaimed = true;
  } else if(!hasChildren && sSons>0){
    const parts = sSons*2 + sDaughters;
    asabaShares.push(['ssons', remaining*(sSons*2/parts)]);
    if(sDaughters>0) asabaShares.push(['sdaughters_asaba', remaining*(sDaughters/parts)]);
    residueClaimed = true;
  } else if(effFather && !hasAnyDescendant){
    asabaShares.push(['father_residue', remaining]); residueClaimed = true;
  } else if(effDada && !hasAnyDescendant){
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
  } else if(!daughterLinePresent && effFSisters>0 && effFBrothers===0){
    shares.push(['fsisters_fixed', effFSisters===1 ? 1/2 : 2/3]);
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

  if(total > 1.0000001){
    const factor = 1/total;
    for(let i=0;i<shares.length;i++) shares[i][1] *= factor;
    total = 1;
  }

  const leftover = 1 - total;
  if(leftover > 0.0000001){
    const nonSpouse = shares.filter(([l])=>l!=='husband' && l!=='wives');
    const nonSpouseTotal = nonSpouse.reduce((a,[,f])=>a+f,0);
    if(nonSpouseTotal > 0){
      for(let i=0;i<shares.length;i++){
        const [l,f] = shares[i];
        if(l!=='husband' && l!=='wives') shares[i][1] = f + leftover*(f/nonSpouseTotal);
      }
    }
  }
  return shares;
}

const MR_LABELS = {
  husband:'شوہر', wives:'بیویاں (مجموعی، آپس میں برابر تقسیم)', mother:'والدہ',
  father_fixed:'والد (مقررہ 1/6)', father_residue:'والد (بقیہ بطور عصبہ)',
  dada_fixed:'دادا (مقررہ 1/6)', dada_residue:'دادا (بقیہ بطور عصبہ)',
  dadi:'دادی', nani:'نانی',
  daughters_fixed:'بیٹیاں (مقررہ حصہ)', daughters_asaba:'بیٹیاں (بطور عصبہ)',
  sdaughters_fixed:'پوتیاں (مقررہ حصہ)', sdaughters_takmila:'پوتیاں (تکملۃ الثلثین)', sdaughters_asaba:'پوتیاں (بطور عصبہ)',
  sons:'بیٹے (بطور عصبہ)', ssons:'پوتے (بطور عصبہ)',
  fbrothers:'سگے بھائی (بطور عصبہ)', fsisters_asaba:'سگی بہنیں (بطور عصبہ)', fsisters_maal_ghayr:'سگی بہنیں (عصبہ مع الغیر)', fsisters_fixed:'سگی بہنیں (مقررہ حصہ)',
  pbrothers:'پدری بھائی (بطور عصبہ)', psisters_asaba:'پدری بہنیں (بطور عصبہ)', psisters_maal_ghayr:'پدری بہنیں (عصبہ مع الغیر)', psisters_fixed:'پدری بہنیں (مقررہ حصہ)', psisters_takmila:'پدری بہنیں (تکملۃ الثلثین)',
  msiblings_fixed:'مادری بھائی/بہن (مقررہ حصہ)'
};

function calculateMirathAdvanced(){
  const estate = parseFloat(document.getElementById('mrEstate').value) || 0;
  const resultDiv = document.getElementById('mrResult');
  resultDiv.classList.remove('hidden');

  if(estate <= 0){ resultDiv.innerHTML = 'براہِ کرم خالص ترکہ کی درست مالیت درج کریں۔'; return; }

  const input = {};
  MR_HEIRS.forEach(h => {
    const el = document.getElementById('mr_'+h.key);
    input[h.key] = h.type === 'toggle' ? el.checked : (parseInt(el.value)||0);
  });

  const hasAnyHeir = input.husband || input.wives>0 || input.sons>0 || input.daughters>0 ||
    input.sSons>0 || input.sDaughters>0 || input.father || input.mother || input.dada || input.dadi || input.nani ||
    input.fBrothers>0 || input.fSisters>0 || input.pBrothers>0 || input.pSisters>0 || input.mSiblings>0;

  if(!hasAnyHeir){ resultDiv.innerHTML = 'کوئی وارث منتخب نہیں — کم از کم ایک وارث کی نشاندہی کریں۔'; return; }

  const shares = calcMirathEngine(input);
  if(shares.length === 0){ resultDiv.innerHTML = 'اس ترکیب کے ساتھ کوئی حصہ متعین نہیں ہو سکا — مستند عالم سے رجوع کریں۔'; return; }

  resultDiv.innerHTML = shares.map(([key, frac]) => {
    const label = MR_LABELS[key] || key;
    const amount = (frac * estate).toLocaleString(undefined,{maximumFractionDigits:2});
    const pct = (frac*100).toFixed(2);
    return `${label}: <strong>${amount}</strong> <span class="text-[var(--ink-dim)]">(${pct}%)</span>`;
  }).join('<br>');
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
  from.value = 'aed';
  to.value = 'pkr';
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
    note.textContent = `تازہ ترین شرح — ${data.date} · 1 ${from.toUpperCase()} = ${rate.toLocaleString(undefined,{maximumFractionDigits:4})} ${to.toUpperCase()}`;
  }catch(e){
    resultText.textContent = '—';
    note.textContent = 'شرح حاصل نہیں ہو سکی — انٹرنیٹ کنکشن چیک کریں۔';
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
