/* Azzah — layouts for the Gallery (projects, ending with the "Little marks" logos), Timeline, About, Papers,
 * Field Notes (blog) and Playground pages, the cats easter egg, plus the project, paper and logo dialogs. Loaded lazily together with pages.js, which holds all the words.
 * Each view receives its page data and `ui` from script.js: { esc, go, openModal, closeModal, copy, reduced, easeOut }.
 */
(() => {
  'use strict';

  const svg = (body, size = 14, sw = 2) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const ICON = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: svg('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>', 16, 1.8),
    code: svg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
    quote: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/></svg>',
    pdf: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),
    terminal: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>'),
    note: svg('<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),
    // Lucide icons (lucide.dev) for "Beyond the Code." — pages.js refers to them by these names
    users: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', 20, 1.75),
    'heart-handshake': svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/>', 20, 1.75),
    trophy: svg('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>', 20, 1.75),
    'code-xml': svg('<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>', 20, 1.75),
    'hand-heart': svg('<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>', 20, 1.75),
    mic: svg('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>', 20, 1.75),
    award: svg('<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>', 20, 1.75),
  };

  const el = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const dotted = (items, esc) => items.map((x) => `<span>${esc(x)}</span>`).join('<span class="sep" aria-hidden="true">·</span>');
  // Text fields that can be one paragraph or a list of them.
  const paras = (x) => [].concat(x || []);
  // The check-mark list in the pop-ups (project highlights, a paper's Focus). Pass already-escaped strings.
  const checks = (items) => (items && items.length ? `<ul class="md-checks">${items.map((h) => `<li>${ICON.check}<span>${h}</span></li>`).join('')}</ul>` : '');

  // A button whose label briefly confirms the copy, then returns.
  function copyButton(btn, getText, doneLabel, ui) {
    const label = btn.querySelector('[data-label]');
    const original = label.textContent;
    let timer = 0;
    btn.addEventListener('click', () => {
      ui.copy(getText()).then(() => {
        label.textContent = doneLabel;
        clearTimeout(timer);
        timer = setTimeout(() => { label.textContent = original; }, 2000);
      });
    });
  }
  // Close the dialog, then move to another page (the page swap plays its own transition).
  const leaveTo = (ui, id) => ui.closeModal({ restoreFocus: false }).then(() => ui.go(id));
  // Small fade for content that changes in place (selected note, filtered list).
  const fadeIn = (node, ui) => {
    if (!ui.reduced()) node.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: ui.easeOut });
  };

  /* ============================================================ Gallery (projects) */
  // Optional closing section of a project pop-up (Onextap's brand work). A group shows once it has images.
  function showcase(s, esc) {
    const groups = (s.items || []).filter((g) => g.images && g.images.length);
    return `<h3 class="md-title md-title--sm">${esc(s.title)}</h3>
      ${s.intro ? `<p class="md-text">${esc(s.intro)}</p>` : ''}
      ${groups.map((g) => `<h4 class="g-title">${esc(g.title)}</h4>${g.images.map((im) =>
        `<div class="md-img"><img src="${esc(im.image)}" alt="${esc(im.alt || '')}" width="960" height="717" decoding="async"></div>`).join('')}`).join('')}`;
  }

  function projectModal(p, ui) {
    const { esc } = ui;
    const node = el(`<div class="md">
      <div class="md-img"><img src="${esc(p.image)}" alt="${esc(p.alt)}" width="960" height="717" decoding="async"></div>
      <div class="md-head"><h2 class="md-title" id="modal-title">${esc(p.title)}</h2><span class="mono">${esc(p.year || '')}</span></div>
      <p class="md-meta">${dotted(p.tags, esc)}${p.repo ? `<span class="sep" aria-hidden="true">·</span><span class="mono">${esc(p.repo)}</span>` : ''}</p>
      ${p.stats && p.stats.length ? `<p class="md-meta"><span class="mono">${p.stats.map(esc).join(' · ')}</span></p>` : ''}
      ${paras(p.summary).concat(paras(p.details)).map((t) => `<p class="md-text">${esc(t)}</p>`).join('')}
      ${checks((p.highlights || []).map(esc))}
      ${p.showcase ? showcase(p.showcase, esc) : ''}
      <div class="md-actions">
        ${p.repo
          ? `<a class="btn btn--ghost btn--sm" href="https://github.com/${esc(p.repo)}" target="_blank" rel="noopener">${ICON.code}<span>View on GitHub</span></a>`
          : '<span></span>'}
        ${p.action
          ? `<button type="button" class="btn btn--primary" data-go="${esc(p.action[1])}"><span>${esc(p.action[0])}</span>${ICON.arrow}</button>`
          : '<button type="button" class="btn btn--primary" data-done><span>Done reading</span></button>'}
      </div>
    </div>`);
    const goBtn = node.querySelector('[data-go]');
    if (goBtn) goBtn.addEventListener('click', () => leaveTo(ui, goBtn.dataset.go));
    const done = node.querySelector('[data-done]');
    if (done) done.addEventListener('click', () => ui.closeModal());
    return node;
  }

  // Each project is a plot on the lawn: a wooden stake with its number, grass along its base (pages.css).
  const stake = (n) => `<svg class="plot-stake" viewBox="0 0 44 52" width="44" height="52" aria-hidden="true" focusable="false">
    <path d="M19,20 H25 V44 L22,50.5 L19,44 Z" fill="#C48A55" stroke="#4A2E1C" stroke-width="1.3" stroke-linejoin="round"/>
    <rect x="2" y="2" width="40" height="22" rx="4" fill="#E6BA82" stroke="#4A2E1C" stroke-width="1.3"/>
    <path d="M7,7.5 h9 M28,20 h9" stroke="#B98350" stroke-width="1" stroke-linecap="round"/>
    <text x="22" y="17.4" text-anchor="middle">${String(n).padStart(2, '0')}</text></svg>`;
  // The tree branch from the lawn's canopy (same leaves, colours and sway), hanging in over the top-right edge.
  const LEAF = (x, y, r, s, c, i) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path class="leaf" style="--i:${i}" d="M0,0 C12,-13 32,-13 44,0 C32,13 12,13 0,0 Z" fill="${c}"/></g>`;
  const BRANCH = `<svg class="g-branch" viewBox="1326 136 122 112" width="122" height="112" aria-hidden="true" focusable="false"><g class="sway-b">
    <path d="M1452,147 Q1410,170 1372,210" stroke="#3F6A1C" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${[[1372, 210, 140, 1, '#4E7A23'], [1390, 192, 100, 1.1, '#5E8A2B'], [1405, 180, 165, 0.9, '#6E9C32'], [1420, 168, 80, 1, '#3F6A1C'],
      [1436, 158, 130, 0.95, '#7FAD3A'], [1380, 200, 190, 0.85, '#4E7A23'], [1446, 180, 110, 1, '#5E8A2B']].map((l, i) => LEAF(...l, i + 1)).join('')}</g></svg>`;
  // Where the plots end: a line of grass with the picnic cat peeking over it, tail going.
  const GROUND = `<div class="g-ground" aria-hidden="true"><span class="g-cat">
      <span class="g-cat-tail"><img src="characters/picnic-tail.webp" alt="" width="46" height="32"></span>
      <img class="g-cat-head" src="characters/picnic-cathead.webp" alt="" width="33" height="32"></span></div>`;

  function gallery(d, ui) {
    const { esc } = ui;
    const node = el(`<div class="g-lawn">${BRANCH}<div class="g-grid">${d.items.map((p, i) => `
      <article class="g-card">
        ${stake(i + 1)}
        <div class="g-img"><img src="${esc(p.image)}" alt="${esc(p.alt)}" width="960" height="717" decoding="async"></div>
        <div class="g-body">
          <div class="g-text">
            <div class="g-top"><h2 class="g-title"><button type="button" class="g-btn" data-i="${i}">${esc(p.title)}</button></h2><span class="mono">${esc(p.year)}</span></div>
            <p class="g-sum">${esc(p.summary)}</p>
          </div>
          <p class="g-tags">${dotted(p.tags, esc)}</p>
        </div>
        <span class="plot-turf" aria-hidden="true"></span>
      </article>`).join('')}</div>${GROUND}</div>`);
    node.addEventListener('click', (e) => {
      const b = e.target.closest('.g-btn');
      if (b) ui.openModal(projectModal(d.items[Number(b.dataset.i)], ui), { returnFocus: b });
    });
    revealEach(node.querySelectorAll('.g-card'), ui);
    if (d.marks && d.marks.items && d.marks.items.length) node.appendChild(marks(d.marks, ui));
    return node;
  }

  /* ============================================================ Little marks (logos, at the end of the Projects page) */
  // Text left as a [placeholder] in pages.js is never shown.
  const filled = (s) => !!s && !/^\s*\[.*\]\s*$/.test(s);
  // A clearly marked stand-in while a logo file is missing (no `src` yet, or it fails to load).
  const missing = (label, esc) => `<span class="mk-missing"><span class="mk-missing-name">${esc(label)}</span><span class="mono">logo file needed</span></span>`;
  const art = (src, alt, label, esc) => (src
    ? `<img src="${esc(src)}" alt="${esc(alt || '')}" data-missing="${esc(label)}" decoding="async">`
    : missing(label, esc));
  function guardImages(node, esc) {
    node.querySelectorAll('img[data-missing]').forEach((img) => img.addEventListener('error', () => {
      img.replaceWith(el(missing(img.dataset.missing, esc)));
    }, { once: true }));
  }
  // A logo that comes in two files (Onextap's card front and back): apart at rest, together on hover or click.
  // `label` names the joined logo for screen readers; leave it empty where something else already does.
  function pieces(it, esc, { label = '', onDark = false } = {}) {
    const join = it.join === 'stack' ? 'stack' : 'side';
    return `<span class="mk-pieces" data-join="${join}"${label ? ` role="img" aria-label="${esc(label)}"` : ''}>${it.pieces.slice(0, 2).map((p, i) =>
      `<span class="mk-piece mk-piece--${i ? 'b' : 'a'}">${art((onDark && p.srcOnDark) || p.src, '', i ? 'Back' : 'Front', esc)}</span>`).join('')}</span>`;
  }
  const face = (it, esc) => (it.pieces ? pieces(it, esc) : art(it.image && it.image.src, '', it.name, esc));
  // The sign's wooden post, and the little patch of lawn it stands in: grass, tufts and daisies coloured by the mood (pages.css).
  const POST =`<svg class="mk-post" viewBox="0 0 16 66" width="16" height="66" aria-hidden="true" focusable="false">
    <path d="M2,0 H14 V54 L8,65 L2,54 Z" fill="#C48A55" stroke="#4A2E1C" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M6,10 V30 M10,36 V50" stroke="#A86E3E" stroke-width="1" stroke-linecap="round"/></svg>`;
  const GRASS = `<svg class="mk-grass" viewBox="0 0 132 26" width="132" height="26" aria-hidden="true" focusable="false">
    <ellipse class="mk-mound" cx="66" cy="19" rx="60" ry="6.5"/>
    <g class="mk-tufts" fill="none" stroke-width="2" stroke-linecap="round">
      <path d="M58,19 l-3,-7 M62,19 l0,-8 M66,19 l3,-7"/><path d="M68,20 l-3,-6 M72,20 l0,-7 M76,20 l3,-6"/>
      <path d="M22,21 l-3,-7 M26,21 l0,-8 M30,21 l3,-7"/><path d="M100,20 l-3,-7 M104,20 l0,-8 M108,20 l3,-7"/></g>
    <circle cx="42" cy="18" r="2.6" fill="#F6F3EA"/><circle cx="42" cy="18" r="1" fill="#E3B23C"/>
    <circle cx="90" cy="22" r="2.6" fill="#F6F3EA"/><circle cx="90" cy="22" r="1" fill="#E3B23C"/></svg>`;

  function marks(m, ui) {
    const { esc } = ui;
    const node = el(`<section class="mk" aria-labelledby="mk-title">
      <div class="mk-head">
        <h2 class="mk-title" id="mk-title">${esc(m.title)}</h2>
        ${filled(m.subtitle) ? `<p class="mk-intro">${esc(m.subtitle)}</p>` : ''}
      </div>
      <ul class="mk-list">${m.items.map((it, i) => `
        <li class="mk-item">
          <button type="button" class="mk-sign" data-mark="${i}" aria-haspopup="dialog" aria-label="${esc(it.name)} logo, view larger">
            <span class="mk-sway" style="animation-delay:${(-2.3 * i).toFixed(1)}s"><span class="mk-wobble">
              <span class="mk-board"><span class="mk-face">${face(it, esc)}</span></span>${POST}
            </span></span>
            ${GRASS}
          </button>
          <h3 class="mk-name">${esc(it.name)}</h3>
          ${filled(it.for) ? `<p class="mk-for">${esc(it.for)}</p>` : ''}
          ${filled(it.idea) ? `<p class="mk-idea">${esc(it.idea)}</p>` : ''}
          ${it.pieces ? '<p class="mk-hint mono">Front and back. Hover or tap to put them together.</p>' : ''}
        </li>`).join('')}</ul>
    </section>`);
    node.addEventListener('click', (e) => {
      const b = e.target.closest('.mk-sign');
      if (b) ui.openModal(markBox(m.items[Number(b.dataset.mark)], ui), { returnFocus: b });
    });
    guardImages(node, esc);
    revealOnView(node, node.querySelectorAll('.mk-item'), ui);
    return node;
  }

  // The pop-up: the logo large on a light and a dark background, side by side (stacked on phones).
  function markBox(it, ui) {
    const { esc } = ui;
    const img = it.image || {};
    const pane = (onDark) => `<figure class="lb-pane lb-pane--${onDark ? 'dark' : 'light'}">
        <div class="lb-art">${it.pieces
          ? pieces(it, esc, { label: onDark ? '' : (it.alt || `${it.name} logo`), onDark })
          : art((onDark && img.srcOnDark) || img.src, onDark ? '' : (img.alt || `${it.name} logo`), it.name, esc)}</div>
        <figcaption class="mono">On ${onDark ? 'dark' : 'light'}</figcaption>
      </figure>`;
    const node = el(`<div class="md lb">
      <div class="md-paper-head"><div class="mono md-kicker">Logo</div><h2 class="md-title md-title--sm" id="modal-title">${esc(it.name)}</h2></div>
      <div class="lb-panes">${pane(false)}${pane(true)}</div>
      ${it.pieces ? '<div class="md-end"><button type="button" class="md-tab" data-join-toggle aria-pressed="false">Put the front and back together</button></div>' : ''}
    </div>`);
    guardImages(node, esc);
    if (it.pieces) {
      const sets = node.querySelectorAll('.mk-pieces');
      const btn = node.querySelector('[data-join-toggle]');
      let touched = false;
      const set = (on) => { sets.forEach((s) => s.classList.toggle('is-joined', on)); btn.setAttribute('aria-pressed', String(on)); };
      btn.addEventListener('click', () => { touched = true; set(btn.getAttribute('aria-pressed') !== 'true'); });
      // Opening the pop-up was the click: the two sides come together once it has sprung open.
      if (ui.reduced()) set(true);
      else setTimeout(() => { if (!touched && node.isConnected) set(true); }, 450);
    }
    return node;
  }

  /* ============================================================ Timeline */
  function timeline(d, ui) {
    const { esc } = ui;
    return el(`<div class="tl-list">${d.items.map((t) => `
      <article class="tl-row">
        <div class="tl-meta mono">${esc(t.year)} · ${esc(t.season)} · ${esc(t.kind)}</div>
        <div class="tl-text"><h2>${esc(t.title)}</h2><p>${esc(t.summary)}</p></div>
        <div class="tl-go"><a class="g-link" href="#/${esc(t.link)}"><span>Explore</span>${ICON.arrow}</a></div>
      </article>`).join('')}</div>`);
  }

  /* ============================================================ About (also "creative developer") */
  // "Branding and graphics" under "What I do": logo and brand cards, shown once an item has an image.
  function branding(b, esc) {
    const items = (b && b.items ? b.items : []).filter((it) => it.image);
    return items.length ? `<section class="ab-intro"><h2>${esc(b.title)}</h2><div class="g-grid">${items.map((it) => `
      <div class="ab-card"><img src="${esc(it.image)}" alt="${esc(it.alt || '')}" width="720" height="720" decoding="async">
        <div class="ab-who"><span class="ab-name">${esc(it.title)}</span><span class="ab-role">${esc(it.subtitle || '')}</span></div></div>`).join('')}</div></section>` : '';
  }

  // The easter egg (d.egg): the first whole-word d.egg.word in the paragraphs becomes a real link to its page,
  // with a small "click it" tip on hover and keyboard focus (styled like the lawn's speech bubbles, pages.css).
  function aboutParas(d, esc) {
    const egg = d.egg;
    let left = !!(egg && egg.word && egg.page);
    const re = left ? new RegExp(`\\b${egg.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`) : null;
    return d.paragraphs.map((p) => {
      let html = esc(p);
      if (left && re.test(html)) {
        const tip = egg.tip ? `<span class="egg-tip" aria-hidden="true">${esc(egg.tip)}</span>` : '';
        html = html.replace(re, (w) => `<a class="egg" href="#/${esc(egg.page)}">${w}${tip}</a>`);
        left = false;
      }
      return `<p>${html}</p>`;
    }).join('');
  }

  function about(d, ui) {
    const { esc } = ui;
    return el(`<div class="ab">
      <div class="ab-side">
        <div class="ab-card">
          <img src="${esc(d.photo)}" alt="${esc(d.photoAlt)}" width="720" height="720" decoding="async">
          <div class="ab-who"><span class="ab-name">${esc(d.name)}</span><span class="ab-role">${esc(d.role)}</span></div>
        </div>
      </div>
      <div class="ab-main">
        <section class="ab-intro"><h2>${esc(d.heading)}</h2>${aboutParas(d, esc)}</section>
        <section class="ab-cols">${d.columns.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</section>
        ${branding(d.branding, esc)}
        <div class="ab-actions">${d.actions.map(([label, id, primary]) => primary
          ? `<a class="btn btn--primary" href="#/${esc(id)}"><span>${esc(label)}</span>${ICON.arrow}</a>`
          : `<a class="btn btn--ghost" href="#/${esc(id)}"><span>${esc(label)}</span></a>`).join('')}</div>
      </div>
    </div>`);
  }

  /* ============================================================ Papers & Publications */
  const authorsHtml = (paper, me, esc) => paper.authors.map((a) => (a === me ? `<strong>${esc(a)}</strong>` : esc(a))).join(', ');
  // "topic · tags · venue year", leaving out whatever a paper doesn't have.
  const paperTags = (p) => [p.topic, ...(p.tags || []), [p.venue, p.year].filter(Boolean).join(' ')].filter(Boolean);
  const readLink = (p, esc, cls) => (p.url ? `<a class="${cls}" href="${esc(p.url)}" target="_blank" rel="noopener"><span>Read paper</span>${ICON.arrow}</a>` : '');

  function paperModal(paper, tab, d, ui) {
    const { esc } = ui;
    // [id, label, shown?]: the Cite and Code tabs only appear when the paper has a bibtex / repo
    const TABS = [['abstract', 'PDF Abstract', true], ['cite', 'BibTeX Cite', paper.bibtex], ['code', 'Code & Artifact', paper.repo]].filter((t) => t[2]);
    const node = el(`<div class="md">
      <div class="md-paper-head">
        <div class="mono md-kicker">${paperTags(paper).concat(paper.pages ? [`${paper.pages} pages`] : []).map(esc).join(' · ')}</div>
        <h2 class="md-title md-title--sm" id="modal-title">${esc(paper.title)}</h2>
        <p class="md-authors">${authorsHtml(paper, d.me, esc)}</p>
      </div>
      <div class="md-tabs" role="group" aria-label="Paper details">${TABS.map(([id, label]) =>
        `<button type="button" class="md-tab" data-tab="${id}" aria-pressed="false">${label}</button>`).join('')}</div>
      <div class="md-panel"></div>
    </div>`);
    const panel = node.querySelector('.md-panel');
    const render = (t) => {
      node.querySelectorAll('.md-tab').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
      if (t === 'cite') {
        panel.innerHTML = `<pre class="md-pre">${esc(paper.bibtex)}</pre>
          <div class="md-end"><button type="button" class="btn btn--primary btn--sm" data-copy>${ICON.quote}<span data-label aria-live="polite">Copy BibTeX</span></button></div>`;
        copyButton(panel.querySelector('[data-copy]'), () => paper.bibtex, 'BibTeX copied!', ui);
      } else if (t === 'code') {
        panel.innerHTML = `<div class="md-box md-box--code"><div class="mono md-repo">github.com/${esc(paper.repo)}</div>
            <p>Includes reproducible TypeScript/GLSL reference implementation, benchmark scripts, and specimen demos supporting "${esc(paper.title)}".</p></div>
          <div class="md-end"><button type="button" class="btn btn--primary btn--sm" data-copy>${ICON.terminal}<span data-label aria-live="polite">Copy git clone</span></button></div>`;
        copyButton(panel.querySelector('[data-copy]'), () => `git clone https://github.com/${paper.repo}.git`, 'Clone command copied!', ui);
      } else {
        const where = [paper.year, paper.venue].filter(Boolean).join(', ');
        panel.innerHTML = `<div class="md-box md">${paras(paper.abstract).map((t) => `<p class="md-abstract">${esc(t)}</p>`).join('')}</div>
          ${checks((paper.highlights || []).map(esc))}
          <div class="md-row">${paper.pages ? `<span class="mono md-muted">Preprint PDF · ${esc(paper.pages)} pp.</span>` : '<span></span>'}
            <div class="md-end">${readLink(paper, esc, 'btn btn--ghost btn--sm')}<button type="button" class="btn btn--primary btn--sm" data-copy>${ICON.copy}<span data-label aria-live="polite">Copy citation note</span></button></div></div>`;
        copyButton(panel.querySelector('[data-copy]'), () => `${paper.title}${where ? ` (${where})` : ''}\n\n${paras(paper.abstract).join('\n\n')}`, 'Copied summary', ui);
      }
    };
    node.querySelector('.md-tabs').addEventListener('click', (e) => {
      const b = e.target.closest('.md-tab');
      if (b && b.getAttribute('aria-pressed') !== 'true') { render(b.dataset.tab); fadeIn(panel, ui); }
    });
    render(tab);
    return node;
  }

  function papers(d, ui) {
    const { esc } = ui;
    const visible = d.items.map((p, i) => [p, i]).filter(([p]) => p.title);   // a paper without a title stays hidden
    const years = Array.from(new Set(visible.map(([p]) => p.year).filter(Boolean))).sort((a, b) => b.localeCompare(a));
    const topics = d.topics || Array.from(new Set(visible.map(([p]) => p.topic)));
    let year = 'all';
    let topic = 'all';
    const chips = (kind, values, allLabel) => [['all', allLabel], ...values.map((v) => [v, v])]
      .map(([v, label]) => `<button type="button" class="chip chip--${kind}" data-${kind}="${esc(v)}" aria-pressed="${v === 'all'}">${esc(label)}</button>`).join('');
    const node = el(`<div>
      <section class="pp-filters" aria-label="Filter publications">
        <div class="pp-frow"><span class="pp-label">Year:</span>${chips('year', years, 'All')}</div>
        <div class="pp-frow"><span class="pp-label">Topic:</span>${chips('topic', topics, 'All topics')}</div>
      </section>
      <div class="pp-holder"></div>
    </div>`);
    const holder = node.querySelector('.pp-holder');
    const draw = () => {
      node.querySelectorAll('[data-year]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.year === year)));
      node.querySelectorAll('[data-topic]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)));
      const shown = visible.filter(([p]) => (year === 'all' || p.year === year) && (topic === 'all' || p.topic === topic));
      holder.innerHTML = shown.length ? `<section class="pp-list" aria-label="Publications list">${shown.map(([p, i]) => `
        <article class="pp-row">
          <div class="pp-info">
            <span class="mono">${paperTags(p).map(esc).join(' · ')}</span>
            <h2 class="pp-title"><button type="button" data-paper="${i}" data-tab="abstract">${esc(p.title)}</button></h2>
            <p class="pp-authors">${authorsHtml(p, d.me, esc)}</p>
          </div>
          <div class="pp-actions">
            <button type="button" class="pill-btn" data-paper="${i}" data-tab="abstract">${ICON.pdf}<span>PDF</span></button>
            ${p.bibtex ? `<button type="button" class="pill-btn" data-paper="${i}" data-tab="cite">${ICON.quote}<span>Cite</span></button>` : ''}
            ${p.repo ? `<button type="button" class="pill-btn" data-paper="${i}" data-tab="code">${ICON.code}<span>Code</span></button>` : ''}
            ${readLink(p, esc, 'g-link')}
          </div>
        </article>`).join('')}</section>`
        : `<div class="empty"><p>No publications match the current filters.</p><button type="button" class="text-btn" data-reset>Reset all filters</button></div>`;
    };
    node.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (!t) return;
      if (t.dataset.year) { year = t.dataset.year; draw(); fadeIn(holder, ui); }
      else if (t.dataset.topic) { topic = t.dataset.topic; draw(); fadeIn(holder, ui); }
      else if (t.hasAttribute('data-reset')) { year = 'all'; topic = 'all'; draw(); fadeIn(holder, ui); }
      else if (t.dataset.paper) ui.openModal(paperModal(d.items[Number(t.dataset.paper)], t.dataset.tab, d, ui), { returnFocus: t });
    });
    draw();
    if (d.achievements && d.achievements.items && d.achievements.items.length) node.appendChild(achievements(d.achievements, ui));
    return node;
  }

  /* ============================================================ Beyond the Code (achievements, after the papers) */
  function achievements(a, ui) {
    const { esc } = ui;
    const node = el(`<section class="bc" aria-labelledby="bc-title">
      <div class="bc-head">
        <h2 class="bc-title" id="bc-title">${esc(a.title)}</h2>
        ${a.intro ? `<p class="bc-intro">${esc(a.intro)}</p>` : ''}
      </div>
      <ul class="bc-grid">${a.items.map((it) => `
        <li class="bc-item">
          <span class="bc-icon">${ICON[it.icon] || ICON.award}</span>
          <div class="bc-text"><h3 class="bc-name">${esc(it.title)}</h3><p class="bc-sub">${esc(it.subtitle || '')}</p></div>
        </li>`).join('')}</ul>
    </section>`);
    revealOnView(node, node.querySelectorAll('.bc-item'), ui);
    return node;
  }

  // The items rise in one after another (the same 6px fade as fadeIn) the first time the section scrolls into view.
  function revealOnView(section, items, ui) {
    if (ui.reduced() || !('IntersectionObserver' in window)) return;
    section.classList.add('is-pending');
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      section.classList.remove('is-pending');
      items.forEach((n, i) => n.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 220, delay: i * 50, easing: ui.easeOut, fill: 'backwards' }));
    }, { threshold: 0.15 });
    io.observe(section);
  }
  // The same rise, but each item waits until it scrolls into view itself (the project plots: a long column on phones).
  function revealEach(items, ui) {
    if (ui.reduced() || !('IntersectionObserver' in window)) return;
    items.forEach((n) => n.classList.add('is-pending'));
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target);
        e.target.classList.remove('is-pending');
        e.target.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
          { duration: 220, delay: i * 50, easing: ui.easeOut, fill: 'backwards' });
      });
    }, { threshold: 0.15 });
    items.forEach((n) => io.observe(n));
  }

  /* ============================================================ Field Notes (blog) */
  function notes(d, ui) {
    const { esc } = ui;
    const node = el(`<div class="nt">
      <div class="nt-list">${d.items.map((n, i) => `
        <button type="button" class="nt-item" data-i="${i}" aria-pressed="${i === 0}" aria-controls="nt-article">
          <span class="mono">${esc(n.date)} · ${esc(n.readTime)}</span>
          <span class="nt-ltitle">${esc(n.title)}</span>
          <span class="nt-ex">${esc(n.excerpt)}</span>
        </button>`).join('')}</div>
      <article class="nt-article" id="nt-article" aria-live="polite"></article>
    </div>`);
    const article = node.querySelector('.nt-article');
    const show = (i) => {
      const n = d.items[i];
      node.querySelectorAll('.nt-item').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.i) === i)));
      article.innerHTML = `<div class="mono">${esc(n.date)} · ${esc(n.readTime)}</div><h2>${esc(n.title)}</h2>
        <div class="nt-body">${n.body.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`;
    };
    node.querySelector('.nt-list').addEventListener('click', (e) => {
      const b = e.target.closest('.nt-item');
      if (b && b.getAttribute('aria-pressed') !== 'true') { show(Number(b.dataset.i)); fadeIn(article, ui); }
    });
    show(0);
    return node;
  }

  /* ============================================================ Cats (the easter egg behind "cats" on About) */
  // The orange tabby from the picnic, on its own patch of lawn: a ball of yarn rolls in, it bats it away, round
  // again (pages.css). The cat is a button: hover, focus or tap it to pet it (happy eyes, a heart, "Purr." read out).
  // Layers come from characters/src/cat.svg (render.js prints these boxes); transform origins are the pivots.
  const catImg = (name, x, y, w, h) => `<image href="characters/${name}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const TUFT = (x, y) => `<path d="M${x - 4},${y}l-2-6M${x},${y}v-7M${x + 4},${y}l2-6"/>`;
  function cats(d, ui) {
    const { esc } = ui;
    const node = el(`<div class="ct">
      <figure class="ct-stage">
        <button type="button" class="ct-pet" aria-label="${esc(d.pet)}">
          <svg class="ct-scene" viewBox="0 16 240 150" width="240" height="150" aria-hidden="true" focusable="false">
            <ellipse class="ct-mound" cx="120" cy="152" rx="112" ry="12"/>
            <g class="ct-tufts" fill="none" stroke-width="1.6" stroke-linecap="round">${TUFT(30, 154)}${TUFT(70, 160)}${TUFT(150, 159)}${TUFT(208, 153)}</g>
            <g class="ct-figs">
              <g class="ct-tail" style="transform-origin:92.7% 88.5%">${catImg('cat-tail', 28, 100, 41, 52)}</g>
              <g class="ct-body">${catImg('cat', 54, 82, 67, 72)}</g>
              <g class="ct-paw" style="transform-origin:50.6% 10.9%">${catImg('cat-paw', 103, 108, 17, 46)}</g>
              <g class="ct-head" style="transform-origin:46.9% 89.1%">${catImg('cat-head', 89, 41, 49, 55)}
                <g class="ct-eyes">${catImg('cat-eyes', 100, 66, 26, 13)}</g>
                <g class="ct-happy">${catImg('cat-happy', 99, 68, 28, 9)}</g>
              </g>
              <g transform="translate(172,139)"><g class="ct-yarn">${catImg('cat-yarn', -18, -14, 33, 29)}</g></g>
            </g>
            <g transform="translate(128,44) scale(1.3)"><path class="ct-heart" d="M0,4 C-7,-2 -8,-8 -4,-8.6 C-1.8,-9 0,-7.2 0,-5.6 C0,-7.2 1.8,-9 4,-8.6 C8,-8 7,-2 0,4 Z" fill="#E2604B"/></g>
          </svg>
        </button>
        <figcaption class="ct-hint">${esc(d.hint)}</figcaption>
      </figure>
      <p class="sr-only" aria-live="polite" data-purr></p>
      <div class="ab-actions">${d.actions.map(([label, id, primary]) => primary
        ? `<a class="btn btn--primary" href="#/${esc(id)}"><span>${esc(label)}</span>${ICON.arrow}</a>`
        : `<a class="btn btn--ghost" href="#/${esc(id)}"><span>${esc(label)}</span></a>`).join('')}</div>
    </div>`);
    // A tap (or Enter/Space) pets it for a moment, so touch screens get it too; hover and focus pet it in CSS.
    const pet = node.querySelector('.ct-pet');
    const live = node.querySelector('[data-purr]');
    let timer = 0;
    pet.addEventListener('click', () => {
      pet.classList.add('is-petting');
      clearTimeout(timer);
      timer = setTimeout(() => pet.classList.remove('is-petting'), 2200);
      live.textContent = '';
      requestAnimationFrame(() => { live.textContent = d.purr; });
    });
    return node;
  }

  /* ============================================================ Playground */
  function playground(d, ui) {
    const { esc } = ui;
    const s = d.synth;
    const g = d.grain;
    const node = el(`<div class="pl">
      <section class="pl-card">
        <div><div class="mono">${esc(s.kicker)}</div><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div>
        <div class="pl-pads">${s.chords.map(([name, , desc], i) => `
          <button type="button" class="pl-pad" data-i="${i}" aria-pressed="false">
            <span class="pl-pad-top"><span class="pl-chord">${esc(name)}</span>${ICON.note}</span>
            <span class="pl-desc">${esc(desc)}</span>
          </button>`).join('')}</div>
      </section>
      <section class="pl-card">
        <div><div class="mono">${esc(g.kicker)}</div><h2>${esc(g.title)}</h2><p>${esc(g.text)}</p></div>
        <div class="pl-preview">
          <div class="pl-sw pl-sw--cream"><span class="mono">Cream #FAFAEC</span></div>
          <div class="pl-sw pl-sw--olive"><span class="mono">Olive #8DB33F</span></div>
          <div class="pl-beam" aria-hidden="true"></div>
          <svg class="pl-grain" aria-hidden="true" focusable="false"><filter id="pl-grain-filter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#pl-grain-filter)"/></svg>
        </div>
        <div class="pl-sliders">
          <label class="pl-slider mono"><span>Sun angle (<span data-v="sun">34</span> deg)</span><input type="range" min="0" max="180" value="34" data-range="sun"></label>
          <label class="pl-slider mono"><span>Grain intensity (<span data-v="grain">45</span>%)</span><input type="range" min="0" max="100" value="45" data-range="grain"></label>
        </div>
      </section>
    </div>`);

    // Mini synth: a quick filtered triangle-wave arpeggio, one voice per note.
    let ctx = null;
    const play = (freqs) => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime;
        freqs.forEach((f, i) => {
          const at = now + i * 0.045;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, at);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1150, now);
          gain.gain.setValueAtTime(0.0001, at);
          gain.gain.exponentialRampToValueAtTime(0.075, at + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.5);
          osc.connect(filter).connect(gain).connect(ctx.destination);
          osc.start(at);
          osc.stop(at + 1.55);
        });
      } catch (e) { /* audio blocked: the pad still lights up */ }
    };
    node.querySelector('.pl-pads').addEventListener('click', (e) => {
      const b = e.target.closest('.pl-pad');
      if (!b) return;
      node.querySelectorAll('.pl-pad').forEach((p) => p.setAttribute('aria-pressed', String(p === b)));
      play(s.chords[Number(b.dataset.i)][1]);
    });

    // Papergrain study: sun angle drives the light/shade gradient, intensity the grain opacity.
    const beam = node.querySelector('.pl-beam');
    const grain = node.querySelector('.pl-grain');
    const update = () => {
      const sun = node.querySelector('[data-range="sun"]').value;
      const amt = node.querySelector('[data-range="grain"]').value;
      node.querySelector('[data-v="sun"]').textContent = sun;
      node.querySelector('[data-v="grain"]').textContent = amt;
      beam.style.background = `linear-gradient(${sun}deg, rgba(46,66,0,.28) 0%, rgba(46,66,0,.08) 42%, rgba(255,255,255,.16) 70%, rgba(46,66,0,.22) 100%)`;
      grain.style.opacity = String(amt / 100);
    };
    node.querySelectorAll('[data-range]').forEach((r) => r.addEventListener('input', update));
    update();
    return node;
  }

  window.AZZAH_VIEWS = { gallery, timeline, about, papers, notes, playground, cats };
})();
