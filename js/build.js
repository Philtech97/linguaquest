// Sätze bauen: Ein deutscher Satz wird angezeigt – man setzt ihn aus Wortbausteinen in der Fremdsprache zusammen.
// Die Sätze sind die Beispielsätze aus dem Wortschatz. Bevorzugt kommen Sätze zu Wörtern, die man schon gelernt hat.
const Build = (() => {
  const ROUND = 8, MAX_TOKENS = 14;
  const st = () => Storage.get();
  let s = null;

  // Satz in Bausteine zerlegen: Satzzeichen am Ende weg, Rest an Leerzeichen trennen
  const clean = text => text.trim().replace(/[.!?…]+$/, '').trim();
  const tokenize = text => clean(text).split(/\s+/);
  const norm = text => text.toLowerCase().replace(/[.,!?;:¿¡…"]/g, '').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();

  // Satz-Pool: aus vorgegebenen Wörtern (Lernpfad) oder aus gelernten Wörtern
  function poolFor(lang, ids) {
    let words = SRS.words(lang);
    if (ids) { const set = new Set(ids); words = words.filter(w => set.has(w.id)); }
    else {
      const learned = words.filter(w => w.card && w.card.correct > 0);
      const start = st().placement[lang] || 'A1';
      words = learned.length >= ROUND ? learned : SRS.words(lang, start).slice(0, 60);
    }
    return words
      .map(w => ({ w, target: exampleText(w.example), de: w.exampleDe }))
      .filter(x => { const n = tokenize(x.target).length; return n >= 3 && n <= MAX_TOKENS; });
  }

  // opts.ids: nur Sätze dieser Wörter, opts.stepKey: Zähler für den Lernpfad, opts.back: Rückweg
  function start(lang, opts = {}) {
    const pool = poolFor(lang, opts.ids);
    if (!pool.length) { toast('Für diese Wörter gibt es keine passenden Sätze.'); return; }
    const pick = SRS.shuffle(pool).slice(0, ROUND);
    s = { lang, opts, queue: pick.map(x => ({ ...x, tries: 0 })), total: pick.length, done: 0, correct: 0, xp: 0, combo: 0, wrong: 0 };
    render();
  }

  const backTo = () => (s && s.opts.back) || 'home';

  function render() {
    if (!s.queue.length) return finish();
    const item = s.queue[0];
    const tokens = tokenize(item.target);
    // Bausteine mischen (aber nie in der richtigen Reihenfolge anzeigen)
    let order = SRS.shuffle(tokens.map((t, i) => i));
    if (order.every((v, i) => v === i) && tokens.length > 1) order = [...order.slice(1), order[0]];
    const chosen = [];
    let hinted = false;

    const pct = Math.round((s.done / s.total) * 100);
    document.getElementById('app').innerHTML = `
      <div class="session-head">
        <button class="btn secondary" id="quitBtn">✕</button>
        <div class="session-progress"><div style="width:${pct}%"></div></div>
        <div class="combo">${s.combo >= 2 ? '⚡ x' + s.combo : ''}</div>
      </div>
      <div class="card question pop">
        <div class="prompt-label">🧩 Sätze bauen · ${item.w.level}</div>
        <div class="build-de">${item.de}</div>
        <div class="muted small">Tippe die Bausteine in der richtigen Reihenfolge an.</div>
        <div class="build-answer" id="answer"></div>
        <div class="build-pool" id="pool"></div>
        <div class="build-actions">
          <button class="btn secondary" id="hintBtn">💡 Tipp</button>
          <button class="btn" id="checkBtn" disabled>Prüfen</button>
        </div>
        <div id="feedback"></div>
      </div>`;
    document.getElementById('quitBtn').onclick = () => { const b = backTo(); s = null; App.go(b); };

    const answerEl = document.getElementById('answer');
    const poolEl = document.getElementById('pool');
    const checkBtn = document.getElementById('checkBtn');
    const draw = () => {
      answerEl.innerHTML = chosen.length
        ? chosen.map((ti, pos) => `<button class="tile" data-pos="${pos}">${tokens[ti]}</button>`).join('')
        : '<span class="muted small">…</span>';
      poolEl.innerHTML = order.map(ti => `<button class="tile ${chosen.includes(ti) ? 'used' : ''}" data-ti="${ti}" ${chosen.includes(ti) ? 'disabled' : ''}>${tokens[ti]}</button>`).join('');
      checkBtn.disabled = chosen.length !== tokens.length;
      poolEl.querySelectorAll('[data-ti]').forEach(b => b.onclick = () => { chosen.push(+b.dataset.ti); draw(); });
      answerEl.querySelectorAll('[data-pos]').forEach(b => b.onclick = () => { chosen.splice(+b.dataset.pos, 1); draw(); });
    };
    draw();

    // Tipp: setzt den nächsten richtigen Baustein (gibt dann weniger XP)
    document.getElementById('hintBtn').onclick = () => {
      // Falsch platzierte Bausteine am Ende wieder entfernen
      while (chosen.length && norm(chosen.map(i => tokens[i]).join(' ')) !== norm(tokens.slice(0, chosen.length).join(' '))) chosen.pop();
      if (chosen.length >= tokens.length) return;
      const want = tokens[chosen.length];
      const ti = order.find(i => !chosen.includes(i) && tokens[i] === want);
      chosen.push(ti);
      hinted = true;
      draw();
    };

    checkBtn.onclick = () => {
      const built = chosen.map(i => tokens[i]).join(' ');
      const ok = norm(built) === norm(item.target);
      handle(item, ok, hinted);
    };
  }

  function handle(item, ok, hinted) {
    document.querySelectorAll('.tile, #hintBtn, #checkBtn').forEach(b => { b.disabled = true; });
    const stt = st();
    if (ok) {
      s.combo++; s.correct++; s.done++;
      const gained = hinted ? 4 : 10 + Math.min(s.combo - 1, 5) * 2;
      s.xp += gained;
      Game.addXp(gained);
      stt.stats.buildCorrect = (stt.stats.buildCorrect || 0) + 1;
      if (s.opts.stepKey) { stt.path = stt.path || {}; stt.path[s.opts.stepKey] = (stt.path[s.opts.stepKey] || 0) + 1; }
      s.queue.shift();
    } else {
      s.combo = 0; s.wrong++;
      const it = s.queue.shift();
      it.tries++;
      if (it.tries < 2) s.queue.splice(Math.min(3, s.queue.length), 0, it); // später nochmal
      else s.done++;
    }
    Storage.save();
    App.updateHeader();

    const fb = document.getElementById('feedback');
    fb.className = 'feedback pop ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<div class="fb-main">${ok ? (hinted ? '✓ Richtig (mit Tipp)' : '✓ Richtig!') : '✗ Richtig wäre:'}</div>
      <div class="example">${speakBtn(item.target, s.lang)}<div><b>${item.target}</b><div class="muted">${item.de}</div></div></div>`;
    Speech.speak(item.target, s.lang);
    const next = document.createElement('button');
    next.className = 'btn big' + (ok ? ' success' : '');
    next.style.marginTop = '12px';
    next.textContent = 'Weiter →';
    next.onclick = render;
    fb.after(next);
    next.focus();
  }

  function finish() {
    const { lang, opts } = s;
    const stt = st();
    stt.stats.sessions++;
    Storage.save();
    Game.checkAchievements();
    App.updateHeader();
    const back = backTo();
    document.getElementById('app').innerHTML = `
      <div class="card result pop">
        <h2>🧩 Sätze gebaut!</h2>
        <div class="big-num">+${s.xp} XP</div>
        <p class="muted">${s.correct} von ${s.total} Sätzen richtig</p>
        <div class="grid" style="margin-top:20px">
          <button class="btn" id="againBtn">Weiter üben</button>
          <button class="btn secondary" id="backBtn">${back === 'path' ? 'Zum Lernpfad' : 'Zur Übersicht'}</button>
        </div>
      </div>`;
    document.getElementById('againBtn').onclick = () => start(lang, opts);
    document.getElementById('backBtn').onclick = () => App.go(back);
    s = null;
    Path.afterActivity(lang);
  }

  return { start, tokenize, active: () => !!s };
})();
