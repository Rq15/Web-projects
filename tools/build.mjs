// Erzeugt alle Seiten aus tools/site.config.mjs.  Aufruf: node tools/build.mjs
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, TRAILER, REELS, SERVICES, PACKAGES, FAQ, ARTICLES, CHECK, CASES, EN } from './site.config.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => s.replace(/<[^>]+>/g, '');
const url = (file) => `${SITE.domain}/${file === 'index.html' ? '' : file}`;
const pages = [];

const PULSE = '<svg viewBox="0 0 64 28" fill="none" aria-hidden="true"><path d="M2 15h14l5-11 8 21 6-14 4 4h23"/></svg>';
const ECG = `<svg class="ecg" viewBox="0 0 1600 120" preserveAspectRatio="none" fill="none" aria-hidden="true"><path pathLength="1" d="M0 80h420l18-12 16 12h60l14-60 22 96 18-66 12 30h150l18-12 16 12h70l14-64 22 100 18-70 12 34h170l40-20 60 6 70-34 60 8 99-52"/></svg>`;

// Bildgröße aus dem JPEG lesen, damit der Browser den Platz vorab reserviert
const jpgSize = (file) => {
  try {
    const b = readFileSync(join(ROOT, file));
    for (let i = 2; i < b.length;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  } catch { /* Datei fehlt: ohne Maße ausgeben */ }
  return null;
};
// Bild mit kleiner WebP-Fassung (media/projekte/klein/), falls vorhanden
// Breite einer WebP-Datei aus dem Dateikopf
const webpWidth = (file) => {
  try {
    const b = readFileSync(join(ROOT, file));
    const kind = b.toString('latin1', 12, 16);
    if (kind === 'VP8 ') return b.readUInt16LE(26) & 0x3fff;
    if (kind === 'VP8L') return 1 + (b.readUInt32LE(21) & 0x3fff);
    if (kind === 'VP8X') return 1 + b.readUIntLE(24, 3);
  } catch { /* Datei fehlt */ }
  return 0;
};
// Kleine WebP-Fassung eines Bildes: liegt im Unterordner klein/ neben dem Original
const smallOf = (src) => {
  const small = src.replace(/\/([^/]+)\.jpg$/, '/klein/$1.webp');
  const w = small !== src ? webpWidth(small) : 0;
  return w ? { small, w } : null;
};
const srcsetOf = (src) => {
  const s = smallOf(src);
  const dim = jpgSize(src);
  return s && dim ? `${s.small} ${s.w}w, ${src} ${dim[0]}w` : '';
};
const pic = (src, alt = '', { sizes = '100vw', eager = false } = {}) => {
  const dim = jpgSize(src);
  const ss = srcsetOf(src);
  const set = ss ? ` srcset="${ss}" sizes="${sizes}"` : '';
  return `<img src="${src}"${set} alt="${String(alt).replace(/"/g, '&quot;')}"${dim ? ` width="${dim[0]}" height="${dim[1]}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};
// Stummes Schleifenvideo: lädt erst, wenn es ins Bild kommt (js/main.js), davor steht das Bild dahinter
const loopVideo = (src, { small = '', eager = false, cls = '' } = {}) => `<video class="loop${cls ? ' ' + cls : ''}" data-src="${src}"${small ? ` data-src-small="${small}"` : ''}${eager ? ' data-eager' : ''} muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`;
const ph = (text) => `<span class="ph" title="Platzhalter">${text}</span>`;

/* ---------- Bausteine ---------- */
const nav = (home, file = '') => {
  const p = home ? '' : 'index.html';
  const cur = (f) => (file === f || (f === 'projekte.html' && file.startsWith('projekt-')) || (f === 'ratgeber.html' && file.startsWith('ratgeber')) ? ' aria-current="page"' : '');
  return `
  <header class="nav">
    <a class="nav__logo" href="${home ? '#top' : 'index.html'}" aria-label="${SITE.name} – zur Startseite" data-magnetic>${PULSE}${SITE.name}</a>
    <nav aria-label="Hauptnavigation">
      <button class="nav__menu-btn" type="button" popovertarget="menu" aria-label="Menü">Menü</button>
      <ul class="nav__links" id="menu" popover>
        <li><a href="${p}#leistungen">Leistungen</a></li>
        <li><a href="projekte.html"${cur('projekte.html')}>Projekte</a></li>
        <li><a href="${p}#showreel">Showreel</a></li>
        <li><a href="${p}#angebote">Angebote</a></li>
        <li><a href="${p}#prozess">Ablauf</a></li>
        <li class="nav__only-menu"><a href="${p}#kontakt">Kontakt</a></li>
        <li class="nav__only-menu"><a href="ratgeber.html"${cur('ratgeber.html')}>Ratgeber</a></li>
        <li class="nav__only-menu"><a href="check.html"${cur('check.html')}>Gratis-Check</a></li>
        <li class="nav__only-menu"><a href="en.html" lang="en" hreflang="en">English</a></li>
      </ul>
    </nav>
    <div class="nav__right">
      <a class="btn btn--small" href="${p}#kontakt" data-magnetic>Projekt starten</a>
    </div>
  </header>`;
};

const footer = () => `
  <footer class="footer">
    <div class="footer__glow" aria-hidden="true"></div>
    <div class="footer__cols">
      <nav aria-label="Agentur"><a href="projekte.html">Projekte</a><a href="index.html#angebote">Angebote</a><a href="index.html#prozess">Ablauf</a><a href="ratgeber.html">Ratgeber</a><a href="check.html">Gratis-Check</a><a href="index.html#kontakt">Kontakt</a></nav>
      <nav aria-label="Leistungen">${SERVICES_ORDERED().map((s) => `<a href="${s.slug}.html">${esc(s.name)}</a>`).join('')}</nav>
      <nav aria-label="Social Media">${Object.entries(SITE.social).filter(([, v]) => v).map(([k, v]) => `<a href="${v}" rel="me">${k}</a>`).join('')}<a href="links.html">Alle Links</a><a href="en.html" lang="en" hreflang="en">English</a></nav>
      <div class="footer__brand">
        <a class="nav__logo" href="index.html">${PULSE}${SITE.name}</a>
        <p>${esc(SITE.claim)}</p>
      </div>
    </div>
    <div class="footer__legal"><span>© <span id="year">2026</span> ${SITE.name} · ein Angebot von <a href="${SITE.legal.parentUrl}" rel="noopener">${SITE.legal.parent}</a></span><button class="motion-toggle" type="button" aria-pressed="true"><span class="motion-toggle__dot"></span>Animationen</button><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></div>
  </footer>`;

const navEn = (file) => {
  const p = file === 'en.html' ? '' : 'en.html';
  return `
  <header class="nav">
    <a class="nav__logo" href="${p || '#top'}" aria-label="${SITE.name}, home" data-magnetic>${PULSE}${SITE.name}</a>
    <nav aria-label="Main">
      <button class="nav__menu-btn" type="button" popovertarget="menu">Menu</button>
      <ul class="nav__links" id="menu" popover>
        <li><a href="${p}#work">What you get</a></li>
        <li><a href="${p}#how">How it works</a></li>
        <li><a href="${p}#faq">Questions</a></li>
        <li><a href="index.html" lang="de" hreflang="de">Deutsch</a></li>
      </ul>
    </nav>
    <div class="nav__right"><a class="btn btn--small" href="${p}#kontakt" data-magnetic>Write to me</a></div>
  </header>`;
};
const footerEn = () => `
  <footer class="footer">
    <div class="footer__glow" aria-hidden="true"></div>
    <div class="footer__cols">
      <nav aria-label="Site"><a href="en.html#work">What you get</a><a href="en.html#how">How it works</a><a href="en.html#faq">Questions</a><a href="en.html#kontakt">Contact</a></nav>
      <nav aria-label="More"><a href="index.html" lang="de" hreflang="de">Deutsche Seite</a>${SITE.social.LinkedIn ? `<a href="${SITE.social.LinkedIn}" rel="me">LinkedIn</a>` : ''}</nav>
      <div class="footer__brand"><a class="nav__logo" href="en.html">${PULSE}${SITE.name}</a><p>Ads nobody skips</p></div>
    </div>
    <div class="footer__legal"><span>© <span id="year">2026</span> ${SITE.name} · a service of <a href="${SITE.legal.parentUrl}" rel="noopener">${SITE.legal.parent}</a></span><button class="motion-toggle" type="button" aria-pressed="true"><span class="motion-toggle__dot"></span>Animations</button><a href="impressum.html" hreflang="de">Legal notice (German)</a><a href="privacy.html">Privacy</a></div>
  </footer>`;

const layout = ({ file, title, desc, body, home = false, noindex = false, ld = [], bare = false, cls = '', lang = 'de', alt = '' }) => `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="claude:search" content="${esc(`${title}. ${desc} Dunkle, animierte Agentur-Webseite in Schwarz und Neon-Lime mit Herzschlag-Linie.`)}">
  <meta name="description" content="${esc(desc)}">
  ${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(file)}">${alt ? `
  <link rel="alternate" hreflang="${lang}" href="${url(file)}">
  <link rel="alternate" hreflang="${lang === 'de' ? 'en' : 'de'}" href="${url(alt)}">` : ''}`}
  <meta name="theme-color" content="#0a0a0a">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url(file)}">
  <meta property="og:image" content="${SITE.domain}/assets/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <script>document.documentElement.classList.add('js');try{if(sessionStorage.getItem('vitakt-seen'))document.documentElement.classList.add('seen')}catch(e){}</script>${home ? `
  <link rel="preload" as="image" href="${TRAILER.poster}"${srcsetOf(TRAILER.poster) ? ` imagesrcset="${srcsetOf(TRAILER.poster)}" imagesizes="(max-width: 900px) 94vw, 46vw"` : ''} fetchpriority="high">` : ''}
  <link rel="stylesheet" href="css/style.css">
  ${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n  ')}
</head>
<body class="${cls}"${home ? '' : ' data-page'} data-email="${SITE.email}" data-endpoint="${SITE.formEndpoint}">
${home ? `  <div class="loader" aria-hidden="true">
    <div class="loader__panel loader__panel--top"></div>
    <div class="loader__panel loader__panel--bottom"></div>
    <div class="loader__worlds">${['Fotoreal', 'Anime', 'Cartoon', '8-Bit', 'Sci-Fi', 'Dein Produkt'].map((w) => `<span>${w}</span>`).join('')}</div>
    <div class="loader__core">
      <svg class="loader__pulse" viewBox="0 0 300 60" fill="none"><path pathLength="1" d="M0 30h90l12-22 18 44 14-34 8 12h158"/></svg>
      <span class="loader__count">0</span>
      <span class="loader__label">Welt wird geladen</span>
    </div>
    <div class="loader__seam"></div>
  </div>` : ''}
  <canvas class="atmos" aria-hidden="true"></canvas>
  <div class="grain" aria-hidden="true"></div>
  <div class="progress"></div>
  <div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
  <a class="skip" href="#top">${lang === 'en' ? 'Skip to content' : 'Zum Inhalt'}</a>
${bare ? '' : lang === 'en' ? navEn(file) : nav(home, file)}
  <main id="top" tabindex="-1">
${body}
  </main>
${bare ? '' : lang === 'en' ? footerEn() : footer()}
  <dialog class="player" id="player" aria-label="Video" closedby="any">
    <form method="dialog"><button class="player__close" aria-label="${lang === 'en' ? 'Close' : 'Schließen'}">${lang === 'en' ? 'Close' : 'Schließen'} ✕</button></form>
    <div class="player__stage"></div>
  </dialog>
  <script src="js/main.js" defer></script>
</body>
</html>
`;

const add = (page) => pages.push(page);

const orgLd = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', name: SITE.name, url: SITE.domain + '/',
  description: SITE.description, email: SITE.email, image: SITE.domain + '/assets/og.png', slogan: SITE.claim,
  sameAs: Object.values(SITE.social).filter((v) => v && v !== '#'),
  knowsAbout: ['Social Media Marketing', 'Content Marketing', 'Videoproduktion', 'Suchmaschinenoptimierung', 'Generative Engine Optimization'],
};
const faqLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const crumbLd = (trail) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, file], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(file) })),
});

const ORDER = ['content-video', 'kampagnen', 'marke-design', 'websites', 'social-media', 'sichtbarkeit-google-ki'];
function SERVICES_ORDERED() { return ORDER.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(Boolean); }
const areaSlug = (name) => (SERVICES.find((s) => s.name === name) || {}).slug || '';
const slugify = (t) => t.toLowerCase().replace(/&/g, 'und').replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, '');

const caseArt = (c) => `<span class="case-art" style="--c:${c.color};--ci:${c.ink}" aria-hidden="true"><span class="case-art__mark">${esc(c.brand)}</span><span class="case-art__note">Visual folgt</span></span>`;
const chips = (list) => `<span class="chips">${list.map((a) => `<span>${esc(a)}</span>`).join('')}</span>`;
const caseCard = (c, cls = '') => `<a class="pcard ${cls}" href="projekt-${c.slug}.html" data-industry="${esc(slugify(c.industry))}" data-areas="${esc(c.areas.map(slugify).join(' '))}" data-cursor="Ansehen" data-reveal>
          <span class="pcard__media">${c.cover ? pic(c.cover, '', { sizes: '(max-width: 900px) 92vw, 32vw' }) : caseArt(c)}${c.clip ? loopVideo(c.clip, { cls: 'pcard__clip' }) : ''}</span>
          <span class="pcard__industry">${esc(c.industry)}${c.concept ? ' · Konzept' : ''}</span>
          <span class="pcard__go" aria-hidden="true">↗</span>
          <span class="pcard__body"><strong>${esc(c.brand)}</strong><span class="pcard__title">${esc(c.title)}</span>${chips(c.areas)}</span>
        </a>`;
const sectionHead = (label, h2, text = '', id = '') => `
      <div class="section-head section-head--split">
        <div><p class="label" data-reveal>${label}</p><h2${id ? ` id="${id}"` : ''} data-reveal>${h2}</h2></div>
        ${text ? `<p data-reveal>${text}</p>` : ''}
      </div>`;

const faqBlock = (items, id = 'faq') => `
    <section class="faq" aria-labelledby="${id}-h">
      <div class="section-head">
        <p class="label" data-reveal>Häufige Fragen</p>
        <h2 id="${id}-h" data-reveal>Kurz <em>gefragt</em>.</h2>
      </div>
      <div class="faq__list">
        ${items.map(([q, a]) => `<details data-reveal><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </section>`;

const reelCards = () => REELS.map((r, i) => `
        <button class="reel" type="button" data-src="${esc(r.src)}" data-title="${esc(r.title)}" data-cursor="Play">
          ${r.poster ? pic(r.poster, '', { sizes: '(max-width: 700px) 62vw, 320px' }) : `<span class="reel__art" style="--i:${i}">${PULSE}</span>`}${r.src ? loopVideo(r.preview || r.src) : ''}
          <span class="reel__play" aria-hidden="true">▶</span>
          <span class="reel__meta"><small>${esc(r.tag)}</small><strong>${esc(r.title)}</strong></span>
        </button>`).join('');
const reelStrip = () => `      <div class="strip">
        <div class="strip__nav"><button type="button" data-dir="-1" aria-label="Vorherige Videos">←</button><button type="button" data-dir="1" aria-label="Nächste Videos">→</button></div>
        <div class="reels" tabindex="0" role="group" aria-label="Videos">${reelCards()}
        </div>
      </div>`;

const TOPICS = ['Werbevideo', 'Produktbilder', 'Anzeigen', 'Website', 'Marke & Design', 'Noch unklar'];
const contactForm = (heading = 'Bereit für mehr <em>Puls</em>?') => `
    <section class="contact" id="kontakt" data-mood="#ff4d2e">
      <div class="contact__intro">
        <p class="label" data-reveal>Kontakt</p>
        <h2 class="contact__title" data-reveal>${heading}</h2>
        <p data-reveal>Schreib mir, was du bewerben willst. Du bekommst eine persönliche Antwort mit einem Vorschlag für die ersten Schritte.</p>
        <a class="contact__mail" href="mailto:${SITE.email}" data-cursor="Schreib mir" data-reveal>${SITE.email} <span aria-hidden="true">↗</span></a>
        <a class="contact__phone" href="tel:+49${SITE.phone.replace(/^0/, '').replace(/\s/g, '')}" data-reveal>${SITE.phone}</a>
      </div>
      <form class="form" data-reveal aria-label="Anfrage" novalidate>
        <fieldset class="pick field--wide"><legend>Worum geht es?</legend>
          <div class="pick__opts">${TOPICS.map((t, i) => `<label><input type="radio" name="topic" value="${esc(t)}"${i === 0 ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
        </fieldset>
        <div class="field field--wide"><label for="f-msg">Was willst du bewerben? <span aria-hidden="true">*</span></label><textarea id="f-msg" name="message" rows="4" required aria-describedby="f-msg-e" placeholder="Zum Beispiel: unser neues Mittagsangebot, ab März, vor allem auf Instagram"></textarea><small class="field__err" id="f-msg-e">Schreib mir kurz, worum es geht.</small></div>
        <div class="field"><label for="f-name">Name <span aria-hidden="true">*</span></label><input id="f-name" name="name" autocomplete="name" required aria-describedby="f-name-e" enterkeyhint="next"><small class="field__err" id="f-name-e">Wie darf ich dich ansprechen?</small></div>
        <div class="field"><label for="f-email">E-Mail <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" required aria-describedby="f-email-e" enterkeyhint="next"><small class="field__err" id="f-email-e">Bitte eine gültige E-Mail-Adresse, damit ich antworten kann.</small></div>
        <div class="field field--wide"><label for="f-company">Unternehmen <span class="field__opt">freiwillig</span></label><input id="f-company" name="company" autocomplete="organization" enterkeyhint="send"></div>
        <div class="form__trap" aria-hidden="true"><label for="f-web">Webseite (bitte leer lassen)</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
        <button class="btn btn--primary" type="submit" data-magnetic>Anfrage senden <span aria-hidden="true">↗</span></button>
        <p class="form__note">Antwort am nächsten Werktag. Kein Newsletter.</p>
        <div class="form__status" role="status" aria-live="polite"></div>
      </form>
    </section>`;

const ctaBand = (title, text, href, label) => `
    <section class="band">
      ${ECG}
      <h2 data-reveal>${title}</h2>
      <p data-reveal>${text}</p>
      <a class="btn" href="${href}" data-magnetic data-reveal>${label} <span aria-hidden="true">↗</span></a>
    </section>`;

const pageHero = (label, h1, lead, crumbs, cta = null) => `
    <section class="page-hero">
      <nav class="crumbs" aria-label="Brotkrumen">${crumbs.map(([n, f], i) => (i < crumbs.length - 1 ? `<a href="${f}">${esc(n)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(n)}</span>`)).join('')}</nav>
      <p class="label">${label.replace(/^\((.*)\)$/, '$1')}</p>
      <h1>${h1}</h1>
      ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
      ${cta ? `<div class="hero__cta"><a class="btn btn--primary" href="${cta[0]}" data-magnetic>${cta[1]} <span aria-hidden="true">↗</span></a>${cta[2] ? `<a class="btn btn--ghost" href="${cta[2]}">${cta[3]}</a>` : ''}</div>` : ''}
      ${ECG}
    </section>`;

/* ---------- Startseite ---------- */
const CORE = [
  { href: 'content-video.html', name: 'KI-Werbevideos', text: 'Spots im Kino-Look für Reels, TikTok und YouTube. Der Einstieg sitzt in den ersten drei Sekunden.', tags: ['9:16 und 16:9', 'Hook-Varianten', 'Untertitel'], video: 'media/projekte/lindtal-clip.mp4', img: 'media/projekte/lindtal-clip.jpg', alt: 'Zimmerer auf dem Dachstuhl, Standbild aus einem Werbeclip' },
  { href: 'content-video.html', name: 'Produktbilder', text: 'Dein Produkt in jeder Welt, die zu ihm passt. Für Shop, Social Media und Anzeigen.', tags: ['Shop', 'Feed', 'Anzeige'], img: 'media/projekte/soela-desert.jpg', alt: 'Hand hält ein Serum vor Wüstensand und blauem Himmel' },
  { href: 'kampagnen.html', name: 'Anzeigen schalten', text: 'Ich bringe Video und Bild dorthin, wo deine Kunden hinschauen, und zeige dir, was es gebracht hat.', tags: ['Meta', 'TikTok', 'Google'], img: 'media/projekte/lindtal-phone.jpg', alt: 'Kurzvideo von der Baustelle auf einem Smartphone' },
];
const ALSO = ['marke-design', 'websites', 'social-media', 'sichtbarkeit-google-ki'].map((slug) => SERVICES.find((s) => s.slug === slug));
const STEPS = [
  ['Briefing', 'Du sagst mir Produkt, Ziel und Zielgruppe. Ein Gespräch reicht.', 'du'],
  ['Storyboard', 'Du siehst jede Szene und den festen Preis, bevor etwas produziert wird.', 'Freigabe'],
  ['Produktion', 'Werbevideo und Bilder entstehen mit KI. Dazu kommen Schnitt, Ton und Untertitel.', 'KI'],
  ['Anzeige live', 'Ich schalte auf Meta, TikTok und Google und zeige dir, was es gebracht hat.', 'live'],
];
const PLAN_Q = [
  ['was', 'Was bewirbst du?', [['produkt', 'Ein Produkt'], ['dienst', 'Eine Dienstleistung'], ['laden', 'Laden oder Lokal'], ['jobs', 'Freie Stellen']]],
  ['stand', 'Wo stehst du heute?', [['null', 'Ich fange bei null an'], ['poste', 'Ich poste, aber es bringt wenig'], ['ads', 'Ich schalte schon Anzeigen']]],
  ['takt', 'Wie willst du starten?', [['test', 'Erst einmal testen'], ['dauer', 'Dauerhaft sichtbar sein']]],
];

const home = `
    <section class="hero hero--film" data-mood="#ff4d2e">
      <canvas class="hero__canvas" aria-hidden="true"></canvas>
      <div class="hero__inner">
        <div class="hero__copy">
          <p class="hero__eyebrow"><span class="live-dot"></span>KI-Werbeagentur aus Rhein-Main</p>
          <h1 class="hero__title" aria-label="Werbung, die keiner überspringt.">
            <span class="line"><span>Werbung, die</span></span>
            <span class="line"><span>keiner <em>überspringt.</em></span></span>
          </h1>
          <div class="hero__bottom">
            <p class="hero__type" aria-label="Ich mache Werbevideos, Produktbilder, Anzeigen und Reels.">Ich mache <span class="hero__word" data-words="Werbevideos|Produktbilder|Anzeigen|Reels" aria-hidden="true">Werbevideos</span><span class="hero__caret" aria-hidden="true"></span></p>
            <p class="hero__lead">Werbevideos und Produktbilder im Kino-Look, mit KI produziert. Die Anzeigen dazu schalte ich gleich mit.</p>
            <div class="hero__cta">
              <a class="btn btn--primary" href="#kontakt" data-magnetic data-cursor="Los">Projekt starten <span aria-hidden="true">↗</span></a>
              <a class="btn btn--ghost" href="#showreel" data-magnetic>Arbeiten ansehen</a>
            </div>
          </div>
        </div>
        <button class="reel reel--wide hero__film" id="trailer" type="button" data-src="${esc(TRAILER.src)}" data-title="${esc(TRAILER.title)}" data-cursor="Play">
          <span class="hero__frame">${pic(TRAILER.poster, '', { sizes: '(max-width: 900px) 94vw, 46vw', eager: true })}${loopVideo(TRAILER.preview || TRAILER.src, { small: TRAILER.previewSmall, eager: true })}</span>
          <span class="hero__film-bar"><span class="reel__play" aria-hidden="true">▶</span><span><strong>Trailer mit Ton ansehen</strong><small>Der VITAKT-Werbefilm · 60 Sekunden</small></span></span>
        </button>
      </div>
      <svg class="hero__rule" viewBox="0 0 1600 60" preserveAspectRatio="none" fill="none" aria-hidden="true"><path pathLength="1" d="M0 40h520l14-8 12 8h50l12-34 18 52 14-36 10 18h130l14-8 12 8h60l12-36 18 54 14-38 10 20h636"/></svg>
      <ul class="proof" aria-label="Darauf kannst du dich verlassen">
        <li><strong>1 Werktag</strong><span>bis zur Antwort auf deine Anfrage</span></li>
        <li><strong>Fester Preis</strong><span>steht fest, bevor irgendetwas startet</span></li>
        <li><strong>Storyboard</strong><span>du gibst jede Szene vorher frei</span></li>
        <li><strong>1 Person</strong><span>von der Idee bis zur Anzeige</span></li>
      </ul>
    </section>

    <section class="services" id="leistungen" data-mood="#ff4d2e">
${sectionHead('Was ich mache', 'Werbung aus <em>einer Hand</em>.', 'Video, Bild und Anzeige gehören zusammen. Deshalb bekommst du alle drei von mir, abgestimmt aufeinander.')}
      <ul class="core">
        ${CORE.map((c) => `<li data-reveal><a class="core__card" href="${c.href}" data-cursor="Mehr">
          <span class="core__media">${pic(c.img, c.alt, { sizes: '(max-width: 900px) 92vw, 30vw' })}${c.video ? loopVideo(c.video) : ''}</span>
          <span class="core__body"><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p>${chips(c.tags)}</span>
          <span class="pcard__go" aria-hidden="true">↗</span>
        </a></li>`).join('\n        ')}
      </ul>
      <p class="also" data-reveal><span>Außerdem</span>${ALSO.map((s) => `<a href="${s.slug}.html">${esc(s.name)}</a>`).join('')}</p>
    </section>

    <section class="showreel" id="showreel" data-mood="#ff2e6a">
${sectionHead('Showreel', 'Kurz, laut, <em>gesehen</em>.', 'Reels, Shorts und Anzeigen im Hochformat. Tippe ein Video an, dann läuft es mit Ton.')}
${reelStrip()}
      <a class="link-arrow" href="content-video.html" data-reveal>So entstehen die Videos <span aria-hidden="true">↗</span></a>
    </section>

    <section class="manifest" id="manifest">
      <div class="manifest__head">
        <p class="label" data-reveal>Haltung</p>
        <p class="manifest__text" data-split>Werbung, auf die man Bock hat.</p>
      </div>
      <ol class="manifest__points">
        <li data-reveal><span>01</span>Keiner klickt weg.</li>
        <li data-reveal><span>02</span>Fühlt sich nicht an wie Werbung.</li>
        <li data-reveal><span>03</span>Dein Budget wird gesehen. Nicht verbrannt.</li>
      </ol>
    </section>

    <section class="projects" id="projekte" data-mood="#ff4d2e">
${sectionHead('Ausgewählte Projekte', 'Marken im <em>Mittelpunkt</em>.', 'Sechs Konzeptprojekte aus sechs Branchen: vom Etikett über die Website bis zum Kinospot. Die Marken sind erfunden, die Arbeit ist echt.')}
      <div class="more__grid">
        ${CASES.slice(0, 3).map((c) => caseCard(c)).join('\n        ')}
      </div>
      <a class="btn btn--ghost projects__all" href="projekte.html" data-magnetic>Alle Projekte <span aria-hidden="true">↗</span></a>
    </section>

    <section class="process" id="prozess" data-mood="#9b6bff">
${sectionHead('Ablauf', 'Vom Briefing zur <em>Anzeige</em>.', 'Vier Schritte. Du gibst zweimal frei: das Storyboard und das fertige Video.')}
      <ol class="steps">
        ${STEPS.map(([t, d, tag], i) => `<li data-reveal><span class="steps__num">${String(i + 1).padStart(2, '0')}</span><i${tag === 'live' ? ' class="is-live"' : ''}>${tag}</i><h3>${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ol>
    </section>

    <section class="packages" id="angebote" data-mood="#9b6bff">
${sectionHead('Angebote', 'Drei Pakete für dein <em>Produkt</em>.', 'Du bekommst nach dem ersten Gespräch ein Angebot mit festem Preis. Vorher kostet es dich nichts.')}
      <div class="packages__grid">
        ${PACKAGES.map((p) => `<article class="package${p.featured ? ' package--featured' : ''}" data-reveal>
          <p class="package__kind">${p.kind}${p.featured ? ' · Meine Empfehlung' : ''}</p>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.text)}</p>
          <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <p class="package__price">${p.price ? esc(p.price) : 'Fester Preis nach dem Erstgespräch'}</p>
          <a class="btn${p.featured ? '' : ' btn--ghost'}" href="#kontakt" data-topic="${esc(p.name)}">${esc(p.cta)} <span aria-hidden="true">↗</span></a>
        </article>`).join('\n        ')}
      </div>
    </section>

    <section class="planner" id="fahrplan" data-mood="#ff4d2e">
      <div class="planner__copy">
        <p class="label" data-reveal>Probier's aus</p>
        <h2 data-reveal>Dein Fahrplan in <em>drei Klicks</em>.</h2>
        <p data-reveal>Beantworte drei Fragen. Du siehst sofort, womit ich bei dir anfangen würde. Das ist ein Vorschlag und noch kein Angebot.</p>
        <form class="planner__form" aria-label="Fahrplan zusammenstellen">
          ${PLAN_Q.map(([key, q, opts]) => `<fieldset class="pick"><legend>${q}</legend><div class="pick__opts">${opts.map(([v, l], i) => `<label><input type="radio" name="${key}" value="${v}"${i === 0 ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div></fieldset>`).join('\n          ')}
        </form>
      </div>
      <div class="planner__card" data-reveal aria-live="polite">
        <p class="planner__kicker">Dein Fahrplan</p>
        <h3 class="planner__title"></h3>
        <ol class="planner__list"></ol>
        <dl class="planner__facts">
          <div><dt>Erster Schritt</dt><dd data-plan="start"></dd></div>
          <div><dt>Woran es gemessen wird</dt><dd data-plan="kpi"></dd></div>
          <div><dt>Passendes Angebot</dt><dd data-plan="paket"></dd></div>
        </dl>
        <a class="btn btn--primary planner__go" href="#kontakt">Mit diesem Plan anfragen <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="about" id="ueber">
      <div class="about__photo" data-reveal>${SITE.owner.photo ? `<img src="${esc(SITE.owner.photo)}" alt="${esc(SITE.owner.name)}" loading="lazy" width="640" height="800">` : `${PULSE}<span>${ph('Porträtfoto')}</span>`}</div>
      <div class="about__copy">
        <p class="label" data-reveal>Dein Ansprechpartner</p>
        <h2 data-reveal>Eine Person, die <em>dranbleibt</em>.</h2>
        <p data-reveal>Bei ${SITE.name} sprichst du vom ersten Gespräch bis zur fertigen Anzeige mit demselben Menschen: mit mir. Ich plane deine Werbung und setze sie um. Rückfragen landen direkt dort, wo die Arbeit entsteht.</p>
        <p class="about__name" data-reveal>${SITE.owner.name ? esc(SITE.owner.name) : ph('Vorname Nachname')} <small>${esc(SITE.owner.role)}</small></p>
        <a class="btn btn--ghost" href="#kontakt" data-magnetic data-reveal>Schreib mir <span aria-hidden="true">↗</span></a>
      </div>
    </section>
${faqBlock(FAQ)}
${contactForm()}`;

add({ file: 'index.html', alt: 'en.html', home: true, title: `${SITE.name} – KI-Werbeagentur für Werbevideos und Produktbilder`, desc: SITE.description, body: home, ld: [orgLd, faqLd(FAQ)] });

/* ---------- Leistungsseiten ---------- */
const builder = `
    <section class="builder">
      <div class="section-head">
        <p class="label" data-reveal>Video-Baukasten</p>
        <h2 data-reveal>Jede Sekunde hat eine <em>Aufgabe</em>.</h2>
      </div>
      <ol class="timeline">
        <li data-reveal><span>0–3 s</span><h3>Hook</h3><p>Ein Bild oder Satz, der eine Frage im Kopf auslöst.</p></li>
        <li data-reveal><span>3–5 s</span><h3>Versprechen</h3><p>Was der Zuschauer bekommt, wenn er dranbleibt.</p></li>
        <li data-reveal><span>Mitte</span><h3>Inhalt</h3><p>Ein Gedanke pro Video, gezeigt statt erklärt.</p></li>
        <li data-reveal><span>Ende</span><h3>Handlungsaufruf</h3><p>Eine einzige Bitte: folgen, Link öffnen oder schreiben.</p></li>
      </ol>
    </section>
    <section class="showreel">
      <div class="section-head"><p class="label" data-reveal>Showreel</p><h2 data-reveal>Beispiele zum <em>Ansehen</em>.</h2></div>
${reelStrip()}
    </section>`;

for (const s of SERVICES) {
  add({
    file: `${s.slug}.html`, title: `${s.name} – ${SITE.name}`, desc: s.teaser,
    ld: [crumbLd([['Start', 'index.html'], [s.name, `${s.slug}.html`]]), faqLd(s.faq),
      { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.teaser, provider: { '@type': 'ProfessionalService', name: SITE.name, url: SITE.domain + '/' } }],
    body: `${pageHero(`(Leistung ${s.num})`, s.h1, esc(s.lead), [['Start', 'index.html'], [s.name]], ['#kontakt', 'Jetzt anfragen', 'projekte.html', 'Projekte ansehen'])}
    <section class="included">
      <div class="section-head"><p class="label" data-reveal>Enthalten</p><h2 data-reveal>Was du <em>bekommst</em>.</h2></div>
      <ol class="included__list">
        ${s.items.map(([t, d], i) => `<li data-reveal><span>${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n        ')}
      </ol>
    </section>${s.builder ? builder : ''}
${CASES.some((c) => c.areas.includes(s.name)) ? `
    <section class="more">
${sectionHead('Projekte', `${esc(s.name)} in der <em>Praxis</em>.`)}
      <div class="more__grid">
        ${CASES.filter((c) => c.areas.includes(s.name)).slice(0, 3).map((c) => caseCard(c)).join('\n        ')}
      </div>
    </section>` : ''}
${faqBlock(s.faq)}
    <section class="others">
      <p class="label">Weitere Leistungen</p>
      <div class="others__list">${SERVICES.filter((o) => o !== s).map((o) => `<a href="${o.slug}.html">${esc(o.name)} <span aria-hidden="true">↗</span></a>`).join('')}</div>
    </section>
${contactForm(`${esc(s.name)} <em>anfragen</em>`)}`,
  });
}

/* ---------- Projekte ---------- */
const conceptNote = 'Freies Konzeptprojekt: Die Marke ist erfunden. Es zeigt, wie ich an eine solche Aufgabe herangehe.';
const areasAll = SERVICES_ORDERED().map((s) => s.name).filter((n) => CASES.some((c) => c.areas.includes(n)));
const industries = [...new Set(CASES.map((c) => c.industry))];
const nextStep = (title = 'Dein Projekt als <em>nächstes</em>?') => `
    <section class="next">
      <p class="label" data-reveal>Nächster Schritt</p>
      <h2 data-reveal>${title}</h2>
      <a class="btn" href="index.html#kontakt" data-magnetic data-reveal>Erstgespräch vereinbaren <span aria-hidden="true">↗</span></a>
    </section>`;

add({
  file: 'projekte.html', title: `Projekte – ${SITE.name}`, desc: 'Projekte von VITAKT aus Food, Maschinenbau, Handwerk, Kosmetik, Gesundheit und E-Commerce: Marke, Design, Website, Content und Kampagnen.',
  ld: [crumbLd([['Start', 'index.html'], ['Projekte', 'projekte.html']])],
  body: `
    <section class="intro" data-mood="#ff4d2e">
      <nav class="crumbs" aria-label="Brotkrumen"><a href="index.html">Start</a><span aria-hidden="true">/</span><span aria-current="page">Projekte</span></nav>
      <h1 class="intro__text">Ich mache Werbung mit KI: Werbevideos, Produktbilder und Kampagnen, die modern wirken und auffallen. In den Projekten siehst du, wie aus einem Produkt Werbung wird, die man anschaut.</h1>
      <a class="btn" href="index.html#kontakt" data-magnetic>Projekt anfragen <span aria-hidden="true">↗</span></a>
    </section>
    <section class="feature-case" data-mood="#ff2e6a">
      <div class="feature-case__copy">
        <p class="label">Der VITAKT-Werbefilm</p>
        <h2>So sieht KI-Werbung von VITAKT aus</h2>
        ${chips(['KI-Werbevideo', '16:9', '60 Sekunden'])}
        <button class="btn btn--ghost reel-btn" type="button" data-src="${esc(TRAILER.src)}" data-title="${esc(TRAILER.title)}">Trailer ansehen <span aria-hidden="true">↗</span></button>
      </div>
      <button class="reel feature-case__media" type="button" data-src="${esc(TRAILER.src)}" data-title="${esc(TRAILER.title)}" data-cursor="Play" aria-label="Trailer mit Ton ansehen">${pic(TRAILER.poster, '', { sizes: '(max-width: 900px) 94vw, 60vw' })}${loopVideo(TRAILER.preview || TRAILER.src, { small: TRAILER.previewSmall })}<span class="reel__play" aria-hidden="true">▶</span></button>
    </section>
    <section class="paper" aria-label="Alle Projekte">
      <div class="filters" role="group" aria-label="Projekte filtern">
        <button type="button" class="is-on" data-filter="*">Alle <sup>${CASES.length}</sup></button>
        ${areasAll.map((a) => `<button type="button" data-filter="area:${esc(slugify(a))}">${esc(a)} <sup>${CASES.filter((c) => c.areas.includes(a)).length}</sup></button>`).join('')}
        <span class="filters__sep" aria-hidden="true"></span>
        ${industries.map((i) => `<button type="button" data-filter="industry:${esc(slugify(i))}">${esc(i)}</button>`).join('')}
      </div>
      <div class="paper__grid">
        ${CASES.map((c) => caseCard(c)).join('\n        ')}
      </div>
      <p class="paper__note">Alle hier gezeigten Projekte sind freie Konzeptprojekte mit erfundenen Marken. Echte Kundenprojekte kommen dazu, sobald die Kunden zugestimmt haben.</p>
    </section>
${nextStep()}`,
});

const caseMedia = (c) => {
  if (c.images.length) {
    return c.images.map((m) => m.vertical
      ? `<figure class="cmedia cmedia--clip" data-reveal><button class="reel cmedia__video" type="button" data-src="${esc(m.video)}" data-title="${esc(c.brand)}" data-cursor="Play" aria-label="${esc(c.brand)}: Video mit Ton abspielen">${pic(m.poster, '', { sizes: '(max-width: 700px) 80vw, 360px' })}${loopVideo(m.video)}<span class="reel__play" aria-hidden="true">▶</span><span class="cmedia__tag">Werbeclip · 9:16</span></button></figure>`
      : m.video
      ? `<figure class="cmedia" data-reveal><button class="reel reel--wide cmedia__video" type="button" data-src="${esc(m.video)}" data-title="${esc(c.brand)}" data-cursor="Play" aria-label="${esc(c.brand)}: Video mit Ton abspielen">${pic(m.poster, '', { sizes: '(max-width: 700px) 80vw, 360px' })}${loopVideo(m.video)}<span class="reel__play" aria-hidden="true">▶</span></button><figcaption>${esc(m.alt)}</figcaption></figure>`
      : `<figure class="cmedia${m.tall ? ' cmedia--tall' : ''}${m.half ? ' cmedia--half' : ''}" data-reveal>${pic(m.src, m.alt, { sizes: m.half || m.tall ? '(max-width: 560px) 92vw, 36vw' : '(max-width: 900px) 92vw, 70vw' })}</figure>`).join('\n          ');
  }
  return `<figure class="cmedia" data-reveal>${caseArt(c)}</figure>
          <figure class="cmedia cmedia--palette" data-reveal style="--c:${c.color};--ci:${c.ink}" aria-label="Farbwelt ${esc(c.brand)}">
            <span style="background:${c.color};color:${c.ink}"><b>Leitfarbe</b>${c.color}</span>
            <span style="background:${c.ink};color:${c.color}"><b>Kontrast</b>${c.ink}</span>
            <span style="background:#0a0a0a;color:#f2f0e9"><b>Basis</b>#0a0a0a</span>
          </figure>
          <figure class="cmedia cmedia--list" data-reveal style="--c:${c.color}"><p class="label">Lieferumfang</p><ul>${c.deliverables.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></figure>`;
};

CASES.forEach((c, idx) => {
  const more = [1, 2, 3].map((k) => CASES[(idx + k) % CASES.length]);
  const tl = c.tagline;
  add({
    file: `projekt-${c.slug}.html`, title: `${c.title} – ${SITE.name}`, desc: `${c.title}: ${c.steps[0][1]}`.slice(0, 300),
    ld: [crumbLd([['Start', 'index.html'], ['Projekte', 'projekte.html'], [c.brand, `projekt-${c.slug}.html`]]),
      { '@context': 'https://schema.org', '@type': 'CreativeWork', name: c.title, description: conceptNote, dateCreated: c.year, creator: { '@type': 'Organization', name: SITE.name }, keywords: c.areas.join(', ') }],
    body: `
    <section class="case-hero" style="--c:${c.color};--ci:${c.ink}" data-mood="${c.color}">
      <div class="case-hero__media">${c.cover ? pic(c.cover, '', { eager: true }) : caseArt(c)}</div>
      <div class="case-hero__copy">
        <nav class="crumbs" aria-label="Brotkrumen"><a href="index.html">Start</a><span aria-hidden="true">/</span><a href="projekte.html">Projekte</a><span aria-hidden="true">/</span><span aria-current="page">${esc(c.brand)}</span></nav>
        <p class="label">${esc(c.brand)}</p>
        <h1>${esc(c.title)}</h1>
      </div>
    </section>
    <section class="case-body">
      <aside class="case-side">
        <p class="case-side__meta"><span>${esc(c.year)}</span><span>${esc(c.industry)}</span></p>
        ${chips(c.areas)}
        <p class="case-side__tagline">${tl.slice(0, -1).map((t) => `<span>${esc(t)}</span>`).join(' ')} <strong>${esc(tl[tl.length - 1])}</strong></p>
        <div class="acc">
          ${c.steps.map(([h, t], i) => `<details name="case"${i === 0 ? ' open' : ''}><summary>${esc(h)}</summary><p>${esc(t)}</p></details>`).join('\n          ')}
        </div>
        ${c.concept ? `<p class="case-side__note">${conceptNote}</p>` : ''}
      </aside>
      <div class="case-media">
          ${caseMedia(c)}
      </div>
    </section>
    <section class="more">
${sectionHead('Weitere Projekte', 'Mehr <em>sehen</em>.')}
      <div class="more__grid">
        ${more.map((m) => caseCard(m)).join('\n        ')}
      </div>
      <a class="btn btn--ghost" href="projekte.html" data-magnetic>Alle Projekte <span aria-hidden="true">↗</span></a>
    </section>
${nextStep()}`,
  });
});

/* ---------- Ratgeber ---------- */
add({
  file: 'ratgeber.html', title: `Ratgeber – ${SITE.name}`, desc: 'Kurze Anleitungen zu Sichtbarkeit bei Google und in KI-Antworten, zu Kurzvideos und zu Kampagnen.',
  ld: [crumbLd([['Start', 'index.html'], ['Ratgeber', 'ratgeber.html']])],
  body: `${pageHero('(Ratgeber)', 'Wissen zum <em>Mitnehmen</em>', 'Kurze Anleitungen zu Sichtbarkeit, Video und Kampagnen. Jede beginnt mit der Antwort.', [['Start', 'index.html'], ['Ratgeber']])}
    <section class="guide"><div class="cards">
      ${ARTICLES.map((a) => `<a class="card" href="${a.slug}.html" data-reveal data-cursor="Lesen"><p class="label">${a.minutes} Min. Lesezeit</p><h2>${esc(a.title)}</h2><p>${esc(a.desc)}</p><span class="card__arrow" aria-hidden="true">↗</span></a>`).join('\n      ')}
    </div></section>
${ctaBand('Lieber gleich <em>prüfen</em>?', 'Der Sichtbarkeits-Check zeigt in zwei Minuten, wo du stehst.', 'check.html', 'Gratis-Check starten')}`,
});

for (const a of ARTICLES) {
  add({
    file: `${a.slug}.html`, title: `${a.title} – ${SITE.name}`, desc: a.desc,
    ld: [crumbLd([['Start', 'index.html'], ['Ratgeber', 'ratgeber.html'], [a.title, `${a.slug}.html`]]),
      { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, inLanguage: 'de', author: { '@type': 'Organization', name: SITE.name }, publisher: { '@type': 'Organization', name: SITE.name }, mainEntityOfPage: url(`${a.slug}.html`) }],
    body: `${pageHero(`(Ratgeber · ${a.minutes} Min.)`, esc(a.title), esc(a.desc), [['Start', 'index.html'], ['Ratgeber', 'ratgeber.html'], [a.title]])}
    <article class="prose">${a.body}
      <h2>Quellen</h2>
      <ul class="sources">${a.sources.map(([n, u]) => `<li><a href="${u}" rel="noopener">${esc(n)}</a></li>`).join('')}</ul>
    </article>
${ctaBand('Soll ich das für dich <em>umsetzen</em>?', 'Schreib mir, was du bewerben willst.', 'index.html#kontakt', 'Projekt starten')}`,
  });
}

/* ---------- Sichtbarkeits-Check ---------- */
add({
  file: 'check.html', title: `Sichtbarkeits-Check – ${SITE.name}`, desc: 'Zehn Fragen, zwei Minuten: Der kostenlose Check zeigt, wie sichtbar dein Unternehmen bei Google, in KI-Antworten und auf Social Media ist.',
  ld: [crumbLd([['Start', 'index.html'], ['Sichtbarkeits-Check', 'check.html']])],
  body: `${pageHero('(Gratis-Check)', 'Wie sichtbar bist du <em>heute</em>?', 'Zehn Fragen, zwei Minuten. Am Ende siehst du deinen Stand und die drei Schritte mit der größten Wirkung. Der Check ist eine Selbsteinschätzung und speichert nichts.', [['Start', 'index.html'], ['Sichtbarkeits-Check']])}
    <section class="check">
      <form class="check__form" aria-label="Sichtbarkeits-Check" novalidate>
        ${CHECK.map(([cat, q, tip], i) => `<fieldset class="q" data-cat="${cat}" data-tip="${esc(tip)}">
          <legend><span>${String(i + 1).padStart(2, '0')} · ${cat}</span>${esc(q)}</legend>
          <div class="q__opts">
            <label><input type="radio" name="q${i}" value="2" required><span>Ja</span></label>
            <label><input type="radio" name="q${i}" value="1"><span>Teilweise</span></label>
            <label><input type="radio" name="q${i}" value="0"><span>Nein</span></label>
          </div>
        </fieldset>`).join('\n        ')}
        <button class="btn" type="submit" data-magnetic>Ergebnis anzeigen <span aria-hidden="true">↗</span></button>
        <p class="form__status" role="status" aria-live="polite"></p>
      </form>
      <div class="check__result" hidden tabindex="-1">
        <p class="label">Dein Ergebnis</p>
        <p class="check__score"><output>0</output><small>von 100</small></p>
        <div class="boost__bar"><span></span></div>
        <h2 class="check__verdict"></h2>
        <div class="check__cats"></div>
        <h3>Deine nächsten Schritte</h3>
        <ol class="check__tips"></ol>
        <a class="btn check__mail" href="index.html#kontakt" data-magnetic>Ergebnis besprechen <span aria-hidden="true">↗</span></a>
      </div>
    </section>`,
});

/* ---------- Kampagnen-Vorlage ---------- */
add({
  file: 'kampagne-vorlage.html', noindex: true, bare: true, cls: 'campaign', title: `Kampagnen-Vorlage – ${SITE.name}`, desc: 'Vorlage für eine Kampagnenseite mit Video, einem Angebot und einem Handlungsaufruf.',
  body: `
    <!-- VORLAGE: Datei kopieren, umbenennen (z. B. sommeraktion.html) und alle Platzhalter ersetzen.
         Video nach media/ legen und unten bei data-src eintragen. Eine Seite, ein Ziel: kein Menü. -->
    <section class="camp-hero">
      <a class="nav__logo" href="index.html">${PULSE}${SITE.name}</a>
      <div class="camp-hero__grid">
        <div>
          <p class="hero__eyebrow"><span class="live-dot"></span>${ph('Aktion · Zeitraum')}</p>
          <h1>${ph('Dein Angebot in einem Satz')}</h1>
          <p class="page-hero__lead">${ph('Ein Satz, der das Versprechen aus dem Video wiederholt, damit die Seite auch ohne Ton funktioniert.')}</p>
          <a class="btn" href="#aktion" data-magnetic>${ph('Eine Handlung')} <span aria-hidden="true">↗</span></a>
        </div>
        <button class="reel reel--wide" type="button" data-src="" data-title="Kampagnenfilm" data-cursor="Play">
          <span class="reel__art">${PULSE}</span><span class="reel__play" aria-hidden="true">▶</span>
          <span class="reel__meta"><small>Kampagnenfilm · 16:9 · unter 60 Sekunden</small><strong>Video-Platzhalter</strong></span>
        </button>
      </div>
      ${ECG}
    </section>
    <section class="included">
      <ol class="included__list">
        ${[1, 2, 3].map((n) => `<li data-reveal><span>0${n}</span><h3>${ph('Vorteil ' + n)}</h3><p>${ph('Ein Satz, was der Kunde davon hat.')}</p></li>`).join('\n        ')}
      </ol>
    </section>
    <section class="showreel">
      <div class="section-head"><p class="label">Mehr sehen</p><h2>Die Kampagne in <em>Kurzvideos</em>.</h2></div>
${reelStrip()}
    </section>
    <section class="quotes quotes--solo"><figure class="quote"><blockquote>${ph('Kundenstimme oder Beleg: Zahl, Auszeichnung, Bewertung')}</blockquote><figcaption>${ph('Quelle')}</figcaption></figure></section>
${contactForm(`${ph('Jetzt anfragen')}`).replace('id="kontakt"', 'id="aktion"')}
    <section class="share">
      <p class="label">Weitersagen</p>
      <div class="share__row">
        <button class="btn btn--ghost" type="button" data-copy-link>Link kopieren</button>
        <a class="btn btn--ghost" data-share="whatsapp" href="#">Per WhatsApp teilen</a>
      </div>
      <p class="form__status" role="status" aria-live="polite"></p>
    </section>`,
});

/* ---------- Link-Seite für Social-Media-Profile ---------- */
add({
  file: 'links.html', bare: true, cls: 'links', title: `${SITE.name} – Alle Links`, desc: `Alle Links von ${SITE.name}: Gratis-Check, Showreel, Angebote, Ratgeber und Kontakt.`,
  body: `
    <section class="links__inner">
      <a class="nav__logo" href="index.html">${PULSE}${SITE.name}</a>
      <p>${esc(SITE.claim)}</p>
      <a class="btn" href="check.html">Gratis: Sichtbarkeits-Check ↗</a>
      <a class="btn btn--ghost" href="index.html#showreel">Showreel ansehen</a>
      <a class="btn btn--ghost" href="index.html#angebote">Angebote</a>
      <a class="btn btn--ghost" href="ratgeber.html">Ratgeber</a>
      <a class="btn btn--ghost" href="index.html#kontakt">Projekt starten</a>
      <div class="links__social">${Object.entries(SITE.social).filter(([, v]) => v).map(([k, v]) => `<a href="${v}" rel="me">${k}</a>`).join('')}</div>
      ${ECG}
    </section>`,
});

/* ---------- Englische Seite ---------- */
const faqEn = `
    <section class="faq" id="faq" aria-labelledby="faq-h">
      <div class="section-head"><p class="label" data-reveal>Questions</p><h2 id="faq-h" data-reveal>Fair <em>questions</em>.</h2></div>
      <div class="faq__list">
        ${EN.faq.map(([q, a]) => `<details data-reveal><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </section>`;
const formEn = `
    <section class="contact" id="kontakt" data-mood="#ff4d2e">
      <div class="contact__intro">
        <p class="label" data-reveal>Contact</p>
        <h2 class="contact__title" data-reveal>Show me your <em>product</em>.</h2>
        <p data-reveal>Tell me what you want to advertise. You get a personal answer with a suggestion for a first step.</p>
        <a class="contact__mail" href="mailto:${SITE.email}" data-cursor="Write" data-reveal>${SITE.email} <span aria-hidden="true">↗</span></a>
        <a class="contact__phone" href="tel:+49${SITE.phone.replace(/^0/, '').replace(/\s/g, '')}" data-reveal>+49 ${SITE.phone.replace(/^0/, '')}</a>
      </div>
      <form class="form" data-reveal aria-label="Enquiry" novalidate>
        <fieldset class="pick field--wide"><legend>What is it about?</legend>
          <div class="pick__opts">${EN.topics.map((t, i) => `<label><input type="radio" name="topic" value="${esc(t)}"${i === 0 ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
        </fieldset>
        <div class="field field--wide"><label for="f-msg">What do you want to advertise? <span aria-hidden="true">*</span></label><textarea id="f-msg" name="message" rows="4" required aria-describedby="f-msg-e" placeholder="For example: our new hampers, from March, mainly on Instagram"></textarea><small class="field__err" id="f-msg-e">A short line about it is enough.</small></div>
        <div class="field"><label for="f-name">Name <span aria-hidden="true">*</span></label><input id="f-name" name="name" autocomplete="name" required aria-describedby="f-name-e" enterkeyhint="next"><small class="field__err" id="f-name-e">What should I call you?</small></div>
        <div class="field"><label for="f-email">Email <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" required aria-describedby="f-email-e" enterkeyhint="next"><small class="field__err" id="f-email-e">A valid email address, so that I can answer.</small></div>
        <div class="field field--wide"><label for="f-company">Business <span class="field__opt">optional</span></label><input id="f-company" name="company" autocomplete="organization" enterkeyhint="send"></div>
        <div class="form__trap" aria-hidden="true"><label for="f-web">Website (please leave empty)</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
        <button class="btn btn--primary" type="submit" data-magnetic>Send <span aria-hidden="true">↗</span></button>
        <p class="form__note">Answer on the next working day. No newsletter.</p>
        <div class="form__status" role="status" aria-live="polite"></div>
      </form>
    </section>`;
add({ file: 'en.html', lang: 'en', alt: 'index.html', title: EN.title, desc: EN.desc, body: `
    <section class="page-hero">
      <p class="label">AI ads for small businesses in the UK</p>
      <h1>One photo of your product. Ads <em>nobody skips</em>.</h1>
      <p class="page-hero__lead">I turn it into ad pictures and short videos that look like cinema and still show your real product. You see the storyboard and a fixed price first.</p>
      <div class="hero__cta"><a class="btn btn--primary" href="#kontakt" data-magnetic>Show me your product <span aria-hidden="true">↗</span></a><a class="btn btn--ghost" href="#work">See examples</a></div>
      ${ECG}
    </section>
    <section class="services" id="work">
${sectionHead('What you get', 'Pictures, video, <em>ads</em>.', 'All three from one person. The brands shown here are invented, they are concept projects of mine.')}
      <ul class="core">
        ${EN.work.map((c) => `<li data-reveal><div class="core__card">
          <span class="core__media">${pic(c.img, c.alt, { sizes: '(max-width: 900px) 92vw, 30vw' })}${c.video ? loopVideo(c.video) : ''}</span>
          <span class="core__body"><h3>${esc(c.name)}</h3><p>${esc(c.text)}</p></span>
        </div></li>`).join('\n        ')}
      </ul>
    </section>
    <section class="process" id="how">
${sectionHead('How it works', 'From photo to <em>ad</em>.', 'Four steps. You approve the storyboard and the result.')}
      <ol class="steps">
        ${EN.steps.map(([t, d, tag], i) => `<li data-reveal><span class="steps__num">${String(i + 1).padStart(2, '0')}</span><i>${tag}</i><h3>${t}</h3><p>${d}</p></li>`).join('\n        ')}
      </ol>
    </section>
    <section class="packages" id="packages">
${sectionHead('Packages', 'Three ways to <em>start</em>.', 'You get a fixed price with the storyboard. Until then it costs you nothing.')}
      <div class="packages__grid">
        ${EN.packages.map((p) => `<article class="package${p.featured ? ' package--featured' : ''}" data-reveal>
          <p class="package__kind">${p.kind}${p.featured ? ' · My suggestion' : ''}</p><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>
          <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <p class="package__price">Fixed price with your storyboard</p>
          <a class="btn${p.featured ? '' : ' btn--ghost'}" href="#kontakt">Ask about it <span aria-hidden="true">↗</span></a>
        </article>`).join('\n        ')}
      </div>
    </section>
    <section class="about">
      <div class="about__photo" data-reveal><img src="${esc(SITE.owner.photo)}" alt="${esc(SITE.owner.name)}" loading="lazy" width="640" height="800"></div>
      <div class="about__copy">
        <p class="label" data-reveal>Who you deal with</p>
        <h2 data-reveal>One person, <em>start to finish</em>.</h2>
        <p data-reveal>I plan your ad, I make it, and I answer your emails. ${SITE.name} is based in Wiesbaden, Germany, and everything runs by email and video call, in English.</p>
        <p class="about__name" data-reveal>${esc(SITE.owner.name)} <small>Founder</small></p>
      </div>
    </section>
${faqEn}
${formEn}` });
add({ file: 'privacy.html', lang: 'en', noindex: true, title: `Privacy – ${SITE.name}`, desc: `Privacy notice of ${SITE.name}`, body: `
    <section class="page-hero"><nav class="crumbs" aria-label="Breadcrumb"><a href="en.html">Home</a><span aria-hidden="true">/</span><span aria-current="page">Privacy</span></nav><p class="label">Legal</p><h1>Privacy</h1>${ECG}</section>
    <article class="prose">
      <h2>1. Who is responsible</h2>
      <p>${SITE.legal.name}<br>${SITE.legal.street}<br>${SITE.legal.city}, Germany<br>Email: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <h2>2. If I wrote to you</h2>
      <p>I look for businesses I could make ad pictures for, and I write to some of them. For this I use public information: the name of the business, its address, contact address, legal form, reviews and, where it is named, the contact person. It comes from your website, from Companies House and from your Google listing. For the sample pictures I use product photos from your website as a reference.</p>
      <p>The legal basis is my legitimate interest in presenting my service to businesses it suits (Art. 6(1)(f) GDPR and UK GDPR). I send and organise messages with services of Google (Gmail) and Anthropic (Claude), and the pictures are made with the service Higgsfield. Data may be processed in the USA. If we do not get in touch, I delete the information no later than 12 months after the last message.</p>
      <p><strong>You can object at any time.</strong> Reply “no” and I will not write again. I then keep only your address, so that I do not write to you by mistake.</p>
      <h2>3. This website</h2>
      <p>No cookies, no analytics, no tracking, no content loaded from third parties. The site is hosted by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. When you open it, technically necessary data such as your IP address, the time and the page are processed in server logs (Art. 6(1)(f) GDPR).</p>
      <h2>4. If you write to me</h2>
      <p>I use what you send me (name, email address, business, message) to answer you. The form sends it encrypted through Cloudflare to my mailbox, and the website does not store it. If no contract follows, I usually delete enquiries after 12 months at the latest. For contracts, the statutory retention periods apply.</p>
      <h2>5. Your rights</h2>
      <p>You have the right of access, correction, deletion, restriction, data portability and objection. Write to the address above. You can also complain to a data protection authority, for example the Hessian Commissioner for Data Protection and Freedom of Information in Germany or the Information Commissioner’s Office in the UK.</p>
      <p>The German version is at <a href="datenschutz.html" hreflang="de">Datenschutz</a>.</p>
    </article>` });

/* ---------- Pflichtseiten ---------- */
const LEGAL = {
  'impressum.html': ['Impressum', `
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>${SITE.legal.name}<br>${SITE.legal.street}<br>${SITE.legal.city}</p>
      <p>${SITE.name} ist ein Angebot von ${SITE.legal.parent} (Inhaber ${SITE.legal.name}).</p>
      <h2>Kontakt</h2>
      <p>Telefon: <a href="tel:+49${SITE.phone.replace(/^0/, '').replace(/\s/g, '')}">${SITE.phone}</a><br>E-Mail: <a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <h2>Umsatzsteuer</h2>
      <p>Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).</p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>${SITE.legal.name}, Anschrift wie oben</p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      <h2>Haftung für Inhalte</h2>
      <p>Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Ich bin jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Eine Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen entferne ich diese Inhalte umgehend.</p>
      <h2>Haftung für Links</h2>
      <p>Diese Webseite enthält Links zu externen Webseiten, zum Beispiel zu LinkedIn. Auf die Inhalte fremder Seiten habe ich keinen Einfluss, verantwortlich ist der jeweilige Anbieter. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Bei Bekanntwerden von Rechtsverletzungen entferne ich solche Links umgehend.</p>
      <h2>Urheberrecht und KI-Inhalte</h2>
      <p>Die Inhalte dieser Seite, darunter Texte, Bilder und Videos, wurden von mir erstellt, teilweise mit Hilfe von KI-Werkzeugen. Die gezeigten Marken in den Projekten (zum Beispiel MAVERO, SOELA, ALVEN, Holzbau Lindtal, Physio Auenblick, GLUTWERK) sind erfundene Konzeptmarken. Eine Verwendung der Inhalte außerhalb dieser Seite ist nur mit meiner schriftlichen Zustimmung erlaubt.</p>`],
  'datenschutz.html': ['Datenschutz', `
      <h2>1. Verantwortlicher</h2>
      <p>${SITE.legal.name}<br>${SITE.legal.street}<br>${SITE.legal.city}<br>E-Mail: <a href="mailto:${SITE.email}">${SITE.email}</a><br>Telefon: ${SITE.phone}</p>
      <h2>2. Überblick</h2>
      <p>Ich verarbeite personenbezogene Daten nur, soweit es für den Betrieb dieser Webseite und die Bearbeitung deiner Anfrage erforderlich ist. Diese Webseite verwendet keine Cookies, keine Analyse- und keine Tracking-Dienste. Schriften, Bilder und Videos liegen auf dem eigenen Server, es werden keine Inhalte von Drittanbietern nachgeladen.</p>
      <h2>3. Hosting und Server-Logfiles</h2>
      <p>Diese Webseite wird bei Cloudflare gehostet. Anbieter ist die Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (für die EU: Cloudflare Germany GmbH, München). Beim Aufruf werden technisch notwendige Daten (zum Beispiel IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp) in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb). Dabei können Daten in die USA übertragen werden. Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert; für die Übermittlung besteht damit ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).</p>
      <h2>4. Kontaktaufnahme</h2>
      <p>Wenn du mir per E-Mail, Telefon oder über das Anfrageformular schreibst, verarbeite ich deine Angaben (Name, E-Mail-Adresse, falls angegeben Unternehmen und Nachricht) zur Bearbeitung deiner Anfrage. Das Anfrageformular überträgt deine Angaben verschlüsselt an eine Funktion dieser Webseite bei Cloudflare, die sie mir über den E-Mail-Dienst von Cloudflare als E-Mail zustellt. Auf der Webseite selbst werden die Angaben nicht gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).</p>
      <h2>5. Wenn ich dich angeschrieben habe</h2>
      <p>Ich suche Betriebe, für die ich Werbebilder machen könnte, und schreibe manche davon an. Dafür verarbeite ich öffentlich zugängliche Angaben: Name des Betriebs, Anschrift, Kontaktadresse, Rechtsform, Bewertungen und, wenn genannt, den Namen der Ansprechperson. Die Angaben stammen von deiner Webseite, aus dem Handelsregister (in Großbritannien Companies House) und aus deinem Google-Eintrag. Für die Beispielbilder nutze ich Fotos deiner Produkte von deiner Webseite als Vorlage.</p>
      <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist es, mein Angebot passenden Betrieben vorzustellen. Ich versende und ordne die Nachrichten mit Diensten von Google (Gmail) und Anthropic (Claude), die Bilder entstehen mit dem Dienst Higgsfield. Dabei können Daten in den USA verarbeitet werden. Kommt kein Kontakt zustande, lösche ich die Angaben spätestens 12 Monate nach der letzten Nachricht.</p>
      <p><strong>Du kannst jederzeit widersprechen.</strong> Antworte mit „Nein“ oder „No“, dann schreibe ich nicht mehr. Ich merke mir dann nur noch deine Adresse, damit ich dich nicht versehentlich erneut anschreibe.</p>
      <h2>6. Sichtbarkeits-Check</h2>
      <p>Der Sichtbarkeits-Check läuft vollständig in deinem Browser. Deine Antworten werden nicht an mich übertragen, solange du sie mir nicht selbst schickst.</p>
      <h2>7. Links zu anderen Seiten</h2>
      <p>Diese Webseite verlinkt auf andere Seiten, zum Beispiel auf LinkedIn. Erst wenn du einen solchen Link anklickst, werden Daten an den jeweiligen Anbieter übertragen.</p>
      <h2>8. Speicherdauer</h2>
      <p>Anfragen speichere ich, solange es zur Bearbeitung erforderlich ist. Kommt kein Vertrag zustande, lösche ich sie in der Regel spätestens nach 12 Monaten. Bei einem Vertrag gelten die gesetzlichen Aufbewahrungsfristen (zum Beispiel für Rechnungen).</p>
      <h2>9. Verschlüsselung</h2>
      <p>Diese Seite nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung. Du erkennst sie am „https://“ in der Adresszeile.</p>
      <h2>10. Deine Rechte</h2>
      <p>Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Schreib dazu einfach an die oben genannte E-Mail-Adresse. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit.</p>
      <h2>11. Änderungen</h2>
      <p>Ich passe diese Erklärung an, wenn sich die Seite oder die Rechtslage ändert. Es gilt die jeweils hier veröffentlichte Fassung.</p>`],
};
for (const [file, [title, html]] of Object.entries(LEGAL)) {
  add({ file, noindex: true, title: `${title} – ${SITE.name}`, desc: `${title} von ${SITE.name}`,
    body: `${pageHero('Rechtliches', title, '', [['Start', 'index.html'], [title]])}
    <article class="prose">${html}
    </article>` });
}
add({ file: '404.html', noindex: true, title: `Seite nicht gefunden – ${SITE.name}`, desc: 'Diese Seite gibt es nicht.',
  body: `${pageHero('(404)', 'Kein <em>Puls</em> an dieser Adresse', 'Die Seite gibt es nicht oder nicht mehr.', [['Start', 'index.html'], ['404']])}
    <section class="band"><a class="btn" href="index.html" data-magnetic>Zur Startseite <span aria-hidden="true">↗</span></a></section>` });

/* ---------- Schreiben ---------- */
for (const p of pages) writeFileSync(join(ROOT, p.file), layout(p));

const indexed = pages.filter((p) => !p.noindex && p.file !== 'links.html');
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map((p) => `  <url><loc>${url(p.file)}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'robots.txt'), `# Suchmaschinen und KI-Dienste dürfen alles lesen
User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`);

mkdirSync(join(ROOT, 'assets'), { recursive: true });
mkdirSync(join(ROOT, 'media'), { recursive: true });
const pulsePath = 'M2 15h14l5-11 8 21 6-14 4 4h23';
writeFileSync(join(ROOT, 'assets/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a0a0a"/><path transform="translate(0 18)" d="${pulsePath}" fill="none" stroke="#c6ff3d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>\n`);
const logo = (ink) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 64"><path transform="translate(4 10) scale(1.5)" d="${pulsePath}" fill="none" stroke="#c6ff3d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="112" y="46" font-family="Helvetica Neue, Inter, Arial, sans-serif" font-weight="900" font-size="44" letter-spacing="-1.5" fill="${ink}">${SITE.name}</text></svg>\n`;
writeFileSync(join(ROOT, 'assets/logo.svg'), logo('#f2f0e9'));
writeFileSync(join(ROOT, 'assets/logo-dunkel.svg'), logo('#0a0a0a'));
writeFileSync(join(ROOT, 'media/LIESMICH.txt'), `Videos und Vorschaubilder hier ablegen, z. B. reel-01.mp4 und reel-01.jpg.
Danach in tools/site.config.mjs bei REELS unter src und poster eintragen und
"node tools/build.mjs" ausführen. Format: MP4 (H.264), Hochformat 9:16.
`);

console.log(`${pages.length} Seiten erzeugt:`, pages.map((p) => p.file).join(', '));
