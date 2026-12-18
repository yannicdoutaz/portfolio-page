// Diagramm «Wann die Seite entsteht»: Commits nach Wochentag und Tageszeit, gezeichnet mit D3.
// D3 (assets/vendor/d3/) wird in werkstatt.html als normales Skript geladen und steht als
// globale Variable d3 bereit. Dieses Modul zeichnet nur, die Daten holt js/github.js.

const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const BLOCK = 3; // Stunden pro Feld
const RAND = { oben: 8, rechts: 12, unten: 40, links: 34 };
const ZEILE = 34; // Höhe pro Wochentag in Pixeln

// Wochentag und Stunde immer in Schweizer Zeit, egal wo die Seite geöffnet wird
const schweiz = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zurich",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
});
const TAG_INDEX = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

// Aus "2026-12-18T09:41:00Z" wird { tag: 4, block: 9 }: Freitag, Block ab 9 Uhr
function feldVon(zeitpunkt) {
    const teile = Object.fromEntries(schweiz.formatToParts(new Date(zeitpunkt)).map((t) => [t.type, t.value]));
    return { tag: TAG_INDEX[teile.weekday], block: Math.floor(Number(teile.hour) / BLOCK) * BLOCK };
}

// Zählt die Commits pro Feld. d3.rollup gruppiert und zählt in einem Schritt.
function zaehle(zeitpunkte) {
    const anzahl = d3.rollup(zeitpunkte.map(feldVon), (gruppe) => gruppe.length, (f) => `${f.tag}-${f.block}`);
    const felder = [];
    for (let tag = 0; tag < TAGE.length; tag++) {
        for (let block = 0; block < 24; block += BLOCK) {
            felder.push({ tag, block, anzahl: anzahl.get(`${tag}-${block}`) ?? 0 });
        }
    }
    return felder;
}

function beschreibe(feld) {
    const wort = feld.anzahl === 1 ? "Commit" : "Commits";
    return `${TAGE[feld.tag]}, ${feld.block} bis ${feld.block + BLOCK} Uhr: ${feld.anzahl} ${wort}`;
}

function zeichne(ziel, felder, text) {
    const breite = ziel.clientWidth;
    const hoehe = RAND.oben + TAGE.length * ZEILE + RAND.unten;

    // Skalen übersetzen Daten in Pixel: Stunden nach x, Wochentage nach y, Anzahl in den Radius.
    // scaleSqrt, weil das Auge die Fläche eines Kreises vergleicht, nicht den Radius.
    const x = d3.scaleLinear().domain([0, 24]).range([RAND.links, breite - RAND.rechts]);
    const y = d3.scaleBand().domain(d3.range(TAGE.length)).range([RAND.oben, hoehe - RAND.unten]);
    const feldBreite = x(BLOCK) - x(0);
    const radius = d3.scaleSqrt()
        .domain([0, d3.max(felder, (f) => f.anzahl)])
        .range([0, Math.min(feldBreite, ZEILE) / 2 - 1]);

    const svg = d3.create("svg")
        .attr("width", breite)
        .attr("height", hoehe)
        .attr("role", "img")
        .attr("aria-label", text);

    svg.append("g")
        .attr("class", "achse")
        .attr("transform", `translate(0,${hoehe - RAND.unten})`)
        .call(d3.axisBottom(x).tickValues(d3.range(0, 25, BLOCK)).tickSizeOuter(0));
    svg.append("text")
        .attr("class", "achse-titel")
        .attr("x", breite - RAND.rechts)
        .attr("y", hoehe - 4)
        .attr("text-anchor", "end")
        .text("Uhrzeit");
    svg.append("g")
        .attr("class", "achse achse--tage")
        .attr("transform", `translate(${RAND.links},0)`)
        .call(d3.axisLeft(y).tickFormat((tag) => TAGE[tag].slice(0, 2)).tickSize(0));

    // Ein Kreis pro Feld mit Commits, ein kleiner Punkt für leere Felder.
    // join() legt für jeden Datensatz genau ein Element an.
    svg.append("g")
        .selectAll("circle")
        .data(felder)
        .join("circle")
        .attr("class", (f) => (f.anzahl ? "feld-kreis" : "feld-leer"))
        .attr("cx", (f) => x(f.block + BLOCK / 2))
        .attr("cy", (f) => y(f.tag) + y.bandwidth() / 2)
        .attr("r", (f) => (f.anzahl ? Math.max(radius(f.anzahl), 2.5) : 1.5))
        .append("title")
        .text(beschreibe);

    ziel.replaceChildren(svg.node());
}

// Zeichnet das Diagramm in die Figur und schreibt die wichtigste Aussage als Text darunter.
// zeitpunkte: Liste von ISO-Zeitangaben, eine pro Commit.
export function zeichneRhythmus(figur, zeitpunkte) {
    if (typeof d3 === "undefined" || zeitpunkte.length === 0) {
        return; // D3 nicht geladen oder keine Daten: Die Figur bleibt versteckt
    }
    const ziel = figur.querySelector(".rhythmus-diagramm");
    const felder = zaehle(zeitpunkte);
    const spitze = d3.greatest(felder, (f) => f.anzahl);
    const text = `Am häufigsten: ${beschreibe(spitze).replace(":", " mit")}.`;

    figur.querySelector("figcaption").textContent = `${text} Zeiten in Schweizer Zeit.`;
    figur.hidden = false;
    zeichne(ziel, felder, text);

    // Neu zeichnen, wenn sich die Breite ändert (Handy drehen, Fenster ziehen)
    let letzteBreite = ziel.clientWidth;
    new ResizeObserver(() => {
        if (ziel.clientWidth !== letzteBreite) {
            letzteBreite = ziel.clientWidth;
            zeichne(ziel, felder, text);
        }
    }).observe(ziel);
}
