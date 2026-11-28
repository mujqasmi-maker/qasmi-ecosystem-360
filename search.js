/* ============================================================
   assets/js/search.js
   Global site search
   Depends on: lang.js
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= GLOBAL SEARCH ENGINE (real content index) ================= */
const SEARCH_SECTIONS = [
  { title:'Prayer Times', desc:'Official prayer times & Hijri schedule', anchor:'prayer-section', icon:'fa-mosque' },
  { title:'Audio & Voice Hub', desc:'Quran recitation streaming & voice recorder', anchor:'audio-hub', icon:'fa-headphones-simple' },
  { title:'Quran & Tafseer Portal', desc:'Tafseer, Tajweed, translations', anchor:'modules', icon:'fa-book-open' },
  { title:'Hadith Sciences Portal', desc:'Sahih Al-Sittah, chain research', anchor:'modules', icon:'fa-scroll' },
  { title:'Salah & Purification Portal', desc:'Wudu, Ghusl, prayer rulings', anchor:'modules', icon:'fa-hands-praying' },
  { title:'Fasting & Itikaf Portal', desc:'Fidya, Qada, Kaffarah', anchor:'modules', icon:'fa-moon' },
  { title:'Hajj & Umrah Portal', desc:'Ihram, Tawaf, Ziyarah guide', anchor:'modules', icon:'fa-kaaba' },
  { title:'Dars-e-Nizami Portal', desc:'Traditional Islamic syllabus', anchor:'modules', icon:'fa-graduation-cap' },
  { title:'Zakat & Nisab Calculator', desc:'Gold, silver, cash, business assets', anchor:'calculators', icon:'fa-calculator' },
  { title:'Inheritance & Shares Calculator', desc:'Fara\'idh — spouse, parents, children', anchor:'calculators', icon:'fa-scale-balanced' },
  { title:'AI Assistant', desc:'Bring your own encrypted API key', anchor:'ai-assistant', icon:'fa-robot' },
  { title:'Founder', desc:'About the founder of Qasmi Ecosystem 360', anchor:'founder-section', icon:'fa-user-tie' }
];

function highlightSection(el){
  el.classList.add('search-highlight');
  setTimeout(() => el.classList.remove('search-highlight'), 1800);
}

function goToSection(anchorId){
  const el = document.getElementById(anchorId);
  if(!el) return;
  el.scrollIntoView({ behavior:'smooth', block:'start' });
  highlightSection(el.querySelector('.card-box') || el);
}

function goToSurah(surahNum){
  const surahSelectEl = document.getElementById('surahSelect');
  if(!surahSelectEl.options.length) populateSurahList();
  surahSelectEl.value = surahNum;
  const el = document.getElementById('audio-hub');
  el.scrollIntoView({ behavior:'smooth', block:'start' });
  highlightSection(el.querySelector('.card-box'));
}

function performFasterSearch(){
  const raw = document.getElementById('fasterSearchInput').value.trim();
  const query = raw.toLowerCase();
  const resDiv = document.getElementById('searchQuickResult');

  if(!query){ resDiv.classList.add('hidden'); resDiv.innerHTML = ''; return; }

  const results = [];

  SEARCH_SECTIONS.forEach(item => {
    if(item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)){
      results.push({ type:'section', title:item.title, sub:item.desc, icon:item.icon, anchor:item.anchor });
    }
  });

  const numericQuery = raw.replace(/[^0-9]/g, '');
  SURAH_META.forEach((s, i) => {
    const num = i + 1;
    if(s.name.includes(raw) || (numericQuery && String(num) === numericQuery)){
      results.push({ type:'surah', title:`${String(num).padStart(3,'0')} · ${s.name}`, sub:`${s.ayahs} ${T('tap_open_audio')}`, icon:'fa-book-quran', num });
    }
  });

  resDiv.classList.remove('hidden');
  if(results.length === 0){
    resDiv.innerHTML = `<div class="p-2 bg-[var(--navy-card)] border border-[var(--gold)]/20 text-xs text-[var(--ink-dim)] rounded">${T('search_no_matches')} "${raw}".</div>`;
    return;
  }

  resDiv.innerHTML = results.slice(0, 8).map(r => {
    const action = r.type === 'surah' ? `goToSurah(${r.num})` : `goToSection('${r.anchor}')`;
    return `<button onclick="${action}" class="w-full text-left flex items-center gap-2 p-2 bg-[var(--navy-card)] border border-[var(--gold)]/20 hover:border-[var(--gold)] rounded text-xs transition">
      <i class="fa-solid ${r.icon} text-[var(--gold)]"></i>
      <span class="flex-1 min-w-0">
        <span class="block text-[var(--gold-bright)] font-bold truncate">${r.title}</span>
        <span class="block text-[var(--ink-dim)] text-[10px] truncate">${r.sub}</span>
      </span>
    </button>`;
  }).join('');
}
