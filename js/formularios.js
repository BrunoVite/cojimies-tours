// Validación compartida: mensaje junto a cada campo y resumen con enlaces al inicio.
function crearValidador(formulario, reglas) {
  const resumen = document.querySelector('#resumen-errores');
  const lista = resumen.querySelector('ul');
  const campo = (id) => formulario.querySelector('#' + id);

  function revisar(id) {
    const control = campo(id);
    const mensaje = reglas[id](control);
    const error = document.querySelector('#error-' + id);
    const ayuda = document.querySelector('#ayuda-' + id);
    error.textContent = mensaje;
    error.hidden = !mensaje;
    control.setAttribute('aria-invalid', Boolean(mensaje));
    const descripciones = [ayuda && ayuda.id, mensaje && error.id].filter(Boolean).join(' ');
    if (descripciones) control.setAttribute('aria-describedby', descripciones);
    else control.removeAttribute('aria-describedby');
    return mensaje;
  }

  function pintarResumen(errores) {
    lista.replaceChildren(...errores.map(([id, mensaje]) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + id;
      a.textContent = mensaje;
      a.addEventListener('click', (e) => { e.preventDefault(); campo(id).focus(); });
      li.append(a);
      return li;
    }));
    resumen.hidden = errores.length === 0;
  }

  const todos = () => Object.keys(reglas).map((id) => [id, revisar(id)]).filter(([, m]) => m);

  // Los campos con error se vuelven a revisar mientras la persona corrige
  // (cambiar el servicio también puede resolver el error de fecha o de personas).
  const corregir = () => {
    const conError = Object.keys(reglas).filter((id) => campo(id).getAttribute('aria-invalid') === 'true');
    if (!conError.length) return;
    conError.forEach(revisar);
    if (!resumen.hidden) {
      pintarResumen(Object.keys(reglas)
        .map((id) => [id, document.querySelector('#error-' + id).textContent]).filter(([, m]) => m));
    }
  };
  formulario.addEventListener('input', corregir);
  formulario.addEventListener('change', corregir);

  return function validar() {
    const errores = todos();
    pintarResumen(errores);
    if (errores.length) resumen.focus();
    return errores.length === 0;
  };
}

const reglaCorreo = (c) => {
  const v = c.value.trim();
  if (!v) return 'Escribe tu correo electrónico.';
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Escribe un correo válido, por ejemplo ana@correo.com.';
};

// El almacenamiento puede estar bloqueado: el formulario debe funcionar igual.
const memoria = {
  leer(clave) { try { return sessionStorage.getItem(clave) || ''; } catch (e) { return ''; } },
  guardar(clave, valor) { try { sessionStorage.setItem(clave, valor); } catch (e) { /* sin guardar */ } },
};
