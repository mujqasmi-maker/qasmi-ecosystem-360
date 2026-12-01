/* ============================================================
   assets/js/bd-land.js
   Bangladesh district-wise land-unit profiles for the Mirath "by assets" mode.
   Depends on: mirath-assets.js (MA, maAllUnits ...). Loads right after it.

   HOW IT WORKS
   - A PROFILE is a small set of unit values (in decimal/shatak) for one area, e.g. Rangpur: bigha=60, doan=24, poa=6.
   - Each of the 64 districts points to a profile (BD_DISTRICTS). Districts with the same units share one profile.
   - A district with no source found points to the standard profile and shows a hint ("nearby profile").
   - Values are applied under the user's own edits: the user can always change any unit value, or add a custom unit.
   HOW TO EDIT
   - Fix a value        -> change the number in the profile's `u` (decimals)
   - Add a profile      -> add one object to BD_PROFILES, and point the districts to it in BD_DISTRICTS
   - Source verified    -> change the profile's `st` ('v' verified, 'p' partly, 'u' single/unclear source) and `checked`
   ============================================================ */
const BD_DEC = 435.6;                    // 1 decimal (shatak) in sq ft
const BD_CHECKED = '2026-11-30';
const BD_SRC = {
  bp:['Banglapedia — Agrometrology','https://en.banglapedia.org/index.php/Agrometrology'],
  ls:['LegalSeba — Land measurement in Bangladesh','https://legalseba.com/bd-services/land-measurement-system-in-bangladesh/'],
  gov:['Union Parishad (Dinajpur) — land measurement','https://shibnagorup.dinajpur.gov.bd/pages/static-pages/69776150c4774958d7c216e4']
};

/* u = unit values in decimals (shatak). cf = conflicts found between sources (shown to the user). */
const BD_PROFILES = {
  std:    { n:{en:"Standard (government / general)",bn:"আদর্শ (সরকারি/সাধারণ)"}, u:{}, st:'p', src:['gov','bp'], cf:[] },
  dhaka:  { n:{en:"Dhaka area",bn:"ঢাকা অঞ্চল"}, u:{pakhi:26}, st:'p', src:['bp','ls'], cf:["Banglapedia also lists '1 bigha = 3 pakhi; 1 katha = 20 pakhi' which does not fit 26 decimal per pakhi; only the pakhi value is applied."] },
  gazipur:{ n:{en:"Gazipur",bn:"গাজীপুর"}, u:{pakhi:35,bigha:35}, st:'u', src:['ls'], cf:["Single source (LegalSeba): 1 pakhi (bigha) = 35 decimal."] },
  tangail:{ n:{en:"Tangail",bn:"টাঙ্গাইল"}, u:{bigha:30,pakhi:30}, st:'p', src:['bp','ls'], cf:[] },
  faridpur:{ n:{en:"Faridpur",bn:"ফরিদপুর"}, u:{bigha:52}, st:'p', src:['bp','ls'], cf:[] },
  mymensingh:{ n:{en:"Mymensingh",bn:"ময়মনসিংহ"}, u:{bigha:33}, st:'p', src:['bp'], cf:["Banglapedia also gives '1 bigha = 5 katha' and '1 katha = 6.75 decimal' for Mymensingh, which conflicts with 33 decimal; only the bigha value is applied."] },
  netrokona:{ n:{en:"Netrokona",bn:"নেত্রকোনা"}, u:{katha:10,ara:160,butha:50,kani:33.5,pakhi:35}, st:'u', src:['bp'], cf:["Single source. Here a katha is 10 decimal (very different from the standard 1.65 decimal)."] },
  rajshahi:{ n:{en:"Rajshahi / Bogra / Gaibandha / Pabna / Kushtia (bigha 33)",bn:"রাজশাহী/বগুড়া/গাইবান্ধা/পাবনা/কুষ্টিয়া (বিঘা ৩৩)"}, u:{bigha:33}, st:'p', src:['bp'], cf:["Banglapedia gives '1 katha = 1.5 decimal' for Rajshahi but '1 bigha = 20 katha = 33 decimal' (20 x 1.5 = 30), and another site reports a katha up to 1,620 sq ft in Rajshahi/Khulna. The katha value is left at the standard 720 sq ft; confirm locally."] },
  pabna:  { n:{en:"Pabna",bn:"পাবনা"}, u:{bigha:33,pakhi:27}, st:'p', src:['bp'], cf:[] },
  kushtia:{ n:{en:"Kushtia",bn:"কুষ্টিয়া"}, u:{bigha:33,pakhi:60}, st:'p', src:['bp'], cf:[] },
  khulna: { n:{en:"Khulna",bn:"খুলনা"}, u:{bigha:66}, st:'u', src:['bp'], cf:["Banglapedia gives 1 bigha = 66 decimal for Khulna; another site reports a katha up to 1,620 sq ft in Khulna/Rajshahi (about 74 decimal per bigha). These do not match; confirm locally."] },
  barisal:{ n:{en:"Barishal",bn:"বরিশাল"}, u:{kora:2,gonda:0.5,kati:20}, st:'p', src:['bp'], cf:["Banglapedia: 1 kora = 4 gonda and 1 kora = 2 decimal, so a gonda is 0.5 decimal here. Kati (20 decimal) is listed for Barishal."] },
  rangpur:{ n:{en:"Rangpur",bn:"রংপুর"}, u:{bigha:60,doan:24,poa:6}, st:'p', src:['bp','ls'], cf:[] },
  dinajpur:{ n:{en:"Dinajpur",bn:"দিনাজপুর"}, u:{bigha:48}, st:'p', src:['bp','ls'], cf:[] },
  sylhet: { n:{en:"Sylhet (hal / kedar)",bn:"সিলেট (হাল/কেদার)"}, u:{hal:360,kedar:30}, st:'u', src:['ls'], cf:["Single source: 1 hal = 12 kedar = 360 decimal; 1 kedar = 30 decimal."] },
  noakhali:{ n:{en:"Noakhali",bn:"নোয়াখালী"}, u:{kani:120,gonda:6,kora:1.5}, st:'p', src:['bp','ls'], cf:[] },
  feni:   { n:{en:"Feni / Lakshmipur",bn:"ফেনী/লক্ষ্মীপুর"}, u:{kani:24,gonda:6,kora:1.5}, st:'u', src:['bp'], cf:["Banglapedia: 1 kora = 1.5 decimal, 1 gonda = 4 kora, 1 kani = 4 gonda (24 decimal); a larger 'tirpi kani' of 20 gonda = 120 decimal is also listed. Use the unit table to switch kani to 120 if your area counts 20 gonda."] },
  comilla:{ n:{en:"Cumilla",bn:"কুমিল্লা"}, u:{kani:120}, st:'u', src:['bp','ls'], cf:["Sources disagree: kani is given as 120 decimal (called '1.80 acre' on one page) or 30 decimal. 120 decimal is applied; confirm locally."] },
  ctgB:   { n:{en:"Chattogram (8-hat kani, 40 decimal)",bn:"চট্টগ্রাম (৮ হাত কানি, ৪০ শতক)"}, u:{kani:17280/BD_DEC,gonda:864/BD_DEC,kora:216/BD_DEC}, st:'u', src:['bp','ls'], cf:["Chattogram sources are ambiguous: a kani of 40 decimal (this profile) or 160 decimal (next profile). Ask which one your family land records use."] },
  ctgA:   { n:{en:"Chattogram (kani 160 decimal)",bn:"চট্টগ্রাম (কানি ১৬০ শতক)"}, u:{kani:160,gonda:8,kora:2}, st:'u', src:['bp','ls'], cf:["Banglapedia: 1 kora = 2 decimal, 1 gonda = 4 kora, 1 kani = 160 decimal (20 gonda). Compare with the 40-decimal profile."] }
};

/* preferred land breakdown for each profile (must exist in MA_AREA_CHAINS.bd) */
const BD_CHAIN = { dhaka:['pakhi','shatak'], gazipur:['pakhi','shatak'], tangail:['bigha','shatak'], faridpur:['bigha','shatak'], mymensingh:['bigha','shatak'],
  netrokona:['ara','butha','katha','shatak'], rajshahi:['bigha','shatak'], pabna:['bigha','shatak'], kushtia:['bigha','shatak'], khulna:['bigha','shatak'],
  barisal:['kati','kora','shatak'], rangpur:['doan','poa','shatak'], dinajpur:['bigha','shatak'], sylhet:['hal','kedar','shatak'],
  noakhali:['kani','gonda','kora','shatak'], feni:['kani','gonda','kora','shatak'], comilla:['kani','shatak'], ctgB:['kani','gonda','kora','shatak'], ctgA:['kani','gonda','kora','shatak'] };
function bdPickChain(){
  const want = BD_CHAIN[MA.bd.profile]; if(!want) return;
  const i = (MA_AREA_CHAINS.bd || []).findIndex(c => c.join() === want.join());
  if(i >= 0) MA.chainIdx = i;
}

/* 64 districts: [id, English, Bengali, profileId or null, hint profileId, division] */
const BD_DISTRICTS = [
 ['barguna','Barguna','বরগুনা',null,'barisal','Barishal'],['barishal','Barishal','বরিশাল','barisal',null,'Barishal'],['bhola','Bhola','ভোলা',null,'barisal','Barishal'],
 ['jhalokathi','Jhalokathi','ঝালকাঠি',null,'barisal','Barishal'],['patuakhali','Patuakhali','পটুয়াখালী',null,'barisal','Barishal'],['pirojpur','Pirojpur','পিরোজপুর',null,'barisal','Barishal'],
 ['bandarban','Bandarban','বান্দরবান',null,'ctgB','Chattogram'],['brahmanbaria','Brahmanbaria','ব্রাহ্মণবাড়িয়া',null,'comilla','Chattogram'],['chandpur','Chandpur','চাঁদপুর',null,'comilla','Chattogram'],
 ['chattogram','Chattogram','চট্টগ্রাম','ctgB',null,'Chattogram'],['cumilla','Cumilla','কুমিল্লা','comilla',null,'Chattogram'],['coxsbazar',"Cox's Bazar",'কক্সবাজার',null,'ctgB','Chattogram'],
 ['feni','Feni','ফেনী','feni',null,'Chattogram'],['khagrachhari','Khagrachhari','খাগড়াছড়ি',null,'ctgB','Chattogram'],['lakshmipur','Lakshmipur','লক্ষ্মীপুর','feni',null,'Chattogram'],
 ['noakhali','Noakhali','নোয়াখালী','noakhali',null,'Chattogram'],['rangamati','Rangamati','রাঙামাটি',null,'ctgB','Chattogram'],
 ['dhaka','Dhaka','ঢাকা','dhaka',null,'Dhaka'],['faridpur','Faridpur','ফরিদপুর','faridpur',null,'Dhaka'],['gazipur','Gazipur','গাজীপুর','gazipur',null,'Dhaka'],
 ['gopalganj','Gopalganj','গোপালগঞ্জ',null,'faridpur','Dhaka'],['kishoreganj','Kishoreganj','কিশোরগঞ্জ',null,'netrokona','Dhaka'],['madaripur','Madaripur','মাদারীপুর',null,'faridpur','Dhaka'],
 ['manikganj','Manikganj','মানিকগঞ্জ',null,'dhaka','Dhaka'],['munshiganj','Munshiganj','মুন্সিগঞ্জ',null,'dhaka','Dhaka'],['narayanganj','Narayanganj','নারায়ণগঞ্জ',null,'dhaka','Dhaka'],
 ['narsingdi','Narsingdi','নরসিংদী',null,'dhaka','Dhaka'],['rajbari','Rajbari','রাজবাড়ী',null,'faridpur','Dhaka'],['shariatpur','Shariatpur','শরীয়তপুর',null,'faridpur','Dhaka'],
 ['tangail','Tangail','টাঙ্গাইল','tangail',null,'Dhaka'],
 ['bagerhat','Bagerhat','বাগেরহাট',null,'khulna','Khulna'],['chuadanga','Chuadanga','চুয়াডাঙ্গা',null,'khulna','Khulna'],['jashore','Jashore','যশোর',null,'khulna','Khulna'],
 ['jhenaidah','Jhenaidah','ঝিনাইদহ',null,'khulna','Khulna'],['khulna','Khulna','খুলনা','khulna',null,'Khulna'],['kushtia','Kushtia','কুষ্টিয়া','kushtia',null,'Khulna'],
 ['magura','Magura','মাগুরা',null,'khulna','Khulna'],['meherpur','Meherpur','মেহেরপুর',null,'kushtia','Khulna'],['narail','Narail','নড়াইল',null,'khulna','Khulna'],['satkhira','Satkhira','সাতক্ষীরা',null,'khulna','Khulna'],
 ['jamalpur','Jamalpur','জামালপুর',null,'mymensingh','Mymensingh'],['mymensingh','Mymensingh','ময়মনসিংহ','mymensingh',null,'Mymensingh'],['netrokona','Netrokona','নেত্রকোনা','netrokona',null,'Mymensingh'],['sherpur','Sherpur','শেরপুর',null,'mymensingh','Mymensingh'],
 ['bogura','Bogura','বগুড়া','rajshahi',null,'Rajshahi'],['joypurhat','Joypurhat','জয়পুরহাট',null,'rajshahi','Rajshahi'],['naogaon','Naogaon','নওগাঁ',null,'rajshahi','Rajshahi'],
 ['natore','Natore','নাটোর',null,'rajshahi','Rajshahi'],['chapainawabganj','Chapainawabganj','চাঁপাইনবাবগঞ্জ',null,'rajshahi','Rajshahi'],['pabna','Pabna','পাবনা','pabna',null,'Rajshahi'],
 ['rajshahi','Rajshahi','রাজশাহী','rajshahi',null,'Rajshahi'],['sirajganj','Sirajganj','সিরাজগঞ্জ',null,'pabna','Rajshahi'],
 ['dinajpur','Dinajpur','দিনাজপুর','dinajpur',null,'Rangpur'],['gaibandha','Gaibandha','গাইবান্ধা','rajshahi',null,'Rangpur'],['kurigram','Kurigram','কুড়িগ্রাম',null,'rangpur','Rangpur'],
 ['lalmonirhat','Lalmonirhat','লালমনিরহাট',null,'rangpur','Rangpur'],['nilphamari','Nilphamari','নীলফামারী',null,'rangpur','Rangpur'],['panchagarh','Panchagarh','পঞ্চগড়',null,'dinajpur','Rangpur'],
 ['rangpur','Rangpur','রংপুর','rangpur',null,'Rangpur'],['thakurgaon','Thakurgaon','ঠাকুরগাঁও',null,'dinajpur','Rangpur'],
 ['habiganj','Habiganj','হবিগঞ্জ',null,'sylhet','Sylhet'],['moulvibazar','Moulvibazar','মৌলভীবাজার',null,'sylhet','Sylhet'],['sunamganj','Sunamganj','সুনামগঞ্জ',null,'sylhet','Sylhet'],['sylhet','Sylhet','সিলেট','sylhet',null,'Sylhet']
];

const BD_UI = {
  en:{ district:"District (Bangladesh)", profile:"Unit profile", unsure:"— not sure / standard —", applied:"Applied unit values", nosrc:"No source found for this district yet. Showing the standard values; the nearest known profile is", conf:"Sources disagree", v:"Verified", p:"Partly verified", u:"Single / unclear source", src:"Sources", checked:"checked", edit:"You can change any value in the unit table below.", sqft:"sq ft" },
  ur:{ district:"ضلع (بنگلہ دیش)", profile:"اکائیوں کا پروفائل", unsure:"— معلوم نہیں / معیاری —", applied:"لاگو شدہ اکائیاں", nosrc:"اس ضلع کا ابھی کوئی ماخذ نہیں ملا۔ معیاری قدریں دکھائی جا رہی ہیں؛ سب سے قریب معلوم پروفائل", conf:"ماخذ میں اختلاف", v:"تصدیق شدہ", p:"جزوی تصدیق", u:"ایک/غیر واضح ماخذ", src:"ماخذ", checked:"جانچ", edit:"نیچے اکائیوں کی جدول میں ہر قدر بدل سکتے ہیں۔", sqft:"مربع فٹ" },
  bn:{ district:"জেলা (বাংলাদেশ)", profile:"এককের প্রোফাইল", unsure:"— নিশ্চিত নই / আদর্শ —", applied:"প্রযুক্ত একক", nosrc:"এই জেলার জন্য এখনো সূত্র পাওয়া যায়নি। আদর্শ মান দেখানো হচ্ছে; সবচেয়ে কাছের পরিচিত প্রোফাইল", conf:"সূত্রে অমিল", v:"যাচাইকৃত", p:"আংশিক যাচাইকৃত", u:"একক/অস্পষ্ট সূত্র", src:"সূত্র", checked:"যাচাই", edit:"নিচের এককের তালিকায় যেকোনো মান বদলাতে পারবেন।", sqft:"বর্গফুট" },
  hi:{ district:"ज़िला (बांग्लादेश)", profile:"इकाइयों का प्रोफ़ाइल", unsure:"— मालूम नहीं / मेयारी —", applied:"लागू इकाइयाँ", nosrc:"इस ज़िले का अभी कोई स्रोत नहीं मिला। मेयारी क़द्रें दिखाई जा रही हैं; सबसे क़रीबी मालूम प्रोफ़ाइल", conf:"स्रोतों में इख़्तिलाफ़", v:"तस्दीक़शुदा", p:"आंशिक तस्दीक़", u:"एक/ग़ैर-वाज़ेह स्रोत", src:"स्रोत", checked:"जाँच", edit:"नीचे इकाइयों की जदवल में हर क़द्र बदल सकते हैं।", sqft:"वर्ग फ़ुट" }
};
function bdL(){ const l = (document.getElementById('htmlRoot') && document.getElementById('htmlRoot').lang) || 'en'; return BD_UI[l] ? l : 'en'; }
function bdT(k){ const u = BD_UI[bdL()]; return u[k] !== undefined ? u[k] : BD_UI.en[k]; }
function bdName(o){ return (o.n && (o.n[bdL()] || o.n.en)) || ''; }
function bdDistName(d){ return bdL()==='bn' ? d[2] : d[1]; }

/* state: MA.bd = { district:'', profile:'std' } ; profile unit values are exposed to mirath-assets.js as MA.bdOver (sq ft) */
function bdApply(){
  MA.bdOver = {};
  const p = BD_PROFILES[(MA.bd && MA.bd.profile) || 'std'];
  if(p && MA.region === 'bd') Object.keys(p.u).forEach(k => { MA.bdOver[k] = p.u[k] * BD_DEC; });
}
function bdLoad(){ try{ const s = JSON.parse(localStorage.getItem('qasmi_bd_profile') || 'null'); MA.bd = s || { district:'', profile:'std' }; }catch(e){ MA.bd = { district:'', profile:'std' }; } }
function bdSave(){ try{ localStorage.setItem('qasmi_bd_profile', JSON.stringify(MA.bd)); }catch(e){} }

function bdSetDistrict(id){
  const d = BD_DISTRICTS.find(x => x[0] === id);
  MA.bd.district = id;
  MA.bd.profile = d ? (d[3] || 'std') : 'std';
  bdSave(); bdApply(); bdPickChain(); maRefreshAll();
}
function bdSetProfile(id){ MA.bd.profile = id; bdSave(); bdApply(); bdPickChain(); maRefreshAll(); }

/* called by maRefreshAll() after the region select changed or language changed */
function bdOnRefresh(){
  const box = document.getElementById('maBdBox'); if(!box) return;
  if(MA.region !== 'bd'){ box.classList.add('hidden'); bdApply(); return; }
  if(!MA.bd) bdLoad();
  bdApply();
  box.classList.remove('hidden');
  const divs = [...new Set(BD_DISTRICTS.map(d => d[5]))];
  const distOpts = '<option value="">' + bdT('unsure') + '</option>' + divs.map(dv =>
    `<optgroup label="${dv}">` + BD_DISTRICTS.filter(d => d[5] === dv).map(d => `<option value="${d[0]}" ${d[0]===MA.bd.district?'selected':''}>${bdDistName(d)}</option>`).join('') + '</optgroup>').join('');
  const profOpts = Object.keys(BD_PROFILES).map(k => `<option value="${k}" ${k===MA.bd.profile?'selected':''}>${bdName(BD_PROFILES[k])}</option>`).join('');
  const p = BD_PROFILES[MA.bd.profile] || BD_PROFILES.std;
  const d = BD_DISTRICTS.find(x => x[0] === MA.bd.district);
  const hint = (d && !d[3] && d[4]) ? `<div class="text-amber-300">⚠ ${bdT('nosrc')}: <strong>${bdName(BD_PROFILES[d[4]])}</strong></div>` : '';
  const vals = Object.keys(p.u).map(k => { const u = maUnit(k); return u ? `${maUnitName(u)} = ${parseFloat((p.u[k]).toFixed(2))}% (${Math.round(p.u[k]*BD_DEC).toLocaleString()} ${bdT('sqft')})` : ''; }).filter(Boolean).join(' · ');
  const links = p.src.map(s => `<a class="underline" target="_blank" rel="noopener" href="${BD_SRC[s][1]}">${BD_SRC[s][0]}</a>`).join(' · ');
  const col = { v:'text-emerald-300', p:'text-amber-300', u:'text-red-300' }[p.st];
  box.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
      <div><label class="block text-[10px] text-[var(--gold)] mb-1">${bdT('district')}</label>
        <select id="bdDistrict" class="w-full bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20">${distOpts}</select></div>
      <div><label class="block text-[10px] text-[var(--gold)] mb-1">${bdT('profile')}</label>
        <select id="bdProfile" class="w-full bg-[var(--navy-card)] text-xs text-white p-2 rounded border border-white/20">${profOpts}</select></div></div>
    <div class="mt-2 text-[10px] leading-relaxed text-[var(--ink-dim)] space-y-1">${hint}
      <div>${vals ? bdT('applied') + ': ' + vals : ''}</div>
      ${p.cf.length ? `<div class="text-amber-300">● ${bdT('conf')}: ${p.cf.join(' ')}</div>` : ''}
      <div><span class="${col}">● ${bdT(p.st)}</span> · ${bdT('checked')} ${BD_CHECKED} · ${bdT('src')}: ${links}</div>
      <div>${bdT('edit')}</div></div>`;
  document.getElementById('bdDistrict').onchange = e => bdSetDistrict(e.target.value);
  document.getElementById('bdProfile').onchange = e => bdSetProfile(e.target.value);
}
document.addEventListener('DOMContentLoaded', () => { if(typeof MA !== 'undefined'){ bdLoad(); bdApply(); if(document.getElementById('maRegion')) maRefreshAll(); } });
