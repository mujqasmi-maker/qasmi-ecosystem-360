/* ============================================================
   assets/js/recorder.js
   Voice recorder
   Depends on: none
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= VOICE RECORDER ================= */
let mediaRecorder;
let recordedChunks = [];
let isRecording = false;
let recordingBlobs = [];

async function startRecording(){
  const recordBtn = document.getElementById('recordBtn');
  const stopBtn = document.getElementById('stopRecordBtn'); // BUG FIX: was 'stopBtn' (didn't exist)
  const statusEl = document.getElementById('recordingStatus');
  try{
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm;codecs=opus' });
    mediaRecorder.ondataavailable = (e) => { if(e.data.size > 0) recordedChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'audio/webm' });
      recordedChunks = [];
      if(blob.size > 0){ recordingBlobs.push(blob); addRecordingToList(blob); }
      stream.getTracks().forEach(track => track.stop());
      recordBtn.disabled = false;
      stopBtn.disabled = true;
      recordBtn.innerHTML = `<i class="fa-solid fa-circle-dot text-red-400"></i> ${T('record_btn')}`;
      statusEl.innerHTML = `✅ ${T('recording_saved')} (${(blob.size/1024).toFixed(1)} KB)`;
      recordBtn.classList.remove('recording-active');
      isRecording = false;
    };
    mediaRecorder.start();
    isRecording = true;
    recordBtn.disabled = true;
    stopBtn.disabled = false;
    recordBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${T('recording_live')}`;
    statusEl.innerHTML = `<span class="text-red-400">🔴 ${T('recording_live')}</span>`;
    recordBtn.classList.add('recording-active');
  }catch(err){
    alert(T('mic_denied'));
    console.error('Mic error:', err);
    recordBtn.disabled = false;
    stopBtn.disabled = true; // BUG FIX: correct element reference
  }
}

function stopRecording(){
  if(mediaRecorder && isRecording){
    mediaRecorder.stop();
    isRecording = false;
    document.getElementById('recordBtn').disabled = false;
    document.getElementById('stopRecordBtn').disabled = true;
    document.getElementById('recordBtn').innerHTML = `<i class="fa-solid fa-circle-dot text-red-400"></i> ${T('record_btn')}`;
    document.getElementById('recordBtn').classList.remove('recording-active');
  }
}

function addRecordingToList(blob){
  const container = document.getElementById('recordingsListContainer');
  const emptyMsg = container.querySelector('.italic');
  if(emptyMsg) container.innerHTML = '';
  const index = recordingBlobs.length - 1;
  const div = document.createElement('div');
  div.className = 'recording-list-item';
  div.innerHTML = `
    <span class="text-[10px] text-white truncate max-w-[90px]">Recording #${index+1}</span>
    <div class="flex gap-1">
      <button onclick="playRecording(${index})" class="text-[var(--gold)] text-[10px] hover:text-white"><i class="fa-solid fa-play"></i></button>
      <button onclick="downloadRecording(${index})" class="text-[var(--emerald)] text-[10px] hover:text-white"><i class="fa-solid fa-download"></i></button>
    </div>`;
  container.appendChild(div);
}

function playRecording(index){
  const blob = recordingBlobs[index];
  if(!blob) return;
  new Audio(URL.createObjectURL(blob)).play().catch(() => alert('Could not play recording.'));
}

function downloadRecording(index){
  const blob = recordingBlobs[index];
  if(!blob) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `recording-${index+1}.webm`;
  a.click();
}
