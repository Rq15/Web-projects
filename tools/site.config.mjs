// Zentrale Einstellungen und Inhalte. Nach jeder Änderung: node tools/build.mjs

export const SITE = {
  name: 'VITAKT',
  claim: 'Werbung, die keiner überspringt',
  description: 'VITAKT ist eine KI-Werbeagentur aus Rhein-Main: Ich mache Werbevideos und Produktbilder für dein Produkt und schalte auf Wunsch die Anzeigen dazu.',
  // VITAKT läuft unter dem Dach von riadsweb
  domain: 'https://vitakt.riadsweb.de',
  email: 'info@riadsweb.de',
  phone: '0174 761 95 35',
  // Anbieter laut Impressum
  legal: { name: 'Riad Chowdhury', street: 'Rüsselsheimer Allee 40', city: '55130 Mainz', parent: 'riadsweb', parentUrl: 'https://riadsweb.de' },
  // Adresse, an die das Formular sendet. '/api/anfrage' = eigene Funktion in functions/api/anfrage.js.
  // Leer = Formular öffnet das Mailprogramm.
  formEndpoint: '/api/anfrage',
  owner: { name: 'Riad Chowdhury', role: 'Gründer', photo: '' },
  // Profil-Adressen, leere Einträge werden ausgeblendet
  social: { LinkedIn: 'https://www.linkedin.com/in/riad-chow', Instagram: '', TikTok: '', YouTube: '' },
  // false = alle als Platzhalter markierten Blöcke (Arbeiten, Kundenstimmen) verschwinden
  showPlaceholders: false,
};

// Der Agentur-Trailer oben im Showreel (Querformat 16:9)
export const TRAILER = { title: 'VITAKT – Der Trailer', tag: 'Der VITAKT-Werbefilm · 16:9 · 60 Sekunden', src: 'media/vitakt-trailer.mp4', preview: 'media/vitakt-trailer-preview.mp4', previewSmall: 'media/vitakt-trailer-preview-mobil.mp4', poster: 'media/vitakt-trailer-poster.jpg' };

// Videos: Datei nach media/ legen und hier bei src eintragen, z. B. 'media/reel-01.mp4'
export const REELS = [
  { title: 'SOELA: Serum im Morgenlicht', tag: 'Produktclip · 9:16', src: 'media/projekte/soela-clip.mp4', poster: 'media/projekte/soela-clip.jpg' },
  { title: 'Fahrtakt: Telefon und Zettel waren gestern', tag: 'Echtes Projekt · 9:16', src: 'media/fahrtakt-fahrer.mp4', preview: 'media/fahrtakt-fahrer-preview.mp4', poster: 'media/fahrtakt-fahrer.jpg' },
  { title: 'ALVEN: E-Bike durch den Frühling', tag: 'Anzeige · 9:16', src: 'media/projekte/alven-clip.mp4', poster: 'media/projekte/alven-clip.jpg' },
  { title: 'GLUTWERK: Chili-Soße im Kinolook', tag: 'Produktspot · Demo-Marke', src: 'media/glutwerk-kinospot.mp4', preview: 'media/glutwerk-reel.mp4', poster: 'media/glutwerk-kampagne-hoch.jpg' },
  { title: 'MAVERO: Technik, die man sieht', tag: 'Produktclip · 9:16', src: 'media/projekte/mavero-clip.mp4', poster: 'media/projekte/mavero-clip.jpg' },
];

export const SERVICES = [
  {
    slug: 'social-media', glow: '#ff2e6a', short: 'Plattformen & Community', num: '01', name: 'Social Media',
    teaser: 'Planung, Produktion und Veröffentlichung für Instagram, TikTok, LinkedIn und YouTube, jeden Monat im selben Rhythmus.',
    h1: 'Social Media, das <em>im Takt</em> bleibt',
    lead: 'Ich plane, produziere und veröffentliche deine Inhalte für Instagram, TikTok, LinkedIn und YouTube. Du gibst frei, ich halte den Rhythmus.',
    items: [
      ['Kanal- und Themenplan', 'Welche Plattform zu deinem Angebot passt und worüber du dort sprichst.'],
      ['Redaktionskalender', 'Vier Wochen im Voraus geplant, damit kein Beitrag in letzter Minute entsteht.'],
      ['Posts, Karussells, Kurzvideos', 'Fertig produziert, im Look deiner Marke, mit Text und Untertiteln.'],
      ['Veröffentlichung und Community', 'Ich stelle ein und beantworte Kommentare und Nachrichten nach deinen Vorgaben.'],
      ['Monatsbericht', 'Reichweite, Interaktionen und Anfragen auf einer Seite, dazu der Plan für den nächsten Monat.'],
    ],
    faq: [
      ['Welche Kanäle brauche ich?', 'Meist reichen zwei. Ich wähle danach aus, wo deine Kunden ohnehin unterwegs sind und welches Format dein Angebot am besten zeigt.'],
      ['Wie viel Zeit kostet mich das?', 'Ein Gespräch zum Start und danach eine Freigaberunde pro Monat.'],
      ['Ab wann sehe ich Ergebnisse?', 'Organische Reichweite baut sich über mehrere Monate auf. Schneller geht es mit bezahlten Anzeigen, die ich auf Wunsch parallel schalte.'],
    ],
  },
  {
    slug: 'content-video', glow: '#ff4d2e', short: 'Werbevideos, Produktbilder, Reels', num: '02', name: 'KI-Werbevideos & Bilder',
    teaser: 'Werbefilme im Kino-Look, die Welt und Stil wechseln, bis dein Produkt auftaucht. Mit KI produziert, ausgehend von einem echten Foto.',
    h1: 'Videos, die in den ersten <em>Sekunden</em> überzeugen',
    lead: 'Ich entwickle Idee, Skript und Schnitt für Reels, TikToks und Shorts. Produziert wird mit KI, ausgehend von einem echten Foto deines Produkts.',
    items: [
      ['Idee und Hook-Varianten', 'Zu jedem Video mehrere Einstiege, damit sich testen lässt, welcher die Zuschauer hält.'],
      ['Skript mit festem Aufbau', 'Hook, Versprechen, Inhalt, Handlungsaufruf. Jede Sekunde hat eine Aufgabe.'],
      ['Dreh oder KI-Produktion', 'Aufnahmen vor Ort, Bildschirmaufnahmen oder KI-generierte Szenen.'],
      ['Schnitt mit Untertiteln', 'Hochformat 9:16 für Social Media, auf Wunsch zusätzlich 16:9 für Webseite und YouTube.'],
      ['Varianten zum Testen', 'Gleiches Video, andere ersten Sekunden. Die bessere Version bekommt das Budget.'],
    ],
    builder: true,
    faq: [
      ['Echte Aufnahmen oder KI?', 'Beides hat seinen Platz. Menschen und echte Orte werden gedreht, Produktwelten und Szenen, die ein Dreh nicht hergibt, entstehen mit KI.'],
      ['Wie lang sollte ein Video sein?', 'Kurzvideos bleiben meist unter einer Minute. Auswertungen des Videoanbieters Wistia zeigen, dass viele Zuschauer um die 60-Sekunden-Marke abspringen.'],
      ['Kann ich die Videos auch für Anzeigen nutzen?', 'Ja. Ich liefere die Dateien so, dass sie organisch und als Anzeige laufen können.'],
    ],
  },
  {
    slug: 'sichtbarkeit-google-ki', glow: '#3fc1a5', short: 'Google, Maps, KI-Antworten', num: '03', name: 'Google & KI-Sichtbarkeit',
    teaser: 'Damit dein Unternehmen auftaucht, wenn jemand googelt oder ChatGPT, Gemini und Perplexity nach einer Empfehlung fragt.',
    h1: 'Gefunden werden: bei Google und in <em>KI-Antworten</em>',
    lead: 'Immer mehr Menschen fragen einen KI-Assistenten statt eine Suchmaschine. Ich sorge dafür, dass dein Unternehmen an beiden Stellen genannt wird.',
    items: [
      ['Bestandsaufnahme', 'Wo du heute auftauchst: Google-Suche, Google Maps, ChatGPT, Gemini, Perplexity.'],
      ['Eine Seite je Leistung', 'Jedes Angebot bekommt eine eigene Seite mit genug Text, um dafür gefunden zu werden.'],
      ['Texte, die Fragen beantworten', 'Die Antwort steht am Anfang des Abschnitts, die Erklärung danach.'],
      ['Strukturierte Daten', 'Maschinenlesbare Angaben zu Unternehmen, Leistungen und häufigen Fragen.'],
      ['Unternehmensprofil und Bewertungen', 'Gepflegter Google-Eintrag, einheitliche Angaben in Verzeichnissen, ein Ablauf für neue Bewertungen.'],
    ],
    faq: [
      ['Ist KI-Optimierung etwas anderes als Suchmaschinenoptimierung?', 'Im Kern nicht. Laut Google muss eine Seite indexiert und in der normalen Suche auffindbar sein, damit sie in den KI-Antworten verlinkt werden kann.'],
      ['Brauche ich eine llms.txt-Datei?', 'Bisher spricht wenig dafür. Eine Ahrefs-Auswertung von 137.000 Webseiten fand bei 97 Prozent dieser Dateien keinen einzigen Zugriff.'],
      ['Wie misst du, ob es wirkt?', 'Über die Suchanfragen in der Google Search Console und über feste Testfragen an die KI-Assistenten, die ich jeden Monat stelle und dokumentiere.'],
    ],
  },
  {
    slug: 'kampagnen', glow: '#ffb02e', short: 'Idee bis Auswertung', num: '04', name: 'Kampagnen & Anzeigen',
    teaser: 'Von der Idee über Video und Landingpage bis zur Auswertung: eine Kampagne für ein Produkt, ein Angebot oder einen Start.',
    h1: 'Kampagnen von der Idee bis zur <em>Auswertung</em>',
    lead: 'Für ein Produkt, ein Angebot oder eine Eröffnung baue ich alles aus einer Hand: Leitidee, Videos, Landingpage und Anzeigen auf Meta, Google und TikTok.',
    items: [
      ['Kampagnenidee und Leitvideo', 'Ein Gedanke, der sich durch alle Formate zieht.'],
      ['Landingpage mit einem Ziel', 'Eine Seite, eine Handlung. Der Text passt zur Anzeige, über die der Besucher kommt.'],
      ['Anzeigen', 'Aufgesetzt und betreut auf Meta, Google und TikTok.'],
      ['Messung', 'Jeder Link ist markiert, damit klar ist, welches Video welche Anfrage gebracht hat.'],
      ['Auswertung', 'Nach der Laufzeit ein Bericht mit dem, was sich in der nächsten Runde ändert.'],
    ],
    faq: [
      ['Wie viel Budget brauche ich?', 'Das hängt vom Ziel ab. Vor dem Start legen wir beide ein Tagesbudget fest und einen Punkt, an dem eine Anzeige abgeschaltet wird.'],
      ['Brauche ich eine eigene Landingpage?', 'Ja. Besucher aus einer Anzeige sollen genau das wiederfinden, was die Anzeige versprochen hat, und nur eine Sache tun können.'],
      ['Kann ich nur ein einzelnes Video buchen?', 'Ja. Viele starten mit einem Video und einer Anzeige und bauen aus, wenn die Zahlen stimmen.'],
    ],
  },
  {
    slug: 'marke-design', num: '05', name: 'Marke & Design', glow: '#4a7dff', short: 'Identität & Gestaltung',
    teaser: 'Wofür du stehst, wie du klingst und wie du aussiehst: Positionierung, Logo, Farben, Schrift und alles, was gedruckt oder gezeigt wird.',
    h1: 'Eine Marke, die man <em>wiedererkennt</em>',
    lead: 'Ich schärfe, wofür dein Unternehmen steht, und übersetze das in ein Erscheinungsbild, das auf dem Etikett genauso funktioniert wie im Reel.',
    items: [
      ['Markenkern in einem Satz', 'Was dich von anderen unterscheidet, so formuliert, dass es jeder im Team sagen kann.'],
      ['Logo und Wortmarke', 'Neu entwickelt oder behutsam modernisiert, für klein und groß, hell und dunkel.'],
      ['Farben, Schrift, Bildsprache', 'Ein System statt Einzelstücke, damit jeder Beitrag sofort nach dir aussieht.'],
      ['Verpackung, Etikett, Print', 'Geschäftsausstattung, Etiketten, Flyer und Messewände im selben Look.'],
      ['Markenhandbuch', 'Alle Regeln auf wenigen Seiten, damit auch Dritte richtig mit deiner Marke arbeiten.'],
    ],
    faq: [
      ['Brauche ich gleich ein komplettes Rebranding?', 'Nicht unbedingt. Oft reicht es, Logo und Farben zu schärfen und alles Weitere daran auszurichten.'],
      ['Wie läuft die Entwicklung ab?', 'Ein Gespräch zum Markenkern, danach zwei bis drei Richtungen zur Auswahl. Die gewählte arbeite ich bis ins Detail aus.'],
      ['Bekomme ich die Dateien?', 'Ja. Du bekommst alle Logos und Vorlagen in den gängigen Formaten und die Rechte daran.'],
    ],
  },
  {
    slug: 'websites', num: '06', name: 'Websites', glow: '#9b6bff', short: 'Digitale Auftritte',
    teaser: 'Schnelle, klare Websites und Landingpages, die deine Marke zeigen, Fragen beantworten und aus Besuchern Anfragen machen.',
    h1: 'Websites, die <em>Anfragen</em> bringen',
    lead: 'Ich plane, gestalte und baue deine Website: mit einer Seite je Leistung, Texten, die Fragen beantworten, und einem klaren Weg zur Anfrage.',
    items: [
      ['Aufbau und Inhalte', 'Welche Seiten es braucht und was auf jeder stehen muss, bevor ein Pixel gestaltet wird.'],
      ['Design im Look deiner Marke', 'Ruhig, klar und für das Handy zuerst gedacht.'],
      ['Schnell und sauber gebaut', 'Kurze Ladezeiten, strukturierte Daten und alles, was Google und KI-Assistenten lesen können.'],
      ['Landingpages für Kampagnen', 'Eine Seite, ein Ziel, passend zur Anzeige, über die der Besucher kommt.'],
      ['Pflege und Auswertung', 'Auf Wunsch kümmere ich mich um Änderungen und zeige dir jeden Monat, woher die Anfragen kommen.'],
    ],
    faq: [
      ['Wie lange dauert eine neue Website?', 'Das hängt vom Umfang ab. Nach dem ersten Gespräch bekommst du einen Zeitplan mit festen Terminen.'],
      ['Kann ich Inhalte selbst ändern?', 'Ja. Ich richte es so ein, dass du Texte und Bilder ohne Programmierkenntnisse anpassen kannst.'],
      ['Ist meine Website danach bei Google zu finden?', 'Ich baue sie so, dass Suchmaschinen sie gut lesen können. Für bessere Plätze kombinierst du sie mit der Leistung Google- und KI-Sichtbarkeit.'],
    ],
  },
];

export const PACKAGES = [
  {
    // price: optional, z. B. 'ab 390 €'. Leer = "Fester Preis nach dem Erstgespräch"
    // Inhalte wie im Angebot (Bilder-Set, Start-Set, Werbespot). Preise vorerst nicht auf der Seite.
    name: 'Bilder-Set', kind: 'Produktbilder', price: '',
    text: 'Werbebilder für dein Produkt, aus deinem eigenen Foto entwickelt.',
    points: ['25 Bilder in 5 Formaten', 'Fertig für Webseite, Beitrag und Story', '2 Korrekturrunden'],
    cta: 'Bilder-Set anfragen',
  },
  {
    name: 'Start-Set', kind: 'Bilder und Video', featured: true,
    text: 'Bilder und ein kurzes Werbevideo, mit dem du sofort Anzeigen testen kannst.',
    points: ['25 Bilder in 5 Formaten', '1 Video bis 20 Sekunden mit Musik', '3 verschiedene Anfänge zum Testen', '2 Korrekturrunden'],
    cta: 'Start-Set anfragen',
  },
  {
    name: 'Werbespot', kind: 'Werbevideo',
    text: 'Ein Spot, der eine Geschichte erzählt und am Ende dein Produkt zeigt.',
    points: ['Spot bis 45 Sekunden mit Geschichte und Sprecher', 'Kurzfassung mit 15 Sekunden', '10 Bilder', '2 Korrekturrunden'],
    cta: 'Werbespot anfragen',
  },
];

export const FAQ = [
  ['Für wen ist VITAKT gedacht?', 'Für Betriebe, die ein Produkt oder ein Angebot zeigen wollen: vom Hofladen über das Café bis zum Onlineshop. Die Branche ist zweitrangig. Wichtig ist, dass es etwas gibt, das man zeigen kann.'],
  ['Was brauchst du von mir?', 'Ein Foto deines Produkts, ein Handyfoto reicht, und ein kurzes Gespräch über Ziel und Zielgruppe. Den Rest übernehme ich.'],
  ['Was kostet die Zusammenarbeit?', 'Das hängt vom Umfang ab. Nach dem ersten Gespräch bekommst du ein Angebot mit festem Preis, bevor irgendetwas startet.'],
  ['Wie läuft der Start ab?', 'Ein Gespräch, danach bekommst du ein Storyboard und den festen Preis. Erst wenn du beides freigibst, beginnt die Produktion.'],
  ['Arbeitest du mit KI?', 'Ja. Bilder und Videos entstehen mit KI, ausgehend von einem echten Foto deines Produkts. Ich prüfe jedes Ergebnis von Hand, und nichts wird veröffentlicht, bevor du es freigegeben hast.'],
  ['Warum nicht selbst mit einem KI-Tool?', 'Für ein einzelnes Bild reicht ein kostenloses Tool oft aus. Ich übernehme, was danach kommt: die Idee, eine Bildreihe aus einem Guss, das Video mit Schnitt und Ton, die Prüfung, ob Etikett, Form und Größe deines Produkts stimmen, und auf Wunsch die Anzeigen.'],
  ['Wie sehe ich, ob es wirkt?', 'Wenn ich die Anzeigen für dich schalte, bekommst du eine Auswertung: was es gekostet hat, wie viele Menschen es gesehen haben und was daraus geworden ist. Ohne Anzeigen bekommst du die fertigen Dateien und entscheidest selbst.'],
];

export const ARTICLES = [
  {
    slug: 'ratgeber-ki-antworten',
    title: 'Wie dein Unternehmen in KI-Antworten auftaucht',
    desc: 'Was ChatGPT, Gemini und Perplexity brauchen, um ein Unternehmen zu nennen, und welche fünf Schritte du selbst gehen kannst.',
    minutes: 4,
    body: `
<p class="lead">Kurz gesagt: KI-Assistenten nennen Unternehmen, über die sie im Netz klare und übereinstimmende Informationen finden. Die Grundlage dafür ist dieselbe wie für Google.</p>
<h2>Was Google dazu sagt</h2>
<p>Google hat 2026 klargestellt, dass für die KI-Antworten in der Suche dieselben Regeln gelten wie für die normale Suche. Eine Seite muss indexiert und auffindbar sein, damit sie dort verlinkt werden kann. Ein eigenes Markup für KI gibt es nicht.</p>
<h2>Fünf Schritte</h2>
<ol>
<li><strong>Eine Seite je Leistung.</strong> Ein Assistent kann nur zitieren, was irgendwo steht. Eine einzelne Startseite mit sechs Stichworten reicht dafür nicht.</li>
<li><strong>Antwort zuerst.</strong> Stell die Frage als Überschrift und beantworte sie im ersten Satz darunter. Die Erklärung folgt danach.</li>
<li><strong>Gleiche Angaben überall.</strong> Name, Adresse, Leistungen und Öffnungszeiten sollten auf Webseite, Google-Unternehmensprofil und in Verzeichnissen übereinstimmen.</li>
<li><strong>Crawler nicht aussperren.</strong> Prüfe in der Datei robots.txt, ob die Zugriffe von Suchmaschinen und KI-Diensten erlaubt sind.</li>
<li><strong>Erwähnungen sammeln.</strong> Bewertungen, Branchenverzeichnisse und Berichte auf anderen Seiten zeigen, dass es dich gibt und was andere über dich sagen.</li>
</ol>
<h2>Was du dir sparen kannst</h2>
<p>Eine llms.txt-Datei wird oft empfohlen. Eine Ahrefs-Auswertung von 137.000 Webseiten fand allerdings bei 97 Prozent dieser Dateien keinen einzigen Zugriff.</p>
<h2>Wie du es prüfst</h2>
<p>Schreib fünf Fragen auf, die ein Kunde stellen würde, etwa „Wer macht in [Ort] gute [Leistung]?“. Stell sie einmal im Monat mehreren Assistenten und notiere, ob und wie du genannt wirst. Eine Rangliste wie bei Google gibt es dort nicht; es zählt, wie häufig du vorkommst.</p>`,
    sources: [
      ['Wikipedia: Generative engine optimization', 'https://en.wikipedia.org/wiki/Generative_engine_optimization'],
      ['WordStream: Google AI search guidelines', 'https://wordstream.com/blog/google-ai-search-guidelines'],
      ['DEV: What AI Overviews mean for your small business website in 2026', 'https://dev.to/rverwey/what-ai-overviews-mean-for-your-small-business-website-in-2026-49d7'],
    ],
  },
  {
    slug: 'ratgeber-hook',
    title: 'Die ersten drei Sekunden: So baust du einen Hook',
    desc: 'Der Aufbau eines Kurzvideos von der ersten Sekunde bis zum Handlungsaufruf, mit vier Einstiegen zum Ausprobieren.',
    minutes: 3,
    body: `
<p class="lead">Kurz gesagt: Ob jemand ein Kurzvideo ansieht, entscheidet sich nach zwei bis drei Sekunden. Deshalb beginnt die Arbeit am Video mit dem ersten Satz und dem ersten Bild.</p>
<h2>Der Aufbau</h2>
<ol>
<li><strong>Sekunde 0 bis 3: Hook.</strong> Ein Bild oder Satz, der eine Frage im Kopf auslöst.</li>
<li><strong>Sekunde 3 bis 5: Versprechen.</strong> Was der Zuschauer bekommt, wenn er dranbleibt.</li>
<li><strong>Mitte: Inhalt.</strong> Ein Gedanke pro Video. Alles Weitere wird ein eigenes Video.</li>
<li><strong>Ende: Handlungsaufruf.</strong> Eine einzige Bitte: folgen, Link öffnen oder schreiben.</li>
</ol>
<h2>Vier Einstiege</h2>
<ul>
<li><strong>Offene Frage:</strong> „Warum verkauft dieses Café mittags mehr als abends?“</li>
<li><strong>Klare Behauptung:</strong> „Diese Einstellung kostet dich jeden Tag Anfragen.“</li>
<li><strong>Mitten in der Handlung:</strong> Das Video beginnt mit dem Ergebnis, die Erklärung kommt danach.</li>
<li><strong>Bruch mit der Erwartung:</strong> ein Bild oder Ton, den man an dieser Stelle nicht erwartet.</li>
</ul>
<h2>Testen statt raten</h2>
<p>Belastbare Zahlen dazu, welcher Einstieg am besten hält, sind dünn; die meisten Angaben stammen von Werkzeug-Anbietern. Verlässlicher ist der eigene Test: dasselbe Video mit zwei verschiedenen Anfängen veröffentlichen und nach einer Woche vergleichen, wie viele Zuschauer nach drei Sekunden noch dabei waren.</p>`,
    sources: [
      ['Sendible: Video Hook Ideas', 'https://www.sendible.com/insights/video-hook-ideas'],
      ['Opus: YouTube Shorts Hook Formulas', 'https://www.opus.pro/blog/youtube-shorts-hook-formulas'],
      ['Clutch: What makes viewers watch', 'https://clutch.co/resources/what-makes-viewers-watch'],
    ],
  },
  {
    slug: 'ratgeber-landingpage',
    title: 'Eine Kampagne, eine Seite, ein Ziel',
    desc: 'Warum eine Kampagne ihre eigene Landingpage braucht und was auf dieser Seite stehen muss.',
    minutes: 3,
    body: `
<p class="lead">Kurz gesagt: Wer über ein Video oder eine Anzeige kommt, soll auf einer Seite landen, die genau dieses Versprechen fortsetzt und nur eine Handlung anbietet.</p>
<h2>Eine Handlung</h2>
<p>Jeder zusätzliche Knopf gibt dem Besucher einen Grund, etwas anderes zu tun. Eine Kampagnenseite hat deshalb ein Ziel: anfragen, buchen oder kaufen. Menü und Nebenwege bleiben weg.</p>
<h2>Dieselbe Botschaft wie in der Anzeige</h2>
<p>Überschrift und Bild der Seite sollten zu dem passen, was der Besucher gerade im Video gesehen hat. Weicht die Seite ab, wirkt das wie ein falscher Link.</p>
<h2>Video oben, Text daneben</h2>
<p>Ein Video im Kopf der Seite zieht Aufmerksamkeit, doch längst nicht jeder drückt auf Abspielen, und viele schauen ohne Ton. Die Überschrift muss das Angebot deshalb auch ohne Video erklären. Für die Länge gilt: Auswertungen von Wistia zeigen, dass viele Zuschauer um die 60-Sekunden-Marke abspringen.</p>
<h2>Der Aufruf gehört auch ins Video</h2>
<p>Der Handlungsaufruf steht auf der Seite und kommt im Video selbst vor, entweder dauerhaft eingeblendet oder am Ende.</p>
<p>Genau so baue ich Kampagnenseiten: ein Video, ein Angebot, eine Handlung. <a href="kampagnen.html">Mehr zu Kampagnen &amp; Anzeigen</a>.</p>`,
    sources: [
      ['HubSpot: Landing page best practices', 'https://blog.hubspot.com/marketing/landing-page-best-practices'],
      ['Unbounce: The benefits of using video on landing pages', 'https://unbounce.com/landing-page-articles/the-benefits-of-using-video-on-landing-pages/'],
      ['Search Engine Journal: Landing page video best practices', 'https://www.searchenginejournal.com/landing-page-video-best-practices/281515/'],
    ],
  },
];

// Sichtbarkeits-Check: Fragen mit Tipp, falls die Antwort nicht "Ja" ist
export const CHECK = [
  ['Google', 'Hat dein Unternehmen ein vollständig ausgefülltes Google-Unternehmensprofil?', 'Lege das Profil an oder ergänze Leistungen, Öffnungszeiten und Fotos.'],
  ['Google', 'Kommen regelmäßig neue Bewertungen dazu, und antwortest du darauf?', 'Bitte nach jedem abgeschlossenen Auftrag um eine Bewertung und beantworte jede.'],
  ['Google', 'Gibt es auf deiner Webseite für jede Leistung eine eigene Seite?', 'Gib jedem Angebot eine eigene Seite mit mindestens ein paar Absätzen Text.'],
  ['Google', 'Lädt deine Webseite auf dem Handy schnell und ist gut bedienbar?', 'Prüfe die Seite mit dem kostenlosen Werkzeug PageSpeed Insights von Google.'],
  ['KI', 'Beantwortet deine Webseite die häufigsten Kundenfragen in klaren Sätzen?', 'Sammle die zehn häufigsten Fragen und beantworte jede in zwei bis drei Sätzen.'],
  ['KI', 'Stimmen Name, Adresse und Leistungen überall im Netz überein?', 'Gleiche Webseite, Google-Profil und Verzeichnisse miteinander ab.'],
  ['KI', 'Wird dein Unternehmen auf anderen Webseiten erwähnt?', 'Trage dich in Branchenverzeichnisse ein und biete lokalen Medien oder Partnern Beiträge an.'],
  ['Content', 'Veröffentlichst du mindestens einmal pro Woche auf Social Media?', 'Lege einen festen Tag fest und plane vier Wochen im Voraus.'],
  ['Content', 'Nutzt du Kurzvideos wie Reels, TikToks oder Shorts?', 'Starte mit einem Video pro Woche zu einer Kundenfrage.'],
  ['Content', 'Prüfst du jeden Monat, welche Inhalte Anfragen gebracht haben?', 'Notiere monatlich Reichweite, Anfragen und die drei besten Beiträge.'],
];

// Projekte: freie Konzeptprojekte mit erfundenen Marken. Sie zeigen die Arbeitsweise,
// und sind auf der Seite als Konzeptprojekt gekennzeichnet. Echte Kundenprojekte kommen dazu,
// sobald sie freigegeben sind (dann concept: false).
// img: Bilder in media/projekte/. Leere Einträge zeigen eine Grafik in der Markenfarbe.
export const CASES = [
  {
    slug: 'mavero', brand: 'MAVERO', concept: true, year: '2026', color: '#4a7dff', ink: '#eef2ff',
    industry: 'Maschinenbau', areas: ['Marke & Design', 'Websites'],
    title: 'Rebranding und Website für MAVERO Antriebstechnik',
    tagline: ['Präzision sieht man nicht.', 'Bis jetzt.'],
    cover: 'media/projekte/mavero-key.jpg',
    clip: 'media/projekte/mavero-clip.mp4', clipPoster: 'media/projekte/mavero-clip.jpg',
    images: [
      { src: 'media/projekte/mavero-key.jpg', alt: 'Getriebemotor mit MAVERO-Wortmarke auf Stahlpodest in dunkler Werkhalle' },
      { video: 'media/projekte/mavero-clip.mp4', poster: 'media/projekte/mavero-clip.jpg', vertical: true, alt: 'Kurzer Werbeclip im Hochformat, 5 Sekunden' },
      { src: 'media/projekte/mavero-stationery.jpg', alt: 'Geschäftsausstattung: Briefbogen, Visitenkarten und Mappe in Graphit und Signalblau', half: true },
      { src: 'media/projekte/mavero-web.jpg', alt: 'Neue Website auf dem Laptop: „Bewegung, auf die man sich verlässt.“', half: true },
    ],
    steps: [
      ['Ausgangslage', 'Ein Mittelständler baut Antriebe, die in halb Europa laufen. Logo, Prospekte und Website stammen aus drei Jahrzehnten, und Bewerber wie Einkäufer sehen das.'],
      ['Strategie', 'Ein Satz als Fundament: „Bewegung, auf die man sich verlässt.“ Daraus entstehen Bildsprache, Ton und der Aufbau der Website.'],
      ['Identität', 'Eine Wortmarke mit klarer Kante, Signalblau als Leitfarbe und technische Zeichnungen als grafisches Element statt Stockfotos.'],
      ['Umsetzung', 'Geschäftsausstattung, Produktdatenblätter, Messewand und eine Website mit einer eigenen Seite je Produktlinie.'],
      ['Ziel', 'Mehr qualifizierte Anfragen über die Website und ein Auftritt, der zur Qualität der Produkte passt.'],
    ],
    deliverables: ['Markenkern', 'Wortmarke', 'Geschäftsausstattung', 'Website'],
  },
  {
    slug: 'holzbau-lindtal', brand: 'Holzbau Lindtal', concept: true, year: '2026', color: '#d9a066', ink: '#1d140b',
    industry: 'Handwerk & Bau', areas: ['Social Media', 'KI-Werbevideos & Bilder'],
    title: 'Recruiting über Social Media für Holzbau Lindtal',
    tagline: ['Gesucht: Leute, die anpacken.', 'Gefunden: im Feed.'],
    cover: 'media/projekte/lindtal-key.jpg',
    clip: 'media/projekte/lindtal-clip.mp4', clipPoster: 'media/projekte/lindtal-clip.jpg',
    images: [
      { src: 'media/projekte/lindtal-key.jpg', alt: 'Zimmerer auf dem Dachstuhl im Morgenlicht' },
      { video: 'media/projekte/lindtal-clip.mp4', poster: 'media/projekte/lindtal-clip.jpg', vertical: true, alt: 'Kurzer Werbeclip im Hochformat, 5 Sekunden' },
      { src: 'media/projekte/lindtal-phone.jpg', alt: 'Kurzvideo von der Baustelle mit Untertitel „Abends steht ein Haus.“', half: true },
      { src: 'media/projekte/lindtal-banner.jpg', alt: 'Bauzaunbanner: „Gesucht: Leute, die anpacken.“', half: true },
    ],
    steps: [
      ['Ausgangslage', 'Volle Auftragsbücher, aber zu wenige Hände. Anzeigen in Jobportalen bringen kaum Bewerbungen von jungen Fachkräften.'],
      ['Strategie', 'Dorthin gehen, wo Azubis und Gesellen ohnehin sind. Statt Anzeigentext gibt es echte Baustellen, echte Leute und das Gefühl, abends ein Haus stehen zu sehen.'],
      ['Identität', 'Ein wiedererkennbarer Look für alle Videos: Holz, Morgenlicht, kurze Sätze in großen Untertiteln.'],
      ['Umsetzung', 'Monatlicher Redaktionsplan, Kurzvideos von der Baustelle und eine Bewerbungsseite, die in einer Minute ausgefüllt ist.'],
      ['Ziel', 'Mehr Bewerbungen über Social Media, gezählt über die Bewerbungsseite Monat für Monat.'],
    ],
    deliverables: ['Redaktionsplan', 'Kurzvideos', 'Bewerbungsseite'],
  },
  {
    slug: 'soela', brand: 'SOELA Skin', concept: true, year: '2026', color: '#f0b8a8', ink: '#2a1612',
    industry: 'Beauty & Kosmetik', areas: ['KI-Werbevideos & Bilder', 'Kampagnen & Anzeigen'],
    title: 'Produktlaunch für SOELA Skin',
    tagline: ['Ein Serum. Drei Welten.', 'Ein Launch.'],
    cover: 'media/projekte/soela-key.jpg',
    clip: 'media/projekte/soela-clip.mp4', clipPoster: 'media/projekte/soela-clip.jpg',
    images: [
      { src: 'media/projekte/soela-key.jpg', alt: 'SOELA-Serum auf Pastellsockel mit harten Sonnenschatten' },
      { video: 'media/projekte/soela-clip.mp4', poster: 'media/projekte/soela-clip.jpg', vertical: true, alt: 'Kurzer Werbeclip im Hochformat, 5 Sekunden' },
      { src: 'media/projekte/soela-desert.jpg', alt: 'Serum vor Wüstensand und blauem Himmel', half: true },
      { src: 'media/projekte/soela-shop.jpg', alt: 'Shop-Produktseite mit Knopf „Vorbestellen“', half: true },
    ],
    steps: [
      ['Ausgangslage', 'Eine junge Naturkosmetik-Marke bringt ihr erstes Serum auf den Markt. Das Budget reicht für einen Launch, nicht für drei Fotoproduktionen.'],
      ['Strategie', 'Ein Spot, der durch drei Welten reist und am Ende im Badezimmer landet. Jede Welt wird zusätzlich ein eigenes Reel.'],
      ['Identität', 'Weiche Pastelltöne, harte Sonnenschatten und viel Raum um das Produkt.'],
      ['Umsetzung', 'Launchspot, Reels, Produktbilder für den Shop und Anzeigen auf Instagram und TikTok.'],
      ['Ziel', 'Vorbestellungen in der Launchwoche, gemessen im Shop und über markierte Anzeigenlinks.'],
    ],
    deliverables: ['Launchspot', 'Reels', 'Produktbilder', 'Anzeigen'],
  },
  {
    slug: 'physio-auenblick', brand: 'Physio Auenblick', concept: true, year: '2026', color: '#3fc1a5', ink: '#06231d',
    industry: 'Gesundheit', areas: ['Websites', 'Google & KI-Sichtbarkeit'],
    title: 'Website und Sichtbarkeit für Physio Auenblick',
    tagline: ['Rücken kaputt? Erst googeln.', 'Dann uns finden.'],
    cover: 'media/projekte/physio-key.jpg',
    clip: 'media/projekte/physio-clip.mp4', clipPoster: 'media/projekte/physio-clip.jpg',
    images: [
      { src: 'media/projekte/physio-key.jpg', alt: 'Heller Behandlungsraum mit Petrol-Akzent' },
      { video: 'media/projekte/physio-clip.mp4', poster: 'media/projekte/physio-clip.jpg', vertical: true, alt: 'Kurzer Werbeclip im Hochformat, 5 Sekunden' },
      { src: 'media/projekte/physio-booking.jpg', alt: 'Online-Terminbuchung auf dem Smartphone', half: true },
      { src: 'media/projekte/physio-web.jpg', alt: 'Neue Website auf dem Tablet: „Wieder schmerzfrei bewegen.“', half: true },
    ],
    steps: [
      ['Ausgangslage', 'Eine Physiotherapie-Praxis mit gutem Ruf und alter Website. Neue Patienten kommen fast nur über Empfehlungen, bei Google und in KI-Antworten taucht die Praxis kaum auf.'],
      ['Strategie', 'Jede Behandlung bekommt eine eigene Seite, die die häufigsten Fragen der Patienten in klaren Sätzen beantwortet.'],
      ['Identität', 'Ruhige Farben, viel Weißraum und echte Fotos aus der Praxis statt Symbolbildern.'],
      ['Umsetzung', 'Neue Website mit Online-Terminbuchung, gepflegtes Google-Unternehmensprofil, strukturierte Daten und ein Ablauf für neue Bewertungen.'],
      ['Ziel', 'Mehr neue Patienten über die Suche, gemessen in der Google Search Console und mit festen Testfragen an KI-Assistenten.'],
    ],
    deliverables: ['Website', 'Terminbuchung', 'Google-Profil', 'Strukturierte Daten'],
  },
  {
    slug: 'alven', brand: 'ALVEN E-Bikes', concept: true, year: '2026', color: '#ff8a3d', ink: '#1f0c00',
    industry: 'E-Commerce', areas: ['Kampagnen & Anzeigen', 'KI-Werbevideos & Bilder', 'Websites'],
    title: 'Kampagne zum Saisonstart für ALVEN E-Bikes',
    tagline: ['Der Winter ist vorbei.', 'Die Ausreden auch.'],
    cover: 'media/projekte/alven-key.jpg',
    clip: 'media/projekte/alven-clip.mp4', clipPoster: 'media/projekte/alven-clip.jpg',
    images: [
      { src: 'media/projekte/alven-key.jpg', alt: 'E-Bike mit orangem Rahmen in Fahrt durch eine Frühlingsstraße' },
      { video: 'media/projekte/alven-clip.mp4', poster: 'media/projekte/alven-clip.jpg', vertical: true, alt: 'Kurzer Werbeclip im Hochformat, 5 Sekunden' },
      { src: 'media/projekte/alven-poster.jpg', alt: 'Plakat an der Haltestelle: „Der Winter ist vorbei. Die Ausreden auch.“', half: true },
      { src: 'media/projekte/alven-landing.jpg', alt: 'Landingpage mit Knopf „Probefahrt buchen“', half: true },
    ],
    steps: [
      ['Ausgangslage', 'Ein Onlinehändler für E-Bikes will zum Frühjahr mehr Probefahrten verkaufen. Die bisherigen Anzeigen zeigen Räder vor weißem Hintergrund und gehen im Feed unter.'],
      ['Strategie', 'Eine Leitidee für alle Formate: Ausreden, die mit dem Rad verschwinden. Jede Anzeige beginnt mit einer Ausrede und endet mit einer Fahrt.'],
      ['Identität', 'Kräftiges Orange, Bewegungsunschärfe und Untertitel, die auch ohne Ton funktionieren.'],
      ['Umsetzung', 'Leitvideo, vier Varianten zum Testen, eine Landingpage mit einem Ziel und Anzeigen auf Meta, Google und TikTok.'],
      ['Ziel', 'Gebuchte Probefahrten, gemessen je Anzeige und Variante. Die beste Variante bekommt das Budget.'],
    ],
    deliverables: ['Leitvideo', 'Testvarianten', 'Landingpage', 'Anzeigen'],
  },
  {
    slug: 'glutwerk', brand: 'GLUTWERK', concept: true, year: '2026', color: '#e0442b', ink: '#fff3e6',
    industry: 'Food & Beverage', areas: ['Marke & Design', 'KI-Werbevideos & Bilder'],
    title: 'Vom Handyfoto zum Kinospot für GLUTWERK',
    tagline: ['Ein Handyfoto.', 'Eine Flasche.', 'Ein Kinospot.'],
    cover: 'media/projekte/glutwerk-key.jpg',
    images: [
      { src: 'media/projekte/glutwerk-key.jpg', alt: 'GLUTWERK-Flasche mit neuem Kraftpapier-Etikett zwischen fliegenden Chilis auf dunkler Steinplatte' },
      { video: 'media/glutwerk-kinospot.mp4', poster: 'media/projekte/glutwerk-spot-poster.jpg', alt: 'Produktspot GLUTWERK, 10 Sekunden, 16:9' },
      { src: 'media/projekte/glutwerk-detail.jpg', alt: 'Nahaufnahme des Etiketts mit Schriftzug, Flamme und Chili', half: true },
      { src: 'media/projekte/glutwerk-hoch.jpg', alt: 'Hochformat-Motiv für Reels und Stories', tall: true },
    ],
    steps: [
      ['Ausgangslage', 'Eine kleine Soßenmanufaktur hat ein gutes Produkt und ein Handyfoto aus der Küche. Für Social Media und den Onlineshop fehlen Bilder, die so scharf aussehen, wie die Soße schmeckt.'],
      ['Strategie', 'Die Flasche wird zur Hauptfigur: dunkle Bühne, Glut, fliegende Chilis. Ein Look, der im Feed sofort auffällt und sich durch alle Formate zieht.'],
      ['Identität', 'Ein neues Etikett auf Kraftpapier mit handgeschriebenem Schriftzug und gezeichneter Chili. Die Marke soll nach Manufaktur aussehen, nicht nach Konzern.'],
      ['Umsetzung', 'Aus dem Handyfoto entstehen ein Kampagnenbild in 4K, ein Produktspot in 16:9 und eine Hochformat-Fassung für Reels und Stories.'],
      ['Ziel', 'Mehr Besuche im Shop über Social Media. Jedes Format bekommt einen eigenen markierten Link, damit sichtbar wird, was wirkt.'],
    ],
    deliverables: ['Etikett', 'Key Visual 4K', 'Produktspot 16:9', 'Reel 9:16'],
  },
];

// Englische Seite (en.html) für Betriebe in Großbritannien. Keine Preise, Beispiele sind Konzeptmarken.
export const EN = {
  title: 'VITAKT – AI ads made from a photo of your product',
  desc: 'I turn one photo of your product into ad pictures and short videos for small businesses in the UK. For your first video you watch a preview and only pay if you like it.',
  work: [
    { img: 'media/projekte/soela-desert.jpg', video: '', name: 'Ad pictures', text: 'Your product in a scene that suits it, for your website, posts and stories.', alt: 'Hand holding a serum bottle against desert sand and blue sky' },
    { img: 'media/projekte/alven-clip.jpg', video: 'media/projekte/alven-clip.mp4', name: 'Short videos', text: 'Vertical clips for Reels, TikTok and Shorts. The first three seconds do the work.', alt: 'E-bike rider in spring, still from an ad clip' },
    { img: 'media/projekte/mavero-key.jpg', video: '', name: 'Running the ads', text: 'If you like, I set up the ads on Meta, TikTok or Google and show you what came of them.', alt: 'Industrial gearbox in studio light, key picture for a concept brand' },
  ],
  steps: [
    ['Photo', 'You send a photo of your product. One from your phone is fine.', 'you'],
    ['Storyboard', 'You see every scene before anything is made, and you know what it will cost.', 'your OK'],
    ['Production', 'I make the pictures and the video with AI and check shape, label and size against your photo.', 'AI'],
    ['Files', 'You watch a preview first. If you like it, you get the finished files. Nothing goes public until you say so.', 'yours'],
  ],
  packages: [
    { name: 'Picture set', kind: 'Ad pictures', text: 'Ad pictures of your product, built from your own photo.', points: ['25 pictures in 5 formats', 'Ready for website, posts and stories', '2 rounds of changes'] },
    { name: 'Starter set', kind: 'Pictures and video', featured: true, text: 'Pictures and a short video, so you can test ads straight away.', points: ['25 pictures in 5 formats', '1 video of up to 20 seconds with music', '3 different openings to test', '2 rounds of changes'] },
    { name: 'Ad film', kind: 'Video', text: 'A film that tells a story and ends on your product.', points: ['Up to 45 seconds with story and voice-over', 'Short version of 15 seconds', '10 pictures', '2 rounds of changes'] },
  ],
  topics: ['Ad pictures', 'Short video', 'Running ads', 'Not sure yet'],
  faq: [
    ['You emailed me. Why?', 'I found your business online and made a few ad pictures for it, to show you what is possible. They are yours to use in your own ads, for free. If you would rather not hear from me, reply “no” and I will not write again.'],
    ['Are the pictures real photos?', 'No. They are made with AI, starting from a real photo of your product. The scene is invented, your product should not be. I check every picture by hand, and you check it before it is published.'],
    ['Do I have to say that they are made with AI?', 'Instagram, Facebook and TikTok have a switch for it when you upload. I send a short note on how to use it with every set.'],
    ['Why not use a free AI tool myself?', 'For a single picture a free tool is often enough. I do what comes next: the idea, a set that looks like one campaign, the video with editing and sound, and the check that label, shape and size of your product are right.'],
    ['What does it cost?', 'For your first video you pay what it is worth to you, and only if you like the preview. I tell you my guide price and the minimum before I start. For everything after that you get a fixed price together with the storyboard.'],
    ['You are in Germany. Is that a problem?', 'No. Everything happens by email or video call, in English, and you receive digital files.'],
  ],
};
