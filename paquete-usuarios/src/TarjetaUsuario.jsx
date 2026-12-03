import { useState } from 'react';

/** Convierte 'AAAA-MM-DD' en 'DD/MM/AAAA' sin pasar por Date (evita desfases de zona). */
function formatearFecha(fecha = '') {
  const partes = String(fecha).split('-');
  if (partes.length !== 3) return '';
  const [anio, mes, dia] = partes;
  return `${dia}/${mes}/${anio}`;
}

/**
 * Una tarjeta del listado: foto (o iniciales si no hay foto), nombre completo y fecha.
 * Se renderiza como `<li>`, así que debe ir dentro de una lista.
 *
 * @param {object} props
 * @param {object} [props.usuario={}] Usuario de la API (`nombre`, `apellidos`, `urlImagen`, `fechaNacimiento`).
 * @param {boolean} [props.mostrarFecha=true] Oculta la fecha si la app no la necesita.
 */
export function TarjetaUsuario({ usuario = {}, mostrarFecha = true }) {
  const {
    nombre = '',
    apellidos = '',
    urlImagen = '',
    fechaNacimiento = '',
    email = '',
  } = usuario;

  // Si la URL viene vacía o la imagen falla, se pinta el avatar de reserva.
  const [falloImagen, setFalloImagen] = useState(false);
  const hayFoto = Boolean(urlImagen) && !falloImagen;

  const iniciales = `${nombre.charAt(0)}${apellidos.charAt(0)}`.trim().toUpperCase();
  const fecha = formatearFecha(fechaNacimiento);
  const nombreCompleto = `${nombre} ${apellidos}`.trim();

  return (
    <li className="tarjeta-usuario">
      {hayFoto ? (
        <img
          className="tarjeta-usuario__foto"
          src={urlImagen}
          alt={`Foto de ${nombreCompleto}`}
          width="56"
          height="56"
          loading="lazy"
          onError={() => setFalloImagen(true)}
        />
      ) : (
        // Decorativo: el nombre ya está en el h3, así que el lector no lo repite.
        <span
          className="tarjeta-usuario__foto tarjeta-usuario__iniciales"
          aria-hidden="true"
        >
          {iniciales || '?'}
        </span>
      )}

      <div className="tarjeta-usuario__datos">
        <h3 className="tarjeta-usuario__nombre">{nombreCompleto}</h3>
        {mostrarFecha && fecha ? (
          <p className="tarjeta-usuario__fecha">{fecha}</p>
        ) : null}
        {email ? (
          <p className="tarjeta-usuario__email">{email}</p>
        ) : null}
      </div>
    </li>
  );
}
