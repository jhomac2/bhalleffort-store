// Página de inicio: pone los personajes en cada puerta.
(function () {
  document.querySelectorAll('[data-skin]').forEach(function (el) { el.innerHTML = BH.chibi(el.getAttribute('data-skin'), 'saluda'); });
  // Estallido al entrar a una sección
  document.querySelectorAll('.mundo').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      if (BH.lite || ev.metaKey || ev.ctrlKey) return;
      ev.preventDefault();
      BH.burst(ev.clientX, ev.clientY, '¡VAMOS!'); BH.chispas(ev.clientX, ev.clientY, 18);
      a.classList.add('entrando');
      setTimeout(function () { location.href = a.href; }, 420);
    });
  });
})();
// Al volver con el botón «atrás» la tarjeta no debe quedar brillando
addEventListener('pageshow', function () { document.querySelectorAll('.mundo.entrando').forEach(function (a) { a.classList.remove('entrando'); }); });
