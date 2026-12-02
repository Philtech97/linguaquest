// Lese- und Hörtexte Italienisch.
// lines: [Sprecher (oder null), Satz, deutsche Übersetzung]
// questions: [Frage auf Deutsch, [richtige Antwort, falsche, falsche]]
(window.TEXTS = window.TEXTS || {}).it = [
  {
    id: 'bar', level: 'A1', type: 'dialog', title: 'Al bar',
    lines: [
      ['Barista', 'Buongiorno! Cosa prende?', 'Guten Morgen! Was nehmen Sie?'],
      ['Cliente', 'Un cappuccino e un cornetto, per favore.', 'Einen Cappuccino und ein Hörnchen, bitte.'],
      ['Barista', 'Il cornetto vuoto o alla crema?', 'Das Hörnchen ohne Füllung oder mit Creme?'],
      ['Cliente', 'Alla crema, grazie.', 'Mit Creme, danke.'],
      ['Barista', 'Ecco a Lei. Sono tre euro e venti.', 'Bitte sehr. Das macht drei Euro zwanzig.'],
      ['Cliente', 'Posso pagare con la carta?', 'Kann ich mit Karte zahlen?'],
      ['Barista', 'Certo! Buona giornata!', 'Natürlich! Einen schönen Tag!'],
    ],
    questions: [
      ['Was bestellt der Gast?', ['einen Cappuccino und ein Hörnchen', 'einen Espresso und Kuchen', 'ein Wasser und ein Sandwich']],
      ['Welches Hörnchen nimmt er?', ['mit Creme', 'ohne Füllung', 'mit Marmelade']],
      ['Wie viel kostet es?', ['3,20 €', '2,30 €', '13,20 €']],
      ['Wie bezahlt er?', ['mit Karte', 'bar', 'gar nicht']],
    ],
  },
  {
    id: 'luca', level: 'A1', type: 'text', title: 'Luca stellt sich vor',
    lines: [
      [null, "Ciao! Mi chiamo Luca e ho trent'anni.", 'Hallo! Ich heiße Luca und bin dreißig Jahre alt.'],
      [null, 'Sono di Bologna, ma adesso abito a Milano.', 'Ich komme aus Bologna, aber jetzt wohne ich in Mailand.'],
      [null, 'Lavoro in un ufficio in centro.', 'Ich arbeite in einem Büro im Zentrum.'],
      [null, 'Ho una sorella, Giulia. Lei è insegnante e abita ancora a Bologna.', 'Ich habe eine Schwester, Giulia. Sie ist Lehrerin und wohnt noch in Bologna.'],
      [null, 'Nel tempo libero gioco a calcio e cucino per i miei amici.', 'In meiner Freizeit spiele ich Fußball und koche für meine Freunde.'],
      [null, 'Il fine settimana vado spesso a trovare i miei genitori.', 'Am Wochenende besuche ich oft meine Eltern.'],
    ],
    questions: [
      ['Woher kommt Luca?', ['aus Bologna', 'aus Mailand', 'aus Rom']],
      ['Was macht Giulia beruflich?', ['Sie ist Lehrerin.', 'Sie ist Ärztin.', 'Sie arbeitet im Büro.']],
      ['Was macht Luca in seiner Freizeit?', ['Fußball spielen und kochen', 'lesen und reisen', 'schwimmen gehen']],
      ['Was macht er oft am Wochenende?', ['Er besucht seine Eltern.', 'Er arbeitet.', 'Er fährt ans Meer.']],
    ],
  },
  {
    id: 'albergo', level: 'A2', type: 'dialog', title: 'In albergo',
    lines: [
      ['Receptionist', 'Buonasera, benvenuto! Ha una prenotazione?', 'Guten Abend, willkommen! Haben Sie eine Reservierung?'],
      ['Ospite', 'Sì, a nome Weber. Una camera doppia per tre notti.', 'Ja, auf den Namen Weber. Ein Doppelzimmer für drei Nächte.'],
      ['Receptionist', 'Perfetto. La colazione è inclusa ed è servita dalle sette alle dieci.', 'Perfekt. Das Frühstück ist inbegriffen und wird von sieben bis zehn serviert.'],
      ['Ospite', "C'è il Wi-Fi in camera?", 'Gibt es WLAN im Zimmer?'],
      ['Receptionist', 'Sì, la password è sul biglietto insieme alla chiave.', 'Ja, das Passwort steht auf der Karte beim Schlüssel.'],
      ['Ospite', 'E dove posso lasciare la macchina?', 'Und wo kann ich das Auto abstellen?'],
      ['Receptionist', 'Abbiamo un garage qui dietro. Costa quindici euro al giorno.', 'Wir haben eine Garage hier hinten. Sie kostet fünfzehn Euro pro Tag.'],
    ],
    questions: [
      ['Wie viele Nächte bleibt der Gast?', ['drei', 'zwei', 'fünf']],
      ['Wann gibt es Frühstück?', ['von 7 bis 10 Uhr', 'von 8 bis 11 Uhr', 'gar nicht']],
      ['Wo steht das WLAN-Passwort?', ['auf der Karte beim Schlüssel', 'an der Rezeption', 'an der Zimmertür']],
      ['Wie viel kostet die Garage?', ['15 € pro Tag', '50 € pro Tag', 'nichts']],
    ],
  },
  {
    id: 'firenze', level: 'A2', type: 'text', title: 'Ein Ausflug nach Florenz',
    lines: [
      [null, 'Sabato scorso sono andata a Firenze con il mio ragazzo.', 'Letzten Samstag bin ich mit meinem Freund nach Florenz gefahren.'],
      [null, 'Siamo partiti presto in treno e siamo arrivati alle nove.', 'Wir sind früh mit dem Zug losgefahren und um neun angekommen.'],
      [null, 'Prima abbiamo visitato il Duomo, poi abbiamo fatto una passeggiata sul Ponte Vecchio.', 'Zuerst haben wir den Dom besichtigt, dann sind wir über den Ponte Vecchio spaziert.'],
      [null, 'A pranzo abbiamo mangiato in una piccola trattoria: la bistecca era buonissima!', 'Zu Mittag haben wir in einer kleinen Trattoria gegessen: Das Steak war hervorragend!'],
      [null, 'Nel pomeriggio ha cominciato a piovere, così siamo entrati agli Uffizi.', 'Am Nachmittag hat es angefangen zu regnen, also sind wir in die Uffizien gegangen.'],
      [null, 'La sera eravamo stanchi ma felici.', 'Am Abend waren wir müde, aber glücklich.'],
    ],
    questions: [
      ['Wie sind sie nach Florenz gefahren?', ['mit dem Zug', 'mit dem Auto', 'mit dem Bus']],
      ['Was haben sie zuerst besichtigt?', ['den Dom', 'die Uffizien', 'den Ponte Vecchio']],
      ['Wie war das Essen?', ['sehr gut', 'zu teuer', 'kalt']],
      ['Warum sind sie in die Uffizien gegangen?', ['Es hat angefangen zu regnen.', 'Der Eintritt war kostenlos.', 'Sie waren müde.']],
    ],
  },
  {
    id: 'campagna', level: 'B1', type: 'text', title: 'Stadt oder Land?',
    lines: [
      [null, 'Negli ultimi anni molte persone hanno lasciato le grandi città per trasferirsi in campagna.', 'In den letzten Jahren haben viele Menschen die Großstädte verlassen, um aufs Land zu ziehen.'],
      [null, "Grazie al lavoro da casa, oggi è possibile abitare lontano dall'ufficio.", 'Dank Homeoffice ist es heute möglich, weit weg vom Büro zu wohnen.'],
      [null, "In campagna gli affitti sono più bassi, l'aria è più pulita e c'è meno traffico.", 'Auf dem Land sind die Mieten niedriger, die Luft ist sauberer und es gibt weniger Verkehr.'],
      [null, 'Però non mancano gli svantaggi: i negozi sono lontani e i mezzi pubblici passano raramente.', 'Aber es gibt auch Nachteile: Die Geschäfte sind weit weg und öffentliche Verkehrsmittel fahren selten.'],
      [null, 'Senza macchina è difficile fare anche le cose più semplici.', 'Ohne Auto ist es schwierig, selbst die einfachsten Dinge zu erledigen.'],
      [null, "Per questo molti giovani preferiscono restare in città, dove c'è più vita e ci sono più opportunità.", 'Deshalb bleiben viele junge Leute lieber in der Stadt, wo mehr los ist und es mehr Möglichkeiten gibt.'],
    ],
    questions: [
      ['Was macht es heute möglich, weit weg vom Büro zu wohnen?', ['das Arbeiten von zu Hause', 'schnellere Züge', 'günstigere Autos']],
      ['Welcher Vorteil des Landlebens wird genannt?', ['niedrigere Mieten', 'mehr Geschäfte', 'bessere Busverbindungen']],
      ['Welches Problem gibt es auf dem Land?', ['Öffentliche Verkehrsmittel fahren selten.', 'Es ist zu laut.', 'Die Mieten sind hoch.']],
      ['Warum bleiben viele junge Leute in der Stadt?', ['mehr Leben und mehr Möglichkeiten', 'niedrigere Mieten', 'sauberere Luft']],
    ],
  },
  {
    id: 'medico', level: 'B1', type: 'dialog', title: 'Dal medico',
    lines: [
      ['Medico', 'Buongiorno, si accomodi. Che cosa si sente?', 'Guten Tag, nehmen Sie Platz. Was fehlt Ihnen?'],
      ['Paziente', 'Da una settimana ho mal di schiena e dormo male.', 'Seit einer Woche habe ich Rückenschmerzen und schlafe schlecht.'],
      ['Medico', 'Ha fatto qualche sforzo particolare?', 'Haben Sie sich besonders angestrengt?'],
      ['Paziente', 'Sì, ho aiutato un amico a traslocare e ho portato molte scatole pesanti.', 'Ja, ich habe einem Freund beim Umzug geholfen und viele schwere Kisten getragen.'],
      ['Medico', 'Capisco. Non è niente di grave, ma deve riposare.', 'Ich verstehe. Es ist nichts Schlimmes, aber Sie müssen sich ausruhen.'],
      ['Medico', 'Le prescrivo una pomata e, se il dolore non passa, faccia qualche seduta di fisioterapia.', 'Ich verschreibe Ihnen eine Salbe, und wenn der Schmerz nicht vergeht, machen Sie ein paar Sitzungen Physiotherapie.'],
      ['Paziente', 'Posso andare in palestra?', 'Kann ich ins Fitnessstudio gehen?'],
      ['Medico', 'Per ora no. Aspetti almeno dieci giorni.', 'Vorerst nicht. Warten Sie mindestens zehn Tage.'],
    ],
    questions: [
      ['Was ist das Problem?', ['Rückenschmerzen', 'Halsschmerzen', 'Bauchschmerzen']],
      ['Wie ist es passiert?', ['beim Tragen schwerer Kisten', 'beim Fußballspielen', 'im Schlaf']],
      ['Was verschreibt der Arzt?', ['eine Salbe', 'Tabletten', 'Antibiotika']],
      ['Wann darf er wieder ins Fitnessstudio?', ['frühestens in zehn Tagen', 'morgen', 'gar nicht mehr']],
    ],
  },
  {
    id: 'turismo', level: 'B2', type: 'text', title: 'Massentourismus',
    lines: [
      [null, 'Venezia, Firenze e le Cinque Terre attirano ogni anno milioni di visitatori.', 'Venedig, Florenz und die Cinque Terre ziehen jedes Jahr Millionen Besucher an.'],
      [null, 'Il turismo porta lavoro e ricchezza, ma in molti luoghi il numero di turisti è ormai insostenibile.', 'Der Tourismus bringt Arbeit und Wohlstand, aber an vielen Orten ist die Zahl der Touristen inzwischen untragbar.'],
      [null, 'Nei centri storici gli affitti brevi per i turisti hanno fatto aumentare i prezzi delle case, e molti residenti sono stati costretti ad andarsene.', 'In den Altstädten haben Kurzzeitvermietungen an Touristen die Wohnungspreise steigen lassen, und viele Einwohner mussten wegziehen.'],
      [null, 'Per questo alcune città hanno introdotto misure per limitare gli arrivi.', 'Deshalb haben einige Städte Maßnahmen eingeführt, um die Ankünfte zu begrenzen.'],
      [null, "Venezia, per esempio, fa pagare un biglietto d'ingresso nei giorni di maggiore affluenza.", 'Venedig zum Beispiel verlangt an besonders vollen Tagen eine Eintrittsgebühr.'],
      [null, 'Secondo gli esperti, però, servirebbe soprattutto promuovere destinazioni meno conosciute, in modo da distribuire meglio i flussi turistici.', 'Laut Experten wäre es jedoch vor allem nötig, weniger bekannte Reiseziele zu fördern, um die Touristenströme besser zu verteilen.'],
    ],
    questions: [
      ['Was ist an vielen Orten das Problem?', ['Es gibt zu viele Touristen.', 'Es gibt zu wenige Hotels.', 'Die Touristen geben zu wenig aus.']],
      ['Was haben Kurzzeitvermietungen bewirkt?', ['Die Wohnungspreise sind gestiegen.', 'Die Mieten sind gesunken.', 'Es gibt mehr Einwohner.']],
      ['Was macht Venedig an vollen Tagen?', ['Es verlangt eine Eintrittsgebühr.', 'Es sperrt die Stadt.', 'Es baut neue Hotels.']],
      ['Was empfehlen Experten vor allem?', ['weniger bekannte Reiseziele fördern', 'mehr Werbung für Venedig', 'Touristen verbieten']],
    ],
  },
  {
    id: 'colleghi', level: 'B2', type: 'dialog', title: 'Diskussion unter Kollegen',
    lines: [
      ['Chiara', 'Hai letto la mail del direttore? Vuole anticipare la scadenza del progetto di due settimane.', 'Hast du die Mail vom Direktor gelesen? Er will die Frist des Projekts um zwei Wochen vorziehen.'],
      ['Marco', 'Sì, e sinceramente non credo che sia realistico. Siamo già in ritardo.', 'Ja, und ehrlich gesagt glaube ich nicht, dass das realistisch ist. Wir sind schon im Verzug.'],
      ['Chiara', "Sono d'accordo, ma forse potremmo proporre un compromesso.", 'Da stimme ich zu, aber vielleicht könnten wir einen Kompromiss vorschlagen.'],
      ['Marco', 'Cioè?', 'Und zwar?'],
      ['Chiara', 'Consegniamo una prima versione entro la nuova data e completiamo il resto dopo.', 'Wir liefern bis zum neuen Termin eine erste Version und stellen den Rest danach fertig.'],
      ['Marco', 'Non è male. Però dobbiamo spiegargli che la qualità ne soffrirebbe se affrettassimo tutto.', 'Nicht schlecht. Aber wir müssen ihm erklären, dass die Qualität leiden würde, wenn wir alles überstürzen.'],
      ['Chiara', 'Allora preparo una proposta e gliela mando oggi pomeriggio.', 'Dann bereite ich einen Vorschlag vor und schicke ihn ihm heute Nachmittag.'],
    ],
    questions: [
      ['Was will der Direktor?', ['die Frist um zwei Wochen vorziehen', 'das Projekt beenden', 'mehr Mitarbeiter einstellen']],
      ['Was hält Marco davon?', ['Er hält es für unrealistisch.', 'Er findet es gut.', 'Es ist ihm egal.']],
      ['Welchen Kompromiss schlägt Chiara vor?', ['erst eine erste Version liefern, den Rest später', 'das Projekt abbrechen', 'am Wochenende arbeiten']],
      ['Was macht Chiara heute Nachmittag?', ['Sie schickt dem Direktor einen Vorschlag.', 'Sie kündigt.', 'Sie ruft einen Kunden an.']],
    ],
  },
];
