// Aplica el tema antes de dibujar la página: el guardado o el del sistema.
(function () {
  var guardado = null;
  try { guardado = localStorage.getItem('tema'); } catch (e) { /* almacenamiento bloqueado */ }
  var oscuro = guardado ? guardado === 'oscuro' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.tema = oscuro ? 'oscuro' : 'claro';
  document.documentElement.classList.add('con-js');
})();
