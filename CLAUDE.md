# VITAKT – Projektkontext

Webseite der Werbeagentur VITAKT („Marketing & Content, das gefunden wird“).
Sprache der Seite und der Zusammenarbeit: Deutsch, Du-Ansprache, die Agentur
spricht als „wir“.

## Arbeitsweise

- Seiten nie von Hand ändern: Inhalte in `tools/site.config.mjs`, Vorlagen in
  `tools/build.mjs`, danach `node tools/build.mjs`.
- Gestaltung in `css/style.css`, Interaktionen in `js/main.js`, keine externen
  Bibliotheken oder Schriften.
- Design-Leitmotiv: Herzschlag-Linie, Schwarz `#0a0a0a`, Neon-Lime `#c6ff3d`.
  Das interaktive Design gefällt dem Inhaber und soll bleiben.
- Keine erfundenen Zahlen, Kundenstimmen oder Referenzen. Offenes wird mit der
  Klasse `.ph` als Platzhalter markiert.
- Vor jeder Bild- oder Videogenerierung erst ein Storyboard vorlegen und die
  Freigabe abwarten.
- Rechtliche Hinweise nur, wenn ausdrücklich gefragt.

## Stand

Fertig: Startseite, vier Leistungsseiten, Ratgeber mit drei Artikeln,
Sichtbarkeits-Check, Kampagnen-Vorlage, Link-Seite, strukturierte Daten.
Offene Platzhalter stehen in `README.md` unter „Vor dem Livegang“.

## Nächstes Vorhaben

Fahrtakt (Software für Krankenfahrdienste, produktiv im Einsatz bei einem
Fahrdienst in Mainz) wird der erste Fall für VITAKT:

1. Vorhandene KI-Produktvideos ansehen und bewerten
   (`~/Documents/Videos`), Ton und Schnitt fehlen noch.
2. Kampagnenkonzept für Fahrtakt: Kernbotschaft, Videovarianten, Zielseite,
   Anzeigenplan, Kennzahlen. Projektordner:
   `~/Documents/Digitalisierung/Software/fahrtakt` und `fahrtakt-website`.
3. Kampagnenseite aus `kampagne-vorlage.html` bauen.
4. Ergebnisse als Fallstudie in den Abschnitt „Arbeiten“ der VITAKT-Seite.

Dafür fehlen noch: belegte Zeitersparnis in Stunden, ein freigegebenes Zitat
des Fahrdienstes, die Zielgruppe der Werbung.
