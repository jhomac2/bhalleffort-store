// ═══════════════════════════════════════════════════════════════════
//  BHALLEFFORT · piezas comunes de todas las secciones
//  (script normal, sin módulos). Va después de sec-config.js y sec-icons.js.
//  - Iconos, enlaces de WhatsApp y TikTok
//  - Personajes animados (dibujados con código, no pesan)
//  - Titi, el asistente
//  - Botones flotantes, barra de secciones y pie de página
//  - Efectos: personaje en nube, estallido manga, chispas, aparecer al bajar
// ═══════════════════════════════════════════════════════════════════
(function () {
  'use strict';
  var BH = window.BH = window.BH || {};
  var doc = document, root = doc.documentElement;
  var PAGE = root.getAttribute('data-sec') || 'hub'; // hub · math · rosas · obra
  root.classList.add('js');

  // ── ¿Animaciones completas o versión liviana? ─────────────────────
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pocoEquipo = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  var guardadoLite = null;
  try { guardadoLite = localStorage.getItem('bh-lite'); } catch (e) { /* modo privado */ }
  BH.lite = guardadoLite === '1' || (guardadoLite === null && pocoEquipo) || reduce;
  if (BH.lite) root.classList.add('lite');
  BH.setLite = function (on) {
    BH.lite = !!on; root.classList.toggle('lite', BH.lite);
    try { localStorage.setItem('bh-lite', on ? '1' : '0'); } catch (e) { /* nada */ }
    doc.dispatchEvent(new CustomEvent('bh:lite', { detail: BH.lite }));
  };

  // ── Texto seguro (todo lo que viene de datos se escapa) ───────────
  var MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  BH.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return MAP[c]; }); };

  // ── Iconos ────────────────────────────────────────────────────────
  var EXTRA = {
    cart: '<path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    'camera-off': '<path d="M3 3l18 18"/><path d="M9.5 5H15l2 3h3v10M20 19H4V8h3"/>',
    hand: '<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L3 14.5a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    plane: '<path d="M2 16l20-8-4 12-5-4-3 4v-5z"/>',
    cube: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01"/>',
    grad: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
    box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01"/>',
    crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z"/><circle cx="15" cy="9" r="1.5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-3-6.3M20 4v5h-5"/>',
  };
  var I = window.BH_ICONS || {}, B = window.BH_BRAND || {};
  for (var e in EXTRA) I[e] = EXTRA[e];
  var sp = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>';
  for (var k in I) sp += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + I[k] + '</symbol>';
  for (var b in B) sp += '<symbol id="i-' + b + '" viewBox="0 0 24 24"><path d="' + B[b] + '"/></symbol>';
  doc.body.insertAdjacentHTML('afterbegin', sp + '</defs></svg>');
  var ic = BH.ic = window.ic = function (n, c) { return '<svg class="i ' + (c || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + n + '"/></svg>'; };

  // ── WhatsApp y TikTok ─────────────────────────────────────────────
  BH.wa = window.waLink = function (m) { return 'https://wa.me/' + BH.whatsapp + '?text=' + encodeURIComponent(m || 'Hola, quiero hacer una consulta.'); };
  BH.abrirWa = function (m) { window.open(BH.wa(m), '_blank', 'noopener'); };
  function enlazar(scope) {
    (scope || doc).querySelectorAll('[data-i]:not([data-i-ok])').forEach(function (el) { el.setAttribute('data-i-ok', ''); el.insertAdjacentHTML('afterbegin', ic(el.getAttribute('data-i'), el.getAttribute('data-ic') || '')); });
    (scope || doc).querySelectorAll('[data-wa]').forEach(function (a) { a.href = BH.wa(a.getAttribute('data-wa')); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    (scope || doc).querySelectorAll('[data-tt]').forEach(function (a) { var u = (BH.tiktok || {})[a.getAttribute('data-tt')]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; } else a.hidden = true; });
    (scope || doc).querySelectorAll('[data-tel]').forEach(function (el) { el.textContent = BH.whatsappVisible; });
    (scope || doc).querySelectorAll('[data-call]').forEach(function (a) { a.href = 'tel:+' + BH.whatsapp; });
  }
  BH.enlazar = enlazar;

  // ═════════════════════════════════════════════════════════════════
  //  PERSONAJES (chibis originales dibujados con código)
  // ═════════════════════════════════════════════════════════════════
  var INK = '#170b2e';
  var SKINS = {
    kai: { nombre: 'Kai', rol: 'Ninja de Math Store', pelo: '#ff7a1a', pelo2: '#ffc23c', ropa: '#1b2a6b', ropa2: '#ff7a1a', piel: '#ffd9b8', ojos: '#2a1a66', estilo: 'pinchos', acc: 'banda' },
    rin: { nombre: 'Rin', rol: 'Florista de Rosse Cab\'s', pelo: '#ff4f9a', pelo2: '#ffb3d1', ropa: '#1f7a55', ropa2: '#ffd36b', piel: '#ffe0c7', ojos: '#3d1240', estilo: 'largo', acc: 'rosa' },
    bolt: { nombre: 'Bolt', rol: 'Constructor de Contratista', pelo: '#7a4a22', pelo2: '#a8693a', ropa: '#1f6fe0', ropa2: '#ffb000', piel: '#f7c9a0', ojos: '#1a1a3a', estilo: 'corto', acc: 'casco' },
    titi: { nombre: 'Titi', rol: 'Tu guía de BHALLEFFORT', pelo: '#8b5cff', pelo2: '#c4a6ff', ropa: '#f4f2ff', ropa2: '#ff3d9a', piel: '#ffe0c7', ojos: '#4a1d7a', estilo: 'corto', acc: 'rosa' },
    yumi: { nombre: 'Yumi', rol: 'Gamer de Recargas', pelo: '#22d8ff', pelo2: '#9af4ff', ropa: '#5b2bd9', ropa2: '#22d8ff', piel: '#ffe1c4', ojos: '#122a55', estilo: 'coletas', acc: 'audifonos' },
  };
  BH.SKINS = SKINS;
  function pinchos(cx, cy, r1, r2, n, a0, a1) {
    var d = '', i, a, r, x, y;
    for (i = 0; i <= n * 2; i++) {
      a = (a0 + (a1 - a0) * i / (n * 2)) * Math.PI / 180;
      r = i % 2 ? r2 : r1;
      x = cx + Math.cos(a) * r; y = cy + Math.sin(a) * r;
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d + 'Z';
  }
  // Dibujos anime (img/anime/NOMBRE.webp). Si existe la imagen se usa en vez del muñequito dibujado.
  BH.ARTE = BH.anime || {};
  // Si falta el dibujo, vuelve al muñequito sin romper nada
  doc.addEventListener('error', function (e) {
    var im = e.target;
    if (!im || !im.classList || !im.classList.contains('arte')) return;
    var id = im.getAttribute('data-ch'); delete BH.ARTE[id];
    im.insertAdjacentHTML('afterend', BH.chibi(id, im.getAttribute('data-cls') || '')); im.remove();
  }, true);
  // Pose grande de un personaje (img/anime/NOMBRE.webp)
  BH.pose = function (nombre, cls, eager) {
    return '<img class="pose ' + (cls || '') + '" src="/img/anime/' + nombre + '.webp" alt="" aria-hidden="true" decoding="async"' + (eager ? '' : ' loading="lazy"') + '>';
  };
  BH.chibi = function (id, extraCls) {
    if (BH.ARTE[id]) return '<img class="chibi arte ' + (extraCls || '') + '" data-ch="' + id + '" data-cls="' + (extraCls || '') + '" src="/img/anime/' + BH.ARTE[id] + '" alt="" aria-hidden="true" loading="lazy" decoding="async">';
    var s = SKINS[id] || SKINS.kai, g = 'g' + id + Math.random().toString(36).slice(2, 6);
    var o = '<svg class="chibi ' + (extraCls || '') + '" viewBox="0 0 100 124" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="' + g + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.pelo2 + '"/><stop offset="1" stop-color="' + s.pelo + '"/></linearGradient>' +
      '<linearGradient id="' + g + 'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.ropa + '"/><stop offset="1" stop-color="' + INK + '"/></linearGradient></defs>';
    // cuerpo
    o += '<g class="ch-body"><path d="M30 96 Q30 80 50 80 Q70 80 70 96 L72 116 Q50 122 28 116Z" fill="url(#' + g + 'r)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M40 82 L50 94 L60 82" fill="none" stroke="' + s.ropa2 + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="ch-arm"><path d="M31 92 Q20 98 22 108" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M31 92 Q20 98 22 108" fill="none" stroke="' + s.ropa + '" stroke-width="3.5" stroke-linecap="round"/><circle cx="22" cy="109" r="4" fill="' + s.piel + '" stroke="' + INK + '" stroke-width="2.4"/></g>' +
      '<g class="ch-arm2"><path d="M69 92 Q82 88 84 78" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M69 92 Q82 88 84 78" fill="none" stroke="' + s.ropa + '" stroke-width="3.5" stroke-linecap="round"/><circle cx="84" cy="76" r="4" fill="' + s.piel + '" stroke="' + INK + '" stroke-width="2.4"/></g></g>';
    o += '<g class="ch-head">';
    // pelo de atrás
    if (s.estilo === 'pinchos') o += '<path d="' + pinchos(50, 46, 26, 41, 6, 170, 370) + '" fill="url(#' + g + 'h)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    else if (s.estilo === 'largo') o += '<path d="M20 50 Q18 16 50 14 Q82 16 80 50 L84 92 Q74 98 66 90 L62 70 L38 70 L34 90 Q26 98 16 92Z" fill="url(#' + g + 'h)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    else if (s.estilo === 'coletas') o += '<path d="M24 40 Q4 44 8 74 Q14 62 24 58Z M76 40 Q96 44 92 74 Q86 62 76 58Z" fill="url(#' + g + 'h)" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M22 50 Q20 18 50 16 Q80 18 78 50Z" fill="url(#' + g + 'h)" stroke="' + INK + '" stroke-width="3"/>';
    else o += '<path d="M22 50 Q20 20 50 18 Q80 20 78 50Z" fill="url(#' + g + 'h)" stroke="' + INK + '" stroke-width="3"/>';
    // cara
    o += '<ellipse cx="50" cy="52" rx="26" ry="24" fill="' + s.piel + '" stroke="' + INK + '" stroke-width="3"/>';
    // flequillo
    o += '<path d="M24 46 L30 30 L34 42 L40 26 L45 40 L52 24 L56 40 L63 27 L66 42 L71 31 L76 46 Q74 26 50 24 Q26 26 24 46Z" fill="url(#' + g + 'h)" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
    // ojos (parpadean)
    o += '<g class="ch-eyes"><ellipse cx="40" cy="55" rx="5.4" ry="7.2" fill="' + s.ojos + '"/><ellipse cx="60" cy="55" rx="5.4" ry="7.2" fill="' + s.ojos + '"/>' +
      '<circle cx="41.8" cy="52" r="2.2" fill="#fff"/><circle cx="61.8" cy="52" r="2.2" fill="#fff"/><circle cx="38.6" cy="58.4" r="1.1" fill="#fff"/><circle cx="58.6" cy="58.4" r="1.1" fill="#fff"/></g>';
    o += '<ellipse cx="33" cy="63" rx="4.2" ry="2.4" fill="#ff7aa8" opacity=".55"/><ellipse cx="67" cy="63" rx="4.2" ry="2.4" fill="#ff7aa8" opacity=".55"/>';
    o += '<path class="ch-mouth" d="M45 65 Q50 70.5 55 65" fill="#fff" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    // accesorio
    if (s.acc === 'banda') o += '<path d="M24 40 Q50 32 76 40 L76 46 Q50 38 24 46Z" fill="' + s.ropa + '" stroke="' + INK + '" stroke-width="2.4"/><rect x="42" y="35" width="16" height="8" rx="2" fill="#cfd8ff" stroke="' + INK + '" stroke-width="2"/><path d="M76 42 L90 36 M76 44 L92 46" stroke="' + s.ropa + '" stroke-width="4" stroke-linecap="round"/>';
    else if (s.acc === 'rosa') o += '<g transform="translate(73 32)"><circle r="8" fill="#e8204f" stroke="' + INK + '" stroke-width="2.2"/><path d="M-4 -1 Q0 -6 4 -1 Q0 4 -4 -1Z M-6 2 Q0 -2 6 2" fill="none" stroke="#7a0d2a" stroke-width="1.6"/><path d="M-6 6 Q-12 10 -14 6" fill="#2e9b5f" stroke="' + INK + '" stroke-width="1.6"/></g>';
    else if (s.acc === 'casco') o += '<path d="M22 40 Q22 16 50 15 Q78 16 78 40Z" fill="#ffc400" stroke="' + INK + '" stroke-width="3"/><path d="M16 41 H84 Q84 46 78 46 H22 Q16 46 16 41Z" fill="#ffb000" stroke="' + INK + '" stroke-width="3"/><path d="M50 16 V40 M40 18 Q38 30 40 40 M60 18 Q62 30 60 40" fill="none" stroke="' + INK + '" stroke-width="1.8" opacity=".5"/>';
    else if (s.acc === 'audifonos') o += '<path d="M22 52 Q20 18 50 18 Q80 18 78 52" fill="none" stroke="' + INK + '" stroke-width="5"/><path d="M22 52 Q20 18 50 18 Q80 18 78 52" fill="none" stroke="' + s.ropa + '" stroke-width="2.4"/><rect x="15" y="46" width="10" height="16" rx="4" fill="' + s.ropa2 + '" stroke="' + INK + '" stroke-width="2.4"/><rect x="75" y="46" width="10" height="16" rx="4" fill="' + s.ropa2 + '" stroke="' + INK + '" stroke-width="2.4"/>';
    o += '</g></svg>';
    return o;
  };
  // Nube voladora
  BH.nubeSvg = function () {
    return '<svg class="nube-svg" viewBox="0 0 160 70" aria-hidden="true"><defs><linearGradient id="nbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient></defs>' +
      '<path d="M18 46 Q4 46 6 34 Q8 22 22 25 Q24 10 42 13 Q52 2 68 10 Q84 0 98 12 Q116 6 122 22 Q140 18 146 32 Q156 46 138 50 Q120 60 96 54 Q78 64 58 56 Q36 62 18 46Z" fill="url(#nbg)" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M30 34 Q40 28 50 33 M84 26 Q96 20 106 27" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></svg>';
  };

  // ═════════════════════════════════════════════════════════════════
  //  EFECTOS
  // ═════════════════════════════════════════════════════════════════
  var capa = doc.createElement('div'); capa.className = 'fx-layer'; capa.setAttribute('aria-hidden', 'true'); doc.body.appendChild(capa);
  var vivo = doc.createElement('div'); vivo.className = 'sr-only'; vivo.setAttribute('role', 'status'); vivo.setAttribute('aria-live', 'polite'); doc.body.appendChild(vivo);
  BH.decir = function (t) { vivo.textContent = ''; setTimeout(function () { vivo.textContent = t; }, 30); };

  // Estallido tipo manga donde tocas
  var FRASES = ['¡GENIAL!', '¡BOOM!', '¡WOW!', '¡POW!', '¡ZAS!', '¡SÍ!'];
  BH.burst = function (x, y, texto, color) {
    if (BH.lite) return;
    var b = doc.createElement('div'); b.className = 'burst';
    b.style.left = x + 'px'; b.style.top = y + 'px'; if (color) b.style.setProperty('--bc', color);
    var rays = ''; for (var i = 0; i < 14; i++) rays += '<i style="--r:' + (i * 360 / 14) + 'deg"></i>';
    b.innerHTML = rays + '<b>' + BH.esc(texto || FRASES[(Math.random() * FRASES.length) | 0]) + '</b>';
    capa.appendChild(b); setTimeout(function () { b.remove(); }, 900);
  };
  // Chispas / estrellitas
  BH.chispas = function (x, y, n, colores) {
    if (BH.lite) return;
    colores = colores || ['#ffd23f', '#22e3ff', '#ff3d9a', '#39ff9e', '#ff7a1a'];
    for (var i = 0; i < (n || 14); i++) {
      var s = doc.createElement('i'); s.className = 'spark';
      var a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 90;
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px'); s.style.setProperty('--dy', (Math.sin(a) * d).toFixed(0) + 'px');
      s.style.setProperty('--c', colores[i % colores.length]); s.style.animationDelay = (Math.random() * 80) + 'ms';
      capa.appendChild(s); (function (el) { setTimeout(function () { el.remove(); }, 900); })(s);
    }
  };
  // Personaje que llega volando en su nube con un mensaje
  var nubeEl = null, nubeT = null;
  BH.nube = function (texto, opt) {
    opt = opt || {};
    var skin = opt.skin || BH.skinActual();
    if (nubeEl) { nubeEl.remove(); clearTimeout(nubeT); }
    nubeEl = doc.createElement('div'); nubeEl.className = 'nube' + (BH.lite ? ' quieta' : '');
    nubeEl.innerHTML = (opt.pose || PAGE === 'math' ? '<div class="nube-rider con-pose">' + BH.pose(opt.pose || 'kai-nube', '', true) + '<span class="nube-trail"></span></div>' : '<div class="nube-rider">' + BH.chibi(skin, 'saluda') + BH.nubeSvg() + '<span class="nube-trail"></span></div>') +
      '<div class="nube-bubble" role="status"><b>' + BH.esc(opt.titulo || '¡Hey!') + '</b> ' + BH.esc(texto) +
      (opt.accion ? '<button type="button" class="nube-btn">' + BH.esc(opt.accion) + '</button>' : '') + '</div>';
    doc.body.appendChild(nubeEl);
    var btn = nubeEl.querySelector('.nube-btn');
    if (btn && opt.fn) btn.addEventListener('click', function () { opt.fn(); BH.nubeFuera(); });
    nubeEl.addEventListener('click', function (ev) { if (!ev.target.closest('.nube-btn')) BH.nubeFuera(); });
    requestAnimationFrame(function () { nubeEl.classList.add('in'); });
    BH.decir(texto);
    nubeT = setTimeout(BH.nubeFuera, opt.ms || 5200);
  };
  BH.nubeFuera = function () {
    if (!nubeEl) return; var el = nubeEl; nubeEl = null; clearTimeout(nubeT);
    el.classList.remove('in'); el.classList.add('out'); setTimeout(function () { el.remove(); }, 700);
  };

  // Aparecer al bajar (y contador de números)
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }) : null;
  BH.revelar = function (scope) {
    (scope || doc).querySelectorAll('.rv:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  };

  // Inclinación 3D al pasar el dedo o el mouse (tarjetas con data-tilt)
  BH.tilt = function (scope) {
    if (BH.lite) return;
    (scope || doc).querySelectorAll('[data-tilt]:not([data-tilt-ok])').forEach(function (el) {
      el.setAttribute('data-tilt-ok', '');
      var max = +el.getAttribute('data-tilt') || 8;
      el.addEventListener('pointermove', function (ev) {
        if (BH.lite) return;
        var r = el.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
        el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
        el.style.setProperty('--mx', ((x + .5) * 100).toFixed(1) + '%'); el.style.setProperty('--my', ((y + .5) * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  };

  // Detecta fotos numeradas (obra-1.jpg, obra-2.jpg...) sin listar la carpeta
  BH.sondearFotos = function (carpeta, base, cb, max) {
    var lista = [], n = 1; max = max || 40;
    (function sig() {
      if (n > max) return cb(lista);
      var tried = 0, exts = ['jpg', 'webp', 'png', 'jpeg'];
      (function prueba() {
        if (tried >= exts.length) return cb(lista);
        var u = carpeta + base + '-' + n + '.' + exts[tried], img = new Image();
        img.onload = function () { lista.push(u); n++; sig(); };
        img.onerror = function () { tried++; prueba(); };
        img.src = u;
      })();
    })();
  };

  // ═════════════════════════════════════════════════════════════════
  //  BARRA DE SECCIONES (arriba) y PIE DE PÁGINA
  // ═════════════════════════════════════════════════════════════════
  var SECCIONES = [
    { k: 'math', n: 'Math Store', href: '/tienda.html', skin: 'kai' },
    { k: 'rosas', n: 'Rosse Cab\'s', href: '/rosas/', skin: 'rin' },
    { k: 'obra', n: 'Contratista', href: '/maestro-luis/', skin: 'bolt' },
  ];
  BH.SECCIONES = SECCIONES;
  function barra() {
    if (doc.querySelector('.portal-bar') || root.hasAttribute('data-sin-barra')) return;
    var h = '<a class="pb-home" href="/" aria-label="Inicio BHALLEFFORT"><img src="/img/logo-bhalleffort.webp" alt="" width="34" height="34"><span>BHALLEFFORT</span></a><div class="pb-secs">';
    SECCIONES.forEach(function (s) {
      h += '<a class="pb-sec" data-k="' + s.k + '" href="' + s.href + '"' + (PAGE === s.k ? ' aria-current="page"' : '') + '><span class="pb-av">' + BH.chibi(s.skin) + '</span><span class="pb-n">' + s.n + '</span></a>';
    });
    h += '</div>';
    var nav = doc.createElement('nav'); nav.className = 'portal-bar'; nav.setAttribute('aria-label', 'Secciones de BHALLEFFORT'); nav.innerHTML = h;
    doc.body.insertBefore(nav, doc.body.firstChild.nextSibling);
    var ult = 0;
    addEventListener('scroll', function () { var y = scrollY; nav.classList.toggle('mini', y > 40); if (y < 300 || y < ult - 6) nav.classList.remove('oculta'); else if (y > ult + 6) nav.classList.add('oculta'); if (Math.abs(y - ult) > 6 || y < 300) ult = y; }, { passive: true });
  }
  function pie() {
    var f = doc.querySelector('[data-bh-pie]'); if (!f) return;
    var nombre = f.getAttribute('data-bh-pie');
    f.classList.add('bhf');
    f.innerHTML = '<div class="bhf-in"><div class="bhf-top"><a class="bhf-logo" href="/"><img src="/img/logo-bhalleffort.webp" alt="BHALLEFFORT" width="56" height="56" loading="lazy"></a>' +
      '<nav class="bhf-links" aria-label="Secciones">' + SECCIONES.map(function (s) { return '<a href="' + s.href + '">' + s.n + '</a>'; }).join('') + '<a href="/tienda.html#/legal/terminos">Términos</a><a href="/tienda.html#/legal/privacidad">Privacidad</a></nav>' +
      '<a class="btn btn-wa btn-sm" data-wa="Hola, quiero hacer una consulta." data-i="whatsapp" data-ic="fill">WhatsApp · <span data-tel></span></a></div>' +
      '<div class="bhf-bot"><span>© ' + new Date().getFullYear() + ' ' + BH.esc(nombre) + ' · Parte de BHALLEFFORT · Ecuador</span>' +
      '<span class="bhf-dis">Diseñado por <a class="bhf-tt" data-tt="diseno" href="#" aria-label="TikTok del diseñador">' + ic('tiktok', 'fill') + '</a></span></div></div>';
    enlazar(f);
  }

  // ═════════════════════════════════════════════════════════════════
  //  BOTONES FLOTANTES y TITI
  // ═════════════════════════════════════════════════════════════════
  BH.skinActual = function () {
    var g = null; try { g = localStorage.getItem('bh-titi-skin'); } catch (e) { /* nada */ }
    if (g && SKINS[g]) return g;
    return 'titi';
  };
  var TITI = {
    hub: { hola: '¡Hola! Soy Titi, tu guía de BHALLEFFORT. ¿A dónde te llevo?', ops: [['Math Store', 'href:/tienda.html'], ['Rosse Cab\'s', 'href:/rosas/'], ['Contratista', 'href:/maestro-luis/'], ['¿Cómo compro?', 'como'], ['Hablar por WhatsApp', 'wa']] },
    math: { hola: '¡Bienvenido a Math Store! Te ayudo a encontrar lo que buscas.', ops: [['¿Cómo compro?', 'como'], ['Buscar un producto', 'act:buscar'], ['Recargas y apuestas', 'href:#/recargas'], ['Ver mi carrito', 'act:carrito'], ['Otra sección', 'secciones'], ['Hablar por WhatsApp', 'wa']] },
    rosas: { hola: '¡Hola! Soy Rin. Aquí ves nuestras rosas reales y puedes moverlas con tu mano.', ops: [['Ver variedades', 'go:#variedades'], ['Precios y envíos', 'go:#precios'], ['Probar el holograma', 'go:#vitrina'], ['¿Cómo pido?', 'como'], ['Otra sección', 'secciones'], ['Pedir por WhatsApp', 'wa']] },
    obra: { hola: '¡Hola! Soy Bolt. Te ayudo a cotizar tu obra con Maestro Luis.', ops: [['Cotizar mi obra', 'go:#cotizar'], ['Ver servicios', 'go:#servicios'], ['Ver trabajos', 'go:#trabajos'], ['Llamar', 'llamar'], ['Otra sección', 'secciones'], ['Hablar por WhatsApp', 'wa']] },
  };
  var COMO = {
    hub: ['Entra a la sección que quieras.', 'Elige lo que te gusta.', 'Toca el botón de WhatsApp: el mensaje se escribe solo.', 'Te respondemos y cerramos la compra.'],
    math: ['Elige un producto y toca «Agregar».', 'Abre tu carrito (botón flotante).', 'Escribe tu nombre y toca «Enviar pedido».', 'Se abre WhatsApp con tu pedido listo y lo cerramos contigo.'],
    rosas: ['Elige la variedad que te gusta.', 'Toca «Pedir» o «Cotizar».', 'Se abre WhatsApp con el mensaje listo.', 'Te confirmamos precio, cantidad y envío.'],
    obra: ['Cuéntanos qué obra necesitas.', 'Envíanos fotos o medidas por WhatsApp.', 'Recibes tu cotización.', 'Coordinamos fechas y empezamos.'],
  };
  BH.titiAcciones = BH.titiAcciones || {};
  BH.waMensaje = { hub: 'Hola, quiero hacer una consulta.', math: 'Hola Math Store, quiero hacer una consulta.', rosas: 'Hola Rosse Cab\'s, quiero hacer un pedido de rosas.', obra: 'Hola Maestro Luis, quiero cotizar una obra.' };

  var dock, titiPanel, titiOrb;
  function crearDock() {
    dock = doc.createElement('div'); dock.className = 'dock';
    dock.innerHTML =
      '<button type="button" class="orb orb-up" aria-label="Volver arriba">' + ic('arrow-up') + '</button>' +
      (PAGE === 'math' ? '<button type="button" class="orb orb-cart" aria-label="Abrir carrito" data-bh-cart>' + ic('cart') + '<span class="orb-n" hidden>0</span></button>' : '') +
      '<a class="orb orb-wa" aria-label="Escribir por WhatsApp" data-wa="' + BH.esc(BH.waMensaje[PAGE] || BH.waMensaje.hub) + '">' + ic('whatsapp', 'fill') + '</a>' +
      '<button type="button" class="orb orb-titi" aria-label="Abrir a Titi, el asistente" aria-expanded="false" aria-controls="titi-panel"><span class="orb-av">' + BH.chibi(BH.skinActual()) + '</span><span class="orb-tip">¿Te ayudo?</span></button>';
    doc.body.appendChild(dock);
    enlazar(dock);
    var up = dock.querySelector('.orb-up');
    up.addEventListener('click', function () { scrollTo({ top: 0, behavior: BH.lite ? 'auto' : 'smooth' }); });
    addEventListener('scroll', function () { up.classList.toggle('on', scrollY > 600); }, { passive: true });
    titiOrb = dock.querySelector('.orb-titi');
    titiOrb.addEventListener('click', function () { titiPanel && !titiPanel.hidden ? cerrarTiti() : abrirTiti(); });
    // Titi saluda una vez por visita
    var ya = null; try { ya = sessionStorage.getItem('bh-titi-hola'); } catch (e) { /* nada */ }
    if (!ya) setTimeout(function () { titiOrb.classList.add('habla'); setTimeout(function () { titiOrb.classList.remove('habla'); }, 5000); try { sessionStorage.setItem('bh-titi-hola', '1'); } catch (e) { /* nada */ } }, 2600);
  }
  function abrirTiti(vista) {
    if (!titiPanel) {
      titiPanel = doc.createElement('section'); titiPanel.className = 'titi'; titiPanel.id = 'titi-panel'; titiPanel.hidden = true;
      titiPanel.setAttribute('aria-label', 'Titi, el asistente');
      doc.body.appendChild(titiPanel);
      titiPanel.addEventListener('click', onTiti);
      doc.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !titiPanel.hidden) cerrarTiti(); });
    }
    pintarTiti(vista || 'inicio');
    titiPanel.hidden = false; requestAnimationFrame(function () { titiPanel.classList.add('in'); });
    titiOrb.setAttribute('aria-expanded', 'true');
    var f = titiPanel.querySelector('button'); if (f) f.focus({ preventScroll: true });
  }
  function cerrarTiti() {
    if (!titiPanel) return;
    titiPanel.classList.remove('in'); titiOrb.setAttribute('aria-expanded', 'false');
    setTimeout(function () { titiPanel.hidden = true; }, 260);
  }
  BH.abrirTiti = abrirTiti; BH.cerrarTiti = cerrarTiti;
  function pintarTiti(vista) {
    var cfg = TITI[PAGE] || TITI.hub, skin = BH.skinActual(), s = SKINS[skin], cuerpo = '';
    if (vista === 'inicio') {
      cuerpo = '<p class="titi-msg">' + BH.esc(cfg.hola) + '</p><div class="titi-ops">' + cfg.ops.map(function (o) { return '<button type="button" data-op="' + BH.esc(o[1]) + '">' + BH.esc(o[0]) + '</button>'; }).join('') + '</div>';
    } else if (vista === 'como') {
      cuerpo = '<p class="titi-msg">¡Es facilísimo! Así compras:</p><ol class="titi-pasos">' + (COMO[PAGE] || COMO.hub).map(function (p) { return '<li>' + BH.esc(p) + '</li>'; }).join('') + '</ol><div class="titi-ops"><button type="button" data-op="volver">Volver</button><button type="button" data-op="wa">Hablar por WhatsApp</button></div>';
    } else if (vista === 'secciones') {
      cuerpo = '<p class="titi-msg">¿A qué sección vamos?</p><div class="titi-secs">' + SECCIONES.map(function (x) { return '<a href="' + x.href + '" class="titi-sec"><span>' + BH.chibi(x.skin) + '</span>' + x.n + '</a>'; }).join('') + '</div><div class="titi-ops"><button type="button" data-op="volver">Volver</button></div>';
    } else if (vista === 'skins') {
      cuerpo = '<p class="titi-msg">Elige a tu guía:</p><div class="titi-skins">' + Object.keys(SKINS).map(function (id) { return '<button type="button" class="titi-skin" data-skin="' + id + '"' + (id === skin ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' + BH.chibi(id) + '<b>' + SKINS[id].nombre + '</b><small>' + BH.esc(SKINS[id].rol) + '</small></button>'; }).join('') + '</div><div class="titi-ops"><button type="button" data-op="volver">Listo</button></div>';
    }
    titiPanel.innerHTML = '<header class="titi-head"><span class="titi-av">' + BH.chibi(skin, 'saluda') + '</span><div><b>Titi</b><small>con ' + BH.esc(s.nombre) + ' · ' + BH.esc(s.rol) + '</small></div>' +
      '<button type="button" class="titi-x" data-op="cerrar" aria-label="Cerrar">' + ic('x') + '</button></header><div class="titi-body">' + cuerpo + '</div>' +
      '<footer class="titi-foot"><button type="button" data-op="skins">' + ic('sparkles') + ' Cambiar personaje</button><button type="button" data-op="lite">' + (BH.lite ? 'Activar animaciones' : 'Modo liviano') + '</button></footer>';
  }
  function onTiti(ev) {
    var b = ev.target.closest('[data-op],[data-skin]'); if (!b) return;
    if (b.hasAttribute('data-skin')) {
      try { localStorage.setItem('bh-titi-skin', b.getAttribute('data-skin')); } catch (e) { /* nada */ }
      titiOrb.querySelector('.orb-av').innerHTML = BH.chibi(b.getAttribute('data-skin'));
      var r = b.getBoundingClientRect(); BH.chispas(r.left + r.width / 2, r.top + r.height / 2, 12);
      pintarTiti('skins'); return;
    }
    var op = b.getAttribute('data-op');
    if (op === 'cerrar') cerrarTiti();
    else if (op === 'volver') pintarTiti('inicio');
    else if (op === 'como' || op === 'secciones' || op === 'skins') pintarTiti(op);
    else if (op === 'lite') { BH.setLite(!BH.lite); pintarTiti('inicio'); }
    else if (op === 'wa') BH.abrirWa(BH.waMensaje[PAGE]);
    else if (op === 'llamar') location.href = 'tel:+' + BH.whatsapp;
    else if (op.indexOf('href:') === 0) { cerrarTiti(); location.href = op.slice(5); }
    else if (op.indexOf('go:') === 0) { cerrarTiti(); var t = doc.querySelector(op.slice(3)); if (t) t.scrollIntoView({ behavior: BH.lite ? 'auto' : 'smooth', block: 'start' }); }
    else if (op.indexOf('act:') === 0) { cerrarTiti(); var fn = BH.titiAcciones[op.slice(4)]; if (fn) fn(); }
  }

  // Estallidos al tocar botones importantes
  doc.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-pow]'); if (!t) return;
    BH.burst(ev.clientX, ev.clientY, t.getAttribute('data-pow') || null);
    BH.chispas(ev.clientX, ev.clientY, 10);
  });

  // Truco escondido: toca 5 veces el logo y se activa el «modo poder»
  var toques = 0, tT = 0;
  doc.addEventListener('click', function (ev) {
    if (!ev.target.closest('[data-poder]')) return;
    ev.preventDefault();
    toques++; clearTimeout(tT); tT = setTimeout(function () { toques = 0; }, 1400);
    if (toques >= 5) {
      toques = 0; root.classList.toggle('modo-poder');
      BH.burst(ev.clientX, ev.clientY, root.classList.contains('modo-poder') ? '¡MODO PODER!' : '¡NORMAL!', '#ffd23f');
      BH.chispas(ev.clientX, ev.clientY, 30);
      BH.nube(root.classList.contains('modo-poder') ? 'Encontraste el modo poder. ¡Todo brilla más!' : 'Volviste al modo normal.', { titulo: '¡Secreto!' });
    }
  });

  // ── Arranque ──────────────────────────────────────────────────────
  barra(); pie(); crearDock(); enlazar(); BH.revelar(); BH.tilt();
  doc.addEventListener('bh:lite', function () { if (!BH.lite) BH.tilt(); });
})();
