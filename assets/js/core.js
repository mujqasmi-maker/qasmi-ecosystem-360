/* ============================================================
   assets/js/core.js
   Startup (DOMContentLoaded), font resizer, daily wisdom, scroll reveal — keep LOAD LAST
   Depends on: all other modules
   (Edit only this file to fix/change this feature.)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Surah list must always populate, regardless of what happens below.
  try{ populateSurahList(); computeAyahOffsets(); }catch(e){ console.error('Surah list init failed:', e); }
  try{ populateCurrencySelects(); convertCurrency(); }catch(e){ console.error('Currency converter init failed:', e); }

  const saved = localStorage.getItem('qasmi_lang') || 'en';
  try{ setLanguage(saved); }catch(e){ console.error('Language init failed:', e); }
  try{ loadNewWisdom(); }catch(e){ console.error('Wisdom init failed:', e); }
  try{ loadEncryptedApiKeyIndicator(); }catch(e){ console.error('API key indicator failed:', e); }
  try{
    // BUG FIX: previously always reset to Madinah on every page load/refresh.
    const savedCity = localStorage.getItem('qasmi_last_city');
    if(savedCity && CITY_COORDS[savedCity]) document.getElementById('citySelect').value = savedCity;
    updatePrayerTimes();
  }catch(e){ console.error('Prayer times init failed (adhan.js may not have loaded):', e); }
});

/* ================= FONT RESIZER (persisted) ================= */
let currentFontSizeRem = parseFloat(localStorage.getItem('qasmi_font_scale')) || 1;
// BUG FIX: Tailwind's text-xs/sm/lg utilities use rem, which is always relative
// to the <html> ROOT font-size — not <body>. Setting a variable that only
// body{font-size} consumed never actually resized any Tailwind text classes.
// Fix: scale the root's font-size itself (in %), which rem is defined against.
document.documentElement.style.fontSize = (currentFontSizeRem * 100) + '%';
function resizeFont(dir){
  if(dir === 0){ currentFontSizeRem = 1; }
  else { currentFontSizeRem = Math.min(1.25, Math.max(0.85, currentFontSizeRem + dir * 0.08)); }
  document.documentElement.style.fontSize = (currentFontSizeRem * 100) + '%';
  localStorage.setItem('qasmi_font_scale', currentFontSizeRem);
}

/* ================= DAILY WISDOM (placeholder content) ================= */
const wisdomList = [
  { ar:"إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", en:"Indeed, Allah is with the patient. (Al-Baqarah: 153)" },
  { ar:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", en:"The best among you is the one who learns the Quran and teaches it. (Bukhari)" },
  { ar:"الدُّعَاءُ هُوَ الْعِبَادَةُ", en:"Supplication is the essence of worship. (Tirmidhi)" },
  { ar:"وَبَشِّرِ الصَّابِرِينَ", en:"And give good tidings to the patient. (Al-Baqarah: 155)" },
  { ar:"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ", en:"Actions are judged by intentions. (Bukhari & Muslim)" },
  { ar:"مَنْ لَا يَرْحَمْ لَا يُرْحَمْ", en:"He who does not show mercy will not be shown mercy. (Bukhari)" },
  { ar:"الطُّهُورُ شَطْرُ الْإِيمَانِ", en:"Cleanliness is half of faith. (Muslim)" },
  { ar:"لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", en:"None of you truly believes until he loves for his brother what he loves for himself. (Bukhari & Muslim)" },
  { ar:"مَنْ صَمَتَ نَجَا", en:"Whoever remains silent (from harmful speech) is saved. (Tirmidhi)" },
  { ar:"الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", en:"A Muslim is one from whose tongue and hand other Muslims are safe. (Bukhari)" },
  { ar:"وَقُل رَّبِّ زِدْنِي عِلْمًا", en:"And say: My Lord, increase me in knowledge. (Ta-Ha: 114)" },
  { ar:"إِنَّ مَعَ الْعُسْرِ يُسْرًا", en:"Indeed, with hardship comes ease. (Ash-Sharh: 6)" },
  { ar:"مَنْ حَسُنَ خُلُقُهُ", en:"The best of you are those with the best character. (Bukhari, paraphrased)" },
  { ar:"تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ", en:"Your smile for your brother is charity. (Tirmidhi)" },
  { ar:"مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ", en:"Whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise. (Muslim)" },
  { ar:"الدِّينُ النَّصِيحَةُ", en:"The religion is sincerity/good counsel. (Muslim)" },
  { ar:"وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ", en:"And establish prayer and give zakat. (Al-Baqarah: 43)" },
  { ar:"خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ", en:"The best of people are those most beneficial to others. (Daraqutni, well-known)" },
  { ar:"إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ", en:"Allah is Gentle and loves gentleness in all matters. (Bukhari & Muslim)" },
  { ar:"مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ", en:"Whoever believes in Allah and the Last Day should speak good or remain silent. (Bukhari)" },
  { ar:"وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا", en:"Whoever fears Allah, He will make a way out for him. (At-Talaq: 2)" },
  { ar:"الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", en:"A good word is charity. (Bukhari & Muslim)" },
  { ar:"إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ", en:"Indeed, the patient will be given their reward without measure. (Az-Zumar: 10)" },
  { ar:"مَنْ لَمْ يَرْحَمِ الصَّغِيرَ وَيُوَقِّرِ الْكَبِيرَ فَلَيْسَ مِنَّا", en:"He who does not show mercy to our young and respect to our old is not one of us. (Tirmidhi)" }
];
function loadNewWisdom(){
  const item = wisdomList[Math.floor(Math.random()*wisdomList.length)];
  document.getElementById('wisdomArabic').textContent = `"${item.ar}"`;
  document.getElementById('wisdomTranslation').textContent = item.en;
}


/* ================= SCROLL REVEAL ================= */
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); } });
},{threshold:0.1});
document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));

/* ================= MOBILE: collapsible calculator cards (phones only; CSS in mobile.css) ================= */
document.addEventListener('DOMContentLoaded', () => {
  try{
    document.querySelectorAll('#calculators .card-box').forEach(card => {
      card.classList.add('m-collapsed');                       // starts closed (only has effect on phones)
      const head = card.firstElementChild;
      if(head) head.addEventListener('click', () => card.classList.toggle('m-collapsed'));
    });
  }catch(e){ console.error('Mobile accordion init failed:', e); }
});
