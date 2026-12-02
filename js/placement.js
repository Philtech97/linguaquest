// Einstufungstest: prüft Niveau für Niveau Wortschatz, Grammatik und Verben.
// Pro Niveau 14 Fragen (8 Vokabeln, 4 Grammatik, 2 Verbformen). Ab 11 richtigen geht es eine Stufe höher.
//
// Ergebnis:
//   - Startniveau = erstes nicht bestandenes Niveau (oder B2, wenn alles bestanden wurde)
//   - Niveaus UNTER dem Startniveau gelten als bekannt: Wörter werden über 30 Tage verteilt zur
//     Bestätigung abgefragt, im Lernpfad werden diese Niveaus übersprungen
//   - Im Startniveau selbst lernt man neue Wörter – so gibt es immer etwas zu tun
const Placement = (() => {
  const N_VOCAB = 8, N_GRAMMAR = 4, N_VERBS = 2;
  const PER_LEVEL = N_VOCAB + N_GRAMMAR + N_VERBS;
  const PASS = 11;
  const L = SRS.LEVELS;
  const st = () => Storage.get();

  // Gibt es in dieser Sprache schon Fortschritt?
  function hasProgress(lang) {
    const s = st();
    return Object.keys(s.cards).some(k => k.startsWith(lang + ':'))
      || Object.keys(s.conj || {}).some(k => k.startsWith(`conj:${lang}:`))
      || Object.keys(s.path || {}).some(k => k.startsWith(lang + ':') && s.path[k] === true);
  }

  // Fortschritt einer Sprache zurücksetzen (die andere Sprache bleibt unberührt)
  function resetLang(lang) {
    const s = st();
    for (const k of Object.keys(s.cards)) if (k.startsWith(lang + ':')) delete s.cards[k];
    for (const k of Object.keys(s.conj || {})) if (k.startsWith(`conj:${lang}:`)) delete s.conj[k];
    for (const k of Object.keys(s.grammar || {})) if (k.startsWith(lang + ':')) delete s.grammar[k];
    for (const k of Object.keys(s.path || {})) if (k.startsWith(lang + ':')) delete s.path[k];
    delete s.placement[lang];
    Storage.save();
  }

  function intro(lang) {
    const warn = hasProgress(lang);
    document.getElementById('app').innerHTML = `
      <div class="card pop">
        <h2>🧭 Einstufungstest ${langName(lang)}</h2>
        <p>Pro Niveau bekommst du <b>${PER_LEVEL} Fragen</b>: ${N_VOCAB} zum Wortschatz, ${N_GRAMMAR} zur Grammatik und ${N_VERBS} zu Verbformen.
           Wir starten bei A1. Ab ${PASS} richtigen Antworten geht es ein Niveau höher, sonst ist der Test beendet.</p>
        <p class="muted">Danach startest du auf dem passenden Niveau. Die Niveaus darunter werden im Lernpfad übersprungen,
           ihre Wörter kommen in den nächsten Wochen kurz zur Bestätigung dran.</p>
        <p class="muted">Bitte nicht raten – tippe lieber „Weiß ich nicht", dann wird das Ergebnis genauer.</p>
        ${warn ? `<div class="conj-note">⚠️ Du hast in ${langName(lang)} schon Fortschritt. Wenn du das Ergebnis übernimmst,
          wird dein bisheriger ${langName(lang)}-Fortschritt <b>zurückgesetzt</b> und neu eingestuft. XP, Streak und Erfolge bleiben.</div>` : ''}
        <button class="btn big" id="startTest" style="margin-top:14px">Los geht's</button>
      </div>`;
    document.getElementById('startTest').onclick = () => run(lang);
  }

  // ---------- Fragen eines Niveaus zusammenstellen ----------
  function questionsFor(lang, lv) {
    const li = L.indexOf(lv);
    const qs = [];

    // Wortschatz: Deutsch -> Fremdsprache
    const words = SRS.words(lang, lv);
    for (const w of SRS.shuffle(words).slice(0, N_VOCAB)) {
      const pool = words.filter(x => x.id !== w.id && !similarWords(x, w));
      qs.push({ kind: 'vocab', w, right: [w.target],
        options: SRS.shuffle([w.target, ...SRS.shuffle(pool).slice(0, 3).map(x => x.target)]),
        html: `<div class="prompt-sub">Wortschatz</div><div class="word">${w.de}</div>
               <div class="translation">Wie heißt das auf ${langName(lang)}?</div>` });
    }

    // Grammatik: Lückensätze aus den Lektionen dieses Niveaus (aus möglichst verschiedenen Themen)
    const topics = SRS.shuffle((window.GRAMMAR[lang] || []).filter(t => t.level === lv));
    const exercises = [];
    for (let round = 0; exercises.length < N_GRAMMAR && round < 10; round++) {
      for (const t of topics) {
        const ex = SRS.shuffle(t.exercises).find(e => !exercises.some(x => x.e === e));
        if (ex && exercises.length < N_GRAMMAR) exercises.push({ t, e: ex });
      }
    }
    for (const { t, e } of exercises) {
      const [sentence, opts, de] = e;
      qs.push({ kind: 'grammar', right: [opts[0]], options: SRS.shuffle(opts),
        html: `<div class="prompt-sub">Grammatik · ${t.title}</div>
               <div class="sentence">${sentence.replace('___', '<span class="gap">_____</span>')}</div>
               <div class="muted">${de}</div>` });
    }

    // Verbformen: Zeiten bis zu diesem Niveau, bevorzugt die Zeiten genau dieses Niveaus
    const tenses = Conj.TENSES[lang].filter(t => L.indexOf(t.level) <= li);
    const levelTenses = tenses.filter(t => t.level === lv);
    for (let i = 0; i < N_VERBS && tenses.length; i++) {
      const pickFrom = levelTenses.length && i === 0 ? levelTenses : tenses;
      const t = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      const verbs = Conj.verbsFor(lang, t.id).filter(v => L.indexOf(v.level) <= li);
      const v = verbs[Math.floor(Math.random() * verbs.length)];
      const all = Conjugator[lang](v, t.id);
      const p = Math.floor(Math.random() * all.length);
      const right = all[p];
      const wrong = SRS.shuffle([...new Set(all.filter((_, j) => j !== p).map(a => a[0]))].filter(x => !right.includes(x))).slice(0, 3);
      const person = Conj.personsOf(lang, t.id)[p];
      qs.push({ kind: 'verbs', right, options: SRS.shuffle([right[0], ...wrong]),
        html: `<div class="prompt-sub">Verben · ${t.name}</div>
               ${t.id === 'forms'
                 ? `<div class="word">${v.inf}</div><div class="translation">${v.de} → <b>${person}</b>?</div>`
                 : `<div class="conj-prompt">${t.pre ? `<span class="muted">${t.pre}</span> ` : ''}<b>${person}</b> <span class="gap">_____</span></div>
                    <div class="translation">${v.inf} · ${v.de}</div>`}` });
    }
    return SRS.shuffle(qs);
  }

  // ---------- Test durchführen ----------
  function run(lang) {
    const results = {}; // Niveau -> { correct, parts, vocabAnswers }
    let li = 0, qi = 0, questions = [];

    const nextLevel = () => {
      questions = questionsFor(lang, L[li]);
      results[L[li]] = { correct: 0, total: questions.length,
        parts: { vocab: [0, 0], grammar: [0, 0], verbs: [0, 0] }, vocabAnswers: [] };
      qi = 0;
      ask();
    };

    const ask = () => {
      const lv = L[li];
      const q = questions[qi];
      const step = li * PER_LEVEL + qi;
      document.getElementById('app').innerHTML = `
        <div class="session-head">
          <button class="btn secondary" id="quitBtn">✕</button>
          <div class="session-progress"><div style="width:${(step / (L.length * PER_LEVEL)) * 100}%"></div></div>
          <div class="combo">${lv}</div>
        </div>
        <div class="card question pop">
          <div class="prompt-label">Einstufung ${lv} · Frage ${qi + 1}/${questions.length}</div>
          ${q.html}
          <div class="options">${q.options.map(o => `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>
          <button class="link-btn" id="dunno">Weiß ich nicht</button>
        </div>`;
      document.getElementById('quitBtn').onclick = () => App.go('home');
      const answer = ok => {
        const r = results[lv];
        r.parts[q.kind][1]++;
        if (ok) { r.correct++; r.parts[q.kind][0]++; }
        if (q.kind === 'vocab') r.vocabAnswers.push({ w: q.w, ok });
        qi++;
        if (qi < questions.length) return ask();
        // Niveau ausgewertet: weiter, wenn bestanden und es noch ein höheres gibt
        if (r.correct >= PASS && li < L.length - 1) { li++; nextLevel(); }
        else finish(lang, results);
      };
      document.querySelectorAll('.option').forEach(b => b.onclick = () => answer(q.right.includes(b.dataset.val)));
      document.getElementById('dunno').onclick = () => answer(false);
    };

    nextLevel();
  }

  function finish(lang, results) {
    const tested = Object.keys(results);
    const passed = tested.filter(lv => results[lv].correct >= PASS);
    // Startniveau = erstes nicht bestandenes Niveau (oder B2, wenn alles bestanden)
    const start = L.find(lv => !passed.includes(lv)) || 'B2';
    // Als bekannt gelten nur die Niveaus UNTER dem Startniveau
    const known = passed.filter(lv => L.indexOf(lv) < L.indexOf(start));
    const part = (r, k) => `${r.parts[k][0]}/${r.parts[k][1]}`;

    document.getElementById('app').innerHTML = `
      <div class="card result pop">
        <h2>🧭 Dein Ergebnis</h2>
        <div class="big-num">${start}</div>
        <p class="muted">Hier startet dein ${langName(lang)}-Training.</p>
        <table class="conj-table placement-table">
          <tr><td></td><td class="muted small">Wörter</td><td class="muted small">Gramm.</td><td class="muted small">Verben</td><td></td></tr>
          ${tested.map(lv => {
            const r = results[lv];
            const ok = r.correct >= PASS;
            return `<tr><td><b>${lv}</b></td><td>${part(r, 'vocab')}</td><td>${part(r, 'grammar')}</td><td>${part(r, 'verbs')}</td>
              <td><span class="status ${ok ? 'mastered' : 'hard'}">${ok ? 'bestanden' : 'üben'}</span></td></tr>`;
          }).join('')}
        </table>
        <p class="muted small">${known.length ? `Übersprungen werden: ${known.join(', ')}.` : 'Du startest ganz am Anfang.'}
          ${passed.includes(start) ? `${start} hast du auch bestanden – die neuen Wörter dort lernst du trotzdem Schritt für Schritt.` : ''}</p>
        <button class="btn big" id="applyBtn">Übernehmen & loslegen</button>
      </div>`;

    document.getElementById('applyBtn').onclick = () => {
      if (hasProgress(lang)) resetLang(lang);
      const s = st();
      s.placement[lang] = start;
      // Im Test richtig beantwortete Wörter gelten als gelernt (Box 3)
      const right = tested.flatMap(lv => results[lv].vocabAnswers.filter(a => a.ok).map(a => a.w));
      SRS.markKnown(right, 3, 10);
      // Restliche Wörter der bekannten Niveaus: wahrscheinlich bekannt (Box 2), verteilt über 30 Tage
      const rest = known.flatMap(lv => SRS.words(lang, lv)).filter(w => !s.cards[w.id]);
      SRS.markKnown(rest, 2, 30);
      Path.markLevelsPassed(lang, known);
      Game.addXp(30);
      Game.checkAchievements();
      toast(`🧭 Startniveau ${start} gespeichert`);
      App.go('home');
    };
  }

  return { intro };
})();
