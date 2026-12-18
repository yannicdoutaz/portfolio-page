// Projektseite MyLearnConnect: Vergleich von Entwurf und Design, Figma-Prototyp erst auf Klick.

// Der Regler setzt nur eine CSS-Variable. Den Ausschnitt schneidet clip-path in style.css.
function initialisiereVergleich(rahmen) {
    const regler = rahmen.querySelector("input");
    const setze = () => rahmen.style.setProperty("--anteil", `${regler.value}%`);
    regler.addEventListener("input", setze);
    setze();
}

// Vor dem Klick besteht keine Verbindung zu Figma. Erst danach entsteht der Rahmen.
function initialisierePrototyp(bereich, knopf) {
    knopf.addEventListener("click", (ereignis) => {
        ereignis.preventDefault();
        const rahmen = document.createElement("iframe");
        rahmen.src = knopf.href;
        rahmen.title = "Klickbarer Prototyp in Figma";
        rahmen.allowFullscreen = true;
        bereich.replaceChildren(rahmen);
        rahmen.focus();
    });
}

document.querySelectorAll("[data-vergleich]").forEach(initialisiereVergleich);

const bereich = document.getElementById("prototyp");
const knopf = document.getElementById("prototyp-laden");
if (bereich && knopf) {
    initialisierePrototyp(bereich, knopf);
}
