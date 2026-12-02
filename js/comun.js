// Botón de modo claro/oscuro y menú para teléfonos.
const raiz = document.documentElement;
const botonTema = document.querySelector('#boton-tema');
const botonMenu = document.querySelector('#boton-menu');
const menu = document.querySelector('#menu');

botonTema.hidden = false;
botonTema.setAttribute('aria-pressed', raiz.dataset.tema === 'oscuro');
botonTema.addEventListener('click', () => {
  const oscuro = raiz.dataset.tema !== 'oscuro';
  raiz.dataset.tema = oscuro ? 'oscuro' : 'claro';
  botonTema.setAttribute('aria-pressed', oscuro);
  try { localStorage.setItem('tema', raiz.dataset.tema); } catch (e) { /* sin guardar */ }
});

botonMenu.hidden = false;
function abrirMenu(abierto) {
  menu.classList.toggle('abierto', abierto);
  botonMenu.setAttribute('aria-expanded', abierto);
}
botonMenu.addEventListener('click', () => abrirMenu(botonMenu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && botonMenu.getAttribute('aria-expanded') === 'true') {
    abrirMenu(false);
    botonMenu.focus();
  }
});
