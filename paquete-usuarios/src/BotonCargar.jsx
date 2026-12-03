/**
 * Botón de acción del listado. Es un `<button>` real: funciona con teclado y
 * los lectores de pantalla lo anuncian.
 *
 * @param {object} props
 * @param {string} [props.texto='Mostrar usuarios'] Etiqueta en reposo.
 * @param {string} [props.textoCargando='Cargando…'] Etiqueta mientras carga.
 * @param {boolean} [props.cargando=false] Si es true, muestra el texto de carga y deshabilita.
 * @param {boolean} [props.deshabilitado=false] Deshabilita el botón sin estar cargando.
 * @param {() => void} [props.onClick=() => {}] Acción que dispara la carga.
 * @param {'button'|'submit'|'reset'} [props.type='button'] Tipo nativo del botón.
 * @param {string} [props.className=''] Clases extra para personalizar desde la app.
 */
export function BotonCargar({
  texto = 'Mostrar usuarios',
  textoCargando = 'Cargando…',
  cargando = false,
  deshabilitado = false,
  onClick = () => {},
  type = 'button',
  className = '',
}) {
  const bloqueado = cargando || deshabilitado;

  return (
    <button
      type={type}
      className={['boton-cargar', className].filter(Boolean).join(' ')}
      onClick={onClick}
      disabled={bloqueado}
      aria-busy={cargando}
    >
      {cargando ? textoCargando : texto}
    </button>
  );
}
