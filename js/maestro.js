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
})();
