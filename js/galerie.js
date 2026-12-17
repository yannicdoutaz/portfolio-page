// Galerie: Bilder aus data/fotos.json, Filter nach Kategorie, Grossansicht mit PhotoSwipe.
// Die Bilddateien erzeugt tools/bilder.py in mehreren Breiten. Der Browser wählt per srcset
// die kleinste Datei, die noch scharf ist; die grossen Stufen lädt nur, wer ein Bild öffnet.

import PhotoSwipeLightbox from "../assets/vendor/photoswipe/photoswipe-lightbox.esm.min.js";

const FOTOS_URL = "data/fotos.json";
const BILD_ORDNER = "assets/img/fotos/";

// Reihenfolge der Filter und lesbare Namen der Ordner aus «Webseite - Bilder/»
const KATEGORIEN = new Map([
    ["natur", "Natur und Wildtiere"],
    ["auftraege", "Aufträge"],
    ["sport", "Sport"],
    ["making-of", "Making-of"],
]);

const pfad = (foto, breite) => `${BILD_ORDNER}${foto.datei}-${breite}.webp`;
const srcset = (foto) => foto.breiten.map((b) => `${pfad(foto, b)} ${b}w`).join(", ");

function erstelleBild(foto) {
    const groesste = foto.breiten.at(-1);
    // Höhe der grössten Stufe: PhotoSwipe braucht die Masse vor dem Laden
    const hoehe = Math.round((foto.hoehe * groesste) / foto.breite);

    const link = document.createElement("a");
    link.href = pfad(foto, groesste);
    link.dataset.pswpWidth = groesste;
    link.dataset.pswpHeight = hoehe;
    link.dataset.pswpSrcset = srcset(foto);

    const bild = document.createElement("img");
    bild.src = pfad(foto, foto.breiten[0]);
    bild.srcset = srcset(foto);
    // Drei Spalten auf breiten Bildschirmen, zwei auf dem Tablet, eine auf dem Handy
    bild.sizes = "(max-width: 47.5rem) 100vw, (max-width: 64rem) 50vw, 33vw";
    bild.width = foto.breite;
    bild.height = foto.hoehe;
    bild.alt = foto.alt;
    bild.loading = "lazy";
    bild.decoding = "async";
    // Durchschnittsfarbe als Platzhalter, bis das Bild geladen ist
    bild.style.setProperty("--platzhalter", foto.farbe);

    link.append(bild);
    const eintrag = document.createElement("li");
    eintrag.dataset.kategorie = foto.kategorie;
    eintrag.append(link);
    return eintrag;
}

function erstelleFilter(leiste, kategorien, anzahl) {
    const knopf = (id, label) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.filter = id;
        b.textContent = label;
        b.setAttribute("aria-pressed", "false");
        return b;
    };
    leiste.replaceChildren(
        knopf("alle", `Alle ${anzahl}`),
        ...kategorien.map((id) => knopf(id, KATEGORIEN.get(id)))
    );
    leiste.hidden = false;
}

function filtere(galerie, leiste, zahl, id) {
    let sichtbar = 0;
    for (const eintrag of galerie.children) {
        eintrag.hidden = id !== "alle" && eintrag.dataset.kategorie !== id;
        sichtbar += eintrag.hidden ? 0 : 1;
    }
    for (const knopf of leiste.children) {
        knopf.setAttribute("aria-pressed", String(knopf.dataset.filter === id));
    }
    zahl.textContent = `${sichtbar} ${sichtbar === 1 ? "Bild" : "Bilder"}`;
    // Filter in der Adresse merken, so öffnet ein Link wie galerie.html#natur direkt gefiltert
    history.replaceState(null, "", id === "alle" ? location.pathname : `#${id}`);
}

// Grossansicht. Nur sichtbare Bilder gehören dazu, damit die Pfeile den Filter respektieren.
function initialisiereGrossansicht() {
    const lightbox = new PhotoSwipeLightbox({
        gallery: "#galerie",
        children: "li:not([hidden]) > a",
        // Der Hauptteil von PhotoSwipe (54 KB) lädt erst beim ersten Klick
        pswpModule: () => import("../assets/vendor/photoswipe/photoswipe.esm.min.js"),
        bgOpacity: 0.94,
        closeTitle: "Schliessen",
        zoomTitle: "Zoomen",
        arrowPrevTitle: "Vorheriges Bild",
        arrowNextTitle: "Nächstes Bild",
        errorMsg: "Das Bild konnte nicht geladen werden.",
        indexIndicatorSep: " von ",
    });

    // Bildbeschreibung unten einblenden, aus dem Alt-Text des Vorschaubilds
    lightbox.on("uiRegister", () => {
        lightbox.pswp.ui.registerElement({
            name: "beschreibung",
            order: 9,
            isButton: false,
            appendTo: "root",
            onInit: (feld, pswp) => {
                pswp.on("change", () => {
                    feld.textContent = pswp.currSlide.data.element?.querySelector("img")?.alt ?? "";
                });
            },
        });
    });
    lightbox.init();
}

async function zeigeGalerie() {
    const galerie = document.getElementById("galerie");
    const leiste = document.getElementById("galerie-filter");
    const zahl = document.querySelector(".galerie-zahl");
    if (!galerie || !leiste) {
        return;
    }

    let fotos;
    try {
        const antwort = await fetch(FOTOS_URL);
        if (!antwort.ok) {
            throw new Error(`Fotos konnten nicht geladen werden (${antwort.status})`);
        }
        fotos = (await antwort.json()).fotos;
    } catch (fehler) {
        console.warn(fehler);
        galerie.querySelector(".galerie-hinweis").textContent = "Die Bilder konnten gerade nicht geladen werden.";
        return;
    }

    // Natur zuerst, dann Aufträge, Sport, Making-of: Reihenfolge aus KATEGORIEN
    const rang = (foto) => [...KATEGORIEN.keys()].indexOf(foto.kategorie);
    fotos.sort((a, b) => rang(a) - rang(b));
    galerie.replaceChildren(...fotos.map(erstelleBild));

    const vorhanden = [...KATEGORIEN.keys()].filter((id) => fotos.some((f) => f.kategorie === id));
    erstelleFilter(leiste, vorhanden, fotos.length);
    leiste.addEventListener("click", (ereignis) => {
        const knopf = ereignis.target.closest("button[data-filter]");
        if (knopf) {
            filtere(galerie, leiste, zahl, knopf.dataset.filter);
        }
    });

    const start = location.hash.slice(1);
    filtere(galerie, leiste, zahl, vorhanden.includes(start) ? start : "alle");
    initialisiereGrossansicht();
}

zeigeGalerie();
