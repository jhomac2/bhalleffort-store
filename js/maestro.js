// ═══════════════════════════════════════════════════════════════════
//  MAESTRO LUIS · galería de obras
//  Las fotos se suben a la carpeta img/maestro/ con los nombres
//  obra-1.jpg, obra-2.jpg, obra-3.jpg ... (en orden, sin saltarse números).
//  Aparecen solas aquí. Mientras no haya fotos se ven espacios de ejemplo.
// ═══════════════════════════════════════════════════════════════════
(function () {
  var g = document.querySelector('#ogrid');
  var ESPACIOS = [['bridge', 'Puentes'], ['culvert', 'Alcantarillas'], ['leaf', 'Jardinería'], ['hard-hat', 'Construcción'], ['pencil-ruler', 'Planos'], ['hammer', 'Obras en general']];
  function vacios(desde) {
    return ESPACIOS.slice(desde).map(function (e) {
      return '<div class="ob vacio rv in">' + ic(e[0]) + '<b>' + e[1] + '</b><small>Foto de la obra próximamente</small></div>';
    }).join('');
  }
  g.innerHTML = vacios(0);
  sondearFotos('/img/maestro/', 'obra', function (lista) {
    if (!lista.length) return;
    var fotos = lista.map(function (u, i) { return '<div class="ob nuevo"><img src="' + u + '" alt="Obra del Maestro Luis, foto ' + (i + 1) + '" loading="lazy" decoding="async" data-lb></div>'; }).join('');
    // Las fotos reales reemplazan a los espacios de ejemplo (si hay pocas, quedan algunos espacios al final)
    g.innerHTML = fotos + vacios(Math.min(lista.length, ESPACIOS.length));
  });

  // Cinta de obra
  var P = ['Planos', 'Puentes', 'Alcantarillas', 'Jardinería', 'Construcción', 'Obras en general'], c = P.map(function (x) { return '<span>' + x + '</span>'; }).join('');
  document.querySelector('#tape').innerHTML = c + c + c + c;
  // Cotizador rápido: arma el mensaje y abre WhatsApp
  document.querySelector('#qform').addEventListener('submit', function (e) {
    e.preventDefault();
    var tipo = document.querySelector('#qtipo').value, lugar = document.querySelector('#qlugar').value.trim();
    window.open(waLink('Hola Maestro Luis, quiero cotizar: ' + tipo + (lugar ? ' en ' + lugar : '') + '.'), '_blank', 'noopener');
  });
  // Llamar: usa el mismo número del WhatsApp
  document.querySelectorAll('[data-call]').forEach(function (a) { a.href = 'tel:+' + BH.whatsapp; });
  // Escena con profundidad: las capas se mueven un poco con el ratón
  var sc = document.querySelector('#scene');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelector('.hero-m').addEventListener('pointermove', function (e) {
      var x = e.clientX / innerWidth - .5;
      sc.querySelectorAll('svg').forEach(function (s) { s.style.transform = 'translateX(' + (-x * s.getAttribute('data-depth')).toFixed(1) + 'px)'; });
    });
  }
})();
