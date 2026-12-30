(() => {
  const { artists, days, partners, sponsors, start, sponsorUrl } = window.KF; const kleinePartners = window.KF.kleinePartners || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const bySlug = Object.fromEntries(artists.map(a => [a.slug, a]));
  const photo = a => `assets/artists/${a.slug}.webp`;
  /* focuspunt: het hoofd blijft in beeld, wat de uitsnede ook is */
  const foc = a => a && a.focus ? ` data-focus="${a.focus.join(',')}"` : '';
  const placeFocus = img => {
    const [fx, fy] = img.dataset.focus.split(',').map(Number);
    const bw = img.clientWidth, bh = img.clientHeight, nw = img.naturalWidth, nh = img.naturalHeight;
    if (!bw || !bh || !nw || !nh) return;
    const s = Math.max(bw / nw, bh / nh), w = nw * s, h = nh * s;
    const pos = (f, size, box, at) => size - box < 1 ? 50 : Math.min(100, Math.max(0, (f / 100 * size - at * box) / (size - box) * 100));
    img.style.objectPosition = `${pos(fx, w, bw, .5).toFixed(1)}% ${pos(fy, h, bh, .42).toFixed(1)}%`;
  };
  const focusRO = 'ResizeObserver' in window ? new ResizeObserver(es => es.forEach(e => placeFocus(e.target))) : null;
  const bindFocus = (root = document) => root.querySelectorAll('img[data-focus]:not([data-fb])').forEach(img => {
    img.dataset.fb = 1;
    if (img.complete) placeFocus(img); else img.addEventListener('load', () => placeFocus(img), { once: true });
    if (focusRO) focusRO.observe(img);
  });
  new MutationObserver(() => bindFocus()).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => bindFocus());


  /* ---------- logo-geometrie ---------- */
  const TILES = '<path d="M0 60V0A60 60 0 0 1 60 60Z" fill="#4353E0"/><path d="M60 0H120A60 60 0 0 1 60 60Z" fill="#2F3DCC"/><rect y="60" width="60" height="60" fill="#1B22A8"/><path d="M60 60H120V120A60 60 0 0 1 60 60Z" fill="#7B88F8"/>';
  const MARK = `<svg class="mark" viewBox="0 0 120 120" aria-hidden="true">${TILES}</svg>`;
  const MARK_LIGHT = MARK.replace('#4353E0', '#7B88F8').replace('#2F3DCC', '#4353E0').replace('#7B88F8"/></svg>', '#FFD2B3"/></svg>');
  const ICON = {
    arrow: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h13M11 4.5 16.5 10 11 15.5"/></svg>',
    back: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 10H4M9 4.5 3.5 10 9 15.5"/></svg>',
    plus: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 1v12M1 7h12"/></svg>',
    x: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 2 12 12M14 2 2 14"/></svg>',
    website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.6 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.400-4 4.100v2.400H7.700V13h2.700v8z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.500 3h-3v12.300a2.600 2.600 0 1 1-2.600-2.600c.3 0 .5 0 .8.100V9.700a5.700 5.700 0 1 0 4.800 5.600V9.100a7 7 0 0 0 4 1.300V7.400a4 4 0 0 1-4-4.400z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.600 14.400a.6.600 0 0 1-.9.200c-2.300-1.400-5.300-1.700-8.700-.900a.600.600 0 1 1-.3-1.200c3.800-.9 7-.5 9.700 1.100.3.200.4.500.2.800zm1.200-2.700a.800.800 0 0 1-1.100.200c-2.700-1.600-6.700-2.100-9.900-1.100a.800.800 0 1 1-.4-1.500c3.600-1.100 8.100-.6 11.100 1.300.4.200.5.700.3 1.100zm.1-2.900C14.700 8.900 9.400 8.700 6.300 9.700a.900.900 0 1 1-.6-1.800c3.600-1.100 9.400-.9 13.100 1.300a.900.900 0 1 1-.9 1.600z"/></svg>'
  };
  const LABEL = { website: 'Website', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube', spotify: 'Spotify' };

  /* ---------- gedeelde onderdelen ---------- */
  const here = location.pathname.split('/').pop() || 'index.html';
  const H = here === 'index.html' ? '' : 'index.html';
  const TICKET_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9V6.500A1.500 1.500 0 0 1 4.500 5h15A1.500 1.500 0 0 1 21 6.500V9a3 3 0 0 0 0 6v2.500a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500V15a3 3 0 0 0 0-6z"/><path d="M14.500 5v14" stroke-dasharray="2 2.500"/></svg>';

  $('#chrome').outerHTML = `
  <header class="hdr">
    <a class="brand" href="index.html" aria-label="Krugerfestival, home"><img src="assets/krugerfestival-logo.svg" alt="" width="634" height="200"></a>
    <div class="hdr-shadow"><div class="hdr-act">
      <a class="b-tix" href="https://krugerfestival.tickoweb.be/" target="_blank" rel="noopener">${TICKET_ICO}<span>Tickets</span></a>
      <button class="b-menu" aria-expanded="false" aria-controls="menu"><i class="burger"></i><span>Menu</span></button>
    </div></div>
  </header>
  <nav class="menu" id="menu" aria-label="Hoofdmenu">
    <ol>
      ${[['Home', 'index.html'], ['Line-up', 'lineup.html'], ['Tickets', H + '#tickets'], ['Sponsors', 'sponsors.html'], ['Meehelpen', 'vrijwilligers.html'], ['FAQ', 'faq.html'], ['Contact', 'contact.html']]
        .map(([t, h], i) => `<li><a href="${h}" style="--i:${i}">${t}</a></li>`).join('')}
    </ol>
    <aside>
      ${MARK_LIGHT}
      <div><small>Wanneer</small><p>Zaterdag 15 &amp; zondag 16 mei 2027</p></div>
      <div><small>Waar</small><p>Krugershopping, Eeklo</p></div>
      <a class="btn btn--paper" href="https://krugerfestival.tickoweb.be/" target="_blank" rel="noopener" style="align-self:flex-start">Bestel tickets ${ICON.arrow}</a>
    </aside>
  </nav>`;

  $('#footer').outerHTML = `
  <footer class="ftr">
    <div class="wrap">
      <div class="ftr-top">
        <div class="ftr-cta"><h2 class="h2">Tot in<br>Krugershopping.</h2></div>
        <div><h3>Festival</h3><ul><li><a href="lineup.html">Line-up</a></li><li><a href="${H}#tickets">Tickets</a></li><li><a href="sponsors.html">Sponsors</a></li><li><a href="vrijwilligers.html">Meehelpen</a></li><li><a href="faq.html">FAQ</a></li><li><a href="contact.html">Contact</a></li></ul></div>
        <div><h3>Praktisch</h3><ul><li>Stationsstraat 82, 9900 Eeklo</li><li>15 &amp; 16 mei 2027</li><li><a href="mailto:info@krugerfestival.be">info@krugerfestival.be</a></li><li><a href="https://kaaifeesten.be" target="_blank" rel="noopener">kaaifeesten.be</a></li></ul></div>
        <div><h3>Volg ons</h3><ul><li><a href="https://www.instagram.com/krugerfestival.eeklo/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.facebook.com/profile.php?id=61597878271267" target="_blank" rel="noopener">Facebook</a></li></ul></div>
      </div>
      <div class="ftr-word" aria-hidden="true"><span data-fit>Krugerfestival</span></div>
      <div class="ftr-bot"><span>© 2027 De Kaaifeesten Eeklo · Gebuurtedekenij Steunt Elkander, sinds 1927 · <a href="voorwaarden.html">Algemene voorwaarden</a> · <a href="privacy.html">Privacy &amp; cookies</a></span><a class="credit" href="https://www.studio-perception.be" target="_blank" rel="noopener" aria-label="Website door Studio Perception"><span>Website door</span><img src="assets/studio-perception.svg" alt="Studio Perception" width="116" height="30"></a></div>
    </div>
  </footer>
  <dialog class="lb" id="lb" aria-label="Artiest"></dialog>
  <div class="cursor" aria-hidden="true">Sleep</div>`;

  /* ---------- intro + paginatransitie ---------- */
  const tx = $('.tx');
  const ready = () => document.body.classList.add('is-ready');
  {
    // logo-opbouw bij elke paginalading; na de eerste keer iets vlotter
    const t = html.classList.contains('intro-fast') ? 1250 : 2150;
    setTimeout(() => { html.classList.add('intro-out'); setTimeout(ready, 350); }, t);
    setTimeout(() => html.classList.remove('intro-on', 'intro-out', 'intro-fast'), t + 1050);
  }
  sessionStorage.setItem('kf-seen', '1');
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    const samePage = url.pathname === location.pathname;
    if (samePage) { closeMenu(); return; }
    e.preventDefault();
    tx.classList.add('is-on');
    setTimeout(() => { location.href = a.href; }, 340);
  });
  addEventListener('pageshow', e => { if (e.persisted) { tx.classList.remove('is-on'); ready(); } });

  /* ---------- logo verbergen bij naar beneden scrollen ---------- */
  const hdr = $('.hdr'); let lastY = scrollY;
  addEventListener('scroll', () => { const y = scrollY; hdr.classList.toggle('is-scrolled', y > 40); lastY = y; }, { passive: true });

  /* ---------- menu ---------- */
  const mb = $('.b-menu');
  function closeMenu() { document.body.classList.remove('menu-open'); mb.setAttribute('aria-expanded', 'false'); $('span', mb).textContent = 'Menu'; }
  mb.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    mb.setAttribute('aria-expanded', open); $('span', mb).textContent = open ? 'Sluit' : 'Menu';
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- kaarten ---------- */
  const tag = (a, cls = '') => `<span class="tag tag--${a.day} ${cls}">${days[a.day].short}</span>`;
  const SOON = 'Deze artiest wordt later bekendgemaakt';
  const MOTIFS = [
    '<svg viewBox="0 0 100 100" fill="currentColor"><g transform="rotate(22 50 50)"><rect x="41" width="18" height="100"/><rect x="41" width="18" height="100" transform="rotate(45 50 50)"/><rect x="41" width="18" height="100" transform="rotate(90 50 50)"/><rect x="41" width="18" height="100" transform="rotate(135 50 50)"/></g></svg>',
    '<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 50V0A50 50 0 0 1 100 50ZM50 50H100A50 50 0 0 1 50 100ZM50 50V100A50 50 0 0 1 0 50ZM50 50H0A50 50 0 0 1 50 0Z"/></svg>',
    '<svg viewBox="0 0 100 100" fill="currentColor"><path d="M6 8A42 42 0 0 1 6 92ZM52 8A42 42 0 0 1 52 92Z"/></svg>',
    '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9"><path d="M100 14A86 86 0 0 0 14 100M100 34A66 66 0 0 0 34 100M100 54A46 46 0 0 0 54 100M100 74A26 26 0 0 0 74 100"/></svg>',
    '<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="27" cy="27" r="25"/><circle cx="73" cy="27" r="25"/><circle cx="27" cy="73" r="25"/><circle cx="73" cy="73" r="25"/></svg>',
    '<svg viewBox="0 0 100 100" fill="currentColor"><path d="M0 0H100A50 50 0 0 1 0 0ZM0 100A50 50 0 0 1 100 100Z"/></svg>'
  ];
  let cardN = 0;
  const card = a => { const n = cardN++; return `<button class="card kc rv${a.hidden ? ' card--hidden' : ''}"${a.hidden ? ' tabindex="-1"' : ''} data-slug="${a.slug}" data-day="${a.day}" data-shape="${n % 4}" data-len="${a.name.length >= 20 ? 'l' : a.name.length >= 12 ? 'm' : 's'}" aria-label="${a.hidden ? `Nog niet bekendgemaakt, ${days[a.day].long}` : `${a.name}, ${days[a.day].long}. Meer info`}">
      <span class="kc-top"><span class="kc-logo"><svg viewBox="0 0 120 120" aria-hidden="true">${TILES}</svg>Krugerfestival</span></span>
      <span class="kc-art"><i class="kc-motif">${MOTIFS[n % MOTIFS.length]}</i>${a.hidden || a.noPhoto ? `<span class="kc-ph">${MARK}</span>` : `<img src="${photo(a)}"${foc(a)} alt="${a.name}" loading="lazy" draggable="false" onerror="this.remove()">`}</span>
      <span class="card-b"><span class="card-row"><span class="card-name">${a.name}</span>${a.hidden ? '' : `<i class="plus">${ICON.plus}</i>`}</span>${a.sub || a.guestOf ? `<span class="card-sub">${a.sub || 'gast bij ' + bySlug[a.guestOf].name}</span>` : ''}
        <span class="kc-meta"><span><small>Wanneer</small>${days[a.day].short} 2027</span></span></span>
    </button>`; };

  const knownFirst = l => [...l.filter(a => !a.hidden), ...l.filter(a => a.hidden)];
  const rail = $('#rail');
  if (rail) {
    rail.innerHTML = artists.filter(a => !a.hidden).map(card).join('') +
      `<a class="card card--all" href="lineup.html"><span class="all-b"><b>Bekijk alle<br>artiesten</b><i class="plus">${ICON.arrow}</i></span></a>`;
    // filters
    $$('.chip').forEach(c => c.addEventListener('click', () => {
      $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
      const d = c.dataset.day;
      $$('.card[data-day]', rail).forEach(k => k.classList.toggle('hide', d !== 'all' && k.dataset.day !== d));
      rail.scrollTo({ left: 0, behavior: 'smooth' });
    }));
    // pijlen
    const step = () => ($('.card', rail).offsetWidth + 16) * 2;
    $('#prev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
    $('#next').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
    // slepen + cursor
    const cur = $('.cursor'); let down = false, sx = 0, sl = 0, moved = 0;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = rail.scrollLeft; moved = 0; });
    addEventListener('pointermove', e => {
      cur.style.setProperty('--x', e.clientX + 'px'); cur.style.setProperty('--y', e.clientY + 'px');
      if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) { rail.classList.add('drag'); rail.scrollLeft = sl - dx; }
    });
    addEventListener('pointerup', () => { down = false; setTimeout(() => rail.classList.remove('drag'), 0); });
    rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    rail.addEventListener('pointerenter', e => e.pointerType === 'mouse' && cur.classList.add('on'));
    rail.addEventListener('pointerleave', () => cur.classList.remove('on'));
  }
  $$('[data-grid]').forEach(g => { g.innerHTML = artists.filter(a => !a.hidden && (g.dataset.grid === 'all' || a.day === g.dataset.grid)).map(card).join('') +
    `<div class="card card--all card--soon"><span class="all-b"><b>Binnenkort<br>meer</b></span><span class="soon-t">Nieuwe namen volgen. Hou de site en onze socials in de gaten.</span></div>`; });

  /* ---------- lightbox ---------- */
  const lb = $('#lb');
  function openArtist(slug) {
    const a = bySlug[slug]; if (!a || a.hidden) return;
    const L = a.links || {};
    const soc = ['website', 'instagram', 'facebook', 'tiktok', 'youtube'].filter(k => L[k])
      .map(k => `<a href="${L[k]}" target="_blank" rel="noopener" aria-label="${LABEL[k]} van ${a.name}" title="${LABEL[k]}">${ICON[k]}</a>`).join('');
    const sp = L.spotify ? `<a class="sp" href="${L.spotify}" target="_blank" rel="noopener">${ICON.spotify}Luister op Spotify</a>` : '';
    const acts = (a.acts || []).map(x => `<a class="guest" href="${x.instagram || x.website || '#'}" target="_blank" rel="noopener">${ICON.instagram}<span>${x.name}</span></a>`).join('');
    const spId = L.spotify && (L.spotify.match(/artist\/([A-Za-z0-9]+)/) || [])[1];
    lb.innerHTML = `<div class="lb-in">
      <button class="lb-x" aria-label="Sluiten">${ICON.x}</button>
      <div class="lb-img">${a.noPhoto ? `<span class="lb-ph">${MARK}</span>` : `<img src="${photo(a)}"${foc(a)} alt="${a.name}" onerror="this.remove()">`}</div>
      <div class="lb-body">
        <div class="lb-tags">${tag(a, 'tag--blue')}${a.sub ? `<span class="tag">${a.sub}</span>` : ''}${a.guestOf ? `<span class="tag">gast bij ${bySlug[a.guestOf].name}</span>` : ''}</div>
        <h2 class="lb-name">${a.name}</h2>
        <p class="lb-bio">${a.bio}</p>
        ${a.guests ? `<div><h4>Gasten</h4><div class="guests">${a.guests.map(s => `<button class="guest" data-slug="${s}"><img src="${photo(bySlug[s])}"${foc(bySlug[s])} alt=""><span>${bySlug[s].name}</span></button>`).join('')}</div></div>` : ''}
        ${a.guestOf ? `<div><h4>Staat op het podium met</h4><div class="guests"><button class="guest" data-slug="${a.guestOf}"><img src="${photo(bySlug[a.guestOf])}"${foc(bySlug[a.guestOf])} alt=""><span>${bySlug[a.guestOf].name}</span></button></div></div>` : ''}
        ${soc || sp ? `<div><h4>Volg &amp; luister</h4><div class="socials">${sp}${soc}</div></div>` : ''}
        ${acts ? `<div><h4>De acts</h4><div class="guests">${acts}</div></div>` : ''}
        ${a.credit ? `<p style="font-size:13px;color:var(--ink-2)">${a.credit}</p>` : ''}
        ${spId ? `<div class="sp-embed" style="position:relative;min-height:152px"><div class="consent-ph"><p>De speler komt van Spotify. Spotify kan daarbij cookies plaatsen.</p><button class="btn btn--blue" type="button" data-load-sp="${spId}" data-name="${a.name}">Toon Spotify-speler</button></div></div>` : ''}
      </div></div>`;
    if (!lb.open) lb.showModal();
    void lb.offsetWidth; lb.classList.add('open');
  }
  function closeLb() { lb.classList.remove('open'); setTimeout(() => { lb.close(); lb.innerHTML = ''; }, 350); }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-slug]');
    if (c) return openArtist(c.dataset.slug);
    if (e.target === lb || e.target.closest('.lb-x')) closeLb();
  });
  lb.addEventListener('cancel', e => { e.preventDefault(); closeLb(); });

  /* ---------- aftelklok ---------- */
  const cd = $('#count');
  if (cd) {
    const t = new Date(start).getTime(), out = $$('b', cd), pad = n => String(n).padStart(2, '0');
    const tick = () => {
      let s = Math.max(0, Math.floor((t - Date.now()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      out.forEach((o, i) => { const n = i ? pad(v[i]) : String(v[i]); if (o.textContent !== n) o.textContent = n; });
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- hero-media: diashow (placeholder aftermovie) + groei bij scroll ---------- */
  const slides = $('#slides');
  if (slides) {
    const fallback = () => {
      const list = ['bart-peeters'];
      slides.innerHTML = list.map(s => `<i style="background-image:url(assets/artists/${s}.webp)"></i>`).join('');
      const els = $$('i', slides); let n = 0; els[0].classList.add('on');
      setInterval(() => { els[n].classList.remove('on'); n = (n + 1) % els.length; els[n].classList.add('on'); }, 4500);
    };
    const vid = $('#hero-video');
    if (vid) { (vid.querySelector('source:last-of-type') || vid).addEventListener('error', fallback, { once: true }); vid.addEventListener('canplay', () => { vid.classList.add('on'); vid.play().catch(() => {}); }, { once: true }); if (vid.readyState > 2) vid.classList.add('on'); }
    else fallback();
    const outer = $('.media-outer');
    const onScroll = () => {
      const r = outer.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, scrollY / (vh * .45)));
      outer.style.setProperty('--p', p.toFixed(3));
    };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  }

  /* ---------- kaart en Spotify pas laden na een klik (geen cookies van derden zonder toestemming) ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-load-map],[data-load-sp]'); if (!b) return;
    const fr = document.createElement('iframe'); fr.loading = 'lazy';
    if (b.dataset.loadMap) { fr.title = 'Kaart: Krugershopping, Eeklo'; fr.referrerPolicy = 'no-referrer-when-downgrade'; fr.src = b.dataset.loadMap; }
    else { fr.title = 'Spotify: ' + b.dataset.name; fr.allow = 'encrypted-media'; fr.src = `https://open.spotify.com/embed/artist/${b.dataset.loadSp}?utm_source=generator&theme=0`; fr.style.cssText = 'width:100%;height:152px;border:0;border-radius:12px'; }
    const ph = b.closest('.consent-ph'); ph.replaceWith(fr);
  });

  /* ---------- marquee + partners ---------- */
  const mq = $('#marq');
  if (mq) { const names = artists.filter(a => !a.hidden).map(a => `<span>${a.name}</span><span>?</span>`).join(''); mq.innerHTML = names + names; }
  // sponsor: logo als er een is, anders de naam; met link als er een url is
  const sp = (p, i) => {
    const inner = p.logo ? `<img src="assets/sponsors/${p.logo}" alt="${p.name}" loading="lazy" draggable="false">` : `<span>${p.name}</span>`;
    return p.url ? `<a class="sp" href="${p.url}" target="_blank" rel="noopener" style="--i:${i}">${inner}</a>` : `<div class="sp" style="--i:${i}">${inner}</div>`;
  };
  // doorlopende logoband met hoofdsponsors: lijst twee keer voor een naadloze lus
  const pb = $('#partners-banner');
  if (pb) { const row = partners.map(sp).join(''); pb.innerHTML = `<div class="logos-in">${row}</div><div class="logos-in" aria-hidden="true">${row}</div>`; }
  // kleinere, snellere band met de andere sponsors; duur volgt het aantal logo's
  const sb = $('#sponsors-banner');
  if (sb) { const row = sponsors.map(sp).join(''); sb.innerHTML = `<div class="logos-in">${row}</div><div class="logos-in" aria-hidden="true">${row}</div>`; sb.style.setProperty('--dur', sponsors.length * 1.8 + 's'); }
  const pg = $('#partners-grid');
  if (pg) pg.innerHTML = partners.map(sp).join('');
  const sg = $('#sponsors-grid');
  if (sg) sg.innerHTML = sponsors.map(sp).join('');
  // partners: kleinste logo's, zonder link; sectie enkel tonen als er partners zijn
  const kg = $('#kpartners-grid');
  if (kg && kleinePartners.length) { kg.innerHTML = kleinePartners.map((p, i) => sp({ ...p, url: null }, i)).join(''); $$('.kp-show').forEach(e => e.hidden = false); }

  /* ---------- patroon uit logo-tegels ---------- */
  const map = $('#pattern');
  if (map) {
    let seed = 1927; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const cols = 8, rows = 6, s = 60, pal = ['#3F51E7', '#303FD1', '#7986FD', '#2835C5', '#C5CAFF'];
    let out = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = c * s, y = r * s, k = Math.floor(rnd() * 11), f = pal[Math.floor(rnd() * (rnd() < .12 ? 5 : 4))];
      const d = [`M${x} ${y + s}V${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}Z`, `M${x} ${y}H${x + s}A${s} ${s} 0 0 1 ${x} ${y + s}Z`, `M${x} ${y}H${x + s}V${y + s}A${s} ${s} 0 0 1 ${x} ${y}Z`, `M${x + s} ${y}V${y + s}H${x}A${s} ${s} 0 0 1 ${x + s} ${y}Z`, `M${x} ${y}h${s}v${s}h${-s}Z`][k];
      if (d) out += `<path d="${d}" fill="${f}"/>`;
      else if (k === 6) for (let i = 0; i < 5; i++) out += `<rect x="${x}" y="${y + i * 13.2}" width="${s}" height="7.2" fill="${f}"/>`;
      else if (k === 7) out += `<g fill="none" stroke="${f}" stroke-width="6">${[52, 38, 24, 10].map(q => `<path d="M${x + s} ${y + s - q}A${q} ${q} 0 0 0 ${x + s - q} ${y + s}"/>`).join('')}</g>`;
      else if (k === 8) out += `<g fill="${f}">${[[15.500, 15.500], [44.500, 15.500], [15.500, 44.500], [44.500, 44.500]].map(q => `<circle cx="${x + q[0]}" cy="${y + q[1]}" r="14.500"/>`).join('')}</g>`;
      else if (k === 9) out += `<g fill="${f}" transform="translate(${x + 30} ${y + 30})">${[0, 45, 90, 135].map(q => `<rect x="-5.500" y="-28" width="11" height="56" transform="rotate(${q})"/>`).join('')}</g>`;
    }
    map.innerHTML = `<svg viewBox="0 0 ${cols * s} ${rows * s}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${out}</svg>`;
  }

  /* ---------- titel altijd net schermvullend ---------- */
  const fits = $$('[data-fit]');
  const fit = () => fits.forEach(el => {
    const box = el.parentElement; el.style.fontSize = '100px';
    const w = el.offsetWidth; if (!w) return;
    const cs = getComputedStyle(box), avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = (100 * avail / w).toFixed(2) + 'px';
  });
  fit(); addEventListener('resize', fit); addEventListener('load', fit);
  if (document.fonts) { document.fonts.load("800 100px 'Host Grotesk'").then(fit); document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }

  /* ---------- scroll-reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.card.rv').forEach((el, i) => el.style.setProperty('--d', i % 4));
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- cijfers tellen op ---------- */
  const stats = $('.stats');
  if (stats && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const nums = $$('.stat b', stats).map(b => ({ b, n: +b.textContent })).filter(x => x.n);
    nums.forEach(x => { x.b.style.fontVariantNumeric = 'tabular-nums'; });
    new IntersectionObserver((es, o) => es.forEach(e => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), dur = 1600;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), ease = 1 - Math.pow(1 - k, 4);
        nums.forEach(x => { const from = x.n > 1000 ? x.n - 100 : 0; x.b.textContent = Math.round(from + (x.n - from) * ease); });
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: .35 }).observe(stats);
  }

  /* ---------- kf-links: online zijn de adressen zonder .html (Cloudflare); zo volgt er geen omleiding ---------- */
  if (location.protocol === 'https:') $$('a[href]').forEach(a => {
    const h = a.getAttribute('href');
    if (/^[a-z-]+\.html/.test(h)) a.setAttribute('href', '/' + h.replace(/^index\.html/, '').replace('.html', ''));
  });
})();
