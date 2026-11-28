/* ============================================================
   assets/js/portal-shell.js
   The shared top bar (logo + dropdown menu + A+/A- + language) for ALL
   portal pages (quran, hadith, salah, fasting, hajj, dars, supporter).
   Each portal page only contains <header id="siteHeader"></header>;
   this file fills it. To change the bar for every portal: edit here.
   Menu items live in nav.js. Language words live in lang.js / lang-ui.js.
   Needs (in this order): lang.js, lang-ui.js, nav.js, portal-shell.js
   NOTE: portal CONTENT is still Urdu; only this bar changes language.
   ============================================================ */
window.PORTAL_MODE = true;
document.documentElement.id = 'htmlRoot';

(function buildPortalHeader(){
  const h = document.getElementById('siteHeader');
  if(!h) return;
  h.className = 'sticky top-0 z-40 py-3 px-4 backdrop-blur-md';
  h.innerHTML = `
  <div class="max-w-6xl mx-auto header-nav-pill flex items-center justify-between gap-3 flex-wrap">
    <a href="index.html" class="flex items-center gap-2 shrink-0" aria-label="Home">
      <img src="logo.png" alt="Qasmi Logo" class="w-9 h-9 rounded-full border border-[var(--gold)]" onerror="this.style.display='none'">
      <div class="flex flex-col leading-tight">
        <span class="font-display font-extrabold text-sm sm:text-base tracking-wide gold-text">QASMI ECOSYSTEM 360</span>
        <span class="text-[10px] sm:text-xs text-[var(--emerald)] font-bold tracking-wider" data-i18n="brand_sub">&amp; ISLAMIC HUB</span>
      </div>
    </a>
    <nav id="mainNav" aria-label="Main menu"></nav>
    <div class="flex items-center gap-2 shrink-0">
      <button type="button" id="navToggle" class="lang-pill font-bold text-[var(--gold)]" aria-label="Menu"><span class="nav-burger">☰</span> <span data-i18n="x_n_menu">Menu</span></button>
      <div class="flex items-center lang-pill rounded-full px-2 py-1">
        <button onclick="resizeFont(1)" class="w-6 h-6 text-xs font-bold hover:text-[var(--gold)]">A+</button>
        <button onclick="resizeFont(0)" class="w-6 h-6 text-xs font-bold hover:text-[var(--gold)] border-x border-white/10 px-1">A</button>
        <button onclick="resizeFont(-1)" class="w-6 h-6 text-xs font-bold hover:text-[var(--gold)]">A-</button>
      </div>
      <select id="langSelect" onchange="setLanguage(this.value)" class="lang-pill text-xs rounded-full py-1.5 px-2 outline-none cursor-pointer font-bold max-w-[140px]"><optgroup label="Core"><option value="en">EN · English</option><option value="ur">اردو · Urdu</option><option value="ar">عربي · Arabic</option><option value="bn">বাংলা · Bengali</option><option value="hi">हिंदी · Hindi</option><option value="pa">پنجابی · Punjabi</option><option value="ps">پښتو · Pashto</option><option value="fa">فارسی · Persian</option><option value="tr">Türkçe · Turkish</option><option value="id">Indonesia</option></optgroup><optgroup label="More"><option value="ms">Melayu · Malay</option><option value="fr">Français</option><option value="sw">Kiswahili</option><option value="ha">Hausa</option><option value="so">Soomaali</option><option value="sd">سنڌي · Sindhi</option><option value="ml">മലയാളം · Malayalam</option><option value="ta">தமிழ் · Tamil</option><option value="zh">中文 · Chinese</option><option value="bs">Bosanski</option></optgroup></select>
      <div id="headerAuthStatus" class="text-xs text-[var(--ink-dim)]"></div>
    </div>
  </div>
  <div id="mobileNav" aria-label="Menu"></div>`;
})();

// Apply the saved language to the bar (runs after nav.js has drawn the menu).
document.addEventListener('DOMContentLoaded', () => {
  try{ setLanguage(localStorage.getItem('qasmi_lang') || 'en'); }
  catch(e){ console.error('Portal language init failed:', e); }
});
