/* ============================================================
   assets/js/quran-audio.js
   Quran recitation engine, surah list, floating audio widget
   Depends on: lang.js
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= SURAH META (names + ayah counts, for the picker + global ayah offsets) ================= */
const SURAH_META = [
  {name:"الفاتحة",ayahs:7},{name:"البقرة",ayahs:286},{name:"آل عمران",ayahs:200},{name:"النساء",ayahs:176},{name:"المائدة",ayahs:120},
  {name:"الأنعام",ayahs:165},{name:"الأعراف",ayahs:206},{name:"الأنفال",ayahs:75},{name:"التوبة",ayahs:129},{name:"يونس",ayahs:109},
  {name:"هود",ayahs:123},{name:"يوسف",ayahs:111},{name:"الرعد",ayahs:43},{name:"إبراهيم",ayahs:52},{name:"الحجر",ayahs:99},
  {name:"النحل",ayahs:128},{name:"الإسراء",ayahs:111},{name:"الكهف",ayahs:110},{name:"مريم",ayahs:98},{name:"طه",ayahs:135},
  {name:"الأنبياء",ayahs:112},{name:"الحج",ayahs:78},{name:"المؤمنون",ayahs:118},{name:"النور",ayahs:64},{name:"الفرقان",ayahs:77},
  {name:"الشعراء",ayahs:227},{name:"النمل",ayahs:93},{name:"القصص",ayahs:88},{name:"العنكبوت",ayahs:69},{name:"الروم",ayahs:60},
  {name:"لقمان",ayahs:34},{name:"السجدة",ayahs:30},{name:"الأحزاب",ayahs:73},{name:"سبأ",ayahs:54},{name:"فاطر",ayahs:45},
  {name:"يس",ayahs:83},{name:"الصافات",ayahs:182},{name:"ص",ayahs:88},{name:"الزمر",ayahs:75},{name:"غافر",ayahs:85},
  {name:"فصلت",ayahs:54},{name:"الشورى",ayahs:53},{name:"الزخرف",ayahs:89},{name:"الدخان",ayahs:59},{name:"الجاثية",ayahs:37},
  {name:"الأحقاف",ayahs:35},{name:"محمد",ayahs:38},{name:"الفتح",ayahs:29},{name:"الحجرات",ayahs:18},{name:"ق",ayahs:45},
  {name:"الذاريات",ayahs:60},{name:"الطور",ayahs:49},{name:"النجم",ayahs:62},{name:"القمر",ayahs:55},{name:"الرحمن",ayahs:78},
  {name:"الواقعة",ayahs:96},{name:"الحديد",ayahs:29},{name:"المجادلة",ayahs:22},{name:"الحشر",ayahs:24},{name:"الممتحنة",ayahs:13},
  {name:"الصف",ayahs:14},{name:"الجمعة",ayahs:11},{name:"المنافقون",ayahs:11},{name:"التغابن",ayahs:18},{name:"الطلاق",ayahs:12},
  {name:"التحريم",ayahs:12},{name:"الملك",ayahs:30},{name:"القلم",ayahs:52},{name:"الحاقة",ayahs:52},{name:"المعارج",ayahs:44},
  {name:"نوح",ayahs:28},{name:"الجن",ayahs:28},{name:"المزمل",ayahs:20},{name:"المدثر",ayahs:56},{name:"القيامة",ayahs:40},
  {name:"الإنسان",ayahs:31},{name:"المرسلات",ayahs:50},{name:"النبأ",ayahs:40},{name:"النازعات",ayahs:46},{name:"عبس",ayahs:42},
  {name:"التكوير",ayahs:29},{name:"الانفطار",ayahs:19},{name:"المطففين",ayahs:36},{name:"الانشقاق",ayahs:25},{name:"البروج",ayahs:22},
  {name:"الطارق",ayahs:17},{name:"الأعلى",ayahs:19},{name:"الغاشية",ayahs:26},{name:"الفجر",ayahs:30},{name:"البلد",ayahs:20},
  {name:"الشمس",ayahs:15},{name:"الليل",ayahs:21},{name:"الضحى",ayahs:11},{name:"الشرح",ayahs:8},{name:"التين",ayahs:8},
  {name:"العلق",ayahs:19},{name:"القدر",ayahs:5},{name:"البينة",ayahs:8},{name:"الزلزلة",ayahs:8},{name:"العاديات",ayahs:11},
  {name:"القارعة",ayahs:11},{name:"التكاثر",ayahs:8},{name:"العصر",ayahs:3},{name:"الهمزة",ayahs:9},{name:"الفيل",ayahs:5},
  {name:"قريش",ayahs:4},{name:"الماعون",ayahs:7},{name:"الكوثر",ayahs:3},{name:"الكافرون",ayahs:6},{name:"النصر",ayahs:3},
  {name:"المسد",ayahs:5},{name:"الإخلاص",ayahs:4},{name:"الفلق",ayahs:5},{name:"الناس",ayahs:6}
];

// Verified reciter folder names on everyayah.com (long-established, widely used
// static file host — confirmed against everyayah.com's own reciter list).
// This also fixes ayah numbering: everyayah.com uses SURAH-RELATIVE numbering
// (e.g. 002005.mp3 = Surah 2, Ayah 5), so no global offset math is needed —
// removing an entire class of bugs from the previous cdn.islamic.network approach.
const RECITER_FOLDERS = {
  alafasy: 'Alafasy_128kbps',
  sudais: 'Abdurrahmaan_As-Sudais_192kbps',
  shuraim: 'Saood_ash-Shuraym_128kbps',
  husary: 'Husary_128kbps',
  minshawy: 'Minshawy_Murattal_128kbps',
  abdulbasit: 'Abdul_Basit_Murattal_192kbps',
  hudhaify: 'Hudhaify_128kbps',
  mahermuaiqly: 'MaherAlMuaiqly128kbps'
};

function ayahAudioUrl(surah, ayahInSurah, reciterKey){
  const folder = RECITER_FOLDERS[reciterKey] || RECITER_FOLDERS.alafasy;
  const s = String(surah).padStart(3,'0');
  const a = String(ayahInSurah).padStart(3,'0');
  return `https://everyayah.com/data/${folder}/${s}${a}.mp3`;
}

function populateSurahList(){
  const sel = document.getElementById('surahSelect');
  sel.innerHTML = '';
  SURAH_META.forEach((s, i) => {
    const num = i + 1;
    const opt = document.createElement('option');
    opt.value = num;
    opt.textContent = `${String(num).padStart(3,'0')} · ${s.name} (${s.ayahs})`;
    sel.appendChild(opt);
  });
}
// Kept as a no-op for backward compatibility with the init call — everyayah.com
// numbering no longer needs a cumulative offset table.
function computeAyahOffsets(){}

/* ================= QURAN AUDIO ENGINE ================= */
let playbackState = 'stopped'; // 'stopped' | 'playing' | 'paused'
let currentAyahIdx = 0;
let totalAyahsInSurah = 0;
let currentSurahNum = null;
let currentReciterKey = null;
let currentAyahsCache = null;
const audioElem = document.getElementById('quranAudio');
const CONTINUOUS_MODE = true; // when a surah finishes, auto-advance to the next one (wraps 114 → 1)

async function fetchSurahText(surahNum){
  try{
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
    const data = await res.json();
    if(data.data && data.data.ayahs) return data.data.ayahs.map(a => a.text);
  }catch(e){
    console.warn('Ayah text fetch failed, using fallback numbering.', e);
  }
  return null;
}

// Main entry point — ALWAYS starts fresh from ayah 1. Called on: first play,
// a changed Surah/Reciter selection, or auto-advance to the next Surah.
async function playRecitation(surahOverride){
  const surahSelectEl = document.getElementById('surahSelect');
  if(!surahSelectEl.options.length){ populateSurahList(); }
  const surahNum = surahOverride || parseInt(surahSelectEl.value);
  surahSelectEl.value = surahNum; // keep the picker in sync during auto-advance
  const reciterKey = document.getElementById('reciterSelect').value;
  const meta = SURAH_META[surahNum - 1];
  const status = document.getElementById('recitationStatus');
  if(!meta){ status.innerHTML = `<span class="text-red-400">⚠️ ${T('surah_not_found')}</span>`; return; }

  totalAyahsInSurah = meta.ayahs;
  currentAyahIdx = 0;
  currentSurahNum = surahNum;
  currentReciterKey = reciterKey;
  playbackState = 'playing';

  let ayahs = await fetchSurahText(surahNum);
  if(!ayahs){
    ayahs = [];
    for(let i=0; i<totalAyahsInSurah; i++) ayahs.push(`﴿${i+1}﴾`);
  }
  currentAyahsCache = ayahs;
  playAyah(surahNum, 0, reciterKey, ayahs);
}

// Smart Play button handler: resumes from the exact paused position if the
// selection hasn't changed; otherwise starts fresh. This fixes the "always
// restarts from the beginning" bug.
function handlePlayButton(){
  const surahSelectEl = document.getElementById('surahSelect');
  const selectedSurah = parseInt(surahSelectEl.value);
  const selectedReciter = document.getElementById('reciterSelect').value;
  if(playbackState === 'paused' && selectedSurah === currentSurahNum && selectedReciter === currentReciterKey){
    audioElem.play();
    playbackState = 'playing';
    document.getElementById('recitationStatus').innerHTML = `▶️ ${T('resumed_status')} · ${T('x_surah')} ${currentSurahNum} · ${T('x_ayah')} ${currentAyahIdx+1}/${totalAyahsInSurah}`;
    updateFloatingWidget(true, `${currentSurahNum}:${currentAyahIdx+1}`);
  } else {
    playRecitation();
  }
}

function playAyah(surah, idx, reciterKey, ayahs){
  if(playbackState !== 'playing') return;
  currentAyahIdx = idx;
  const ayahNum = idx + 1;
  const ayahText = ayahs[idx] || `${T('x_ayah')} ${ayahNum}`;
  const status = document.getElementById('recitationStatus');
  document.getElementById('ayahArabicText').textContent = ayahText;
  document.getElementById('ayahNumberDisplay').textContent = `${T('x_surah')} ${surah} · ${T('x_ayah')} ${ayahNum}/${totalAyahsInSurah}`;

  audioElem.src = ayahAudioUrl(surah, ayahNum, reciterKey);
  audioElem.load();
  audioElem.onended = null;
  audioElem.onerror = null;

  audioElem.play().then(() => {
    status.innerHTML = `▶️ <span class="text-[var(--emerald)]">${T('x_surah')} ${surah}</span> · ${T('x_ayah')} ${ayahNum}/${totalAyahsInSurah}`;
    updateFloatingWidget(true, `${surah}:${ayahNum}`);

    audioElem.onended = () => {
      if(playbackState !== 'playing') return;
      if(idx < totalAyahsInSurah - 1){
        playAyah(surah, idx + 1, reciterKey, ayahs);
      } else if(CONTINUOUS_MODE){
        const next = (surah >= 114) ? 1 : surah + 1;
        status.innerHTML = `✅ ${T('completed_continuing')}`;
        setTimeout(() => { if(playbackState === 'playing') playRecitation(next); }, 600);
      } else {
        stopRecitation();
        status.innerHTML = `<span class="text-[var(--emerald)]">✅ ${T('completed_only')}</span>`;
      }
    };
    audioElem.onerror = () => {
      status.innerHTML = `⏭️ ${T('skipping_ayah')}`;
      setTimeout(() => {
        if(playbackState !== 'playing') return;
        if(idx < totalAyahsInSurah - 1) playAyah(surah, idx + 1, reciterKey, ayahs);
        else if(CONTINUOUS_MODE){ const next = (surah >= 114) ? 1 : surah + 1; playRecitation(next); }
        else stopRecitation();
      }, 300);
    };
  }).catch(() => { audioElem.onerror && audioElem.onerror(new Event('error')); });
}

function pauseRecitation(){
  if(playbackState !== 'playing') return;
  audioElem.pause();
  playbackState = 'paused';
  document.getElementById('recitationStatus').innerHTML = `<span class="text-yellow-300">⏸️ ${T('paused_status')} · ${T('x_ayah')} ${currentAyahIdx+1}/${totalAyahsInSurah}</span>`;
  updateFloatingWidget(false, T('paused_status'));
}

function stopRecitation(){
  audioElem.pause();
  audioElem.currentTime = 0;
  audioElem.onended = null;
  audioElem.onerror = null;
  playbackState = 'stopped';
  currentAyahIdx = 0;
  document.getElementById('recitationStatus').innerHTML = `<span class="text-[var(--ink-dim)]">${T('stopped_status')}</span>`;
  document.getElementById('ayahArabicText').textContent = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
  document.getElementById('ayahNumberDisplay').textContent = '—';
  updateFloatingWidget(false, T('stopped_status'));
}


function updateFloatingWidget(playing, label){
  const fab = document.getElementById('floatingAudioToggle');
  const labelEl = document.getElementById('floatingAudioLabel');
  const btn = document.getElementById('floatingPlayPauseBtn');
  if(playing){
    fab.classList.add('playing');
    labelEl.textContent = label || 'Playing';
    btn.innerHTML = '<i class="fa-solid fa-pause text-xs"></i>';
  } else {
    fab.classList.remove('playing');
    labelEl.textContent = label || T('stopped_status');
    btn.innerHTML = '<i class="fa-solid fa-play text-xs"></i>';
  }
}

function toggleFloatingAudio(forcePlay){
  if(forcePlay === false){ stopRecitation(); return; }
  if(forcePlay === true){ handlePlayButton(); return; }
  if(playbackState === 'playing'){ pauseRecitation(); }
  else { handlePlayButton(); }
}

function toggleFloatingPanel(){
  document.getElementById('floatingAudioPanel').classList.toggle('open');
}
