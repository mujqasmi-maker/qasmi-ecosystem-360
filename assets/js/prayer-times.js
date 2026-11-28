/* ============================================================
   assets/js/prayer-times.js
   Prayer times (adhan), city list, Hijri/Gregorian date, live clock
   Depends on: vendor/adhan.min.js, lang.js
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= MODULE 2: REAL PRAYER TIMES ENGINE (Adhan.js) =================
   Uses genuine astronomical calculation (sun position based) instead of static
   numbers. Falls back to a pre-set city if geolocation is denied/unavailable. */

const CITY_COORDS = {
  makkah:   { lat: 21.3891, lng: 39.8579, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  madinah:  { lat: 24.4672, lng: 39.6111, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  karachi:  { lat: 24.8607, lng: 67.0011, method: 'Karachi',   tz: 'Asia/Karachi' },
  lahore:   { lat: 31.5497, lng: 74.3436, method: 'Karachi',   tz: 'Asia/Karachi' },
  islamabad:{ lat: 33.6844, lng: 73.0479, method: 'Karachi',   tz: 'Asia/Karachi' },
  dubai:        { lat: 25.2697, lng: 55.3094, method: 'Dubai', tz: 'Asia/Dubai' },
  abudhabi:     { lat: 24.4511, lng: 54.3969, method: 'Dubai', tz: 'Asia/Dubai' },
  sharjah:      { lat: 25.3375, lng: 55.4119, method: 'Dubai', tz: 'Asia/Dubai' },
  alain:        { lat: 24.2075, lng: 55.7447, method: 'Dubai', tz: 'Asia/Dubai' },
  ajman:        { lat: 25.3994, lng: 55.4797, method: 'Dubai', tz: 'Asia/Dubai' },
  rasalkhaimah: { lat: 25.7851, lng: 55.9479, method: 'Dubai', tz: 'Asia/Dubai' },
  fujairah:     { lat: 25.1222, lng: 56.3344, method: 'Dubai', tz: 'Asia/Dubai' },
  kalba:        { lat: 25.0513, lng: 56.3542, method: 'Dubai', tz: 'Asia/Dubai' },
  ummalquwain:  { lat: 25.5598, lng: 55.5572, method: 'Dubai', tz: 'Asia/Dubai' },
  khorfakkan:   { lat: 25.3392, lng: 56.3561, method: 'Dubai', tz: 'Asia/Dubai' },
  madinatzayed: { lat: 23.6522, lng: 53.6536, method: 'Dubai', tz: 'Asia/Dubai' }
};

function getCalculationMethod(name){
  let params;
  switch(name){
    case 'UmmAlQura': params = adhan.CalculationMethod.UmmAlQura(); break;
    // BUG FIX: Karachi & Dubai methods default to Shafi Asr in adhan.js.
    // UAE and Pakistani mosques follow Hanafi Asr timing (later than Shafi) —
    // without this, Asr was showing ~45–60 minutes early.
    case 'Karachi':    params = adhan.CalculationMethod.Karachi(); params.madhab = adhan.Madhab.Hanafi; break;
    case 'Dubai':      params = adhan.CalculationMethod.Dubai();   params.madhab = adhan.Madhab.Hanafi; break;
    default:           params = adhan.CalculationMethod.MuslimWorldLeague(); params.madhab = adhan.Madhab.Hanafi;
  }
  return params;
}

// BUG FIX: previously formatted with the BROWSER's local system timezone
// (whatever the user's device happens to be set to), not the selected city's
// actual timezone — so times were wrong for anyone whose device timezone
// didn't match the chosen city. Now takes an explicit IANA tz.
function fmtTime(date, tz){
  const opts = { hour: '2-digit', minute: '2-digit', hour12: true };
  if(tz) opts.timeZone = tz;
  return date.toLocaleTimeString('en-US', opts);
}

function renderPrayerTimes(lat, lng, methodName, tz){
  const coordinates = new adhan.Coordinates(lat, lng);
  const params = getCalculationMethod(methodName || 'MuslimWorldLeague');
  const date = new Date();
  const times = new adhan.PrayerTimes(coordinates, date, params);

  // Ishraq ≈ 15 minutes after sunrise (standard convention where sunrise is discouraged for salah)
  const ishraq = new Date(times.sunrise.getTime() + 15 * 60000);

  document.getElementById('timeFajr').textContent = fmtTime(times.fajr, tz);
  document.getElementById('timeIshraq').textContent = fmtTime(ishraq, tz);
  document.getElementById('timeZuhur').textContent = fmtTime(times.dhuhr, tz);
  document.getElementById('timeAsr').textContent = fmtTime(times.asr, tz);
  document.getElementById('timeMaghrib').textContent = fmtTime(times.maghrib, tz);
  document.getElementById('timeIsha').textContent = fmtTime(times.isha, tz);
  document.getElementById('timeJummah').textContent = fmtTime(times.dhuhr, tz);

  document.getElementById('valIftar').textContent = fmtTime(times.maghrib, tz);
  document.getElementById('valSuhoor').textContent = fmtTime(times.fajr, tz);

  updateHijriGregorian(date);
}

function updatePrayerTimes(){
  const city = document.getElementById('citySelect').value;
  const c = CITY_COORDS[city];
  if(!c) return;
  renderPrayerTimes(c.lat, c.lng, c.method, c.tz);
  localStorage.setItem('qasmi_last_city', city); // BUG FIX: persist so refresh doesn't reset to Madinah
}

function onCityChange(){
  updatePrayerTimes();
}

function useMyLocation(){
  const btn = document.getElementById('btnUseLocation');
  if(!navigator.geolocation){
    alert('Geolocation is not supported by this browser.');
    return;
  }
  btn.disabled = true;
  const originalHtml = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ...';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      // No explicit tz passed here on purpose: for a LIVE GPS position we
      // rely on the device's own local timezone, which is the correct
      // assumption when someone is physically standing where their GPS says.
      renderPrayerTimes(pos.coords.latitude, pos.coords.longitude, 'MuslimWorldLeague');
      document.getElementById('calcMethodNote').textContent = 'Calculated from your live GPS location (Muslim World League method, Hanafi Asr).';
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    },
    (err) => {
      alert('Could not get your location — falling back to selected city. (' + err.message + ')');
      btn.disabled = false;
      btn.innerHTML = originalHtml;
      updatePrayerTimes();
    },
    { timeout: 8000 }
  );
}

/* ================= REAL HIJRI + GREGORIAN DATE (via Intl API, Umm al-Qura) =================
   BUG FIX: the 'en-u-ca-islamic-umalqura' formatter already appends "AH"
   itself — appending our own ' AH' produced "...AH AH". Also now picks the
   Hijri locale matching the CURRENT interface language instead of always
   English, so the date reads in Urdu/Arabic/etc. script when that language
   is selected. */
/* Hijri date — works on EVERY phone/browser.
   Some Android browsers cannot name Islamic months (they printed "June 18, 1448 BC"),
   so we only take the NUMBERS from Intl (or compute them ourselves) and use our own month names. */
const HIJRI_MONTHS = {
  en:["Muharram","Safar","Rabi' al-Awwal","Rabi' al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qa'dah","Dhu al-Hijjah"],
  ur:["محرم الحرام","صفر المظفر","ربیع الاول","ربیع الثانی","جمادی الاول","جمادی الثانی","رجب المرجب","شعبان المعظم","رمضان المبارک","شوال المکرم","ذوالقعدہ","ذوالحجہ"],
  ar:["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"],
  fa:["محرم","صفر","ربیع‌الاول","ربیع‌الثانی","جمادی‌الاول","جمادی‌الثانی","رجب","شعبان","رمضان","شوال","ذی‌القعده","ذی‌الحجه"],
  ps:["محرم","صفر","ربيع الاول","ربيع الثاني","جمادي الاول","جمادي الثاني","رجب","شعبان","رمضان","شوال","ذیقعده","ذیحجه"],
  tr:["Muharrem","Safer","Rebiülevvel","Rebiülahir","Cemaziyelevvel","Cemaziyelahir","Recep","Şaban","Ramazan","Şevval","Zilkade","Zilhicce"],
  id:["Muharram","Safar","Rabiul Awal","Rabiul Akhir","Jumadil Awal","Jumadil Akhir","Rajab","Syakban","Ramadan","Syawal","Zulkaidah","Zulhijah"],
  bn:["মুহাররম","সফর","রবিউল আউয়াল","রবিউস সানি","জমাদিউল আউয়াল","জমাদিউস সানি","রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"],
  hi:["मुहर्रम","सफ़र","रबीउल अव्वल","रबीउस सानी","जमादिउल अव्वल","जमादिउस सानी","रजब","शाबान","रमज़ान","शव्वाल","ज़ील क़ादा","ज़िलहिज्जा"],
  fr:["Mouharram","Safar","Rabi' al-awwal","Rabi' ath-thani","Joumada al-oula","Joumada ath-thania","Rajab","Chaabane","Ramadan","Chawwal","Dhou al-qi'da","Dhou al-hijja"]
};
HIJRI_MONTHS.pa = HIJRI_MONTHS.ur;
const HIJRI_SUFFIX = { en:"AH", ur:"ہجری", pa:"ہجری", ar:"هـ", fa:"هجری", ps:"هجري", tr:"H.", id:"H", bn:"হিজরি", hi:"हिजरी", fr:"H" };

// Fallback: tabular Islamic calendar (can differ from Umm al-Qura by at most a day)
function hijriArithmetic(date){
  const jd = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000) + 2440588;
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = (Math.floor((10985 - l) / 5316)) * (Math.floor((50 * l) / 17719)) + (Math.floor(l / 5670)) * (Math.floor((43 * l) / 15238));
  l = l - (Math.floor((30 - j) / 15)) * (Math.floor((17719 * j) / 50)) - (Math.floor(j / 16)) * (Math.floor((15238 * j) / 43)) + 29;
  const m = Math.floor((24 * l) / 709);
  return { day: l - Math.floor((709 * m) / 24), month: m, year: 30 * n + j - 30 };
}
function hijriParts(date){
  try{
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day:'numeric', month:'numeric', year:'numeric' });
    if(f.resolvedOptions().calendar === 'islamic-umalqura'){
      const o = {};
      f.formatToParts(date).forEach(p => { if(p.type==='day'||p.type==='month'||p.type==='year') o[p.type] = parseInt(p.value, 10); });
      if(o.day>=1 && o.day<=30 && o.month>=1 && o.month<=12 && o.year>=1300 && o.year<=1700) return o;
    }
  }catch(e){}
  return hijriArithmetic(date);
}
function updateHijriGregorian(date){
  const uiLang = (document.getElementById('htmlRoot').lang) || 'en';
  const names = HIJRI_MONTHS[uiLang] || HIJRI_MONTHS.en;
  const p = hijriParts(date || new Date());
  document.getElementById('valHijri').textContent = `${p.day} ${names[p.month-1]} ${p.year} ${HIJRI_SUFFIX[uiLang] || HIJRI_SUFFIX.en}`;
}

/* Phones show ONE date cell: Hijri and Gregorian swap every 5 seconds (CSS in mobile.css). */
setInterval(() => {
  const t = document.querySelector('.date-track');
  if(t) t.setAttribute('data-phase', t.getAttribute('data-phase') === 'g' ? 'h' : 'g');
}, 5000);


/* ================= LIVE CLOCK ================= */
setInterval(() => {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  document.getElementById('liveClockDisplay').textContent = `${h}:${m}:${s}`;
  const offset = -now.getTimezoneOffset()/60;
  document.getElementById('liveTimeZoneDisplay').textContent = `GMT${offset>=0?'+':''}${offset}`;
  document.getElementById('rightTrackGregorian').textContent = now.toLocaleDateString(document.getElementById('htmlRoot').lang || 'en', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
}, 1000);
