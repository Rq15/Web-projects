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
    toggle.addEventListener('click', () => {
      const still = root.classList.toggle('still');
      toggle.setAttribute('aria-pressed', String(!still));
      motionListeners.forEach((fn) => fn(!still));
    });
  }

  /* ---------- Preloader (nur Startseite): Kanalwechsel durch die Welten, dann Vorhang auf ---------- */
  const loader = $('.loader');
  const finishLoading = () => {
    document.body.classList.add('is-loaded');
    if (!loader) return;
    loader.classList.add('is-opening');
    setTimeout(() => loader.classList.add('is-done'), 850);
  };
  // Wer per Anker (#kontakt) oder mit reduzierter Bewegung kommt, sieht keinen Ladebildschirm
  let seen = false;
  try { seen = !!sessionStorage.getItem('vitakt-seen'); sessionStorage.setItem('vitakt-seen', '1'); } catch { /* Speicher gesperrt: Ladebildschirm läuft jedes Mal */ }
  // Ladebildschirm nur beim ersten Besuch der Sitzung
  if (!loader || reduced || location.hash || seen) {
    loader?.classList.add('is-opening', 'is-done');
    document.body.classList.add('is-loaded');
  } else {
    const count = $('.loader__count');
    const words = $$('.loader__worlds span');
    const DURATION = 650;
    const start = performance.now();
    let shown = -1;
    const tick = (now) => {
      const p = Math.min((now - start) / DURATION, 1);
      count.textContent = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      const idx = Math.min(words.length - 1, Math.floor(p * words.length));
      if (idx !== shown) {
        words[shown]?.classList.remove('is-on');
        words[idx].classList.add('is-on');
        shown = idx;
        // kurzer Bildstörungs-Ruck bei jedem Weltwechsel
        loader.style.setProperty('--gx', String((Math.random() - 0.5) * 24));
        loader.setAttribute('data-glitch', '');
        setTimeout(() => loader.removeAttribute('data-glitch'), 90);
      }
      if (p < 1) requestAnimationFrame(tick);
      else finishLoading();
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Filmkorn: einmal erzeugt, per CSS bewegt ---------- */
  const grain = $('.grain');
  if (grain) {
    const g = document.createElement('canvas');
    g.width = g.height = 160;
    const gctx = g.getContext('2d');
    const img = gctx.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    gctx.putImageData(img, 0, 0);
    grain.style.backgroundImage = `url(${g.toDataURL()})`;
  }

  /* ---------- Lebendiger Hintergrund (WebGL): fließender Nebel in Markenfarben ---------- */
  const mood = { target: [1, 0.30, 0.18], current: [1, 0.30, 0.18] };
  const hexToRgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const setMood = (hex) => { mood.target = hexToRgb(hex); };
  const atmos = $('.atmos');
  const gl = atmos && atmos.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  let pulseAtmos = () => {};
  if (gl) {
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const FS = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform vec3 uMood;uniform float uScroll;uniform float uBeat;
float h(float n){return fract(sin(n*91.345)*47453.5453);}
// Lichtstreifen, die aus einem Fluchtpunkt auf den Betrachter zufliegen
float streaks(vec2 p,float bins,float t,float seed){
  float a=atan(p.y,p.x)/6.2831853+.5;
  float r=length(p);
  float cell=a*bins;float id=floor(cell);
  float rnd=h(id+seed);
  if(rnd<.45)return 0.;
  float z=fract(rnd*13.7+t*(.06+rnd*.10));
  float head=z*z*2.2;
  float len=.03+z*z*.9;
  float body=smoothstep(head-len,head,r)*step(r,head);
  float w=abs(fract(cell)-.5);
  float thin=smoothstep(.18+z*.12,0.,w);
  return body*thin*smoothstep(0.,.25,z)*(.4+.6*rnd);
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;float asp=uRes.x/uRes.y;
  vec2 c=vec2(.5+(uMouse.x-.5)*.18,.5+(uMouse.y-.5)*.12);
  vec2 p=(uv-c);p.x*=asp;
  float t=uTime;
  vec3 col=vec3(.02,.015,.02);
  // ruhige Lichtflächen, die langsam wandern; eine folgt sanft der Maus
  vec2 q=uv;q.x*=asp;
  vec2 b1=vec2(asp*(.80+.07*sin(t*.07)),.85+.06*cos(t*.05));
  vec2 b2=vec2(asp*(.10+.06*cos(t*.06)),.10+.07*sin(t*.08));
  vec2 b3=mix(vec2(asp*.5,.45),vec2(uMouse.x*asp,uMouse.y),.35);
  float g1=exp(-dot(q-b1,q-b1)*2.4);
  float g2=exp(-dot(q-b2,q-b2)*3.);
  float g3=exp(-dot(q-b3,q-b3)*5.);
  vec3 deep=uMood*.55+vec3(.25,0.,.35)*.45;
  col+=uMood*g1*.30+deep*g2*.24+uMood*g3*.05*(1.+(1.-uBeat)*.6);
  float vig=smoothstep(1.3,.25,length(uv-.5));
  col*=mix(.6,1.,vig);
  gl_FragColor=vec4(col,1.);
}`;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const U = (k) => gl.getUniformLocation(prog, k);
            const uRes = U('uRes'), uTime = U('uTime'), uMouse = U('uMouse'), uMood = U('uMood'), uScroll = U('uScroll'), uBeat = U('uBeat');
      const SCALE = Math.min(1, 1.25 / (devicePixelRatio || 1)); // scharfe Linien, aber nicht in voller Retina-Auflösung
      const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
      let beat = 1, speed = 0, flight = 0, lastY = scrollY, raf = 0, t0 = performance.now(), lastT = t0;
      const resize = () => {
        atmos.width = Math.max(1, Math.round(innerWidth * SCALE));
        atmos.height = Math.max(1, Math.round(innerHeight * SCALE));
        gl.viewport(0, 0, atmos.width, atmos.height);
        gl.uniform2f(uRes, atmos.width, atmos.height);
      };
      const render = (now) => {
        const dt = Math.min(now - lastT, 50); lastT = now;
        pointer.x += (pointer.tx - pointer.x) * 0.05; pointer.y += (pointer.ty - pointer.y) * 0.05;
        for (let i = 0; i < 3; i++) mood.current[i] += (mood.target[i] - mood.current[i]) * 0.04;
        beat = Math.min(1, beat + dt / 1800);
        // Scrollen beschleunigt den Flug
        speed += (Math.min(Math.abs(scrollY - lastY) / Math.max(dt, 1), 6) - speed) * 0.08;
        lastY = scrollY;
        flight += dt / 1000;
        gl.uniform1f(uTime, flight);
        gl.uniform2f(uMouse, pointer.x, pointer.y);
        gl.uniform3fv(uMood, mood.current);
        gl.uniform1f(uScroll, scrollY / innerHeight);
        gl.uniform1f(uBeat, beat);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      const frame = (now) => { render(now); raf = requestAnimationFrame(frame); };
      const sync = () => {
        const run = !isStill() && !document.hidden;
        if (run && !raf) { lastT = performance.now(); raf = requestAnimationFrame(frame); }
        else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; render(performance.now()); }
      };
      addEventListener('pointermove', (e) => { pointer.tx = e.clientX / innerWidth; pointer.ty = 1 - e.clientY / innerHeight; }, { passive: true });
      addEventListener('resize', resize);
      addEventListener('scroll', () => { if (!raf) render(performance.now()); }, { passive: true });
      document.addEventListener('visibilitychange', sync);
      motionListeners.push(sync);
      pulseAtmos = () => { beat = 0; };
      resize();
      render(performance.now());
      atmos.classList.add('is-ready');
      sync();
    }
  }

  // Abschnitte mit data-mood färben den Hintergrund, solange sie im Bild sind
  const moodIo = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting && e.target.dataset.mood) setMood(e.target.dataset.mood);
  }, { rootMargin: '-45% 0px -45% 0px' });
  $$('[data-mood]').forEach((el) => moodIo.observe(el));

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Kopfzeile: fester Hintergrund ab dem ersten Scrollen, weg beim Runterscrollen ---------- */
  const navBar = $('.nav');
  if (navBar) {
    let lastY = scrollY;
    const onScroll = () => {
      const y = Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight));
      navBar.classList.toggle('is-solid', y > 24);
      if (y !== lastY) navBar.classList.toggle('is-hidden', y > lastY && y > navBar.offsetHeight * 2 && !$('#menu:popover-open'));
      lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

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
    // Vorleseprogramme bekommen den ganzen Satz, die einzelnen Wörter sind nur Schmuck
    el.innerHTML = `<span class="sr-only">${words.join(' ')}</span>` + words.map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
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

    const par = { x: 0, y: 0 };
    let gridZ = 0;
    // Perspektiv-Gitter am Boden: läuft auf den Betrachter zu, kippt mit der Maus, leuchtet beim Herzschlag
    const drawFloor = (dt) => {
      const horizon = h * 0.6 + par.y * 18;
      const vx = w * 0.5 + par.x * w * 0.12;
      gridZ = (gridZ + dt * 0.00012) % 1;
      const beatGlow = rings.length ? Math.max(0, 1 - rings[0].r / (w * 0.6)) : 0;
      const grad = ctx.createLinearGradient(0, horizon, 0, h);
      grad.addColorStop(0, 'rgba(255,77,46,0)');
      grad.addColorStop(1, `rgba(255,90,60,${0.22 + beatGlow * 0.3})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = -14; i <= 14; i++) {
        ctx.moveTo(vx + i * 6, horizon);
        ctx.lineTo(vx + i * w * 0.16, h);
      }
      for (let i = 0; i < 14; i++) {
        const z = (i + gridZ) / 14;
        const y = horizon + (h - horizon) * z * z;
        ctx.moveTo(0, y); ctx.lineTo(w, y);
      }
      ctx.stroke();
      // Horizont-Glühen
      const hg = ctx.createLinearGradient(0, horizon - 60, 0, horizon + 4);
      hg.addColorStop(0, 'rgba(255,77,46,0)');
      hg.addColorStop(1, `rgba(255,77,46,${0.10 + beatGlow * 0.15})`);
      ctx.fillStyle = hg;
      ctx.fillRect(0, horizon - 60, w, 64);
    };

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h);
      par.x += (((mouse.x > -999 ? mouse.x / w : 0.5) - 0.5) - par.x) * 0.04;
      par.y += (((mouse.y > -999 ? mouse.y / h : 0.5) - 0.5) - par.y) * 0.04;
      drawFloor(dt);

      // Herzschlag: zwei Wellen kurz hintereinander
      beatClock += dt;
      if (beatClock > 2600) {
        beatClock = 0;
        const ox = w * 0.72, oy = h * 0.4;
        rings.push({ x: ox, y: oy, r: 0, a: 1 }, { x: ox, y: oy, r: -90, a: 0.7 });
        pulseAtmos();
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
      const n = Math.max(16, Math.min(50, Math.round((w * h) / 30000)));
      nodes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15,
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
      const reel = e.target.closest('.reel, .reel-btn');
      if (!reel) return;
      const { src, title } = reel.dataset;
      if (src) {
        const video = document.createElement('video');
        Object.assign(video, { src, controls: true, playsInline: true, autoplay: true });
        const at = parseFloat(reel.dataset.start || '0');
        if (at) video.addEventListener('loadedmetadata', () => { video.currentTime = at; }, { once: true });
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
    // Paket auf das passende Thema im Formular legen
    const want = /bild/i.test(a.dataset.topic) ? 'Produktbilder' : /spot|start|video/i.test(a.dataset.topic) ? 'Werbevideo' : 'Noch unklar';
    const pick = $$('form.form input[name="topic"]').find((r) => r.value === want);
    if (pick && a.closest('.package')) pick.checked = true;
  }));

  /* ---------- Kontaktformular ---------- */
  const t = (de, en) => (document.documentElement.lang === 'en' ? en : de);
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
      if (bad) { say(t('Bitte fülle die markierten Felder aus.', 'Please fill in the marked fields.'), true); bad.focus(); return; }

      const data = Object.fromEntries(new FormData(form));
      const body = `Name: ${data.name}\nUnternehmen: ${data.company || '–'}\nE-Mail: ${data.email}\nThema: ${data.topic}\n\n${data.message}`;
      // Ausweg, falls der Versand nicht klappt: Nachricht kopieren oder im Mailprogramm öffnen
      const fallback = () => {
        const copy = Object.assign(document.createElement('button'), { type: 'button', className: 'form__copy', textContent: t('Nachricht kopieren', 'Copy message') });
        copy.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(body); copy.textContent = t('Kopiert', 'Copied'); }
          catch { copy.textContent = t('Kopieren hat nicht geklappt', 'Copying did not work'); }
        });
        const mail = Object.assign(document.createElement('a'), { className: 'form__copy', textContent: t('Im Mailprogramm öffnen', 'Open in email app'), href: `mailto:${EMAIL}?subject=${encodeURIComponent('Anfrage: ' + data.topic)}&body=${encodeURIComponent(body)}` });
        status.append(copy, mail);
      };
      if (ENDPOINT) {
        const btn = $('button[type="submit"]', form);
        btn.disabled = true;
        say(t('Wird gesendet …', 'Sending …'));
        try {
          const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          const out = await res.json().catch(() => ({}));
          if (res.status === 422 && Array.isArray(out.fields)) {
            out.fields.forEach((n) => form.elements[n]?.setAttribute('aria-invalid', 'true'));
            say(t('Bitte prüfe die markierten Felder.', 'Please check the marked fields.'), true);
            form.elements[out.fields[0]]?.focus();
            return;
          }
          if (!res.ok || !out.ok) throw new Error(res.status);
          form.reset();
          say(t('Danke! Deine Anfrage ist angekommen. Du bekommst am nächsten Werktag eine Antwort.', 'Thank you! Your message has arrived. You will get an answer on the next working day.'));
        } catch {
          say(t(`Das Senden hat gerade nicht geklappt. Deine Nachricht ist nicht verloren: Schick sie bitte direkt an ${EMAIL}.`, `Sending did not work just now. Your message is not lost: please send it directly to ${EMAIL}.`), true);
          fallback();
        } finally {
          btn.disabled = false;
        }
        return;
      }
      // Ohne Formular-Dienst: fertige E-Mail im Mailprogramm öffnen
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Anfrage: ' + data.topic)}&body=${encodeURIComponent(body)}`;
      say(`Dein Mailprogramm öffnet sich mit der fertigen Nachricht. Falls nicht, kopiere sie und schick sie an ${EMAIL}.`);
      fallback();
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

  /* ---------- Projektfilter ---------- */
  const filterBar = document.querySelector('.filters');
  if (filterBar) {
    const cards = [...document.querySelectorAll('.paper__grid .pcard')];
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filterBar.querySelectorAll('button').forEach((b) => b.classList.toggle('is-on', b === btn));
      const [kind, val] = btn.dataset.filter.split(':');
      cards.forEach((c) => {
        const show = kind === '*' || (kind === 'area' ? c.dataset.areas.split(' ').includes(val) : c.dataset.industry === val);
        c.hidden = !show;
        if (show) c.classList.add('in');
      });
    });
  }


  /* ---------- Stumme Schleifenvideos: laden und laufen nur, solange sie im Bild sind ---------- */
  const loops = $$('video.loop');
  if (loops.length && !(navigator.connection && navigator.connection.saveData)) {
    const narrow = matchMedia('(max-width: 700px)').matches;
    const start = (v) => {
      if (isStill()) return;
      if (!v.getAttribute('src')) v.src = (narrow && v.dataset.srcSmall) || v.dataset.src;
      v.play().then(() => v.classList.add('is-playing')).catch(() => {});
    };
    const seenNow = new WeakSet();
    const loopIo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { seenNow.add(e.target); start(e.target); }
        else { seenNow.delete(e.target); e.target.pause(); }
      }
    }, { threshold: 0.2 });
    loops.forEach((v) => loopIo.observe(v));
    motionListeners.push((on) => loops.forEach((v) => { if (on && seenNow.has(v)) start(v); else v.pause(); }));
  }

  /* ---------- Videoreihe: Pfeile blättern, Wischen und Tastatur bleiben wie gewohnt ---------- */
  $$('.strip').forEach((strip) => {
    const track = $('.reels', strip);
    const btns = $$('.strip__nav button', strip);
    const step = () => {
      const first = track.firstElementChild;
      return first ? (first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || '16')) * 2 : track.clientWidth;
    };
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      btns[0].setAttribute('aria-disabled', String(track.scrollLeft < 4));
      btns[1].setAttribute('aria-disabled', String(track.scrollLeft > max - 4));
      strip.classList.toggle('is-static', max < 4);
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: reduced ? 'auto' : 'smooth' });
    }));
    track.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(track);
  });

  /* ---------- Fahrplan: drei Antworten ergeben einen Vorschlag ---------- */
  const planForm = $('.planner__form');
  if (planForm) {
    const WAS = {
      produkt: { title: 'Dein Produkt als Hauptfigur', steps: ['Werbevideo im Hochformat, 15 bis 20 Sekunden', 'Produktbilder für Shop und Feed', 'Anzeigen auf Instagram und TikTok'], kpi: 'Verkäufe und Kosten pro Kauf', topic: 'Werbevideo' },
      dienst: { title: 'Ein Problem zeigen, das du löst', steps: ['Werbevideo, das ein Problem deiner Kunden zeigt', 'Landingpage mit einem einzigen Ziel', 'Anzeigen auf Instagram und Google'], kpi: 'Anfragen und Kosten pro Anfrage', topic: 'Werbevideo' },
      laden: { title: 'Die Nachbarschaft neugierig machen', steps: ['Kurzvideo, das Lust auf einen Besuch macht', 'Bilder für Google-Profil und Feed', 'Anzeigen im Umkreis deines Standorts'], kpi: 'Anrufe, Routenanfragen und Reservierungen', topic: 'Anzeigen' },
      jobs: { title: 'Zeigen, wie es bei euch ist', steps: ['Recruiting-Video im Hochformat', 'Bewerbungsseite, in einer Minute ausgefüllt', 'Anzeigen auf Instagram und TikTok'], kpi: 'Bewerbungen pro Monat', topic: 'Werbevideo' },
    };
    const STAND = {
      null: 'Start mit einem Video und einer Anzeige, dann zeigt sich, was ankommt.',
      poste: 'Ich schaue mir deine letzten Beiträge an und baue daraus ein Video mit stärkerem Einstieg.',
      ads: 'Neue Videos laufen im Test gegen deine bisherigen Anzeigen. Die bessere Version bekommt das Budget.',
    };
    const TAKT = { test: 'Kampagne', dauer: 'Content im Takt' };
    const card = $('.planner__card');
    let plan = null;
    const render = () => {
      const a = Object.fromEntries(new FormData(planForm));
      const w = WAS[a.was];
      plan = { ...w, start: STAND[a.stand], paket: TAKT[a.takt] };
      $('.planner__title', card).textContent = w.title;
      $('.planner__list', card).replaceChildren(...w.steps.map((s) => Object.assign(document.createElement('li'), { textContent: s })));
      $('[data-plan="start"]', card).textContent = plan.start;
      $('[data-plan="kpi"]', card).textContent = plan.kpi;
      $('[data-plan="paket"]', card).textContent = plan.paket;
    };
    planForm.addEventListener('change', render);
    planForm.addEventListener('submit', (e) => e.preventDefault());
    render();
    $('.planner__go', card).addEventListener('click', () => {
      const msg = $('#f-msg');
      if (msg) msg.value = `Mein Fahrplan von der Webseite:\n${plan.steps.map((s) => '· ' + s).join('\n')}\nMessen an: ${plan.kpi}\nAngebot: ${plan.paket}\n\nDazu noch: `;
      const radio = $$('form.form input[name="topic"]').find((r) => r.value === plan.topic);
      if (radio) radio.checked = true;
    });
  }

  // Wechselndes Wort im Hero mit Schreibmaschinen-Effekt
  const word = document.querySelector('.hero__word');
  if (word && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = word.dataset.words.split('|'); let wi = 0, ci = words[0].length, del = true;
    const tick = () => {
      const w = words[wi];
      if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
      else { ci++; if (ci >= words[wi].length) { del = true; word.textContent = words[wi]; return setTimeout(tick, 1800); } }
      word.textContent = (del ? w : words[wi]).slice(0, Math.max(0, ci));
      setTimeout(tick, del ? 45 : 85);
    };
    setTimeout(tick, 2600);
  }
})();
