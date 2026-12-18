// Abschnitt «Aus der Werkstatt»: zeigt live aus der GitHub-API, wie diese Seite entsteht.
// Kombiniert drei Quellen (Repository, Sprachen, Commits), speichert Antworten im
// localStorage zwischen und lädt ältere Commits seitenweise nach. Aus den Zeitpunkten
// aller Commits zeichnet js/diagramm.js ein Diagramm mit D3.

import { zeichneRhythmus } from "./diagramm.js";

const REPO = "yannicdoutaz/portfolio-page";
const API = `https://api.github.com/repos/${REPO}`;
const PRO_SEITE = 5;
const FRISCH_MS = 30 * 60 * 1000; // 30 Minuten: so lange gilt der Zwischenspeicher ohne Rückfrage
const SPEICHER_PRAEFIX = "werkstatt:";

const datum = new Intl.DateTimeFormat("de-CH", { day: "numeric", month: "long", year: "numeric" });

// ---------- Laden mit Zwischenspeicher ----------

function liesSpeicher(url) {
    try {
        return JSON.parse(localStorage.getItem(SPEICHER_PRAEFIX + url));
    } catch {
        return null; // kaputter Eintrag oder localStorage gesperrt (z. B. privater Modus)
    }
}

function schreibeSpeicher(url, eintrag) {
    try {
        localStorage.setItem(SPEICHER_PRAEFIX + url, JSON.stringify(eintrag));
    } catch {
        // Speicher voll oder gesperrt: Die Seite funktioniert trotzdem, nur ohne Zwischenspeicher
    }
}

// Holt eine API-Adresse. Reihenfolge:
// 1. Frischer Eintrag im Speicher: keine Anfrage.
// 2. Älterer Eintrag: Anfrage mit ETag. Antwortet GitHub mit 304, gilt der alte Eintrag weiter.
//    Solche Antworten zählen nicht gegen das Limit von 60 Anfragen pro Stunde.
// 3. Fehler oder Limit erreicht: lieber alte Daten zeigen als gar keine.
// kuerze: optionale Funktion, die die Antwort vor dem Speichern auf das Nötige reduziert.
async function holeJson(url, kuerze = (daten) => daten) {
    const gespeichert = liesSpeicher(url);
    if (gespeichert && Date.now() - gespeichert.zeit < FRISCH_MS) {
        return { ...gespeichert, quelle: "speicher" };
    }

    try {
        const kopf = { Accept: "application/vnd.github+json" };
        if (gespeichert?.etag) {
            kopf["If-None-Match"] = gespeichert.etag;
        }
        const antwort = await fetch(url, { headers: kopf });

        if (antwort.status === 304 && gespeichert) {
            const erneuert = { ...gespeichert, zeit: Date.now() };
            schreibeSpeicher(url, erneuert);
            return { ...erneuert, quelle: "speicher" };
        }
        if (!antwort.ok) {
            throw new Error(`GitHub antwortet mit ${antwort.status}`);
        }

        const eintrag = {
            zeit: Date.now(),
            etag: antwort.headers.get("ETag"),
            link: antwort.headers.get("Link"),
            daten: kuerze(await antwort.json()),
        };
        schreibeSpeicher(url, eintrag);
        return { ...eintrag, quelle: "netz" };
    } catch (fehler) {
        if (gespeichert) {
            return { ...gespeichert, quelle: "veraltet" };
        }
        throw fehler;
    }
}

// Der Link-Header sagt, ob es eine nächste Seite gibt und wie viele Seiten es total sind:
// <https://…&page=2>; rel="next", <https://…&page=7>; rel="last"
function seitenAusLink(link) {
    const seiten = {};
    for (const [, url, rel] of (link ?? "").matchAll(/<([^>]+)>;\s*rel="(\w+)"/g)) {
        seiten[rel] = Number(new URL(url).searchParams.get("page"));
    }
    return seiten;
}

// Zeitpunkte aller Commits für das Diagramm: 100 pro Anfrage, weiter über den Link-Header,
// bis keine nächste Seite mehr kommt. Gespeichert wird nur das Datum, nicht der ganze Commit.
async function ladeZeitpunkte() {
    const nurDatum = (commits) => commits.map((c) => c.commit.author.date);
    const zeitpunkte = [];
    let seite = 1;
    while (seite && seite <= 10) {
        const antwort = await holeJson(`${API}/commits?per_page=100&page=${seite}`, nurDatum);
        zeitpunkte.push(...antwort.daten);
        seite = seitenAusLink(antwort.link).next;
    }
    return zeitpunkte;
}

// ---------- Darstellen ----------

function element(tag, klasse, text) {
    const el = document.createElement(tag);
    if (klasse) {
        el.className = klasse;
    }
    if (text !== undefined) {
        el.textContent = text;
    }
    return el;
}

// Sprachen in Prozent, z. B. { HTML: 30344, CSS: 23255 } -> Balken mit Legende
function zeigeSprachen(ziel, sprachen) {
    const total = Object.values(sprachen).reduce((summe, bytes) => summe + bytes, 0);
    if (total === 0) {
        return;
    }
    const balken = element("div", "sprach-balken");
    const legende = element("ul", "sprach-legende");
    Object.entries(sprachen).forEach(([name, bytes], index) => {
        const anteil = (bytes / total) * 100;
        const teil = element("span", `sprache sprache--${index % 4}`);
        teil.style.setProperty("--anteil", `${anteil}%`);
        balken.append(teil);
        const eintrag = element("li", `sprache--${index % 4}`, `${name} ${anteil.toFixed(0)} %`);
        legende.append(eintrag);
    });
    balken.setAttribute("role", "img");
    balken.setAttribute("aria-label", `Sprachen im Code: ${legende.textContent}`);
    ziel.replaceChildren(balken, legende);
}

// Ein Commit: erste Zeile der Nachricht, Datum, Kurz-ID. Steht in der Nachricht eine
// Zeile «KI: …», zeigt ein Hinweis, dass KI mitgearbeitet hat.
function erstelleCommit(eintrag) {
    const [titel, ...rest] = eintrag.commit.message.split("\n");
    const kiZeile = rest.find((zeile) => zeile.startsWith("KI:"));

    const li = element("li", "commit");
    const link = element("a", "commit-titel", titel);
    link.href = eintrag.html_url;

    const meta = element("p", "commit-meta");
    const zeit = element("time", "", datum.format(new Date(eintrag.commit.author.date)));
    zeit.dateTime = eintrag.commit.author.date;
    meta.append(zeit, ` · ${eintrag.sha.slice(0, 7)}`);
    if (kiZeile) {
        const marke = element("span", "ki-marke", "mit KI");
        marke.title = kiZeile;
        meta.append(" · ", marke);
    }
    li.append(link, meta);
    return li;
}

// ---------- Ablauf ----------

async function ladeWerkstatt(abschnitt) {
    const liste = abschnitt.querySelector(".commit-liste");
    const mehr = abschnitt.querySelector(".commit-mehr");
    const status = abschnitt.querySelector(".werkstatt-status");
    const zahlen = {
        commits: abschnitt.querySelector('[data-zahl="commits"]'),
        stand: abschnitt.querySelector('[data-zahl="stand"]'),
    };
    let seite = 1;
    let veraltet = false;

    const ladeSeite = async () => {
        const antwort = await holeJson(`${API}/commits?per_page=${PRO_SEITE}&page=${seite}`);
        veraltet ||= antwort.quelle === "veraltet";
        liste.append(...antwort.daten.map(erstelleCommit));
        const naechste = seitenAusLink(antwort.link).next;
        mehr.hidden = !naechste;
        seite = naechste ?? seite;
    };

    try {
        // Drei Anfragen gleichzeitig statt nacheinander
        const [repo, sprachen, anzahl] = await Promise.all([
            holeJson(API),
            holeJson(`${API}/languages`),
            // Trick für die Gesamtzahl: eine Seite mit einem Commit, die letzte Seitenzahl ist die Anzahl
            holeJson(`${API}/commits?per_page=1`),
        ]);
        veraltet = [repo, sprachen, anzahl].some((a) => a.quelle === "veraltet");

        zahlen.commits.textContent = seitenAusLink(anzahl.link).last ?? anzahl.daten.length;
        zahlen.stand.textContent = datum.format(new Date(repo.daten.pushed_at));
        zeigeSprachen(abschnitt.querySelector(".sprachen"), sprachen.daten);

        liste.replaceChildren();
        await ladeSeite();
        abschnitt.classList.add("geladen");
    } catch (fehler) {
        console.warn(fehler);
        status.textContent = "GitHub ist gerade nicht erreichbar. Den Verlauf findest du direkt auf GitHub.";
        return;
    }
    if (veraltet) {
        status.textContent = "GitHub antwortet gerade nicht, du siehst den zuletzt gespeicherten Stand.";
    }

    // Das Diagramm ist ein Zusatz: Scheitert es, bleibt der Rest der Seite stehen.
    ladeZeitpunkte()
        .then((zeitpunkte) => zeichneRhythmus(abschnitt.querySelector(".rhythmus"), zeitpunkte))
        .catch((fehler) => console.warn(fehler));

    mehr.addEventListener("click", async () => {
        mehr.disabled = true;
        try {
            await ladeSeite();
        } catch (fehler) {
            console.warn(fehler);
            status.textContent = "Weitere Änderungen konnten nicht geladen werden.";
        }
        mehr.disabled = false;
    });
}

function initialisiereWerkstatt() {
    const abschnitt = document.getElementById("werkstatt");
    if (!abschnitt) {
        return;
    }
    // Erst laden, wenn der Abschnitt in die Nähe kommt: spart Anfragen für alle,
    // die gar nicht so weit scrollen.
    const beobachter = new IntersectionObserver((eintraege) => {
        if (eintraege.some((e) => e.isIntersecting)) {
            beobachter.disconnect();
            ladeWerkstatt(abschnitt);
        }
    }, { rootMargin: "400px 0px" });
    beobachter.observe(abschnitt);
}

initialisiereWerkstatt();
