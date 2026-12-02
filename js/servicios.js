// Búsqueda y filtro por categoría; el número de resultados se anuncia al lector de pantalla.
const buscar = document.querySelector('#buscar');
const botones = [...document.querySelectorAll('[data-filtro]')];
const resultado = document.querySelector('#resultado');
let categoria = 'todos';

// Quita tildes para que "cabana" encuentre "Cabaña".
const normalizar = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function filtrar() {
  const texto = normalizar(buscar.value.trim());
  let total = 0;
  document.querySelectorAll('.categoria').forEach((seccion) => {
    let visibles = 0;
    seccion.querySelectorAll('.servicio').forEach((tarjeta) => {
      const coincide = (categoria === 'todos' || categoria === seccion.id) &&
        normalizar(tarjeta.querySelector('h3').textContent + ' ' + tarjeta.querySelector('p').textContent).includes(texto);
      tarjeta.hidden = !coincide;
      if (coincide) visibles++;
    });
    seccion.hidden = visibles === 0;
    total += visibles;
  });
  resultado.textContent = total === 0
    ? 'No hay servicios con esa búsqueda. Prueba otra palabra o elige «Todos».'
    : total === 1 ? '1 servicio encontrado.' : `${total} servicios encontrados.`;
}

document.querySelector('#filtros').hidden = false;
buscar.addEventListener('input', filtrar);
botones.forEach((boton) => boton.addEventListener('click', () => {
  categoria = boton.dataset.filtro;
  botones.forEach((b) => b.setAttribute('aria-pressed', b === boton));
  filtrar();
}));
filtrar();
