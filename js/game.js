// Spielmechanik: XP, Level, Tages-Streak, Tagesziel und Erfolge.
const Game = (() => {
  // XP benötigt, um Level n zu erreichen: 100, 250, 450, 700, ... (wird stetig mehr)
  const xpForLevel = n => 50 * (n - 1) * (n + 2) / 2;

  function levelInfo(xp) {
    let lv = 1;
    while (xp >= xpForLevel(lv + 1)) lv++;
    const cur = xpForLevel(lv), next = xpForLevel(lv + 1);
    return { level: lv, progress: (xp - cur) / (next - cur), toNext: next - xp };
  }

  function addXp(amount) {
    const s = Storage.get();
    const before = levelInfo(s.xp).level;
    s.xp += amount;
    if (s.daily.date !== today()) s.daily = { date: today(), xp: 0 };
    s.daily.xp += amount;
    touchStreak();
    Storage.save();
    const after = levelInfo(s.xp).level;
    if (after > before) toast(`🎉 Level ${after} erreicht!`);
  }

  // Streak zählt, wenn an aufeinanderfolgenden Tagen gelernt wird
  function touchStreak() {
    const st = Storage.get().streak;
    if (st.lastDay === today()) return;
    st.count = st.lastDay === today(-1) ? st.count + 1 : 1;
    st.lastDay = today();
  }

  // Streak anzeigen: ist der letzte Lerntag älter als gestern, ist er verloren
  function currentStreak() {
    const st = Storage.get().streak;
    return st.lastDay === today() || st.lastDay === today(-1) ? st.count : 0;
  }

  function dailyXp() {
    const d = Storage.get().daily;
    return d.date === today() ? d.xp : 0;
  }

  // ---------- Erfolge ----------
  const ACHIEVEMENTS = [
    { id: 'first',     icon: '🌱', name: 'Erster Schritt',    desc: 'Erste Lernsession abgeschlossen', test: s => s.stats.sessions >= 1 },
    { id: 'words10',   icon: '📗', name: 'Wortsammler',       desc: '10 Wörter gemeistert',            test: () => masteredTotal() >= 10 },
    { id: 'words50',   icon: '📚', name: 'Bücherwurm',        desc: '50 Wörter gemeistert',            test: () => masteredTotal() >= 50 },
    { id: 'words100',  icon: '🧠', name: 'Wortgenie',         desc: '100 Wörter gemeistert',           test: () => masteredTotal() >= 100 },
    { id: 'combo10',   icon: '⚡', name: 'Kombo-König',       desc: '10 richtige Antworten in Folge',  test: s => s.stats.bestCombo >= 10 },
    { id: 'streak3',   icon: '🔥', name: 'Dranbleiber',       desc: '3 Tage in Folge gelernt',         test: () => currentStreak() >= 3 },
    { id: 'streak7',   icon: '🏅', name: 'Wochenheld',        desc: '7 Tage in Folge gelernt',         test: () => currentStreak() >= 7 },
    { id: 'streak30',  icon: '👑', name: 'Unaufhaltsam',      desc: '30 Tage in Folge gelernt',        test: () => currentStreak() >= 30 },
    { id: 'goal',      icon: '🎯', name: 'Zielstrebig',       desc: 'Tagesziel erreicht',              test: s => dailyXp() >= s.settings.dailyGoal },
    { id: 'bilingual', icon: '🌍', name: 'Zweisprachig',      desc: 'In beiden Sprachen gelernt',      test: s => ['en', 'it'].every(l => Object.keys(s.cards).some(k => k.startsWith(l + ':'))) },
    { id: 'placement', icon: '🧭', name: 'Standort bestimmt', desc: 'Einstufungstest gemacht',        test: s => Object.keys(s.placement).length > 0 },
    { id: 'grammar1',  icon: '📐', name: 'Grammatik-Fan',     desc: 'Ein Grammatikthema mit 80 % geschafft', test: s => Object.values(s.grammar).some(p => p >= 80) },
    { id: 'grammar5',  icon: '🎓', name: 'Grammatik-Profi',   desc: '5 Grammatikthemen mit 80 % geschafft',  test: s => Object.values(s.grammar).filter(p => p >= 80).length >= 5 },
    { id: 'conj50',    icon: '🔤', name: 'Verb-Virtuose',     desc: '50 Verbformen richtig konjugiert',  test: s => (s.stats.conjCorrect || 0) >= 50 },
    { id: 'conj500',   icon: '🎼', name: 'Konjugations-Meister', desc: '500 Verbformen richtig konjugiert', test: s => (s.stats.conjCorrect || 0) >= 500 },
    { id: 'irregular', icon: '🦄', name: 'Unregelmäßig? Na und!', desc: '20 unregelmäßige englische Verben sicher', test: s => Object.entries(s.conj || {}).filter(([k, c]) => k.startsWith('conj:en:') && k.endsWith(':forms') && c.box >= 4).length >= 20 },
    { id: 'path1',     icon: '🧭', name: 'Auf dem Weg',       desc: '10 Schritte im Lernpfad geschafft', test: s => Object.entries(s.path || {}).some(([k, v]) => k.endsWith(':doneCount') && v >= 10) },
    { id: 'pathA2',    icon: '🎒', name: 'Grundlagen sitzen', desc: 'Abschlusstest A2 bestanden', test: s => Object.entries(s.path || {}).some(([k, v]) => k.endsWith(':A2') && v === true) },
    { id: 'pathB1',    icon: '🎯', name: 'Ziel erreicht',     desc: 'Abschlusstest B1 bestanden', test: s => Object.entries(s.path || {}).some(([k, v]) => k.endsWith(':B1') && v === true) },
    { id: 'pathB2',    icon: '🏔️', name: 'Gipfel erreicht',   desc: 'Abschlusstest B2 bestanden', test: s => Object.entries(s.path || {}).some(([k, v]) => k.endsWith(':B2') && v === true) },
    { id: 'texts4',    icon: '🎧', name: 'Gut zugehört',      desc: '4 Texte verstanden', test: s => Object.values(s.texts || {}).filter(p => p >= 75).length >= 4 },
    { id: 'build50',   icon: '🧩', name: 'Satzbaumeister',    desc: '50 Sätze richtig gebaut', test: s => (s.stats.buildCorrect || 0) >= 50 },
    { id: 'levelA1', icon: '🥉', name: 'A1 geschafft',      desc: 'Alle A1-Wörter einer Sprache gemeistert', test: () => levelDone('A1') },
    { id: 'levelB2',   icon: '🥇', name: 'B2-Profi',          desc: 'Alle B2-Wörter einer Sprache gemeistert', test: () => levelDone('B2') },
  ];

  function masteredTotal() {
    return Object.values(Storage.get().cards).filter(c => c.box >= SRS.MASTERED_BOX && !c.lastWrong).length;
  }
  function levelDone(level) {
    return ['en', 'it'].some(l => { const s = SRS.summary(l, level); return s.total > 0 && s.mastered === s.total; });
  }

  function checkAchievements() {
    const s = Storage.get();
    for (const a of ACHIEVEMENTS) {
      if (!s.achievements.includes(a.id) && a.test(s)) {
        s.achievements.push(a.id);
        toast(`🏆 Erfolg: ${a.name}`);
      }
    }
    Storage.save();
  }

  return { levelInfo, addXp, currentStreak, dailyXp, ACHIEVEMENTS, checkAchievements, masteredTotal };
})();

// Kurze Einblendung unten am Bildschirm (mehrere werden nacheinander gezeigt)
// Kurze Meldung oben am Bildschirm. Mehrere werden nacheinander gezeigt.
// Antippen oder Wegwischen schließt sie sofort; die Anzeigedauer richtet sich nach der Textlänge.
const toast = (() => {
  const queue = [];
  let busy = false, timer = null, el = null, startY = null;

  function hide() {
    if (!busy) return;
    clearTimeout(timer);
    el.classList.remove('show');
    timer = setTimeout(next, 350);
  }

  function next() {
    if (!queue.length) { busy = false; return; }
    busy = true;
    const msg = queue.shift();
    el.innerHTML = '';
    el.append(msg);
    const hint = document.createElement('span');
    hint.className = 'toast-hint';
    hint.textContent = 'Tippen zum Schließen';
    if (msg.length > 40) el.append(hint);
    el.classList.add('show');
    const duration = Math.min(5000, 1800 + msg.length * 35);
    timer = setTimeout(hide, duration);
  }

  function setup() {
    el = document.getElementById('toast');
    el.addEventListener('click', hide);
    // Wischen (egal in welche Richtung) schließt ebenfalls
    el.addEventListener('touchstart', e => { startY = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchmove', e => { if (startY !== null && Math.abs(e.touches[0].clientY - startY) > 10) { startY = null; hide(); } }, { passive: true });
  }

  return msg => {
    if (!el) setup();
    queue.push(String(msg));
    if (!busy) next();
  };
})();
