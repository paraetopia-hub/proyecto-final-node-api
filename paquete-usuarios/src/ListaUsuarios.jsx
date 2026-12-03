import { TarjetaUsuario } from './TarjetaUsuario.jsx';

/**
 * Lista de usuarios. Gestiona por sí misma los estados vacío, cargando y error:
 * el contenedor no tiene que decidir qué pintar, solo pasar los datos.
 *
 * @param {object} props
 * @param {Array<object>} [props.usuarios=[]] Usuarios que llegan del hook.
 * @param {boolean} [props.cargando=false] Muestra el mensaje de carga.
 * @param {string|null} [props.error=null] Mensaje de error; tiene prioridad sobre el resto.
 * @param {string} [props.titulo='Listado de usuarios'] Título de la sección (visible o solo accesible).
 * @param {boolean} [props.mostrarTitulo=true] Si es false, el título queda solo para lectores de pantalla.
 * @param {string} [props.mensajeVacio] Texto del estado inicial.
 * @param {string} [props.mensajeCargando='Cargando usuarios…'] Texto mientras se espera la API.
 * @param {string} [props.className=''] Clases extra para personalizar desde la app.
 */
export function ListaUsuarios({
  usuarios = [],
  cargando = false,
  error = null,
  titulo = 'Listado de usuarios',
  mostrarTitulo = true,
  mensajeVacio = "Pulsa 'Mostrar usuarios' para cargar la lista.",
  mensajeCargando = 'Cargando usuarios…',
  className = '',
}) {
  let contenido;

  if (error) {
    contenido = (
      <p className="lista-usuarios__error" role="alert">
        {error}
      </p>
    );
  } else if (cargando) {
    contenido = <p className="lista-usuarios__estado">{mensajeCargando}</p>;
  } else if (usuarios.length === 0) {
    contenido = <p className="lista-usuarios__vacio">{mensajeVacio}</p>;
  } else {
    contenido = (
      <ul className="lista-usuarios">
        {usuarios.map((usuario) => (
          // key = id: React reconcilia por identidad y no por posición.
          <TarjetaUsuario key={usuario.id} usuario={usuario} />
        ))}
      </ul>
    );
  }

  return (
    // La sección se anuncia por su nombre con aria-label: no hace falta generar un id.
    <section
      className={['lista-usuarios__seccion', className].filter(Boolean).join(' ')}
      aria-label={titulo}
      aria-live="polite"
      aria-busy={cargando}
    >
      {/* El encabezado siempre existe: si no se quiere ver, se oculta visualmente
          pero se mantiene en el árbol de accesibilidad (el orden h1 -> h2 -> h3 importa). */}
      <h2 className={mostrarTitulo ? 'lista-usuarios__titulo' : 'visualmente-oculta'}>
        {titulo}
      </h2>
      {contenido}
    </section>
  );
}
