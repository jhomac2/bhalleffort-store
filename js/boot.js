// Arranque rápido de Math Store: pide los productos mientras cargan los demás archivos.
document.documentElement.classList.add('js');
window.__bh = { productos: fetch('/productos.json', { cache: 'no-cache' }), ajustes: fetch('/ajustes.json', { cache: 'no-cache' }) };
window.__bh.productos.catch(function () {}); window.__bh.ajustes.catch(function () {});
