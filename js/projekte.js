// Projekte aus data/projekte.json: Karten mit Filter (projekte.html) und «Als Nächstes» (Startseite).
// Jede Seite füllt nur, was sie im HTML hat. Scheitert das Laden, bleibt der Inhalt aus dem HTML stehen.

const PROJEKTE_URL = "data/projekte.json";

// Farbfeld pro Kategorie für Projekte ohne Bild
const FELD_PRO_KATEGORIE = {
    "foto-video": "feld--ocker",
    "automatisierung-ki": "feld--oliv",
    studium: "feld--moos",
    engagement: "feld--rinde",
};

async function ladeProjekte() {
    const antwort = await fetch(PROJEKTE_URL);
    if (!antwort.ok) {
        throw new Error(`Projekte konnten nicht geladen werden (${antwort.status})`);
    }
    return antwort.json();
}

function element(tag, klasse, text) {
    const el = document.createElement(tag);
    if (klasse) {
        el.className = klasse;
    }
    if (text) {
        el.textContent = text;
    }
    return el;
}

// Mit Bild: Vorschau in zwei Breiten aus assets/img/. Ohne: Farbfeld mit Kategorie.
function erstelleFeld(projekt, kategorieLabel) {
    if (!projekt.bild) {
        const feld = element("div", `feld ${FELD_PRO_KATEGORIE[projekt.kategorie] ?? ""}`);
        feld.append(element("span", "notiz", kategorieLabel));
        return feld;
    }
    const feld = element("figure", "feld");
    const bild = document.createElement("img");
    bild.src = `assets/img/${projekt.bild}-640.webp`;
    bild.srcset = `assets/img/${projekt.bild}-640.webp 640w, assets/img/${projekt.bild}-1280.webp 1280w`;
    bild.sizes = "(max-width: 47.5rem) 100vw, 33vw";
    bild.alt = projekt.bildAlt ?? "";
    bild.loading = "lazy";
    feld.append(bild);
    return feld;
}

function erstelleTags(tags) {
    const liste = element("ul", "projekt-tags");
    liste.setAttribute("aria-label", "Stichwörter");
    liste.append(...tags.map((tag) => element("li", "", tag)));
    return liste;
}

// Baut eine Karte. textContent statt innerHTML, damit Text aus der
// JSON-Datei nie als HTML ausgeführt wird.
function erstelleKarte(projekt, kategorieLabel) {
    const karte = element("article", "karte");
    karte.dataset.kategorie = projekt.kategorie;

    // Ein Link pro Karte, im Titel. Seine Klickfläche legt das CSS auch über das Bild.
    // Projekte ohne eigene Seite haben keinen Link und reagieren darum nicht auf die Maus.
    const titel = element("h3", "", projekt.link ? "" : projekt.titel);
    if (projekt.link) {
        const link = element("a", "", projekt.titel);
        link.href = projekt.link;
        titel.append(link);
    }

    karte.append(
        erstelleFeld(projekt, kategorieLabel),
        titel,
        element("p", "projekt-meta", projekt.meta),
        element("p", "karte-text", projekt.text),
        erstelleTags(projekt.tags)
    );
    return karte;
}

// ---------- Projektliste mit Filter ----------

function erstelleFilterKnopf(id, label, aktiv) {
    const knopf = element("button", "", label);
    knopf.type = "button";
    knopf.dataset.filter = id;
    // aria-pressed sagt Screenreadern, welcher Filter gerade gilt
    knopf.setAttribute("aria-pressed", String(aktiv));
    return knopf;
}

function filtere(liste, filterLeiste, id) {
    for (const karte of liste.children) {
        karte.hidden = id !== "alle" && karte.dataset.kategorie !== id;
    }
    for (const knopf of filterLeiste.children) {
        knopf.setAttribute("aria-pressed", String(knopf.dataset.filter === id));
    }
}

function zeigeFertige(projekte, kategorien, labels) {
    const liste = document.getElementById("projekt-liste");
    const filterLeiste = document.getElementById("projekt-filter");
    if (!liste || !filterLeiste) {
        return;
    }
    liste.replaceChildren(...projekte.map((p) => erstelleKarte(p, labels.get(p.kategorie))));

    filterLeiste.replaceChildren(
        erstelleFilterKnopf("alle", `Alle ${projekte.length}`, true),
        ...kategorien.map((k) => erstelleFilterKnopf(k.id, k.label, false))
    );
    filterLeiste.hidden = false;

    // Ein Listener für alle Knöpfe (Event Delegation)
    filterLeiste.addEventListener("click", (ereignis) => {
        const knopf = ereignis.target.closest("button[data-filter]");
        if (knopf) {
            filtere(liste, filterLeiste, knopf.dataset.filter);
        }
    });
}

// ---------- Als Nächstes ----------

// Gibt es geplante Projekte, ersetzen ihre Karten den Aufruf «Sei das nächste Projekt».
// Gibt es keine, bleibt der Aufruf aus dem HTML stehen.
function zeigeGeplante(projekte, labels) {
    const liste = document.getElementById("geplant-liste");
    const aufruf = document.getElementById("geplant-aufruf");
    if (!liste || !aufruf || projekte.length === 0) {
        return;
    }
    liste.replaceChildren(...projekte.map((p) => erstelleKarte(p, labels.get(p.kategorie))));
    liste.hidden = false;
    aufruf.hidden = true;
}

async function zeigeProjekte() {
    let daten;
    try {
        daten = await ladeProjekte();
    } catch (fehler) {
        console.warn(fehler);
        return;
    }
    const labels = new Map(daten.kategorien.map((k) => [k.id, k.label]));
    zeigeFertige(daten.projekte.filter((p) => p.status !== "geplant"), daten.kategorien, labels);
    zeigeGeplante(daten.projekte.filter((p) => p.status === "geplant"), labels);
}

zeigeProjekte();
