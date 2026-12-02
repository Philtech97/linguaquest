// Einstufungstest: prüft Niveau für Niveau je 8 Wörter.
// Ab 6 von 8 richtig gilt ein Niveau als bestanden und es geht eine Stufe höher.
const Placement = (() => {
  const PER_LEVEL = 8, PASS = 6;

  function intro(lang) {
    document.getElementById('app').innerHTML = `
      <div class="card pop">
        <h2>🧭 Einstufungstest ${langName(lang)}</h2>
        <p>Ich frage dich pro Niveau ${PER_LEVEL} Wörter ab – zuerst A1, dann immer schwerer.
           Sobald es zu schwer wird, hören wir auf. Das dauert nur ein paar Minuten.</p>
        <p class="muted">Danach startet dein Training auf dem passenden Niveau. Wörter aus den Niveaus,
           die du schon kannst, werden als „wahrscheinlich bekannt" markiert und in den nächsten Wochen
           nur kurz zur Bestätigung abgefragt.</p>
        <p class="muted">Rate nicht – tippe lieber „Weiß ich nicht", dann wird das Ergebnis genauer.</p>
        <button class="btn big" id="startTest">Los geht's</button>
      </div>`;
    document.getElementById('startTest').onclick = () => run(lang);
  }

  function run(lang) {
    const results = {}; // Niveau -> { correct, words: [{w, ok}] }
    let li = 0, qi = 0, questions = [];

    const nextLevel = () => {
      const lv = SRS.LEVELS[li];
      questions = SRS.shuffle(SRS.words(lang, lv)).slice(0, PER_LEVEL);
      results[lv] = { correct: 0, answers: [] };
      qi = 0;
      ask();
    };

    const ask = () => {
      const lv = SRS.LEVELS[li];
      const w = questions[qi];
      const pool = SRS.words(lang, lv).filter(x => x.id !== w.id && !similarWords(x, w));
      const opts = SRS.shuffle([w.target, ...SRS.shuffle(pool).slice(0, 3).map(x => x.target)]);
      const total = SRS.LEVELS.length * PER_LEVEL;
      const step = li * PER_LEVEL + qi;
      document.getElementById('app').innerHTML = `
        <div class="session-head">
          <button class="btn secondary" id="quitBtn">✕</button>
          <div class="session-progress"><div style="width:${step / total * 100}%"></div></div>
          <div class="combo">${lv}</div>
        </div>
        <div class="card question pop">
          <div class="prompt-label">Einstufung ${lv} · Frage ${qi + 1}/${PER_LEVEL}</div>
          <div class="word">${w.de}</div>
          <div class="options">${opts.map(o => `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>
          <button class="link-btn" id="dunno">Weiß ich nicht</button>
        </div>`;
      document.getElementById('quitBtn').onclick = () => App.go('home');
      const answer = ok => {
        results[lv].answers.push({ w, ok });
        if (ok) results[lv].correct++;
        qi++;
        if (qi < PER_LEVEL) return ask();
        // Niveau ausgewertet
        if (results[lv].correct >= PASS && li < SRS.LEVELS.length - 1) { li++; nextLevel(); }
        else finish(lang, results);
      };
      document.querySelectorAll('.option').forEach(b => b.onclick = () => answer(b.dataset.val === w.target));
      document.getElementById('dunno').onclick = () => answer(false);
    };

    nextLevel();
  }

  function finish(lang, results) {
    const tested = Object.keys(results);
    const passed = tested.filter(lv => results[lv].correct >= PASS);
    // Startniveau = erstes nicht bestandenes Niveau (oder B2, wenn alles bestanden)
    const start = SRS.LEVELS.find(lv => !passed.includes(lv)) || 'B2';

    document.getElementById('app').innerHTML = `
      <div class="card result pop">
        <h2>🧭 Dein Ergebnis</h2>
        <div class="big-num">${start}</div>
        <p class="muted">Hier startet dein ${langName(lang)}-Training.</p>
        <ul class="word-list" style="text-align:left; margin:16px 0">
          ${tested.map(lv => `<li><b style="width:40px">${lv}</b>
            <span class="tgt">${results[lv].correct} / ${PER_LEVEL} richtig</span>
            <span class="status ${results[lv].correct >= PASS ? 'mastered' : 'hard'}">${results[lv].correct >= PASS ? 'bestanden' : 'üben'}</span></li>`).join('')}
        </ul>
        <button class="btn big" id="applyBtn">Übernehmen & loslegen</button>
      </div>`;

    document.getElementById('applyBtn').onclick = () => {
      const st = Storage.get();
      st.placement[lang] = start;
      Path.markLevelsPassed(lang, passed);
      // Im Test richtig beantwortete Wörter gelten als gelernt (Box 3)
      const right = tested.flatMap(lv => results[lv].answers.filter(a => a.ok).map(a => a.w));
      SRS.markKnown(right, 3, 10);
      // Restliche Wörter bestandener Niveaus: wahrscheinlich bekannt (Box 2), verteilt über 30 Tage
      const rest = passed.flatMap(lv => SRS.words(lang, lv)).filter(w => !st.cards[w.id]);
      SRS.markKnown(rest, 2, 30);
      Game.addXp(30);
      Game.checkAchievements();
      toast(`🧭 Startniveau ${start} gespeichert`);
      App.go('home');
    };
  }

  return { intro };
})();
