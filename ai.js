/* ============================================================
   assets/js/ai.js
   Encrypted API-key storage + AI Q&A (Gemini, BYOK)
   Depends on: lang.js
   (Edit only this file to fix/change this feature.)
   ============================================================ */
/* ================= ENCRYPTED API KEY STORAGE (Web Crypto — AES-GCM) =================
   Note on security model: any key derived purely in client-side JS cannot be
   perfectly secret (the derivation logic ships to the browser). This still
   satisfies "encrypted at rest in localStorage" — it protects the key from
   casual inspection, browser extensions reading localStorage directly, or
   someone glancing at devtools > Application > Local Storage. It is NOT a
   substitute for a real backend-held secret. */
const APP_SALT = "qasmi-ecosystem-360-v7-static-salt";

async function deriveKey(){
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(APP_SALT), {name:'PBKDF2'}, false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name:'PBKDF2', salt: enc.encode('qasmi-salt-v1'), iterations: 100000, hash:'SHA-256' },
    keyMaterial, { name:'AES-GCM', length:256 }, false, ['encrypt','decrypt']
  );
}

async function encryptText(plainText){
  const key = await deriveKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder();
  const cipherBuf = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, enc.encode(plainText));
  return { iv: Array.from(iv), data: Array.from(new Uint8Array(cipherBuf)) };
}

async function decryptText(payload){
  const key = await deriveKey();
  const iv = new Uint8Array(payload.iv);
  const data = new Uint8Array(payload.data);
  const plainBuf = await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, data);
  return new TextDecoder().decode(plainBuf);
}

async function saveUserApiKey(){
  const input = document.getElementById('userApiKey');
  const key = input.value.trim();
  if(!key){ alert('Please enter a valid API key.'); return; }
  try{
    const payload = await encryptText(key);
    localStorage.setItem('qasmi_encrypted_api_key', JSON.stringify(payload));
    input.value = '••••••••••••';
    alert('Your API key has been encrypted and saved in this browser only.');
  }catch(err){
    console.error(err);
    alert('Encryption failed — please try again.');
  }
}

async function loadEncryptedApiKeyIndicator(){
  const raw = localStorage.getItem('qasmi_encrypted_api_key');
  const input = document.getElementById('userApiKey');
  if(raw && input){
    input.value = '••••••••••••';
    input.setAttribute('title', 'An encrypted key is already saved in this browser.');
  }
}

/* ================= MODULE 4: REAL AI Q&A (Gemini API, BYOK) =================
   The user's API key is decrypted only in-memory for the duration of the
   request — it is never re-written to storage in plain form and never sent
   anywhere except Google's Gemini endpoint (using the user's own key). */
function appendChatBubble(role, text){
  const history = document.getElementById('aiChatHistory');
  const isUser = role === 'user';
  const bubble = document.createElement('div');
  bubble.className = isUser
    ? 'text-xs bg-[var(--navy-card)] border border-white/10 rounded-lg p-2 ml-6 text-white'
    : 'text-xs bg-[var(--emerald)]/10 border border-[var(--emerald)]/30 rounded-lg p-2 mr-6 text-[var(--ink)]';
  bubble.textContent = text;
  history.appendChild(bubble);
  history.scrollTop = history.scrollHeight;
  return bubble;
}

async function askAI(){
  const input = document.getElementById('aiQuestionInput');
  const question = input.value.trim();
  if(!question) return;

  const raw = localStorage.getItem('qasmi_encrypted_api_key');
  if(!raw){ appendChatBubble('assistant', T('ai_no_key')); return; }

  const btn = document.getElementById('aiAskBtn');
  btn.disabled = true;
  appendChatBubble('user', question);
  input.value = '';
  const thinkingBubble = appendChatBubble('assistant', T('ai_thinking'));

  try{
    const apiKey = await decryptText(JSON.parse(raw));
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: T('ai_system_prompt') }] },
        contents: [{ parts: [{ text: question }] }]
      })
    });

    if(res.status === 400 || res.status === 401 || res.status === 403){
      thinkingBubble.textContent = T('ai_error_key');
      return;
    }
    if(!res.ok){
      thinkingBubble.textContent = T('ai_error_generic');
      return;
    }
    const data = await res.json();
    const answer = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || T('ai_error_generic');
    thinkingBubble.textContent = answer;
  }catch(err){
    console.error('AI request failed:', err);
    thinkingBubble.textContent = T('ai_error_network');
  }finally{
    btn.disabled = false;
  }
}
