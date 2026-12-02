// Spaced-Repetition-System nach dem Leitner-Prinzip.
//
// Jede Vokabel liegt in einer "Box" (0 = neu, 1–6 = gelernt).
// - Richtig  -> eine Box höher, die Wartezeit bis zur nächsten Abfrage wächst.
// - Falsch   -> zurück in Box 1, kommt sofort (noch in derselben Session) wieder dran.
// So werden schwierige Wörter oft, bekannte Wörter selten wiederholt.
const SRS = (() => {
  // Tage bis zur nächsten Wiederholung je Box
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  const MASTERED_BOX = 4;
  const DAY = 24 * 60 * 60 * 1000;
  const LEVELS = ['A1', 'A2', 'B1', 'B2'];

  // Die Karten-ID hängt am deutschen Wort, damit sie stabil bleibt, wenn neue Wörter dazukommen
  const id = (lang, de) => `${lang}:${de}`;

  let cache = {};
  function base(lang) {
    if (cache[lang]) return cache[lang];
    const out = [];
    for (const lv of LEVELS) {
      for (const e of window.VOCAB[lv] || []) {
        const ex = lang === 'en' ? e[3] : e[4];
        out.push({
          id: id(lang, e[0]), lang, level: lv,
          de: e[0],
          target: lang === 'en' ? e[1] : e[2],
          example: ex,                                   // mit [Markierung]
          exampleDe: e[5],
          cloze: (ex.match(/\[([^\]]+)\]/) || [])[1] || '', // das markierte Wort
        });
      }
    }
    return (cache[lang] = out);
  }

  // Alle Wörter einer Sprache (optional nur ein Niveau) inkl. aktuellem Lernstand
  function words(lang, level = null) {
    const cards = Storage.get().cards;
    return base(lang)
      .filter(w => !level || w.level === level)
      .map(w => ({ ...w, card: cards[w.id] || null }));
  }

  // Status eines Wortes für die Anzeige:
  //   new      – noch nie geübt
  //   hard     – zuletzt falsch beantwortet
  //   learning – 1× richtig (Box 1–2)
  //   solid    – 2× an verschiedenen Tagen richtig (Box 3)
  //   mastered – 3× oder öfter richtig (ab Box 4)
  function status(card) {
    if (!card) return 'new';
    if (card.lastWrong) return 'hard';
    if (card.box >= MASTERED_BOX) return 'mastered';
    if (card.box === MASTERED_BOX - 1) return 'solid';
    return 'learning';
  }

  const isDue = (card, now = Date.now()) => !!card && card.due <= now;

  // Zusammenfassung: wie viel kann ich, wie viel nicht?
  function summary(lang, level = null) {
    const list = words(lang, level);
    const s = { total: list.length, new: 0, learning: 0, solid: 0, hard: 0, mastered: 0, due: 0 };
    for (const w of list) {
      s[status(w.card)]++;
      if (isDue(w.card)) s.due++;
    }
    return s;
  }

  // Antwort verarbeiten und Box/Fälligkeit aktualisieren.
  // retry = das Wort war in dieser Session schon einmal falsch
  // store: "cards" für Vokabeln, "conj" für Verbformen
  function answer(wordId, correct, retry = false, store = "cards") {
    const st = Storage.get();
    const cards = st[store] || (st[store] = {});
    const isNew = !cards[wordId];
    const c = cards[wordId] || { box: 0, due: 0, correct: 0, wrong: 0, lastWrong: false };

    // Vorgezogen geübt (noch nicht fällig) und richtig: zählt, verändert aber den Plan nicht
    if (correct && !isNew && !retry && c.due > Date.now()) {
      c.correct++;
      Storage.save();
      return c;
    }

    if (correct && retry) {
      // Nach einem Fehler richtig: bleibt in Box 1, kommt morgen wieder, gilt noch als unsicher
      c.box = 1;
      c.correct++;
    } else if (correct) {
      // Ein neues Wort, das man sofort weiß, springt direkt in Box 2
      c.box = Math.min(c.box + (isNew ? 2 : 1), INTERVALS.length - 1);
      c.correct++;
      c.lastWrong = false;
    } else {
      c.box = 1;
      c.wrong++;
      c.lastWrong = true;
    }
    c.due = Date.now() + (correct ? INTERVALS[c.box] * DAY : 0);
    cards[wordId] = c;
    Storage.save();
    return c;
  }

  // Wörter als "wahrscheinlich bekannt" markieren (nach dem Einstufungstest).
  // Sie kommen verteilt über die nächsten Wochen zur Bestätigung dran.
  function markKnown(list, box, spreadDays) {
    const cards = Storage.get().cards;
    list.forEach((w, i) => {
      if (cards[w.id]) return;
      const offset = 1 + Math.floor((i / list.length) * spreadDays);
      cards[w.id] = { box, due: Date.now() + offset * DAY, correct: 1, wrong: 0, lastWrong: false };
    });
    Storage.save();
  }

  // Stellt eine Lernsession zusammen: zuerst fällige Wiederholungen, dann neue Wörter.
  // Ohne festes Niveau kommen neue Wörter ab dem eingestuften Niveau.
  function buildSession(lang, level, { size, newCount, startLevel = 'A1', ids = null }) {
    let list = words(lang, level);
    if (ids) { const set = new Set(ids); list = list.filter(w => set.has(w.id)); }
    const due = list.filter(w => isDue(w.card))
      .sort((a, b) => (b.card.lastWrong - a.card.lastWrong) || (a.card.box - b.card.box));
    let fresh = list.filter(w => !w.card);
    if (!level) {
      const start = LEVELS.indexOf(startLevel);
      const rank = w => { const i = LEVELS.indexOf(w.level); return i >= start ? i - start : 10 + i; };
      fresh = fresh.sort((a, b) => rank(a) - rank(b));
    }
    const session = due.slice(0, size);
    const newSlots = Math.min(newCount, size - session.length);
    session.push(...fresh.slice(0, Math.max(0, newSlots)));
    // Nichts fällig und nichts Neues mehr: trotzdem üben lassen –
    // die Wörter, die als Nächstes drankämen (bzw. die schwächsten), werden vorgezogen
    if (!session.length) {
      const early = list.filter(w => w.card)
        .sort((a, b) => (a.card.box - b.card.box) || (a.card.due - b.card.due))
        .slice(0, Math.min(10, size));
      const res = shuffle(early);
      res.early = true;
      return res;
    }
    return shuffle(session);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  return { LEVELS, MASTERED_BOX, isDue, words, status, summary, answer, markKnown, buildSession, shuffle };
})();

// Beispielsatz: [Wort] fett darstellen bzw. für die Sprachausgabe säubern
const exampleHtml = ex => ex.replace(/\[([^\]]+)\]/, '<b>$1</b>');
const exampleText = ex => ex.replace(/[\[\]]/g, '');

// Fortschrittsbalken mit allen Lernstufen (für Vokabeln und Verben)
//   s: Zusammenfassung mit total/new/hard/learning/solid/mastered
//   unit: z. B. "Wörter" oder "Verben" (nur für die Erklärung)
const STAGES = [
  { key: 'mastered', label: 'Kann ich', color: 'var(--mastered)', hint: '3×+ richtig' },
  { key: 'solid', label: 'Fast sicher', color: 'var(--solid)', hint: '2× richtig' },
  { key: 'learning', label: 'Am Lernen', color: 'var(--learning)', hint: '1× richtig' },
  { key: 'hard', label: 'Üben!', color: 'var(--danger)', hint: 'zuletzt falsch' },
  { key: 'new', label: 'Neu', color: 'var(--new)', hint: 'noch nicht geübt' },
];
function stageBar(s, withLegend = true, withHints = false) {
  const p = n => (s.total ? ((n || 0) / s.total) * 100 : 0);
  const bar = `<div class="stack">${STAGES.filter(x => x.key !== 'new')
    .map(x => `<div style="width:${p(s[x.key])}%; background:${x.color}"></div>`).join('')}</div>`;
  if (!withLegend) return bar;
  return bar + `<div class="legend">${STAGES.map(x =>
    `<span><i class="dot" style="background:${x.color}"></i>${x.label}: <b>${s[x.key] || 0}</b>${withHints ? ` <span class="legend-hint">(${x.hint})</span>` : ''}</span>`).join('')}</div>`;
}
