// Erfundene Beispieldaten. «vorStunden» und «fristInStunden» rechnen ab jetzt,
// damit die Demo an jedem Tag gleich aussieht.

export const TEAM = [
    { id: "ada", name: "Ada", kapazitaet: 22 },
    { id: "beni", name: "Beni", kapazitaet: 22 },
    { id: "cleo", name: "Cleo", kapazitaet: 14 },
];

export const STATUS = [
    { id: "offen", label: "Offen" },
    { id: "wartet", label: "Wartet auf Kundschaft" },
    { id: "extern", label: "Beim Entwicklungsteam" },
    { id: "geschlossen", label: "Geschlossen" },
];

export const TICKETS = [
    { id: 1042, titel: "Website zeigt seit heute Morgen eine Fehlerseite", firma: "Bäckerei Beispiel", person: "ada", status: "offen", vorStunden: 3, fristInStunden: -1, ausfall: true, kundeSchriebZuletzt: true, wiederGeoeffnet: false },
    { id: 1038, titel: "Öffnungszeiten über die Feiertage eintragen", firma: "Velo Muster", person: null, status: "offen", vorStunden: 20, fristInStunden: 4, ausfall: false, kundeSchriebZuletzt: true, wiederGeoeffnet: false },
    { id: 1031, titel: "Login geht nach dem Passwortwechsel nicht mehr", firma: "Garage Vorlage", person: "beni", status: "offen", vorStunden: 30, fristInStunden: -6, ausfall: false, kundeSchriebZuletzt: true, wiederGeoeffnet: true },
    { id: 1029, titel: "Neue Adresse in allen Verzeichnissen ändern", firma: "Praxis Platzhalter", person: "cleo", status: "offen", vorStunden: 44, fristInStunden: 26, ausfall: false, kundeSchriebZuletzt: false, wiederGeoeffnet: false },
    { id: 1024, titel: "Rechnung kommt an die falsche E-Mail-Adresse", firma: "Gasthof Exempel", person: "ada", status: "wartet", vorStunden: 70, fristInStunden: 48, ausfall: false, kundeSchriebZuletzt: false, wiederGeoeffnet: false },
    { id: 1019, titel: "Kontaktformular verschickt jede Nachricht doppelt", firma: "Schreinerei Probe", person: "beni", status: "extern", vorStunden: 96, fristInStunden: 12, ausfall: false, kundeSchriebZuletzt: false, wiederGeoeffnet: true },
    { id: 1015, titel: "Frage zu den Aufrufzahlen im letzten Monat", firma: "Blumen Demo", person: null, status: "offen", vorStunden: 8, fristInStunden: 40, ausfall: false, kundeSchriebZuletzt: true, wiederGeoeffnet: false },
    { id: 1008, titel: "Bilder in der App erscheinen gedreht", firma: "Sportladen Fiktiv", person: "cleo", status: "offen", vorStunden: 120, fristInStunden: -20, ausfall: false, kundeSchriebZuletzt: true, wiederGeoeffnet: false },
];
