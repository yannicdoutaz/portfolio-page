// Nachbau der Grundidee des Support-Cockpits mit erfundenen Daten.
// Ablauf: Tickets bewerten, sortieren, anzeigen. Jede Änderung zeichnet alles neu.

import { TEAM, STATUS, TICKETS } from "./daten.js";

// Jede Regel gibt Punkte und einen Grund. So bleibt die Zahl auf der Karte nachvollziehbar.
const REGELN = [
    { punkte: 4, grund: "Ausfall", trifft: (t) => t.ausfall },
    { punkte: 3, grund: "Frist vorbei", trifft: (t) => t.fristInStunden < 0 },
    { punkte: 2, grund: "Frist in 24 Stunden", trifft: (t) => t.fristInStunden >= 0 && t.fristInStunden <= 24 },
    { punkte: 2, grund: "Kundschaft wartet auf Antwort", trifft: (t) => t.kundeSchriebZuletzt && t.status === "offen" },
    { punkte: 2, grund: "Wieder geöffnet", trifft: (t) => t.wiederGeoeffnet },
    { punkte: 1, grund: "Älter als zwei Tage", trifft: (t) => t.vorStunden > 48 },
];
const HOECHSTWERT = 10;

const KACHELN = [
    { id: "brennt", label: "brennt", hinweis: "Dringlichkeit ab 7", trifft: (t) => t.score >= 7 },
    { id: "antworten", label: "antworten", hinweis: "Kundschaft wartet", trifft: (t) => t.status === "offen" && t.kundeSchriebZuletzt },
    { id: "rutscht", label: "rutscht", hinweis: "Frist vorbei", trifft: (t) => t.fristInStunden < 0 },
    { id: "laeuft", label: "läuft", hinweis: "wartet oder extern", trifft: (t) => t.status === "wartet" || t.status === "extern" },
];

let tickets = structuredClone(TICKETS);
const ansicht = { kachel: null, person: "alle" };
const finde = (id) => document.getElementById(id);

function el(tag, attribute = {}, ...kinder) {
    const neu = document.createElement(tag);
    for (const [name, wert] of Object.entries(attribute)) {
        neu.setAttribute(name, wert);
    }
    neu.append(...kinder);
    return neu;
}

function bewerte(ticket) {
    const treffer = REGELN.filter((r) => r.trifft(ticket));
    const summe = treffer.reduce((s, r) => s + r.punkte, 1);
    return { ...ticket, score: Math.min(HOECHSTWERT, summe), gruende: treffer.map((r) => r.grund) };
}

const stufe = (score) => (score >= 7 ? "hoch" : score >= 4 ? "mittel" : "tief");

function frist(stunden) {
    const betrag = Math.abs(stunden);
    const dauer = betrag >= 48 ? `${Math.round(betrag / 24)} Tagen` : `${betrag} ${betrag === 1 ? "Stunde" : "Stunden"}`;
    return stunden < 0 ? `Frist seit ${dauer} vorbei` : `Frist in ${dauer}`;
}

function auswahl(optionen, wert, beschriftung, beiWechsel) {
    const select = el("select", { "aria-label": beschriftung });
    for (const o of optionen) {
        select.append(new Option(o.label, o.id, false, o.id === wert));
    }
    select.addEventListener("change", () => beiWechsel(select.value));
    return select;
}

function aendere(id, aenderung, meldung) {
    tickets = tickets.map((t) => (t.id === id ? { ...t, ...aenderung } : t));
    finde("meldung").textContent = meldung;
    zeichne();
}

function baueKarte(t) {
    const personen = [{ id: "", label: "Niemand" }, ...TEAM.map((p) => ({ id: p.id, label: p.name }))];
    return el("li", { class: `ticket ticket--${stufe(t.score)}` },
        el("div", { class: "score", title: "Dringlichkeit von 1 bis 10" }, el("strong", {}, String(t.score)), el("span", {}, "von 10")),
        el("div", { class: "inhalt" },
            el("h3", {}, t.titel),
            el("p", { class: "meta" }, `#${t.id} · ${t.firma} · ${frist(t.fristInStunden)}`),
            el("p", { class: "gruende" }, ...t.gruende.map((g) => el("span", {}, g)))),
        el("div", { class: "aktionen" },
            auswahl(STATUS, t.status, `Status von Ticket ${t.id}`, (wert) =>
                aendere(t.id, { status: wert }, `Ticket ${t.id}: Status geändert.`)),
            auswahl(personen, t.person ?? "", `Zuständig für Ticket ${t.id}`, (wert) =>
                aendere(t.id, { person: wert || null }, `Ticket ${t.id}: neu zugewiesen.`))));
}

function baueKachel(k, offene) {
    const knopf = el("button", { type: "button", class: `kachel kachel--${k.id}`, "aria-pressed": String(ansicht.kachel === k.id) },
        el("strong", {}, String(offene.filter(k.trifft).length)), el("span", {}, k.label), el("small", {}, k.hinweis));
    knopf.addEventListener("click", () => {
        ansicht.kachel = ansicht.kachel === k.id ? null : k.id;
        zeichne();
        finde("kacheln").querySelector(`.kachel--${k.id}`).focus();
    });
    return knopf;
}

function baueLast(person, offene) {
    const eigene = offene.filter((t) => t.person === person.id);
    const last = eigene.reduce((s, t) => s + t.score, 0);
    const prozent = Math.round((last / person.kapazitaet) * 100);
    const balken = el("div", { class: `balken${prozent >= 100 ? " balken--voll" : ""}`, "aria-hidden": "true" }, el("i"));
    balken.firstChild.style.width = `${Math.min(100, prozent)}%`;
    return el("li", {}, el("p", {}, el("strong", {}, person.name), ` ${eigene.length} Tickets, ${prozent} %`), balken);
}

function zeichne() {
    const offene = tickets.filter((t) => t.status !== "geschlossen").map(bewerte).sort((a, b) => b.score - a.score);
    const kachel = KACHELN.find((k) => k.id === ansicht.kachel);
    const sichtbar = offene.filter((t) =>
        (!kachel || kachel.trifft(t)) &&
        (ansicht.person === "alle" || (t.person ?? "") === ansicht.person));

    finde("kacheln").replaceChildren(...KACHELN.map((k) => baueKachel(k, offene)));
    finde("tickets").replaceChildren(...sichtbar.map(baueKarte));
    finde("leer").hidden = sichtbar.length > 0;
    finde("team").replaceChildren(...TEAM.map((p) => baueLast(p, offene)));
}

finde("filter-person").append(
    new Option("Alle", "alle"), new Option("Niemand", ""), ...TEAM.map((p) => new Option(p.name, p.id)));
finde("filter-person").addEventListener("change", (ereignis) => {
    ansicht.person = ereignis.target.value;
    zeichne();
});
finde("regeln").append(...REGELN.map((r) => el("li", {}, el("strong", {}, `+${r.punkte}`), ` ${r.grund}`)));
finde("zurueck").addEventListener("click", () => {
    tickets = structuredClone(TICKETS);
    Object.assign(ansicht, { kachel: null, person: "alle" });
    finde("filter-person").value = "alle";
    finde("meldung").textContent = "Demo zurückgesetzt.";
    zeichne();
});
zeichne();
