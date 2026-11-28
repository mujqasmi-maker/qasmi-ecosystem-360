/* ============================================================
   assets/js/nav.js
   Top menu: desktop dropdown tabs + phone hamburger panel.
   TO ADD / CHANGE A MENU ITEM: edit only NAV_MENU below.
     - key  : translation key (in lang.js / lang-ui.js); en = default text
     - href : page or #section on this page
     - items: list of sub-links (makes the tab a dropdown)
   Depends on: lang.js, lang-ui.js (labels). Load BEFORE core.js.
   ============================================================ */
const NAV_MENU = [
  { key:'nav_prayer',  href:'#prayer-section' },
  { key:'x_n_quran',   items:[
      { key:'x_n_tafseer',    href:'quran-tafseer.html' },
      { key:'x_n_recitation', href:'#audio-hub' } ] },
  { key:'x_n_hadith',  items:[
      { key:'x_n_hadith_portal', href:'hadith-portal.html' },
      { key:'x_n_media',         href:'#audio-hub' } ] },
  { key:'x_n_salah',   items:[
      { key:'x_n_home',         href:'salah-purification.html' },
      { key:'x_n_times',        href:'salah-purification.html#prayertimes' },
      { key:'x_n_purification', href:'salah-purification.html#taharah' },
      { key:'x_n_wudu',         href:'salah-purification.html#wudu' },
      { key:'x_n_ghusl',        href:'salah-purification.html#ghusl' },
      { key:'x_n_tayammum',     href:'salah-purification.html#tayammum' },
      { key:'x_n_conditions',   href:'salah-purification.html#shuroot' },
      { key:'x_n_pillars',      href:'salah-purification.html#arkan' } ] },
  { key:'x_n_fasting', items:[
      { key:'x_n_home',        href:'fasting-itikaf.html' },
      { key:'x_n_importance',  href:'fasting-itikaf.html#ahmiyat' },
      { key:'x_n_types',       href:'fasting-itikaf.html#types' },
      { key:'x_n_invalidators',href:'fasting-itikaf.html#muftirat' },
      { key:'x_n_concessions', href:'fasting-itikaf.html#rukhsat' },
      { key:'x_n_sehri',       href:'fasting-itikaf.html#sehri-iftar' },
      { key:'x_n_itikaf',      href:'fasting-itikaf.html#itikaf' } ] },
  { key:'x_n_hajj',    items:[
      { key:'x_n_home',       href:'hajj-umrah.html' },
      { key:'x_n_importance', href:'hajj-umrah.html#ahmiyat' },
      { key:'x_n_types',      href:'hajj-umrah.html#types' },
      { key:'x_n_ihram',      href:'hajj-umrah.html#ihram' },
      { key:'x_n_manasik',    href:'hajj-umrah.html#manasik' },
      { key:'x_n_umrah',      href:'hajj-umrah.html#umrah' },
      { key:'x_n_ziyarat',    href:'hajj-umrah.html#ziyarat' } ] },
  { key:'x_n_dars',    href:'dars-nizami.html' },
  { key:'nav_calc',    items:[
      { key:'x_n_zakat',    href:'#zakat-card' },
      { key:'x_n_mirath',   href:'#mirath-card' },
      { key:'x_n_currency', href:'#currency-card' } ] },
  { key:'nav_ai',      href:'#ai-assistant' },
  { key:'nav_founder', href:'#founder-section' },
  { key:'x_supporter', href:'supporter-portal.html', gold:true }
];

const NAV_BASE = () => (window.PORTAL_MODE ? 'index.html' : '');   // portals: #sections live on the home page
function navText(key){ return (I18N.en[key] !== undefined) ? I18N.en[key] : key; }
function navEsc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

function hrefOf(h){ return h.startsWith('#') ? NAV_BASE() + h : h; }
function renderNavInto(el, mobile){
  el.innerHTML = NAV_MENU.map(m => {
    const cls = 'nav-top' + (m.gold ? ' nav-gold' : '');
    if(!m.items) return `<a class="${cls}" href="${hrefOf(m.href)}" data-i18n="${m.key}">${navEsc(navText(m.key))}</a>`;
    const subs = m.items.map(i => `<a class="nav-sub" href="${hrefOf(i.href)}" data-i18n="${i.key}">${navEsc(navText(i.key))}</a>`).join('');
    return `<div class="nav-group">
      <button type="button" class="${cls} nav-caret" aria-haspopup="true" aria-expanded="false"><span data-i18n="${m.key}">${navEsc(navText(m.key))}</span></button>
      <div class="nav-drop">${subs}</div></div>`;
  }).join('');
}

function closeAllNav(){
  document.querySelectorAll('.nav-group.open').forEach(g => { g.classList.remove('open'); g.firstElementChild.setAttribute('aria-expanded','false'); });
  const mp = document.getElementById('mobileNav'); if(mp) mp.classList.remove('open');
}

function openHashTarget(hash){
  if(!hash || hash.length < 2) return;
  const el = document.querySelector(hash);
  if(!el) return;
  el.classList.remove('m-collapsed');      // phones: open a collapsed calculator card
  el.scrollIntoView({behavior:'smooth', block:'start'});
}

document.addEventListener('DOMContentLoaded', () => {
  try{
    const desk = document.getElementById('mainNav');
    const mob  = document.getElementById('mobileNav');
    if(desk) renderNavInto(desk, false);
    if(mob)  renderNavInto(mob, true);

    // dropdown open/close (click works on phones and desktops; hover handled by CSS on desktop)
    document.querySelectorAll('.nav-group > button').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const g = btn.parentElement, was = g.classList.contains('open');
        document.querySelectorAll('.nav-group.open').forEach(o => o.classList.remove('open'));
        if(!was) g.classList.add('open');
        btn.setAttribute('aria-expanded', String(!was));
      });
    });
    // links: same-page anchors scroll (and expand cards); everything closes the menus
    document.querySelectorAll('#mainNav a, #mobileNav a').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href') || '';
        closeAllNav();
        if(href.startsWith('#')){ e.preventDefault(); openHashTarget(href); history.replaceState(null,'',href); }
      });
    });
    document.addEventListener('click', e => { if(!e.target.closest('header')) closeAllNav(); });
    document.addEventListener('keydown', e => { if(e.key === 'Escape') closeAllNav(); });

    const tog = document.getElementById('navToggle');
    if(tog) tog.addEventListener('click', e => { e.stopPropagation(); mob.classList.toggle('open'); });

    if(location.hash && !window.PORTAL_MODE) setTimeout(() => openHashTarget(location.hash), 400);   // arriving with #zakat-card etc.
  }catch(err){ console.error('Nav init failed:', err); }
});
