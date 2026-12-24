# VITAKT – Webseite

Statische Webseite ohne externe Abhängigkeiten. Alle Seiten werden aus einer
Konfiguration erzeugt.

## Ändern

1. `tools/site.config.mjs` bearbeiten (Name, Domain, E-Mail, Videos, Texte, Angebote).
2. `node tools/build.mjs` ausführen. Das Skript schreibt alle `.html`-Dateien,
   `sitemap.xml`, `robots.txt` und die Logos in `assets/` neu.

Die `.html`-Dateien nicht von Hand ändern, sie werden überschrieben.
Gestaltung: `css/style.css`. Interaktionen: `js/main.js`.

## Seiten

| Datei | Zweck |
|---|---|
| `index.html` | Startseite |
| `social-media.html`, `content-video.html`, `sichtbarkeit-google-ki.html`, `kampagnen.html` | Leistungen |
| `check.html` | Kostenloser Sichtbarkeits-Check (10 Fragen, Auswertung im Browser) |
| `ratgeber.html`, `ratgeber-*.html` | Ratgeber |
| `kampagne-vorlage.html` | Vorlage für Kampagnenseiten: kopieren, umbenennen, Platzhalter ersetzen |
| `links.html` | Link-Seite für die Profile bei Instagram, TikTok und Co. |

## Projekte

Die Projekte stehen in `tools/site.config.mjs` unter `CASES`. Jedes Projekt
bekommt automatisch eine eigene Seite (`projekt-<slug>.html`), eine Karte in
`projekte.html` und auf der Startseite (die ersten drei) sowie auf den
passenden Leistungsseiten. Bilder nach `media/projekte/` legen und bei `cover`
und `images` eintragen. Ohne Bild zeigt die Seite eine Grafik in der
Markenfarbe. Konzeptprojekte mit erfundenen Marken haben `concept: true` und
werden auf der Seite so gekennzeichnet.

## Videos einbauen

Datei nach `media/` legen (MP4, H.264, Hochformat 9:16), in
`tools/site.config.mjs` unter `REELS` bei `src` eintragen, optional ein
Vorschaubild bei `poster`, dann neu bauen.

## Vor dem Livegang

Erledigt (21.12.2026): Domain `vitakt.riadsweb.de`, E-Mail und Telefon von
riadsweb, Ansprechpartner mit Foto, LinkedIn, Showreel mit fünf Clips,
Impressum und Datenschutz (Angaben wie riadsweb.de), keine sichtbaren
Platzhalter mehr außer in der internen `kampagne-vorlage.html` (nicht verlinkt).

Noch zu tun:

- [ ] Subdomain `vitakt.riadsweb.de` bei Cloudflare anlegen und die Seite dort
      hosten (Datenschutz nennt Cloudflare als Hoster). Weg über Cloudflare Pages:
      Workers & Pages > Erstellen > Pages > Mit Git verbinden > `Rq15/Web-projects`,
      Branch `claude/project-thread-163opx`, Framework „Keins“,
      Build-Befehl `sh tools/dist.sh`, Ausgabeordner `dist`. Danach unter
      „Benutzerdefinierte Domains“ `vitakt.riadsweb.de` eintragen.
      `tools/dist.sh` lässt `entwuerfe/` weg (Dateien über 25 MiB nimmt Pages nicht an).
- [ ] Optional `formEndpoint` setzen, damit das Formular direkt sendet.
      Ohne Eintrag öffnet es das Mailprogramm des Besuchers.
- [ ] Instagram, TikTok, YouTube eintragen, sobald es VITAKT-Profile gibt
