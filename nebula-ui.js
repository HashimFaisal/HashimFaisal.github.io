/* ==========================================================================
   Nebula experience layer — Nuvio Control Center
   Progressive enhancement only: every existing view, link, filter and copy
   action keeps working without this file. Colors stay inside the Midnight
   Prism allowlist enforced by scripts/validate_site.py.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const lang = () => (root.lang === 'en' ? 'en' : 'ar');
  const motionOK = () => !reduceMotion.matches;

  root.classList.add('nebula-ready');
  if (motionOK()) root.classList.add('nebula-motion');

  const copy = {
    ar: {
      trigger: 'بحث سريع',
      placeholder: 'ابحث عن إضافة، نسخة، أو قسم…',
      sections: 'الأقسام',
      plugins: 'الإضافات',
      downloads: 'التنزيلات',
      actions: 'أوامر',
      empty: 'لا توجد نتائج مطابقة',
      copy: 'نسخ',
      show: 'عرض',
      copied: 'تم نسخ رابط Manifest',
      copyFailed: 'تعذّر النسخ، افتح البطاقة وانسخ الرابط يدوياً',
      hintMove: 'تنقّل',
      hintCopy: 'نسخ أو فتح',
      hintShow: 'عرض البطاقة',
      hintClose: 'إغلاق',
      switchLang: 'التبديل إلى English',
      home: 'العودة إلى الرئيسية',
      github: 'فتح GitHub',
      dialog: 'البحث السريع في مركز Nuvio',
      results: count => `${count} نتيجة`
    },
    en: {
      trigger: 'Quick search',
      placeholder: 'Search add-ons, editions, or sections…',
      sections: 'Sections',
      plugins: 'Add-ons',
      downloads: 'Downloads',
      actions: 'Commands',
      empty: 'No matching results',
      copy: 'Copy',
      show: 'View',
      copied: 'Manifest link copied',
      copyFailed: 'Copy failed. Open the card and copy the link manually.',
      hintMove: 'Navigate',
      hintCopy: 'Copy or open',
      hintShow: 'View card',
      hintClose: 'Close',
      switchLang: 'Switch to العربية',
      home: 'Back to dashboard',
      github: 'Open GitHub',
      dialog: 'Nuvio Control Center quick search',
      results: count => `${count} results`
    }
  };
  const t = key => copy[lang()][key];

  /* ------------------------------------------------------------------------
     1. Cosmic canvas: depth starfield, pointer parallax, constellation lines
        and a hyperspace jump whenever the dashboard view changes.
     ------------------------------------------------------------------------ */
  const canvas = document.createElement('canvas');
  canvas.className = 'nebula-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  body.prepend(canvas);
  const ctx = canvas.getContext('2d', { alpha: true });

  const tints = [
    'rgba(99, 217, 233, ALPHA)',
    'rgba(170, 155, 255, ALPHA)',
    'rgba(245, 250, 255, ALPHA)',
    'rgba(245, 250, 255, ALPHA)'
  ];
  let width = 0;
  let height = 0;
  let stars = [];
  const pointer = { x: 0.5, y: 0.5, px: -9999, py: -9999 };
  const eased = { x: 0.5, y: 0.5 };
  let warp = 0;
  let warpTarget = 0;
  let scrollShift = 0;
  let rafId = 0;
  let lastFrame = 0;

  function makeStar(fresh = false) {
    return {
      x: (Math.random() - 0.5) * 2.4,
      y: (Math.random() - 0.5) * 2.4,
      z: fresh ? 0.85 + Math.random() * 0.15 : Math.random() * 0.9 + 0.1,
      size: Math.random() * 1.1 + 0.35,
      tint: tints[Math.floor(Math.random() * tints.length)],
      phase: Math.random() * Math.PI * 2
    };
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(240, Math.max(80, (width * height) / 6500)));
    while (stars.length < target) stars.push(makeStar());
    stars.length = target;
  }

  function drawFrame(now) {
    rafId = 0;
    const delta = Math.min(48, now - (lastFrame || now));
    lastFrame = now;
    const step = delta / 16.67;

    eased.x += (pointer.x - eased.x) * 0.045 * step;
    eased.y += (pointer.y - eased.y) * 0.045 * step;
    warp += (warpTarget - warp) * 0.09 * step;
    if (warpTarget > 0 && warp > warpTarget * 0.94) warpTarget = 0;

    ctx.clearRect(0, 0, width, height);
    const cx = width / 2 + (eased.x - 0.5) * -80;
    const cy = height / 2 + (eased.y - 0.5) * -60;
    const scale = Math.max(width, height) * 0.5;
    const travel = (0.00038 + warp * 0.03) * step;
    const near = [];

    for (const star of stars) {
      const prevZ = star.z;
      star.z -= travel;
      const sx = cx + (star.x / star.z) * scale;
      const sy = cy + (star.y / star.z) * scale - scrollShift * (1 - star.z) * 0.35;
      if (star.z <= 0.03 || sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
        Object.assign(star, makeStar(true));
        continue;
      }
      const depth = 1 - star.z;
      star.phase += 0.018 * step;
      const alpha = Math.min(1, (0.18 + depth * 0.82) * (0.72 + Math.sin(star.phase) * 0.28));
      const radius = star.size * (0.45 + depth * 1.65);
      const color = star.tint.replace('ALPHA', alpha.toFixed(3));

      if (warp > 0.04) {
        const ox = cx + (star.x / prevZ) * scale;
        const oy = cy + (star.y / prevZ) * scale - scrollShift * (1 - prevZ) * 0.35;
        const tail = 1 + warp * 5;
        ctx.strokeStyle = color;
        ctx.lineWidth = radius;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - (sx - ox) * tail, sy - (sy - oy) * tail);
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (finePointer.matches && depth > 0.35) {
        const dx = sx - pointer.px;
        const dy = sy - pointer.py;
        if (dx * dx + dy * dy < 30000) near.push([sx, sy]);
      }
    }

    // Constellation lines around the cursor.
    if (near.length > 1 && warp < 0.1) {
      ctx.lineWidth = 0.6;
      for (let i = 0; i < near.length; i += 1) {
        for (let j = i + 1; j < near.length; j += 1) {
          const dx = near[i][0] - near[j][0];
          const dy = near[i][1] - near[j][1];
          const dist = dx * dx + dy * dy;
          if (dist < 12000) {
            ctx.strokeStyle = `rgba(99, 217, 233, ${(0.22 * (1 - dist / 12000)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(near[i][0], near[i][1]);
            ctx.lineTo(near[j][0], near[j][1]);
            ctx.stroke();
          }
        }
      }
    }

    if (warp > 0.02) {
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.6);
      glow.addColorStop(0, `rgba(170, 155, 255, ${(warp * 0.16).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(7, 11, 22, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }

    schedule();
  }

  function schedule() {
    if (!rafId && !document.hidden && motionOK()) rafId = requestAnimationFrame(drawFrame);
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    for (const star of stars) {
      const sx = width / 2 + (star.x / star.z) * Math.max(width, height) * 0.5;
      const sy = height / 2 + (star.y / star.z) * Math.max(width, height) * 0.5;
      ctx.fillStyle = star.tint.replace('ALPHA', (0.25 + (1 - star.z) * 0.6).toFixed(3));
      ctx.beginPath();
      ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function jump(power = 1) {
    if (!motionOK()) return;
    warpTarget = Math.max(warpTarget, power);
    body.classList.remove('nebula-jumping');
    void body.offsetWidth;
    body.classList.add('nebula-jumping');
    window.setTimeout(() => body.classList.remove('nebula-jumping'), 900);
    schedule();
  }

  resizeCanvas();
  if (motionOK()) schedule(); else drawStatic();

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (!motionOK()) drawStatic();
  }, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  reduceMotion.addEventListener?.('change', () => {
    root.classList.toggle('nebula-motion', motionOK());
    if (motionOK()) schedule(); else drawStatic();
  });

  /* ------------------------------------------------------------------------
     2. Pointer field: parallax, cursor aura, hero light, holographic cards,
        magnetic buttons. All decorative and pointer-events: none.
     ------------------------------------------------------------------------ */
  const aura = document.createElement('div');
  aura.className = 'nebula-aura';
  aura.setAttribute('aria-hidden', 'true');
  aura.innerHTML = '<span class="nebula-aura-dot"></span><span class="nebula-aura-ring"></span>';
  body.append(aura);

  const progress = document.createElement('div');
  progress.className = 'nebula-progress';
  progress.setAttribute('aria-hidden', 'true');
  body.append(progress);

  const hero = $('.hero');
  if (hero) {
    const light = document.createElement('div');
    light.className = 'nebula-hero-light';
    light.setAttribute('aria-hidden', 'true');
    hero.prepend(light);
    const grid = document.createElement('div');
    grid.className = 'nebula-hero-grid';
    grid.setAttribute('aria-hidden', 'true');
    hero.prepend(grid);
  }

  let ringX = 0;
  let ringY = 0;
  let auraFrame = 0;
  function animateAura() {
    auraFrame = 0;
    ringX += (pointer.px - ringX) * 0.18;
    ringY += (pointer.py - ringY) * 0.18;
    aura.style.setProperty('--dot-x', `${pointer.px}px`);
    aura.style.setProperty('--dot-y', `${pointer.py}px`);
    aura.style.setProperty('--ring-x', `${ringX}px`);
    aura.style.setProperty('--ring-y', `${ringY}px`);
    if (Math.abs(pointer.px - ringX) > 0.4 || Math.abs(pointer.py - ringY) > 0.4) {
      auraFrame = requestAnimationFrame(animateAura);
    }
  }

  const interactiveSelector = 'a, button, input, [role="option"], .plugin-card, .stat-card';
  document.addEventListener('pointermove', event => {
    pointer.x = event.clientX / Math.max(1, width);
    pointer.y = event.clientY / Math.max(1, height);
    pointer.px = event.clientX;
    pointer.py = event.clientY;
    if (event.pointerType !== 'mouse' || !finePointer.matches || !motionOK()) return;

    if (!aura.classList.contains('is-live')) {
      ringX = event.clientX;
      ringY = event.clientY;
      aura.classList.add('is-live');
    }
    aura.classList.toggle('is-hovering', Boolean(event.target.closest?.(interactiveSelector)));
    if (!auraFrame) auraFrame = requestAnimationFrame(animateAura);

    if (hero && !hero.hidden) {
      const rect = hero.getBoundingClientRect();
      if (event.clientY >= rect.top && event.clientY <= rect.bottom) {
        const hx = (event.clientX - rect.left) / rect.width;
        const hy = (event.clientY - rect.top) / rect.height;
        hero.style.setProperty('--hx', `${(hx * 100).toFixed(2)}%`);
        hero.style.setProperty('--hy', `${(hy * 100).toFixed(2)}%`);
        hero.style.setProperty('--px', (hx - 0.5).toFixed(3));
        hero.style.setProperty('--py', (hy - 0.5).toFixed(3));
      }
    }
  }, { passive: true });

  document.addEventListener('pointerleave', () => aura.classList.remove('is-live'));
  document.addEventListener('mouseout', event => {
    if (!event.relatedTarget) aura.classList.remove('is-live');
  });

  // Holographic glare on every card; 3D tilt on launch and stat cards.
  const glareSelector = '.nuvio-launch-card, .stat-card, .plugin-card, .downloads-device-card, .release-asset-card';
  const tiltSelector = '.nuvio-launch-card, .stat-card';

  function ensureGlare(card) {
    if (card.querySelector(':scope > .nebula-glare')) return;
    const glare = document.createElement('span');
    glare.className = 'nebula-glare';
    glare.setAttribute('aria-hidden', 'true');
    card.append(glare);
  }

  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse' || !motionOK()) return;
    const card = event.target.closest?.(glareSelector);
    if (!card) return;
    ensureGlare(card);
    card.classList.add('nebula-holo');
    if (card.matches(tiltSelector)) card.classList.add('nebula-tilt');
  });

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !motionOK()) return;
    const card = event.target.closest?.(glareSelector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    card.style.setProperty('--nx', `${(nx * 100).toFixed(2)}%`);
    card.style.setProperty('--ny', `${(ny * 100).toFixed(2)}%`);
    if (card.classList.contains('nebula-tilt')) {
      card.style.setProperty('--ry', `${((nx - 0.5) * 9).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - ny) * 9).toFixed(2)}deg`);
      card.style.setProperty('--tilt-x', (nx - 0.5).toFixed(3));
      card.style.setProperty('--tilt-y', (ny - 0.5).toFixed(3));
    }
  }, { passive: true });

  document.addEventListener('pointerout', event => {
    const card = event.target.closest?.(glareSelector);
    if (!card || card.contains(event.relatedTarget)) return;
    card.classList.remove('nebula-holo');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--tilt-x', '0');
    card.style.setProperty('--tilt-y', '0');
  });

  // Magnetic primary controls (uses the independent `translate` property so
  // existing transforms and animations are never overwritten).
  const magneticSelector = '.primary-btn, .secondary-btn, .github-link, .language-toggle, .nebula-cmd-trigger';
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !motionOK()) return;
    const target = event.target.closest?.(magneticSelector);
    $$('.nebula-magnet').forEach(node => {
      if (node !== target) {
        node.classList.remove('nebula-magnet');
        node.style.removeProperty('translate');
      }
    });
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const mx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
    const my = (event.clientY - (rect.top + rect.height / 2)) * 0.3;
    target.classList.add('nebula-magnet');
    target.style.translate = `${mx.toFixed(1)}px ${my.toFixed(1)}px`;
  }, { passive: true });

  // Scroll progress + gentle canvas drift.
  let scrollFrame = 0;
  function onScroll() {
    scrollFrame = 0;
    const max = Math.max(1, root.scrollHeight - window.innerHeight);
    progress.style.setProperty('--progress', (window.scrollY / max).toFixed(4));
    scrollShift = window.scrollY * 0.12;
    if (!motionOK()) drawStatic();
  }
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. View transitions: hyperspace jump + staged entrance when the
        premium dashboard switches views (premium-ui.js sets the dataset).
     ------------------------------------------------------------------------ */
  let lastView = body.dataset.nuvioView || 'home';
  new MutationObserver(() => {
    const view = body.dataset.nuvioView || 'home';
    if (view === lastView) return;
    lastView = view;
    jump(1);
    const active = view === 'home' ? $('#nuvio-dashboard') : $('.nuvio-view-active');
    if (active && motionOK()) {
      active.classList.remove('nebula-enter');
      void active.offsetWidth;
      active.classList.add('nebula-enter');
      window.setTimeout(() => active.classList.remove('nebula-enter'), 1100);
    }
    queueReveal();
  }).observe(body, { attributes: true, attributeFilter: ['data-nuvio-view'] });

  /* ------------------------------------------------------------------------
     4. Scroll reveal for long lists (cards stay fully visible without JS
        and when reduced motion is requested).
     ------------------------------------------------------------------------ */
  const revealSelector = '.plugin-card, .stat-card, .changelog-entry, .resource-links > a';
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    : null;

  function queueReveal() {
    if (!revealObserver || !motionOK()) return;
    $$(revealSelector).forEach(node => {
      if (node.classList.contains('nebula-reveal')) return;
      const rect = node.getBoundingClientRect();
      // Never hide something the visitor can already see.
      if (rect.height && rect.top < window.innerHeight && rect.bottom > 0) return;
      const siblings = node.parentElement ? [...node.parentElement.children] : [];
      node.style.setProperty('--reveal-delay', `${(siblings.indexOf(node) % 4) * 70}ms`);
      node.classList.add('nebula-reveal');
      revealObserver.observe(node);
    });
  }
  requestAnimationFrame(queueReveal);

  /* ------------------------------------------------------------------------
     5. Command palette (Ctrl/⌘ + K or "/"): sections, every add-on, every
        Nuvio edition and quick commands. Reuses the existing navigation
        contract (anchor clicks and `nuvio:open-changelog-target`).
     ------------------------------------------------------------------------ */
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'nebula-cmd-trigger';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.innerHTML = '<span class="nebula-cmd-icon" aria-hidden="true">⌕</span><span class="nebula-cmd-label"></span><kbd aria-hidden="true">Ctrl K</kbd>';
  const languageToggle = $('#language-toggle');
  if (languageToggle) languageToggle.before(trigger);
  else $('.topbar')?.append(trigger);
  if (/Mac|iPhone|iPad/.test(navigator.platform || '')) trigger.querySelector('kbd').textContent = '⌘ K';

  // Phones get a floating orb instead: the header's backdrop-filter would
  // otherwise trap a fixed-position child inside the header box.
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'nebula-cmd-fab';
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.innerHTML = '<span aria-hidden="true">⌕</span>';
  body.append(fab);

  const overlay = document.createElement('div');
  overlay.className = 'nebula-palette';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="nebula-palette-backdrop" data-close></div>
    <div class="nebula-palette-panel" role="dialog" aria-modal="true" aria-labelledby="nebula-palette-title">
      <h2 class="nebula-visually-hidden" id="nebula-palette-title"></h2>
      <div class="nebula-palette-search">
        <span aria-hidden="true">⌕</span>
        <input id="nebula-palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="nebula-palette-list" aria-autocomplete="list" autocomplete="off" spellcheck="false">
        <kbd data-close>Esc</kbd>
      </div>
      <div class="nebula-palette-list" id="nebula-palette-list" role="listbox"></div>
      <div class="nebula-palette-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> <b data-hint="hintMove"></b></span>
        <span><kbd>Enter</kbd> <b data-hint="hintCopy"></b></span>
        <span><kbd>Shift</kbd>+<kbd>Enter</kbd> <b data-hint="hintShow"></b></span>
        <span class="nebula-palette-count" aria-live="polite"></span>
      </div>
    </div>`;
  body.append(overlay);

  const toast = document.createElement('div');
  toast.className = 'nebula-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  body.append(toast);

  const input = $('#nebula-palette-input', overlay);
  const list = $('#nebula-palette-list', overlay);
  const count = $('.nebula-palette-count', overlay);
  let items = [];
  let filtered = [];
  let activeIndex = 0;
  let lastFocus = null;
  let toastTimer = 0;

  function renderTriggerLabel() {
    trigger.querySelector('.nebula-cmd-label').textContent = t('trigger');
    trigger.setAttribute('aria-label', t('trigger'));
    fab.setAttribute('aria-label', t('trigger'));
  }
  renderTriggerLabel();
  if (languageToggle) {
    languageToggle.addEventListener('click', () => requestAnimationFrame(renderTriggerLabel));
  }
  new MutationObserver(renderTriggerLabel).observe(root, { attributes: true, attributeFilter: ['lang'] });

  const normalize = value => String(value || '')
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u0622\u0623\u0625]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0649/g, '\u064A')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  function score(item, query) {
    if (!query) return 1;
    const name = normalize(item.title);
    const haystack = normalize(`${item.title} ${item.meta} ${item.keywords}`);
    if (name === query) return 120;
    if (name.startsWith(query)) return 100;
    if (name.split(/[\s·:()\-]+/).some(word => word.startsWith(query))) return 80;
    if (haystack.includes(query)) return 55;
    if (query.length < 2) return 0;
    let position = 0;
    for (const char of query.replace(/\s/g, '')) {
      position = name.indexOf(char, position);
      if (position === -1) return 0;
      position += 1;
    }
    return 18;
  }

  function collectItems() {
    const result = [];
    $$('#nuvio-launch-grid .nuvio-launch-card').forEach(card => {
      result.push({
        group: 'sections',
        title: card.querySelector('strong')?.textContent.trim() || card.dataset.view,
        meta: card.querySelector('.nuvio-launch-code')?.textContent.trim() || '',
        keywords: card.dataset.view,
        icon: '◎',
        run: () => card.click()
      });
    });

    $$('#plugins .plugin-card').forEach(card => {
      const title = card.querySelector('h3')?.textContent.trim();
      if (!title) return;
      const manifest = card.querySelector('.manifest-url')?.textContent.trim()
        || card.querySelector('[data-copy]')?.dataset.copy || '';
      const configure = [...card.querySelectorAll('.card-actions a[href]')]
        .find(link => !/manifest\.json/.test(link.href))?.href || '';
      result.push({
        group: 'plugins',
        title,
        meta: card.querySelector('.type-tag')?.textContent.trim() || '',
        keywords: `${card.dataset.category || ''} ${manifest}`,
        image: card.querySelector('.plugin-top img')?.getAttribute('src') || '',
        copyValue: manifest,
        openValue: manifest ? '' : configure,
        show: () => document.dispatchEvent(new CustomEvent('nuvio:open-changelog-target', {
          detail: { section: 'plugins', name: title, url: manifest }
        }))
      });
    });

    const seenDownloads = new Set();
    $$('#downloads .downloads-device-card').forEach(card => {
      const title = card.querySelector('h3')?.textContent.trim();
      if (!title || seenDownloads.has(title)) return;
      seenDownloads.add(title);
      const group = card.closest('.downloads-device-section');
      const groupTitle = group?.querySelector('.downloads-group-heading h3')?.textContent.trim() || '';
      result.push({
        group: 'downloads',
        title,
        meta: groupTitle,
        keywords: 'apk ipa download',
        icon: '⇣',
        show: () => document.dispatchEvent(new CustomEvent('nuvio:open-changelog-target', {
          detail: { section: 'downloads', name: title }
        }))
      });
    });

    result.push(
      { group: 'actions', title: t('home'), meta: 'Home', keywords: 'home dashboard الرئيسية', icon: '⌂', run: () => {
        const link = document.createElement('a');
        link.href = '#home';
        body.append(link);
        link.click();
        link.remove();
      } },
      { group: 'actions', title: t('switchLang'), meta: 'Language', keywords: 'language lang english arabic لغة', icon: 'A', run: () => languageToggle?.click() },
      { group: 'actions', title: t('github'), meta: 'github.com/HashimFaisal', keywords: 'github source code', icon: '↗', run: () => window.open('https://github.com/HashimFaisal', '_blank', 'noopener') }
    );
    return result;
  }

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  function renderList() {
    const query = normalize(input.value);
    filtered = items
      .map((item, order) => ({ item, order, value: score(item, query) }))
      .filter(entry => entry.value > 0)
      .sort((a, b) => (query ? b.value - a.value : 0) || a.order - b.order)
      .map(entry => entry.item);
    if (!query) {
      // Keep the empty state compact: sections, a curated slice, commands.
      const order = ['sections', 'plugins', 'downloads', 'actions'];
      filtered.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
    }
    activeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

    if (!filtered.length) {
      list.innerHTML = `<div class="nebula-palette-empty">${escapeHTML(t('empty'))}</div>`;
      count.textContent = t('results')(0);
      input.removeAttribute('aria-activedescendant');
      return;
    }

    let html = '';
    let currentGroup = '';
    filtered.forEach((item, index) => {
      if (item.group !== currentGroup) {
        currentGroup = item.group;
        html += `<div class="nebula-palette-group" role="presentation">${escapeHTML(t(item.group))}</div>`;
      }
      const visual = item.image
        ? `<img src="${escapeHTML(item.image)}" alt="" loading="lazy" decoding="async" data-fallback="${escapeHTML(item.title.charAt(0))}">`
        : `<span>${escapeHTML(item.icon || '•')}</span>`;
      const actions = item.group === 'plugins'
        ? `<span class="nebula-palette-actions">${item.copyValue ? `<button type="button" tabindex="-1" data-act="copy">${escapeHTML(t('copy'))}</button>` : ''}<button type="button" tabindex="-1" data-act="show">${escapeHTML(t('show'))}</button></span>`
        : '';
      html += `
        <div class="nebula-palette-item${index === activeIndex ? ' is-active' : ''}" role="option" id="nebula-option-${index}" data-index="${index}" aria-selected="${index === activeIndex}">
          <span class="nebula-palette-visual" aria-hidden="true">${visual}</span>
          <span class="nebula-palette-text"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.meta)}</small></span>
          ${actions}
        </div>`;
    });
    list.innerHTML = html;
    $$('img[data-fallback]', list).forEach(img => {
      img.addEventListener('error', () => {
        const letter = document.createElement('span');
        letter.textContent = img.dataset.fallback;
        img.replaceWith(letter);
      }, { once: true });
    });
    count.textContent = t('results')(filtered.length);
    syncActive(false);
  }

  function syncActive(scroll = true) {
    $$('.nebula-palette-item', list).forEach(node => {
      const active = Number(node.dataset.index) === activeIndex;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-selected', String(active));
      if (active && scroll) node.scrollIntoView({ block: 'nearest' });
    });
    input.setAttribute('aria-activedescendant', `nebula-option-${activeIndex}`);
  }

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      area.remove();
      return ok;
    }
  }

  function showToast(message, tone = 'ok') {
    toast.textContent = message;
    toast.dataset.tone = tone;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  async function runItem(item, mode = 'primary') {
    if (!item) return;
    if (item.group === 'plugins') {
      if (mode === 'show' || (!item.copyValue && !item.openValue)) {
        closePalette(false);
        item.show();
        return;
      }
      if (item.copyValue) {
        const ok = await copyText(item.copyValue);
        showToast(ok ? `${t('copied')} · ${item.title}` : t('copyFailed'), ok ? 'ok' : 'error');
        closePalette();
        return;
      }
      closePalette();
      window.open(item.openValue, '_blank', 'noopener');
      return;
    }
    closePalette(false);
    if (item.run) item.run();
    else if (item.show) item.show();
  }

  function openPalette() {
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    items = collectItems();
    $('#nebula-palette-title', overlay).textContent = t('dialog');
    input.placeholder = t('placeholder');
    input.setAttribute('aria-label', t('placeholder'));
    $$('[data-hint]', overlay).forEach(node => { node.textContent = t(node.dataset.hint); });
    overlay.dir = lang() === 'en' ? 'ltr' : 'rtl';
    input.value = '';
    activeIndex = 0;
    renderList();
    overlay.hidden = false;
    body.classList.add('nebula-palette-open');
    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      input.focus({ preventScroll: true });
    });
  }

  function closePalette(restoreFocus = true) {
    if (overlay.hidden) return;
    overlay.classList.remove('is-open');
    body.classList.remove('nebula-palette-open');
    overlay.hidden = true;
    if (restoreFocus && lastFocus && document.contains(lastFocus)) {
      try { lastFocus.focus({ preventScroll: true }); } catch { lastFocus.focus(); }
    }
  }

  trigger.addEventListener('click', openPalette);
  fab.addEventListener('click', openPalette);
  input.addEventListener('input', () => { activeIndex = 0; renderList(); });
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!filtered.length) return;
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      activeIndex = (activeIndex + delta + filtered.length) % filtered.length;
      syncActive();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runItem(filtered[activeIndex], event.shiftKey ? 'show' : 'primary');
    } else if (event.key === 'Tab') {
      event.preventDefault();
    }
  });

  list.addEventListener('pointermove', event => {
    const option = event.target.closest('.nebula-palette-item');
    if (!option) return;
    const index = Number(option.dataset.index);
    if (index !== activeIndex) { activeIndex = index; syncActive(false); }
  });
  list.addEventListener('click', event => {
    const option = event.target.closest('.nebula-palette-item');
    if (!option) return;
    const item = filtered[Number(option.dataset.index)];
    const act = event.target.closest('[data-act]')?.dataset.act;
    runItem(item, act === 'show' ? 'show' : 'primary');
  });
  overlay.addEventListener('click', event => {
    if (event.target.closest('[data-close]')) closePalette();
  });

  document.addEventListener('keydown', event => {
    const typing = event.target.closest?.('input, textarea, select, [contenteditable="true"]');
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (overlay.hidden) openPalette(); else closePalette();
    } else if (event.key === '/' && !typing && overlay.hidden) {
      event.preventDefault();
      openPalette();
    } else if (event.key === 'Escape' && !overlay.hidden) {
      event.preventDefault();
      closePalette();
    }
  });

  /* ------------------------------------------------------------------------
     6. TV remote / D-pad spatial navigation. Arrow keys move focus to the
        nearest control in that direction whenever a control already has
        focus (desktop page scrolling with arrows is untouched otherwise).
        Smart-TV browsers get it from the first key press.
     ------------------------------------------------------------------------ */
  const tvAgent = /SMART-TV|SmartTV|Tizen|Web0S|webOS|NetCast|Android TV|GoogleTV|AFT[A-Z]|BRAVIA|CrKey|HbbTV|Viera|Roku/i
    .test(navigator.userAgent || '');
  if (tvAgent) root.classList.add('nebula-tv');

  const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

  function visibleFocusables(scope) {
    return $$(focusableSelector, scope).filter(node => {
      if (node.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      const style = getComputedStyle(node);
      return style.visibility !== 'hidden' && style.display !== 'none';
    });
  }

  function moveFocus(key) {
    const [dx, dy] = directions[key];
    const current = document.activeElement;
    const scope = overlay.hidden ? document : overlay;
    const candidates = visibleFocusables(scope).filter(node => node !== current);
    if (!candidates.length) return false;
    if (!current || current === body || !current.getBoundingClientRect) {
      candidates[0].focus();
      return true;
    }
    const from = current.getBoundingClientRect();
    const fx = from.left + from.width / 2;
    const fy = from.top + from.height / 2;
    let best = null;
    let bestScore = Infinity;
    for (const node of candidates) {
      const rect = node.getBoundingClientRect();
      const tx = rect.left + rect.width / 2;
      const ty = rect.top + rect.height / 2;
      const along = (tx - fx) * dx + (ty - fy) * dy;
      if (along <= 4) continue;
      const across = Math.abs((tx - fx) * dy) + Math.abs((ty - fy) * dx);
      const scoreValue = along + across * 2.4;
      if (scoreValue < bestScore) { bestScore = scoreValue; best = node; }
    }
    if (!best) return false;
    best.focus({ preventScroll: true });
    best.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: motionOK() ? 'smooth' : 'auto' });
    return true;
  }

  document.addEventListener('keydown', event => {
    if (!directions[event.key] || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!overlay.hidden) return; // the palette list handles its own arrows
    const active = document.activeElement;
    if (active?.matches?.('input, textarea, select, [contenteditable="true"]')) return;
    const hasControlFocus = active && active !== body && active.matches?.(focusableSelector);
    if (!hasControlFocus && !tvAgent) return;
    if (moveFocus(event.key)) event.preventDefault();
  });

  /* ------------------------------------------------------------------------
     7. Opening sequence: once per browser session, purely visual and never
        intercepts input. Skipped entirely with reduced motion.
     ------------------------------------------------------------------------ */
  let seenIntro = false;
  try { seenIntro = sessionStorage.getItem('nebula-intro') === '1'; } catch { seenIntro = true; }
  if (motionOK() && !seenIntro && (body.dataset.nuvioView || 'home') === 'home') {
    try { sessionStorage.setItem('nebula-intro', '1'); } catch { /* private mode */ }
    const intro = document.createElement('div');
    intro.className = 'nebula-intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = '<div class="nebula-intro-core"><span class="nebula-intro-ring"></span><span class="nebula-intro-ring"></span><b dir="ltr">HASHIM<i>FAISAL</i></b><small dir="ltr">NUVIO CONTROL CENTER</small></div>';
    body.append(intro);
    root.classList.add('nebula-intro-active');
    warp = 1.4;
    warpTarget = 0;
    window.setTimeout(() => {
      intro.classList.add('is-leaving');
      root.classList.remove('nebula-intro-active');
    }, 1150);
    window.setTimeout(() => intro.remove(), 2000);
  }
})();
