/* FULL: animaciones y comportamientos de la propuesta completa */
(function () {
  'use strict';
  const F = (window.FULL = {});
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  F.init = function () {
    requestAnimationFrame(() => document.body.classList.add('ready'));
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
