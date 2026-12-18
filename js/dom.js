// Kleiner Helfer für alle Module, die Elemente aus Daten bauen.

// Erzeugt ein Element mit Klasse und Text. Der Text wird über textContent gesetzt,
// nie über innerHTML: Was aus einer JSON-Datei oder einer API kommt, wird so immer
// als Text angezeigt und nie als HTML ausgeführt.
export function element(tag, klasse, text) {
    const el = document.createElement(tag);
    if (klasse) {
        el.className = klasse;
    }
    if (text !== undefined) {
        el.textContent = text;
    }
    return el;
}
