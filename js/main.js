// Alle Seiten: Menü auf dem Handy. Startseite: Reiter «Bereiche».
// Alles baut auf funktionierendem HTML auf: Ohne JavaScript bleibt die Seite vollständig.

// Ab hier läuft JavaScript: CSS darf Navigation und Bereiche einklappen.
document.documentElement.classList.replace("no-js", "js");

// ---------- Menü (Handy) ----------

function initialisiereMenue() {
    const kopf = document.querySelector(".kopfzeile");
    const knopf = kopf?.querySelector(".menue-knopf");
    if (!kopf || !knopf) {
        return;
    }

    const setzeOffen = (offen) => {
        kopf.classList.toggle("offen", offen);
        knopf.setAttribute("aria-expanded", String(offen));
    };

    knopf.addEventListener("click", () => {
        setzeOffen(knopf.getAttribute("aria-expanded") !== "true");
    });

    // Nach einem Klick auf einen Link schliesst das Menü wieder
    kopf.querySelector("nav").addEventListener("click", (ereignis) => {
        if (ereignis.target.closest("a")) {
            setzeOffen(false);
        }
    });

    document.addEventListener("keydown", (ereignis) => {
        if (ereignis.key === "Escape" && kopf.classList.contains("offen")) {
            setzeOffen(false);
            knopf.focus();
        }
    });
}

// ---------- Reiter «Bereiche» ----------

function initialisiereReiter() {
    const leiste = document.querySelector(".reiter-leiste");
    if (!leiste) {
        return;
    }
    const reiter = [...leiste.querySelectorAll('[role="tab"]')];

    const zeige = (index, fokus = false) => {
        reiter.forEach((r, i) => {
            const aktiv = i === index;
            r.setAttribute("aria-selected", String(aktiv));
            // Nur der aktive Reiter ist per Tab-Taste erreichbar, die anderen über Pfeiltasten
            r.tabIndex = aktiv ? 0 : -1;
            document.getElementById(r.getAttribute("aria-controls")).hidden = !aktiv;
        });
        if (fokus) {
            reiter[index].focus();
        }
    };

    const aktuell = () => reiter.findIndex((r) => r.getAttribute("aria-selected") === "true");
    // Modulo mit Ausgleich, damit -1 auf den letzten Reiter springt
    const verschiebe = (schritt) => (aktuell() + schritt + reiter.length) % reiter.length;

    leiste.addEventListener("click", (ereignis) => {
        const r = ereignis.target.closest('[role="tab"]');
        if (r) {
            zeige(reiter.indexOf(r));
        }
    });

    leiste.addEventListener("keydown", (ereignis) => {
        if (ereignis.key === "ArrowRight") {
            zeige(verschiebe(1), true);
        } else if (ereignis.key === "ArrowLeft") {
            zeige(verschiebe(-1), true);
        }
    });

    document.querySelectorAll(".reiter-pfeile [data-schritt]").forEach((knopf) => {
        knopf.addEventListener("click", () => zeige(verschiebe(Number(knopf.dataset.schritt))));
    });

    zeige(0);
}

initialisiereMenue();
initialisiereReiter();
