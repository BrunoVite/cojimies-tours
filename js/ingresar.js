// Inicio de sesión simulado: solo recuerda el correo durante la visita.
const formulario = document.querySelector('#formulario');
const exito = document.querySelector('#exito');
const { correo, clave } = formulario.elements;
const verClave = document.querySelector('#ver-clave');

verClave.addEventListener('click', () => {
  const mostrar = clave.type === 'password';
  clave.type = mostrar ? 'text' : 'password';
  verClave.setAttribute('aria-pressed', mostrar);
});

const validar = crearValidador(formulario, {
  correo: reglaCorreo,
  clave: (c) => c.value.length >= 8 ? '' : 'La contraseña debe tener al menos 8 caracteres.',
});

formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  exito.textContent = '';
  if (!validar()) return;
  memoria.guardar('correo', correo.value.trim());
  clave.value = '';
  exito.textContent = 'Ingreso simulado correcto. Tu correo aparecerá ya escrito al reservar.';
  exito.focus();
});
