# 🗺️ LinguaQuest – Englisch & Italienisch lernen

Lern-Webapp für Vokabeln, Grammatik und Aussprache – als Spiel mit XP, Level, Streak und Erfolgen.
Läuft im Browser und lässt sich auf dem iPhone als App installieren (PWA, funktioniert auch offline).

## Inhalte

- **Lernpfad** (Startseite): führt Schritt für Schritt von A1 bis B2 – Italienisch 286, Englisch 250 Schritte.
  Pro Niveau: Wortschatz-Pakete (25 Wörter), nach je 3 Paketen „Sätze bauen“, Grammatik-Lektionen
  (vor den passenden Verbübungen), Lese-/Hörtexte,
  Konjugations-Einheiten (bis zu 12 Verben) und ein Abschlusstest (20 Fragen, ab 80 %). Der Abschlusstest
  kann vorgezogen werden, um ein Niveau zu überspringen. Der Pfad wird automatisch aus allen Inhalten
  erzeugt (`js/path.js`) und wächst mit, wenn neue Wörter, Lektionen oder Verben dazukommen.

- **Wortschatz:** 2.383 Begriffe (A1: 502, A2: 504, B1: 703, B2: 674), jeweils Deutsch / Englisch /
  Italienisch mit Beispielsatz → 4.766 Lernkarten. Orientiert am Grundwortschatz der gängigen
  Prüfungslisten (Goethe/ÖSD, Cambridge, CILS) pro Niveau.
- **Grammatik:** 14 Themen Englisch, 15 Themen Italienisch (A1–B2) mit Erklärung und Übungen – u. a.
  Artikel, Präpositionen, Modalverben, Relativsätze, Possessiv- und Objektpronomen, ci/ne, Steigerung,
  Zukunftsformen, -ing-Form und stare + gerundio.
- **Lesen & Hören:** 16 Texte und Dialoge (je 2 pro Niveau und Sprache) zum Anhören, mit Übersetzung per
  Antippen, Hörmodus und Verständnisfragen (`js/data/texts-*.js`).
- **Sätze bauen:** Beispielsätze aus dem Wortschatz aus Wortbausteinen zusammensetzen (`js/build.js`).
- **Einstufungstest** pro Sprache.
- **Konjugationstrainer** (Tab „Verben"):
  - Italienisch: 145 Verben in 10 Zeiten (Presente, Passato prossimo, Stare + gerundio, Imperfetto,
    Futuro semplice, Condizionale, Imperativo, Futuro anteriore, Congiuntivo presente/imperfetto);
    bei Formen mit essere wird gezielt die männliche oder weibliche Form abgefragt
  - Englisch: 150 Verben in 6 Zeiten (inkl. will und going to) plus Modus für unregelmäßige Stammformen (go – went – gone)
  - Jede Kombination Verb + Zeit ist eine eigene Lernkarte im Wiederholungssystem
  - Die Formen werden in `js/conjugate.js` nach Regeln gebildet; Ausnahmen stehen in
    `js/data/verbs-it.js` und `js/data/verbs-en.js`
  - In der Vokabelliste öffnet 📋 bei jedem Verb die komplette Konjugationstabelle

## Übungsarten im Vokabeltrainer

Je besser ein Wort sitzt, desto schwerer die Aufgabe:

| Lernstand | Übungen |
|---|---|
| neu | Wort wird mit Beispielsatz vorgestellt |
| Box 0–1 | Auswahl Deutsch → Fremdsprache, Fremdsprache → Deutsch, Hörübung |
| Box 2 | Lückentext, Auswahl, Hörübung |
| ab Box 3 | Eintippen, Lückentext, Sprechen (Mikrofon) |

## So funktioniert das Lernsystem (Leitner)

- Richtig → eine Box höher, die Pause bis zur nächsten Abfrage wächst (1, 2, 4, 8, 16, 32 Tage).
- Falsch → zurück in Box 1, kommt in derselben Runde nochmal und am nächsten Tag wieder.
- Lernstufen: Neu · Üben! (zuletzt falsch) · Am Lernen (1× richtig) · Fast sicher (2× an verschiedenen
  Tagen richtig, Box 3) · Kann ich (ab Box 4).
- Einstufungstest: Wörter aus bestandenen Niveaus werden als „wahrscheinlich bekannt" markiert und
  über 30 Tage verteilt kurz zur Bestätigung abgefragt.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html`, `css/style.css` | Oberfläche |
| `js/data/words-*.js` | Wortschatz pro Niveau – **hier neue Wörter ergänzen** |
| `js/data/grammar-*.js` | Grammatikthemen |
| `js/srs.js` | Wiederholungssystem |
| `js/trainer.js` | Vokabel-Übungen |
| `js/grammar.js`, `js/placement.js` | Grammatik, Einstufungstest |
| `js/game.js` | XP, Level, Streak, Erfolge |
| `js/speech.js` | Aussprache & Spracherkennung |
| `js/storage.js` | Speicherstand, Sicherung |
| `manifest.webmanifest`, `sw.js`, `icons/` | iPhone-App / Offline |

Neue Wörter: in einer der Dateien `js/data/words-<niveau>-<nr>.js` (oder einer neuen, die dann in
`index.html` und `sw.js` eingetragen werden muss) eine Zeile im Format
`["Deutsch", "English", "Italiano", "English [word] example.", "Esempio con la [parola].", "Deutsches Beispiel."]`
anhängen. Mehrere richtige Antworten mit ` / ` trennen. Nach Änderungen in `sw.js` die Versionsnummer
(`CACHE`) erhöhen, damit installierte Apps das Update laden.

## Auf dem iPhone nutzen

Die App muss dafür über eine `https://`-Adresse erreichbar sein (z. B. GitHub Pages).
Dann in **Safari** öffnen → **Teilen** → **Zum Home-Bildschirm**.
Der Fortschritt wird auf dem Gerät gespeichert; unter *Erfolge → Sicherung* kann man ihn als Datei sichern
und auf ein anderes Gerät übertragen.

## Bessere Aussprache

iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Englisch/Italienisch →
eine „Erweitert"/„Premium"-Stimme laden. Die App nimmt automatisch die beste verfügbare Stimme.

## Updates

Die App prüft beim Start und jedes Mal, wenn sie wieder geöffnet wird, die Datei `version.json`.
Ist dort eine neue Versionsnummer eingetragen, lädt sie sich automatisch neu – aber nie mitten in
einer Übung, sondern erst danach. **Bei jeder Veröffentlichung `version.json` hochzählen.**
