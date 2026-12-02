// Grammatik-Lektionen: Erklärung lesen, dann Übung mit Auswahlantworten.
const Grammar = (() => {
  const topics = lang => window.GRAMMAR[lang] || [];
  const key = (lang, id) => `${lang}:${id}`;
  const best = (lang, id) => Storage.get().grammar[key(lang, id)];

  // Übersicht aller Themen, nach Niveau gruppiert
  function viewList(lang) {
    const list = topics(lang);
    const done = list.filter(t => (best(lang, t.id) || 0) >= 80).length;
    return `
      <div class="card">
        <h2>📐 Grammatik ${langName(lang)}</h2>
        <div class="stack"><div class="mastered" style="width:${list.length ? done / list.length * 100 : 0}%"></div></div>
        <p class="muted">${done} von ${list.length} Themen sicher (ab 80 %)</p>
      </div>
      ${SRS.LEVELS.map(lv => {
        const ts = list.filter(t => t.level === lv);
        if (!ts.length) return '';
        return `<h3>${lv}</h3><div class="grid">${ts.map(t => {
          const b = best(lang, t.id);
          const badge = b === undefined ? '<span class="status new">Neu</span>'
            : `<span class="status ${b >= 80 ? 'mastered' : 'learning'}">${b} %</span>`;
          return `<div class="card level-tile" data-topic="${t.id}"><b>${t.title}</b><div style="margin-top:8px">${badge}</div></div>`;
        }).join('')}</div>`;
      }).join('')}`;
  }

  function bindList(lang) {
    document.querySelectorAll('[data-topic]').forEach(el => el.onclick = () => openTopic(lang, el.dataset.topic));
  }

  // Erklärung eines Themas
  let backTo = 'grammar';
  function openTopic(lang, id, back = null) {
    if (back) backTo = back;
    const t = topics(lang).find(x => x.id === id);
    document.getElementById('app').innerHTML = `
      <div class="card pop">
        <button class="link-btn" id="backBtn">← ${backTo === 'path' ? 'Zum Lernpfad' : 'Alle Themen'}</button>
        <div class="prompt-label">${t.level}</div>
        <h2>${t.title}</h2>
        <div class="explain">${t.explain}</div>
        <button class="btn big" id="practiceBtn" style="margin-top:16px">▶ Üben (${t.exercises.length} Aufgaben)</button>
      </div>`;
    document.getElementById('backBtn').onclick = () => { const b = backTo; backTo = 'grammar'; App.go(b); };
    document.getElementById('practiceBtn').onclick = () => practice(lang, t);
    window.scrollTo(0, 0);
  }

  // Übungsrunde
  function practice(lang, t) {
    const items = SRS.shuffle(t.exercises);
    let i = 0, correct = 0;

    const show = () => {
      if (i >= items.length) return result();
      const [sentence, opts, de] = items[i];
      const right = opts[0];
      document.getElementById('app').innerHTML = `
        <div class="session-head">
          <button class="btn secondary" id="quitBtn">✕</button>
          <div class="session-progress"><div style="width:${i / items.length * 100}%"></div></div>
          <div class="combo">${i + 1}/${items.length}</div>
        </div>
        <div class="card question pop">
          <div class="prompt-label">${t.title}</div>
          <div class="sentence">${sentence.replace('___', '<span class="gap">_____</span>')}</div>
          <div class="muted">${de}</div>
          <div class="options">${SRS.shuffle(opts).map(o =>
            `<button class="option" data-val="${escapeAttr(o)}">${o}</button>`).join('')}</div>
          <div id="feedback"></div>
        </div>`;
      document.getElementById('quitBtn').onclick = () => openTopic(lang, t.id);
      document.querySelectorAll('.option').forEach(btn => btn.onclick = () => {
        const ok = btn.dataset.val === right;
        document.querySelectorAll('.option').forEach(b => {
          b.disabled = true;
          if (b.dataset.val === right) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        // "(kein Artikel)" o. Ä. wird nicht vorgelesen, sondern weggelassen
        const fill = right.startsWith('(') ? '' : right;
        const full = sentence.replace('___', fill).replace(/\s+/g, ' ').trim();
        document.querySelector('.gap').textContent = right;
        if (ok) { correct++; Game.addXp(5); }
        const fb = document.getElementById('feedback');
        fb.className = 'feedback pop ' + (ok ? 'ok' : 'bad');
        fb.innerHTML = `<div class="fb-main">${ok ? '✓ Richtig!' : `✗ Richtig: <b>${right}</b>`} ${speakBtn(full, lang)}</div>`;
        Speech.speak(full, lang);
        const next = document.createElement('button');
        next.className = 'btn big' + (ok ? ' success' : '');
        next.style.marginTop = '12px';
        next.textContent = 'Weiter →';
        next.onclick = () => { i++; show(); };
        fb.after(next);
        next.focus();
        App.updateHeader();
      });
    };

    const result = () => {
      const pct = Math.round(correct / items.length * 100);
      const st = Storage.get();
      const k = key(lang, t.id);
      st.grammar[k] = Math.max(st.grammar[k] || 0, pct);
      Storage.save();
      Game.checkAchievements();
      document.getElementById('app').innerHTML = `
        <div class="card result pop">
          <h2>${pct >= 80 ? '🎉 Sitzt!' : '💪 Weiter üben!'}</h2>
          <div class="big-num">${pct} %</div>
          <p class="muted">${correct} von ${items.length} richtig · +${correct * 5} XP</p>
          <div class="grid" style="margin-top:20px">
            <button class="btn" id="againBtn">Nochmal</button>
            <button class="btn secondary" id="listBtn">${backTo === 'path' ? 'Zum Lernpfad' : 'Alle Themen'}</button>
          </div>
        </div>`;
      document.getElementById('againBtn').onclick = () => practice(lang, t);
      document.getElementById('listBtn').onclick = () => { const b = backTo; backTo = 'grammar'; App.go(b); };
      Path.afterActivity(lang);
    };

    show();
  }

  return { viewList, bindList, openTopic };
})();
