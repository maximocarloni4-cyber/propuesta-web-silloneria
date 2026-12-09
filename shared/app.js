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
      { id: 'sillon', name: 'Sillón de un cuerpo', img: 'sillon-1-cuerpo.jpg', w: [70, 110, 90], d: [80, 100, 88],
        desc: 'Compacto, para rincones de lectura y espacios chicos.', long: 'Sillón de un cuerpo, cómodo y compacto. Lo hacemos al ancho que entre en tu rincón.' },
      { id: 'dos', name: 'Sofá de 2 cuerpos', img: 'sofa-2-cuerpos.jpg', w: [130, 200, 150], d: [75, 95, 85],
        desc: 'El clásico de dos cuerpos, al ancho de tu pared.', long: 'Sofá de dos cuerpos con el ancho y el fondo que le sirven a tu espacio.' },
      { id: 'puff', name: 'Sofá con puff', img: 'sofa-con-puff.jpg', w: [170, 260, 200], d: [85, 105, 92],
        desc: 'Con puff para estirar las piernas y armar tu rincón.', long: 'Sofá con puff a medida, para livings donde querés más lugar para descansar sin ocupar de más.' },
      { id: 'clasico', name: 'Esquinero clásico', img: 'esquinero-clasico.jpg', w: [250, 400, 330], d: [90, 110, 95],
        desc: 'Esquinero capitoné, del tamaño de tu living.', long: 'Esquinero fabricado según el plano de tu living. Nos pasás las medidas de la pared y lo diseñamos para que entre justo.' },
      { id: 'chaise', name: 'Esquinero con chaise', img: 'esquinero-chaise.jpg', w: [250, 400, 320], d: [90, 110, 95],
        desc: 'Con chaise larga, por ejemplo 2,00 x 3,50 m.', long: 'Esquinero con chaise a medida. Elegís el lado, el ancho y el fondo, y lo fabricamos para tu espacio.' },
    ],
    telas: [
      { n: 'Arena', c: '#BFAE96' },
      { n: 'Grafito', c: '#4A4F55' },
      { n: 'Azul pana', c: '#3E4F66' },
      { n: 'Hueso', c: '#E2DDD0' },
      { n: 'Musgo', c: '#5C6B4F' },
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
  const STAGE_CM = 450; // la escena representa 450 cm de ancho: el sofá se dibuja a escala real

  /* Cota de plano bajo el sofá: motivo de la marca (medida a pedido) */
  D.cotaBar = function (label) {
    return `<div class="cotabar" role="img" aria-label="Ancho ${label}"><i></i><span class="cota-t">${label}</span><i></i></div>`;
  };

  /* Escena: el sofá de frente, escalado a su ancho real en cm, con su cota */
  D.stage = function (m, w) {
    const pct = Math.min(100, (w / STAGE_CM) * 100).toFixed(2);
    return `<div class="stage"><div class="stage-row"><div class="stage-sofa" style="width:${pct}%"><img src="${D.photo(m)}" alt="${m.name} de frente, ${w} centímetros de ancho"></div></div>
      <div class="stage-cota" style="width:${pct}%">${D.cotaBar(w + ' cm')}</div></div>`;
  };

  D.quote = function (st) {
    const m = D.byId(st.model);
    const t = D.telas.find((x) => x.c === st.color) || D.telas[0];
    let msg = `Hola Deco Sillones! Quiero pedir presupuesto:\n• Modelo: ${m.name}\n• Medidas: ${st.w} cm de ancho x ${st.d} cm de fondo\n• Color de referencia: ${t.n}`;
    if (st.city) msg += `\n• Ciudad: ${st.city}`;
    msg += `\n• Entrega: ${st.delivery === 'retiro' ? 'retiro en showroom' : 'envío a domicilio'}\n¿Me pasan precio y plazo? Gracias!`;
    return msg;
  };

  D.hoursHTML = `<dl class="spec" style="margin:0"><dt>Lunes</dt><dd>17:00 a 20:15</dd><dt>Martes a sábado</dt><dd>9:30 a 12:15 y 17:00 a 20:15</dd></dl>`;

  function enhance() {
    const sr = document.querySelector('.showroom');
    if (sr) {
      const p = [...sr.querySelectorAll('.info p')].pop();
      if (p) p.outerHTML = D.hoursHTML;
    }
  }

  /* header / footer */
  D.chrome = function (nav, current) {
    const links = nav.map((l) => `<a href="${l[1]}"${l[0] === current ? ' aria-current="page"' : ''}>${l[0]}</a>`).join('');
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.append(m);
    document.getElementById('hdr').outerHTML = `<div class="draft">Propuesta de diseño en borrador. No es el sitio oficial de Deco Sillones.</div><header class="hdr"><div class="wrap">
      <a class="logo" href="${nav[0][1]}" aria-label="Deco Sillones, inicio"><span class="logo-mark" aria-hidden="true">Deco</span><span class="logo-txt"><b>Deco Sillones</b><span>Zavalla, Santa Fe</span></span></a>
      <nav class="nav" aria-label="Principal">${links}</nav>
      <a class="btn btn-wa" href="${waLink('Hola Deco Sillones! Quiero consultar por un sofá.')}" target="_blank" rel="noopener">${WA_ICON}Escribinos</a>
    </div></header>`;
    document.getElementById('ftr').outerHTML = `<footer class="ftr"><div class="wrap">
      <div><b style="font-family:var(--serif);font-weight:400;font-size:1.5rem">Deco Sillones</b><p class="muted" style="margin-top:6px">Sofás a medida, fabricados en Zavalla.<br>Envíos a todo el país.</p></div>
      <ul><li><b>Showroom</b></li><li>${D.address}</li><li><a href="${D.maps}" target="_blank" rel="noopener">Cómo llegar</a></li></ul>
      <ul><li><b>Seguinos</b></li><li><a href="${D.ig}" target="_blank" rel="noopener">Instagram @decosillones_</a></li><li><a href="${D.tiktok}" target="_blank" rel="noopener">TikTok @decosillones1</a></li><li><a href="${D.catalogo}" target="_blank" rel="noopener">Catálogo por WhatsApp</a></li></ul>
    </div></footer>
    <a class="fab" href="${waLink('Hola Deco Sillones! Quiero consultar por un sofá.')}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${WA_ICON}<span>Pedir presupuesto</span></a>`;
    enhance();
  };

  /* figura del héroe: sofá a escala con cota */
  D.heroFig = function (id, caption) {
    const m = D.byId(id);
    return D.stage(m, m.w[2]) + `<figcaption>${caption}</figcaption>`;
  };

  /* tarjetas de modelos. mode: 'wa' | 'cfg' | 'page' */
  D.renderModels = function (el, mode, opts) {
    opts = opts || {};
    el.innerHTML = D.models.map((m) => {
      const def = { model: m.id, w: m.w[2], d: m.d[2], color: D.telas[0].c, delivery: 'envio', city: '' };
      let acts = '';
      if (mode === 'wa') acts = `<a class="btn btn-wa" href="${waLink(D.quote(def))}" target="_blank" rel="noopener">${WA_ICON}Pedir presupuesto</a>`;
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
    const st = { model: opts.model || D.models[0].id, color: D.telas[0].c, city: '', delivery: 'envio' };
    const m0 = D.byId(st.model); st.w = m0.w[2]; st.d = m0.d[2];
    root.innerHTML = `<div class="cfg">
      <div class="cfg-view"><div data-stage></div><p class="cfg-cap" aria-live="polite" data-cap></p><p class="cfg-ref">Imagen de referencia, dibujada a escala según el ancho que elegís. El fondo y la tela se definen con el taller.</p></div>
      <form class="cfg-form" onsubmit="return false">
        ${opts.fixedModel ? '' : '<fieldset><legend>Modelo</legend><div class="chips" data-models></div></fieldset>'}
        <div class="rng"><div class="row"><label for="cfg-w" class="lbl">Ancho</label><output data-wo></output></div><input id="cfg-w" type="range" step="5"><small><span data-wmin></span><span data-wmax></span></small></div>
        <div class="rng"><div class="row"><label for="cfg-d" class="lbl">Fondo</label><output data-do></output></div><input id="cfg-d" type="range" step="1"><small><span data-dmin></span><span data-dmax></span></small></div>
        <fieldset><legend>Color de referencia</legend><div class="sw" data-sw></div><span class="sw-name" data-swn></span></fieldset>
        <div><label for="cfg-city" class="lbl" style="display:block;margin-bottom:8px">¿En qué ciudad estás?</label><input id="cfg-city" type="text" placeholder="Ej: Zavalla, Rosario, Córdoba" autocomplete="address-level2"></div>
        <fieldset><legend>Entrega</legend><div class="chips" data-del>
          <button type="button" class="chip" data-v="envio" aria-pressed="true">Envío a domicilio</button>
          <button type="button" class="chip" data-v="retiro" aria-pressed="false">Retiro en showroom</button></div></fieldset>
        <div><a class="btn btn-wa" data-send target="_blank" rel="noopener" style="width:100%;justify-content:center">${WA_ICON}Pedir presupuesto por WhatsApp</a>
        <p class="cfg-note" style="margin-top:10px">Se abre WhatsApp con tu pedido ya escrito. La tela final la elegís con el taller.</p></div>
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
      const sg = $('[data-stage]');
      if (shownImg !== m.id) { sg.innerHTML = D.stage(m, st.w); shownImg = m.id; }
      else {
        const pct = Math.min(100, (st.w / STAGE_CM) * 100).toFixed(2) + '%';
        sg.querySelector('.stage-sofa').style.width = pct; sg.querySelector('.stage-cota').style.width = pct;
        sg.querySelector('.cota-t').textContent = st.w + ' cm'; sg.querySelector('.cotabar').setAttribute('aria-label', 'Ancho ' + st.w + ' cm');
        sg.querySelector('img').alt = m.name + ' de frente, ' + st.w + ' centímetros de ancho';
      }
      $('[data-cap]').innerHTML = `<b>${m.name}</b> · ${st.w} x ${st.d} cm`;
      const t = D.telas.find((x) => x.c === st.color);
      $('[data-swn]').textContent = t ? t.n : '';
      $('[data-send]').href = waLink(D.quote(st));
      const mb = root.querySelector('[data-models]');
      if (mb) mb.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === st.model));
      root.querySelectorAll('[data-sw] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === st.color));
      root.querySelectorAll('[data-del] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === st.delivery));
    }
    const mb = root.querySelector('[data-models]');
    if (mb) {
      mb.innerHTML = D.models.map((m) => `<button type="button" class="chip" data-id="${m.id}" aria-pressed="false">${m.name}</button>`).join('');
      mb.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.model = b.dataset.id; const m = D.byId(st.model); st.w = m.w[2]; st.d = m.d[2]; sync(); } });
    }
    $('[data-sw]').innerHTML = D.telas.map((t) => `<button type="button" data-c="${t.c}" style="background:${t.c}" aria-label="${t.n}" aria-pressed="false"></button>`).join('');
    $('[data-sw]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.color = b.dataset.c; sync(); } });
    $('[data-del]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { st.delivery = b.dataset.v; sync(); } });
    w.addEventListener('input', () => { st.w = +w.value; sync(); });
    d.addEventListener('input', () => { st.d = +d.value; sync(); });
    $('#cfg-city').addEventListener('input', (e) => { st.city = e.target.value.trim(); sync(); });
    sync();
    return { setModel(id) { st.model = id; const m = D.byId(id); st.w = m.w[2]; st.d = m.d[2]; sync(); } };
  };
})();
