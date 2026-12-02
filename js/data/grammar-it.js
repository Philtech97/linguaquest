// Grammatik Italienisch.
// Übungen: [Satz mit ___, [richtige Antwort, falsche, falsche], deutsche Übersetzung]
(window.GRAMMAR = window.GRAMMAR || {}).it = [
  {
    id: 'articoli', level: 'A1', title: 'Bestimmte Artikel (il, lo, la …)',
    explain: `<table class="conj">
      <tr><th></th><th>Singular</th><th>Plural</th></tr>
      <tr><td>männlich</td><td><b>il</b> libro</td><td><b>i</b> libri</td></tr>
      <tr><td>männl. vor s+Konsonant, z, gn, ps</td><td><b>lo</b> studente, <b>lo</b> zaino</td><td><b>gli</b> studenti</td></tr>
      <tr><td>männl. vor Vokal</td><td><b>l'</b>amico</td><td><b>gli</b> amici</td></tr>
      <tr><td>weiblich</td><td><b>la</b> casa</td><td><b>le</b> case</td></tr>
      <tr><td>weibl. vor Vokal</td><td><b>l'</b>amica</td><td><b>le</b> amiche</td></tr></table>`,
    exercises: [
      ['___ libro', ['il', 'lo', 'la'], 'das Buch'],
      ['___ studente', ['lo', 'il', "l'"], 'der Student'],
      ['___ amica', ["l'", 'la', 'lo'], 'die Freundin'],
      ['___ case', ['le', 'i', 'gli'], 'die Häuser'],
      ['___ zaini', ['gli', 'i', 'le'], 'die Rucksäcke'],
      ['___ ragazzi', ['i', 'gli', 'le'], 'die Jungen'],
      ['___ zio', ['lo', 'il', "l'"], 'der Onkel'],
    ],
  },
  {
    id: 'essere-avere', level: 'A1', title: 'essere & avere',
    explain: `<table class="conj">
      <tr><th></th><th>essere (sein)</th><th>avere (haben)</th></tr>
      <tr><td>io</td><td>sono</td><td>ho</td></tr>
      <tr><td>tu</td><td>sei</td><td>hai</td></tr>
      <tr><td>lui / lei</td><td>è</td><td>ha</td></tr>
      <tr><td>noi</td><td>siamo</td><td>abbiamo</td></tr>
      <tr><td>voi</td><td>siete</td><td>avete</td></tr>
      <tr><td>loro</td><td>sono</td><td>hanno</td></tr></table>
      <p>⚠️ Anders als im Deutschen: Alter, Hunger und Durst mit <b>avere</b>: <i>Ho 30 anni. Ho fame. Ho sete.</i></p>`,
    exercises: [
      ['Io ___ austriaco.', ['sono', 'ho', 'è'], 'Ich bin Österreicher.'],
      ["Lei ___ trent'anni.", ['ha', 'è', 'hai'], 'Sie ist dreißig Jahre alt.'],
      ['Noi ___ stanchi.', ['siamo', 'abbiamo', 'sono'], 'Wir sind müde.'],
      ['Tu ___ fame?', ['hai', 'sei', 'ha'], 'Hast du Hunger?'],
      ['Loro ___ due figli.', ['hanno', 'sono', 'avete'], 'Sie haben zwei Kinder.'],
      ['Voi ___ di Vienna?', ['siete', 'avete', 'sono'], 'Seid ihr aus Wien?'],
      ['Marco ___ molto simpatico.', ['è', 'ha', 'e'], 'Marco ist sehr sympathisch.'],
    ],
  },
  {
    id: 'presente', level: 'A1', title: 'Präsens: -are, -ere, -ire',
    explain: `<table class="conj">
      <tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th></tr>
      <tr><td>io</td><td>parl<b>o</b></td><td>prend<b>o</b></td><td>dorm<b>o</b></td></tr>
      <tr><td>tu</td><td>parl<b>i</b></td><td>prend<b>i</b></td><td>dorm<b>i</b></td></tr>
      <tr><td>lui / lei</td><td>parl<b>a</b></td><td>prend<b>e</b></td><td>dorm<b>e</b></td></tr>
      <tr><td>noi</td><td>parl<b>iamo</b></td><td>prend<b>iamo</b></td><td>dorm<b>iamo</b></td></tr>
      <tr><td>voi</td><td>parl<b>ate</b></td><td>prend<b>ete</b></td><td>dorm<b>ite</b></td></tr>
      <tr><td>loro</td><td>parl<b>ano</b></td><td>prend<b>ono</b></td><td>dorm<b>ono</b></td></tr></table>
      <p>Viele -ire-Verben bekommen <b>-isc-</b>: cap<b>isc</b>o, cap<b>isc</b>i, cap<b>isc</b>e, capiamo, capite, cap<b>isc</b>ono.</p>`,
    exercises: [
      ['Io ___ italiano.', ['parlo', 'parla', 'parli'], 'Ich spreche Italienisch.'],
      ['Tu ___ il treno?', ['prendi', 'prende', 'prendo'], 'Nimmst du den Zug?'],
      ['Noi ___ a Roma.', ['abitiamo', 'abitate', 'abitano'], 'Wir wohnen in Rom.'],
      ['Loro ___ fino a tardi.', ['dormono', 'dormano', 'dormite'], 'Sie schlafen bis spät.'],
      ['Lei ___ inglese molto bene.', ['parla', 'parli', 'parlano'], 'Sie spricht sehr gut Englisch.'],
      ['(Io) Non ___ la domanda.', ['capisco', 'capo', 'capisci'], 'Ich verstehe die Frage nicht.'],
      ['Voi ___ un caffè?', ['prendete', 'prendiamo', 'prendono'], 'Nehmt ihr einen Kaffee?'],
    ],
  },
  {
    id: 'passato-prossimo', level: 'A2', title: 'Passato prossimo',
    explain: `<p><b>avere</b> oder <b>essere</b> + Partizip: <i>ho mangiato</i>, <i>sono andato</i>.</p>
      <p>Partizip: -are → <b>-ato</b>, -ere → <b>-uto</b>, -ire → <b>-ito</b>.<br>
      Unregelmäßig: fatto, visto, preso, detto, scritto, letto, messo.</p>
      <p>Mit <b>essere</b>: Verben der Bewegung/Veränderung (andare, venire, partire, arrivare, restare, nascere) und reflexive Verben. Dann passt sich das Partizip an: Maria è andat<b>a</b>, noi siamo arrivat<b>i</b>.</p>`,
    exercises: [
      ['Ieri (io) ___ mangiato la pizza.', ['ho', 'sono', 'ha'], 'Gestern habe ich Pizza gegessen.'],
      ['Maria è ___ a Milano.', ['andata', 'andato', 'andati'], 'Maria ist nach Mailand gefahren.'],
      ['Noi ___ arrivati tardi.', ['siamo', 'abbiamo', 'sono'], 'Wir sind spät angekommen.'],
      ['Hai ___ il film?', ['visto', 'veduto', 'vedato'], 'Hast du den Film gesehen?'],
      ['Cosa hai ___ ieri sera?', ['fatto', 'fato', 'faciuto'], 'Was hast du gestern Abend gemacht?'],
      ['I ragazzi sono ___ alle otto.', ['partiti', 'partito', 'partite'], 'Die Jungs sind um acht abgefahren.'],
      ['Ho ___ un libro interessante.', ['letto', 'leggiuto', 'leto'], 'Ich habe ein interessantes Buch gelesen.'],
    ],
  },
  {
    id: 'preposizioni', level: 'A2', title: 'Präpositionen mit Artikel',
    explain: `<p><b>a, di, da, in, su</b> verschmelzen mit dem bestimmten Artikel:</p>
      <table class="conj">
      <tr><th></th><th>il</th><th>lo</th><th>la</th><th>l'</th><th>i</th><th>gli</th><th>le</th></tr>
      <tr><td>a</td><td>al</td><td>allo</td><td>alla</td><td>all'</td><td>ai</td><td>agli</td><td>alle</td></tr>
      <tr><td>di</td><td>del</td><td>dello</td><td>della</td><td>dell'</td><td>dei</td><td>degli</td><td>delle</td></tr>
      <tr><td>da</td><td>dal</td><td>dallo</td><td>dalla</td><td>dall'</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
      <tr><td>in</td><td>nel</td><td>nello</td><td>nella</td><td>nell'</td><td>nei</td><td>negli</td><td>nelle</td></tr>
      <tr><td>su</td><td>sul</td><td>sullo</td><td>sulla</td><td>sull'</td><td>sui</td><td>sugli</td><td>sulle</td></tr></table>`,
    exercises: [
      ['Vado ___ cinema.', ['al', 'a il', 'nel'], 'Ich gehe ins Kino.'],
      ['Il libro è ___ tavolo.', ['sul', 'su il', 'nel'], 'Das Buch liegt auf dem Tisch.'],
      ['Le chiavi sono ___ borsa.', ['nella', 'in la', 'alla'], 'Die Schlüssel sind in der Tasche.'],
      ['Vengo ___ stazione.', ['dalla', 'da la', 'della'], 'Ich komme vom Bahnhof.'],
      ['Il colore ___ macchina è rosso.', ['della', 'di la', 'dalla'], 'Die Farbe des Autos ist rot.'],
      ['Andiamo ___ mare.', ['al', 'nel', 'sul'], 'Wir fahren ans Meer.'],
      ['Il gatto dorme ___ letto.', ['sul', 'sullo', 'sulla'], 'Die Katze schläft auf dem Bett.'],
    ],
  },
  {
    id: 'gerundio', level: 'A2', title: 'stare + gerundio (gerade jetzt)',
    explain: `<p>Was <b>gerade jetzt</b> passiert, sagt man mit <b>stare + Gerundio</b> – wie das englische <i>-ing</i>:</p>
      <p><i>Sto <b>mangiando</b>.</i> – Ich esse gerade. · <i>Cosa stai <b>facendo</b>?</i> – Was machst du gerade?</p>
      <table class="conj">
      <tr><th>stare</th><th>Gerundio</th></tr>
      <tr><td>sto, stai, sta,<br>stiamo, state, stanno</td><td>-are → <b>-ando</b> (parlando)<br>-ere/-ire → <b>-endo</b> (prendendo, dormendo)</td></tr></table>
      <p>Unregelmäßig: fare → <b>facendo</b>, dire → <b>dicendo</b>, bere → <b>bevendo</b>, tradurre → <b>traducendo</b>.</p>
      <p>Reflexiv: <i><b>mi</b> sto lavando</i> (oder <i>sto lavando<b>mi</b></i>).</p>
      <p>⚠️ Nicht für Zustände: <i>sono stanco</i> (nicht „sto essendo").</p>`,
    exercises: [
      ['Non posso parlare, sto ___.', ['mangiando', 'mangiato', 'mangio'], 'Ich kann nicht reden, ich esse gerade.'],
      ['Marco ___ dormendo.', ['sta', 'è', 'ha'], 'Marco schläft gerade.'],
      ['Noi stiamo ___ un film.', ['guardando', 'guardiamo', 'guardato'], 'Wir schauen gerade einen Film.'],
      ['Cosa state ___?', ['facendo', 'fando', 'fatto'], 'Was macht ihr gerade?'],
      ['I bambini stanno ___ in giardino.', ['giocando', 'giocano', 'giochendo'], 'Die Kinder spielen gerade im Garten.'],
      ['Sto ___ una lettera.', ['scrivendo', 'scrivando', 'scritto'], 'Ich schreibe gerade einen Brief.'],
      ['Mi sto ___ per uscire.', ['preparando', 'preparato', 'preparo'], 'Ich mache mich gerade zum Ausgehen fertig.'],
    ],
  },
  {
    id: 'imperfetto', level: 'B1', title: 'Imperfetto vs. Passato prossimo',
    explain: `<p><b>Imperfetto</b> für Hintergrund, Beschreibungen und Gewohnheiten in der Vergangenheit:<br>
      <i>Da bambino giocavo sempre a calcio. La casa era grande. Mentre cucinavo …</i></p>
      <p><b>Passato prossimo</b> für abgeschlossene, einmalige Handlungen: <i>Ieri ho visto Marco.</i></p>
      <p>Bildung: parl<b>avo</b>, parl<b>avi</b>, parl<b>ava</b>, parl<b>avamo</b>, parl<b>avate</b>, parl<b>avano</b><br>
      essere: ero, eri, era, eravamo, eravate, erano</p>`,
    exercises: [
      ['Da bambino ___ sempre a calcio.', ['giocavo', 'ho giocato', 'gioco'], 'Als Kind habe ich immer Fußball gespielt.'],
      ['Ieri ___ Marco al bar.', ['ho incontrato', 'incontravo', 'incontro'], 'Gestern habe ich Marco in der Bar getroffen.'],
      ['Mentre ___, è arrivato Luca.', ['cucinavo', 'ho cucinato', 'cucino'], 'Während ich kochte, ist Luca gekommen.'],
      ['Quando ero giovane, ___ in campagna.', ['abitavo', 'ho abitato', 'abito'], 'Als ich jung war, wohnte ich auf dem Land.'],
      ['La casa ___ molto grande.', ['era', 'è stata', 'erano'], 'Das Haus war sehr groß.'],
      ['Improvvisamente ___ il telefono.', ['ha squillato', 'squillava', 'squilla'], 'Plötzlich hat das Telefon geklingelt.'],
    ],
  },
  {
    id: 'futuro', level: 'B1', title: 'Futuro semplice (Zukunft)',
    explain: `<p><b>Bildung:</b> Infinitiv ohne -e + Endung. Bei -are wird das a zu <b>e</b>:</p>
      <table class="conj">
      <tr><th></th><th>parlare</th><th>prendere</th><th>dormire</th></tr>
      <tr><td>io</td><td>parler<b>ò</b></td><td>prender<b>ò</b></td><td>dormir<b>ò</b></td></tr>
      <tr><td>tu</td><td>parler<b>ai</b></td><td>prender<b>ai</b></td><td>dormir<b>ai</b></td></tr>
      <tr><td>lui / lei</td><td>parler<b>à</b></td><td>prender<b>à</b></td><td>dormir<b>à</b></td></tr>
      <tr><td>noi</td><td>parler<b>emo</b></td><td>prender<b>emo</b></td><td>dormir<b>emo</b></td></tr>
      <tr><td>voi</td><td>parler<b>ete</b></td><td>prender<b>ete</b></td><td>dormir<b>ete</b></td></tr>
      <tr><td>loro</td><td>parler<b>anno</b></td><td>prender<b>anno</b></td><td>dormir<b>anno</b></td></tr></table>
      <p>Unregelmäßig: <b>sarò</b> (essere), <b>avrò</b> (avere), <b>andrò</b>, <b>farò</b>, <b>verrò</b>, <b>vorrò</b>, <b>potrò</b>, <b>dovrò</b>, <b>saprò</b>, <b>vedrò</b>, <b>berrò</b>, <b>rimarrò</b>.</p>
      <p><b>Verwendung:</b> Pläne und Vorhersagen (<i>Domani pioverà</i>). Im Alltag oft auch Präsens: <i>Domani <b>vado</b> a Roma.</i></p>
      <p>💡 Auch für <b>Vermutungen</b>: <i>Sarà a casa.</i> – Er wird wohl zu Hause sein.</p>`,
    exercises: [
      ['Domani ___ bel tempo.', ['farà', 'farò', 'fare'], 'Morgen wird schönes Wetter sein.'],
      ["L'anno prossimo (noi) ___ in Italia.", ['andremo', 'andaremo', 'andrebbero'], 'Nächstes Jahr fahren wir nach Italien.'],
      ['Quando ___ a Roma, ti chiamerò.', ['arriverò', 'arriverei', 'arrivavo'], 'Wenn ich in Rom ankomme, rufe ich dich an.'],
      ["Non so dov'è Luca. ___ a casa.", ['Sarà', 'Sarei', 'Fosse'], 'Ich weiß nicht, wo Luca ist. Er wird wohl zu Hause sein.'],
      ['Tu ___ tempo stasera?', ['avrai', 'averai', 'avevi'], 'Wirst du heute Abend Zeit haben?'],
      ['Loro ___ domani mattina.', ['partiranno', 'partirebbero', 'partivano'], 'Sie werden morgen früh abreisen.'],
      ['Vi ___ appena possibile.', ['scriverò', 'scrivrò', 'scrivevo'], 'Ich werde euch so bald wie möglich schreiben.'],
    ],
  },
  {
    id: 'congiuntivo', level: 'B2', title: 'Congiuntivo presente',
    explain: `<p>Nach Ausdrücken von <b>Meinung, Wunsch, Zweifel, Gefühl</b>: penso che, credo che, spero che, voglio che, è importante che …</p>
      <p>-are: parl<b>i</b>, parl<b>i</b>, parl<b>i</b>, parl<b>iamo</b>, parl<b>iate</b>, parl<b>ino</b><br>
      -ere/-ire: prend<b>a</b>, prend<b>a</b>, prend<b>a</b>, prend<b>iamo</b>, prend<b>iate</b>, prend<b>ano</b></p>
      <p>Unregelmäßig: <b>sia</b> (essere), <b>abbia</b> (avere), <b>vada</b> (andare), <b>faccia</b> (fare), <b>venga</b> (venire), <b>stia</b> (stare)</p>`,
    exercises: [
      ['Penso che lui ___ ragione.', ['abbia', 'ha', 'avrebbe'], 'Ich glaube, dass er recht hat.'],
      ['Spero che tu ___ bene.', ['stia', 'stai', 'stare'], 'Ich hoffe, dass es dir gut geht.'],
      ['È importante che voi ___ in tempo.', ['arriviate', 'arrivate', 'arrivano'], 'Es ist wichtig, dass ihr rechtzeitig ankommt.'],
      ['Credo che ___ già tardi.', ['sia', 'è', 'era'], 'Ich glaube, es ist schon spät.'],
      ['Voglio che tu ___ con me.', ['venga', 'vieni', 'verrai'], 'Ich will, dass du mit mir kommst.'],
      ['Non penso che loro ___ ricchi.', ['siano', 'sono', 'sarebbero'], 'Ich glaube nicht, dass sie reich sind.'],
    ],
  },
  {
    id: 'condizionale', level: 'B2', title: 'Condizionale & irreale Bedingung',
    explain: `<p><b>Condizionale</b> für höfliche Bitten, Wünsche und Ratschläge: <i>Vorrei un caffè. Al tuo posto non lo farei.</i></p>
      <p>Bildung: parler<b>ei</b>, parler<b>esti</b>, parler<b>ebbe</b>, parler<b>emmo</b>, parler<b>este</b>, parler<b>ebbero</b></p>
      <p><b>Irreale Bedingung:</b> Se + congiuntivo imperfetto, condizionale<br>
      <i>Se <b>avessi</b> tempo, <b>viaggerei</b> di più.</i> (Wenn ich Zeit hätte, würde ich mehr reisen.)</p>`,
    exercises: [
      ['___ un caffè, per favore.', ['Vorrei', 'Voglio', 'Volessi'], 'Ich hätte gern einen Kaffee, bitte.'],
      ['Se avessi soldi, ___ una casa.', ['comprerei', 'compro', 'comprassi'], 'Wenn ich Geld hätte, würde ich ein Haus kaufen.'],
      ['Se ___ tempo, verrei con te.', ['avessi', 'avrei', 'ho'], 'Wenn ich Zeit hätte, würde ich mit dir kommen.'],
      ['Al tuo posto, io non lo ___.', ['farei', 'faccio', 'facessi'], 'An deiner Stelle würde ich das nicht tun.'],
      ['Se fossi in te, ___ subito.', ['partirei', 'parto', 'partissi'], 'Wenn ich du wäre, würde ich sofort abreisen.'],
      ['Mi ___ visitare Roma.', ['piacerebbe', 'piace', 'piacesse'], 'Ich würde gern Rom besuchen.'],
    ],
  },
  {
    id: 'futuro-anteriore', level: 'B2', title: 'Futuro anteriore (vollendete Zukunft)',
    explain: `<p><b>Bildung:</b> <b>avrò</b> oder <b>sarò</b> (Futur von avere/essere) + Partizip – wie beim Passato prossimo:</p>
      <p><i>avrò finito</i> – ich werde beendet haben · <i>sarò arrivato/-a</i> – ich werde angekommen sein</p>
      <p><b>Verwendung:</b></p>
      <p>1. Etwas ist <b>vor</b> einem anderen Zeitpunkt in der Zukunft abgeschlossen – oft nach <i>quando, dopo che, appena</i>:<br>
      <i>Quando <b>avrò finito</b>, uscirò.</i> – Wenn ich fertig bin, gehe ich aus.</p>
      <p>2. <b>Vermutung über die Vergangenheit:</b><br>
      <i><b>Avrà perso</b> il treno.</i> – Er wird wohl den Zug verpasst haben.</p>
      <p>Mit <b>essere</b> passt sich das Partizip an: <i>Maria sarà arrivat<b>a</b>, i ragazzi saranno partit<b>i</b>.</i></p>`,
    exercises: [
      ['Quando (io) ___ finito, ti chiamo.', ['avrò', 'sarò', 'ho avuto'], 'Wenn ich fertig bin, rufe ich dich an.'],
      ['Dopo che (noi) ___ arrivati, mangeremo.', ['saremo', 'avremo', 'siamo stati'], 'Nachdem wir angekommen sind, werden wir essen.'],
      ['Non risponde: ___ già uscito.', ['sarà', 'avrà', 'sarebbe'], 'Er antwortet nicht: Er wird wohl schon gegangen sein.'],
      ['Entro domani avrò ___ il libro.', ['letto', 'leggiuto', 'leggerò'], 'Bis morgen werde ich das Buch gelesen haben.'],
      ['Maria è in ritardo: avrà ___ il treno.', ['perso', 'persa', 'perdere'], 'Maria ist spät dran: Sie wird wohl den Zug verpasst haben.'],
      ['Appena (voi) ___ mangiato, partiamo.', ['avrete', 'sarete', 'avreste'], 'Sobald ihr gegessen habt, fahren wir los.'],
    ],
  },
];
