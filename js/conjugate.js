// Konjugations-Engine: erzeugt alle Verbformen aus Regeln + Ausnahmen (js/data/verbs-*.js).
// Jede Form ist ein Array möglicher richtiger Antworten, z. B. ["sono andato", "sono andata"].
const Conjugator = (() => {
  // ---------------- Italienisch ----------------
  const AUX = {
    avere: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'],
    essere: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'],
  };
  const REFL = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];

  const IT_END = {
    pres: { are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'], ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'], ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'],
            isc: ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'] },
    cong: { are: ['i', 'i', 'i', 'iamo', 'iate', 'ino'], ere: ['a', 'a', 'a', 'iamo', 'iate', 'ano'], ire: ['a', 'a', 'a', 'iamo', 'iate', 'ano'],
            isc: ['isca', 'isca', 'isca', 'iamo', 'iate', 'iscano'] },
    impf: ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'],
    congImpf: ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'],
    fut: ['ò', 'ai', 'à', 'emo', 'ete', 'anno'],
    cond: ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'],
  };

  // Rechtschreibregeln bei -are-Verben:
  //   cercare -> cerchi (h vor e/i), mangiare -> mangerò (i fällt vor e weg), studiare -> studi (kein doppeltes i)
  function joinAre(stem, end) {
    if (/[cg]$/.test(stem) && /^[ei]/.test(end)) return stem + 'h' + end;
    if (/[cg]i$/.test(stem) && /^e/.test(end)) return stem.slice(0, -1) + end;
    if (/i$/.test(stem) && /^i/.test(end)) return stem.slice(0, -1) + end;
    return stem + end;
  }

  function itParts(v) {
    let inf = v.inf, refl = false;
    if (/(arsi|ersi|irsi)$/.test(inf)) { refl = true; inf = inf.slice(0, -2) + 'e'; }
    const base = v.base || inf;              // z. B. fare -> "facere" für facevo/facessi
    const type = base.slice(-3);             // are | ere | ire
    const stem = base.slice(0, -3);
    return { refl, type, stem };
  }

  function itSimple(v, tense) {
    const { type, stem } = itParts(v);
    const vowel = type[0];
    const add = end => (type === 'are' ? joinAre(stem, end) : stem + end);
    switch (tense) {
      case 'pres': return v.pres || IT_END.pres[v.isc ? 'isc' : type].map(add);
      case 'cong': return v.cong || IT_END.cong[v.isc ? 'isc' : type].map(add);
      case 'impf': return v.impf || IT_END.impf.map(e => stem + vowel + e);
      case 'congImpf': return v.congImpf || IT_END.congImpf.map(e => stem + vowel + e);
      case 'fut':
      case 'cond': {
        const fstem = v.fut || (type === 'are' ? joinAre(stem, 'er') : stem + (type === 'ire' ? 'ir' : 'er'));
        return IT_END[tense].map(e => fstem + e);
      }
    }
  }

  function itParticiple(v) {
    if (v.part) return v.part;
    const { type, stem } = itParts(v);
    return stem + { are: 'ato', ere: 'uto', ire: 'ito' }[type];
  }

  // Imperativ: Personen tu, Lei, noi, voi
  //   tu:  -are -> 3. Person Präsens (parla!), -ere/-ire -> 2. Person (prendi!, finisci!)
  //   Lei: Congiuntivo (parli!), noi/voi: wie Präsens (parliamo!, parlate!)
  //   reflexiv: Pronomen hängt hinten an (alzati!, alziamoci!, alzatevi!), bei Lei davor (si alzi!)
  function itImperative(v) {
    const { refl, type } = itParts(v);
    const pres = itSimple(v, 'pres'), cong = itSimple(v, 'cong');
    const o = v.imp || {};
    const tu = o.tu || [type === 'are' ? pres[2] : pres[1]];
    const lei = [cong[2]];
    const noi = [pres[3]];
    const voi = o.voi || [pres[4]];
    if (!refl) return [tu, lei, noi, voi];
    return [[tu[0] + 'ti'], [`si ${lei[0]}`], [noi[0] + 'ci'], [voi[0] + 'vi']];
  }

  // Gerundio: -are -> -ando, -ere/-ire -> -endo (fare -> facendo über base "facere")
  function itGerund(v) {
    if (v.ger) return v.ger;
    const { type, stem } = itParts(v);
    return stem + (type === 'are' ? 'ando' : 'endo');
  }

  // Hilfsverben im Futur (für Futuro anteriore)
  const AUX_FUT = {
    avere: ['avrò', 'avrai', 'avrà', 'avremo', 'avrete', 'avranno'],
    essere: ['sarò', 'sarai', 'sarà', 'saremo', 'sarete', 'saranno'],
  };
  // Hilfsverben für weitere zusammengesetzte Zeiten
  const AUX_IMPF = {
    avere: ['avevo', 'avevi', 'aveva', 'avevamo', 'avevate', 'avevano'],
    essere: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'],
  };
  const AUX_CONG = {
    avere: ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'],
    essere: ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'],
  };
  const AUX_COND = {
    avere: ['avrei', 'avresti', 'avrebbe', 'avremmo', 'avreste', 'avrebbero'],
    essere: ['sarei', 'saresti', 'sarebbe', 'saremmo', 'sareste', 'sarebbero'],
  };
  // Zusammengesetzte Zeiten: Hilfsverb-Tabelle je Zeit
  const COMPOUND = { pp: AUX, futAnt: AUX_FUT, trap: AUX_IMPF, congPass: AUX_CONG, condPass: AUX_COND };
  const STARE = ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'];

  function it(v, tense) {
    if (tense === 'imp') return itImperative(v);
    const { refl } = itParts(v);
    let forms;
    if (tense === 'ger') {
      // stare + gerundio: sto parlando (reflexiv: mi sto alzando)
      forms = STARE.map(a => [`${a} ${itGerund(v)}`]);
    } else if (COMPOUND[tense]) {
      const aux = v.aux || (refl ? 'essere' : 'avere');
      const part = itParticiple(v);
      forms = COMPOUND[tense][aux].map((a, p) => {
        if (aux === 'avere') return [`${a} ${part}`];
        // Bei essere passt sich das Partizip an: andato/andata, andati/andate
        const root = part.slice(0, -1);
        return p < 3 ? [`${a} ${root}o`, `${a} ${root}a`] : [`${a} ${root}i`, `${a} ${root}e`];
      });
    } else {
      forms = itSimple(v, tense).map(f => [f]);
    }
    if (refl) forms = forms.map((alts, p) => alts.map(f => `${REFL[p]} ${f}`));
    return forms;
  }

  // ---------------- Englisch ----------------
  const BE_PRES = ['am', 'are', 'is', 'are', 'are', 'are'];
  const alts = s => s.split('/').map(x => x.trim());

  function third(b) {
    if (b === 'be') return 'is';
    if (b === 'have') return 'has';
    if (/(s|sh|ch|x|z|o)$/.test(b)) return b + 'es';
    if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ies';
    return b + 's';
  }
  function regPast(b) {
    if (/e$/.test(b)) return b + 'd';
    if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
    return b + 'ed';
  }
  function ing(v) {
    if (v.ing) return v.ing;
    const b = v.inf;
    if (b === 'be') return 'being';
    if (/ie$/.test(b)) return b.slice(0, -2) + 'ying';
    if (/e$/.test(b) && !/(ee|ye|oe)$/.test(b)) return b.slice(0, -1) + 'ing';
    return b + 'ing';
  }
  const past = v => v.past || regPast(v.inf);
  const pp = v => v.pp || past(v);
  const isIrregular = v => !v.reg && !!(v.past || v.pp);

  function en(v, tense) {
    const b = v.inf;
    const each = (pre, form) => alts(form).map(f => (pre ? `${pre} ${f}` : f));
    switch (tense) {
      case 'pres': return b === 'be' ? BE_PRES.map(f => [f]) : [b, b, third(b), b, b, b].map(f => [f]);
      case 'past': return b === 'be' ? ['was', 'were', 'was', 'were', 'were', 'were'].map(f => [f]) : Array(6).fill(alts(past(v)));
      case 'cont': return BE_PRES.map(a => each(a, ing(v)));
      case 'fut': return Array(6).fill([`will ${b}`]);
      case 'goingTo': return BE_PRES.map(a => [`${a} going to ${b}`]);
      case 'pastPerf': return Array(6).fill(alts(pp(v)).map(f => `had ${f}`));
      case 'condPerf': return Array(6).fill(alts(pp(v)).map(f => `would have ${f}`));
      case 'perf': return ['have', 'have', 'has', 'have', 'have', 'have'].map(a => each(a, pp(v)));
      case 'forms': return [alts(b === 'be' ? 'was / were' : past(v)), alts(pp(v))];
    }
  }

  return { it, en, isIrregular };
})();
