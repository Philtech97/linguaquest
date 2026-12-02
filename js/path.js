// Lernpfad: führt Schritt für Schritt durch Wortschatz, Grammatik und Konjugation – von A1 bis B2.
//
// Aufbau pro Niveau:
//   - Wortschatz-Pakete (je 25 Wörter, in der Reihenfolge des Wortschatzes)
//   - Grammatik-Lektionen des Niveaus (immer VOR den passenden Verbübungen)
//   - Konjugations-Einheiten (je bis zu 12 Verben einer Zeit)
//   - Abschlusstest (ab 80 % ist das Niveau geschafft – man kann ihn auch vorziehen und überspringen)
// Grammatik und Verben werden gleichmäßig zwischen die Wortschatz-Pakete verteilt.
// Ein Schritt ist geschafft, wenn alle Inhalte mindestens einmal richtig beantwortet wurden.
const Path = (() => {
  const PACK = 25, VERB_CHUNK = 12, CHECK_Q = 20, CHECK_PASS = 0.8;
  const BUILD_EVERY = 3, BUILD_N = 8; // nach je 3 Wortpaketen: 8 Sätze bauen
  const L = SRS.LEVELS;
  const cache = {};
  const st = () => Storage.get();
  const pstate = () => st().path || (st().path = {});
  const levelPassed = (lang, lv) => pstate()[`${lang}:${lv}`] === true;

  // ---------- Pfad aus den Inhalten erzeugen ----------
  function build(lang) {
    if (cache[lang]) return cache[lang];
    const steps = [];
    for (const lv of L) {
      const li = L.indexOf(lv);
      const words = SRS.words(lang, lv);
      const vocab = [];
      let sinceBuild = [];
      const pushBuild = () => {
        const k = vocab.filter(s => s.type === 'build').length;
        vocab.push({ id: `b:${lv}:${k}`, type: 'build', level: lv, icon: '🧩', title: `Sätze bauen · ${lv} Teil ${k + 1}`,
          sub: `${BUILD_N} Beispielsätze mit den Wörtern aus den letzten Paketen`, ids: sinceBuild, key: `${lang}:b:${lv}:${k}` });
        sinceBuild = [];
      };
      for (let i = 0; i < words.length; i += PACK) {
        const chunk = words.slice(i, i + PACK);
        vocab.push({ id: `v:${lv}:${i / PACK}`, type: 'vocab', level: lv, icon: '📚',
          title: `Wortschatz ${lv} · Paket ${i / PACK + 1}`,
          sub: chunk.slice(0, 4).map(w => w.de).join(', ') + ' …', ids: chunk.map(w => w.id) });
        sinceBuild.push(...chunk.map(w => w.id));
        if ((i / PACK + 1) % BUILD_EVERY === 0) pushBuild();
      }
      if (sinceBuild.length) pushBuild();
      // Grammatik zuerst, damit die Regel vor der Verbübung erklärt ist
      const others = (window.GRAMMAR[lang] || []).filter(g => g.level === lv).map(g => ({
        id: `g:${g.id}`, type: 'grammar', level: lv, icon: '📐', title: g.title, sub: 'Grammatik-Lektion', topic: g.id }));
      // Lese- und Hörtexte des Niveaus
      for (const tx of Texts.list(lang).filter(x => x.level === lv)) {
        others.push({ id: `t:${tx.id}`, type: 'text', level: lv, icon: tx.type === 'dialog' ? '💬' : '📖',
          title: tx.title, sub: tx.type === 'dialog' ? 'Dialog anhören & verstehen' : 'Text lesen & verstehen', textId: tx.id });
      }
      // Konjugation: jede Kombination Verb + Zeit kommt genau einmal vor –
      // auf dem höheren der beiden Niveaus (Verb-Niveau bzw. Zeit-Niveau)
      for (const t of Conj.TENSES[lang]) {
        const ti = L.indexOf(t.level);
        if (ti > li) continue;
        const verbs = Conj.verbsFor(lang, t.id).filter(v => (ti === li ? L.indexOf(v.level) <= li : v.level === lv));
        for (let i = 0; i < verbs.length; i += VERB_CHUNK) {
          const ch = verbs.slice(i, i + VERB_CHUNK);
          const parts = Math.ceil(verbs.length / VERB_CHUNK);
          others.push({ id: `c:${t.id}:${lv}:${i / VERB_CHUNK}`, type: 'conj', level: lv, icon: '🔤',
            title: `${t.name}${parts > 1 ? ` · Teil ${i / VERB_CHUNK + 1}/${parts}` : ''}`,
            sub: ch.slice(0, 4).map(v => v.inf).join(', ') + (ch.length > 4 ? ' …' : ''), tense: t.id, verbs: ch.map(v => v.inf) });
        }
      }
      // Gleichmäßig mischen: nach jedem Wortschatz-Paket ein Teil der übrigen Schritte
      let placed = 0;
      vocab.forEach((v, i) => {
        steps.push(v);
        const target = Math.round(((i + 1) * others.length) / vocab.length);
        while (placed < target) steps.push(others[placed++]);
      });
      while (placed < others.length) steps.push(others[placed++]);
      steps.push({ id: `x:${lv}`, type: 'check', level: lv, icon: '🏁', title: `Abschlusstest ${lv}`,
        sub: `${CHECK_Q} Fragen · ab ${CHECK_PASS * 100} % geschafft` });
    }
    return (cache[lang] = steps);
  }

  // ---------- Fortschritt ----------
  function progress(lang, step) {
    const s = st();
    switch (step.type) {
      case 'vocab': return { done: step.ids.filter(id => s.cards[id] && s.cards[id].correct > 0).length, total: step.ids.length };
      case 'grammar': return { done: (s.grammar[`${lang}:${step.topic}`] || 0) >= 80 ? 1 : 0, total: 1 };
      case 'conj': return { done: step.verbs.filter(inf => { const c = s.conj[`conj:${lang}:${inf}:${step.tense}`]; return c && c.correct > 0; }).length, total: step.verbs.length };
      case 'check': return { done: levelPassed(lang, step.level) ? 1 : 0, total: 1 };
      case 'build': return { done: Math.min((s.path || {})[step.key] || 0, BUILD_N), total: BUILD_N };
      case 'text': return { done: Texts.isDone(lang, step.textId) ? 1 : 0, total: 1 };
    }
  }
  const isDone = (lang, step) => levelPassed(lang, step.level) || (p => p.done >= p.total)(progress(lang, step));

  function overview(lang) {
    const steps = build(lang);
    const doneFlags = steps.map(s => isDone(lang, s));
    let current = doneFlags.indexOf(false);
    if (current === -1) current = steps.length; // alles geschafft
    return { steps, doneFlags, current, doneCount: doneFlags.filter(Boolean).length };
  }

  function isUnlocked(o, i) {
    if (i <= o.current) return true;
    // Den Abschlusstest des aktuellen Niveaus darf man vorziehen (Niveau überspringen)
    const cur = o.steps[o.current];
    return !!cur && o.steps[i].type === 'check' && o.steps[i].level === cur.level;
  }

  // ---------- Schritt starten ----------
  function startStep(lang, step) {
    switch (step.type) {
      case 'vocab': return Trainer.start(lang, step.level, { words: step.ids, back: 'path' });
      case 'grammar': return Grammar.openTopic(lang, step.topic, 'path');
      case 'conj': return Conj.start(lang, step.tense, { verbs: step.verbs, back: 'path' });
      case 'check': return checkpoint(lang, step.level);
      case 'build': return Build.start(lang, { ids: step.ids, stepKey: step.key, back: 'path' });
      case 'text': return Texts.open(lang, step.textId, 'path');
    }
  }

  // Nach jeder Übung: neu geschaffte Schritte feiern
  function afterActivity(lang) {
    const o = overview(lang);
    const key = `${lang}:doneCount`;
    const before = pstate()[key] || 0;
    if (o.doneCount > before) {
      const finished = o.steps.filter((s, i) => o.doneFlags[i]).slice(-1)[0];
      const bonus = 15 * Math.min(o.doneCount - before, 3);
      Game.addXp(bonus);
      toast(`✅ Lernpfad: „${finished.title}" geschafft! +${bonus} XP`);
      Game.checkAchievements();
    }
    pstate()[key] = o.doneCount;
    Storage.save();
  }

  // ---------- Ansichten ----------
  function stepProgressBar(lang, step) {
    const p = progress(lang, step);
    return `<div class="stack"><div class="mastered" style="width:${p.total ? (p.done / p.total) * 100 : 0}%"></div></div>
      <div class="muted small">${step.type === 'grammar' ? (p.done ? 'Geschafft' : 'Lektion lesen und Übung mit mind. 80 % abschließen')
        : step.type === 'check' ? (p.done ? 'Bestanden' : `${CHECK_Q} gemischte Fragen`)
        : step.type === 'text' ? (p.done ? 'Verstanden' : `Anhören, lesen und mind. ${Texts.PASS} % der Fragen richtig`)
        : step.type === 'build' ? `${p.done} von ${p.total} Sätzen richtig gebaut`
        : `${p.done} von ${p.total} ${step.type === 'vocab' ? 'Wörtern' : 'Verben'} gelernt`}</div>`;
  }

  // Zähler beim ersten Anzeigen setzen, damit alter Fortschritt nicht als „neu geschafft“ zählt
  function init(lang, o) {
    const key = `${lang}:doneCount`;
    if (pstate()[key] === undefined) { pstate()[key] = o.doneCount; Storage.save(); }
  }

  function homeCard(lang) {
    const o = overview(lang);
    init(lang, o);
    if (o.current >= o.steps.length) {
      return `<div class="card path-card"><div class="muted small">🧭 Dein Lernpfad</div>
        <h3>🏆 Lernpfad komplett geschafft!</h3><p class="muted">Jetzt heißt es: täglich wiederholen, damit alles sitzt.</p>
        <button class="link-btn" id="pathMap">Lernpfad ansehen</button></div>`;
    }
    const step = o.steps[o.current];
    const pct = Math.round((o.doneCount / o.steps.length) * 100);
    return `
      <div class="card path-card">
        <div class="path-meta"><span>🧭 Dein Lernpfad · Niveau <b>${step.level}</b>${step.level === 'B2' ? ' · ⭐ Bonus' : ''}</span><span>${pct} %</span></div>
        <div class="path-step-title">${step.icon} ${step.title}</div>
        <p class="muted">${step.sub}</p>
        ${stepProgressBar(lang, step)}
        <button class="btn big" id="pathGo" style="margin-top:14px">▶ Weiter im Lernpfad</button>
        <button class="link-btn" id="pathMap">Ganzen Lernpfad ansehen (Schritt ${o.current + 1} von ${o.steps.length})</button>
      </div>`;
  }

  function bindHome(lang) {
    const go = document.getElementById('pathGo');
    if (go) go.onclick = () => { const o = overview(lang); startStep(lang, o.steps[o.current]); };
    const map = document.getElementById('pathMap');
    if (map) map.onclick = () => App.go('path');
  }

  function viewMap(lang) {
    const o = overview(lang);
    init(lang, o);
    const curLevel = (o.steps[o.current] || {}).level;
    return `
      <div class="card">
        <h2>🧭 Lernpfad ${langName(lang)}</h2>
        <p class="muted">Schritt für Schritt von A1 bis B2: Wortschatz, Grammatik und Verben bauen aufeinander auf. <b>B1 ist das Ziel</b> für eine normale Verständigung, B2 ist dein Bonus.
          Der nächste Schritt öffnet sich, sobald der vorige geschafft ist. Kannst du ein Niveau schon,
          mach gleich den <b>Abschlusstest</b> und überspring es.</p>
        <div class="stack"><div class="mastered" style="width:${(o.doneCount / o.steps.length) * 100}%"></div></div>
        <p class="muted">${o.doneCount} von ${o.steps.length} Schritten geschafft</p>
      </div>
      ${L.map(lv => {
        const idx = o.steps.map((s, i) => i).filter(i => o.steps[i].level === lv);
        const done = idx.filter(i => o.doneFlags[i]).length;
        return `<details class="card path-level" ${lv === curLevel ? 'open' : ''}>
          <summary><span class="badge-lv">${lv}</span> <b>Niveau ${lv}${lv === 'B2' ? ' · ⭐ Bonus' : lv === 'B1' ? ' · 🎯 Ziel' : ''}</b>
            <span class="muted small">${levelPassed(lang, lv) ? '✅ bestanden' : `${done}/${idx.length}`}</span></summary>
          <div class="path-nodes">
            ${idx.map(i => {
              const s = o.steps[i];
              const state = o.doneFlags[i] ? 'done' : i === o.current ? 'current' : isUnlocked(o, i) ? 'open' : 'locked';
              const mark = { done: '✅', current: '▶', open: '🔓', locked: '🔒' }[state];
              return `<button class="path-node ${state}" data-step="${i}" ${state === 'locked' ? 'disabled' : ''}>
                <span class="node-mark">${mark}</span>
                <span class="node-body"><b>${s.icon} ${s.title}</b><span class="muted small">${s.sub}</span></span>
              </button>`;
            }).join('')}
          </div>
        </details>`;
      }).join('')}`;
  }

  function bindMap(lang) {
    const o = overview(lang);
    document.querySelectorAll('.path-node:not([disabled])').forEach(b => b.onclick = () => startStep(lang, o.steps[+b.dataset.step]));
    const cur = document.querySelector('.path-node.current');
    if (cur) setTimeout(() => cur.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
  }

  // ---------- Abschlusstest ----------
  function checkpoint(lang, lv) {
    const li = L.indexOf(lv);
    // 14 Vokabelfragen (bevorzugt schon gelernte Wörter) + 6 Verbformen
    const words = SRS.words(lang, lv);
    const learned = words.filter(w => w.card && w.card.correct > 0);
    const wordPool = SRS.shuffle(learned.length >= 14 ? learned : words).slice(0, 14);
    const qs = wordPool.map(w => {
      const pool = words.filter(x => x.id !== w.id && !similarWords(x, w));
      return { kind: 'vocab', prompt: `<div class="word">${w.de}</div><div class="translation">Wie heißt das auf ${langName(lang)}?</div>`,
        right: [w.target], options: SRS.shuffle([w.target, ...SRS.shuffle(pool).slice(0, 3).map(x => x.target)]), speak: w.target };
    });
    const tenses = Conj.TENSES[lang].filter(t => L.indexOf(t.level) <= li);
    const conjCount = CHECK_Q - qs.length;
    for (let i = 0; i < conjCount && tenses.length; i++) {
      const t = tenses[Math.floor(Math.random() * tenses.length)];
      const verbs = Conj.verbsFor(lang, t.id).filter(v => L.indexOf(v.level) <= li);
      const v = verbs[Math.floor(Math.random() * verbs.length)];
      const all = Conjugator[lang](v, t.id);
      const persons = Conj.personsOf(lang, t.id);
      const p = Math.floor(Math.random() * all.length);
      const right = all[p];
      const wrong = SRS.shuffle([...new Set(all.filter((_, j) => j !== p).map(a => a[0]))].filter(x => !right.includes(x))).slice(0, 3);
      qs.push({ kind: 'conj', prompt: `<div class="prompt-sub">${t.name}</div><div class="conj-prompt">${t.pre ? `<span class="muted">${t.pre}</span> ` : ''}<b>${persons[p]}</b> <span class="gap">_____</span></div>
        <div class="translation">${v.inf} · ${v.de}</div>`, right, options: SRS.shuffle([right[0], ...wrong]), speak: right[0] });
    }
    const quiz = SRS.shuffle(qs);
    let i = 0, correct = 0;

    const intro = () => {
      document.getElementById('app').innerHTML = `
        <div class="card pop">
          <h2>🏁 Abschlusstest ${lv}</h2>
          <p>${quiz.length} gemischte Fragen aus Wortschatz und Verben des Niveaus ${lv}. Ab ${CHECK_PASS * 100} % hast du das Niveau geschafft
            ${levelPassed(lang, lv) ? '' : '– auch wenn noch nicht alle Schritte erledigt sind (Niveau überspringen)'}.</p>
          <button class="btn big" id="startCheck">Los geht's</button>
          <button class="link-btn" id="backPath">Zurück zum Lernpfad</button>
        </div>`;
      document.getElementById('startCheck').onclick = ask;
      document.getElementById('backPath').onclick = () => App.go('path');
    };

    const ask = () => {
      if (i >= quiz.length) return result();
      const q = quiz[i];
      document.getElementById('app').innerHTML = `
        <div class="session-head">
          <button class="btn secondary" id="quitBtn">✕</button>
          <div class="session-progress"><div style="width:${(i / quiz.length) * 100}%"></div></div>
          <div class="combo">${i + 1}/${quiz.length}</div>
        </div>
        <div class="card question pop">
          <div class="prompt-label">🏁 Abschlusstest ${lv}</div>
          ${q.prompt}
          <div class="options">${q.options.map(o => `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>
          <div id="feedback"></div>
        </div>`;
      document.getElementById('quitBtn').onclick = () => App.go('path');
      document.querySelectorAll('.option').forEach(btn => btn.onclick = () => {
        const ok = q.right.includes(btn.dataset.val);
        if (ok) correct++;
        document.querySelectorAll('.option').forEach(b => { b.disabled = true; if (q.right.includes(b.dataset.val)) b.classList.add('correct'); });
        if (!ok) btn.classList.add('wrong');
        Speech.speak(q.speak, lang);
        i++;
        setTimeout(ask, ok ? 700 : 1600);
      });
    };

    const result = () => {
      const pct = Math.round((correct / quiz.length) * 100);
      const passed = pct >= CHECK_PASS * 100;
      if (passed && !levelPassed(lang, lv)) {
        pstate()[`${lang}:${lv}`] = true;
        Game.addXp(50);
        Storage.save();
        Game.checkAchievements();
        afterActivity(lang);
      }
      document.getElementById('app').innerHTML = `
        <div class="card result pop">
          <h2>${passed ? `🎉 Niveau ${lv} geschafft!` : '💪 Noch nicht ganz'}</h2>
          <div class="big-num">${pct} %</div>
          <p class="muted">${correct} von ${quiz.length} richtig${passed ? ' · +50 XP' : ` · ${CHECK_PASS * 100} % brauchst du`}</p>
          <p>${passed ? (lv === 'B1' ? '🎯 Ziel erreicht: Damit kannst du dich normal verständigen! B2 ist ab jetzt dein Bonus.' : li < L.length - 1 ? `Weiter geht's mit <b>${L[li + 1]}</b>!` : 'Du hast den ganzen Lernpfad geschafft! 🏆')
            : 'Mach noch ein paar Schritte im Lernpfad und versuch es dann nochmal.'}</p>
          <div class="grid" style="margin-top:16px">
            <button class="btn" id="toPath">Zum Lernpfad</button>
            ${passed ? '' : '<button class="btn secondary" id="retry">Nochmal versuchen</button>'}
          </div>
        </div>`;
      document.getElementById('toPath').onclick = () => App.go('path');
      const r = document.getElementById('retry');
      if (r) r.onclick = () => checkpoint(lang, lv);
    };

    intro();
  }

  // Nach dem Einstufungstest: bestandene Niveaus im Lernpfad überspringen
  function markLevelsPassed(lang, levels) {
    for (const lv of levels) pstate()[`${lang}:${lv}`] = true;
    pstate()[`${lang}:doneCount`] = overview(lang).doneCount;
    Storage.save();
  }

  return { build, overview, homeCard, bindHome, viewMap, bindMap, afterActivity, markLevelsPassed, startStep };
})();
