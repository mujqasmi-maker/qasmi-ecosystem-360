/* ============================================================
   assets/js/media-player.js
   Hadith & Naat media link player (YouTube/direct)
   Depends on: none
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= HADITH & NAAT MULTIMEDIA PLAYER (universal: YouTube or direct audio/video link) ================= */
function extractYouTubeId(url){
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
  ];
  for(const p of patterns){
    const m = url.match(p);
    if(m) return m[1];
  }
  return null;
}

function loadMediaLink(){
  const input = document.getElementById('mediaUrlInput');
  const url = input.value.trim();
  const box = document.getElementById('mediaPlayerEmbed');
  if(!url){ box.innerHTML = '<span class="text-[9px] text-[var(--ink-dim)]">یوٹیوب یا آڈیو/ویڈیو لنک پیسٹ کریں</span>'; return; }

  const ytId = extractYouTubeId(url);
  if(ytId){
    box.innerHTML = `<iframe class="w-full h-full rounded" src="https://www.youtube.com/embed/${ytId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    localStorage.setItem('qasmi_last_media_link', url);
    return;
  }

  // Not YouTube — try as a direct audio/video file (the <video> tag handles both gracefully).
  box.innerHTML = `<video controls autoplay class="w-full h-full rounded" src="${url}">آپ کا براؤزر یہ فائل چلانے کے قابل نہیں۔</video>`;
  localStorage.setItem('qasmi_last_media_link', url);
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('qasmi_last_media_link');
  if(saved){ document.getElementById('mediaUrlInput').value = saved; }
});
