// Ironman-Seite: interaktive Karte eines Renntags mit Leaflet.
// Ein Regler von 0 bis 1000 steht für den ganzen Tag. Aus diesem einen Wert berechnet
// zustand(), welche Schilder stehen und wo das Feld fährt. zeichne() stellt das dar.

const DATEN_URL = "data/ironman.json";

// Grenzen der drei Phasen auf dem Regler
const RENNEN_AB = 300;
const ABBAU_AB = 600;
const ENDE = 1000;
const SPIELDAUER_MS = 24000;

const FARBE = { gold: "#d8b04c", hafer: "#ece5d2", rost: "#ec9a7c", dunkel: "#1b2117" };
const SVG_NS = "http://www.w3.org/2000/svg";

// Uhrzeit nur dort, wo sie bekannt ist: Der Aufbau dauert von 03.00 bis 08.00 Uhr.
function uhrzeit(anteil) {
    const minuten = Math.round((3 * 60 + anteil * 5 * 60) / 10) * 10;
    const stunde = String(Math.floor(minuten / 60)).padStart(2, "0");
    return `${stunde}.${String(minuten % 60).padStart(2, "0")} Uhr`;
}

// ---------- Strecke ----------

// Punkte sind [Breite, Länge, Kilometer]. Liefert die Stelle bei einem Kilometer,
// dazwischen wird linear gerechnet.
function ortBei(strecke, km) {
    const i = strecke.findIndex((p) => p[2] >= km);
    if (i <= 0) {
        return strecke.at(i).slice(0, 2);
    }
    const [a, b] = [strecke[i - 1], strecke[i]];
    const t = (km - a[2]) / (b[2] - a[2] || 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function teilstueck(strecke, von, bis) {
    const mitte = strecke.filter((p) => p[2] > von && p[2] < bis).map((p) => p.slice(0, 2));
    return [ortBei(strecke, von), ...mitte, ortBei(strecke, bis)];
}

// Verteilt die Schilder gleichmässig über unsere Abschnitte (nicht die echten Standorte)
function verteileSchilder({ abschnitte, schilder }) {
    const laenge = abschnitte.reduce((summe, a) => summe + a.bis - a.von, 0);
    return Array.from({ length: schilder }, (_, i) => {
        let rest = ((i + 0.5) / schilder) * laenge;
        for (const a of abschnitte) {
            if (rest <= a.bis - a.von) {
                return a.von + rest;
            }
            rest -= a.bis - a.von;
        }
        return abschnitte.at(-1).bis;
    });
}

// ---------- Zustand aus dem Reglerwert ----------

// kopf und schluss sind Kilometer im ganzen Rennen (0 bis 180, zwei Runden).
function zustand(wert, daten, schilderKm) {
    const { rundeKm, runden } = daten;
    const gesamt = rundeKm * runden;

    if (wert < RENNEN_AB) {
        const anteil = wert / RENNEN_AB;
        const stehen = Math.round(anteil * schilderKm.length);
        return {
            phase: "aufbau",
            zeit: uhrzeit(anteil),
            text: "Wir stellen die Umleitungen auf. Um 08.00 Uhr muss alles stehen.",
            steht: (i) => i < stehen,
        };
    }
    if (wert < ABBAU_AB) {
        const anteil = (wert - RENNEN_AB) / (ABBAU_AB - RENNEN_AB);
        return {
            phase: "rennen",
            zeit: "Tagsüber",
            text: "Das Feld fährt zwei Runden. Alle Schilder bleiben stehen.",
            steht: () => true,
            kopf: anteil * gesamt,
            schluss: anteil * rundeKm,
        };
    }
    const anteil = (wert - ABBAU_AB) / (ENDE - ABBAU_AB);
    const besen = rundeKm + anteil * rundeKm;
    return {
        phase: "abbau",
        zeit: anteil < 1 ? "Ab etwa 17.00 Uhr" : "Feierabend",
        text: anteil < 1
            ? "Polizei und Besenwagen fahren hinter den Letzten her. Wir folgen und räumen ab."
            : "Alles ist abgeräumt, die Strasse gehört wieder dem Verkehr.",
        steht: (i) => schilderKm[i] > besen - rundeKm,
        kopf: gesamt,
        schluss: besen,
        besenwagen: anteil < 1,
    };
}

// ---------- Höhenprofil ----------

function svgElement(name, attribute) {
    const el = document.createElementNS(SVG_NS, name);
    for (const [schluessel, wert] of Object.entries(attribute)) {
        el.setAttribute(schluessel, wert);
    }
    return el;
}

function baueProfil(svg, daten, beiKilometer) {
    const [breite, hoehe] = [900, 150];
    const werte = daten.profil.map((p) => p[1]);
    const tief = Math.min(...werte) - 40;
    const hoch = Math.max(...werte) + 20;
    const x = (km) => (km / daten.rundeKm) * breite;
    const y = (m) => hoehe - ((m - tief) / (hoch - tief)) * hoehe;
    const linie = daten.profil.map(([km, m]) => `${x(km).toFixed(1)},${y(m).toFixed(1)}`).join(" ");

    const marke = svgElement("line", { class: "profil-marke", x1: -5, x2: -5, y1: 0, y2: hoehe });
    svg.append(
        ...daten.abschnitte.map((a) => svgElement("rect", {
            class: "profil-abschnitt", x: x(a.von), y: 0, width: x(a.bis) - x(a.von), height: hoehe,
        })),
        svgElement("polygon", { class: "profil-flaeche", points: `0,${hoehe} ${linie} ${breite},${hoehe}` }),
        svgElement("polyline", { class: "profil-linie", points: linie }),
        marke
    );

    const setzeMarke = (km) => {
        const stelle = km === null ? -5 : x(km);
        marke.setAttribute("x1", stelle);
        marke.setAttribute("x2", stelle);
    };
    svg.addEventListener("pointermove", (ereignis) => {
        const rahmen = svg.getBoundingClientRect();
        const anteil = Math.min(1, Math.max(0, (ereignis.clientX - rahmen.left) / rahmen.width));
        const km = anteil * daten.rundeKm;
        setzeMarke(km);
        beiKilometer(km);
    });
    svg.addEventListener("pointerleave", () => {
        setzeMarke(null);
        beiKilometer(null);
    });
}

// ---------- Karte ----------

function baueKarte(behaelter, daten, schilderKm) {
    const L = window.L;
    const ganze = daten.strecke.map((p) => p.slice(0, 2));
    const karte = L.map(behaelter, { scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 9, maxZoom: 16 });

    // Kartenbilder vom Bundesamt für Landestopografie, frei nutzbar mit Quellenangabe.
    // Weit weg genügt das Gelände ohne Schrift, erst aus der Nähe erscheint die Landeskarte.
    const swisstopo = (ebene, endung, optionen) =>
        L.tileLayer(`https://wmts.geo.admin.ch/1.0.0/${ebene}/default/current/3857/{z}/{x}/{y}.${endung}`, {
            attribution: 'Karte: &copy; <a href="https://www.swisstopo.admin.ch">swisstopo</a> · Strassen: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            ...optionen,
        }).addTo(karte);
    swisstopo("ch.swisstopo.swissalti3d-reliefschattierung", "png", { className: "kacheln-relief", maxZoom: 12 });
    swisstopo("ch.swisstopo.pixelkarte-grau", "jpeg", { className: "kacheln-karte", minZoom: 12.25 });
    karte.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');

    const linie = (punkte, stil) => L.polyline(punkte, { interactive: false, ...stil }).addTo(karte);
    linie(ganze, { color: FARBE.dunkel, weight: 8, opacity: 0.7 });
    linie(ganze, { color: FARBE.hafer, weight: 3, opacity: 0.75 });
    for (const a of daten.abschnitte) {
        L.polyline(teilstueck(daten.strecke, a.von, a.bis), { color: FARBE.gold, weight: 5 })
            .bindTooltip(`Unser Abschnitt: ${a.name}`, { sticky: true })
            .addTo(karte);
    }

    for (const ort of daten.orte) {
        L.marker(ortBei(daten.strecke, ort.km), {
            interactive: false,
            keyboard: false,
            icon: L.divIcon({ className: `karten-ort${ort.oben ? " karten-ort--oben" : ""}`, html: `<span>${ort.name}</span>`, iconSize: [0, 0] }),
        }).addTo(karte);
    }

    const feld = linie([], { color: FARBE.rost, weight: 6, opacity: 0.95 });
    const schilder = schilderKm.map((km) => L.circleMarker(ortBei(daten.strecke, km), {
        interactive: false, radius: 4, weight: 1.5, color: FARBE.dunkel, fillColor: FARBE.gold, fillOpacity: 1,
    }));
    const besen = L.marker(ganze[0], {
        interactive: false,
        keyboard: false,
        zIndexOffset: 500,
        icon: L.divIcon({ className: "karten-besen", html: "<span>Besenwagen</span>", iconSize: [0, 0] }),
    });
    const stelle = L.circleMarker(ganze[0], {
        interactive: false, radius: 8, weight: 3, color: FARBE.hafer, fillColor: FARBE.dunkel, fillOpacity: 1,
    });

    const umrahme = () => karte.fitBounds(L.latLngBounds(ganze), { padding: [24, 24], animate: false });
    umrahme();
    new ResizeObserver(() => {
        karte.invalidateSize();
        umrahme();
    }).observe(behaelter);

    const schalte = (ebene, an) => (an ? ebene.addTo(karte) : ebene.remove());

    return {
        zeichne(z) {
            schilder.forEach((schild, i) => {
                const an = z.steht(i);
                if (an !== karte.hasLayer(schild)) {
                    schalte(schild, an);
                }
            });

            // Das Feld kann über die Rundengrenze reichen, dann entstehen zwei Linienstücke
            const teile = [];
            for (let runde = 0; runde < daten.runden; runde += 1) {
                const start = runde * daten.rundeKm;
                const von = Math.max(z.schluss ?? 0, start) - start;
                const bis = Math.min(z.kopf ?? 0, start + daten.rundeKm) - start;
                if (bis > von) {
                    teile.push(teilstueck(daten.strecke, von, bis));
                }
            }
            feld.setLatLngs(teile);

            schalte(besen, Boolean(z.besenwagen));
            if (z.besenwagen) {
                besen.setLatLng(ortBei(daten.strecke, z.schluss - daten.rundeKm));
            }
        },
        zeigeStelle(km) {
            schalte(stelle, km !== null);
            if (km !== null) {
                stelle.setLatLng(ortBei(daten.strecke, km));
            }
        },
    };
}

// ---------- Start ----------

async function starte() {
    const bereich = document.getElementById("einsatz");
    if (!bereich || !window.L) {
        return;
    }
    const antwort = await fetch(DATEN_URL);
    if (!antwort.ok) {
        throw new Error(`Streckendaten konnten nicht geladen werden (${antwort.status})`);
    }
    const daten = await antwort.json();
    const schilderKm = verteileSchilder(daten);
    bereich.hidden = false; // vor dem Aufbau zeigen, Leaflet braucht die echte Grösse

    const el = (id) => document.getElementById(`einsatz-${id}`);
    const schieber = el("schieber");
    const spielen = el("spielen");
    const phasen = [...bereich.querySelectorAll("[data-wert]")];
    const karte = baueKarte(el("karte"), daten, schilderKm);

    const profilText = el("profil-text");
    const ruhetext = profilText.textContent;
    baueProfil(el("profil"), daten, (km) => {
        karte.zeigeStelle(km);
        const hoehe = km === null ? null : daten.profil[Math.round(km * 2)][1];
        profilText.textContent = km === null ? ruhetext : `Kilometer ${km.toFixed(0)}, ${hoehe} Meter über Meer`;
    });

    const zeichne = () => {
        const z = zustand(Number(schieber.value), daten, schilderKm);
        karte.zeichne(z);
        el("zeit").textContent = z.zeit;
        el("zahl").textContent = schilderKm.filter((_, i) => z.steht(i)).length;
        schieber.setAttribute("aria-valuetext", z.zeit);
        // Nur bei neuer Phase ändern, sonst liest der Screenreader bei jedem Schritt vor
        if (el("text").textContent !== z.text) {
            el("text").textContent = z.text;
        }
        const namen = ["aufbau", "rennen", "abbau"];
        phasen.forEach((knopf, i) => knopf.setAttribute("aria-pressed", String(namen[i] === z.phase)));
    };

    // Abspielen: requestAnimationFrame rechnet mit der echten Zeit, nicht mit der Bildrate
    let bild = 0;
    const halte = () => {
        cancelAnimationFrame(bild);
        bild = 0;
        spielen.textContent = "Abspielen";
    };
    const spiele = () => {
        if (Number(schieber.value) >= ENDE) {
            schieber.value = 0;
        }
        const startWert = Number(schieber.value);
        const startZeit = performance.now();
        const schritt = (jetzt) => {
            schieber.value = Math.min(ENDE, startWert + ((jetzt - startZeit) / SPIELDAUER_MS) * ENDE);
            zeichne();
            if (Number(schieber.value) < ENDE) {
                bild = requestAnimationFrame(schritt);
            } else {
                halte();
            }
        };
        spielen.textContent = "Anhalten";
        bild = requestAnimationFrame(schritt);
    };

    spielen.addEventListener("click", () => (bild ? halte() : spiele()));
    schieber.addEventListener("input", () => {
        halte();
        zeichne();
    });
    phasen.forEach((knopf) => knopf.addEventListener("click", () => {
        halte();
        schieber.value = knopf.dataset.wert;
        zeichne();
    }));
    zeichne();
}

starte().catch((fehler) => console.warn(fehler));
