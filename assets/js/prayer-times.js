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
const HIJRI_LOCALE_SUPPORTED = ['ur','ar','en','fa','ps','tr','id','bn','hi'];
function updateHijriGregorian(date){
  const uiLang = document.getElementById('htmlRoot').lang || 'en';
  const hijriLocale = HIJRI_LOCALE_SUPPORTED.includes(uiLang) ? uiLang : 'en';
  try{
    const hijriFmt = new Intl.DateTimeFormat(hijriLocale + '-u-ca-islamic-umalqura', { day:'numeric', month:'long', year:'numeric' });
    document.getElementById('valHijri').textContent = hijriFmt.format(date);
  }catch(e){
    try{
      const fallback = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day:'numeric', month:'long', year:'numeric' });
      document.getElementById('valHijri').textContent = fallback.format(date);
    }catch(e2){
      document.getElementById('valHijri').textContent = '—';
    }
  }
}


/* ================= LIVE CLOCK ================= */
setInterval(() => {
  const now = new Date();
  const h = String(now.getHours()).padStart(2,'0');
  const m = String(now.getMinutes()).padStart(2,'0');
  const s = String(now.getSeconds()).padStart(2,'0');
  document.getElementById('liveClockDisplay').textContent = `${h}:${m}:${s}`;
  const offset = -now.getTimezoneOffset()/60;
  document.getElementById('liveTimeZoneDisplay').textContent = `GMT${offset>=0?'+':''}${offset}`;
  document.getElementById('rightTrackGregorian').textContent = now.toLocaleDateString(document.getElementById('htmlRoot').lang || 'en', {weekday:'short', day:'numeric', month:'short'});
}, 1000);
