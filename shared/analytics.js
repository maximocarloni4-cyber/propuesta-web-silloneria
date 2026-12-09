/* Estadísticas del sitio (solo Full).
   Para activarlo en el sitio real, poner el ID de Google Analytics 4 en GA_ID (formato G-XXXXXXX).
   Mientras esté vacío no se carga nada ni se envía ningún dato. */
(function () {
  const GA_ID = '';
  const events = [];
  window.track = function (name, params) {
    events.push([name, params || {}]);
    if (window.gtag) window.gtag('event', name, params || {});
  };
  if (GA_ID) {
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }
  // Conversiones: cada clic a WhatsApp, con el texto del pedido resumido
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href*="wa.me"]');
    if (a) {
      const t = decodeURIComponent((a.href.split('text=')[1] || '')).slice(0, 90);
      window.track('pedido_whatsapp', { pagina: location.pathname.split('/').pop() || 'index.html', resumen: t });
    }
    const h = e.target.closest('.f-heart'); if (h) window.track('guardar_seleccion', { item: h.dataset.fav });
  }, true);
  // Profundidad de lectura
  let max = 0;
  addEventListener('scroll', function () {
    const h = document.documentElement, p = Math.round(100 * h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) / 25) * 25;
    if (p > max) { max = p; window.track('scroll', { porcentaje: p }); }
  }, { passive: true });
})();
