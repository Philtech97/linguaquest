// Speichert den gesamten Spielstand im Browser (localStorage).
const Storage = (() => {
  const KEY = 'linguaquest-v1';

  const defaults = () => ({
    xp: 0,
    streak: { count: 0, lastDay: null },
    daily: { date: null, xp: 0 },
    cards: {},          // "en:A1:3" -> { box, due, correct, wrong, lastWrong }
    achievements: [],   // IDs freigeschalteter Erfolge
    grammar: {},        // "en:be" -> beste Trefferquote in %
    conj: {},           // "conj:it:parlare:pres" -> Lernstand einer Verb-Zeit-Kombination
    path: {},
    texts: {},          // "it:bar" -> beste Trefferquote der Verständnisfragen           // "it:A1" -> Niveau bestanden, "it:doneCount" -> geschaffte Schritte
    placement: {},      // "en" -> eingestuftes Niveau, z. B. "A2"
    stats: { sessions: 0, answers: 0, correct: 0, bestCombo: 0, conjCorrect: 0, buildCorrect: 0 },
    settings: { lang: 'en', dailyGoal: 50, newPerSession: 8, sessionSize: 15, speaking: true },
  });

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      const d = defaults();
      const s = JSON.parse(raw);
      // Karten aus der allerersten Version (IDs wie "en:A1:3") passen nicht mehr zum Wortschatz
      for (const k of Object.keys(s.cards || {})) if (/^(en|it):[AB][12]:\d+$/.test(k)) delete s.cards[k];
      return { ...d, ...s, settings: { ...d.settings, ...s.settings }, stats: { ...d.stats, ...s.stats } };
    } catch {
      return defaults();
    }
  }

  // Sicherung als Datei herunterladen (z. B. in die iPhone-App "Dateien")
  function exportFile() {
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `linguaquest-backup-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // Sicherung wieder einlesen
  async function importFile(file) {
    const data = JSON.parse(await file.text());
    if (!data || typeof data.cards !== 'object') throw new Error('Keine gültige Sicherung');
    localStorage.setItem(KEY, JSON.stringify(data));
    state = load();
  }

  return {
    get: () => state,
    save: () => localStorage.setItem(KEY, JSON.stringify(state)),
    reset: () => { state = defaults(); localStorage.removeItem(KEY); },
    exportFile, importFile,
  };
})();

// Hilfsfunktion: heutiges Datum als "YYYY-MM-DD" (lokale Zeit)
function today(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toLocaleDateString('sv-SE');
}
