# VITAKT – Projektkontext

Webseite der KI-Werbeagentur VITAKT („Werbung, die keiner überspringt“).
Sprache der Seite und der Zusammenarbeit: Deutsch, Du-Ansprache. Die Seite
spricht in der Ich-Form, nicht als „wir“. Kein Foto von Riad auf der
Seite und kein Hinweis auf „nur ein Ansprechpartner“ (Riad, 01.01.2027).
Hauptangebot: Werbevideos, Produktbilder, Anzeigen schalten. Alles andere
steht eine Ebene tiefer. Keine Preise auf der Seite (Stand 25.12.2026).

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

## Kreative Richtung

VITAKT steht für Werbung, die sich wie Unterhaltung anfühlt: Kurzfilme im
Blockbuster-Look, die Welt und Stil wechseln (fotoreal, Anime, Cartoon, 8-Bit,
Sci-Fi), bis am Ende das Produkt auftaucht. Leitsatz: „Werbung, die man zu Ende
schaut“. Eigene Figuren und Welten verwenden, keine bekannten Marken oder
Charaktere. Geplant ist ein Agentur-Trailer (16:9, ca. 55 s) für den Platz
`TRAILER` in `tools/site.config.mjs`.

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
