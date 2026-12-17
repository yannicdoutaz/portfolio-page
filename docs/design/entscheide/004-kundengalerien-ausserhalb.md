# 004 Kundengalerien ausserhalb der Portfolioseite

- Datum: 2026-12-02
- Status: entschieden

## Ausgangslage

Nach einem Shooting oder einem Anlass sollen Kundinnen, Kunden oder Familie ihre Fotos in
voller Auflösung ansehen und als Ganzes herunterladen können. Geteilte Alben in iCloud
Fotos verkleinern die Bilder. Eine WordPress-Seite könnte dafür ein Galerie-Plugin mit
Passwortschutz nutzen.

Diese Seite läuft auf GitHub Pages. GitHub Pages liefert nur statische Dateien aus, ohne
Servercode und ohne Login. Alles im Repository ist öffentlich, und ein Repository sollte
1 GB nicht überschreiten. Ein Passwort, das nur im JavaScript geprüft wird, versteckt
Bilder, schützt sie aber nicht: Wer die Adresse kennt, lädt die Datei trotzdem.

## Varianten

- A: Galerien im Repository mit Passwortabfrage in JavaScript. Kein echter Schutz,
  Originale wären öffentlich und sprengen die Grösse des Repositorys.
- B: Kundengalerie-Dienst (z. B. Pixieset, Pic-Time, ShootProof). Volle Auflösung,
  Download als ZIP, Passwort, Ablaufdatum. Pixieset hat eine Gratisstufe.
- C: Eigenes NAS (Synology Photos) mit Freigabelink. Volle Auflösung und ZIP-Download,
  Daten bleiben zu Hause, abhängig von Heimnetz und Stromversorgung.
- D: Ordner in iCloud Drive teilen statt eines Albums in iCloud Fotos. Liefert die
  Originale, aber ohne Galerie-Ansicht.

## Entscheid

A scheidet aus, weil es Schutz nur vortäuscht. Für Aufträge gilt B, für private Anlässe
C oder D. Die Portfolioseite zeigt nur ausgewählte, verkleinerte Bilder mit Wasserzeichen
(`tools/bilder.py`) und verlinkt auf die Galerie, wenn ein Kunde zustimmt.

## Folgen für den Code

- Keine Originale und keine Kundengalerien im Repository.
- Ein geschützter Bereich auf der Seite wäre nur mit einem externen Dienst möglich, der
  Login und Dateirechte auf dem Server prüft (z. B. Supabase). Das ist ein eigener
  Entscheid, falls er später nötig wird.
