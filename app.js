/* Chi-Town Roleplay | Weapon & Drug Hub
   Everything you edit lives in config.js. You should not need to touch this file. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var lc = function (s) { return String(s == null ? '' : s).trim().toLowerCase(); };

  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem('ctrp:' + key);
      localStorage.setItem('ctrp:' + key, val);
    } catch (e) { /* storage blocked, fine */ }
    return null;
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ------------------------------------------------------------------ */
  /* config check                                                       */
  /* ------------------------------------------------------------------ */
  var banner = $('#config-banner');
  function showBanner(title, items) {
    banner.hidden = false;
    banner.innerHTML = '';
    var b = h('b', null, title);
    banner.appendChild(b);
    if (items && items.length) {
      var ul = h('ul');
      items.forEach(function (t) { ul.appendChild(h('li', null, t)); });
      banner.appendChild(ul);
    }
  }

  var CFG = window.CONFIG;
  if (!CFG || typeof CFG !== 'object') {
    showBanner('config.js did not load.', [
      'Open config.js and look for a missing comma, quote or bracket near the line you last edited.',
      'Press F12 and open the Console tab; it names the exact line.'
    ]);
    return;
  }

  var site = CFG.site || {};
  var rz = CFG.randomizer || {};
  var rarities = CFG.rarities || {};
  if (!rarities.common) rarities.common = { label: 'Common', weight: 1, color: '#9ea3aa' };
  var tiers = Array.isArray(CFG.tiers) ? CFG.tiers : [];
  var drugTiers = Array.isArray(CFG.drugTiers) && CFG.drugTiers.length ? CFG.drugTiers : [{ id: 'all', label: 'All', min: 50, max: 100 }];
  var drugs = Array.isArray(CFG.drugs) ? CFG.drugs : [];

  var tierById = {};
  var problems = [];
  tiers.forEach(function (t, i) {
    if (!t || !t.id) { problems.push('Tier #' + (i + 1) + ' has no "id".'); return; }
    if (tierById[t.id]) problems.push('Two tiers share the id "' + t.id + '". Each id must be unique.');
    t.weapons = Array.isArray(t.weapons) ? t.weapons : [];
    t.include = Array.isArray(t.include) ? t.include : [];
    t.label = t.label || t.id;
    tierById[t.id] = t;
  });
  tiers.forEach(function (t) {
    t.include.forEach(function (inc) {
      if (!tierById[inc.tier]) problems.push('Tier "' + t.id + '" includes "' + inc.tier + '", which does not exist.');
    });
    t.weapons.forEach(function (w) {
      if (!w.name) problems.push('A weapon in tier "' + t.id + '" has no name.');
      if (w.rarity && !rarities[w.rarity]) problems.push('Weapon "' + w.name + '" uses unknown rarity "' + w.rarity + '".');
    });
  });
  drugs.forEach(function (d) {
    if (!d.name) problems.push('A drug has no name.');
    (d.tiers || []).forEach(function (id) {
      if (!drugTiers.some(function (x) { return x.id === id; })) problems.push('Drug "' + d.name + '" uses unknown drug tier "' + id + '".');
    });
  });
  if (problems.length) showBanner('config.js has ' + problems.length + ' problem' + (problems.length > 1 ? 's' : '') + ':', problems);

  /* ------------------------------------------------------------------ */
  /* branding                                                           */
  /* ------------------------------------------------------------------ */
  var siteName = site.name || 'Chi-Town Roleplay';
  document.title = siteName + ' | ' + (site.pageTitle || 'Weapon Stats');
  $('#brand-name').textContent = siteName;
  $('#brand-sub').textContent = site.pageTitle || 'Weapon Stats';
  $('#hero-kicker').textContent = site.short || '';
  $('#hero-title').textContent = site.pageTitle || 'Weapon Stats';
  $('#hero-tag').textContent = site.tagline || '';
  $('#foot').textContent = site.footer || siteName;
  if (site.logo) {
    var li = new Image();
    li.alt = siteName;
    li.onload = function () { var m = $('#brand-mark'); m.textContent = ''; m.appendChild(li); };
    li.src = site.logo;
  } else {
    $('#brand-mark').textContent = (site.short || siteName).replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase() || 'CT';
  }
  if (site.discord) {
    var db = $('#discord-btn'); db.href = site.discord; db.hidden = false;
  }
  var credits = $('#credits');
  (CFG.credits || []).forEach(function (c) {
    var row = h('div', 'credit-line');
    row.appendChild(h('span', null, c.label));
    row.appendChild(h('span', null, c.value));
    credits.appendChild(row);
  });
  if (!(CFG.credits || []).length) $('#info').hidden = true;

  /* theme toggle */
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    $('#theme-btn').textContent = 'Theme: ' + (t === 'graphite' ? 'Graphite' : 'Black');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'graphite' ? '#1c1d20' : '#0a0a0b');
    store('theme', t);
  }
  setTheme(store('theme') === 'graphite' ? 'graphite' : 'black');
  $('#theme-btn').addEventListener('click', function () {
    setTheme(document.documentElement.getAttribute('data-theme') === 'graphite' ? 'black' : 'graphite');
  });

  /* info popup */
  var infoBtn = $('#info-btn'), infoPop = $('#info-pop');
  infoBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    infoPop.hidden = !infoPop.hidden;
    infoBtn.setAttribute('aria-expanded', String(!infoPop.hidden));
  });
  document.addEventListener('click', function (e) {
    if (!infoPop.hidden && !$('#info').contains(e.target)) { infoPop.hidden = true; infoBtn.setAttribute('aria-expanded', 'false'); }
  });

  /* ------------------------------------------------------------------ */
  /* shared helpers                                                     */
  /* ------------------------------------------------------------------ */
  function rarityOf(w) { return rarities[w.rarity] || rarities.common; }
  function rarityColor(w) { return rarityOf(w).color || '#9ea3aa'; }

  // image with graceful fallback to the item's name
  function thumb(src, name, eager) {
    var box = h('div', 'thumb');
    function fallback() {
      box.classList.add('noimg');
      var im = box.querySelector('img'); if (im) im.remove();
      if (!box.querySelector('.ph')) box.appendChild(h('span', 'ph', name));
    }
    if (!src) { fallback(); return box; }
    var img = new Image();
    img.alt = name;
    img.decoding = 'async';
    if (!eager) img.loading = 'lazy';
    img.addEventListener('error', fallback);
    img.src = src;
    box.appendChild(img);
    return box;
  }

  /* lightbox */
  var lb = $('#lightbox');
  function openLightbox(src, name, note) {
    var img = $('#lightbox-img');
    img.src = src || ''; img.alt = name;
    img.style.display = src ? '' : 'none';
    var cap = $('#lightbox-cap'); cap.textContent = name;
    if (note) cap.appendChild(h('small', null, note));
    lb.hidden = false;
  }
  lb.addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) lb.hidden = true; });

  /* ------------------------------------------------------------------ */
  /* views + nav                                                        */
  /* ------------------------------------------------------------------ */
  var views = $('#views'), nav = $('#nav');
  var viewEls = {}, navEls = {};
  var galleryTiers = tiers.filter(function (t) { return t.weapons.length; });
  var order = galleryTiers.map(function (t) { return 'tier:' + t.id; });
  if (drugs.length) order.push('drugs');
  order.push('randomize');

  function labelFor(key) {
    if (key === 'drugs') return 'Drugs';
    if (key === 'randomize') return 'Randomize';
    return tierById[key.slice(5)].label;
  }

  function show(key) {
    if (!viewEls[key]) key = order[0];
    Object.keys(viewEls).forEach(function (k) {
      viewEls[k].hidden = k !== key;
      if (k === key) navEls[k].setAttribute('aria-current', 'page'); else navEls[k].removeAttribute('aria-current');
    });
    store('tab', key);
    if (history.replaceState) history.replaceState(null, '', '#' + key.replace(':', '-'));
  }

  order.forEach(function (key, i) {
    var b = h('button', 'nav-item');
    b.type = 'button';
    b.appendChild(h('span', 'idx', String(i + 1).padStart(2, '0')));
    b.appendChild(h('span', null, labelFor(key)));
    b.addEventListener('click', function () { show(key); window.scrollTo({ top: 0 }); });
    nav.appendChild(b);
    navEls[key] = b;
  });

  /* ---- weapon galleries ---- */
  galleryTiers.forEach(function (t) {
    var v = h('section', 'view'); v.hidden = true;
    var head = h('div', 'section-head');
    head.appendChild(h('h2', 'section-title', t.title || (t.label + ' Weapons')));
    head.appendChild(h('span', 'section-meta', t.weapons.length + ' weapons' + (t.drops ? '  /  ' + t.drops + ' per spin' : '')));
    v.appendChild(head);
    var grid = h('div', 'grid');
    t.weapons.forEach(function (w) {
      var c = h('button', 'card'); c.type = 'button';
      c.style.setProperty('--r', rarityColor(w));
      c.appendChild(thumb(w.img, w.name));
      var lab = h('div', 'card-label');
      lab.appendChild(h('i', 'rdot'));
      lab.appendChild(h('span', null, w.name));
      c.appendChild(lab);
      if (w.note) c.appendChild(h('div', 'card-note', w.note));
      c.addEventListener('click', function () { openLightbox(w.img, w.name, w.note); });
      grid.appendChild(c);
    });
    v.appendChild(grid);
    views.appendChild(v);
    viewEls['tier:' + t.id] = v;
  });

  /* ---- drugs gallery ---- */
  var overlay = $('#drug-overlay');
  function openDrug(d) {
    $('#drug-name').textContent = d.name;
    var im = $('#drug-modal-img'); im.innerHTML = ''; im.appendChild(thumb(d.img, d.name, true));
    var pills = $('#drug-pills'); pills.innerHTML = '';
    [d.effect, d.stats].forEach(function (t, i, arr) {
      if (t && !(i === 1 && t === arr[0])) pills.appendChild(h('span', 'pill', t));
    });
    $('#drug-desc').textContent = d.description || '';
    $('#drug-price').textContent = d.price ? 'Price: ' + d.price : '';
    overlay.hidden = false;
  }
  $('#drug-close').addEventListener('click', function () { overlay.hidden = true; });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.hidden = true; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { overlay.hidden = true; lb.hidden = true; }
  });

  if (drugs.length) {
    var dv = h('section', 'view'); dv.hidden = true;
    var dh = h('div', 'section-head');
    dh.appendChild(h('h2', 'section-title', 'Drugs'));
    dh.appendChild(h('span', 'section-meta', drugs.length + ' items'));
    dv.appendChild(dh);
    dv.appendChild(h('p', 'hint', 'Click a card for the description. Hover to see the price.'));
    var dg = h('div', 'grid');
    drugs.forEach(function (d) {
      var c = h('button', 'card drug-card'); c.type = 'button';
      c.appendChild(thumb(d.img, d.name));
      var lab = h('div', 'card-label'); lab.appendChild(h('span', null, d.name)); c.appendChild(lab);
      if (d.price) c.appendChild(h('div', 'price-tip', d.price));
      c.addEventListener('click', function () { openDrug(d); });
      dg.appendChild(c);
    });
    dv.appendChild(dg);
    views.appendChild(dv);
    viewEls.drugs = dv;
  }

  /* ------------------------------------------------------------------ */
  /* randomizer                                                         */
  /* ------------------------------------------------------------------ */
  var rv = h('section', 'view'); rv.hidden = true;
  views.appendChild(rv);
  viewEls.randomize = rv;

  /* ---- weapon spinner ---- */
  var wBlock = h('div', 'section-block');
  var wHead = h('div', 'section-head');
  wHead.appendChild(h('h2', 'section-title', 'Randomize'));
  wHead.appendChild(h('span', 'section-meta', 'Simulate a faction drop spin'));
  wBlock.appendChild(wHead);

  var wControls = h('div', 'controls');
  var wLabel = h('label', null, 'Choose tier'); wLabel.setAttribute('for', 'tier-select');
  var tierSelect = h('select', 'select'); tierSelect.id = 'tier-select';
  tiers.forEach(function (t) {
    var o = h('option', null, t.label); o.value = t.id; tierSelect.appendChild(o);
  });
  var spinBtn = h('button', 'btn btn-primary', 'Spin'); spinBtn.type = 'button';
  wControls.appendChild(wLabel); wControls.appendChild(tierSelect); wControls.appendChild(spinBtn);
  wBlock.appendChild(wControls);

  var stage = h('div', 'stage');
  var status = h('div', 'stage-status', 'Ready'); stage.appendChild(status);
  var track = h('div', 'track'); var reel = h('div', 'reel'); track.appendChild(reel);
  stage.appendChild(track); stage.appendChild(h('div', 'marker'));
  wBlock.appendChild(stage);

  wBlock.appendChild(h('div', 'winners-head', 'Your drops'));
  var winnersEl = h('div', 'winners');
  winnersEl.appendChild(h('div', 'empty', 'Pick a tier and hit Spin.'));
  wBlock.appendChild(winnersEl);

  var odds = h('details', 'odds');
  odds.appendChild(h('summary', null, 'Show drop odds'));
  var oddsList = h('div', 'odds-list'); odds.appendChild(oddsList);
  wBlock.appendChild(odds);
  rv.appendChild(wBlock);

  /* pool building: tier's own weapons + included weapons from other tiers */
  function buildPool(tierId) {
    var t = tierById[tierId], out = [];
    if (!t) return out;
    function add(w, mult) {
      var wt = mult * (w.weight == null ? 1 : w.weight) * (rarityOf(w).weight == null ? 1 : rarityOf(w).weight);
      if (wt > 0) out.push({ w: w, wt: wt });
    }
    t.weapons.forEach(function (w) { add(w, t.weight == null ? 1 : t.weight); });
    t.include.forEach(function (inc) {
      var src = tierById[inc.tier]; if (!src) return;
      var ex = {}; (inc.exclude || []).forEach(function (n) { ex[lc(n)] = 1; });
      src.weapons.forEach(function (w) {
        if (!ex[lc(w.name)]) add(w, inc.weight == null ? 1 : inc.weight);
      });
    });
    return out;
  }
  function weightedPick(pool) {
    var total = 0, i;
    for (i = 0; i < pool.length; i++) total += pool[i].wt;
    var r = Math.random() * total;
    for (i = 0; i < pool.length; i++) { r -= pool[i].wt; if (r <= 0) return pool[i].w; }
    return pool[pool.length - 1].w;
  }
  function pickWinners(pool, n) {
    var dup = rz.duplicateChance == null ? 0.22 : rz.duplicateChance;
    var res = [];
    for (var i = 0; i < n; i++) {
      var c, tries = 0, taken;
      do {
        c = weightedPick(pool); tries++;
        taken = res.some(function (r) { return lc(r.name) === lc(c.name); });
      } while (taken && Math.random() >= dup && tries < 60);
      res.push(c);
    }
    return res;
  }

  function renderOdds() {
    var t = tierById[tierSelect.value];
    var pool = buildPool(tierSelect.value);
    oddsList.innerHTML = '';
    if (!pool.length) { oddsList.appendChild(h('div', 'empty', 'This tier has no weapons yet.')); return; }
    var total = pool.reduce(function (s, p) { return s + p.wt; }, 0);
    var byName = {};
    pool.forEach(function (p) {
      var k = lc(p.w.name);
      if (!byName[k]) byName[k] = { w: p.w, wt: 0 };
      byName[k].wt += p.wt;
    });
    var rows = Object.keys(byName).map(function (k) { return byName[k]; }).sort(function (a, b) { return b.wt - a.wt; });
    var max = rows[0].wt;
    rows.forEach(function (r) {
      var row = h('div', 'odds-row'); row.style.setProperty('--r', rarityColor(r.w));
      var bar = h('i'); bar.style.width = (r.wt / max * 100).toFixed(1) + '%'; row.appendChild(bar);
      row.appendChild(h('span', null, r.w.name));
      row.appendChild(h('span', 'pct', (r.wt / total * 100).toFixed(1) + '%'));
      oddsList.appendChild(row);
    });
    status.textContent = t.label + '  /  ' + t.drops + ' drop' + (t.drops === 1 ? '' : 's') + '  /  ' + rows.length + ' weapons in pool';
  }

  tierSelect.addEventListener('change', function () { store('tier', tierSelect.value); renderOdds(); });

  /* sound */
  var tick = null;
  if (rz.sound) { try { tick = new Audio(rz.sound); tick.preload = 'auto'; tick.volume = 0.6; } catch (e) { tick = null; } }
  function playTick() { if (!tick) return; try { tick.currentTime = 0; var p = tick.play(); if (p && p.catch) p.catch(function () { tick = null; }); } catch (e) { /* ignore */ } }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var spinning = false;

  function buildReel(pool, winner) {
    var n = Math.max(30, rz.reelCards || 90);
    var idx = Math.floor(n * 0.66 + Math.random() * Math.min(12, n * 0.1));
    reel.innerHTML = '';
    var cards = [];
    for (var i = 0; i < n; i++) {
      var w = i === idx ? winner : weightedPick(pool);
      var c = h('div', 'reel-card');
      c.style.setProperty('--r', rarityColor(w));
      c.appendChild(thumb(w.img, w.name, true));
      reel.appendChild(c); cards.push(c);
    }
    return cards[idx];
  }

  function animateTo(card, ms) {
    reel.style.transition = 'none';
    reel.style.transform = 'translate3d(0,0,0)';
    void reel.offsetWidth;
    var jitter = (Math.random() - 0.5) * card.offsetWidth * 0.55;
    var target = card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2 + jitter;
    reel.style.transition = 'transform ' + ms + 'ms cubic-bezier(0.08, 0.7, 0.12, 1)';
    reel.style.transform = 'translate3d(' + (-Math.max(0, target)) + 'px,0,0)';
    return sleep(ms + 60);
  }

  function addWinner(w) {
    if (winnersEl.querySelector('.empty')) winnersEl.innerHTML = '';
    var c = h('button', 'card win'); c.type = 'button';
    c.style.setProperty('--r', rarityColor(w));
    c.appendChild(thumb(w.img, w.name, true));
    var lab = h('div', 'card-label'); lab.appendChild(h('span', null, w.name)); c.appendChild(lab);
    if (rarityOf(w) !== rarities.common) c.appendChild(h('span', 'rarity-tag', rarityOf(w).label || w.rarity));
    c.addEventListener('click', function () { openLightbox(w.img, w.name, w.note); });
    winnersEl.appendChild(c);
  }

  async function spinWeapons() {
    if (spinning) return;
    var t = tierById[tierSelect.value];
    var pool = buildPool(tierSelect.value);
    if (!pool.length) { status.textContent = 'No weapons in this tier yet. Add some in config.js.'; return; }
    spinning = true; spinBtn.disabled = true; tierSelect.disabled = true;
    winnersEl.innerHTML = '';
    var drops = Math.max(1, t.drops || 1);
    var winners = pickWinners(pool, drops);
    var ms = reduceMotion ? 250 : (rz.spinMs || 1400);
    var tickTimer = null;
    for (var i = 0; i < winners.length; i++) {
      status.textContent = 'Drop ' + (i + 1) + ' / ' + drops;
      var card = buildReel(pool, winners[i]);
      if (!reduceMotion) tickTimer = setInterval(playTick, 130);
      await animateTo(card, ms + Math.floor(Math.random() * 280));
      clearInterval(tickTimer);
      addWinner(winners[i]);
      await sleep(i < winners.length - 1 ? 220 : 0);
    }
    status.textContent = t.label + '  /  ' + drops + ' drop' + (drops === 1 ? '' : 's') + ' done';
    spinning = false; spinBtn.disabled = false; tierSelect.disabled = false;
  }
  spinBtn.addEventListener('click', spinWeapons);

  /* ---- drug spinner ---- */
  var dBlock = h('div', 'section-block');
  var dHead = h('div', 'section-head');
  dHead.appendChild(h('h2', 'section-title', 'Drug Randomizer'));
  var dMeta = h('span', 'section-meta', ''); dHead.appendChild(dMeta);
  dBlock.appendChild(dHead);
  var dControls = h('div', 'controls');
  var dLabel = h('label', null, 'Choose drug tier'); dLabel.setAttribute('for', 'drug-tier-select');
  var drugSelect = h('select', 'select'); drugSelect.id = 'drug-tier-select';
  drugTiers.forEach(function (t) { var o = h('option', null, t.label); o.value = t.id; drugSelect.appendChild(o); });
  var drugBtn = h('button', 'btn btn-primary', 'Spin Drugs'); drugBtn.type = 'button';
  dControls.appendChild(dLabel); dControls.appendChild(drugSelect); dControls.appendChild(drugBtn);
  dBlock.appendChild(dControls);
  var drugOut = h('div'); dBlock.appendChild(drugOut);
  rv.appendChild(dBlock);

  function drugTierById(id) { return drugTiers.filter(function (t) { return t.id === id; })[0] || drugTiers[0]; }
  function drugPool(tierId) {
    return drugs.filter(function (d) { return !d.tiers || !d.tiers.length || d.tiers.indexOf(tierId) > -1; })
      .map(function (d) { return { w: d, wt: d.weight == null ? 1 : d.weight }; })
      .filter(function (p) { return p.wt > 0; });
  }
  function updateDrugMeta() {
    var t = drugTierById(drugSelect.value);
    dMeta.textContent = 'Random batch of ' + t.min + ' to ' + t.max + ' items';
  }
  drugSelect.addEventListener('change', function () { store('drugTier', drugSelect.value); updateDrugMeta(); });
  if (!drugs.length) dBlock.hidden = true;

  drugBtn.addEventListener('click', function () {
    var t = drugTierById(drugSelect.value);
    var pool = drugPool(t.id);
    drugOut.innerHTML = '';
    if (!pool.length) { drugOut.appendChild(h('div', 'empty', 'No drugs are available in this tier. Check config.js.')); return; }
    var lo = Math.min(t.min, t.max), hi = Math.max(t.min, t.max);
    var total = lo + Math.floor(Math.random() * (hi - lo + 1));
    var counts = {}, byName = {};
    for (var i = 0; i < total; i++) {
      var d = weightedPick(pool);
      counts[d.name] = (counts[d.name] || 0) + 1; byName[d.name] = d;
    }
    var rows = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var tot = h('div', 'drug-total'); tot.innerHTML = 'Total <b>' + total + '</b> items / ' + rows.length + ' types';
    drugOut.appendChild(tot);
    var list = h('div', 'drug-results');
    rows.forEach(function (name, k) {
      var r = h('div', 'drug-row'); r.style.animationDelay = (k * 40) + 'ms';
      r.appendChild(thumb(byName[name].img, name, true));
      r.appendChild(h('div', 'nm', name));
      r.appendChild(h('div', 'qty', 'x' + counts[name]));
      list.appendChild(r);
    });
    drugOut.appendChild(list);
  });

  /* ------------------------------------------------------------------ */
  /* start                                                              */
  /* ------------------------------------------------------------------ */
  var savedTier = store('tier') || rz.defaultTier;
  if (savedTier && tierById[savedTier]) tierSelect.value = savedTier;
  var savedDrug = store('drugTier');
  if (savedDrug && drugTiers.some(function (t) { return t.id === savedDrug; })) drugSelect.value = savedDrug;
  renderOdds(); updateDrugMeta();

  var hash = (location.hash || '').slice(1).replace('-', ':');
  show(viewEls[hash] ? hash : (viewEls[store('tab')] ? store('tab') : order[0]));
})();
