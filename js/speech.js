// Aussprache über die im Browser/Betriebssystem eingebauten Stimmen (Web Speech API).
const Speech = (() => {
  const LOCALES = { en: ['en-GB', 'en-US', 'en'], it: ['it-IT', 'it'] };
  let voices = [];

  function loadVoices() { voices = speechSynthesis.getVoices(); }
  if ('speechSynthesis' in window) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(lang) {
    for (const loc of LOCALES[lang]) {
      const matches = voices.filter(v => v.lang.replace('_', '-').startsWith(loc));
      // Bevorzugt hochwertige Stimmen (z. B. "Premium"/"Enhanced" auf dem Mac)
      const best = matches.find(v => /premium|enhanced|natural/i.test(v.name)) || matches[0];
      if (best) return best;
    }
    return null;
  }

  function speak(text, lang) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    // "the gift / the present" -> beide Varianten mit kurzer Pause vorlesen
    const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ', '));
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.lang = v ? v.lang : LOCALES[lang][0];
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }

  // ---------- Spracherkennung (für Sprechübungen) ----------
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canListen = () => !!Recognition;

  // Hört einmal zu und liefert die erkannten Varianten (mehrere Vermutungen)
  function listen(lang) {
    return new Promise((resolve, reject) => {
      const r = new Recognition();
      r.lang = LOCALES[lang][0];
      r.interimResults = false;
      r.maxAlternatives = 5;
      let done = false;
      r.onresult = e => {
        done = true;
        resolve([...e.results[0]].map(a => a.transcript));
      };
      r.onerror = e => { if (!done) { done = true; reject(e.error || 'error'); } };
      r.onend = () => { if (!done) { done = true; resolve([]); } };
      r.start();
    });
  }

  const canSpeak = () => 'speechSynthesis' in window;

  return { speak, canSpeak, canListen, listen };
})();

// Ein Lautsprecher-Button als HTML
function speakBtn(text, lang, big = false) {
  const t = text.replace(/"/g, '&quot;');
  return `<button class="speak${big ? ' lg' : ''}" data-speak="${t}" data-lang="${lang}" title="Aussprache anhören">🔊</button>`;
}
