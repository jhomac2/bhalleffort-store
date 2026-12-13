// ═══════════════════════════════════════════════════════════════════
//  CONTRATISTA · MAESTRO LUIS
//  Fotos de obras: súbelas a img/maestro/ con los nombres obra-1.jpg,
//  obra-2.jpg, obra-3.jpg... (en orden). Aparecen solas en «Nuestros trabajos».
// ═══════════════════════════════════════════════════════════════════
(function () {
  'use strict';
  var BH = window.BH, doc = document, $ = function (s) { return doc.querySelector(s); };
  var TIPOS = [['hard-hat', 'Construcción'], ['pencil-ruler', 'Planos'], ['bridge', 'Puente'], ['culvert', 'Alcantarilla'], ['leaf', 'Jardinería'], ['wrench', 'Otra obra']];

  // Cinta de precaución
  var c = ['Planos', 'Puentes', 'Alcantarillas', 'Jardinería', 'Construcción', 'Obras en general'].map(function (x) { return '<span>⚠ ' + x + '</span>'; }).join('');
  $('#o-cinta').innerHTML = c + c + c;

  // Cotizador
  $('#o-tipos').innerHTML = TIPOS.map(function (t, i) {
    return '<label><input type="radio" name="tipo" value="' + BH.esc(t[1]) + '"' + (i === 0 ? ' checked' : '') + '><span>' + BH.ic(t[0]) + t[1] + '</span></label>';
  }).join('');
  $('#o-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var tipo = (doc.querySelector('[name=tipo]:checked') || {}).value || 'una obra';
    var lugar = $('#o-lugar').value.trim(), det = $('#o-det').value.trim();
    BH.abrirWa('Hola Maestro Luis, quiero cotizar: ' + tipo + (lugar ? ' en ' + lugar : '') + '.' + (det ? '\nDetalle: ' + det : ''));
  });

  // Trabajos: espacios de ejemplo hasta que haya fotos
  var g = $('#o-obras'), ESPACIOS = [['bridge', 'Puentes'], ['culvert', 'Alcantarillas'], ['leaf', 'Jardinería'], ['hard-hat', 'Construcción'], ['pencil-ruler', 'Planos'], ['hammer', 'Obras en general']];
  function vacios(desde) {
    return ESPACIOS.slice(desde).map(function (e, i) { return '<div class="o-ob vacio rv" style="--i:' + i + '">' + BH.ic(e[0]) + '<b>' + e[1] + '</b><small>Foto de la obra próximamente</small></div>'; }).join('');
  }
  g.innerHTML = vacios(0);
  BH.sondearFotos('/img/maestro/', 'obra', function (lista) {
    if (!lista.length) return;
    g.innerHTML = lista.map(function (u, i) { return '<figure class="o-ob rv" style="--i:' + (i % 6) + '"><img src="' + u + '" alt="Obra del Maestro Luis, foto ' + (i + 1) + '" loading="lazy" decoding="async"></figure>'; }).join('') + vacios(Math.min(lista.length, ESPACIOS.length));
    BH.revelar(g);
  });
  var lb = $('#o-lb');
  g.addEventListener('click', function (e) { var im = e.target.closest('img'); if (!im) return; $('#o-lb-img').src = im.src; lb.showModal(); });
  lb.addEventListener('click', function () { lb.close(); });

  BH.enlazar(doc); BH.revelar(doc); BH.tilt(doc);
})();
