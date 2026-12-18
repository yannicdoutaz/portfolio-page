// Wenige Tests, die echte Abläufe absichern: Projektfilter, Reiter, Formular, Menü am Handy
// und die Breite aller Seiten. Sie laufen im Browser gegen die echte Seite (Integration),
// nicht gegen einzelne Funktionen.
const { test, expect } = require("@playwright/test");

const SEITEN = [
    "index.html", "ueber-mich.html", "projekte.html", "galerie.html", "werkstatt.html",
    "rechtliches.html", "hauptner-coverfoto.html", "ironman.html", "studyguide.html",
    "support-cockpit.html", "leihbar.html", "mylearnconnect.html", "demo/support-cockpit/index.html",
];

// Die Seite soll auch ohne Antwort von aussen funktionieren. Darum beantworten die Tests
// Anfragen an fremde Server selbst (GitHub-API, Kartenbilder, Statistik), statt sie ins Netz zu lassen.
test.beforeEach(async ({ page }) => {
    await page.route(/^https?:\/\/(?!localhost)/, (anfrage) => anfrage.abort());
});

test("Projektfilter zeigt nur die Projekte des gewählten Bereichs", async ({ page }) => {
    await page.goto("projekte.html");
    const karten = page.locator("#projekt-liste .karte");
    await expect(page.getByRole("button", { name: /^Alle \d+$/ })).toHaveAttribute("aria-pressed", "true");
    const alle = await karten.count();

    const studium = page.getByRole("button", { name: "Studium" });
    await studium.click();
    await expect(studium).toHaveAttribute("aria-pressed", "true");
    const sichtbar = karten.filter({ visible: true });
    await expect(sichtbar).not.toHaveCount(0);
    expect(await sichtbar.count()).toBeLessThan(alle);
    for (const karte of await sichtbar.all()) {
        await expect(karte).toHaveAttribute("data-kategorie", "studium");
    }

    await page.getByRole("button", { name: /^Alle \d+$/ }).click();
    await expect(karten.filter({ visible: true })).toHaveCount(alle);
});

test("Jede Projektkarte führt zu einer Seite, die es gibt", async ({ page, request }) => {
    await page.goto("projekte.html");
    const links = page.locator("#projekt-liste .karte h3 a");
    await expect(links).not.toHaveCount(0);
    for (const link of await links.all()) {
        const antwort = await request.get(await link.getAttribute("href"));
        expect(antwort.ok(), `${await link.textContent()} ist erreichbar`).toBe(true);
    }
});

test("Reiter «Bereiche» wechseln per Klick und Pfeiltasten", async ({ page }) => {
    await page.goto("index.html");
    const reiter = page.getByRole("tab");
    await expect(page.locator("#bereich-foto")).toBeVisible();
    await expect(page.locator("#bereich-auto")).toBeHidden();

    await reiter.nth(1).click();
    await expect(reiter.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#bereich-auto")).toBeVisible();
    await expect(page.locator("#bereich-foto")).toBeHidden();

    await page.keyboard.press("ArrowRight");
    await expect(reiter.nth(2)).toBeFocused();
    await expect(page.locator("#bereich-studium")).toBeVisible();

    // Vom ersten Reiter nach links springt die Auswahl auf den letzten
    await reiter.nth(0).click();
    await page.keyboard.press("ArrowLeft");
    await expect(reiter.last()).toHaveAttribute("aria-selected", "true");
});

test("Kontaktformular meldet Fehler beim Feld und nimmt sie nach der Korrektur zurück", async ({ page }) => {
    await page.goto("index.html");
    const name = page.getByLabel("Name");
    const email = page.getByLabel("E-Mail");
    // Warten, bis js/formular.js die Prüfung übernommen hat (es schaltet die des Browsers ab)
    await expect(page.locator("#kontaktformular")).toHaveAttribute("novalidate", "");

    await page.getByRole("button", { name: "Nachricht senden" }).click();
    await expect(page.locator("#name-fehler")).toHaveText("Bitte gib deinen Namen an.");
    await expect(page.locator("#nachricht-fehler")).toBeVisible();
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator(".formular-status")).toHaveText("3 Felder brauchen noch eine Korrektur.");

    await name.fill("Testperson");
    await expect(page.locator("#name-fehler")).toBeHidden();

    await email.fill("keine-adresse");
    await email.blur();
    await expect(page.locator("#email-fehler")).toContainText("sieht nicht vollständig aus");
    await email.fill("test@beispiel.ch");
    await expect(page.locator("#email-fehler")).toBeHidden();
});

test("Werkstatt bleibt ohne Antwort von GitHub bedienbar", async ({ page }) => {
    await page.goto("werkstatt.html");
    await expect(page.locator(".werkstatt-status")).toContainText("GitHub ist gerade nicht erreichbar");
    await expect(page.getByRole("link", { name: "Ganzer Verlauf auf GitHub" })).toBeVisible();
});

test("Menü am Handy öffnet, schliesst mit Escape und gibt den Fokus zurück", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Den Menü-Knopf gibt es nur auf schmalen Bildschirmen");
    await page.goto("projekte.html");
    const knopf = page.getByRole("button", { name: "Menü" });
    const navigation = page.getByRole("navigation", { name: "Hauptnavigation" });

    await expect(navigation).toBeHidden();
    await knopf.click();
    await expect(knopf).toHaveAttribute("aria-expanded", "true");
    await expect(navigation.getByRole("link", { name: "Galerie" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(navigation).toBeHidden();
    await expect(knopf).toBeFocused();
});

for (const seite of SEITEN) {
    test(`Kein seitliches Scrollen und keine Fehler in der Konsole: ${seite}`, async ({ page }) => {
        const fehler = [];
        page.on("pageerror", (f) => fehler.push(f.message));
        // Meldet der Browser einen Verstoss gegen die Content-Security-Policy, fehlt dort eine Quelle
        page.on("console", (meldung) => {
            if (meldung.text().includes("Content Security Policy")) {
                fehler.push(meldung.text());
            }
        });
        await page.goto(seite);
        for (const breite of [320, page.viewportSize().width]) {
            await page.setViewportSize({ width: breite, height: 800 });
            const ueberstand = await page.evaluate(
                () => document.documentElement.scrollWidth - document.documentElement.clientWidth
            );
            expect(ueberstand, `bei ${breite} px`).toBeLessThanOrEqual(0);
        }
        expect(fehler).toEqual([]);
    });
}
