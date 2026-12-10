/* VITAKT — Interaktionen. Keine Abhängigkeiten. */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const nf = new Intl.NumberFormat('de-DE');
  const EMAIL = document.body.dataset.email || '';
  const ENDPOINT = document.body.dataset.endpoint || '';
  const PULSE = '<svg viewBox="0 0 64 28" fill="none" aria-hidden="true"><path d="M2 15h14l5-11 8 21 6-14 4 4h23"/></svg>';

  /* ---------- Motion-Schalter ---------- */
  const motionListeners = [];
  const isStill = () => root.classList.contains('still');
  const toggle = $('.motion-toggle');
  if (reduced) root.classList.add('still');
  if (toggle) {
    toggle.hidden = reduced;
    toggle.addEventListener('click', () => {
      const still = root.classList.toggle('still');
      toggle.setAttribute('aria-pressed', String(!still));
      motionListeners.forEach((fn) => fn(!still));
    });
  }

  /* ---------- Preloader (nur Startseite) ---------- */
  const loader = $('.loader');
  const finishLoading = () => {
    loader?.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };
  // Wer per Anker (#kontakt) oder mit reduzierter Bewegung kommt, sieht keinen Ladebildschirm
  if (!loader || reduced || location.hash) {
    finishLoading();
  } else {
    const count = $('.loader__count');
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1300, 1);
      count.textContent = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishLoading, 150);
    };
    requestAnimationFrame(tick);
  }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Menü schließt nach Auswahl ---------- */
  const menu = $('#menu');
  menu?.addEventListener('click', (e) => {
    if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
  });

  /* ---------- Scroll-Fortschritt: Fallback ohne scroll()-Timeline ---------- */
  if (!CSS.supports('animation-timeline', 'scroll()')) {
    const bar = $('.progress');
    const update = () => {
      const max = root.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- Text in Wörter zerlegen ---------- */
  $$('[data-split]').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
  });

  /* ---------- Einblenden + Zähler ---------- */
  const countTo = (el, target, { decimals = 0, prefix = '', suffix = '', duration = 1800 } = {}) => {
    const fmt = (v) => prefix + v.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    if (reduced || target === 0) { el.textContent = fmt(target); return; }
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      $$('[data-count]', entry.target).forEach((el) => countTo(el, parseFloat(el.dataset.count), {
        decimals: parseInt(el.dataset.decimals || '0', 10), prefix: el.dataset.prefix, suffix: el.dataset.suffix,
      }));
      io.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => io.observe(el));

  /* ---------- Cursor + magnetische Elemente ---------- */
  if (finePointer) {
    const cursor = $('.cursor');
    const label = $('.cursor__label');
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      cursor.style.translate = `${x}px ${y}px`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX; ty = e.clientY;
      if (!cursor.classList.contains('is-visible')) { x = tx; y = ty; cursor.classList.add('is-visible'); }
      if (!raf) raf = requestAnimationFrame(loop);

      const labelled = e.target.closest('[data-cursor]');
      const interactive = e.target.closest('a, button, summary, label');
      cursor.classList.toggle('has-label', !!labelled);
      cursor.classList.toggle('is-hover', !labelled && !!interactive);
      if (labelled) label.textContent = labelled.dataset.cursor;
    }, { passive: true });
    root.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));

    if (!reduced) {
      $$('[data-magnetic]').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          if (isStill()) return;
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.transition = 'translate .15s ease-out, background-color .25s, color .25s';
          el.style.translate = `${dx * 0.28}px ${dy * 0.4}px`;
        });
        el.addEventListener('pointerleave', () => {
          el.style.transition = 'translate .6s cubic-bezier(.2,.8,.2,1), background-color .25s, color .25s';
          el.style.translate = '0 0';
        });
      });
    }
  }

  /* ---------- Hero-Canvas: Netzwerk mit Herzschlag ---------- */
  const canvas = $('.hero__canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    const LINK = 140;
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, nodes = [], visible = true, raf = 0, last = 0, beatClock = 0;
    const rings = [];

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h);

      // Herzschlag: zwei Wellen kurz hintereinander
      beatClock += dt;
      if (beatClock > 2600) {
        beatClock = 0;
        const ox = w * 0.72, oy = h * 0.4;
        rings.push({ x: ox, y: oy, r: 0, a: 1 }, { x: ox, y: oy, r: -90, a: 0.7 });
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += dt * 0.55;
        if (ring.r > Math.hypot(w, h)) { rings.splice(i, 1); continue; }
        if (ring.r > 0) {
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(198,255,61,${0.1 * ring.a * Math.max(0, 1 - ring.r / (w * 0.9))})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      for (const p of nodes) {
        p.x += p.vx * dt * 0.06; p.y += p.vy * dt * 0.06;
        if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;

        // Maus schiebt Knoten sanft weg
        const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 120 && md > 0.01) {
          const f = (1 - md / 120) * 1.6;
          p.x += (mdx / md) * f; p.y += (mdy / md) * f;
        }
        for (const ring of rings) {
          if (ring.r > 0 && Math.abs(Math.hypot(p.x - ring.x, p.y - ring.y) - ring.r) < 26) p.glow = Math.max(p.glow, ring.a);
        }
        p.glow *= 0.955;
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          if (dx > LINK || dx < -LINK || dy > LINK || dy < -LINK) continue;
          const d = Math.hypot(dx, dy);
          if (d > LINK) continue;
          const t = 1 - d / LINK;
          const g = Math.max(a.glow, b.glow);
          ctx.strokeStyle = g > 0.08
            ? `rgba(198,255,61,${t * (0.12 + g * 0.55)})`
            : `rgba(242,240,233,${t * 0.12})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 200) {
          ctx.strokeStyle = `rgba(198,255,61,${(1 - md / 200) * 0.6})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          a.glow = Math.max(a.glow, (1 - md / 200) * 0.8);
        }
      }

      for (const p of nodes) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + p.glow * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = p.glow > 0.08 ? `rgba(198,255,61,${0.45 + p.glow * 0.55})` : 'rgba(242,240,233,.4)';
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(28, Math.min(120, Math.round((w * h) / 13000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 1.8, glow: 0,
      }));
      draw(0);
    };

    const frame = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      const shouldRun = visible && !isStill() && !document.hidden;
      if (shouldRun && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
      else if (!shouldRun && raf) { cancelAnimationFrame(raf); raf = 0; }
    };

    hero.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    hero.addEventListener('pointerdown', (e) => {
      if (isStill()) return;
      const r = canvas.getBoundingClientRect();
      rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 0, a: 1 });
    });

    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(hero);
    document.addEventListener('visibilitychange', sync);
    motionListeners.push(sync);
  }

  /* ---------- Boost ---------- */
  const boostBtn = $('.boost__btn');
  if (boostBtn) {
    const value = $('.boost__value');
    const level = $('.boost__level');
    const bar = $('.boost__bar span');
    const GOAL = 1000000;
    const LEVELS = [[0, 'Warm-up'], [20000, 'Sichtbar'], [120000, 'Im Gespräch'], [400000, 'Trending'], [GOAL, 'Viral']];
    const SYMBOLS = ['♥', '+1', '↗', '★', '♥'];
    let reach = 0, shown = 0, clicks = 0, raf = 0;

    const render = () => {
      shown += (reach - shown) * 0.18;
      if (reach - shown < 1) shown = reach;
      value.textContent = nf.format(Math.round(shown));
      raf = shown < reach ? requestAnimationFrame(render) : 0;
    };

    const burst = (x, y) => {
      for (let i = 0; i < 7; i++) {
        const el = document.createElement('span');
        el.className = 'particle';
        el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        if (Math.random() < 0.3) el.style.color = 'var(--hot)';
        document.body.append(el);
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
        const dist = 90 + Math.random() * 170;
        el.animate([
          { translate: `${x}px ${y}px`, scale: 0.4, opacity: 1 },
          { translate: `${x + Math.cos(angle) * dist}px ${y + Math.sin(angle) * dist}px`, scale: 1 + Math.random(), opacity: 0 },
        ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.2,1)' })
          .finished.then(() => el.remove());
      }
    };

    boostBtn.addEventListener('click', (e) => {
      clicks++;
      // Jeder Klick wirkt stärker als der letzte
      reach = Math.min(GOAL, Math.round(reach * 1.5 + 900 + Math.random() * 1500 * clicks));
      const idx = LEVELS.reduce((acc, [min], i) => (reach >= min ? i : acc), 0);
      if (level.dataset.level !== String(idx)) {
        level.dataset.level = idx;
        level.textContent = LEVELS[idx][1];
      }
      bar.style.transform = `scaleX(${Math.pow(reach / GOAL, 0.45)})`;
      if (reduced) { value.textContent = nf.format(reach); return; }
      if (!raf) raf = requestAnimationFrame(render);
      if (!isStill()) {
        const r = boostBtn.getBoundingClientRect();
        // Tastatur-Klicks haben keine Koordinaten
        burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
      }
    });
  }

  /* ---------- Videoplayer ---------- */
  const player = $('#player');
  if (player) {
    const stage = $('.player__stage', player);
    document.addEventListener('click', (e) => {
      const reel = e.target.closest('.reel');
      if (!reel) return;
      const { src, title } = reel.dataset;
      if (src) {
        const video = document.createElement('video');
        Object.assign(video, { src, controls: true, playsInline: true, autoplay: true });
        video.setAttribute('aria-label', title);
        stage.replaceChildren(video);
      } else {
        stage.innerHTML = `<div class="player__empty">${PULSE}<strong></strong><p>Hier läuft bald das Video. Der Platz ist reserviert.</p></div>`;
        $('strong', stage).textContent = title;
      }
      player.showModal();
    });
    // Video stoppen, sobald der Dialog schließt (auch per Esc oder Klick daneben)
    player.addEventListener('close', () => stage.replaceChildren());
    // Fallback für Browser ohne closedby: Klick auf den Hintergrund schließt
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      player.addEventListener('click', (e) => { if (e.target === player) player.close(); });
    }
  }

  /* ---------- Angebots-Knöpfe füllen das Thema im Formular vor ---------- */
  $$('[data-topic]').forEach((a) => a.addEventListener('click', () => {
    const msg = $('#f-msg');
    if (msg && !msg.value) msg.value = `Interesse an: ${a.dataset.topic}\n\n`;
  }));

  /* ---------- Kontaktformular ---------- */
  $$('form.form').forEach((form) => {
    const status = $('.form__status', form);
    const say = (text, error) => {
      status.textContent = text;
      status.toggleAttribute('data-error', !!error);
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fields = $$('[required]', form);
      fields.forEach((f) => f.setAttribute('aria-invalid', String(!f.checkValidity())));
      const bad = fields.find((f) => !f.checkValidity());
      if (bad) { say('Bitte fülle die markierten Felder aus.', true); bad.focus(); return; }

      const data = Object.fromEntries(new FormData(form));
      if (ENDPOINT) {
        say('Wird gesendet …');
        try {
          const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          say('Danke! Deine Anfrage ist angekommen.');
        } catch {
          say(`Das Senden hat nicht geklappt. Schreib bitte direkt an ${EMAIL}.`, true);
        }
        return;
      }
      // Ohne Formular-Dienst: fertige E-Mail im Mailprogramm öffnen
      const body = `Name: ${data.name}\nUnternehmen: ${data.company || '–'}\nE-Mail: ${data.email}\nThema: ${data.topic}\n\n${data.message}`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Anfrage: ' + data.topic)}&body=${encodeURIComponent(body)}`;
      say(`Dein Mailprogramm öffnet sich mit der fertigen Nachricht. Falls nicht: ${EMAIL}`);
    });
    form.addEventListener('input', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) e.target.setAttribute('aria-invalid', 'false');
    });
  });

  /* ---------- Sichtbarkeits-Check ---------- */
  const check = $('.check__form');
  if (check) {
    const result = $('.check__result');
    const status = $('.form__status', check);
    check.addEventListener('change', (e) => e.target.closest('.q')?.removeAttribute('data-missing'));
    check.addEventListener('submit', (e) => {
      e.preventDefault();
      const questions = $$('.q', check);
      const answers = questions.map((q) => $('input:checked', q));
      const firstMissing = answers.indexOf(null);
      questions.forEach((q, i) => q.toggleAttribute('data-missing', !answers[i]));
      if (firstMissing > -1) {
        status.textContent = 'Bitte beantworte alle zehn Fragen.';
        status.setAttribute('data-error', '');
        $('input', questions[firstMissing]).focus();
        return;
      }
      status.textContent = '';

      const cats = {};
      const tips = [];
      let total = 0;
      questions.forEach((q, i) => {
        const v = Number(answers[i].value);
        total += v;
        const c = (cats[q.dataset.cat] ||= { got: 0, max: 0 });
        c.got += v; c.max += 2;
        if (v < 2) tips.push({ v, tip: q.dataset.tip });
      });
      const score = Math.round((total / (questions.length * 2)) * 100);
      tips.sort((a, b) => a.v - b.v);

      const verdict = score >= 80 ? 'Starke Basis. Jetzt geht es um Reichweite.'
        : score >= 50 ? 'Solide, mit klaren Lücken.'
        : 'Hier liegt viel Sichtbarkeit brach.';
      $('.check__verdict', result).textContent = verdict;
      $('.check__cats', result).innerHTML = Object.entries(cats)
        .map(([name, c]) => `<div><strong>${Math.round((c.got / c.max) * 100)} %</strong><span>${name}</span></div>`).join('');
      const list = $('.check__tips', result);
      list.replaceChildren(...(tips.length ? tips.slice(0, 3) : [{ tip: 'Alles Wichtige ist erledigt. Der nächste Hebel sind bezahlte Kampagnen und mehr Videoformate.' }])
        .map(({ tip }) => Object.assign(document.createElement('li'), { textContent: tip })));
      $('.check__mail', result).href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Sichtbarkeits-Check: ${score} von 100`)}&body=${encodeURIComponent(`Mein Ergebnis im Sichtbarkeits-Check: ${score} von 100.\n\nIch möchte darüber sprechen.\n\nUnternehmen:\nWebseite:\n`)}`;

      result.hidden = false;
      $('.boost__bar span', result).style.transform = `scaleX(${score / 100})`;
      countTo($('output', result), score, { duration: 1400 });
      result.focus({ preventScroll: true });
      result.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* ---------- Teilen (Kampagnenseiten) ---------- */
  const copyBtn = $('[data-copy-link]');
  if (copyBtn) {
    const status = $('.share .form__status');
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        status.textContent = 'Link kopiert.';
      } catch {
        status.textContent = location.href;
      }
    });
    const wa = $('[data-share="whatsapp"]');
    if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(document.title + ' ' + location.href)}`;
  }
})();
