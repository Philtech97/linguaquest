// Konjugationstrainer: Verben Zeit für Zeit üben – mit demselben Wiederholungssystem wie die Vokabeln.
// Jede Kombination "Verb + Zeit" ist eine eigene Lernkarte (z. B. andare im Passato prossimo).
const Conj = (() => {
  const TENSES = {
    it: [
      { id: 'pres', name: 'Presente', level: 'A1', de: 'Gegenwart', hint: 'io parlo – ich spreche' },
      { id: 'pp', name: 'Passato prossimo', level: 'A2', de: 'Vergangenheit (abgeschlossen)', hint: 'ho parlato – ich habe gesprochen',
        note: 'Mit <b>essere</b> passt sich die Endung an: <b>-o</b> männlich, <b>-a</b> weiblich, <b>-i</b> männlich/gemischt (Plural), <b>-e</b> nur weiblich (Plural).' },
      { id: 'ger', name: 'Stare + gerundio', level: 'A2', de: 'Verlaufsform (gerade jetzt)', hint: 'sto parlando – ich spreche gerade',
        note: 'Gerundio: <b>-are → -ando</b>, <b>-ere/-ire → -endo</b>. Unregelmäßig: fare → facendo, dire → dicendo, bere → bevendo.' },
      { id: 'impf', name: 'Imperfetto', level: 'A2', de: 'Vergangenheit (Beschreibung, Gewohnheit)', hint: 'parlavo – ich sprach (immer)' },
      { id: 'trap', name: 'Trapassato prossimo', level: 'B1', de: 'Vorvergangenheit', hint: 'avevo parlato – ich hatte gesprochen',
        note: 'Bildung: avevo/ero + Partizip. Mit <b>essere</b> passt sich die Endung an: <b>-o</b> männlich, <b>-a</b> weiblich, <b>-i</b> männlich/gemischt, <b>-e</b> nur weiblich.' },
      { id: 'fut', name: 'Futuro semplice', level: 'B1', de: 'Zukunft', hint: 'parlerò – ich werde sprechen' },
      { id: 'cond', name: 'Condizionale', level: 'B1', de: '„würde"-Form', hint: 'parlerei – ich würde sprechen' },
      { id: 'imp', name: 'Imperativo', level: 'B1', de: 'Befehlsform', hint: 'parla! – sprich!',
        persons: ['tu', 'Lei (Sie)', 'noi', 'voi'],
        note: '<b>Lei</b> ist die Höflichkeitsform (Sie). Verneinung bei <b>tu</b>: non + Infinitiv (<i>non parlare!</i>), sonst non + Form (<i>non parliamo!</i>). Bei reflexiven Verben hängt das Pronomen hinten an: <i>alzati!</i>' },
      { id: 'futAnt', name: 'Futuro anteriore', level: 'B2', de: 'vollendete Zukunft', hint: 'avrò parlato – ich werde gesprochen haben',
        note: 'Bildung: avrò/sarò + Partizip. Mit <b>essere</b> passt sich die Endung an: <b>-o</b> männlich, <b>-a</b> weiblich, <b>-i</b> männlich/gemischt, <b>-e</b> nur weiblich.' },
      { id: 'condPass', name: 'Condizionale passato', level: 'B2', de: '„hätte … getan“', hint: 'avrei parlato – ich hätte gesprochen',
        note: 'Bildung: avrei/sarei + Partizip. Mit <b>essere</b> passt sich die Endung an: <b>-o</b> männlich, <b>-a</b> weiblich, <b>-i</b> männlich/gemischt, <b>-e</b> nur weiblich.' },
      { id: 'cong', name: 'Congiuntivo presente', level: 'B2', de: 'Möglichkeitsform nach „che"', hint: 'che io parli – dass ich spreche', pre: 'che' },
      { id: 'congPass', name: 'Congiuntivo passato', level: 'B2', de: 'Möglichkeitsform Vergangenheit (nach „che“)', hint: 'che io abbia parlato – dass ich gesprochen habe', pre: 'che',
        note: 'Bildung: abbia/sia + Partizip. Mit <b>essere</b> passt sich die Endung an: <b>-o</b> männlich, <b>-a</b> weiblich, <b>-i</b> männlich/gemischt, <b>-e</b> nur weiblich.' },
      { id: 'congImpf', name: 'Congiuntivo imperfetto', level: 'B2', de: 'Möglichkeitsform Vergangenheit', hint: 'se io parlassi – wenn ich spräche', pre: 'se' },
    ],
    en: [
      { id: 'pres', name: 'Present Simple', level: 'A1', de: 'Gegenwart (Gewohnheit, Fakten)', hint: 'he works – er arbeitet' },
      { id: 'cont', name: 'Present Continuous', level: 'A2', de: 'Gegenwart (gerade jetzt)', hint: 'I am working – ich arbeite gerade' },
      { id: 'past', name: 'Past Simple', level: 'A2', de: 'Vergangenheit', hint: 'I worked – ich arbeitete' },
      { id: 'fut', name: 'Future (will)', level: 'A2', de: 'Zukunft (spontan, Vorhersage)', hint: 'I will work – ich werde arbeiten' },
      { id: 'goingTo', name: 'Future (going to)', level: 'A2', de: 'Zukunft (Plan, Absicht)', hint: "I am going to work – ich habe vor zu arbeiten" },
      { id: 'forms', name: 'Unregelmäßige Verben', level: 'A2', de: 'Stammformen', hint: 'go – went – gone', persons: ['Past Simple', 'Past Participle'] },
      { id: 'pastPerf', name: 'Past Perfect', level: 'B1', de: 'Vorvergangenheit', hint: 'I had worked – ich hatte gearbeitet' },
      { id: 'condPerf', name: 'Conditional Perfect', level: 'B2', de: '„hätte … getan“', hint: 'I would have worked – ich hätte gearbeitet' },
      { id: 'perf', name: 'Present Perfect', level: 'B1', de: 'Perfekt (bis jetzt)', hint: 'I have worked – ich habe gearbeitet' },
    ],
  };
  const PERSONS = { it: ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'], en: ['I', 'you', 'he/she/it', 'we', 'you (pl.)', 'they'] };
  const SPEAK_PERSON = { it: ['io', 'tu', 'lui', 'noi', 'voi', 'loro'], en: ['I', 'you', 'he', 'we', 'you', 'they'] };
  const IMP_TO_PRES = [1, 2, 3, 4]; // Imperativ-Person -> Index im Präsens (für Ablenker)

  const st = () => Storage.get();
  const tenseOf = (lang, id) => TENSES[lang].find(t => t.id === id);
  const allVerbs = lang => (lang === 'it' ? window.VERBS_IT : window.VERBS_EN);
  const verbsFor = (lang, tense) => allVerbs(lang).filter(v =>
    (tense !== 'forms' || Conjugator.isIrregular(v)) && (tense !== 'imp' || !v.noImp) && (tense !== 'ger' || !v.noGer));
  const forms = (lang, v, tense) => Conjugator[lang](v, tense);
  const cardId = (lang, v, tense) => `conj:${lang}:${v.inf}:${tense}`;
  const card = (lang, v, tense) => st().conj[cardId(lang, v, tense)] || null;
  const personsOf = (lang, tense) => tenseOf(lang, tense).persons || PERSONS[lang];
  // Passato prossimo mit essere: männliche und weibliche Form getrennt abfragen
  const hasGender = (lang, tense, alts) => lang === 'it' && ['pp', 'futAnt', 'trap', 'congPass', 'condPass'].includes(tense) && alts.length === 2;
  // "sono andato" + "sono andata" -> "sono andato/-a"; sonst Alternativen mit " / "
  const show = alts => (alts.length === 2 && alts[0].slice(0, -1) === alts[1].slice(0, -1)
    ? `${alts[0]}/-${alts[1].slice(-1)}` : alts.join(' / '));

  function genderTag(p, g) {
    if (g == null) return '';
    const plural = p >= 3;
    return g === 0
      ? `<span class="gender m">♂ ${plural ? 'männlich / gemischt' : 'männlich'}</span>`
      : `<span class="gender f">♀ ${plural ? 'nur weiblich' : 'weiblich'}</span>`;
  }

  // Die richtige(n) Antwort(en) für eine Frage
  function rightFor(lang, tense, item) {
    const alts = forms(lang, item.v, tense)[item.p];
    return item.g != null ? [alts[item.g]] : alts;
  }

  // Sprechtext für eine Form, z. B. "che noi parliamo"
  function speakText(lang, tense, p, form) {
    if (tense === 'forms') return form;
    if (tense === 'imp') return form + '!';
    const t = tenseOf(lang, tense);
    return [t.pre, SPEAK_PERSON[lang][p], form].filter(Boolean).join(' ');
  }

  // ---------- Fortschritt ----------
  function summary(lang, tense, verbs = null) {
    const s = { total: 0, new: 0, learning: 0, solid: 0, hard: 0, mastered: 0, due: 0, seen: 0 };
    for (const v of verbs || verbsFor(lang, tense)) {
      const c = card(lang, v, tense);
      s.total++;
      s[SRS.status(c)]++;
      if (c && c.correct > 0) s.seen++;
      if (SRS.isDue(c)) s.due++;
    }
    return s;
  }
  function totalSummary(lang) {
    const s = { total: 0, new: 0, learning: 0, solid: 0, hard: 0, mastered: 0, due: 0 };
    for (const t of TENSES[lang]) { const x = summary(lang, t.id); for (const k in s) s[k] += x[k]; }
    return s;
  }

  // ---------- Übersicht ----------
  function viewList(lang) {
    const sum = totalSummary(lang);
    return `
      <div class="card">
        <h2>🔤 Konjugation ${langName(lang)}</h2>
        <p class="muted">Jedes Verb wird pro Zeit einzeln gelernt. Neue Verben siehst du zuerst als Tabelle,
          Fehler kommen öfter dran – wie bei den Vokabeln.</p>
        ${progressBar(sum)}
        <p class="muted">${sum.mastered} von ${sum.total} Verb-Zeit-Kombinationen sicher${sum.due ? ` · <b>${sum.due} fällig</b>` : ''}</p>
      </div>
      <div class="grid">
        ${TENSES[lang].map(t => {
          const s = summary(lang, t.id);
          return `<div class="card level-tile tense-tile" data-tense="${t.id}">
            <div class="tense-head"><b>${t.name}</b><span class="status learning">${t.level}</span></div>
            <div class="muted small">${t.de}</div>
            <div class="tense-hint">${t.hint}</div>
            ${progressBar(s, false)}
            <div class="muted small">${s.mastered}/${s.total} sicher${s.due ? ` · ${s.due} fällig` : ''}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="card" style="margin-top:16px">
        <h3>📋 Verb nachschlagen</h3>
        <input class="search" id="verbSearch" placeholder="🔍 Verb oder deutsche Bedeutung …" autocomplete="off" />
        <div id="verbResults" class="verb-chips"></div>
      </div>`;
  }

  const progressBar = (s, legend = true) => stageBar(s, legend);

  function bindList(lang) {
    document.querySelectorAll('[data-tense]').forEach(el => el.onclick = () => start(lang, el.dataset.tense));
    const input = document.getElementById('verbSearch');
    const results = document.getElementById('verbResults');
    const render = () => {
      const q = input.value.toLowerCase().trim();
      const list = allVerbs(lang).filter(v => !q || v.inf.includes(q) || v.de.toLowerCase().includes(q)).slice(0, q ? 40 : 24);
      results.innerHTML = list.map(v => `<button class="chip" data-conj="${v.inf}" data-lang="${lang}">${v.inf} <span class="muted">${v.de}</span></button>`).join('')
        + (!q ? `<div class="muted small" style="width:100%">… und ${allVerbs(lang).length - list.length} weitere – einfach suchen.</div>` : '');
    };
    input.oninput = render;
    render();
  }

  // ---------- Übungsrunde ----------
  let s = null;

  // opts.verbs: nur diese Verben (Infinitive) üben – z. B. ein Schritt im Lernpfad
  // opts.back:  wohin "Zurück" führt ("verbs" oder "path")
  function start(lang, tense, opts = {}) {
    let list = verbsFor(lang, tense);
    if (opts.verbs) list = list.filter(v => opts.verbs.includes(v.inf));
    const lvIdx = v => SRS.LEVELS.indexOf(v.level);
    const due = list.filter(v => SRS.isDue(card(lang, v, tense)))
      .sort((a, b) => (card(lang, b, tense).lastWrong - card(lang, a, tense).lastWrong) || (card(lang, a, tense).box - card(lang, b, tense).box));
    const fresh = list.filter(v => !card(lang, v, tense)).sort((a, b) => lvIdx(a) - lvIdx(b));
    const pick = due.slice(0, 10);
    pick.push(...fresh.slice(0, Math.min(4, 10 - pick.length)));
    // Zu wenig? Mit schon gelernten Verben auffüllen (freiwilliges Extra-Training)
    if (pick.length < 6) {
      const extra = SRS.shuffle(list.filter(v => card(lang, v, tense) && !pick.includes(v)));
      pick.push(...extra.slice(0, 8 - pick.length));
    }
    if (!pick.length) { toast('Keine Verben verfügbar'); return; }
    s = {
      lang, tense, opts, total: pick.length, done: 0, combo: 0, xp: 0, correct: 0, wrong: 0,
      queue: SRS.shuffle(pick).map(v => newItem(lang, tense, v)),
      failed: new Set(), introduced: new Set(),
    };
    render();
  }

  function newItem(lang, tense, v, notPerson = -1) {
    const n = personsOf(lang, tense).length;
    let p = Math.floor(Math.random() * n);
    if (p === notPerson) p = (p + 1 + Math.floor(Math.random() * (n - 1))) % n;
    const item = { v, p };
    if (hasGender(lang, tense, forms(lang, v, tense)[p])) item.g = Math.random() < 0.5 ? 0 : 1;
    return item;
  }

  const backTo = () => (s && s.opts.back) || 'verbs';

  function frame(label, inner) {
    const pct = Math.round((s.done / s.total) * 100);
    document.getElementById('app').innerHTML = `
      <div class="session-head">
        <button class="btn secondary" id="quitBtn" title="Beenden">✕</button>
        <div class="session-progress"><div style="width:${pct}%"></div></div>
        <div class="combo">${s.combo >= 2 ? '⚡ x' + s.combo : ''}</div>
      </div>
      <div class="card question pop">
        <div class="prompt-label">${label}</div>
        ${inner}
        <div id="feedback"></div>
      </div>`;
    document.getElementById('quitBtn').onclick = () => { const b = backTo(); s = null; App.go(b); };
  }

  function render() {
    if (!s) return;
    if (!s.queue.length) return finish();
    const item = s.queue[0];
    const { lang, tense } = s;
    const t = tenseOf(lang, tense);
    const c = card(lang, item.v, tense);

    // Neues Verb in dieser Zeit: zuerst die ganze Tabelle zeigen
    if (!c && !s.introduced.has(item.v.inf)) {
      s.introduced.add(item.v.inf);
      frame(`✨ Neu · ${t.name}`, `
        <div class="word">${item.v.inf} ${speakBtn(item.v.inf, lang, true)}</div>
        <div class="translation">${item.v.de}</div>
        ${tableHtml(lang, item.v, tense)}
        <button class="btn big" id="gotIt" style="margin-top:16px">Verstanden →</button>`);
      const it = s.queue.shift();
      s.queue.splice(Math.min(1, s.queue.length), 0, it);
      document.getElementById('gotIt').onclick = render;
      return;
    }

    const right = rightFor(lang, tense, item);
    const persons = personsOf(lang, tense);
    let prompt;
    if (tense === 'forms') {
      prompt = `<div class="word">${item.v.inf}</div><div class="translation">${item.v.de} → <b>${persons[item.p]}</b>?</div>`;
    } else if (tense === 'imp') {
      prompt = `<div class="conj-prompt"><span class="muted">(</span><b>${persons[item.p]}</b><span class="muted">)</span> <span class="gap">_____</span> !</div>
         <div class="translation">${item.v.inf} · ${item.v.de}</div>`;
    } else {
      prompt = `<div class="conj-prompt">${t.pre ? `<span class="muted">${t.pre}</span> ` : ''}<b>${persons[item.p]}</b> <span class="gap">_____</span></div>
         ${genderTag(item.p, item.g)}
         <div class="translation">${item.v.inf} · ${item.v.de}</div>`;
    }

    // Neue/schwache Karten: Auswahl, gefestigte: selbst schreiben
    const typing = c && c.box >= 2;
    if (typing) {
      frame(`${t.name} · ${item.v.level}`, `${prompt}
        <input class="type-input" id="typeInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Form eingeben …" />
        <button class="btn big" id="checkBtn" style="margin-top:12px">Prüfen</button>
        <button class="link-btn" id="dontKnow">Weiß ich nicht</button>`);
      const input = document.getElementById('typeInput');
      input.focus();
      const done = (ok, note) => {
        input.disabled = true;
        ['checkBtn', 'dontKnow'].forEach(id => document.getElementById(id).remove());
        handle(item, ok, note);
      };
      const check = () => {
        if (!input.value.trim()) return;
        const res = checkForm(input.value, right, lang, item);
        done(res.ok, res.note);
      };
      document.getElementById('checkBtn').onclick = check;
      document.getElementById('dontKnow').onclick = () => done(false);
      input.onkeydown = e => { if (e.key === 'Enter') check(); };
    } else {
      const opts = SRS.shuffle([right[0], ...distractors(lang, item, right)]);
      frame(`${t.name} · ${item.v.level}`, `${prompt}
        <div class="options">${opts.map(o => `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>`);
      document.querySelectorAll('.option').forEach(btn => btn.onclick = () => {
        const ok = right.includes(btn.dataset.val);
        document.querySelectorAll('.option').forEach(b => {
          b.disabled = true;
          if (right.includes(b.dataset.val)) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        handle(item, ok);
      });
    }
  }

  // Falsche Antworten, die gut zum Lernen sind:
  // die andere Geschlechtsform, andere Personen derselben Zeit, dieselbe Person in anderen Zeiten
  function distractors(lang, item, right) {
    const { tense } = s;
    const all = forms(lang, item.v, tense);
    const first = [];
    if (item.g != null) first.push(all[item.p][1 - item.g]);
    const same = [];
    all.forEach((alts, p) => { if (p !== item.p) same.push(item.g != null && alts.length === 2 ? alts[item.g] : alts[0]); });
    const other = [];
    if (tense === 'forms') other.push(item.v.inf + 'ed', item.v.inf);
    else if (tense === 'imp') {
      const pres = forms(lang, item.v, 'pres');
      other.push(pres[IMP_TO_PRES[item.p]][0], forms(lang, item.v, 'cong')[IMP_TO_PRES[item.p]][0]);
    } else for (const t of TENSES[lang]) {
      if (t.id === tense || t.persons) continue;
      other.push(forms(lang, item.v, t.id)[item.p][0]);
    }
    const clean = arr => [...new Set(arr)].filter(x => !right.includes(x));
    const pool = [...clean(first), ...SRS.shuffle(clean(same)), ...SRS.shuffle(clean(other))];
    return [...new Set(pool)].slice(0, 3);
  }

  function handle(item, ok, note = null) {
    const { lang, tense } = s;
    SRS.answer(cardId(lang, item.v, tense), ok, s.failed.has(item.v.inf), 'conj');
    const stt = st();
    stt.stats.answers++;
    if (ok) {
      s.combo++; s.correct++;
      stt.stats.correct++;
      stt.stats.conjCorrect = (stt.stats.conjCorrect || 0) + 1;
      stt.stats.bestCombo = Math.max(stt.stats.bestCombo, s.combo);
      const gained = 8 + Math.min(s.combo - 1, 5) * 2;
      s.xp += gained;
      Game.addXp(gained);
      s.queue.shift();
      s.done++;
    } else {
      s.combo = 0; s.wrong++;
      s.failed.add(item.v.inf);
      // Dasselbe Verb kommt gleich nochmal – mit einer anderen Person
      const it = s.queue.shift();
      s.queue.splice(Math.min(2, s.queue.length), 0, newItem(lang, tense, it.v, it.p));
    }
    Storage.save();
    App.updateHeader();

    const right = rightFor(lang, tense, item);
    const t = tenseOf(lang, tense);
    const fb = document.getElementById('feedback');
    fb.className = 'feedback pop ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `
      <div class="fb-main">${ok ? (note || '✓ Richtig!') : '✗ Richtig wäre:'} <b>${show(right)}</b>
        ${speakBtn(speakText(lang, tense, item.p, right[0]), lang)}</div>
      ${tableHtml(lang, item.v, tense, item.p)}
      ${t.note ? `<div class="conj-note">${t.note}</div>` : ''}`;
    Speech.speak(speakText(lang, tense, item.p, right[0]), lang);

    const next = document.createElement('button');
    next.className = 'btn big' + (ok ? ' success' : '');
    next.style.marginTop = '12px';
    next.textContent = 'Weiter →';
    next.onclick = render;
    fb.after(next);
    next.focus();
  }

  function finish() {
    const stt = st();
    stt.stats.sessions++;
    Storage.save();
    Game.checkAchievements();
    App.updateHeader();
    const { lang, tense, opts } = s;
    const t = tenseOf(lang, tense);
    const acc = s.correct + s.wrong ? Math.round(s.correct / (s.correct + s.wrong) * 100) : 0;
    const failed = allVerbs(lang).filter(v => s.failed.has(v.inf));
    const back = backTo();
    document.getElementById('app').innerHTML = `
      <div class="card result pop">
        <h2>🎉 ${t.name} geübt!</h2>
        <div class="big-num">+${s.xp} XP</div>
        <p class="muted">${s.total} Verben · ${acc}% Trefferquote</p>
        ${failed.length ? `<h3 style="margin-top:20px">Diese Verben kommen bald nochmal:</h3>
          <div class="verb-chips" style="justify-content:center">${failed.map(v =>
            `<button class="chip" data-conj="${v.inf}" data-lang="${lang}">📋 ${v.inf}</button>`).join('')}</div>` : '<p>Fehlerfrei – stark! 💪</p>'}
        <div class="grid" style="margin-top:20px">
          <button class="btn" id="againBtn">Weiter üben</button>
          <button class="btn secondary" id="backBtn">${back === 'path' ? 'Zum Lernpfad' : 'Alle Zeiten'}</button>
        </div>
      </div>`;
    document.getElementById('againBtn').onclick = () => start(lang, tense, opts);
    document.getElementById('backBtn').onclick = () => App.go(back);
    s = null;
    if (typeof Path !== 'undefined') Path.afterActivity(lang);
  }

  // ---------- Prüfen von eingetippten Formen ----------
  const PRONOUNS = {
    it: /^(che |se )?(io|tu|lui|lei|lui\/lei|noi|voi|loro) /,
    en: /^(i|you|he|she|it|we|they|he\/she\/it) /,
  };
  function normForm(str, lang) {
    let t = str.toLowerCase().replace(/[’`´]/g, "'").replace(/[.!?,;:"()]/g, '').replace(/\s+/g, ' ').trim();
    const stripped = t.replace(PRONOUNS[lang], '');
    return stripped || t;
  }
  const noAccents = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '');

  function checkForm(input, right, lang, item) {
    const given = normForm(input, lang);
    const answers = right.map(r => normForm(r, lang));
    if (answers.includes(given)) return { ok: true };
    // Falsches Geschlecht beim Passato prossimo: als Fehler werten, aber erklären
    if (item.g != null) {
      const otherForm = normForm(forms(lang, item.v, s.tense)[item.p][1 - item.g], lang);
      if (given === otherForm) return { ok: false };
    }
    if (answers.some(a => noAccents(a) === noAccents(given))) return { ok: true, note: '✓ Fast! Achte auf den Akzent:' };
    if (answers.some(a => a.replace(/'/g, '') === given.replace(/'/g, ''))) return { ok: true, note: '✓ Fast! Achte auf den Apostroph:' };
    if (answers.some(a => a.length > 4 && levenshtein(a, given) === 1)) return { ok: true, note: '✓ Fast! Achte auf die Schreibweise:' };
    return { ok: false };
  }

  // ---------- Tabellen ----------
  function tableHtml(lang, v, tense, highlight = -1) {
    const t = tenseOf(lang, tense);
    const all = forms(lang, v, tense);
    const persons = personsOf(lang, tense);
    return `<table class="conj-table">${all.map((alts, p) => `
      <tr class="${p === highlight ? 'hl' : ''}">
        <td class="muted">${t.pre ? t.pre + ' ' : ''}${persons[p]}</td>
        <td><b>${show(alts)}</b></td>
        <td>${speakBtn(speakText(lang, tense, p, alts[0]), lang)}</td>
      </tr>`).join('')}</table>`;
  }

  // Alle Zeiten eines Verbs in einem Fenster (aus Vokabelliste, Trainer oder Suche)
  function openTable(lang, inf) {
    const v = allVerbs(lang).find(x => x.inf === inf);
    if (!v) return;
    close();
    const tenses = TENSES[lang].filter(t => verbsFor(lang, t.id).includes(v));
    const aux = lang === 'it' ? (forms(lang, v, 'pp')[0][0].includes(' ho ') || forms(lang, v, 'pp')[0][0].startsWith('ho ') ? 'avere' : 'essere') : '';
    const el = document.createElement('div');
    el.className = 'modal';
    el.id = 'conjModal';
    el.innerHTML = `
      <div class="modal-card pop">
        <button class="btn secondary modal-close" id="modalClose">✕</button>
        <div class="word" style="justify-content:flex-start">${v.inf} ${speakBtn(v.inf, lang, true)}</div>
        <div class="translation">${v.de} · ${v.level}${aux ? ` · Hilfsverb: ${aux}` : ''}</div>
        ${tenses.map(t => `<h3 class="tense-title">${t.name} <span class="muted small">${t.de}</span></h3>
          ${tableHtml(lang, v, t.id)}${t.note && (!['pp', 'futAnt', 'trap', 'congPass', 'condPass'].includes(t.id) || aux === 'essere') ? `<div class="conj-note">${t.note}</div>` : ''}`).join('')}
      </div>`;
    el.onclick = e => { if (e.target === el) close(); };
    document.body.appendChild(el);
    document.getElementById('modalClose').onclick = close;
  }
  function close() { const m = document.getElementById('conjModal'); if (m) m.remove(); }

  // Passt ein Vokabel-Eintrag zu einem Verb im Trainer? (z. B. "to go / to walk" -> go)
  function findVerb(lang, target) {
    const list = allVerbs(lang);
    for (let t of target.split('/')) {
      t = t.trim().toLowerCase().replace(/^to /, '').replace(/\(.*?\)/g, '').trim();
      const v = list.find(x => x.inf === t);
      if (v) return v;
    }
    return null;
  }
  function tableBtn(lang, target) {
    const v = findVerb(lang, target);
    return v ? `<button class="conj-btn" data-conj="${v.inf}" data-lang="${lang}" title="Konjugation anzeigen">📋</button>` : '';
  }

  return { personsOf, viewList, bindList, openTable, tableBtn, totalSummary, summary, verbsFor, start, tenseOf, TENSES, close, allVerbs };
})();
