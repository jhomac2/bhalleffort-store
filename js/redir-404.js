// Enlaces de la tienda anterior -> rutas nuevas
(function () {
  var mapa = {
    '/politicas.html': '#/legal/terminos', '/cookies.html': '#/legal/cookies', '/rifas.html': '#/',
    '/contacto.html': '#/', '/quienes-somos.html': '#/', '/ropa.html': '#/', '/varios.html': '#/varios',
    '/programas.html': '#/streaming', '/promociones.html': '#/', '/pedidos-temu.html': '#/importados'
  };
  var destino = mapa[location.pathname.replace(/\/+$/, '').toLowerCase()];
  if (destino) location.replace('/tienda.html' + destino);
})();
