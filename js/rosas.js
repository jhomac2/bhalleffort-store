// ═══════════════════════════════════════════════════════════════════
//  ROSSE CAB'S · pétalos, rosa que se abre, variedades, mapa y holograma
//  Para cambiar variedades o fotos edita las listas de abajo.
// ═══════════════════════════════════════════════════════════════════
(function () {
  'use strict';
  var BH = window.BH, doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || doc).querySelectorAll(s)); };
  var esc = BH.esc;
  var quieto = function () { return BH.lite || matchMedia('(prefers-reduced-motion: reduce)').matches; };

  // Variedades: nombre, archivo (img/rosas/v-ARCHIVO-N.webp), cuántas fotos, color y tono para efectos
  var VARIEDADES = [
    { n: 'Pink Xpression', f: 'pink-xpression', fotos: 3, c: 'Fucsia intenso', hex: '#ff3d9a' },
    { n: 'Mandarin Xpression', f: 'mandarin-xpression', fotos: 3, c: 'Naranja durazno', hex: '#ff8a3d' },
    { n: 'Mondial', f: 'mondial', fotos: 2, c: 'Blanco crema', hex: '#fff3d6' },
    { n: 'Explorer', f: 'explorer', fotos: 3, c: 'Rojo pasión', hex: '#ff2246' },
    { n: 'Mandala', f: 'mandala', fotos: 3, c: 'Rosa con crema', hex: '#ffb3c8' },
    { n: 'Be Sweet', f: 'be-sweet', fotos: 2, c: 'Rosa suave', hex: '#ffc9dc' },
  ];
  var PRECIO = '$2'; // bonche de 25, venta nacional
  // Países de exportación: nombre, longitud, latitud
  var PAISES = [['Colombia', -74.1, 4.7], ['Perú', -77, -12], ['Chile', -70.6, -33.4], ['Estados Unidos', -90, 38], ['Rusia', 37.6, 55.7]];
  var ECUADOR = [-78.5, -0.2];
  // Fotos de la galería (img/rosas/foto-NN.webp)
  var FOTOS = [2, 9, 4, 12, 1, 8, 6, 21, 11, 14, 3, 19, 16, 13, 20, 5, 10, 17, 23, 22, 18, 7, 24, 15];

  window.ROSAS = { VARIEDADES: VARIEDADES };
  var foto = function (v, i) { return '/img/rosas/v-' + v.f + '-' + (i || 1) + '.webp'; };
  var holoSrc = function (v) { return '/img/rosas/holo/' + v.f + '.webp'; };
  var msgPedir = function (v) { return 'Hola Rosse Cab\'s, quiero rosas ' + v.n + ' (bonche de 25 a ' + PRECIO + ').'; };
  var msgCotizar = function (v) { return 'Hola Rosse Cab\'s, quiero cotizar rosas ' + v.n + ' de exportación. Destino: '; };

  // ── Cinta ─────────────────────────────────────────────────────────
  var cinta = VARIEDADES.map(function (v) { return '<span>✿ ' + esc(v.n) + '</span>'; }).join('') + '<span>✿ Tierra de Dios</span><span>✿ Roses that tell your story</span>';
  $('#r-cinta').innerHTML = cinta + cinta + cinta;

  // ── Portada: la rosa cambia sola ─────────────────────────────────
  var flor = $('#r-flor'), fi = 0;
  if (!quieto()) setInterval(function () {
    if (doc.hidden) return;
    fi = (fi + 1) % VARIEDADES.length;
    flor.classList.add('cambia');
    setTimeout(function () { flor.src = holoSrc(VARIEDADES[fi]); flor.classList.remove('cambia'); }, 450);
  }, 4200);

  // ═════════════════════════════════════════════════════════════════
  //  PÉTALOS QUE CAEN (siempre, en toda la página)
  // ═════════════════════════════════════════════════════════════════
  (function petalos() {
    var cv = $('#petalos'), cx = cv.getContext('2d');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cv.remove(); return; }
    var W, H, dpr, P = [], COL = [['#ff9bbd', '#e3195f'], ['#ffc2d6', '#ff5c93'], ['#ffe0b8', '#ff9a52'], ['#ff7aa8', '#b80f4b'], ['#fff1f5', '#ffb3c8']];
    function medir() { dpr = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function nuevo(arriba) {
      var c = COL[(Math.random() * COL.length) | 0];
      return { x: Math.random() * W, y: arriba ? -30 - Math.random() * H * .3 : Math.random() * H, s: 7 + Math.random() * 11, vy: .35 + Math.random() * .8, vx: -.3 + Math.random() * .6, r: Math.random() * 6.28, vr: -.02 + Math.random() * .04, f: Math.random() * 6.28, vf: .02 + Math.random() * .03, c1: c[0], c2: c[1] };
    }
    function cuantos() { return BH.lite ? 10 : W < 700 ? 22 : 34; }
    medir(); for (var i = 0; i < cuantos(); i++) P.push(nuevo(false));
    addEventListener('resize', medir, { passive: true });
    var ultY = scrollY, empuje = 0;
    addEventListener('scroll', function () { empuje += (scrollY - ultY) * .04; ultY = scrollY; }, { passive: true });
    function petalo(p) {
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r);
      var sx = Math.cos(p.f); cx.scale(sx < 0 ? Math.min(-.25, sx) : Math.max(.25, sx), 1);
      var g = cx.createLinearGradient(0, -p.s, 0, p.s); g.addColorStop(0, p.c1); g.addColorStop(1, p.c2);
      cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, p.s);
      cx.bezierCurveTo(p.s * 1.1, p.s * .3, p.s * .8, -p.s, 0, -p.s * .7);
      cx.bezierCurveTo(-p.s * .8, -p.s, -p.s * 1.1, p.s * .3, 0, p.s); cx.fill();
      cx.restore();
    }
    (function cuadro() {
      requestAnimationFrame(cuadro);
      if (doc.hidden) return;
      cx.clearRect(0, 0, W, H); empuje *= .92;
      while (P.length < cuantos()) P.push(nuevo(true));
      if (P.length > cuantos()) P.length = cuantos();
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.f += p.vf; p.r += p.vr;
        p.y += p.vy - empuje * .6; p.x += p.vx + Math.sin(p.f) * .6;
        if (p.y > H + 30 || p.y < -H || p.x < -40 || p.x > W + 40) P[i] = nuevo(true);
        petalo(P[i]);
      }
    })();
  })();

  // ═════════════════════════════════════════════════════════════════
  //  ROSA QUE SE ABRE AL BAJAR
  // ═════════════════════════════════════════════════════════════════
  (function abre() {
    var g = $('#abre-flor'), sec = $('#abre'), NS = 'http://www.w3.org/2000/svg';
    // anillos de pétalos: cantidad, largo, ancho, color, giro inicial
    var ANILLOS = [[5, 98, 70, 'pg3', 0], [5, 82, 62, 'pg2', 36], [5, 64, 50, 'pg1', 10], [4, 46, 38, 'pg2', 55], [3, 30, 26, 'pg1', 20]];
    var pet = [];
    ANILLOS.forEach(function (a, ai) {
      for (var i = 0; i < a[0]; i++) {
        var p = doc.createElementNS(NS, 'path'), L = a[1], A = a[2];
        p.setAttribute('d', 'M0 0 C ' + (A * .9) + ' ' + (-L * .25) + ' ' + (A * .7) + ' ' + (-L * 1.05) + ' 0 ' + (-L) + ' C ' + (-A * .7) + ' ' + (-L * 1.05) + ' ' + (-A * .9) + ' ' + (-L * .25) + ' 0 0Z');
        p.setAttribute('fill', 'url(#' + a[3] + ')'); p.setAttribute('stroke', 'rgba(60,0,20,.35)'); p.setAttribute('stroke-width', '1');
        g.appendChild(p); pet.push({ el: p, ang: a[4] + i * 360 / a[0], ring: ai });
      }
    });
    var c = doc.createElementNS(NS, 'circle'); c.setAttribute('r', '12'); c.setAttribute('fill', '#7a0634'); g.appendChild(c);
    var txt = $$('.abre-txt p'), glow = $('#abre-glow'), pend = false;
    function pintar() {
      pend = false;
      var r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
      var t = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
      if (quieto() && r.top < innerHeight) t = 1;
      pet.forEach(function (p) {
        // cada anillo se abre en su momento: los de afuera primero
        var k = Math.max(0, Math.min(1, (t * 1.4) - (p.ring * .12)));
        var abierto = .15 + k * .85, giro = p.ang + (1 - k) * 60 * (p.ring % 2 ? -1 : 1);
        var incl = 1 - k * .35 * (4 - p.ring) / 4;
        p.el.setAttribute('transform', 'rotate(' + giro.toFixed(1) + ') scale(' + (abierto * (p.ring < 2 ? 1 : .95)).toFixed(3) + ' ' + (abierto * incl).toFixed(3) + ')');
      });
      g.setAttribute('transform', 'rotate(' + (t * 90).toFixed(1) + ')');
      glow.setAttribute('opacity', (.2 + t * .8).toFixed(2));
      txt.forEach(function (p) { p.classList.toggle('on', t >= +p.getAttribute('data-d')); });
    }
    addEventListener('scroll', function () { if (!pend) { pend = true; requestAnimationFrame(pintar); } }, { passive: true });
    addEventListener('resize', pintar, { passive: true });
    pintar();
  })();

  // ═════════════════════════════════════════════════════════════════
  //  VARIEDADES (tarjetas que se voltean)
  // ═════════════════════════════════════════════════════════════════
  var vgrid = $('#vgrid');
  vgrid.innerHTML = VARIEDADES.map(function (v, i) {
    var miniaturas = ''; for (var k = 1; k <= v.fotos; k++) miniaturas += '<img src="' + foto(v, k) + '" alt="Rosa ' + esc(v.n) + ', foto ' + k + '" width="1100" height="1467" loading="lazy" data-lb>';
    return '<article class="vc rv" style="--i:' + i + ';--vc:' + v.hex + '">' +
      '<button class="vc-in" type="button" aria-label="Ver detalles de ' + esc(v.n) + '" aria-pressed="false">' +
        '<span class="vc-cara vc-front"><img src="' + foto(v) + '" alt="Rosa ' + esc(v.n) + '" width="1100" height="1467" loading="lazy"><span class="vc-brillo"></span>' +
        '<span class="vc-nom"><b class="pow">' + esc(v.n) + '</b><small>' + esc(v.c) + '</small></span></span>' +
        '<span class="vc-cara vc-back"><b class="pow">' + esc(v.n) + '</b><span class="vc-fotos">' + miniaturas + '</span>' +
        '<span class="vc-precio"><b class="pow">' + PRECIO + '</b> bonche de 25</span></span>' +
      '</button>' +
      '<div class="vc-acc"><a class="btn btn-pink btn-sm" data-wa="' + esc(msgPedir(v)) + '"><span data-i="whatsapp" data-ic="fill"></span> Pedir</a>' +
      '<a class="btn btn-gold btn-sm" data-wa="' + esc(msgCotizar(v)) + '">Cotizar exportación</a></div></article>';
  }).join('');
  vgrid.addEventListener('click', function (e) {
    var im = e.target.closest('.vc-back [data-lb]'); if (im) { e.stopPropagation(); return abrirLb(im.src, im.alt); }
    var b = e.target.closest('.vc-in'); if (!b) return;
    var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    if (on) { var r = b.getBoundingClientRect(); BH.chispas(r.left + r.width / 2, r.top + r.height / 3, 12, ['#ff3d9a', '#ffc2d6', '#ffd23f', '#fff']); }
  });

  // ═════════════════════════════════════════════════════════════════
  //  MAPA DE EXPORTACIÓN (aviones que salen de Ecuador)
  // ═════════════════════════════════════════════════════════════════
  (function mapa() {
    var svg = $('#mapa');
    var xy = function (lon, lat) { return [(lon + 180) / 360 * 1000, (90 - lat) / 180 * 500]; };
    var o = xy(ECUADOR[0], ECUADOR[1]), h = '<defs><pattern id="pts" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="rgba(255,255,255,.18)"/></pattern>' +
      '<linearGradient id="ruta" x1="0" x2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff3d9a"/></linearGradient></defs>' +
      '<rect x="180" y="60" width="500" height="320" fill="url(#pts)"/>';
    // continentes muy simples (solo para orientarse)
    h += '<path class="cont" d="M200 110 L260 95 L300 105 L320 140 L300 175 L285 205 L270 215 L250 190 L225 160 L205 140Z M285 222 L310 230 L330 260 L320 300 L305 340 L298 370 L290 345 L282 300 L275 260Z M490 90 L560 75 L640 80 L670 100 L650 130 L600 140 L560 135 L520 125 L495 110Z M480 160 L540 150 L560 190 L545 250 L520 280 L500 250 L485 210Z"/>';
    PAISES.forEach(function (p, i) {
      var d = xy(p[1], p[2]), mx = (o[0] + d[0]) / 2, my = Math.min(o[1], d[1]) - 30 - Math.abs(d[0] - o[0]) * .25;
      var path = 'M' + o[0].toFixed(1) + ' ' + o[1].toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + d[0].toFixed(1) + ' ' + d[1].toFixed(1);
      h += '<path id="rt' + i + '" class="ruta" d="' + path + '" style="--i:' + i + '"/>' +
        '<circle class="dest" cx="' + d[0].toFixed(1) + '" cy="' + d[1].toFixed(1) + '" r="4" style="--i:' + i + '"/>' +
        '<text class="lbl" x="' + (d[0] + (p[0] === 'Chile' || p[0] === 'Perú' ? 8 : 0)).toFixed(1) + '" y="' + (d[1] - 9).toFixed(1) + '" text-anchor="' + (p[0] === 'Chile' || p[0] === 'Perú' ? 'start' : 'middle') + '">' + esc(p[0]) + '</text>' +
        (quieto() ? '' : '<g class="avion"><path d="M-6 -2 L4 0 L-6 2 L-4 0Z M-2 0 L-5 -6 L-3 -6 L1 0 L-3 6 L-5 6Z" fill="#fff"/><animateMotion dur="' + (3 + i * .4).toFixed(1) + 's" begin="' + (i * .6).toFixed(1) + 's" repeatCount="indefinite" rotate="auto"><mpath href="#rt' + i + '"/></animateMotion></g>');
    });
    h += '<circle class="origen" cx="' + o[0].toFixed(1) + '" cy="' + o[1].toFixed(1) + '" r="6"/><circle class="origen-onda" cx="' + o[0].toFixed(1) + '" cy="' + o[1].toFixed(1) + '" r="6"/>' +
      '<text class="lbl lbl-ec" x="' + (o[0] - 10).toFixed(1) + '" y="' + (o[1] + 4).toFixed(1) + '" text-anchor="end">Ecuador</text>';
    svg.innerHTML = h;
    $('#paises').innerHTML = PAISES.map(function (p) {
      return '<li><a data-wa="Hola Rosse Cab\'s, quiero cotizar rosas de exportación para ' + esc(p[0]) + '.">' + esc(p[0]) + '</a></li>';
    }).join('');
  })();

  // ═════════════════════════════════════════════════════════════════
  //  GALERÍA + FOTO AMPLIADA
  // ═════════════════════════════════════════════════════════════════
  var gal = $('#gal'), lb = $('#lb');
  var fig = function (u, i) { return '<figure class="rv" style="--i:' + (i % 6) + '"><img src="' + u + '" alt="Cultivo de Rosse Cab\'s en Tupigachi, foto ' + (i + 1) + '" loading="lazy" decoding="async" width="1100" height="1467" data-lb></figure>'; };
  gal.innerHTML = FOTOS.map(function (n, i) { return fig('/img/rosas/foto-' + ('0' + n).slice(-2) + '.webp', i); }).join('');
  // Fotos nuevas: sube extra-1.jpg, extra-2.jpg... a img/rosas/ y aparecen solas
  BH.sondearFotos('/img/rosas/', 'extra', function (l) { l.forEach(function (u, i) { gal.insertAdjacentHTML('afterbegin', fig(u, i)); }); BH.revelar(gal); });
  function abrirLb(src, alt) { $('#lb-img').src = src; $('#lb-img').alt = alt || ''; lb.showModal(); }
  gal.addEventListener('click', function (e) { var im = e.target.closest('[data-lb]'); if (im) abrirLb(im.src, im.alt); });
  lb.addEventListener('click', function () { lb.close(); });

  // ═════════════════════════════════════════════════════════════════
  //  VITRINA HOLOGRÁFICA (sin cámara funciona con dedo o mouse)
  //  La cámara y la inteligencia de la mano se cargan SOLO al tocar el botón (js/holo.js)
  // ═════════════════════════════════════════════════════════════════
  $('#vt-ch').innerHTML = BH.pose('rin-sorpresa');
  var obj = $('#holo-obj'), escena = $('#holo-escena'), imgs = $$('.holo-img', obj), nombre = $('#holo-nombre'), pedir = $('#holo-pedir'), gestoEl = $('#holo-gesto');
  var H = { idx: 0, rx: -6, ry: 0, z: 1, congelada: false, auto: true };
  var objetivo = { rx: -6, ry: 0, z: 1 };
  function aplicar() { obj.style.transform = 'rotateX(' + H.rx.toFixed(2) + 'deg) rotateY(' + H.ry.toFixed(2) + 'deg) scale(' + H.z.toFixed(3) + ')'; obj.style.setProperty('--gy', H.ry.toFixed(1)); }
  function poner(i, dir) {
    H.idx = (i + VARIEDADES.length) % VARIEDADES.length;
    var v = VARIEDADES[H.idx];
    obj.classList.remove('sale-izq', 'sale-der'); void obj.offsetWidth;
    obj.classList.add(dir < 0 ? 'sale-izq' : 'sale-der');
    setTimeout(function () {
      imgs.forEach(function (im) { im.src = holoSrc(v); });
      $('#holo-img').alt = 'Rosa ' + v.n + ' en holograma';
      obj.classList.remove('sale-izq', 'sale-der');
    }, 260);
    nombre.textContent = v.n; escena.style.setProperty('--hc', v.hex);
    pedir.setAttribute('data-wa', msgPedir(v)); BH.enlazar(escena);
  }
  // animación suave hacia el objetivo
  var corriendo = false, visible = false, t0 = performance.now();
  function bucle(now) {
    if (!visible || doc.hidden) { corriendo = false; return; }
    corriendo = true; requestAnimationFrame(bucle);
    if (H.auto && !H.congelada && !quieto()) objetivo.ry = Math.sin((now - t0) / 1800) * 28;
    if (!H.congelada) { H.rx += (objetivo.rx - H.rx) * .15; H.ry += (objetivo.ry - H.ry) * .15; H.z += (objetivo.z - H.z) * .15; }
    aplicar(); particulas(now);
  }
  function arrancar() { if (!corriendo && visible) requestAnimationFrame(bucle); }
  // Arrastrar con dedo o mouse, pellizcar o rueda para acercar
  var punteros = {}, base = null, autoT = 0;
  function pausaAuto() { H.auto = false; clearTimeout(autoT); autoT = setTimeout(function () { H.auto = true; }, 5000); }
  escena.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button, a')) return;
    escena.setPointerCapture(e.pointerId); punteros[e.pointerId] = [e.clientX, e.clientY];
    base = { rx: objetivo.rx, ry: objetivo.ry, z: objetivo.z, x: e.clientX, y: e.clientY, d: dist() }; pausaAuto();
  });
  function dist() { var k = Object.keys(punteros); if (k.length < 2) return 0; var a = punteros[k[0]], b = punteros[k[1]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  escena.addEventListener('pointermove', function (e) {
    if (!punteros[e.pointerId] || !base || H.camara) return;
    punteros[e.pointerId] = [e.clientX, e.clientY];
    var n = Object.keys(punteros).length;
    if (n >= 2) { var d = dist(); if (base.d) objetivo.z = Math.max(.6, Math.min(1.8, base.z * d / base.d)); else base.d = d; }
    else { objetivo.ry = Math.max(-75, Math.min(75, base.ry + (e.clientX - base.x) * .45)); objetivo.rx = Math.max(-35, Math.min(35, base.rx - (e.clientY - base.y) * .3)); }
    pausaAuto();
  });
  function soltar(e) { delete punteros[e.pointerId]; base = Object.keys(punteros).length ? { rx: objetivo.rx, ry: objetivo.ry, z: objetivo.z, x: e.clientX, y: e.clientY, d: 0 } : null; }
  escena.addEventListener('pointerup', soltar); escena.addEventListener('pointercancel', soltar);
  escena.addEventListener('wheel', function (e) { if (!e.ctrlKey && Math.abs(e.deltaY) < 1) return; e.preventDefault(); objetivo.z = Math.max(.6, Math.min(1.8, objetivo.z - e.deltaY * .0015)); pausaAuto(); }, { passive: false });
  escena.addEventListener('click', function (e) { var b = e.target.closest('[data-holo]'); if (!b) return; poner(H.idx + (b.getAttribute('data-holo') === 'next' ? 1 : -1), b.getAttribute('data-holo') === 'next' ? 1 : -1); pausaAuto(); });
  escena.tabIndex = 0; escena.setAttribute('aria-label', 'Holograma de la rosa. Usa las flechas para girar y cambiar de variedad.');
  escena.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); if (e.shiftKey) objetivo.ry += k === 'ArrowLeft' ? -15 : 15; else poner(H.idx + (k === 'ArrowRight' ? 1 : -1), k === 'ArrowRight' ? 1 : -1); pausaAuto(); }
    if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); objetivo.rx += k === 'ArrowUp' ? 8 : -8; pausaAuto(); }
    if (k === '+' || k === '=') objetivo.z = Math.min(1.8, objetivo.z + .1);
    if (k === '-') objetivo.z = Math.max(.6, objetivo.z - .1);
  });

  // Partículas que suben del proyector
  var pc = $('#holo-part'), px = pc.getContext('2d'), PP = [];
  function particulas() {
    if (BH.lite || quieto()) { if (PP.length) { PP = []; px.clearRect(0, 0, pc.width, pc.height); } return; }
    var w = pc.clientWidth, h = pc.clientHeight; if (pc.width !== w || pc.height !== h) { pc.width = w; pc.height = h; }
    px.clearRect(0, 0, w, h);
    if (PP.length < 40) PP.push({ x: w / 2 + (Math.random() - .5) * w * .5, y: h * .86, v: .4 + Math.random() * 1.2, s: 1 + Math.random() * 2.2, a: 1 });
    px.fillStyle = getComputedStyle(escena).getPropertyValue('--hc') || '#ff3d9a';
    PP = PP.filter(function (p) { p.y -= p.v; p.a -= .008; px.globalAlpha = Math.max(0, p.a); px.fillRect(p.x, p.y, p.s, p.s); return p.a > 0; });
    px.globalAlpha = 1;
  }
  // Solo se anima cuando la vitrina se ve
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) arrancar(); else if (window.HOLO) window.HOLO.apagar('fuera'); }, { threshold: .05 }).observe($('#holo'));
  else { visible = true; arrancar(); }
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) { if (window.HOLO) window.HOLO.apagar('oculta'); } else arrancar(); });

  // Controles que usa holo.js (la mano)
  var gestoT = 0;
  var CTRL = {
    girar: function (rx, ry) { objetivo.rx = rx; objetivo.ry = ry; H.auto = false; },
    zoom: function (z) { objetivo.z = Math.max(.6, Math.min(1.8, z)); },
    zoomActual: function () { return objetivo.z; },
    congelar: function (si) { H.congelada = si; escena.classList.toggle('congelada', si); },
    cambiar: function (dir) { poner(H.idx + dir, dir); },
    pedir: function () { pedir.hidden = false; pedir.classList.remove('salta'); void pedir.offsetWidth; pedir.classList.add('salta'); var r = pedir.getBoundingClientRect(); BH.burst(r.left + r.width / 2, r.top, '¡PÍDELA!', '#39ff9e'); },
    gesto: function (txt) { gestoEl.textContent = txt; gestoEl.classList.add('on'); clearTimeout(gestoT); gestoT = setTimeout(function () { gestoEl.classList.remove('on'); }, 1400); },
    estado: function (txt) { $('#holo-estado').textContent = txt; },
    camara: function (on) {
      H.camara = on; H.auto = !on; escena.classList.toggle('con-mano', on);
      $('#holo-on').hidden = on; $('#holo-off').hidden = !on; $('#holo-cam').hidden = !on;
      if (!on) { CTRL.congelar(false); objetivo.rx = -6; objetivo.z = 1; }
    },
    lite: function () { return BH.lite; },
  };
  window.ROSAS.ctrl = CTRL;
  $('#holo-on').addEventListener('click', function () {
    CTRL.estado('Cargando la magia… (solo la primera vez tarda un poco)');
    $('#holo-on').disabled = true;
    import('/js/holo.js').then(function (m) { return m.encender(CTRL); }).catch(function () {
      CTRL.estado('No se pudo cargar. Gira la rosa con el dedo o el mouse.');
    }).then(function () { $('#holo-on').disabled = false; });
  });
  $('#holo-off').addEventListener('click', function () { if (window.HOLO) window.HOLO.apagar('boton'); });
  pedir.setAttribute('data-wa', msgPedir(VARIEDADES[0]));
  aplicar();
  BH.enlazar(doc); BH.revelar(doc); BH.tilt(doc);
})();
