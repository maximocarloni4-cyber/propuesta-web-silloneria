/* Deco Sillones — datos y componentes compartidos */
(function () {
  const BASE = document.currentScript.src.replace(/shared\/app\.js.*$/, '');

  const D = (window.DECO = {
    // TODO: reemplazar por el WhatsApp real (formato 549 + característica + número)
    wa: '5493410000000',
    ig: 'https://www.instagram.com/decosillones_/',
    tiktok: 'https://www.tiktok.com/@decosillones1',
    maps: 'https://maps.app.goo.gl/nrvn7W4eiM5Wa86t8',
    catalogo: 'https://walink.co/9e78bd',
    address: 'Sarmiento 2999, Zavalla, Santa Fe',
    // Imágenes de frente, recortadas al borde: se escalan por centímetro en el armador
    models: [
      { id: 'chaise', blend: 'color', name: 'Esquinero con chaise', img: 'esquinero-chaise.webp', fotos: {"boucle": {"Azul": "chaise-boucle-azul.webp", "Blanco": "chaise-boucle-blanco.webp", "Marrón": "chaise-boucle-marron.webp", "Negro": "chaise-boucle-negro.webp"}, "chenille": {"Azul": "chaise-chenille-azul.webp", "Blanco": "chaise-chenille-blanco.webp", "Marrón": "chaise-chenille-marron.webp", "Negro": "chaise-chenille-negro.webp"}, "ecocuero": {"Azul": "chaise-ecocuero-azul.webp", "Blanco": "chaise-ecocuero-blanco.webp", "Marrón": "chaise-ecocuero-marron.webp", "Negro": "chaise-ecocuero-negro.webp"}, "lino": {"Azul": "chaise-lino-azul.webp", "Blanco": "chaise-lino-blanco.webp", "Marrón": "chaise-lino-marron.webp", "Negro": "chaise-lino-negro.webp"}, "original": {"Blanco": "chaise-original-blanco.webp", "Marrón": "chaise-original-marron.webp", "Negro": "chaise-original-negro.webp", "Azul": "esquinero-chaise.webp"}, "pana": {"Azul": "chaise-pana-azul.webp", "Blanco": "chaise-pana-blanco.webp", "Marrón": "chaise-pana-marron.webp", "Negro": "chaise-pana-negro.webp"}, "terciopelo": {"Azul": "chaise-terciopelo-azul.webp", "Blanco": "chaise-terciopelo-blanco.webp", "Marrón": "chaise-terciopelo-marron.webp", "Negro": "chaise-terciopelo-negro.webp"}}, w: [250, 400, 320], d: [90, 110, 95],
        desc: 'Con chaise larga, por ejemplo 2,00 x 3,50 m.', long: 'Esquinero con chaise a medida. Elegís el lado, el ancho y el fondo, y lo fabricamos para tu espacio.' },
      { id: 'sillon', blend: 'multiply', name: 'Sillón de un cuerpo', img: 'sillon-1-cuerpo.webp', w: [70, 110, 90], d: [80, 100, 88],
        desc: 'Compacto, para rincones de lectura y espacios chicos.', long: 'Sillón de un cuerpo, cómodo y compacto. Lo hacemos al ancho que entre en tu rincón.' },
      { id: 'dos', blend: 'color', name: 'Sofá de 2 cuerpos', img: 'sofa-2-cuerpos.webp', w: [130, 200, 150], d: [75, 95, 85],
        desc: 'El clásico de dos cuerpos, al ancho de tu pared.', long: 'Sofá de dos cuerpos con el ancho y el fondo que le sirven a tu espacio.' },
      { id: 'puff', blend: 'multiply', name: 'Sofá con puff', img: 'sofa-con-puff.webp', w: [170, 260, 200], d: [85, 105, 92],
        desc: 'Con puff para estirar las piernas y armar tu rincón.', long: 'Sofá con puff a medida, para livings donde querés más lugar para descansar sin ocupar de más.' },
      { id: 'clasico', blend: 'multiply', name: 'Esquinero clásico', img: 'esquinero-clasico.webp', w: [250, 400, 330], d: [90, 110, 95],
        desc: 'Esquinero capitoné, del tamaño de tu living.', long: 'Esquinero fabricado según el plano de tu living. Nos pasás las medidas de la pared y lo diseñamos para que entre justo.' },
    ],
    // Materiales de ejemplo (el taller define los reales). Cada uno se puede pedir en cualquier color.
    materiales: [
      { id: 'lino', desc: 'Fresco y de aspecto natural. Liso, con un tejido fino y prolijo.', n: 'Lino', tex: 'lino', size: 110, mode: 'soft-light', op: 1, k: 'Tejido plano, aspecto natural' },
      { id: 'pana', desc: 'Acanalada y suave al tacto. Un clásico que abriga.', n: 'Pana', tex: 'pana', size: 90, mode: 'soft-light', op: 1, k: 'Acanalada, suave' },
      { id: 'chenille', desc: 'Felpa corta y densa, muy resistente. La que se usa en los rascadores de gatos.', n: 'Chenille', tex: 'chenille', size: 90, mode: 'soft-light', op: 1, k: 'Felpa corta, tipo rascador' },
      { id: 'boucle', desc: 'Rulos gruesos y mucha textura. Un look cálido y moderno.', n: 'Bouclé', tex: 'boucle', size: 120, mode: 'soft-light', op: 1, k: 'Rulos, muy texturada' },
      { id: 'terciopelo', desc: 'Pelo fino y brillo suave. Elegante y muy agradable.', n: 'Terciopelo', tex: 'terciopelo', size: 160, mode: 'soft-light', op: .8, k: 'Pelo fino y brillo suave' },
      { id: 'ecocuero', desc: 'Aspecto de cuero y fácil de limpiar. Ideal si hay chicos o mascotas.', n: 'Ecocuero', tex: 'ecocuero', size: 128, mode: 'soft-light', op: .9, k: 'Grano de cuero, liso al tacto' },
    ],
    colores: [
      { n: 'Blanco', c: '#F6F3EC' }, { n: 'Beige', c: '#C9B79C' }, { n: 'Gris claro', c: '#A9ABAD' },
      { n: 'Gris oscuro', c: '#4B4E52' }, { n: 'Negro', c: '#1E1E20' }, { n: 'Marrón', c: '#6B4430' },
      { n: 'Terracota', c: '#B5654A' }, { n: 'Azul', c: '#3E5A82' }, { n: 'Verde', c: '#4F6B4A' }, { n: 'Bordó', c: '#6E2A33' },
    ],

  });

  const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2A9.9 9.9 0 0 0 3.6 17.07L2 22l5.06-1.57A9.93 9.93 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.34-2 1.4-.52.06-1.17.09-1.9-.12a17 17 0 0 1-4.8-2.95 9.9 9.9 0 0 1-2.2-3.4c-.3-1.1.08-2 .5-2.4.2-.2.4-.3.6-.3h.45c.15 0 .35-.05.55.42l.77 1.9c.07.15.1.3 0 .5l-.3.45-.4.45c-.12.15-.25.3-.1.6a8.6 8.6 0 0 0 4.1 3.5c.3.13.5.1.65-.08l.9-1.1c.2-.27.4-.22.65-.13l1.8.85c.27.13.45.2.5.32.07.1.07.65-.18 1.35Z"/></svg>';

  function waLink(text) {
    return 'https://wa.me/' + D.wa + '?text=' + encodeURIComponent(text);
  }
  D.waLink = waLink;
  D.waIcon = WA_ICON;
  D.byId = (id) => D.models.find((m) => m.id === id) || D.models[0];
  D.photo = (m) => BASE + 'assets/' + m.img;

  D.foto = (mat, col, id) => { const m = D.byId(id || 'chaise'); const f = m.fotos && m.fotos[mat || 'original'] && m.fotos[mat || 'original'][col || 'Azul']; return BASE + 'assets/' + (f || m.img); };
  D.mask = (m) => D.photo(m).replace(/\.jpg$/, '.mask.png');

  /* Escena: el sofá de frente. La imagen NO está a escala; el color se aproxima
     teñiendo solo la silueta del sofá (la luz y la sombra de la foto se conservan). */
  D.stage = function (m, col, mat) {
    const set = m.fotos && m.fotos[mat || 'original'];
    const f = set && col && set[col];
    const src = f ? BASE + 'assets/' + f : D.photo(m);
    return `<div class="stage"><div class="stage-sofa"><img src="${src}" alt="${m.name}${f ? ' en color ' + col.toLowerCase() : ''}, imagen de referencia"></div></div>`;
  };

  D.quote = function (st) {
    const m = D.byId(st.model);
        let msg = `Hola Deco Sillones! Quiero pedir presupuesto:\n• Modelo: ${m.name}\n• Medidas: ${st.w} cm de ancho x ${st.d} cm de fondo\n• Material: ${st.mat ? D.materiales.find((x) => x.id === st.mat).n : 'el de la imagen de referencia'}${st.mat && st.col ? '\n• Color: ' + st.col : ''}`;
    if (st.city) msg += `\n• Ciudad: ${st.city}`;
    msg += `\n• Entrega: ${st.delivery === 'retiro' ? 'retiro en showroom' : 'envío a domicilio'}\n¿Me pasan precio y plazo? Gracias!`;
    return msg;
  };


  // Pagos, envíos y garantía. Lo marcado con <mark class="tbd"> es un dato que tiene que confirmar el dueño.
  const TBD = (t) => `<mark class="tbd" title="Dato a confirmar con Deco Sillones">${t}</mark>`;
  D.infoHTML = `<div class="pinfo">
    <div><h3>Formas de pago</h3><p>Seña para empezar la fabricación y saldo al entregar. Medios: ${TBD('transferencia, efectivo y tarjetas')}. Cuotas: ${TBD('según promoción vigente')}.</p></div>
    <div><h3>Envíos</h3><p>A todo el país. Costo según la zona: ${TBD('tabla de costos por zona')}. En Zavalla y alrededores: ${TBD('sin cargo / costo')}.</p></div>
    <div><h3>Fabricación</h3><p>Cada sofá se hace a pedido en nuestro taller. Plazo de fabricación: ${TBD('X a Y días hábiles')}.</p></div>
    <div><h3>Garantía</h3><p>Garantía de estructura: ${TBD('X años')}. Tapizado: ${TBD('X meses')}. Tenés derecho de arrepentimiento en compras a distancia según la ley de Defensa del Consumidor.</p></div>
  </div>`;
  D.mountInfo = function () { document.querySelectorAll('[data-info]').forEach((n) => { n.innerHTML = D.infoHTML; }); };

  D.hoursHTML = `<dl class="spec" style="margin:0"><dt>Lunes</dt><dd>17:00 a 20:15</dd><dt>Martes a sábado</dt><dd>9:30 a 12:15 y 17:00 a 20:15</dd></dl>`;

  function enhance() {
    const sr = document.querySelector('.showroom');
    if (sr) {
      const p = [...sr.querySelectorAll('.info p')].pop();
      if (p) p.outerHTML = D.hoursHTML;
    }
  }


  /* Visor de pantalla completa: cualquier foto del sitio se abre al tocarla */
  D.viewer = function () {
    if (document.querySelector('.zv')) return;
    const v = document.createElement('div'); v.className = 'zv'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Foto en pantalla completa');
    v.innerHTML = '<button type="button" class="zv-x" aria-label="Cerrar">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(v);
    const im = v.querySelector('img'), cap = v.querySelector('figcaption');
    let last = null;
    const close = () => { v.classList.remove('on'); document.documentElement.style.overflow = ''; if (last) last.focus && last.focus(); };
    v.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && v.classList.contains('on')) close(); });
    D.zoom = (src, alt) => { last = document.activeElement; im.src = src; im.alt = alt || ''; cap.textContent = alt || ''; v.classList.add('on'); document.documentElement.style.overflow = 'hidden'; v.querySelector('.zv-x').focus(); };
    document.addEventListener('click', (e) => {
      let t = e.target.closest('main img, .f-drawer img'); if (!t || t.closest('button, a, .f-drawer, .zv, .logo')) return;
      // si hay fotos superpuestas (fundidos), usar la que se ve
      const sib = [...t.parentNode.querySelectorAll(':scope > img')];
      if (sib.length > 1) { const ok = sib.filter((x) => x.getAttribute('src')); t = ok.filter((x) => !x.classList.contains('off')).sort((a, b) => (+getComputedStyle(b).opacity) - (+getComputedStyle(a).opacity))[0] || ok[0] || t; }
      if (!t.currentSrc && !t.src) return;
      e.preventDefault(); last = document.activeElement;
      im.src = t.currentSrc || t.src; im.alt = t.alt || '';
      cap.textContent = (t.alt || '').replace(/, imagen de referencia$/, '');
      v.classList.add('on'); document.documentElement.style.overflow = 'hidden';
      v.querySelector('.zv-x').focus();
    });
  };

  /* header / footer */
  D.chrome = function (nav, current, opts) {
    opts = opts || {};
    if (opts.full) document.body.classList.add('full');
    if (opts.simple) document.body.classList.add('simple');
    const links = nav.map((l) => `<a href="${l[1]}"${l[0] === current ? ' aria-current="page"' : ''}>${l[0]}</a>`).join('');
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.append(m);
    document.getElementById('hdr').outerHTML = `<div class="draft">Propuesta de diseño en borrador. No es el sitio oficial de Deco Sillones.</div><header class="hdr"><div class="wrap">
      <a class="logo" href="${nav[0][1]}" aria-label="Deco Sillones, inicio"><span class="logo-mark" aria-hidden="true">Deco</span><span class="logo-txt"><b>Deco Sillones</b><span>Zavalla, Santa Fe</span></span></a>
      ${opts.simple ? '' : `<nav class="nav" aria-label="Principal">${links}</nav>`}
      <a class="btn btn-wa" href="${waLink('Hola Deco Sillones! Quiero consultar por un sofá.')}" target="_blank" rel="noopener">${WA_ICON}Escribinos</a>
      <button type="button" class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button>
    </div>
    <nav class="mnav" id="mnav" aria-label="Menú">${links}<a class="mnav-wa" href="${waLink('Hola Deco Sillones! Quiero consultar por un sofá.')}" target="_blank" rel="noopener">${WA_ICON}Escribinos por WhatsApp</a></nav></header>`;
    D.viewer();
    const hdr = document.querySelector('.hdr'), bg = hdr.querySelector('.burger');
    const setMenu = (v) => { hdr.classList.toggle('menu-open', v); bg.setAttribute('aria-expanded', v); bg.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú'); };
    bg.addEventListener('click', () => setMenu(!hdr.classList.contains('menu-open')));
    hdr.querySelector('.mnav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    document.getElementById('ftr').outerHTML = `<footer class="ftr"><div class="wrap">
      <div><b style="font-family:var(--serif);font-weight:400;font-size:1.5rem">Deco Sillones</b><p class="muted" style="margin-top:6px">Sofás a medida, fabricados en Zavalla.<br>Envíos a todo el país.</p></div>
      <ul><li><b>Showroom</b></li><li>${D.address}</li><li><a href="${D.maps}" target="_blank" rel="noopener">Cómo llegar</a></li></ul>
      <ul><li><b>Seguinos</b></li><li><a href="${D.ig}" target="_blank" rel="noopener">Instagram @decosillones_</a></li><li><a href="${D.tiktok}" target="_blank" rel="noopener">TikTok @decosillones1</a></li><li><a href="${D.catalogo}" target="_blank" rel="noopener">Catálogo por WhatsApp</a></li></ul>
    </div></footer>
    ${opts.simple ? '' : `<a class="fab" href="${waLink('Hola Deco Sillones! Quiero consultar por un sofá.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${WA_ICON}<span>Pedir presupuesto</span></a>`}`;
    enhance();
  };

  /* figura del héroe */
  D.heroFig = function (id, caption) {
    const m = D.byId(id);
    return D.stage(m, null) + `<figcaption>${caption}</figcaption>`;
  };

  /* tarjetas de modelos. mode: 'wa' | 'cfg' | 'page' */
  D.renderModels = function (el, mode, opts) {
    opts = opts || {};
    el.innerHTML = D.models.map((m) => {
      const def = { model: m.id, w: m.w[2], d: m.d[2], mat: null, col: null, delivery: 'envio', city: '' };
      let acts = '';
      if (mode === 'wa') acts = `<a class="btn btn-wa" href="${waLink(D.quote(def))}" target="_blank" rel="noopener">${WA_ICON}Pedir presupuesto</a>`;
      if (mode === 'arm') acts = `<a class="btn btn-ghost" href="armador.html?m=${m.id}">Armarlo a mi medida</a><a class="btn btn-wa" href="${waLink(D.quote(def))}" target="_blank" rel="noopener">${WA_ICON}Consultar</a>`;
      if (mode === 'cfg') acts = `<a class="btn btn-ghost" href="#armador" data-pick="${m.id}">Armarlo a mi medida</a>`;
      if (mode === 'page') acts = `<a class="btn btn-ghost" href="modelo.html?m=${m.id}">Ver y armar</a><a class="btn btn-wa" href="${waLink(D.quote(def))}" target="_blank" rel="noopener">${WA_ICON}Consultar</a>`;
      const title = mode === 'page' ? `<a href="modelo.html?m=${m.id}">${m.name}</a>` : m.name;
      return `<article class="model">
        <div class="ph cut"><img src="${D.photo(m)}" alt="${m.name}" loading="lazy"></div>
        <h3>${title}</h3><p>${m.desc}</p>
        <p class="meta">Ancho desde ${m.w[0]} hasta ${m.w[1]} cm · A medida</p>
        <div class="acts">${acts}</div></article>`;
    }).join('');
    if (mode === 'cfg' && opts.onPick) {
      el.querySelectorAll('[data-pick]').forEach((a) => a.addEventListener('click', () => opts.onPick(a.dataset.pick)));
    }
  };

  /* armador */
  D.mountConfigurator = function (root, opts) {
    opts = opts || {};
    const st = { model: opts.model || D.models[0].id, mat: opts.mat || null, col: opts.col || null, city: '', delivery: 'envio' };
    const m0 = D.byId(st.model); const cl = (v, r) => (v >= r[0] && v <= r[1]) ? v : r[2]; st.w = cl(+opts.w, m0.w); st.d = cl(+opts.d, m0.d);
    root.innerHTML = `<div class="cfg">
      <div class="cfg-view"><div data-stage></div><p class="cfg-cap" aria-live="polite" data-cap></p><p class="cfg-ref">Imagen de referencia, no está a escala: el ancho y el fondo que elegís se fabrican a pedido. La imagen es solo de referencia: el material y el color que elegís se anotan en el pedido; la elección final la hacés con el taller.</p></div>
      <form class="cfg-form" onsubmit="return false">
        ${opts.fixedModel || D.models.length < 2 ? '' : '<fieldset><legend>Modelo</legend><div class="chips" data-models></div></fieldset>'}
        <div class="rng"><div class="row"><label for="cfg-w" class="lbl">Ancho</label><output data-wo></output></div><input id="cfg-w" type="range" step="5"><small><span data-wmin></span><span data-wmax></span></small></div>
        <div class="rng"><div class="row"><label for="cfg-d" class="lbl">Fondo</label><output data-do></output></div><input id="cfg-d" type="range" step="1"><small><span data-dmin></span><span data-dmax></span></small></div>
        <fieldset><legend>Material</legend><div class="chips" data-mat></div></fieldset>
        <fieldset><legend>Color</legend><div class="sw" data-sw></div><span class="sw-name" data-swn></span></fieldset>
        <div><label for="cfg-city" class="lbl" style="display:block;margin-bottom:8px">¿En qué ciudad estás?</label><input id="cfg-city" type="text" placeholder="Ej: Zavalla, Rosario, Córdoba" autocomplete="address-level2"></div>
        <fieldset><legend>Entrega</legend><div class="chips" data-del>
          <button type="button" class="chip" data-v="envio" aria-pressed="true">Envío a domicilio</button>
          <button type="button" class="chip" data-v="retiro" aria-pressed="false">Retiro en showroom</button></div></fieldset>
        <div><a class="btn btn-wa" data-send target="_blank" rel="noopener" style="width:100%;justify-content:center">${WA_ICON}Pedir presupuesto por WhatsApp</a>
        <p class="cfg-note" style="margin-top:10px">Se abre WhatsApp con tu pedido ya escrito. Materiales y colores de ejemplo.</p></div>
      </form></div>`;
    const $ = (s) => root.querySelector(s);
    const w = $('#cfg-w'), d = $('#cfg-d');
    let shownImg = '';
    function sync() {
      const m = D.byId(st.model);
      w.min = m.w[0]; w.max = m.w[1]; d.min = m.d[0]; d.max = m.d[1];
      st.w = Math.min(Math.max(st.w, m.w[0]), m.w[1]); st.d = Math.min(Math.max(st.d, m.d[0]), m.d[1]);
      w.value = st.w; d.value = st.d;
      $('[data-wmin]').textContent = m.w[0] + ' cm'; $('[data-wmax]').textContent = m.w[1] + ' cm';
      $('[data-dmin]').textContent = m.d[0] + ' cm'; $('[data-dmax]').textContent = m.d[1] + ' cm';
      w.setAttribute('aria-valuetext', st.w + ' centímetros'); d.setAttribute('aria-valuetext', st.d + ' centímetros');
      $('[data-wo]').textContent = st.w + ' cm'; $('[data-do]').textContent = st.d + ' cm';
      if (m.fotos && !m.fotos.original[st.col]) st.col = 'Azul';
      const key = m.id + '|' + st.col + '|' + st.mat;
      if (shownImg !== key) { $('[data-stage]').innerHTML = D.stage(m, st.col, st.mat); shownImg = key; }
      $('[data-cap]').innerHTML = `<b>${m.name}</b> · ${st.w} x ${st.d} cm`;
      const swk = m.id;
      if ($('[data-sw]').dataset.for !== swk) { $('[data-sw]').dataset.for = swk; $('[data-sw]').innerHTML = (m.fotos ? [] : [{ n: '', c: '' }]).concat(D.colores.filter((c) => !m.fotos || m.fotos.original[c.n])).map((c) => `<button type="button" data-t="${c.n}" class="${c.c ? '' : 'sw-orig'}" style="${c.c ? 'background:' + c.c : ''}" aria-label="${c.n || 'Original'}" title="${c.n || 'Original'}" aria-pressed="false"></button>`).join(''); }
      $('[data-swn]').textContent = st.col || 'Original';
      
      $('[data-send]').href = waLink(D.quote(st));
      const mb = root.querySelector('[data-models]');
      if (mb) mb.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === st.model));
      root.querySelectorAll('[data-sw] button').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.t || null) === st.col));
      root.querySelectorAll('[data-mat] button').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.m || '') === (st.mat || '')));
      root.querySelectorAll('[data-del] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === st.delivery));
      if (opts.onChange) opts.onChange(st);
    }
    const mb = root.querySelector('[data-models]');
    if (mb) {
      mb.innerHTML = D.models.map((m) => `<button type="button" class="chip" data-id="${m.id}" aria-pressed="false">${m.name}</button>`).join('');
      mb.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.model = b.dataset.id; const m = D.byId(st.model); st.w = m.w[2]; st.d = m.d[2]; sync(); if (opts.onModel) opts.onModel(st.model); } });
    }
    $('[data-mat]').innerHTML = '<button type="button" class="chip" data-m="">Original</button>' + D.materiales.map((x) => `<button type="button" class="chip" data-m="${x.id}" title="${x.k}">${x.n}</button>`).join('');
    $('[data-mat]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.mat = b.dataset.m || null; sync(); } });
    $('[data-sw]').dataset.for = '';
    $('[data-sw]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.col = b.dataset.t || null; sync(); } });
    $('[data-del]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.delivery = b.dataset.v; sync(); } });
    w.addEventListener('input', () => { st.w = +w.value; sync(); });
    d.addEventListener('input', () => { st.d = +d.value; sync(); });
    $('#cfg-city').addEventListener('input', (e) => { st.city = e.target.value.trim(); sync(); });
    sync();
    return { state: st, setSel(mat, col) { st.mat = mat || null; if (col) st.col = col; sync(); }, setModel(id) { st.model = id; const m = D.byId(id); st.w = m.w[2]; st.d = m.d[2]; sync(); } };
  };
})();
