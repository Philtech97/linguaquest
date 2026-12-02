// Grammatik Englisch.
// Übungen: [Satz mit ___, [richtige Antwort, falsche, falsche], deutsche Übersetzung]
(window.GRAMMAR = window.GRAMMAR || {}).en = [
  {
    id: 'be', level: 'A1', title: 'to be: am / is / are',
    explain: `<p><b>to be</b> (sein) ist das wichtigste Verb im Englischen:</p>
      <table class="conj"><tr><td>I</td><td><b>am</b></td><td>we</td><td><b>are</b></td></tr>
      <tr><td>you</td><td><b>are</b></td><td>you</td><td><b>are</b></td></tr>
      <tr><td>he / she / it</td><td><b>is</b></td><td>they</td><td><b>are</b></td></tr></table>
      <p>Kurzformen: I'm, you're, he's, we're, they're.<br>Verneinung: I'm <b>not</b>, he <b>isn't</b>, they <b>aren't</b>.<br>Frage: <b>Are</b> you …? <b>Is</b> she …?</p>`,
    exercises: [
      ['I ___ from Austria.', ['am', 'is', 'are'], 'Ich komme aus Österreich.'],
      ['She ___ a doctor.', ['is', 'am', 'are'], 'Sie ist Ärztin.'],
      ['We ___ very tired today.', ['are', 'is', 'am'], 'Wir sind heute sehr müde.'],
      ['___ you happy?', ['Are', 'Is', 'Am'], 'Bist du glücklich?'],
      ['My parents ___ at home.', ['are', 'is', 'am'], 'Meine Eltern sind zu Hause.'],
      ['It ___ cold outside.', ['is', 'are', 'am'], 'Draußen ist es kalt.'],
      ['They ___ not here.', ['are', 'is', 'am'], 'Sie sind nicht hier.'],
    ],
  },
  {
    id: 'present-simple', level: 'A1', title: 'Present Simple',
    explain: `<p>Für <b>Gewohnheiten und Fakten</b>: I work, you work, we work …</p>
      <p>⚠️ Bei <b>he / she / it</b> kommt ein <b>-s</b> dazu: she work<b>s</b>, he go<b>es</b>, it watch<b>es</b>, she <b>has</b>.</p>
      <p>Verneinung und Frage mit <b>do / does</b> + Grundform:<br>
      I <b>don't</b> work. – She <b>doesn't</b> work.<br><b>Do</b> you work? – <b>Does</b> she work?</p>`,
    exercises: [
      ['She ___ in a bank.', ['works', 'work', 'working'], 'Sie arbeitet in einer Bank.'],
      ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking'], 'Ich trinke jeden Morgen Kaffee.'],
      ['He ___ to school by bus.', ['goes', 'go', 'going'], 'Er fährt mit dem Bus zur Schule.'],
      ['___ you like pizza?', ['Do', 'Does', 'Are'], 'Magst du Pizza?'],
      ['___ your brother play football?', ['Does', 'Do', 'Is'], 'Spielt dein Bruder Fußball?'],
      ["We ___ live in London.", ["don't", "doesn't", "aren't"], 'Wir wohnen nicht in London.'],
      ["My father ___ have a car.", ["doesn't", "don't", "isn't"], 'Mein Vater hat kein Auto.'],
    ],
  },
  {
    id: 'past-simple', level: 'A2', title: 'Past Simple',
    explain: `<p>Für <b>abgeschlossene Handlungen</b> in der Vergangenheit (yesterday, last year, two days ago).</p>
      <p>Regelmäßig: Verb + <b>-ed</b>: work<b>ed</b>, play<b>ed</b>, visit<b>ed</b>.<br>
      Unregelmäßig (lernen!): go → <b>went</b>, see → <b>saw</b>, have → <b>had</b>, buy → <b>bought</b>.</p>
      <p>Verneinung/Frage mit <b>did</b> + Grundform: I <b>didn't</b> go. <b>Did</b> you see it?</p>`,
    exercises: [
      ['Yesterday I ___ my grandmother.', ['visited', 'visit', 'visits'], 'Gestern habe ich meine Oma besucht.'],
      ['We ___ to Italy last summer.', ['went', 'go', 'goed'], 'Letzten Sommer sind wir nach Italien gefahren.'],
      ['She ___ a new dress.', ['bought', 'buyed', 'buys'], 'Sie hat ein neues Kleid gekauft.'],
      ["I ___ see him yesterday.", ["didn't", "don't", "wasn't"], 'Ich habe ihn gestern nicht gesehen.'],
      ['___ you call her?', ['Did', 'Do', 'Were'], 'Hast du sie angerufen?'],
      ['They ___ a great time.', ['had', 'have', 'haved'], 'Sie hatten eine tolle Zeit.'],
      ['He ___ the film two days ago.', ['saw', 'seen', 'see'], 'Er hat den Film vor zwei Tagen gesehen.'],
    ],
  },
  {
    id: 'continuous', level: 'A2', title: 'Present Continuous vs. Present Simple',
    explain: `<p><b>Present Continuous</b> (am/is/are + <b>-ing</b>) für das, was <b>gerade jetzt</b> passiert: I'm reading.<br>
      Signalwörter: now, at the moment, look!, listen!</p>
      <p><b>Present Simple</b> für <b>Gewohnheiten und Fakten</b>: I read every day.<br>
      Signalwörter: always, usually, often, every day.</p>`,
    exercises: [
      ['Look! It ___.', ['is raining', 'rains', 'rain'], 'Schau! Es regnet.'],
      ['I usually ___ to work.', ['walk', 'am walking', 'walks'], 'Normalerweise gehe ich zu Fuß zur Arbeit.'],
      ['Be quiet, the baby ___.', ['is sleeping', 'sleeps', 'sleep'], 'Sei leise, das Baby schläft.'],
      ['She ___ tennis every Sunday.', ['plays', 'is playing', 'play'], 'Sie spielt jeden Sonntag Tennis.'],
      ['What ___ at the moment?', ['are you doing', 'do you do', 'you do'], 'Was machst du gerade?'],
      ['Water ___ at 100 degrees.', ['boils', 'is boiling', 'boil'], 'Wasser kocht bei 100 Grad.'],
    ],
  },
  {
    id: 'future', level: 'A2', title: 'Zukunft: will, going to & Present Continuous',
    explain: `<p>Im Englischen gibt es mehrere Zukunftsformen – je nachdem, <b>wie sicher oder geplant</b> etwas ist:</p>
      <table class="conj">
      <tr><th>Form</th><th>Wann?</th><th>Beispiel</th></tr>
      <tr><td><b>will</b> + Verb</td><td>spontane Entscheidung, Versprechen, Vermutung</td><td>I'll help you! · It will be fine.</td></tr>
      <tr><td><b>going to</b> + Verb</td><td>Plan / Absicht, sichere Vorhersage mit Anzeichen</td><td>I'm going to visit Rome. · Look, it's going to rain!</td></tr>
      <tr><td><b>Present Continuous</b></td><td>fest vereinbarter Termin</td><td>I'm meeting Tom tomorrow.</td></tr>
      <tr><td><b>Present Simple</b></td><td>Fahrpläne, Programme</td><td>The train leaves at 6.</td></tr></table>
      <p>Verneinung: <b>won't</b> (= will not), I'm <b>not going to</b> …</p>
      <p>⚠️ Deutsch sagt oft Präsens („Morgen fahre ich nach Rom") – Englisch braucht eine Zukunftsform: <i>I'm going to Rome tomorrow.</i></p>`,
    exercises: [
      ['The phone is ringing. – I ___ answer it!', ['will', 'am going to', 'answered'], 'Das Telefon klingelt. – Ich geh ran!'],
      ['We ___ visit Rome next summer. We have already booked the hotel.', ['are going to', 'will', 'visited'], 'Wir werden nächsten Sommer Rom besuchen. Das Hotel ist schon gebucht.'],
      ['Look at those clouds! It ___ rain.', ['is going to', 'will', 'rains'], 'Schau dir die Wolken an! Es wird regnen.'],
      ["I ___ Tom tomorrow at 10 – it's in my diary.", ['am meeting', 'meet', 'met'], 'Ich treffe Tom morgen um 10 – es steht in meinem Kalender.'],
      ['The train ___ at 6:15 tomorrow morning.', ['leaves', 'left', 'leave'], 'Der Zug fährt morgen früh um 6:15 ab.'],
      ["I promise I ___ tell anyone.", ["won't", "don't", "didn't"], 'Ich verspreche, ich werde es niemandem sagen.'],
      ['I think people ___ live on Mars one day.', ['will', 'are', 'did'], 'Ich glaube, Menschen werden eines Tages auf dem Mars leben.'],
    ],
  },
  {
    id: 'present-perfect', level: 'B1', title: 'Present Perfect vs. Past Simple',
    explain: `<p><b>Present Perfect</b> (have/has + 3. Form) verbindet Vergangenheit mit <b>jetzt</b>:<br>
      Erfahrungen (ever, never), gerade passiert (just, already, yet), Dauer bis jetzt (for, since).</p>
      <p><b>Past Simple</b> bei einem <b>abgeschlossenen Zeitpunkt</b>: yesterday, in 2010, two weeks ago.</p>
      <p>⚠️ Typischer Fehler: Im Deutschen sagt man „Ich habe ihn gestern gesehen" – auf Englisch aber <b>I saw him yesterday</b>.</p>`,
    exercises: [
      ['I ___ to Paris three times.', ['have been', 'was', 'am'], 'Ich war schon dreimal in Paris.'],
      ['She ___ her keys yesterday.', ['lost', 'has lost', 'loses'], 'Sie hat gestern ihre Schlüssel verloren.'],
      ['We ___ here since 2015.', ['have lived', 'lived', 'live'], 'Wir wohnen seit 2015 hier.'],
      ['Have you ever ___ sushi?', ['eaten', 'ate', 'eat'], 'Hast du schon einmal Sushi gegessen?'],
      ['I ___ him two weeks ago.', ['met', 'have met', 'meet'], 'Ich habe ihn vor zwei Wochen getroffen.'],
      ['He has ___ finished his homework.', ['just', 'yet', 'ago'], 'Er hat gerade seine Hausaufgaben fertig gemacht.'],
      ["They haven't arrived ___.", ['yet', 'already', 'since'], 'Sie sind noch nicht angekommen.'],
    ],
  },
  {
    id: 'conditionals', level: 'B1', title: 'If-Sätze (Typ 1 & 2)',
    explain: `<p><b>Typ 1 – realistisch:</b> If + Present, <b>will</b> + Verb<br>If it rains, I <b>will</b> stay at home.</p>
      <p><b>Typ 2 – unwahrscheinlich/irreal:</b> If + Past, <b>would</b> + Verb<br>If I <b>had</b> money, I <b>would</b> travel.</p>
      <p>⚠️ Im if-Teil steht nie will oder would! Bei <i>be</i> sagt man in Typ 2 meist <b>were</b>: If I were you …</p>`,
    exercises: [
      ['If it rains, we ___ at home.', ['will stay', 'would stay', 'stay'], 'Wenn es regnet, bleiben wir zu Hause.'],
      ['If I ___ rich, I would buy a house.', ['were', 'am', 'will be'], 'Wenn ich reich wäre, würde ich ein Haus kaufen.'],
      ['If you study, you ___ the exam.', ['will pass', 'would pass', 'passed'], 'Wenn du lernst, wirst du die Prüfung bestehen.'],
      ['I would travel more if I ___ more time.', ['had', 'have', 'will have'], 'Ich würde mehr reisen, wenn ich mehr Zeit hätte.'],
      ['If she calls, I ___ you.', ['will tell', 'would tell', 'told'], 'Wenn sie anruft, sage ich es dir.'],
      ['What would you do if you ___ the lottery?', ['won', 'win', 'will win'], 'Was würdest du tun, wenn du im Lotto gewinnen würdest?'],
    ],
  },
  {
    id: 'gerund', level: 'B1', title: '-ing-Form (Gerund) & to + Infinitiv',
    explain: `<p>Die <b>-ing-Form</b> kann auch wie ein <b>Hauptwort</b> verwendet werden: <i><b>Swimming</b> is healthy.</i> (Schwimmen ist gesund.)</p>
      <table class="conj">
      <tr><th>-ing nach …</th><th>to + Infinitiv nach …</th></tr>
      <tr><td>enjoy, finish, avoid, mind, keep, stop, suggest, give up</td><td>want, decide, hope, plan, need, promise, would like</td></tr>
      <tr><td><i>I enjoy <b>reading</b>.</i></td><td><i>I want <b>to read</b>.</i></td></tr></table>
      <p><b>Nach Präpositionen immer -ing:</b> interested <b>in learning</b>, good <b>at cooking</b>, <b>before leaving</b>, thank you <b>for helping</b>.</p>
      <p>Schreibung: make → mak<b>ing</b>, run → ru<b>nn</b>ing, lie → l<b>y</b>ing.</p>
      <p>Die Verlaufsform (<i>I am reading</i>) findest du bei <b>Present Continuous</b>.</p>`,
    exercises: [
      ['I enjoy ___ in the sea.', ['swimming', 'to swim', 'swim'], 'Ich schwimme gern im Meer.'],
      ['She wants ___ Italian.', ['to learn', 'learning', 'learn'], 'Sie will Italienisch lernen.'],
      ['He is good at ___.', ['cooking', 'to cook', 'cook'], 'Er kann gut kochen.'],
      ['___ is good for your health.', ['Walking', 'Walk', 'To walking'], 'Spazierengehen ist gut für die Gesundheit.'],
      ['We decided ___ a new car.', ['to buy', 'buying', 'buy'], 'Wir haben beschlossen, ein neues Auto zu kaufen.'],
      ['Would you mind ___ the window?', ['opening', 'to open', 'open'], 'Würde es dir etwas ausmachen, das Fenster zu öffnen?'],
      ['Before ___, turn off the lights.', ['leaving', 'to leave', 'leave'], 'Mach das Licht aus, bevor du gehst.'],
      ["I'm thinking about ___ to Rome.", ['moving', 'to move', 'move'], 'Ich denke darüber nach, nach Rom zu ziehen.'],
    ],
  },
  {
    id: 'passive', level: 'B2', title: 'Passiv',
    explain: `<p>Passiv = Form von <b>be</b> + <b>3. Form</b> (Partizip). Wer es tut, steht mit <b>by</b> dahinter.</p>
      <p>Present: is made · Past: <b>was</b> made · Present Perfect: <b>has been</b> made · Future: <b>will be</b> made</p>
      <p>The house <b>was built</b> in 1900. – The book <b>was written by</b> Orwell.</p>`,
    exercises: [
      ['English ___ all over the world.', ['is spoken', 'speaks', 'is speaking'], 'Englisch wird auf der ganzen Welt gesprochen.'],
      ['The bridge ___ in 1890.', ['was built', 'built', 'is built'], 'Die Brücke wurde 1890 gebaut.'],
      ['My car ___ yesterday.', ['was stolen', 'stole', 'has stolen'], 'Mein Auto wurde gestern gestohlen.'],
      ['The letters ___ tomorrow.', ['will be sent', 'will send', 'are sent'], 'Die Briefe werden morgen verschickt.'],
      ['This book ___ by Hemingway.', ['was written', 'wrote', 'was wrote'], 'Dieses Buch wurde von Hemingway geschrieben.'],
      ['The room has already ___ cleaned.', ['been', 'be', 'being'], 'Das Zimmer wurde schon geputzt.'],
    ],
  },
  {
    id: 'reported', level: 'B2', title: 'Indirekte Rede (Reported Speech)',
    explain: `<p>Nach <b>said / told / asked</b> rutscht die Zeit meist eine Stufe zurück:</p>
      <p>am/is → <b>was</b> · will → <b>would</b> · can → <b>could</b> · have done / did → <b>had done</b></p>
      <p>"I am tired," she said. → She said (that) she <b>was</b> tired.<br>
      Fragen: He asked <b>if</b> I was OK. / She asked where I <b>lived</b>.</p>`,
    exercises: [
      ['"I am hungry." → He said he ___ hungry.', ['was', 'is', 'has been'], '„Ich habe Hunger." → Er sagte, er habe Hunger.'],
      ['"I will help you." → She said she ___ help me.', ['would', 'will', 'can'], '„Ich werde dir helfen." → Sie sagte, sie würde mir helfen.'],
      ['"I can swim." → He said he ___ swim.', ['could', 'can', 'would'], '„Ich kann schwimmen." → Er sagte, er könne schwimmen.'],
      ['"Where do you live?" → She asked me where I ___.', ['lived', 'live', 'do live'], '„Wo wohnst du?" → Sie fragte mich, wo ich wohne.'],
      ['"I have finished." → He said he ___ finished.', ['had', 'has', 'have'], '„Ich bin fertig." → Er sagte, er sei fertig.'],
      ['"Are you OK?" → She asked ___ I was OK.', ['if', 'that', 'what'], '„Geht es dir gut?" → Sie fragte, ob es mir gut gehe.'],
    ],
  },
];
