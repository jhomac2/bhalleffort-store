// Utilidades compartidas de las secciones (script normal, sin módulos: funciona sin internet).
(function () {
  var BH = window.BH || {}, doc = document, root = doc.documentElement;
  root.classList.add('js');

  // Iconos: se ponen en una hoja <symbol> y se usan con <svg class="i"><use href="#i-nombre"/></svg>
  var sp = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  var I = window.BH_ICONS || {}, B = window.BH_BRAND || {};
  for (var k in I) sp += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + I[k] + '</symbol>';
  for (var b in B) sp += '<symbol id="i-' + b + '" viewBox="0 0 24 24"><path d="' + B[b] + '"/></symbol>';
  doc.body.insertAdjacentHTML('afterbegin', sp + '</defs></svg>');
  window.ic = function (n, c) { return '<svg class="i ' + (c || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + n + '"/></svg>'; };
  // Pone los iconos escritos como <i data-i="nombre">
  doc.querySelectorAll('[data-i]').forEach(function (e) { e.insertAdjacentHTML('afterbegin', ic(e.getAttribute('data-i'), e.getAttribute('data-ic') || '')); });

  // WhatsApp: cualquier enlace con data-wa="mensaje" arma su dirección
  window.waLink = function (m) { return 'https://wa.me/' + BH.whatsapp + '?text=' + encodeURIComponent(m || 'Hola, quiero hacer una consulta.'); };
  doc.querySelectorAll('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener'; });
  doc.querySelectorAll('[data-tel]').forEach(function (e) { e.textContent = BH.whatsappVisible; });
  doc.querySelectorAll('[data-tt]').forEach(function (a) { var u = (BH.tiktok || {})[a.getAttribute('data-tt')]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } else a.hidden = true; });

  // Aparecer al bajar
  var rv = doc.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (e) { io.observe(e); });
  } else rv.forEach(function (e) { e.classList.add('in'); });

  // Inclinación 3D con el ratón (solo con puntero fino y sin "reducir movimiento")
  var fino = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.activarTilt = function (scope) {
    if (!fino) return;
    (scope || doc).querySelectorAll('[data-tilt]:not([data-t-ok])').forEach(function (el) {
      el.setAttribute('data-t-ok', '1');
      var max = parseFloat(el.getAttribute('data-tilt')) || 8;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.classList.add('live');
        el.style.setProperty('--ry', (x * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-y * max * 2).toFixed(2) + 'deg');
        el.style.setProperty('--mx', ((x + .5) * 100).toFixed(1) + '%');
        el.style.setProperty('--my', ((y + .5) * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () { el.classList.remove('live'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  };
  activarTilt();

  // Visor de fotos: cualquier <img data-lb> o enlace con data-lb se abre grande
  var lb = doc.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Foto ampliada');
  lb.innerHTML = '<img alt=""><button class="x" aria-label="Cerrar">' + ic('x') + '</button><button class="pv" aria-label="Anterior">' + ic('chevron-left') + '</button><button class="nx" aria-label="Siguiente">' + ic('chevron-right') + '</button>';
  doc.body.appendChild(lb);
  var lista = [], pos = 0, lim = lb.querySelector('img');
  function ver(n) { pos = (n + lista.length) % lista.length; lim.src = lista[pos].src; lim.alt = lista[pos].alt || ''; }
  function abrir(el) {
    lista = Array.prototype.filter.call(doc.querySelectorAll('img[data-lb]'), function (x) { return x.offsetParent !== null; });
    var n = lista.indexOf(el); if (n < 0) return; ver(n); lb.classList.add('open'); lb.querySelector('.x').focus();
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('img[data-lb]'); if (t) { abrir(t); return; }
    if (e.target.closest('.lb .x') || e.target === lb) lb.classList.remove('open');
    else if (e.target.closest('.lb .pv')) ver(pos - 1); else if (e.target.closest('.lb .nx')) ver(pos + 1);
  });
  doc.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open'); else if (e.key === 'ArrowLeft') ver(pos - 1); else if (e.key === 'ArrowRight') ver(pos + 1);
  });

  // Fotos nuevas sin tocar código: busca prefijo-1, prefijo-2... (jpg, jpeg, png o webp) y se detiene en el primer número que falte
  window.sondearFotos = function (carpeta, prefijo, alTerminar) {
    var exts = ['jpg', 'jpeg', 'png', 'webp'], encontradas = [];
    (function siguiente(n) {
      if (n > 60) return alTerminar(encontradas);
      var hecho = false, pend = exts.length;
      exts.forEach(function (x) {
        var im = new Image(), url = carpeta + prefijo + '-' + n + '.' + x;
        im.onload = function () { if (!hecho) { hecho = true; encontradas.push(url); siguiente(n + 1); } };
        im.onerror = function () { pend--; if (!pend && !hecho) alTerminar(encontradas); };
        im.src = url;
      });
    })(1);
  };
})();
