/* FULL: animaciones y comportamientos de la propuesta completa */
(function () {
  'use strict';
  const F = (window.FULL = {});
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  F.init = function () {
    requestAnimationFrame(() => document.body.classList.add('ready'));
    F.initFavs();
    window.addEventListener('pageshow', (e) => { if (e.persisted) document.body.classList.remove('leaving'); });

    // cabecera: se rellena al bajar
    const hdr = document.querySelector('.hdr');
    const onScroll = () => {
      if (hdr) hdr.classList.toggle('scrolled', scrollY > 30);
      document.querySelectorAll('[data-prog]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.1)));
        el.style.setProperty('--p', p.toFixed(3));
      });
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    // aparecer al hacer scroll
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.hasAttribute('data-count')) count(e.target);
    }), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    F.watch = () => document.querySelectorAll('.rv:not(.in), [data-count], .f-plan:not(.in), .f-time li:not(.in)').forEach((el) => io.observe(el));
    F.watch();

    // transición entre páginas
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash) || u.pathname === location.pathname && u.search === location.search) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(() => { location.href = a.href; }, 240);
    });
  };

  function count(el) {
    const to = +el.dataset.count; if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1400;
    (function tick(t) {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }


  F.nav = [['Inicio','index.html'],['Catálogo','catalogo.html'],['Armador','modelo.html'],['Cotizador','cotizador.html'],['Guías','guias.html']];

  // ---- Mi selección: guarda combinaciones y las manda juntas por WhatsApp ----
  const KEY = 'deco.favs';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
  const same = (a, b) => a.m === b.m && (a.mat || '') === (b.mat || '') && (a.col || '') === (b.col || '');
  F.favs = {
    list: read,
    has: (it) => read().some((x) => same(x, it)),
    toggle(it) { let l = read(); l = l.some((x) => same(x, it)) ? l.filter((x) => !same(x, it)) : l.concat([it]); localStorage.setItem(KEY, JSON.stringify(l)); F.renderFavs(); },
    clear() { localStorage.setItem(KEY, '[]'); F.renderFavs(); }
  };
  const label = (it) => { const D = window.DECO, m = D.byId(it.m); const mt = it.mat ? D.materiales.find((x) => x.id === it.mat).n : null; return m.name + (mt ? ' · ' + mt : '') + (it.col && m.fotos ? ' · ' + it.col : ''); };
  F.heart = (it, text) => `<button type="button" class="f-heart" data-fav='${JSON.stringify(it)}' aria-pressed="${F.favs.has(it)}" aria-label="Guardar en Mi selección"><span aria-hidden="true">${'\u2665'}</span>${text ? '<em>' + text + '</em>' : ''}</button>`;
  F.renderFavs = function () {
    const D = window.DECO, l = read();
    document.querySelectorAll('[data-favcount]').forEach((n) => { n.textContent = l.length; n.hidden = !l.length; });
    document.querySelectorAll('.f-heart').forEach((b) => b.setAttribute('aria-pressed', F.favs.has(JSON.parse(b.dataset.fav))));
    const box = document.getElementById('favList'); if (!box) return;
    box.innerHTML = l.length ? l.map((it, i) => `<li data-open="${i}" title="Ver en el armador"><img src="${D.foto(it.mat, it.col, it.m)}" alt=""><span>${label(it)}</span><button type="button" data-rm="${i}" aria-label="Quitar">\u00d7</button></li>`).join('') : '<li class="empty">Guardá combinaciones con el corazón y mandalas todas juntas por WhatsApp.</li>';
    const go = document.getElementById('favGo');
    go.hidden = !l.length;
    go.href = D.waLink('Hola Deco Sillones! Me interesan estas opciones:\n' + l.map((it) => '\u2022 ' + label(it)).join('\n') + '\n\u00bfMe pasan precio y plazo? Gracias!');
  };
  F.initFavs = function () {
    const D = window.DECO;
    const hdr = document.querySelector('.hdr .wrap'); if (!hdr) return;
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'f-favbtn'; btn.innerHTML = '<span aria-hidden="true">\u2665</span> Mi selección <b data-favcount hidden>0</b>';
    hdr.insertBefore(btn, hdr.querySelector('.btn'));
    const dr = document.createElement('aside'); dr.className = 'f-drawer'; dr.setAttribute('aria-label', 'Mi selección');
    dr.innerHTML = `<div class="f-dr-h"><h3>Mi selección</h3><button type="button" data-close aria-label="Cerrar">\u00d7</button></div><ul id="favList"></ul><div class="f-dr-f"><a class="btn btn-wa" id="favGo" target="_blank" rel="noopener">${D.waIcon}Enviar por WhatsApp</a><button type="button" class="f-clear" data-clear>Vaciar</button></div>`;
    const bk = document.createElement('div'); bk.className = 'f-back';
    document.body.append(bk, dr);
    const open = (v) => { dr.classList.toggle('on', v); bk.classList.toggle('on', v); };
    btn.addEventListener('click', () => open(true)); bk.addEventListener('click', () => open(false));
    dr.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) open(false); if (e.target.closest('[data-clear]')) F.favs.clear(); const op = e.target.closest('[data-open]'); if (op && !e.target.closest('[data-rm]')) { const it = read()[+op.dataset.open]; if (F.load) { F.load(it); open(false); } else location.href = 'modelo.html?m=' + it.m + (it.mat ? '&mat=' + it.mat : '') + (it.col ? '&col=' + encodeURIComponent(it.col) : ''); return; }
      const r = e.target.closest('[data-rm]'); if (r) { const l = read(); l.splice(+r.dataset.rm, 1); localStorage.setItem(KEY, JSON.stringify(l)); F.renderFavs(); } });
    document.addEventListener('click', (e) => { const h = e.target.closest('.f-heart'); if (!h) return; F.favs.toggle(JSON.parse(h.dataset.fav)); const b = h.querySelector('span'); if (b) { b.classList.remove('beat'); void b.offsetWidth; b.classList.add('beat'); } });
    F.renderFavs();
  };

  // helper: precarga imágenes
  F.preload = (urls) => urls.forEach((u) => { const i = new Image(); i.src = u; });

  // crossfade entre dos <img> apilados
  F.swap = function (card, url) {
    const imgs = card.querySelectorAll('img');
    const cur = [...imgs].find((i) => !i.classList.contains('off')) || imgs[0];
    const nxt = [...imgs].find((i) => i !== cur);
    if (cur.src.endsWith(url.split('/').pop())) return;
    nxt.onload = () => { nxt.classList.remove('off'); cur.classList.add('off'); };
    nxt.src = url;
    if (nxt.complete && nxt.naturalWidth) { nxt.classList.remove('off'); cur.classList.add('off'); }
  };

  // lightbox simple
  F.lightbox = function () {
    const lb = document.createElement('div'); lb.className = 'f-lb';
    lb.innerHTML = '<div><img alt=""><p></p></div>';
    document.body.append(lb);
    lb.addEventListener('click', () => lb.classList.remove('on'));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('on'); });
    return (url, label) => { lb.querySelector('img').src = url; lb.querySelector('img').alt = label; lb.querySelector('p').textContent = label; lb.classList.add('on'); };
  };
})();
