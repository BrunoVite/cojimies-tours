// Formulario de reserva en dos pasos: validar, revisar y confirmar.
const formulario = document.querySelector('#formulario');
const revision = document.querySelector('#revision');
const exito = document.querySelector('#exito');
const { servicio, fecha, correo } = formulario.elements;

const dos = (n) => String(n).padStart(2, '0');
const ahora = new Date();
const hoy = `${ahora.getFullYear()}-${dos(ahora.getMonth() + 1)}-${dos(ahora.getDate())}`;
fecha.min = hoy;

// Rellena el servicio elegido en la página anterior y el correo ya escrito al ingresar.
const pedido = new URLSearchParams(location.search).get('servicio');
if ([...servicio.options].some((o) => o.value === pedido)) servicio.value = pedido;
correo.value = memoria.leer('correo');

const validar = crearValidador(formulario, {
  nombre: (c) => /^\s*\S{2,}\s+\S{2,}/.test(c.value) ? '' : 'Escribe tu nombre y tu apellido.',
  correo: reglaCorreo,
  telefono: (c) => /^09\d{8}$/.test(c.value.replace(/\s/g, '')) ? '' : 'Escribe un celular de 10 dígitos que empiece con 09.',
  servicio: (c) => c.value ? '' : 'Elige un servicio de la lista.',
  fecha: (c) => {
    if (!c.value) return 'Elige una fecha completa.';
    if (c.value < hoy) return 'La fecha ya pasó. Elige hoy o una fecha posterior.';
    const mes = Number(c.value.slice(5, 7));
    if (servicio.value === 'ballenas' && (mes < 6 || mes > 9)) return 'Para ver ballenas elige una fecha entre junio y septiembre.';
    return '';
  },
  personas: (c) => {
    const n = Number(c.value);
    if (!Number.isInteger(n) || n < 1 || n > 10) return 'Escribe un número de personas del 1 al 10.';
    return servicio.value === 'cabana' && n > 4 ? 'La cabaña admite hasta 4 personas. Reduce el número o elige otro servicio.' : '';
  },
  acepto: (c) => c.checked ? '' : 'Marca la casilla para que podamos contactarte.',
});

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  exito.textContent = '';
  if (!validar()) return;
  const datos = [
    ['Nombre', formulario.elements.nombre.value.trim()],
    ['Correo', correo.value.trim()],
    ['Celular', formulario.elements.telefono.value.trim()],
    ['Servicio', servicio.selectedOptions[0].textContent],
    ['Fecha', fecha.value.split('-').reverse().join('/')],
    ['Personas', formulario.elements.personas.value],
    ['Comentario', formulario.elements.comentario.value.trim() || 'Ninguno'],
  ];
  revision.querySelector('dl').replaceChildren(...datos.flatMap(([titulo, valor]) => {
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = titulo;
    dd.textContent = valor; // textContent evita insertar HTML escrito por la persona
    return [dt, dd];
  }));
  formulario.hidden = true;
  revision.hidden = false;
  revision.querySelector('h2').focus();
});

document.querySelector('#editar').addEventListener('click', () => {
  revision.hidden = true;
  formulario.hidden = false;
  formulario.elements.nombre.focus();
});

document.querySelector('#confirmar').addEventListener('click', () => {
  revision.hidden = true;
  formulario.reset();
  formulario.querySelectorAll('[aria-invalid]').forEach((c) => c.removeAttribute('aria-invalid'));
  formulario.hidden = false;
  exito.textContent = 'Reserva registrada en el prototipo. No se envió ningún dato.';
  exito.focus();
});
