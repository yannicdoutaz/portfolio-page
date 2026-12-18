// Playwright: startet einen lokalen Webserver und prüft die Abläufe der Seite in Chromium,
// einmal am Desktop und einmal mit einem emulierten Handy.
const { defineConfig, devices } = require("@playwright/test");

const PORT = 8123;

module.exports = defineConfig({
    testDir: "tests",
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? "github" : "list",
    use: {
        baseURL: `http://localhost:${PORT}`,
    },
    webServer: {
        command: `python3 -m http.server ${PORT}`,
        url: `http://localhost:${PORT}/index.html`,
        reuseExistingServer: !process.env.CI,
        stderr: "ignore", // der Server schreibt jede Anfrage ins Protokoll
    },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"] } },
        // Pixel 5 als Gerät, weil es wie der Desktop mit Chromium läuft (ein Browser in der CI)
        { name: "handy", use: { ...devices["Pixel 5"] } },
    ],
});
