// Lesen & Hören: kurze Texte und Dialoge pro Niveau mit Verständnisfragen.
//   - Alles anhören (Zeile für Zeile, aktuelle Zeile wird hervorgehoben) oder einzelne Sätze
//   - Zeile antippen zeigt die deutsche Übersetzung
//   - Hörmodus: Text ausblenden und nur zuhören
//   - Danach Verständnisfragen; ab 75 % gilt der Text als verstanden
const Texts = (() => {
  const PASS = 75;
  const st = () => Storage.get();
  const list = lang => (window.TEXTS && window.TEXTS[lang]) || [];
  const find = (lang, id) => list(lang).find(t => t.id === id);
  const best = (lang, id) => (st().texts || {})[`${lang}:${id}`];
  let stop = () => {};
  let backTo = 'texts';

  // ---------- Übersicht ----------
  function viewList(lang) {
    const all = list(lang);
    const done = all.filter(t => (best(lang, t.id) || 0) >= PASS).length;
    return `
      <div class="card">
        <h2>📖 Lesen & Hören · ${langName(lang)}</h2>
        <p class="muted">Kurze Texte und Alltagsdialoge. Hör sie dir an, tippe Sätze an, um die Übersetzung zu sehen,
          und beantworte danach die Verständnisfragen.</p>
        <div class="stack"><div class="mastered" style="width:${all.length ? (done / all.length) * 100 : 0}%"></div></div>
        <p class="muted">${done} von ${all.length} Texten verstanden</p>
      </div>
      ${SRS.LEVELS.map(lv => {
        const ts = all.filter(t => t.level === lv);
        if (!ts.length) return '';
        return `<h3>${lv}</h3><div class="grid">${ts.map(t => {
          const b = best(lang, t.id);
          const badge = b === undefined ? '<span class="status new">Neu</span>'
            : `<span class="status ${b >= PASS ? 'mastered' : 'learning'}">${b} %</span>`;
          return `<div class="card level-tile" data-text="${t.id}">
            <b>${t.type === 'dialog' ? '💬' : '📖'} ${t.title}</b>
            <div class="muted small">${t.type === 'dialog' ? 'Dialog' : 'Text'} · ${t.lines.length} Sätze</div>
            <div style="margin-top:8px">${badge}</div></div>`;
        }).join('')}</div>`;
      }).join('')}`;
  }

  function bindList(lang) {
    document.querySelectorAll('[data-text]').forEach(el => el.onclick = () => open(lang, el.dataset.text, 'texts'));
  }

  // ---------- Text lesen / hören ----------
  function open(lang, id, back = null) {
    if (back) backTo = back;
    const t = find(lang, id);
    if (!t) return;
    stop();
    document.getElementById('app').innerHTML = `
      <div class="card pop text-card">
        <button class="link-btn" id="backBtn">← ${backTo === 'path' ? 'Zum Lernpfad' : 'Alle Texte'}</button>
        <div class="prompt-label">${t.level} · ${t.type === 'dialog' ? 'Dialog' : 'Text'}</div>
        <h2>${t.type === 'dialog' ? '💬' : '📖'} ${t.title}</h2>
        <div class="text-controls">
          <button class="btn" id="playAll">▶ Alles anhören</button>
          <button class="btn secondary" id="toggleText">🙈 Nur hören</button>
        </div>
        <p class="muted small">Tipp auf einen Satz, um die Übersetzung zu sehen.</p>
        <div class="text-lines" id="textLines">
          ${t.lines.map(([speaker, line, de], i) => `
            <div class="text-line" data-i="${i}">
              ${speaker ? `<div class="speaker">${speaker}</div>` : ''}
              <div class="line-row">
                <div class="line-text">${line}<div class="line-de">${de}</div></div>
                ${speakBtn(line, lang)}
              </div>
            </div>`).join('')}
        </div>
        <button class="btn big" id="toQuestions" style="margin-top:16px">✏️ Verständnisfragen (${t.questions.length})</button>
      </div>`;

    document.getElementById('backBtn').onclick = () => { stop(); App.go(backTo); };
    document.querySelectorAll('.text-line').forEach(el => el.addEventListener('click', e => {
      if (e.target.closest('[data-speak]')) return; // Lautsprecher hat eigene Funktion
      el.classList.toggle('show-de');
    }));
    const lines = [...document.querySelectorAll('.text-line')];
    const playBtn = document.getElementById('playAll');
    let playing = false;
    const setIdle = () => { playing = false; playBtn.textContent = '▶ Alles anhören'; lines.forEach(l => l.classList.remove('active')); };
    playBtn.onclick = () => {
      if (playing) { stop(); setIdle(); return; }
      playing = true;
      playBtn.textContent = '⏸ Stopp';
      stop = Speech.speakAll(t.lines.map(([speaker, text]) => ({ speaker, text })), lang, {
        onLine: i => {
          lines.forEach(l => l.classList.remove('active'));
          lines[i].classList.add('active');
          if (!document.getElementById('textLines').classList.contains('hidden')) lines[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        },
        onEnd: setIdle,
      });
    };
    const toggle = document.getElementById('toggleText');
    toggle.onclick = () => {
      const box = document.getElementById('textLines');
      box.classList.toggle('hidden');
      toggle.textContent = box.classList.contains('hidden') ? '👁 Text zeigen' : '🙈 Nur hören';
    };
    document.getElementById('toQuestions').onclick = () => { stop(); questions(lang, t); };
    window.scrollTo(0, 0);
  }

  // ---------- Verständnisfragen ----------
  function questions(lang, t) {
    const qs = t.questions;
    let i = 0, correct = 0;
    const ask = () => {
      if (i >= qs.length) return result();
      const [q, opts] = qs[i];
      document.getElementById('app').innerHTML = `
        <div class="session-head">
          <button class="btn secondary" id="quitBtn">✕</button>
          <div class="session-progress"><div style="width:${(i / qs.length) * 100}%"></div></div>
          <div class="combo">${i + 1}/${qs.length}</div>
        </div>
        <div class="card question pop">
          <div class="prompt-label">${t.title}</div>
          <div class="sentence">${q}</div>
          <div class="options one-col">${SRS.shuffle(opts).map(o => `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>
          <button class="link-btn" id="reread">📖 Text nochmal ansehen</button>
          <div id="feedback"></div>
        </div>`;
      document.getElementById('quitBtn').onclick = () => open(lang, t.id);
      document.getElementById('reread').onclick = () => showTextOverlay(lang, t);
      document.querySelectorAll('.option').forEach(btn => btn.onclick = () => {
        const ok = btn.dataset.val === opts[0];
        if (ok) { correct++; Game.addXp(5); }
        document.querySelectorAll('.option').forEach(b => { b.disabled = true; if (b.dataset.val === opts[0]) b.classList.add('correct'); });
        if (!ok) btn.classList.add('wrong');
        App.updateHeader();
        const next = document.createElement('button');
        next.className = 'btn big' + (ok ? ' success' : '');
        next.style.marginTop = '12px';
        next.textContent = i + 1 < qs.length ? 'Weiter →' : 'Ergebnis →';
        next.onclick = () => { i++; ask(); };
        document.getElementById('feedback').after(next);
        document.getElementById('reread').remove();
        next.focus();
      });
    };
    const result = () => {
      const pct = Math.round((correct / qs.length) * 100);
      const s = st();
      s.texts = s.texts || {};
      const key = `${lang}:${t.id}`;
      s.texts[key] = Math.max(s.texts[key] || 0, pct);
      Storage.save();
      Game.checkAchievements();
      document.getElementById('app').innerHTML = `
        <div class="card result pop">
          <h2>${pct >= PASS ? '🎉 Gut verstanden!' : '💪 Lies es nochmal'}</h2>
          <div class="big-num">${pct} %</div>
          <p class="muted">${correct} von ${qs.length} richtig · +${correct * 5} XP</p>
          <div class="grid" style="margin-top:16px">
            <button class="btn" id="againBtn">Text nochmal</button>
            <button class="btn secondary" id="backBtn">${backTo === 'path' ? 'Zum Lernpfad' : 'Alle Texte'}</button>
          </div>
        </div>`;
      document.getElementById('againBtn').onclick = () => open(lang, t.id);
      document.getElementById('backBtn').onclick = () => App.go(backTo);
      Path.afterActivity(lang);
    };
    ask();
  }

  // Text während der Fragen nochmal einblenden (ohne die Fragen zu verlieren)
  function showTextOverlay(lang, t) {
    const el = document.createElement('div');
    el.className = 'modal';
    el.id = 'conjModal';
    el.innerHTML = `<div class="modal-card pop">
      <button class="btn secondary modal-close" id="modalClose">✕</button>
      <h3 style="padding-right:56px">${t.title}</h3>
      ${t.lines.map(([speaker, line]) => `<p>${speaker ? `<b>${speaker}:</b> ` : ''}${line} ${speakBtn(line, lang)}</p>`).join('')}
    </div>`;
    el.onclick = e => { if (e.target === el) el.remove(); };
    document.body.appendChild(el);
    document.getElementById('modalClose').onclick = () => el.remove();
  }

  const isDone = (lang, id) => (best(lang, id) || 0) >= PASS;

  return { viewList, bindList, open, isDone, list, PASS, stop: () => stop() };
})();
