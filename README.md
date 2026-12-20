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

Alles Offene ist auf der Seite grün gestrichelt markiert oder steht in der
Konfiguration als `PLATZHALTER`:

- [ ] `domain` und `email` in der Konfiguration
- [ ] Social-Media-Adressen (`social`)
- [ ] Name und Foto des Ansprechpartners (`owner`)
- [ ] Videos im Showreel (`REELS`)
- [ ] Bilder für die Konzeptprojekte (`CASES`), echte Kundenprojekte ergänzen
- [ ] Die vier Zusagen im Abschnitt „Messbar“ prüfen (1 Ansprechpartner,
      12 Monatsberichte usw.)
- [ ] `impressum.html` und `datenschutz.html` füllen
- [ ] Optional `formEndpoint` setzen, damit das Formular direkt sendet.
      Ohne Eintrag öffnet es das Mailprogramm des Besuchers.
