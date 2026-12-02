// Die eigentliche Lernsession: Fragen stellen, Antworten prüfen, XP vergeben.
//
// Übungsarten (je nach Lernstand des Wortes):
//   intro      – neues Wort wird zuerst vorgestellt
//   mc-de      – Deutsch sehen, Fremdwort auswählen
//   mc-target  – Fremdwort sehen + hören, Deutsch auswählen
//   listen     – nur hören, Bedeutung auswählen (Hörverständnis)
//   cloze      – Lückentext im Beispielsatz
//   type       – Fremdwort selbst eintippen
//   speak      – Fremdwort aussprechen (Spracherkennung)
const Trainer = (() => {
  let s = null; // aktuelle Session

  // opts.words: nur diese Wort-IDs (Lernpfad-Paket), opts.back: Ziel für „Zurück“
  function start(lang, level, opts = {}) {
    const st = Storage.get();
    const queue = SRS.buildSession(lang, level, {
      size: st.settings.sessionSize,
      newCount: st.settings.newPerSession,
      startLevel: st.placement[lang] || 'A1',
      ids: opts.words || null,
    });
    if (!queue.length) {
      toast('Hier gibt es noch keine Wörter zum Üben.');
      return false;
    }
    if (queue.early) toast('✅ Heute ist nichts fällig – du übst freiwillig die Wörter, die als Nächstes drankommen.');
    s = {
      lang, level, queue, opts,
      total: queue.length, done: 0,
      combo: 0, xp: 0, correct: 0, wrong: 0,
      failed: new Set(), introduced: new Set(), forceMode: null,
    };
    render();
    return true;
  }

  // Übungsart wählen: je besser ein Wort sitzt, desto schwerer die Aufgabe
  function modeFor(w) {
    if (s.forceMode) { const m = s.forceMode; s.forceMode = null; return m; }
    const box = w.card ? w.card.box : 0;
    const tts = Speech.canSpeak();
    const speak = Speech.canListen() && Storage.get().settings.speaking;
    let pool;
    if (box <= 1) pool = ['mc-de', 'mc-target', ...(tts ? ['listen'] : [])];
    else if (box === 2) pool = ['cloze', 'cloze', 'mc-de', ...(tts ? ['listen'] : [])];
    else pool = ['type', 'type', 'cloze', ...(speak ? ['speak'] : [])];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function render() {
    if (!s) return;
    if (!s.queue.length) return finish();
    const w = s.queue[0];
    w.card = Storage.get().cards[w.id] || null;

    // Neues Wort: zuerst vorstellen, abgefragt wird es zwei Fragen später
    if (!w.card && !s.introduced.has(w.id)) return renderIntro(w);

    const mode = modeFor(w);
    ({ 'mc-de': renderChoice, 'mc-target': renderChoice, listen: renderChoice,
       cloze: renderCloze, type: renderType, speak: renderSpeak })[mode](w, mode);
  }

  // ---------- Grundgerüst einer Frage ----------
  function frame(w, label, inner) {
    const pct = Math.round((s.done / s.total) * 100);
    document.getElementById('app').innerHTML = `
      <div class="session-head">
        <button class="btn secondary" id="quitBtn" title="Session beenden">✕</button>
        <div class="session-progress"><div style="width:${pct}%"></div></div>
        <div class="combo">${s.combo >= 2 ? '⚡ x' + s.combo : ''}</div>
      </div>
      <div class="card question pop">
        <div class="prompt-label">${w.level} · ${label}</div>
        ${inner}
        <div id="feedback"></div>
      </div>`;
    document.getElementById('quitBtn').onclick = () => { const b = s.opts.back || 'home'; s = null; App.go(b); };
  }

  // ---------- Neues Wort vorstellen ----------
  function renderIntro(w) {
    s.introduced.add(w.id);
    frame(w, '✨ Neues Wort', `
      <div class="word">${w.target} ${speakBtn(w.target, s.lang, true)}</div>
      <div class="translation">${w.de}</div>
      <div class="example">
        ${speakBtn(exampleText(w.example), s.lang)}
        <div><div>${exampleHtml(w.example)}</div><div class="muted">${w.exampleDe}</div></div>
      </div>
      <button class="btn big" id="gotIt" style="margin-top:16px">Verstanden →</button>`);
    Speech.speak(w.target, s.lang);
    // Wort weiter hinten einreihen, damit es kurz darauf abgefragt wird
    const item = s.queue.shift();
    s.queue.splice(Math.min(2, s.queue.length), 0, item);
    const btn = document.getElementById('gotIt');
    btn.onclick = render;
    btn.focus();
  }

  // ---------- Multiple Choice (auch Hörübung) ----------
  function renderChoice(w, mode) {
    const toDe = mode !== 'mc-de';
    const right = toDe ? w.de : w.target;
    const opts = options(w, toDe ? 'de' : 'target');
    let label, head;
    if (mode === 'listen') {
      label = '🎧 Hör zu – was bedeutet das?';
      head = `<div class="word">${speakBtn(w.target, s.lang, true, true)}</div>`;
    } else if (mode === 'mc-target') {
      label = 'Was bedeutet das auf Deutsch?';
      head = `<div class="word">${w.target} ${speakBtn(w.target, s.lang, true)}</div>`;
    } else {
      label = `Wie heißt das auf ${langName(s.lang)}?`;
      head = `<div class="word">${w.de}</div>`;
    }
    frame(w, label, `${head}<div class="options">${opts.map(o =>
      `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>`);
    if (toDe) Speech.speak(w.target, s.lang);
    bindOptions(w, right);
  }

  // ---------- Lückentext ----------
  function renderCloze(w) {
    const sentence = w.example.replace(/\[[^\]]+\]/, '<span class="gap">_____</span>');
    const opts = options(w, 'cloze');
    frame(w, '✏️ Fülle die Lücke', `
      <div class="sentence">${sentence}</div>
      <div class="muted">${w.exampleDe}</div>
      <div class="options">${opts.map(o =>
        `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>`);
    bindOptions(w, w.cloze, true);
  }

  function bindOptions(w, right, isCloze = false) {
    document.querySelectorAll('.option').forEach(btn => {
      btn.onclick = () => {
        const ok = btn.dataset.val === right;
        document.querySelectorAll('.option').forEach(b => {
          b.disabled = true;
          if (b.dataset.val === right) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        if (isCloze) document.querySelector('.gap').textContent = right;
        handle(w, ok);
      };
    });
  }

  // ---------- Eintippen ----------
  function renderType(w) {
    frame(w, `⌨️ Schreib es auf ${langName(s.lang)}:`, `
      <div class="word">${w.de}</div>
      <input class="type-input" id="typeInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Antwort eingeben …" />
      <button class="btn big" id="checkBtn" style="margin-top:12px">Prüfen</button>
      <button class="link-btn" id="dontKnow">Weiß ich nicht</button>`);
    const input = document.getElementById('typeInput');
    input.focus();
    const done = (ok, note) => {
      input.disabled = true;
      document.getElementById('checkBtn').remove();
      document.getElementById('dontKnow').remove();
      handle(w, ok, note);
    };
    const check = () => {
      if (!input.value.trim()) return;
      const res = matchAnswer([input.value], w.target, s.lang);
      done(res.ok, res.typo ? '✓ Fast! Achte auf die Schreibweise:' : null);
    };
    document.getElementById('checkBtn').onclick = check;
    document.getElementById('dontKnow').onclick = () => done(false);
    input.onkeydown = e => { if (e.key === 'Enter') check(); };
  }

  // ---------- Sprechen ----------
  function renderSpeak(w) {
    frame(w, `🎤 Sag es auf ${langName(s.lang)}:`, `
      <div class="word">${w.de}</div>
      <button class="mic" id="micBtn">🎤</button>
      <div class="muted" id="micHint">Tippen und sprechen</div>
      <button class="link-btn" id="skipSpeak">Kann gerade nicht sprechen</button>`);
    const mic = document.getElementById('micBtn');
    const hint = document.getElementById('micHint');
    mic.onclick = async () => {
      mic.classList.add('listening');
      mic.disabled = true;
      hint.textContent = 'Ich höre zu …';
      try {
        const heard = await Speech.listen(s.lang);
        mic.classList.remove('listening');
        if (!heard.length) { hint.textContent = 'Nichts gehört – nochmal versuchen'; mic.disabled = false; return; }
        const res = matchAnswer(heard, w.target, s.lang, true);
        hint.textContent = `Verstanden: „${heard[0]}"`;
        document.getElementById('skipSpeak').remove();
        handle(w, res.ok, res.ok ? '✓ Super ausgesprochen!' : null);
      } catch (err) {
        mic.classList.remove('listening');
        hint.textContent = err === 'not-allowed'
          ? 'Mikrofon nicht erlaubt – bitte in den Einstellungen freigeben.'
          : 'Spracherkennung nicht verfügbar.';
        mic.disabled = false;
      }
    };
    // Überspringen: dasselbe Wort stattdessen eintippen
    document.getElementById('skipSpeak').onclick = () => { s.forceMode = 'type'; render(); };
  }

  // ---------- Antwort auswerten ----------
  function handle(w, ok, note = null) {
    SRS.answer(w.id, ok, s.failed.has(w.id));
    const st = Storage.get();
    st.stats.answers++;

    if (ok) {
      s.combo++;
      s.correct++;
      st.stats.correct++;
      st.stats.bestCombo = Math.max(st.stats.bestCombo, s.combo);
      const gained = 10 + Math.min(s.combo - 1, 5) * 2; // Kombo-Bonus bis +10
      s.xp += gained;
      Game.addXp(gained);
      s.queue.shift();
      s.done++;
    } else {
      s.combo = 0;
      s.wrong++;
      s.failed.add(w.id);
      // Falsches Wort kommt in dieser Session nach ein paar anderen Fragen nochmal
      const item = s.queue.shift();
      s.queue.splice(Math.min(3, s.queue.length), 0, item);
    }
    Storage.save();

    const fb = document.getElementById('feedback');
    fb.className = 'feedback pop ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `
      <div class="fb-main">${ok ? (note || '✓ Richtig!') : '✗ Richtig wäre:'}
        <b>${w.target}</b> = ${w.de} ${speakBtn(w.target, s.lang)} ${Conj.tableBtn(s.lang, w.target)}</div>
      <div class="example">
        ${speakBtn(exampleText(w.example), s.lang)}
        <div><div>${exampleHtml(w.example)}</div><div class="muted">${w.exampleDe}</div></div>
      </div>`;
    Speech.speak(w.target, s.lang);

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn big' + (ok ? ' success' : '');
    nextBtn.style.marginTop = '12px';
    nextBtn.textContent = 'Weiter →';
    nextBtn.onclick = render;
    fb.after(nextBtn);
    nextBtn.focus();
  }

  function finish() {
    const st = Storage.get();
    st.stats.sessions++;
    Storage.save();
    Game.checkAchievements();
    App.updateHeader();

    const acc = s.correct + s.wrong ? Math.round(s.correct / (s.correct + s.wrong) * 100) : 0;
    const failedWords = SRS.words(s.lang).filter(w => s.failed.has(w.id));
    document.getElementById('app').innerHTML = `
      <div class="card result pop">
        <h2>🎉 Session geschafft!</h2>
        <div class="big-num">+${s.xp} XP</div>
        <p class="muted">${s.total} Wörter · ${acc}% Trefferquote</p>
        ${failedWords.length ? `
          <h3 style="margin-top:24px">Diese Wörter üben wir bald nochmal:</h3>
          <ul class="word-list" style="text-align:left">
            ${failedWords.map(w => `<li><span class="de">${w.de}</span><span class="tgt">${w.target}</span>${speakBtn(w.target, s.lang)}</li>`).join('')}
          </ul>` : '<p>Fehlerfrei – stark! 💪</p>'}
        <div class="grid" style="margin-top:20px">
          <button class="btn" id="againBtn">Weiterlernen</button>
          <button class="btn secondary" id="homeBtn">${s.opts.back === 'path' ? 'Zum Lernpfad' : 'Zur Übersicht'}</button>
        </div>
      </div>`;
    const { lang, level, opts } = s;
    document.getElementById('againBtn').onclick = () => start(lang, level, opts);
    document.getElementById('homeBtn').onclick = () => App.go(opts.back || 'home');
    s = null;
    Path.afterActivity(lang);
  }

  // 4 Antwortmöglichkeiten: die richtige + 3 andere aus demselben Niveau
  // Synonyme werden ausgeschlossen, damit nie zwei Antworten richtig sind
  function options(w, field) {
    const pool = SRS.words(w.lang, w.level)
      .filter(x => x.id !== w.id && x[field] && x[field] !== w[field] && !similarWords(x, w))
      .map(x => x[field]);
    const others = SRS.shuffle([...new Set(pool)]).slice(0, 3);
    return SRS.shuffle([w[field], ...others]);
  }

  return { start, active: () => !!s };
})();

// ---------- Antworten vergleichen ----------
// Groß/Klein, Satzzeichen, Artikel und "to" sind egal; ein Tippfehler wird verziehen.
function normalizeAnswer(str, lang) {
  let t = str.toLowerCase().trim()
    .replace(/[’`]/g, "'")
    .replace(/\(.*?\)/g, '')
    .replace(/[.!?,;:¡¿"]/g, '')
    .replace(/\s+/g, ' ').trim();
  if (lang === 'en') t = t.replace(/^(to|the|a|an) /, '');
  if (lang === 'it') t = t.replace(/^(il|lo|la|i|gli|le|un|uno|una) /, '').replace(/^(l'|un')/, '');
  return t;
}

// given: Liste von Eingaben (beim Sprechen mehrere Vermutungen der Erkennung)
function matchAnswer(given, target, lang, lenient = false) {
  const answers = target.split('/').map(a => normalizeAnswer(a, lang));
  const inputs = given.map(g => normalizeAnswer(g, lang));
  if (inputs.some(i => answers.includes(i))) return { ok: true };
  // Beim Sprechen reicht es, wenn das Wort im Erkannten vorkommt
  if (lenient && inputs.some(i => answers.some(a => (' ' + i + ' ').includes(' ' + a + ' ')))) return { ok: true };
  const tolerance = a => (lenient ? Math.max(1, Math.floor(a.length / 5)) : 1);
  if (inputs.some(i => answers.some(a => a.length > 3 && levenshtein(a, i) <= tolerance(a)))) return { ok: true, typo: true };
  return { ok: false };
}

// Haben zwei Wörter eine gemeinsame Übersetzung (z. B. "to fear" bei befürchten/fürchten)?
function similarWords(a, b) {
  const alts = w => new Set(w.target.split('/').map(t => normalizeAnswer(t, w.lang)));
  const A = alts(a);
  for (const t of alts(b)) if (A.has(t)) return true;
  return false;
}

function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

const langName = l => (l === 'en' ? 'Englisch' : 'Italienisch');
const escapeAttr = t => t.replace(/"/g, '&quot;');
