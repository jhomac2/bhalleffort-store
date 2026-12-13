// Seguridad: el panel no se deja abrir dentro de otra página (evita engaños con clics ocultos)
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) { /* bloqueado: queda oculto */ }
}
