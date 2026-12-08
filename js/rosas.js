// ═══════════════════════════════════════════════════════════════════
//  ROSSE CAB'S · variedades y fotos (edita aquí, no hace falta tocar el HTML)
// ═══════════════════════════════════════════════════════════════════
(function () {
  // Variedades: nombre, foto (carpeta img/rosas/), color que se ve en la etiqueta
  var VARIEDADES = [
    { n: "Pink Xpression", f: 'var-pink-xpression.webp', c: 'Rosa fucsia' },
    { n: 'Mondial', f: 'var-mondial.webp', c: 'Blanco crema' },
    { n: 'Explorer', f: 'var-explorer.webp', c: 'Rojo intenso' },
    { n: 'Mandarin Xpression', f: 'var-mandarin-xpression.webp', c: 'Naranja durazno' },
    { n: 'Be Sweet', f: 'var-be-sweet.webp', c: 'Rosa suave' },
    { n: 'Mandala', f: 'var-mandala.webp', c: 'Rosa claro' },
  ];
  var PRECIO_NACIONAL = '$2'; // por bonche de 25

  // Fotos de la galería: número de archivo (foto-NN.webp) y grupo (flores, cultivo o equipo)
  var FOTOS = [
    [2, 'flores'], [9, 'equipo'], [4, 'flores'], [12, 'cultivo'], [1, 'flores'], [8, 'equipo'], [6, 'flores'], [21, 'cultivo'],
    [11, 'equipo'], [14, 'flores'], [3, 'flores'], [19, 'cultivo'], [16, 'equipo'], [13, 'flores'], [20, 'equipo'], [5, 'flores'],
    [10, 'cultivo'], [17, 'equipo'], [23, 'flores'], [22, 'cultivo'], [18, 'equipo'], [7, 'flores'], [24, 'equipo'], [15, 'flores'],
  ];
  var ALTS = { flores: 'Rosas de Rosse Cab\'s', cultivo: 'Cultivo de rosas en invernadero, Tupigachi', equipo: 'Equipo de Rosse Cab\'s trabajando con las rosas' };

  var $ = function (s) { return document.querySelector(s); };

  // ── Variedades ──
  var modo = 'nac', grid = $('#vgrid');
  function msg(v) { return modo === 'nac' ? 'Hola Rosse Cab\'s, quiero rosas ' + v.n + ' para mercado nacional (bonche de 25 a ' + PRECIO_NACIONAL + ').' : 'Hola Rosse Cab\'s, quiero cotizar rosas ' + v.n + ' de exportación.'; }
  function pintar() {
    grid.innerHTML = VARIEDADES.map(function (v, i) {
      return '<article class="vc rv in" data-tilt="5" style="--i:' + i + '"><img src="/img/rosas/' + v.f + '" alt="Rosa ' + v.n + ', ' + v.c.toLowerCase() + '" loading="lazy" width="1000" height="800" data-lb>' +
        '<div class="vb"><h3>' + v.n + '</h3><div class="pr">' + (modo === 'nac' ? '<b>' + PRECIO_NACIONAL + '</b><small>bonche de 25 · nacional</small>' : '<b style="font-size:1.25rem">Cotiza</b><small>exportación</small>') + '</div>' +
        '<a class="btn btn-main btn-sm" href="' + waLink(msg(v)) + '" target="_blank" rel="noopener">' + ic('whatsapp', 'fill') + ' Pedir ' + v.n + '</a></div></article>';
    }).join('');
    activarTilt(grid);
  }
  pintar();
  $('#seg').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]'); if (!b) return;
    modo = b.getAttribute('data-v'); $('#seg').setAttribute('data-v', modo);
    $('#seg').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    pintar();
  });

  // ── Galería ──
  var mas = $('#masonry');
  function fig(src, g, alt, nuevo) { return '<figure data-g="' + g + '"' + (nuevo ? ' class="new"' : '') + '><img src="' + src + '" alt="' + alt + '" loading="lazy" decoding="async" data-lb></figure>'; }
  mas.innerHTML = FOTOS.map(function (p) { var n = ('0' + p[0]).slice(-2); return fig('/img/rosas/foto-' + n + '.webp', p[1], ALTS[p[1]]); }).join('');
  // Fotos nuevas: sube extra-1.jpg, extra-2.jpg... a la carpeta img/rosas/ y aparecen solas
  sondearFotos('/img/rosas/', 'extra', function (lista) { lista.forEach(function (u) { mas.insertAdjacentHTML('afterbegin', fig(u, 'flores', ALTS.flores, true)); }); });
  $('#filt').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f');
    $('#filt').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    mas.querySelectorAll('figure').forEach(function (x) { x.hidden = !(f === 'todas' || x.getAttribute('data-g') === f); });
  });

  // ── Pila 3D de variedades (se mueve sola; toca una para traerla al frente) ──
  var deck = $('#deck'), act = 0, tm;
  deck.insertAdjacentHTML('afterbegin', VARIEDADES.map(function (v, i) { return '<div class="dk" data-i="' + i + '"><img src="/img/rosas/' + v.f + '" alt="" width="1000" height="800"' + (i < 3 ? '' : ' loading="lazy"') + '></div>'; }).join(''));
  var cards = deck.querySelectorAll('.dk');
  function poner() {
    cards.forEach(function (c, i) { c.setAttribute('data-p', (i - act + VARIEDADES.length) % VARIEDADES.length); });
    $('#dktag').innerHTML = 'Variedad: <b>' + VARIEDADES[act].n + '</b>';
  }
  function auto() { clearInterval(tm); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tm = setInterval(function () { act = (act + 1) % VARIEDADES.length; poner(); }, 3200); }
  deck.addEventListener('click', function (e) { var c = e.target.closest('.dk'); if (!c) return; act = +c.getAttribute('data-i'); poner(); auto(); });
  poner(); auto();
  // Cinta con los nombres
  var nombres = VARIEDADES.map(function (v) { return '<span>' + v.n + '</span>'; }).join('') + '<span>Tierra de Dios</span><span>Roses that tell your story</span>';
  $('#marq').innerHTML = nombres + nombres + nombres + nombres;

  // ── Pétalos que caen ──
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var cols = ['#ff9bb8', '#ff6b9a', '#ffc2d1', '#f0c987', '#ff4f86'], h = '';
    for (var i = 0; i < 16; i++) {
      h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (12 + Math.random() * 20).toFixed(0) + 'px;--d:' + (11 + Math.random() * 10).toFixed(1) + 's;--w:-' + (Math.random() * 14).toFixed(1) + 's;--x:' + (-80 + Math.random() * 160).toFixed(0) + 'px;--c:' + cols[i % cols.length] + '">' + ic('petal') + '</span>';
    }
    $('#petals').innerHTML = h;
  }
})();
