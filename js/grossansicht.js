// Grossansicht mit PhotoSwipe: öffnet Bildlinks als Popup auf derselben Seite.
// Gemeinsam genutzt von js/galerie.js (Galerie) und js/projektbilder.js (Projektseiten).
// Jeder Link zeigt auf die Bilddatei und nennt ihre Masse in data-pswp-width und
// data-pswp-height. Ohne JavaScript öffnet der Link einfach die Datei.

import PhotoSwipeLightbox from "../assets/vendor/photoswipe/photoswipe-lightbox.esm.min.js";

// Ab diesem Verhältnis von Höhe zu Breite gilt ein Bild als lang (Bildschirme einer App).
// Ganz eingepasst wäre es schmaler als die Vorschau, darum füllt es die Breite und lässt
// sich nach unten schieben.
const LANG_AB = 2.2;
const istLang = (masse) => masse.y / masse.x > LANG_AB;

// Text unter dem Bild: die sichtbare Bildunterschrift, sonst der Alt-Text der Vorschau
function beschreibung(link) {
    const unterschrift = link?.closest("figure")?.querySelector("figcaption");
    return unterschrift?.textContent ?? link?.querySelector("img")?.alt ?? "";
}

export function starteGrossansicht(galerie, links) {
    const lightbox = new PhotoSwipeLightbox({
        gallery: galerie,
        children: links,
        // Der Hauptteil von PhotoSwipe (54 KB) lädt erst beim ersten Klick
        pswpModule: () => import("../assets/vendor/photoswipe/photoswipe.esm.min.js"),
        // Deckend, sonst scheinen helle Bilder der Seite durch
        bgOpacity: 1,
        // Platz für Schliessen-Knopf und Bildunterschrift, ausser auf sehr niedrigen Bildschirmen
        paddingFn: (fenster) =>
            fenster.y < 500 ? { top: 0, bottom: 0, left: 0, right: 0 } : { top: 52, bottom: 64, left: 0, right: 0 },
        initialZoomLevel: (zoom) =>
            istLang(zoom.elementSize) ? Math.min(1, zoom.panAreaSize.x / zoom.elementSize.x) : zoom.fit,
        closeTitle: "Schliessen",
        zoomTitle: "Zoomen",
        arrowPrevTitle: "Vorheriges Bild",
        arrowNextTitle: "Nächstes Bild",
        errorMsg: "Das Bild konnte nicht geladen werden.",
        indexIndicatorSep: " von ",
    });

    // Die Bildstufen stehen schon im srcset der Vorschau, im Link müssen sie nicht nochmals stehen
    lightbox.addFilter("domItemData", (daten, element, link) => {
        daten.srcset ||= link.querySelector("img")?.srcset;
        return daten;
    });

    // Lange Bilder oben beginnen lassen statt in der Mitte
    lightbox.on("initialZoomPan", ({ slide }) => {
        if (istLang({ x: slide.width, y: slide.height })) {
            slide.pan.y = slide.bounds.min.y;
        }
    });

    lightbox.on("uiRegister", () => {
        lightbox.pswp.ui.registerElement({
            name: "beschreibung",
            order: 9,
            isButton: false,
            appendTo: "root",
            onInit: (feld, pswp) => {
                pswp.on("change", () => {
                    feld.textContent = beschreibung(pswp.currSlide.data.element);
                });
            },
        });
    });
    lightbox.init();
}
