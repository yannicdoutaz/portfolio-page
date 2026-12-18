---
name: Yannic Doutaz · Technik und Gestaltung
description: Persönliche Portfolioseite im Stil «Moos bei Nacht», ein ruhiger Bildband auf dunklem Moosgrund mit Gold als einziger Signalfarbe.
colors:
  farbe-gold: "#d8b04c"
  farbe-auf-gold: "#1b2117"
  farbe-grund: "#1b2117"
  farbe-flaeche: "#262d21"
  farbe-tief: "#141911"
  farbe-text: "#ece5d2"
  farbe-text-leise: "#b3b09a"
  farbe-linie: "#3c4535"
  ton-oliv: "#56633a"
  ton-rinde: "#7a5b3a"
  ton-moos: "#3b4a2c"
  ton-ocker: "#b08a3e"
  ton-tief: "#2f3a27"
typography:
  titel-xxl:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(3.5rem, 7.8vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.01em"
  titel-xl:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  titel-l:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  titel-m:
    fontFamily: "Anton, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.125rem)"
    fontWeight: 400
    lineHeight: 1.12
  text-l:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  text-m:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  text-s:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  bedienung:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
  notiz:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
  laufband:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.14em"
rounded:
  radius: "22px"
  radius-pille: "999px"
  formularfeld: "14px"
spacing:
  abstand-xs: "0.5rem"
  abstand-s: "1rem"
  abstand-m: "1.5rem"
  abstand-l: "3rem"
  abstand-xl: "clamp(4.5rem, 9vw, 7.5rem)"
  rand: "clamp(1.25rem, 3.4vw, 3rem)"
components:
  knopf:
    backgroundColor: "{colors.farbe-text}"
    textColor: "{colors.farbe-grund}"
    rounded: "{rounded.radius-pille}"
    padding: "0.375rem 0.375rem 0.375rem 1.25rem"
  knopf-hover:
    backgroundColor: "{colors.farbe-gold}"
    textColor: "{colors.farbe-grund}"
  knopf-gold:
    backgroundColor: "{colors.farbe-gold}"
    textColor: "{colors.farbe-auf-gold}"
    rounded: "{rounded.radius-pille}"
    padding: "0.375rem 0.375rem 0.375rem 1.25rem"
  knopf-gold-hover:
    backgroundColor: "{colors.farbe-text}"
    textColor: "{colors.farbe-auf-gold}"
  knopf-rahmen:
    backgroundColor: "transparent"
    textColor: "{colors.farbe-text}"
    rounded: "{rounded.radius-pille}"
    padding: "0.8rem 1.4rem"
  knopf-rahmen-hover:
    backgroundColor: "{colors.farbe-gold}"
    textColor: "{colors.farbe-grund}"
  pille:
    backgroundColor: "{colors.farbe-gold}"
    textColor: "{colors.farbe-auf-gold}"
    rounded: "{rounded.radius-pille}"
    width: "5.25rem"
    height: "2.9rem"
  navpille:
    backgroundColor: "{colors.farbe-flaeche}"
    textColor: "{colors.farbe-text}"
    rounded: "{rounded.radius-pille}"
    padding: "0.375rem"
  navpille-link-aktiv:
    backgroundColor: "{colors.farbe-text}"
    textColor: "{colors.farbe-grund}"
    rounded: "{rounded.radius-pille}"
    padding: "0.6rem 1.1rem"
  reiter:
    backgroundColor: "transparent"
    textColor: "{colors.farbe-text}"
    rounded: "{rounded.radius-pille}"
    padding: "0.65rem 1.1rem"
  reiter-aktiv:
    backgroundColor: "{colors.farbe-text}"
    textColor: "{colors.farbe-grund}"
    rounded: "{rounded.radius-pille}"
    padding: "0.65rem 1.1rem"
  rundknopf:
    backgroundColor: "transparent"
    textColor: "{colors.farbe-text}"
    size: "2.75rem"
  rundknopf-hover:
    backgroundColor: "{colors.farbe-gold}"
    textColor: "{colors.farbe-grund}"
  feld:
    backgroundColor: "{colors.ton-oliv}"
    textColor: "{colors.farbe-text}"
    rounded: "{rounded.radius}"
  formularfeld:
    backgroundColor: "{colors.farbe-flaeche}"
    textColor: "{colors.farbe-text}"
    rounded: "{rounded.formularfeld}"
    padding: "0.9rem 1.1rem"
---

# Design System: Yannic Doutaz · Technik und Gestaltung

## Overview

**Creative North Star: "Der Bildband bei Nacht"**

Die Seite ist ein ruhiger Bildband, aufgeschlagen auf dunklem Moosgrund. Grosse, schmale Versalien setzen Name und Abschnitte, darunter liegen Bilder in weich gerundeten Feldern, und Gold zeigt als einziges Signal, wo man klicken kann. Der dunkle Grund ist kein Effekt, sondern die Bühne: Porträt und Fotos sollen darauf leuchten.

Die Dichte ist gering. Abschnitte haben grosse Abstände nach oben, Fliesstext steht in schmalen Spalten in einem gedämpften Haferton, und die Hierarchie entsteht fast nur über Grösse und Schrift, nicht über Farbe. Bewegung gibt es genau einmal: das Laufband, das langsam durchzieht und bei reduzierter Bewegung stillsteht.

Abgelehnt sind die laute Agentur-Startseite mit Neonakzent und die kantige Plakatfassung aus Runde 1 (Rückmeldung «nicht zu eckig»). Grundlage ist Design-Entscheid 003 (`docs/design/entscheide/003-visuelle-welt-moos-bei-nacht.md`).

**Key Characteristics:**
- Dunkler, grünstichiger Grund in drei Stufen (Grund, Fläche, Tief), keine reinen Grautöne.
- Gold als einzige Signalfarbe für Aktionen, Fokus und Akzente.
- Anton in Versalien für Titel, Familjen Grotesk für alles Lesbare.
- Pillen für alles Bedienbare, 22px-Rundung für alles Bildhafte.
- Flach: keine Schatten, Tiefe nur über Tonwerte.
- Das Laufband mit dem D-Logo als Trenner ist die Signatur.

## Colors

Eine dunkle Moospalette mit einem warmen Haferweiss als Text, einem einzigen goldenen Signal und fünf Erdtönen, die nur in Bildfeldern vorkommen.

### Primary
- **Laternengold** (`--farbe-gold`): Die einzige Signalfarbe. Füllung der Pille im Hero, des Gold-Knopfs und des Laufbands im Schluss; Hover-Zustand aller Knöpfe; Fokusring, Textauswahl, Linkunterstreichung, Eingabecursor; die beiden Viertelbögen am Porträt; Rahmen des Formular-Hinweises.
- **Text auf Gold** (`--farbe-auf-gold`): Moos-Schwarz für Schrift und Symbole auf Goldflächen.

### Neutral
- **Moos-Schwarz** (`--farbe-grund`): Seitengrund und dunkle Schrift auf hellen Knöpfen.
- **Moosfläche** (`--farbe-flaeche`): Eine Stufe heller. Navigationspille, Formularfelder, Navigationslinks der Unterseiten und der riesige Name im Fuss.
- **Waldboden** (`--farbe-tief`): Eine Stufe dunkler. Nur der Schlussbereich mit Kontakt und Fuss.
- **Haferweiss** (`--farbe-text`): Titel, Fliesstext erster Ordnung, Füllung der Standardknöpfe und aktiver Reiter.
- **Flechtengrau** (`--farbe-text-leise`): Fliesstext zweiter Ordnung, Rolle, Laufband, Fuss.
- **Moosrinne** (`--farbe-linie`): Haarlinien (1px) und Knopfrahmen (1.5px): Laufband-Kanten, Listen, Faktenblock, Rahmen von Reitern, Filtern und Feldern.

### Bildfeld-Töne
- **Olive** (`--ton-oliv`), **Rinde** (`--ton-rinde`), **Moos** (`--ton-moos`), **Ocker** (`--ton-ocker`), **Tiefmoos** (`--ton-tief`): Hintergründe der Bildfelder, solange echte Bilder fehlen, und Grundfarbe hinter geladenen Bildern. Auf Ocker steht die Notiz in Moos-Schwarz, auf allen anderen in Haferweiss.

### Named Rules
**The Ein-Gold Rule.** Gold ist die einzige Signalfarbe. Es markiert Aktionen, Fokus und die Bögen am Porträt, nie Fliesstext und nie Dekoration ohne Bezug zu einer Handlung oder zum Porträt.

**The Erdton Rule.** Olive, Rinde, Moos, Ocker und Tiefmoos erscheinen nur als Bildfelder. Sie werden nie für Text, Knöpfe, Linien oder Flächen der Benutzeroberfläche verwendet.

## Typography

**Display Font:** Anton (mit Arial Narrow, sans-serif)
**Body Font:** Familjen Grotesk (mit system-ui, sans-serif), Schnitte 400, 600 und 700

**Character:** Anton ist schmal, hoch und laut und nimmt die Wortmarke auf; es steht immer in Versalien und immer gross. Familjen Grotesk ist eine ruhige, leicht eigenwillige Grotesk, die alles trägt, was gelesen und bedient wird.

### Hierarchy
- **Titel XXL** (Anton 400, `--titel-xxl`, Zeilenhöhe 0.92): Nur der Name im Hero, zweizeilig.
- **Titel XL** (Anton 400, `--titel-xl`, 0.95 bis 1.02): Abschnittstitel (h2), die Aussage «Technik und Gestaltung», Titel im Schluss, h1 der Unterseiten.
- **Titel L** (Anton 400, `--titel-l`, 0.95): Titel der Bereiche (h3).
- **Titel M** (Anton 400, `--titel-m`, 1.12): Einstiegssatz bei «Über mich», höchstens 22ch breit; h2 der Unterseiten.
- **Text L** (Familjen Grotesk 700, `--text-l`, 1.3): Titel der Projektkarten, in normaler Schreibweise.
- **Text M** (Familjen Grotesk 400, `--text-m`, 1.6): Fliesstext, höchstens 65ch (`--breite-text`).
- **Text S** (Familjen Grotesk 400, `--text-s`): Meta-Zeilen, Formular-Labels (600), Formular-Hinweis. Daneben ist 0.8125rem für Tags, Faktenbegriffe, Datenschutz und Fuss gebräuchlich, ohne eigene Variable.
- **Bedienung** (Familjen Grotesk, 0.9375rem): Knöpfe (600), Navigationslinks, Reiter, Filter und Kurztext der Projektkarten (400). Wie die beiden folgenden Stufen ohne eigene Variable im CSS.
- **Notiz** (Familjen Grotesk, 0.75rem): Notizen in Bildfeldern.
- **Laufband** (Familjen Grotesk 400, 0.8125rem, Laufweite 0.14em, Versalien): Nur die Begriffe im Laufband.

### Named Rules
**The Versal-Titel Rule.** Anton steht immer in Versalien, mit Laufweite 0.01em und enger Zeilenhöhe. Familjen Grotesk steht nie in Anton-Grössen, Anton nie in Fliesstext.

**The Karten-Ausnahme Rule.** Nur Kartentitel, die Stationen im Werdegang und die Gruppen der Fähigkeiten stehen als Überschriften in Familjen Grotesk: Sie folgen dicht aufeinander, dort wären Anton-Versalien zu laut.

## Layout

Der Inhalt läuft fast randlos über die volle Breite, eingerückt nur um den fliessenden Seitenrand `--rand`. Abschnitte beginnen mit `--abstand-xl` Luft und einem Kopf, der Titel links und eine Aktion rechts an die gleiche Grundlinie setzt. Text bleibt in Spalten von 30rem bis 65ch, Bilder und Felder dürfen breit werden.

- **Hero:** zweispaltig, links Name und Rolle, rechts die rechtsbündige Aussage; unten bündig.
- **Mosaik:** Raster aus vier ungleichen Spalten (1 : 1 : 1.12 : 1.4) und drei festen Zeilen, Abstand 1rem, das Porträt als hohes Feld in der dritten Spalte. Auf dem Tablet drei Spalten, auf dem Handy zwei; überzählige Felder fallen weg.
- **Über mich und Bereiche:** zwei Spalten (Bild und Text), auf dem Tablet einspaltig.
- **Projekte (`projekte.html`):** automatisch gefülltes Raster mit Spalten ab 22rem, Abstand 2.75rem vertikal und 1.5rem horizontal.
- **Schluss:** zweispaltig (Text, Formular), darunter der riesige Name und der Fuss.
- **Umbrüche:** Tablet unter 64rem, Handy unter 47.5rem. Auf dem Handy klappt die Navigation hinter einen Menü-Knopf; ohne JavaScript bleibt sie offen.
- **Abstände:** Skala `--abstand-xs` bis `--abstand-xl` (0.5rem, 1rem, 1.5rem, 3rem, fliessend 4.5 bis 7.5rem).

## Elevation & Depth

Das System ist flach. Es gibt keine Schatten; Tiefe entsteht nur über die drei Moosstufen: Fläche liegt eine Stufe über dem Grund, der Schluss eine Stufe darunter. Haarlinien in `--farbe-linie` trennen, wo Tonwerte nicht reichen.

### Named Rules
**The Kein-Schatten Rule.** Keine Schlagschatten, kein Glühen, keine Unschärfe. Was hervortreten soll, bekommt einen helleren Ton oder Gold. (Der Inset-Schatten an automatisch ausgefüllten Feldern ist ein Browser-Workaround, keine Gestaltung.)

## Shapes

Zwei Formen tragen die Welt: die Pille (`--radius-pille`) für alles Bedienbare und die weiche Ecke (`--radius`) für alles Bildhafte. Runde Einzelknöpfe und der Kreis im Knopf sind volle Kreise. Formularfelder und der Formular-Hinweis liegen mit 14px dazwischen; dieser Wert ist in `css/style.css` noch fest eingetragen, nicht als Variable. Auf dem Handy wird die geöffnete Navigationspille zur Fläche mit `--radius`.

Am Porträt sitzen zwei goldene Viertelbögen (4px Linie, 9.5rem, auf dem Handy 6rem), einer oben links, einer unten rechts. Linien und Laufband-Kanten bleiben gerade Haarlinien.

### Named Rules
**The Pille-oder-Bild Rule.** Bedienbares ist eine Pille oder ein Kreis, Bildhaftes hat 22px-Ecken. Schildchen haben 8px-Ecken und sind nicht bedienbar. Spitze Ecken an Knöpfen, Feldern oder Bildern gibt es nicht.

## Components

### Buttons
Weich, voll und mit einem kleinen Kreis am Ende, der den gezeichneten Pfeil trägt.
- **Shape:** Pille (`--radius-pille`), Kreis 2.375rem.
- **Standard:** Haferweisse Füllung, Moos-Schwarz als Schrift, Familjen Grotesk 600 bei 0.9375rem; der Kreis ist moos-schwarz mit haferweissem Pfeil.
- **Hover / Focus:** Füllung wechselt zu Gold (`background-color 0.2s ease-out`). Fokus überall als 2px-Goldrahmen mit 3px Abstand.
- **Gold:** Goldene Füllung, auf Hover Haferweiss. Für die eine Hauptaktion im Schluss (E-Mail).
- **Rahmen:** Transparent mit 1.5px Linie, ohne Kreis; auf Hover goldgefüllt. Für Nebenaktionen in Abschnittsköpfen.
- **Rundknopf:** 2.75rem-Kreis mit Linie, Pfeil links oder rechts; auf Hover goldgefüllt. Blättert durch die Bereiche.
- **Pille im Hero:** Goldene Pille (5.25 × 2.9rem) mit Pfeil, eingebettet in die Aussage «Technik».

### Chips
- **Style:** Reiter («Bereiche») und Filter («Projekte») teilen dieselbe Form: transparente Pille mit 1.5px Linie, 0.9375rem.
- **State:** Hover färbt die Linie golden. Gewählt (`aria-selected` bzw. `aria-pressed`) ist haferweiss gefüllt mit Moos-Schwarz als Schrift.

### Cards / Containers
- **Projektkarte:** kein Rahmen und keine Fläche; ein Bildfeld im Format 4:3, darunter Titel in Text L, Meta-Zeile in Haferweiss (600), Kurztext in Flechtengrau und Stichwörter als Schildchen. Hat das Projekt eine eigene Seite, ist der Titel golden unterstrichen und das Bild gehört zur Klickfläche; beim Überfahren wächst das Bild leicht. Ohne eigene Seite bleiben Titel und Bild ruhig.
- **Schildchen (Stichwörter):** Moosfläche mit 1px-Linie, 8px-Ecken, 0.8125rem in 600. Keine Pille, weil man sie nicht anklicken kann.
- **Projektvorschau in den Bereichen:** Bildfeld in der Höhe der Textspalte, darunter Titel und Meta-Zeile, Verhalten wie bei der Projektkarte. Bildschirmfotos stehen als Fenster auf einem Erdton, rechts und unten angeschnitten.
- **Bildfeld:** `--radius`, Erdton als Grund, Bild füllt per `object-fit: cover`. Solange ein Bild fehlt, steht unten links eine Notiz (0.75rem) wie «Bild folgt · Wildtiere». Diese Felder sind Platzhalter, bis echte Fotos vorliegen.
- **Bildrahmen mit Bögen:** Porträt im Format 4:5 mit `--radius`, umrahmt von den zwei goldenen Viertelbögen.

### Inputs / Fields
- **Style:** Moosfläche als Grund, 1.5px Linie, 14px-Ecken, Innenabstand 0.9rem 1.1rem; Label darüber in Text S 600. Eingabecursor in Gold.
- **Focus:** Linie wird golden, kein zusätzlicher Rahmen.
- **Disabled:** Das ganze Feldset auf 55% Deckkraft, Knopf mit `not-allowed`. Darüber ein Hinweis mit Goldlinie und 14px-Ecken. Dieser Zustand ist vorläufig, bis der Versand steht (siehe unten).

### Navigation
- **Desktop:** Logo und Name links, in der Mitte eine Pille in Moosfläche mit Links (0.9375rem), rechts der Kontakt-Knopf. Aktiver und gehoverter Link sind haferweiss gefüllt.
- **Handy:** Menü-Knopf als haferweisse Pille; die Navigation öffnet sich als volle Fläche mit `--radius`, Links in Text L, Kontakt als zusätzlicher Eintrag. Escape und Linkklick schliessen.

### Laufband (Signatur)
Ein Band zwischen zwei Haarlinien, in dem die Begriffe (Fotografie, Video und Schnitt, Support-Prozesse, Automatisierung, KI-Werkzeuge, Web, Shooting-Planung) in Laufband-Schrift durchziehen, getrennt vom D-Logo. Der Inhalt steht zweimal hintereinander und verschiebt sich in 60s linear um die Hälfte, damit die Schleife nahtlos ist. Es ist für Screenreader verborgen.
- **Unter dem Hero:** Flechtengrau auf Grund, Logo in Haferweiss.
- **Im Schluss:** Goldfläche ohne Linien, Schrift und Logo in Moos-Schwarz.
- **Reduzierte Bewegung:** Bei `prefers-reduced-motion: reduce` steht das Band still; auch das weiche Scrollen ist dann aus.

### D-Logo
Das Logo ist eine Maske und nimmt die aktuelle Schriftfarbe an. Es steht in der Kopfzeile (1.75rem), als Trenner im Laufband (0.85rem) und als Aufzählungszeichen in den Listen der Bereiche (0.75rem).

### Riesiger Name
Der Nachname in Anton über die ganze Breite (bis 20.5rem), in Moosfläche auf Waldboden, also fast unsichtbar. Rein dekorativ und für Screenreader verborgen.

## Do's and Don'ts

### Do:
- **Do** Gold (`--farbe-gold`) nur für Aktionen, Fokus, Auswahl und die Bögen am Porträt einsetzen.
- **Do** Titel in Anton und Versalien setzen, alles Lesbare und Bedienbare in Familjen Grotesk.
- **Do** Bedienbares als Pille (`--radius-pille`) oder Kreis formen, Bilder und Bildfelder mit `--radius` (22px).
- **Do** Tiefe über die Moosstufen Grund, Fläche und Tief zeigen.
- **Do** fehlende Bilder als Bildfeld in einem Erdton mit Notiz «Bild folgt · …» zeigen, bis das echte Foto da ist.
- **Do** jede Bewegung bei `prefers-reduced-motion: reduce` anhalten, wie beim Laufband.
- **Do** Fliesstext auf höchstens 65ch (`--breite-text`) begrenzen.

### Don't:
- **Don't** Schatten, Glühen oder Unschärfe für Tiefe einsetzen.
- **Don't** eine zweite Signalfarbe oder einen Neonakzent einführen.
- **Don't** Erdtöne (`--ton-*`) für Text, Knöpfe, Linien oder Flächen der Benutzeroberfläche verwenden.
- **Don't** Knöpfe, Felder oder Bilder spitzwinklig gestalten; die kantige Plakatfassung ist abgelöst.
- **Don't** Anton für Fliesstext oder in Kleinbuchstaben verwenden.

## Offene Punkte

Stand des Builds vom 17.11.2026, noch nicht Teil des Systems:

- **Formular:** Das Feldset ist deaktiviert, bis der Versand über Formspree angeschlossen ist. Der gedämpfte Zustand mit Hinweis ist eine Übergangslösung, keine Regel für künftige Formulare.
- **Unterseiten:** Galerie und Projekt-Unterseiten übernehmen bisher nur Farben, Schrift und einfache Ersatzregeln für Kopfzeile, Inhalt und Fuss. Ihr eigener Aufbau im Stil folgt.
- **Bilder:** Bis auf das Porträt sind alle Bildfelder Platzhalter.
