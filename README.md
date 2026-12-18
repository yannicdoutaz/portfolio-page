# portfolio-page

Portfolioseite von Yannic Doutaz, Einzelarbeit im Modul EWEB Web Engineering (BFH, HS26).

- Live: https://yannicdoutaz.github.io/portfolio-page/
- Stack: reines HTML, CSS, JavaScript (keine Frameworks), gehostet auf GitHub Pages

## Struktur

```
index.html                 Startseite: Hero mit Bildmosaik, Über mich, Bereiche mit je einem Projekt, Im Film, Kontakt
ueber-mich.html            Über mich: Werdegang, Führungsausbildung und Fähigkeiten
projekte.html              Alle Projekte als Karten mit Filter
rechtliches.html           Impressum und Datenschutz
hauptner-coverfoto.html    Projekt: Coverfoto Herbstkatalog, Hauptner Jagd
ironman.html               Engagement: Renntag am Ironman in Thun auf einer interaktiven Karte
studyguide.html            Projekt: StudyGuide und Vorgänger Lerncockpit, in Bildern
support-cockpit.html       Projekt: Support-Cockpit mit nachgebauter Demo
leihbar.html               Projekt: LeihBar, Teamprojekt
mylearnconnect.html        Projekt: MyLearnConnect, vom Entwurf zum Figma-Prototyp
demo/support-cockpit/      Lauffähiger Nachbau des Support-Cockpits mit erfundenen Daten
galerie.html               Fotogalerie
werkstatt.html             So entsteht diese Seite: Commits und Diagramm live aus der GitHub-API
css/style.css              Design-Tokens, Layout
js/main.js                 Menü auf dem Handy (alle Seiten) und Reiter «Bereiche» (Startseite)
js/projekte.js             Projektkarten, Filter und «Als Nächstes» aus data/projekte.json
js/dom.js                  Gemeinsamer Helfer: Elemente mit Klasse und Text erzeugen, ohne innerHTML
js/formular.js             Kontaktformular: Prüfung mit Meldung beim Feld, Versand per E-Mail-Programm
js/github.js               «Aus der Werkstatt»: Commits, Sprachen und Zahlen live aus der GitHub-API, mit Zwischenspeicher
js/diagramm.js             Diagramm «Wann die Seite entsteht» mit D3: Commits nach Wochentag und Tageszeit
js/galerie.js              Galerie aus data/fotos.json mit Filter
js/grossansicht.js         Grossansicht als Popup mit PhotoSwipe, genutzt von Galerie und Projektseiten
js/projektbilder.js        Startet die Grossansicht auf den Projektseiten
js/ironman.js              Karte, Zeitregler und Höhenprofil aus data/ironman.json, mit Leaflet
js/prototyp.js             Vergleich Entwurf und Design, Figma-Prototyp erst auf Klick
data/ironman.json          Vereinfachte Radstrecke mit Kilometern, Abschnitten und Höhen
data/projekte.json         Projektdaten (Titel, Kategorie, Text, Tags, Link, Status)
data/fotos.json            Fotoliste für die Galerie, erzeugt von tools/bilder.py
assets/img/                web-optimierte Bilder: Porträt, Logo, Fotos (fotos/, mit Wasserzeichen), Einsatzbilder (ironman/)
assets/video/              Videos ohne Tonspur (MP4 und WebM) mit Posterbild
assets/vendor/photoswipe/  PhotoSwipe 5.4.4 (MIT) für die Grossansicht, selbst gehostet
assets/vendor/leaflet/     Leaflet 1.9.4 (BSD-2-Clause) für die Karte, selbst gehostet
assets/vendor/d3/          D3 7.9.0 (ISC) für das Diagramm, selbst gehostet
.github/workflows/         Automatische Prüfung: HTML und Abläufe bei jedem Push, Live-Seite nach jedem Deployment
tests/                     Tests der Abläufe mit Playwright (Filter, Reiter, Formular, Menü, Breite)
docs/design/               Design-Prozess in Figma und Design-Entscheide
tools/                     Bild-Skript, Video-Skript und Git-Hook
```

Die Originale liegen in `Webseite - Bilder/` (Fotos) und `Videos/` (Filme) und sind per
`.gitignore` von der Versionierung ausgeschlossen. Ins Repo kommen nur Exporte für das Web.
Pro Kategorie liegen die Web-Auswahl oben und die Rohdateien in `originale/`, Material von
Kunden (PDFs, Screenshots) in `auftraege/material/`.

## Fotos aufbereiten

`tools/bilder.py` macht aus den Lightroom-Exporten in `Webseite - Bilder/<kategorie>/`
(`natur`, `auftraege`, `sport`, `making-of`; andere Ordner lässt es liegen)
Web-Fotos in `assets/img/fotos/`: vier Breiten (640 bis 2560 px) als WebP für `srcset`,
Wasserzeichen unten rechts, Urheber und Copyright in den Metadaten, ohne GPS-Daten.
Die Liste für die Galerie steht danach in `data/fotos.json`.

```
python3 tools/bilder.py            neue und geänderte Fotos verarbeiten
python3 tools/bilder.py --pruefen  prüfen, ob alle Web-Fotos die Urheber-Metadaten tragen
```

Ein Export ohne Urheber und Copyright in den Metadaten wird abgelehnt. Braucht Pillow
und exiftool. Den ganzen Ablauf für Fotos, fremde Bilder und PDFs als Diagramm zeigt
[docs/prozess/bilder-und-dateien.md](docs/prozess/bilder-und-dateien.md), Urheber und
offene Freigaben stehen in [docs/bildrechte.md](docs/bildrechte.md).

## Video aufbereiten

`tools/video.sh` macht aus einem Original eine Web-Fassung in `assets/video/`: H.264 (MP4)
und VP9 (WebM) in 1280 px Breite, dazu ein Posterbild als WebP. Die Tonspur wird dabei
entfernt (`ffmpeg -an`), `muted` im HTML würde sie nur stummschalten. Am Schluss prüft das
Skript mit `ffprobe`, dass keine Tonspur übrig ist. Braucht ffmpeg und cwebp.

```
tools/video.sh "Videos/natur/Hobbyvideo Jagd und Wildtierfotografie.mp4" jagd-und-wildtiere 128
```

Damit kein Foto vergessen geht, startet ein Git-Hook das Skript vor jedem Commit. Sind
dabei neue Web-Fotos entstanden, hält der Hook den Commit an, bis sie hinzugefügt sind.
Einmal pro Gerät aktivieren: `git config core.hooksPath tools/git-hooks`.

Kundengalerien in voller Auflösung laufen bewusst nicht über diese Seite, weil GitHub
Pages alles öffentlich ausliefert. Begründung und Weg:
[Entscheid 004](docs/design/entscheide/004-kundengalerien-ausserhalb.md).

## Lokal starten

In VS Code mit «Live Server» oder im Projektordner `python3 -m http.server 8080`
und dann `http://localhost:8080` öffnen. Per Doppelklick (`file://`) blockiert der
Browser das Laden von `data/projekte.json`, dann zeigt `projekte.html` die statischen
Karten aus dem HTML, ohne Filter.

HTML vor dem Commit prüfen (gleiche Regeln wie die GitHub Action, `.htmlvalidate.json`):
`npx html-validate *.html`

## Tests

Wenige Tests, die echte Abläufe im Browser absichern, statt einzelne Funktionen zu prüfen
([tests/ablaeufe.spec.js](tests/ablaeufe.spec.js)): Projektfilter, Reiter mit Pfeiltasten,
Fehlermeldungen im Kontaktformular, Menü am Handy, Werkstatt ohne Antwort von GitHub. Dazu
für jede Seite: kein seitliches Scrollen bei 320 px und keine Fehler in der Konsole.
Playwright läuft mit Chromium am Desktop und als emuliertes Handy, lokal und bei jedem Push.

```
npm install                       einmalig
npx playwright install chromium   einmalig, lädt den Browser
npm test
```

npm braucht es nur für die Tests, die Seite selbst kommt ohne Build aus.

## Stand

Die Startseite ist im Stil «Moos bei Nacht» gestaltet
([Design-Entscheid 003](docs/design/entscheide/003-visuelle-welt-moos-bei-nacht.md)),
responsiv und mit Menü für das Handy. Galerie, Kontaktformular und die Seite «So entsteht
diese Seite» sind fertig, ebenso die sechs Projektseiten. Offene Punkte stehen in den
[Issues](https://github.com/yannicdoutaz/portfolio-page/issues).

Schriften: Anton und Familjen Grotesk (SIL Open Font License), selbst gehostet unter
`assets/fonts/` mit den Lizenztexten. Die Seite fragt keine Schriften bei Google an.

## Kriterien mit Belegen

Wo im Code die Bewertungskriterien des Moduls umgesetzt sind. Die Links zeigen auf die
Stelle im Code.

**Erreichbarkeit:** https://yannicdoutaz.github.io/portfolio-page/ über GitHub Pages. Nach
jedem Deployment prüft [.github/workflows/pruefen.yml](.github/workflows/pruefen.yml), ob
die Live-Seite antwortet.

**Responsivität**
- Zwei Umbrüche für Tablet und Handy: [css/style.css#L2057](css/style.css#L2057) und
  [#L2105](css/style.css#L2105), Menü-Knopf fürs Handy in [js/main.js](js/main.js).
- Raster, die sich selbst anpassen, ohne Media Query: Projektkarten
  [css/style.css#L863](css/style.css#L863), Galerie in Spalten
  [#L1990](css/style.css#L1990).
- Schriftgrössen und Abstände wachsen mit der Fensterbreite (`clamp()`,
  [css/style.css#L71](css/style.css#L71)).
- Bilder in mehreren Breiten mit `srcset`, der Browser lädt die passende Grösse
  ([js/galerie.js](js/galerie.js), Dateien aus [tools/bilder.py](tools/bilder.py)).
- Geprüft bei elf Breiten von 320 bis 1920 px: kein horizontales Scrollen. Bei 320 px
  prüft das zusätzlich ein Test für jede Seite ([tests/ablaeufe.spec.js](tests/ablaeufe.spec.js)).

**Codequalität und Komplexität**
- Trennung von HTML, CSS und JavaScript, ein Modul pro Aufgabe in [js/](js/), Design-Tokens
  als CSS-Variablen ([css/style.css#L49](css/style.css#L49)).
- Dynamische Inhalte: Projekte und Filter aus JSON
  ([js/projekte.js#L16](js/projekte.js#L16)), sicher mit `textContent` statt `innerHTML`
  ([js/dom.js](js/dom.js)).
- Formularvalidierung mit Meldung beim Feld und Fokus auf den ersten Fehler
  ([js/formular.js#L8](js/formular.js#L8), [#L90](js/formular.js#L90)).
- API-Integration mit Datenkombination: Repository, Sprachen und Commits aus der GitHub-API
  gleichzeitig geladen ([js/github.js#L173](js/github.js#L173)).
- Caching: Antworten im `localStorage`, danach Rückfrage mit ETag; Antworten mit 304 zählen
  nicht gegen das Limit ([js/github.js#L41](js/github.js#L41)).
- Pagination: ältere Commits seitenweise über den `Link`-Header
  ([js/github.js#L81](js/github.js#L81)), Laden erst in Sichtweite
  ([#L221](js/github.js#L221)).
- Diagramm mit D3: Commits nach Wochentag und Tageszeit. Die Zeitpunkte aller Commits kommen
  seitenweise aus der GitHub-API, D3 zählt sie pro Feld (`d3.rollup`), rechnet mit Skalen in
  Pixel um und zeichnet Achsen und Kreise ([js/diagramm.js](js/diagramm.js)). Bei neuer
  Breite zeichnet es neu.
- Third-Party-Bibliothek: PhotoSwipe für die Grossansicht in Galerie und Projektseiten, der
  Hauptteil lädt erst beim ersten Klick
  ([js/grossansicht.js#L25](js/grossansicht.js#L25)).
- Interaktive Karte mit Leaflet: Ein Regler steht für den Renntag, aus seinem Wert berechnet
  eine Funktion Schilder, Feld und Besenwagen ([js/ironman.js](js/ironman.js), `zustand()`).
  Dazu Kartenbilder von swisstopo und ein selbst gezeichnetes Höhenprofil als SVG.
- Support-Cockpit als Nachbau mit erfundenen Daten: Jede Änderung rechnet Dringlichkeit,
  Reihenfolge und Auslastung neu ([demo/support-cockpit/app.js](demo/support-cockpit/app.js)).
- Bild-Skript in Python: Wasserzeichen, Urheber-Metadaten, Manifest für die Galerie
  ([tools/bilder.py#L77](tools/bilder.py#L77), [#L116](tools/bilder.py#L116)).
- Sicherheit: Jede Seite trägt eine Content-Security-Policy als `<meta>`. Skripte laufen nur
  von dieser Seite und von GoatCounter, Daten kommen nur von der GitHub-API, Kartenbilder
  von swisstopo. Es gibt kein Inline-Skript und kein Inline-Style, Text aus Daten wird nie
  als HTML eingesetzt ([js/dom.js](js/dom.js)). Ein Test meldet jeden Verstoss gegen die Policy.
- Automatische HTML-Prüfung bei jedem Push ([.htmlvalidate.json](.htmlvalidate.json)).
- Tests der Abläufe mit Playwright bei jedem Push
  ([tests/ablaeufe.spec.js](tests/ablaeufe.spec.js)), siehe Abschnitt «Tests».

**Commit-History:** kleine Commits mit beschreibenden Nachrichten seit Oktober 2026,
siehe [Verlauf](https://github.com/yannicdoutaz/portfolio-page/commits/main/).
Die Seite «So entsteht diese Seite» (werkstatt.html) zeigt die letzten Commits live.

**Gestaltung und Funktionalität**
- Gestaltungssystem «Moos bei Nacht» in [DESIGN.md](DESIGN.md), Weg dahin mit Varianten in
  Figma in [docs/design/](docs/design/).
- Bedienbar mit Tastatur: Reiter mit Pfeiltasten ([js/main.js#L74](js/main.js#L74)),
  Menü mit Escape, Grossansicht mit Pfeiltasten und Escape.
- Weniger Bewegung, wenn das System es verlangt
  ([css/style.css#L391](css/style.css#L391)).

## KI-Nutzung

Im Modul EWEB ist der Einsatz von KI vorgesehen, er muss aber offengelegt werden.
Ab November 2026 arbeite ich an dieser Seite mit Claude (Anthropic, Claude Code).
Claude hilft beim Entwerfen und Prüfen von HTML, CSS und JavaScript, erklärt Code
und recherchiert Bibliotheken und APIs. Für das Redesign hat Claude Gestaltungsvarianten
in Figma entworfen und die gewählte Variante in HTML, CSS und JavaScript umgesetzt. Ich
prüfe jeden Vorschlag, bevor er ins Repo kommt.

Im Dezember 2026 hat Claude das Kontaktformular, den Abschnitt «Aus der Werkstatt», die
Galerie mit PhotoSwipe und diesen Abschnitt mit Belegen geschrieben, die Fotos ausgewählt
und aufbereitet sowie die Alt-Texte entworfen. Die Auswahl und die Texte habe ich geprüft.

Am 18. Dezember 2026 hat Claude den Werdegang, die Ironman-Seite mit Karte, die Projektseiten
und die Demo des Support-Cockpits gebaut und die Texte nach meinen Angaben und Unterlagen
entworfen. Die Beispieldaten in der Demo und auf den Bildern von StudyGuide und Lerncockpit
(Module, Karten, Fragen, Tickets, Personen) hat Claude erfunden. Am selben Tag hat Claude
die Grossansicht für die Projektseiten, die Projekte in den Bereichen der Startseite und die
Seiten `projekte.html` und `ueber-mich.html` gebaut, letztere mit Texten nach meinen Angaben
und Bewerbungsunterlagen. StudyGuide, Lerncockpit
und Support-Cockpit selbst sind ebenfalls zusammen mit Claude entstanden.

Am Abend des 18. Dezember 2026 hat Claude die ganze Seite geprüft (Breiten, Links, Konsole,
Code) und danach die Kopfzeile der Unterseiten vereinheitlicht, das Diagramm mit D3 und die
Tests mit Playwright geschrieben und den Code aufgeräumt. Die Auswahl der Massnahmen und die
Entscheide, was entfernt wird, sind von mir.

Commits, an denen Claude mitgeschrieben hat, tragen in der Nachricht eine Zeile
`KI: …` mit Angabe, wofür KI eingesetzt wurde.

## Repository-Historie
Ursprünglich auf dem privaten Account angelegt, für das Modul EWEB (BFH) auf den Studienaccount verschoben und im November 2026 zurück auf den privaten Account transferiert, damit das Projekt über das Studium hinaus weitergeführt wird. Der Commit-Verlauf ist vollständig erhalten.
