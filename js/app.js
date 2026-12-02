// Haupt-App: Navigation und die Übersichtsseiten.
const App = (() => {
  const st = () => Storage.get();
  const lang = () => st().settings.lang;
  let selectedLevel = 'A1';

  // ---------- Kopfzeile ----------
  function updateHeader() {
    const info = Game.levelInfo(st().xp);
    document.getElementById('xp').textContent = st().xp;
    document.getElementById('level').textContent = info.level;
    document.getElementById('streak').textContent = Game.currentStreak();
    document.getElementById('levelFill').style.width = (info.progress * 100) + '%';
    document.querySelectorAll('#langSwitch button').forEach(b =>
      b.classList.toggle('active', b.dataset.lang === lang()));
  }

  // ---------- Bausteine ----------
  const progressStack = (sum, withLegend = true, withHints = false) => stageBar(sum, withLegend, withHints);

  const statusLabel = { new: 'Neu', learning: 'Am Lernen', solid: 'Fast sicher', mastered: 'Kann ich', hard: 'Üben!' };
  const flag = l => (l === 'en' ? '🇬🇧' : '🇮🇹');

  // Hinweis, die App auf dem iPhone zum Home-Bildschirm hinzuzufügen
  function installHint() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const standalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    if (!ios || standalone || localStorage.getItem('lq-hide-install')) return '';
    return `<div class="card hint">
      📲 <b>Als App installieren:</b> Tippe unten auf <b>Teilen</b> <span class="muted">(□↑)</span> und dann auf
      <b>„Zum Home-Bildschirm"</b>. So läuft LinguaQuest wie eine echte App – auch offline – und dein Fortschritt bleibt sicher gespeichert.
      <button class="link-btn" id="hideInstall">Ausblenden</button></div>`;
  }

  // ---------- Startseite ----------
  function viewHome() {
    const sum = SRS.summary(lang());
    const goal = st().settings.dailyGoal;
    const daily = Game.dailyXp();
    const pct = Math.min(100, Math.round(daily / goal * 100));
    const info = Game.levelInfo(st().xp);
    const placed = st().placement[lang()];

    return `
      ${installHint()}
      ${Path.homeCard(lang())}
      <div class="card goal">
        <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
        <div style="flex:1">
          <h2>${pct >= 100 ? 'Tagesziel geschafft! 🎯' : 'Dein Tagesziel'}</h2>
          <p class="muted">${daily} / ${goal} XP heute · noch ${info.toNext} XP bis Level ${info.level + 1}</p>
          <button class="btn big" id="dailyBtn">
            ${sum.due ? `🔁 Wiederholen (${sum.due} fällig)` : '▶ Freies Training'}
          </button>
        </div>
      </div>

      ${placed ? '' : `
      <div class="card hint">
        🧭 <b>Noch nicht eingestuft:</b> Mach den kurzen Einstufungstest, damit du nicht bei A1 anfangen musst.
        <button class="btn" id="placeBtn" style="margin-top:10px; width:100%">Einstufungstest ${langName(lang())}</button>
      </div>`}

      <div class="card">
        <h3>${flag(lang())} Dein ${langName(lang())}-Wortschatz ${placed ? `<span class="status learning">Start: ${placed}</span>` : ''}</h3>
        ${progressStack(sum, true, true)}
        <p class="muted">${sum.mastered} von ${sum.total} Wörtern sicher gelernt (${sum.total ? Math.round(sum.mastered / sum.total * 100) : 0} %).</p>
      </div>

      ${(() => {
        const c = Conj.totalSummary(lang());
        return `<div class="card level-tile" id="verbsCard">
          <h3>🔤 Konjugation ${c.due ? `<span class="status hard">${c.due} fällig</span>` : ''}</h3>
          <div class="stack"><div class="mastered" style="width:${c.total ? c.mastered / c.total * 100 : 0}%"></div>
            <div class="solid" style="width:${c.total ? c.solid / c.total * 100 : 0}%"></div><div class="learning" style="width:${c.total ? (c.learning + c.hard) / c.total * 100 : 0}%"></div></div>
          <p class="muted">${c.mastered} von ${c.total} Verbformen sicher – tippe hier zum Üben.</p>
        </div>`;
      })()}

      <div class="grid">
        <div class="card level-tile" id="textsCard">
          <h3>📖 Lesen & Hören</h3>
          <p class="muted">${Texts.list(lang()).filter(t => Texts.isDone(lang(), t.id)).length} von ${Texts.list(lang()).length} Texten verstanden</p>
        </div>
        <div class="card level-tile" id="buildCard">
          <h3>🧩 Sätze bauen</h3>
          <p class="muted">Sätze aus deinen gelernten Wörtern zusammensetzen</p>
        </div>
      </div>

      <div class="grid">
        ${SRS.LEVELS.map(lv => {
          const s = SRS.summary(lang(), lv);
          return `<div class="card level-tile" data-level="${lv}">
            <div class="badge">${lv}${lv === 'B2' ? ' ⭐' : ''}</div>
            <p class="muted">${s.mastered}/${s.total} gemeistert${s.due ? ` · ${s.due} fällig` : ''}</p>
            ${progressStack(s, false)}
          </div>`;
        }).join('')}
      </div>`;
  }

  function bindHome() {
    document.getElementById('dailyBtn').onclick = () => Trainer.start(lang(), null);
    const pb = document.getElementById('placeBtn');
    if (pb) pb.onclick = () => Placement.intro(lang());
    const hi = document.getElementById('hideInstall');
    if (hi) hi.onclick = () => { localStorage.setItem('lq-hide-install', '1'); route(); };
    Path.bindHome(lang());
    document.getElementById('verbsCard').onclick = () => go('verbs');
    document.getElementById('textsCard').onclick = () => go('texts');
    document.getElementById('buildCard').onclick = () => Build.start(lang(), { back: 'home' });
    document.querySelectorAll('.level-tile[data-level]').forEach(t => t.onclick = () => {
      selectedLevel = t.dataset.level;
      go('vocab');
    });
  }

  // ---------- Vokabel-Übersicht ----------
  function viewVocab() {
    const sum = SRS.summary(lang(), selectedLevel);
    const list = SRS.words(lang(), selectedLevel);
    return `
      <div class="card">
        <div class="level-pick">
          ${SRS.LEVELS.map(lv => `<button class="btn ${lv === selectedLevel ? '' : 'secondary'}" data-lv="${lv}">${lv}${lv === 'B2' ? ' ⭐' : ''}</button>`).join('')}
        </div>
        <h2>Niveau ${selectedLevel}</h2>
        ${progressStack(sum, true, true)}
        <button class="btn big" id="learnLevel" style="margin-top:16px">▶ ${selectedLevel} trainieren</button>
      </div>
      <div class="card">
        <input class="search" id="search" placeholder="🔍 Wort suchen …" autocomplete="off" />
        <ul class="word-list" id="wordList">
          ${list.map(w => {
            const stt = SRS.status(w.card);
            return `<li data-search="${escapeAttr((w.de + ' ' + w.target).toLowerCase())}">
              <div class="w-main">
                <span class="de">${w.de}</span>
                <span class="tgt">${w.target}</span>
                <span class="status ${stt}">${statusLabel[stt]}</span>
                ${Conj.tableBtn(lang(), w.target)}
                ${speakBtn(w.target, lang())}
              </div>
              <div class="w-example muted">${exampleHtml(w.example)} – ${w.exampleDe}</div>
            </li>`;
          }).join('')}
        </ul>
      </div>`;
  }

  function bindVocab() {
    document.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { selectedLevel = b.dataset.lv; route(); });
    document.getElementById('learnLevel').onclick = () => Trainer.start(lang(), selectedLevel);
    document.getElementById('search').oninput = e => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll('#wordList li').forEach(li => { li.style.display = li.dataset.search.includes(q) ? '' : 'none'; });
    };
  }

  // ---------- Erfolge, Statistik, Einstellungen ----------
  function viewStats() {
    const s = st();
    const acc = s.stats.answers ? Math.round(s.stats.correct / s.stats.answers * 100) : 0;
    const set = s.settings;
    return `
      <div class="grid">
        <div class="card"><div class="muted">Gemeisterte Wörter</div><h2>${Game.masteredTotal()}</h2></div>
        <div class="card"><div class="muted">Trefferquote</div><h2>${acc}%</h2></div>
        <div class="card"><div class="muted">Sessions</div><h2>${s.stats.sessions}</h2></div>
        <div class="card"><div class="muted">Beste Kombo</div><h2>⚡ ${s.stats.bestCombo}</h2></div>
      </div>
      <h2>🏆 Erfolge (${s.achievements.length}/${Game.ACHIEVEMENTS.length})</h2>
      <div class="grid">
        ${Game.ACHIEVEMENTS.map(a => `
          <div class="card achievement ${s.achievements.includes(a.id) ? 'unlocked' : ''}">
            <div class="icon">${a.icon}</div>
            <div><b>${a.name}</b><div class="muted">${a.desc}</div></div>
          </div>`).join('')}
      </div>

      <div class="card settings" style="margin-top:16px">
        <h3>⚙️ Einstellungen</h3>
        <label>Tagesziel (XP)
          <select id="goalSel">${[30, 50, 100, 200].map(g =>
            `<option ${g === set.dailyGoal ? 'selected' : ''}>${g}</option>`).join('')}</select>
        </label>
        <label>Neue Wörter pro Runde
          <select id="newSel">${[3, 5, 8, 12, 15].map(g =>
            `<option ${g === set.newPerSession ? 'selected' : ''}>${g}</option>`).join('')}</select>
        </label>
        <label>Sprechübungen (Mikrofon)
          <input type="checkbox" id="speakChk" ${set.speaking ? 'checked' : ''} ${Speech.canListen() ? '' : 'disabled'} />
        </label>
        ${Speech.canListen() ? '' : '<p class="muted">Dieser Browser unterstützt keine Spracherkennung.</p>'}
        <p><button class="btn secondary" id="placeAgain">🧭 Einstufungstest ${langName(lang())} ${s.placement[lang()] ? 'wiederholen' : 'machen'}</button></p>

        <h3>💾 Sicherung</h3>
        <p class="muted">Dein Fortschritt liegt nur auf diesem Gerät. Speichere ab und zu eine Sicherung – damit kannst du ihn auch auf ein anderes Gerät übertragen.</p>
        <div class="grid">
          <button class="btn secondary" id="exportBtn">Sicherung speichern</button>
          <label class="btn secondary file-btn">Sicherung laden<input type="file" id="importFile" accept="application/json,.json" hidden /></label>
        </div>
        <p style="margin-top:20px"><button class="link-btn danger" id="resetBtn">Fortschritt komplett zurücksetzen</button></p>
        <p class="muted small">Version ${Updater.version() || '–'} · Updates werden automatisch geladen.</p>
      </div>`;
  }

  function bindStats() {
    const set = st().settings;
    document.getElementById('goalSel').onchange = e => { set.dailyGoal = +e.target.value; Storage.save(); };
    document.getElementById('newSel').onchange = e => { set.newPerSession = +e.target.value; Storage.save(); };
    document.getElementById('speakChk').onchange = e => { set.speaking = e.target.checked; Storage.save(); };
    document.getElementById('placeAgain').onclick = () => Placement.intro(lang());
    document.getElementById('exportBtn').onclick = () => Storage.exportFile();
    document.getElementById('importFile').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      if (!confirm('Aktuellen Fortschritt durch die Sicherung ersetzen?')) return;
      try { await Storage.importFile(f); toast('✅ Sicherung geladen'); route(); }
      catch { toast('⚠️ Datei konnte nicht gelesen werden'); }
    };
    document.getElementById('resetBtn').onclick = () => {
      if (confirm('Wirklich den gesamten Fortschritt löschen? Das kann nicht rückgängig gemacht werden.')) {
        Storage.reset(); route();
      }
    };
  }

  // ---------- Router ----------
  const views = {
    home: [viewHome, bindHome],
    vocab: [viewVocab, bindVocab],
    grammar: [() => Grammar.viewList(lang()), () => Grammar.bindList(lang())],
    verbs: [() => Conj.viewList(lang()), () => Conj.bindList(lang())],
    path: [() => Path.viewMap(lang()), () => Path.bindMap(lang())],
    texts: [() => Texts.viewList(lang()), () => Texts.bindList(lang())],
    stats: [viewStats, bindStats],
  };

  function route() {
    const name = (location.hash || '#home').slice(1);
    Texts.stop(); // laufende Text-Wiedergabe beim Seitenwechsel beenden
    const [view, bind] = views[name] || views.home;
    document.getElementById('app').innerHTML = view();
    bind();
    document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.view === (['path', 'texts'].includes(name) ? 'home' : name)));
    updateHeader();
    Updater.applyIfIdle(); // wartendes Update einspielen, sobald keine Übung mehr läuft
  }

  // Zu einer Seite wechseln (rendert auch neu, wenn man schon dort ist)
  function go(name) {
    if (location.hash === '#' + name) route();
    else location.hash = '#' + name;
  }

  function init() {
    window.addEventListener('hashchange', route);
    document.querySelectorAll('#langSwitch button').forEach(b => b.onclick = () => {
      st().settings.lang = b.dataset.lang;
      Storage.save();
      route();
    });
    // Alle Lautsprecher-Buttons (auch später erzeugte) per Event-Delegation
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-speak]');
      if (btn) Speech.speak(btn.dataset.speak, btn.dataset.lang);
      // Konjugationstabelle eines Verbs öffnen (Vokabelliste, Trainer, Suche)
      const conj = e.target.closest('[data-conj]');
      if (conj) Conj.openTable(conj.dataset.lang, conj.dataset.conj);
    });
    Game.checkAchievements();
    route();

    // Offline-Fähigkeit (nur wenn über http/https geöffnet)
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    Updater.start();
  }

  // ---------- Automatische Updates ----------
  // Beim Start und jedes Mal, wenn die App wieder in den Vordergrund kommt, wird version.json geprüft.
  // Gibt es eine neue Version, lädt die App neu – aber nie mitten in einer Übung.
  const Updater = (() => {
    let loaded = null, pending = false;
    const fetchVersion = async () => {
      try {
        const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
        return (await r.json()).version;
      } catch { return null; } // offline: einfach weiter
    };
    const inSession = () => !!document.querySelector('.session-head, .result');
    async function check() {
      const v = await fetchVersion();
      if (!v) return;
      if (!loaded) { loaded = v; return; }
      if (v !== loaded) { pending = true; applyIfIdle(); }
    }
    function applyIfIdle() {
      if (!pending || inSession()) return;
      pending = false;
      toast('🔄 Neue Version – wird geladen …');
      setTimeout(async () => {
        try { const reg = await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch {}
        location.reload();
      }, 1200);
    }
    function start() {
      if (!location.protocol.startsWith('http')) return;
      check();
      document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
      setInterval(check, 30 * 60 * 1000);
    }
    return { start, applyIfIdle, version: () => loaded };
  })();

  return { init, route, go, updateHeader };
})();

App.init();
