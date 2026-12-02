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
    id: 'articles', level: 'A1', title: 'Artikel: a, an, the – oder keiner',
    explain: `<table class="conj">
      <tr><th>Artikel</th><th>Wann?</th><th>Beispiel</th></tr>
      <tr><td><b>a</b></td><td>unbestimmt, vor Konsonant-<i>Laut</i></td><td>a car, a <b>u</b>niversity (gesprochen „ju")</td></tr>
      <tr><td><b>an</b></td><td>unbestimmt, vor Vokal-<i>Laut</i></td><td>an apple, an <b>h</b>our (h stumm)</td></tr>
      <tr><td><b>the</b></td><td>bestimmt, bekannt oder einzigartig</td><td>the sun, Close the door.</td></tr>
      <tr><td><b>kein Artikel</b></td><td>Allgemeines (Plural/unzählbar), Mahlzeiten, Sprachen, Sport</td><td>I like dogs. · have breakfast · speak English</td></tr></table>
      <p>⚠️ Anders als im Deutschen: Berufe mit <b>a</b>: <i>She is <b>a</b> doctor.</i> – Sie ist Ärztin.</p>`,
    exercises: [
      ['She is ___ teacher.', ['a', 'an', 'the'], 'Sie ist Lehrerin.'],
      ['I eat ___ apple every day.', ['an', 'a', 'the'], 'Ich esse jeden Tag einen Apfel.'],
      ['___ sun is shining.', ['The', 'A', 'An'], 'Die Sonne scheint.'],
      ["I'll be there in ___ hour.", ['an', 'a', 'the'], 'Ich bin in einer Stunde da.'],
      ['I love ___ music.', ['(kein Artikel)', 'the', 'a'], 'Ich liebe Musik.'],
      ['We have ___ breakfast at 7.', ['(kein Artikel)', 'a', 'the'], 'Wir frühstücken um 7.'],
      ['Can you close ___ door, please?', ['the', 'a', 'an'], 'Kannst du bitte die Tür zumachen?'],
      ["Oxford is ___ university town.", ['a', 'an', 'the'], 'Oxford ist eine Universitätsstadt.'],
    ],
  },
  {
    id: 'prepositions', level: 'A1', title: 'Präpositionen: in, on, at',
    explain: `<p><b>Zeit:</b></p>
      <table class="conj">
      <tr><td><b>at</b></td><td>Uhrzeit, Zeitpunkt</td><td>at 7 o'clock, at night, at the weekend</td></tr>
      <tr><td><b>on</b></td><td>Tage, Datum</td><td>on Monday, on 3 May, on my birthday</td></tr>
      <tr><td><b>in</b></td><td>Monate, Jahre, Jahreszeiten, Tageszeiten</td><td>in July, in 2020, in summer, in the morning</td></tr></table>
      <p><b>Ort:</b></p>
      <table class="conj">
      <tr><td><b>in</b></td><td>in etwas drin, Städte/Länder</td><td>in the kitchen, in London</td></tr>
      <tr><td><b>on</b></td><td>auf einer Fläche</td><td>on the table, on the wall</td></tr>
      <tr><td><b>at</b></td><td>an einem Punkt/Ort</td><td>at the station, at home, at work</td></tr></table>`,
    exercises: [
      ['The meeting is ___ Monday.', ['on', 'in', 'at'], 'Die Besprechung ist am Montag.'],
      ["I get up ___ 7 o'clock.", ['at', 'on', 'in'], 'Ich stehe um 7 Uhr auf.'],
      ['My birthday is ___ July.', ['in', 'on', 'at'], 'Mein Geburtstag ist im Juli.'],
      ['The keys are ___ the table.', ['on', 'in', 'at'], 'Die Schlüssel liegen auf dem Tisch.'],
      ['She lives ___ Rome.', ['in', 'at', 'on'], 'Sie wohnt in Rom.'],
      ["I'm ___ home tonight.", ['at', 'in', 'on'], 'Ich bin heute Abend zu Hause.'],
      ['We met ___ 2019.', ['in', 'on', 'at'], 'Wir haben uns 2019 kennengelernt.'],
      ["I'll call you ___ the morning.", ['in', 'on', 'at'], 'Ich rufe dich am Vormittag an.'],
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
    id: 'modals', level: 'A2', title: 'Modalverben: can, must, have to, should, might',
    explain: `<table class="conj">
      <tr><th>Verb</th><th>Bedeutung</th><th>Beispiel</th></tr>
      <tr><td><b>can / could</b></td><td>können / konnte, Bitte</td><td>I can swim. · Could you help me?</td></tr>
      <tr><td><b>must</b></td><td>müssen (eigene Überzeugung)</td><td>I must call my mum.</td></tr>
      <tr><td><b>have to</b></td><td>müssen (Regel, von außen)</td><td>I have to wear a uniform.</td></tr>
      <tr><td><b>should</b></td><td>sollte (Rat)</td><td>You should see a doctor.</td></tr>
      <tr><td><b>may / might</b></td><td>vielleicht, könnte sein</td><td>It might rain.</td></tr></table>
      <p>⚠️ <b>mustn't</b> = darf nicht · <b>don't have to</b> = muss nicht</p>
      <p>Modalverben haben <b>kein -s</b> (he can), <b>kein do</b> (Can you …?) und danach die Grundform ohne to – außer bei <i>have to</i>.</p>`,
    exercises: [
      ['___ you help me, please?', ['Can', 'Must', 'Should'], 'Kannst du mir bitte helfen?'],
      ["You ___ smoke here. It's forbidden.", ["mustn't", "don't have to", "might"], 'Du darfst hier nicht rauchen. Es ist verboten.'],
      ["Tomorrow is Sunday, so I ___ get up early.", ["don't have to", "mustn't", "can't"], 'Morgen ist Sonntag, also muss ich nicht früh aufstehen.'],
      ['You look tired. You ___ go to bed.', ['should', 'shouldn\'t', 'mustn\'t'], 'Du siehst müde aus. Du solltest ins Bett gehen.'],
      ['She ___ speak four languages.', ['can', 'cans', 'can to'], 'Sie kann vier Sprachen sprechen.'],
      ['It ___ rain later – take an umbrella.', ['might', 'must', 'has to'], 'Es könnte später regnen – nimm einen Schirm mit.'],
      ["I ___ wear a uniform at work. It's a rule.", ['have to', 'can', 'might'], 'Ich muss in der Arbeit eine Uniform tragen. Das ist Vorschrift.'],
      ['When I was five, I ___ already read.', ['could', 'can', 'must'], 'Mit fünf konnte ich schon lesen.'],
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
    id: 'relative', level: 'B1', title: 'Relativsätze: who, which, that, whose, where',
    explain: `<table class="conj">
      <tr><td><b>who</b></td><td>für Personen</td><td>the man <b>who</b> lives here</td></tr>
      <tr><td><b>which</b></td><td>für Dinge, Tiere</td><td>the car <b>which</b> I bought</td></tr>
      <tr><td><b>that</b></td><td>für beides – aber nicht nach Komma</td><td>the book <b>that</b> I read</td></tr>
      <tr><td><b>whose</b></td><td>dessen / deren</td><td>the woman <b>whose</b> son is ill</td></tr>
      <tr><td><b>where</b></td><td>wo (Ort)</td><td>the town <b>where</b> I grew up</td></tr></table>
      <p><b>Mit Komma</b> (Zusatzinfo): nur <i>who/which</i>, nie <i>that</i>: <i>My sister, <b>who</b> lives in Rome, …</i></p>
      <p>Ist das Relativpronomen <b>Objekt</b>, kann man es weglassen: <i>The book (that) I read was great.</i></p>`,
    exercises: [
      ['The woman ___ lives next door is a nurse.', ['who', 'which', 'whose'], 'Die Frau, die nebenan wohnt, ist Krankenschwester.'],
      ['This is the book ___ I told you about.', ['that', 'who', 'whose'], 'Das ist das Buch, von dem ich dir erzählt habe.'],
      ["That's the man ___ car was stolen.", ['whose', 'who', 'which'], 'Das ist der Mann, dessen Auto gestohlen wurde.'],
      ['This is the restaurant ___ we first met.', ['where', 'which', 'who'], 'Das ist das Restaurant, in dem wir uns kennengelernt haben.'],
      ['My brother, ___ lives in Rome, is a chef.', ['who', 'that', 'which'], 'Mein Bruder, der in Rom lebt, ist Koch.'],
      ['Rome, ___ is the capital of Italy, is very old.', ['which', 'that', 'who'], 'Rom, das die Hauptstadt Italiens ist, ist sehr alt.'],
      ['I need a phone ___ takes good photos.', ['that', 'who', 'whose'], 'Ich brauche ein Handy, das gute Fotos macht.'],
    ],
  },
  {
    id: 'past-perfect', level: 'B1', title: 'Past Perfect (Vorvergangenheit)',
    explain: `<p><b>had + 3. Form</b>: für etwas, das <b>vor</b> einem anderen Zeitpunkt in der Vergangenheit passiert ist.</p>
      <p><i>When we arrived, the film <b>had</b> already <b>started</b>.</i> – Als wir ankamen, hatte der Film schon angefangen.</p>
      <p>Typisch nach <b>after, before, when, by the time</b> und mit <b>already, never, just</b>.</p>
      <p>⚠️ Vergleich: <i>When I arrived, she <b>left</b>.</i> (sie ging, als ich kam) – <i>When I arrived, she <b>had left</b>.</i> (sie war schon weg)</p>`,
    exercises: [
      ['When we arrived, the film ___ already started.', ['had', 'has', 'was'], 'Als wir ankamen, hatte der Film schon angefangen.'],
      ['She was tired because she ___ all day.', ['had worked', 'has worked', 'works'], 'Sie war müde, weil sie den ganzen Tag gearbeitet hatte.'],
      ['I ___ never seen the sea before I went to Italy.', ['had', 'have', 'was'], 'Ich hatte das Meer nie gesehen, bevor ich nach Italien fuhr.'],
      ['After he ___ dinner, he watched TV.', ['had eaten', 'has eaten', 'eats'], 'Nachdem er gegessen hatte, sah er fern.'],
      ['By the time I got to the station, the train ___.', ['had left', 'has left', 'leaves'], 'Als ich zum Bahnhof kam, war der Zug schon weg.'],
      ['They ___ each other for years before they got married.', ['had known', 'have known', 'are knowing'], 'Sie kannten sich schon jahrelang, bevor sie heirateten.'],
    ],
  },
  {
    id: 'conditional3', level: 'B2', title: 'If-Sätze Typ 3 (hätte … gehabt)',
    explain: `<p>Für <b>Vergangenes, das nicht passiert ist</b> – man stellt sich vor, wie es anders gelaufen wäre:</p>
      <p><b>If + Past Perfect, would have + 3. Form</b><br>
      <i>If I <b>had studied</b>, I <b>would have passed</b> the exam.</i> – Wenn ich gelernt hätte, hätte ich die Prüfung bestanden.</p>
      <p>Verneint: <i>If it <b>hadn't</b> rained, we <b>wouldn't have</b> stayed at home.</i></p>
      <p>Zur Wiederholung: Typ 1 = realistisch (<i>If it rains, I will …</i>), Typ 2 = unwahrscheinlich jetzt (<i>If I had …, I would …</i>), Typ 3 = Vergangenheit.</p>`,
    exercises: [
      ['If I had studied, I ___ the exam.', ['would have passed', 'would pass', 'will pass'], 'Wenn ich gelernt hätte, hätte ich die Prüfung bestanden.'],
      ['If you ___ me, I would have helped you.', ['had called', 'called', 'would call'], 'Wenn du mich angerufen hättest, hätte ich dir geholfen.'],
      ['We ___ the train if we had left earlier.', ['would have caught', 'would catch', 'had caught'], 'Wir hätten den Zug erwischt, wenn wir früher losgefahren wären.'],
      ["If she hadn't been ill, she ___ to the party.", ['would have come', 'would come', 'had come'], 'Wenn sie nicht krank gewesen wäre, wäre sie zur Party gekommen.'],
      ['I ___ that if I had known.', ["wouldn't have said", "won't say", "didn't say"], 'Das hätte ich nicht gesagt, wenn ich es gewusst hätte.'],
      ['If it ___ rained, we would have gone to the beach.', ["hadn't", "didn't", "wouldn't have"], 'Wenn es nicht geregnet hätte, wären wir an den Strand gegangen.'],
    ],
  },
  {
    id: 'phrasal-verbs', level: 'B2', title: 'Phrasal Verbs (give up, look after …)',
    explain: `<p><b>Phrasal Verbs</b> = Verb + kleines Wort (up, out, on, off …). Die Bedeutung ist oft ganz anders als das Grundverb:</p>
      <table class="conj">
      <tr><td><b>give up</b></td><td>aufgeben, aufhören mit</td></tr>
      <tr><td><b>look after</b></td><td>sich kümmern um</td></tr>
      <tr><td><b>run out of</b></td><td>ausgehen (z. B. Milch)</td></tr>
      <tr><td><b>put off</b></td><td>verschieben</td></tr>
      <tr><td><b>get on (with)</b></td><td>sich verstehen (mit)</td></tr>
      <tr><td><b>come up with</b></td><td>sich ausdenken</td></tr>
      <tr><td><b>turn down</b></td><td>ablehnen (auch: leiser stellen)</td></tr>
      <tr><td><b>carry on</b></td><td>weitermachen</td></tr>
      <tr><td><b>find out</b></td><td>herausfinden</td></tr></table>
      <p>Tipp: Lern sie wie Vokabeln – immer als Ganzes.</p>`,
    exercises: [
      ["I'm trying to give ___ smoking.", ['up', 'out', 'off'], 'Ich versuche, mit dem Rauchen aufzuhören.'],
      ["Can you look ___ my cat while I'm away?", ['after', 'for', 'up'], 'Kannst du dich um meine Katze kümmern, während ich weg bin?'],
      ["We've run ___ of milk.", ['out', 'off', 'up'], 'Die Milch ist aus.'],
      ['The meeting was put ___ until next week.', ['off', 'out', 'on'], 'Die Besprechung wurde auf nächste Woche verschoben.'],
      ['I get ___ well with my colleagues.', ['on', 'off', 'up'], 'Ich verstehe mich gut mit meinen Kollegen.'],
      ['She came ___ with a brilliant idea.', ['up', 'out', 'on'], 'Sie hatte eine geniale Idee.'],
      ['He turned ___ the job offer.', ['down', 'up', 'off'], 'Er hat das Jobangebot abgelehnt.'],
      ["Please carry ___ – don't let me interrupt you.", ['on', 'off', 'out'], 'Bitte mach weiter – lass dich nicht von mir unterbrechen.'],
    ],
  },
  {
    id: 'wish', level: 'B2', title: 'I wish / If only (Wünsche & Bedauern)',
    explain: `<table class="conj">
      <tr><th>Wunsch über …</th><th>Form</th><th>Beispiel</th></tr>
      <tr><td>die Gegenwart</td><td>wish + <b>Past Simple</b></td><td>I wish I <b>had</b> more time. (Ich wünschte, ich hätte …)</td></tr>
      <tr><td>die Vergangenheit (Bedauern)</td><td>wish + <b>Past Perfect</b></td><td>I wish I <b>had studied</b> harder. (… hätte gelernt)</td></tr>
      <tr><td>Ärger über andere</td><td>wish + <b>would</b></td><td>I wish you <b>would</b> stop! (Hör doch endlich auf!)</td></tr>
      <tr><td>Fähigkeit</td><td>wish + <b>could</b></td><td>I wish I <b>could</b> swim.</td></tr></table>
      <p><b>If only</b> ist dasselbe, nur stärker: <i>If only it weren't so cold!</i> – Bei <i>be</i> oft <b>were</b> für alle Personen.</p>`,
    exercises: [
      ['I wish I ___ more time.', ['had', 'have', 'will have'], 'Ich wünschte, ich hätte mehr Zeit.'],
      ['I wish I ___ harder at school.', ['had studied', 'studied', 'would study'], 'Ich wünschte, ich hätte in der Schule mehr gelernt.'],
      ['If only it ___ so cold!', ["weren't", "isn't", "won't be"], 'Wenn es doch nur nicht so kalt wäre!'],
      ['I wish you ___ stop interrupting me.', ['would', 'will', 'had'], 'Ich wünschte, du würdest aufhören, mich zu unterbrechen.'],
      ['She wishes she ___ speak Italian.', ['could', 'can', 'will'], 'Sie wünschte, sie könnte Italienisch sprechen.'],
      ["I wish I ___ that – I'm sorry.", ["hadn't said", "didn't say", "wouldn't say"], 'Ich wünschte, ich hätte das nicht gesagt – es tut mir leid.'],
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
