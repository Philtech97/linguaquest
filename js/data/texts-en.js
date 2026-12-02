// Lese- und Hörtexte Englisch.
// lines: [Sprecher (oder null), Satz, deutsche Übersetzung]
// questions: [Frage auf Deutsch, [richtige Antwort, falsche, falsche]]
(window.TEXTS = window.TEXTS || {}).en = [
  {
    id: 'cafe', level: 'A1', type: 'dialog', title: 'Im Café',
    lines: [
      ['Waiter', 'Hello! What would you like?', 'Hallo! Was möchtest du?'],
      ['Guest', 'Hi! A coffee and a croissant, please.', 'Hallo! Einen Kaffee und ein Croissant, bitte.'],
      ['Waiter', 'Small or large coffee?', 'Kleiner oder großer Kaffee?'],
      ['Guest', 'Large, please. With milk, no sugar.', 'Groß, bitte. Mit Milch, ohne Zucker.'],
      ['Waiter', "Here you are. That's five euros fifty.", 'Bitte schön. Das macht fünf Euro fünfzig.'],
      ['Guest', 'Can I pay by card?', 'Kann ich mit Karte zahlen?'],
      ['Waiter', 'Of course. Have a nice day!', 'Natürlich. Schönen Tag noch!'],
    ],
    questions: [
      ['Was bestellt der Gast?', ['einen Kaffee und ein Croissant', 'einen Tee und Kuchen', 'ein Wasser und ein Sandwich']],
      ['Wie trinkt er den Kaffee?', ['mit Milch, ohne Zucker', 'mit Milch und Zucker', 'schwarz']],
      ['Wie viel kostet es?', ['5,50 €', '4,50 €', '15,50 €']],
      ['Wie bezahlt er?', ['mit Karte', 'bar', 'gar nicht']],
    ],
  },
  {
    id: 'family', level: 'A1', type: 'text', title: 'Annas Familie',
    lines: [
      [null, 'My name is Anna. I am 28 years old and I live in Vienna.', 'Ich heiße Anna. Ich bin 28 Jahre alt und wohne in Wien.'],
      [null, 'I have a brother and a sister.', 'Ich habe einen Bruder und eine Schwester.'],
      [null, 'My brother Tom is 25. He is a student in London.', 'Mein Bruder Tom ist 25. Er studiert in London.'],
      [null, 'My sister Lisa is 32. She is a doctor and she has two children.', 'Meine Schwester Lisa ist 32. Sie ist Ärztin und hat zwei Kinder.'],
      [null, "On Sundays we often eat together at my parents' house.", 'Sonntags essen wir oft zusammen bei meinen Eltern.'],
      [null, 'My mother cooks very well!', 'Meine Mutter kocht sehr gut!'],
    ],
    questions: [
      ['Wo wohnt Anna?', ['in Wien', 'in London', 'in Rom']],
      ['Was macht Tom?', ['Er studiert in London.', 'Er ist Arzt.', 'Er ist Koch.']],
      ['Wie viele Kinder hat Lisa?', ['zwei', 'keine', 'drei']],
      ['Was macht die Familie oft am Sonntag?', ['gemeinsam essen', 'ins Kino gehen', 'verreisen']],
    ],
  },
  {
    id: 'station', level: 'A2', type: 'dialog', title: 'Am Bahnhof',
    lines: [
      ['Traveller', 'Excuse me, when is the next train to Manchester?', 'Entschuldigung, wann fährt der nächste Zug nach Manchester?'],
      ['Clerk', 'The next one leaves at 10:45 from platform 3.', 'Der nächste fährt um 10:45 von Gleis 3.'],
      ['Traveller', 'Is it a direct train?', 'Ist es ein Direktzug?'],
      ['Clerk', 'No, you have to change in Birmingham.', 'Nein, Sie müssen in Birmingham umsteigen.'],
      ['Traveller', 'How much is a return ticket?', 'Wie viel kostet eine Hin- und Rückfahrkarte?'],
      ['Clerk', "It's 64 pounds, but it's cheaper if you buy it online.", 'Sie kostet 64 Pfund, aber online ist sie billiger.'],
      ['Traveller', 'Thanks. And is the train on time today?', 'Danke. Und ist der Zug heute pünktlich?'],
      ['Clerk', "Unfortunately, it's ten minutes late.", 'Leider hat er zehn Minuten Verspätung.'],
    ],
    questions: [
      ['Wann fährt der nächste Zug?', ['um 10:45', 'um 10:15', 'um 11:45']],
      ['Wo muss man umsteigen?', ['in Birmingham', 'in Manchester', 'gar nicht']],
      ['Wie bekommt man die Fahrkarte günstiger?', ['online', 'am Automaten', 'im Zug']],
      ['Was ist heute mit dem Zug?', ['Er hat 10 Minuten Verspätung.', 'Er fällt aus.', 'Er ist pünktlich.']],
    ],
  },
  {
    id: 'brighton', level: 'A2', type: 'text', title: 'Ein Wochenende am Meer',
    lines: [
      [null, 'Last weekend I went to Brighton with two friends.', 'Letztes Wochenende bin ich mit zwei Freunden nach Brighton gefahren.'],
      [null, 'We took the train on Saturday morning and arrived before lunch.', 'Wir nahmen am Samstagmorgen den Zug und kamen vor dem Mittagessen an.'],
      [null, 'The weather was sunny but quite windy.', 'Das Wetter war sonnig, aber ziemlich windig.'],
      [null, 'In the afternoon we walked along the beach and ate fish and chips.', 'Am Nachmittag spazierten wir am Strand entlang und aßen Fish and Chips.'],
      [null, 'In the evening we went to a small concert in a pub.', 'Am Abend gingen wir zu einem kleinen Konzert in einem Pub.'],
      [null, 'On Sunday it rained, so we visited a museum before we went home.', 'Am Sonntag regnete es, deshalb besuchten wir ein Museum, bevor wir nach Hause fuhren.'],
    ],
    questions: [
      ['Mit wem fuhr die Person nach Brighton?', ['mit zwei Freunden', 'allein', 'mit der Familie']],
      ['Wie war das Wetter am Samstag?', ['sonnig, aber windig', 'regnerisch', 'sehr heiß']],
      ['Was machten sie am Samstagabend?', ['Sie gingen zu einem Konzert.', 'Sie gingen ins Kino.', 'Sie blieben im Hotel.']],
      ['Warum besuchten sie am Sonntag ein Museum?', ['Weil es regnete.', 'Weil es kostenlos war.', 'Weil der Strand gesperrt war.']],
    ],
  },
  {
    id: 'homeoffice', level: 'B1', type: 'text', title: 'Homeoffice – Fluch oder Segen?',
    lines: [
      [null, 'Since the pandemic, many people have been working from home at least two days a week.', 'Seit der Pandemie arbeiten viele Menschen mindestens zwei Tage pro Woche von zu Hause.'],
      [null, "For many employees, this has clear advantages: they save time and money because they don't have to commute.", 'Für viele Angestellte hat das klare Vorteile: Sie sparen Zeit und Geld, weil sie nicht pendeln müssen.'],
      [null, 'Parents also say it is easier to combine work and family.', 'Eltern sagen auch, dass sich Arbeit und Familie leichter vereinbaren lassen.'],
      [null, 'However, working from home is not perfect.', 'Allerdings ist das Arbeiten von zu Hause nicht perfekt.'],
      [null, 'Some people feel lonely and miss chatting with their colleagues.', 'Manche fühlen sich einsam und vermissen die Gespräche mit Kollegen.'],
      [null, 'Others find it hard to stop working in the evening because their office is in the living room.', 'Andere finden es schwer, abends aufzuhören, weil ihr Büro im Wohnzimmer ist.'],
      [null, "That's why many companies now prefer a mix of office and home office.", 'Deshalb bevorzugen viele Firmen jetzt eine Mischung aus Büro und Homeoffice.'],
    ],
    questions: [
      ['Welcher Vorteil wird genannt?', ['Man spart Zeit und Geld fürs Pendeln.', 'Man verdient mehr.', 'Man hat mehr Urlaub.']],
      ['Was vermissen manche im Homeoffice?', ['die Gespräche mit Kollegen', 'das Kantinenessen', 'den Weg zur Arbeit']],
      ['Warum hören manche abends schwer auf?', ['Ihr Büro ist im Wohnzimmer.', 'Sie haben zu viel Arbeit.', 'Der Chef ruft an.']],
      ['Was bevorzugen viele Firmen jetzt?', ['eine Mischung aus Büro und Homeoffice', 'nur Büro', 'nur Homeoffice']],
    ],
  },
  {
    id: 'doctor', level: 'B1', type: 'dialog', title: 'Beim Arzt',
    lines: [
      ['Doctor', 'Good morning. What seems to be the problem?', 'Guten Morgen. Was fehlt Ihnen?'],
      ['Patient', "I've had a sore throat and a headache for three days.", 'Ich habe seit drei Tagen Halsschmerzen und Kopfschmerzen.'],
      ['Doctor', 'Have you had a temperature?', 'Hatten Sie Fieber?'],
      ['Patient', 'Yes, yesterday evening it was 38.5.', 'Ja, gestern Abend waren es 38,5.'],
      ['Doctor', "Let me have a look. Your throat is quite red. It's probably a virus.", 'Lassen Sie mich mal sehen. Ihr Hals ist ziemlich rot. Es ist wahrscheinlich ein Virus.'],
      ['Patient', 'Do I need antibiotics?', 'Brauche ich Antibiotika?'],
      ['Doctor', "No, antibiotics don't help against viruses. Drink plenty of water, rest, and take something for the pain.", 'Nein, Antibiotika helfen nicht gegen Viren. Trinken Sie viel, ruhen Sie sich aus und nehmen Sie etwas gegen die Schmerzen.'],
      ['Doctor', "If you don't feel better in five days, come back.", 'Wenn es Ihnen in fünf Tagen nicht besser geht, kommen Sie wieder.'],
    ],
    questions: [
      ['Seit wann hat der Patient Beschwerden?', ['seit drei Tagen', 'seit einer Woche', 'seit gestern']],
      ['Was vermutet die Ärztin?', ['einen Virus', 'eine Allergie', 'eine Lebensmittelvergiftung']],
      ['Warum gibt es keine Antibiotika?', ['Sie helfen nicht gegen Viren.', 'Sie sind zu teuer.', 'Der Patient ist allergisch.']],
      ['Wann soll er wiederkommen?', ['wenn es in fünf Tagen nicht besser ist', 'morgen', 'in zwei Wochen']],
    ],
  },
  {
    id: 'fastfashion', level: 'B2', type: 'text', title: 'Fast Fashion',
    lines: [
      [null, 'Fast fashion has transformed the way we buy clothes.', 'Fast Fashion hat verändert, wie wir Kleidung kaufen.'],
      [null, 'Shops now release new collections every few weeks, and prices are so low that many people treat clothes as almost disposable.', 'Geschäfte bringen alle paar Wochen neue Kollektionen heraus, und die Preise sind so niedrig, dass viele Kleidung fast wie Wegwerfware behandeln.'],
      [null, 'The environmental impact, however, is considerable.', 'Die Auswirkungen auf die Umwelt sind jedoch beträchtlich.'],
      [null, 'Producing a single cotton T-shirt can require around 2,700 litres of water, and a large share of clothing ends up in landfill within a year.', 'Für ein einziges Baumwoll-T-Shirt können rund 2.700 Liter Wasser nötig sein, und ein großer Teil der Kleidung landet innerhalb eines Jahres auf der Deponie.'],
      [null, 'Critics also point to poor working conditions in the factories where these garments are made.', 'Kritiker weisen auch auf schlechte Arbeitsbedingungen in den Fabriken hin, in denen diese Kleidung hergestellt wird.'],
      [null, 'Nevertheless, attitudes are gradually changing: second-hand platforms are booming, and some brands now offer repair services.', 'Dennoch ändert sich die Einstellung allmählich: Second-Hand-Plattformen boomen, und manche Marken bieten Reparaturservices an.'],
    ],
    questions: [
      ['Warum behandeln viele Kleidung wie Wegwerfware?', ['Weil sie so billig ist.', 'Weil sie schnell kaputtgeht.', 'Weil sie schnell aus der Mode kommt.']],
      ['Wie viel Wasser kann ein T-Shirt benötigen?', ['rund 2.700 Liter', 'rund 270 Liter', 'rund 27.000 Liter']],
      ['Was kritisieren Kritiker außerdem?', ['die Arbeitsbedingungen in den Fabriken', 'die Farben', 'die Größen']],
      ['Welche Veränderung wird genannt?', ['Second-Hand boomt und es gibt Reparaturservices.', 'Kleidung wird deutlich teurer.', 'Viele Geschäfte schließen.']],
    ],
  },
  {
    id: 'interview', level: 'B2', type: 'dialog', title: 'Das Vorstellungsgespräch',
    lines: [
      ['Interviewer', 'Thanks for coming in. Could you tell us a bit about your background?', 'Danke fürs Kommen. Können Sie uns etwas über Ihren Werdegang erzählen?'],
      ['Candidate', 'Of course. I studied economics and have spent the last four years working in marketing for a travel company.', 'Natürlich. Ich habe Wirtschaft studiert und die letzten vier Jahre im Marketing eines Reiseunternehmens gearbeitet.'],
      ['Interviewer', 'What would you say is your greatest strength?', 'Was würden Sie als Ihre größte Stärke bezeichnen?'],
      ['Candidate', "I'm good at managing several projects at once without losing sight of the details.", 'Ich kann gut mehrere Projekte gleichzeitig steuern, ohne die Details aus den Augen zu verlieren.'],
      ['Interviewer', 'And why are you interested in leaving your current job?', 'Und warum möchten Sie Ihre jetzige Stelle verlassen?'],
      ['Candidate', "I've learned a lot there, but I'm looking for a role with more responsibility and international contact.", 'Ich habe dort viel gelernt, suche aber eine Stelle mit mehr Verantwortung und internationalem Kontakt.'],
      ['Interviewer', 'That sounds reasonable. Do you have any questions for us?', 'Das klingt vernünftig. Haben Sie Fragen an uns?'],
      ['Candidate', 'Yes – what would a typical day in this position look like?', 'Ja – wie würde ein typischer Tag in dieser Position aussehen?'],
    ],
    questions: [
      ['Wo hat die Person zuletzt gearbeitet?', ['im Marketing eines Reiseunternehmens', 'in einer Bank', 'an einer Schule']],
      ['Was ist ihre größte Stärke?', ['mehrere Projekte gleichzeitig steuern', 'schnell tippen', 'gut verhandeln']],
      ['Warum will sie wechseln?', ['mehr Verantwortung und internationaler Kontakt', 'mehr Geld', 'ein kürzerer Arbeitsweg']],
      ['Was fragt sie am Ende?', ['wie ein typischer Arbeitstag aussieht', 'wie hoch das Gehalt ist', 'wann sie anfangen kann']],
    ],
  },
];
