// Kontaktformular: Felder prüfen, Fehler direkt beim Feld zeigen, dann das E-Mail-Programm
// mit der fertigen Nachricht öffnen. Ohne JavaScript schickt der Browser das Formular
// selbst per mailto (action im HTML), mit seiner eigenen Prüfung über «required».

const EMPFAENGER = "doutaz.yannic@gmail.com";

// Pro Feld eine Liste von Regeln. Die erste Regel, die nicht erfüllt ist, liefert die Meldung.
const REGELN = {
    name: [
        [(wert) => wert.length > 0, "Bitte gib deinen Namen an."],
        [(wert) => wert.length >= 2, "Der Name ist zu kurz."],
    ],
    email: [
        [(wert) => wert.length > 0, "Bitte gib deine E-Mail-Adresse an."],
        // Bewusst einfach: etwas vor und nach dem @ und ein Punkt in der Domain.
        // Ob es die Adresse wirklich gibt, kann nur eine Antwort zeigen.
        [(wert) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(wert), "Diese E-Mail-Adresse sieht nicht vollständig aus, z. B. name@beispiel.ch."],
    ],
    nachricht: [
        [(wert) => wert.length > 0, "Bitte schreib mir eine Nachricht."],
        [(wert) => wert.length >= 10, "Die Nachricht braucht mindestens 10 Zeichen."],
        [(wert) => wert.length <= 2000, "Die Nachricht darf höchstens 2000 Zeichen lang sein."],
    ],
};

// Gibt die Fehlermeldung zurück oder "" , wenn das Feld in Ordnung ist
function pruefeFeld(feld) {
    const wert = feld.value.trim();
    const verletzt = (REGELN[feld.name] ?? []).find(([regel]) => !regel(wert));
    return verletzt ? verletzt[1] : "";
}

function zeigeFehler(feld, meldung) {
    const ausgabe = document.getElementById(`${feld.id}-fehler`);
    feld.setAttribute("aria-invalid", String(meldung !== ""));
    ausgabe.textContent = meldung;
    ausgabe.hidden = meldung === "";
}

// Baut aus den Feldern einen mailto-Link mit Betreff und Text
function mailtoLink(daten) {
    const betreff = `Anfrage über die Portfolioseite von ${daten.get("name")}`;
    const text = `${daten.get("nachricht")}\n\n${daten.get("name")}\n${daten.get("email")}`;
    // encodeURIComponent schützt Umlaute, Zeilenumbrüche und Zeichen wie & oder ?
    return `mailto:${EMPFAENGER}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;
}

function initialisiereFormular() {
    const formular = document.getElementById("kontaktformular");
    if (!formular) {
        return;
    }
    // Ab hier prüft JavaScript, die Sprechblasen des Browsers sollen nicht dazwischenfunken
    formular.noValidate = true;

    const felder = [...formular.querySelectorAll("input, textarea")].filter((f) => f.name in REGELN);
    const status = formular.querySelector(".formular-status");
    const zaehler = formular.querySelector("[data-zaehler]");
    const nachricht = formular.elements.nachricht;

    // Fehler erst nach dem Verlassen eines Feldes zeigen, nicht schon beim ersten Buchstaben.
    // Ist ein Fehler einmal sichtbar, verschwindet er beim Tippen, sobald er behoben ist.
    for (const feld of felder) {
        feld.addEventListener("blur", () => {
            if (feld.value !== "") {
                zeigeFehler(feld, pruefeFeld(feld));
            }
        });
        feld.addEventListener("input", () => {
            if (feld.getAttribute("aria-invalid") === "true") {
                zeigeFehler(feld, pruefeFeld(feld));
            }
        });
    }

    nachricht.addEventListener("input", () => {
        zaehler.textContent = nachricht.value.trim().length;
    });

    formular.addEventListener("submit", (ereignis) => {
        ereignis.preventDefault();
        const fehlerhaft = felder.filter((feld) => {
            const meldung = pruefeFeld(feld);
            zeigeFehler(feld, meldung);
            return meldung !== "";
        });

        if (fehlerhaft.length > 0) {
            // Zum ersten fehlerhaften Feld springen, der Screenreader liest dort die Meldung vor
            fehlerhaft[0].focus();
            status.textContent = fehlerhaft.length === 1
                ? "Ein Feld braucht noch eine Korrektur."
                : `${fehlerhaft.length} Felder brauchen noch eine Korrektur.`;
            return;
        }

        window.location.href = mailtoLink(new FormData(formular));
        status.textContent = `Dein E-Mail-Programm sollte sich jetzt öffnen. Falls nicht, schreib direkt an ${EMPFAENGER}.`;
    });
}

initialisiereFormular();
