# portfolio-page

Portfolioseite von Yannic Doutaz, Einzelarbeit im Modul EWEB Web Engineering (BFH, HS26).

- Live: https://yannicdoutaz.github.io/portfolio-page/
- Stack: reines HTML, CSS, JavaScript (keine Frameworks), gehostet auf GitHub Pages

## Struktur

```
index.html                 Startseite: Hero mit Bildmosaik, Über mich, Bereiche, Im Film, Projekte, Kontakt
rechtliches.html           Impressum und Datenschutz
hauptner-coverfoto.html    Projekt: Coverfoto Herbstkatalog, Hauptner Jagd
reka-abschiedsfilm.html    Projekt: Abschiedsfilm, Reka
galerie.html               Fotogalerie
werkstatt.html             So entsteht diese Seite: Commits live aus der GitHub-API
css/style.css              Design-Tokens, Layout
js/main.js                 Projektkarten, Filter und «Als Nächstes» aus data/projekte.json
js/formular.js             Kontaktformular: Prüfung mit Meldung beim Feld, Versand per E-Mail-Programm
js/github.js               «Aus der Werkstatt»: Commits, Sprachen und Zahlen live aus der GitHub-API, mit Zwischenspeicher
js/galerie.js              Galerie aus data/fotos.json: Filter, Grossansicht mit PhotoSwipe
data/projekte.json         Projektdaten (Titel, Kategorie, Text, Tags, Link, Status)
data/fotos.json            Fotoliste für die Galerie, erzeugt von tools/bilder.py
assets/img/                web-optimierte Bilder: Porträt, Logo, Fotos (fotos/, mit Wasserzeichen)
assets/video/              Video ohne Tonspur (MP4 und WebM) mit Posterbild
assets/vendor/photoswipe/  PhotoSwipe 5.4.4 (MIT) für die Grossansicht, selbst gehostet
.github/workflows/         Automatische Prüfung: HTML bei jedem Push, Live-Seite nach jedem Deployment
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
Browser das Laden von `data/projekte.json`, dann erscheinen nur die zwei statischen
Projektkarten.

HTML vor dem Commit prüfen (gleiche Regeln wie die GitHub Action, `.htmlvalidate.json`):
`npx html-validate *.html`

## Stand

Die Startseite ist im Stil «Moos bei Nacht» gestaltet
([Design-Entscheid 003](docs/design/entscheide/003-visuelle-welt-moos-bei-nacht.md)),
responsiv und mit Menü für das Handy. Galerie, Kontaktformular und der Abschnitt «Aus der
Werkstatt» sind fertig. Offen sind die Unterseiten im neuen Stil und Bilder zu den Projekten
aus Automatisierung und Studium. Siehe die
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
- Zwei Umbrüche für Tablet und Handy: [css/style.css#L1286](css/style.css#L1286) und
  [#L1317](css/style.css#L1317), Menü-Knopf fürs Handy in [js/main.js](js/main.js).
- Raster, die sich selbst anpassen, ohne Media Query: Projektkarten
  [css/style.css#L744](css/style.css#L744), Galerie in Spalten
  [#L1225](css/style.css#L1225).
- Schriftgrössen und Abstände wachsen mit der Fensterbreite (`clamp()`,
  [css/style.css#L71](css/style.css#L71)).
- Bilder in mehreren Breiten mit `srcset`, der Browser lädt die passende Grösse
  ([js/galerie.js](js/galerie.js), Dateien aus [tools/bilder.py](tools/bilder.py)).
- Geprüft bei 320, 375, 768, 1024, 1440 und 1920 px: kein horizontales Scrollen.

**Codequalität und Komplexität**
- Trennung von HTML, CSS und JavaScript, ein Modul pro Aufgabe in [js/](js/), Design-Tokens
  als CSS-Variablen ([css/style.css#L49](css/style.css#L49)).
- Dynamische Inhalte: Projekte und Filter aus JSON
  ([js/main.js#L99](js/main.js#L99)), sicher mit `textContent` statt `innerHTML`
  ([#L129](js/main.js#L129)).
- Formularvalidierung mit Meldung beim Feld und Fokus auf den ersten Fehler
  ([js/formular.js#L8](js/formular.js#L8), [#L90](js/formular.js#L90)).
- API-Integration mit Datenkombination: Repository, Sprachen und Commits aus der GitHub-API
  gleichzeitig geladen ([js/github.js#L165](js/github.js#L165)).
- Caching: Antworten im `localStorage`, danach Rückfrage mit ETag; Antworten mit 304 zählen
  nicht gegen das Limit ([js/github.js#L36](js/github.js#L36)).
- Pagination: ältere Commits seitenweise über den `Link`-Header
  ([js/github.js#L76](js/github.js#L76)), Laden erst in Sichtweite
  ([#L208](js/github.js#L208)).
- Third-Party-Bibliothek: PhotoSwipe für die Grossansicht, der Hauptteil lädt erst beim
  ersten Klick ([js/galerie.js#L84](js/galerie.js#L84)).
- Bild-Skript in Python: Wasserzeichen, Urheber-Metadaten, Manifest für die Galerie
  ([tools/bilder.py#L77](tools/bilder.py#L77), [#L116](tools/bilder.py#L116)).
- Automatische HTML-Prüfung bei jedem Push ([.htmlvalidate.json](.htmlvalidate.json)).

**Commit-History:** kleine Commits mit beschreibenden Nachrichten seit Oktober 2026,
siehe [Verlauf](https://github.com/yannicdoutaz/portfolio-page/commits/main/). Die
Die Seite «So entsteht diese Seite» (werkstatt.html) zeigt die letzten Commits live.

**Gestaltung und Funktionalität**
- Gestaltungssystem «Moos bei Nacht» in [DESIGN.md](DESIGN.md), Weg dahin mit Varianten in
  Figma in [docs/design/](docs/design/).
- Bedienbar mit Tastatur: Reiter mit Pfeiltasten ([js/main.js#L56](js/main.js#L56)),
  Menü mit Escape, Grossansicht mit Pfeiltasten und Escape.
- Weniger Bewegung, wenn das System es verlangt
  ([css/style.css#L406](css/style.css#L406)).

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

Commits, an denen Claude mitgeschrieben hat, tragen in der Nachricht eine Zeile
`KI: …` mit Angabe, wofür KI eingesetzt wurde.

## Repository-Historie
Ursprünglich auf dem privaten Account angelegt, für das Modul EWEB (BFH) auf den Studienaccount verschoben und im November 2026 zurück auf den privaten Account transferiert, damit das Projekt über das Studium hinaus weitergeführt wird. Der Commit-Verlauf ist vollständig erhalten.
