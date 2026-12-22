/* Tickets: prijzen en status live uit de Tickoweb-feed (status.json).
   De feed geeft de prijs incl. servicekost; data-fee haalt die eraf zodat de site de ticketprijs zonder servicekost toont.
   De prijzen in index.html blijven staan als de feed niet bereikbaar is of de shop nog niet live is. */
(() => {
  const FEED = 'https://krugerfestival.tickoweb.be/status.json';
  const cards = [...document.querySelectorAll('[data-tw]')];
  if (!cards.length || !window.fetch) return;
  const eur = n => '€' + (Math.round(n * 100) % 100 ? n.toFixed(2).replace('.', ',') : String(Math.round(n)));
  const names = n => typeof n === 'string' ? [n] : Object.values(n || {}).flatMap(names);
  const norm = s => String(s).replace(/\s+/g, ' ').trim().toLowerCase();
  fetch(FEED, { cache: 'no-store' })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(feed => {
      if (!feed || feed.channel_status !== 'live' || !Array.isArray(feed.products)) return;
      const byName = new Map();
      feed.products.forEach(p => names(p.name).forEach(n => byName.set(norm(n), p)));
      cards.forEach(card => {
        const p = byName.get(norm(card.dataset.tw));
        const btn = card.querySelector('.btn');
        const amt = card.querySelector('.t-amt');
        if (!p) return;
        const price = parseFloat(String(p.price).replace(',', '.')) - parseFloat(card.dataset.fee || 0);
        if (amt && isFinite(price) && price > 0) amt.textContent = eur(price);
        const off = { sold_out: 'Uitverkocht', not_for_sale: 'Niet te koop' }[p.status];
        if (off && btn) { btn.textContent = off; btn.classList.add('is-off'); btn.setAttribute('aria-disabled', 'true'); btn.removeAttribute('href'); }
      });
    })
    .catch(() => {});
})();
