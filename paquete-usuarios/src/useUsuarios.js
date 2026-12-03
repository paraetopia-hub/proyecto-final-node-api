import { useState } from 'react';

/** URL de la API por defecto. Coincide con el puerto de `api/api.js`. */
export const URL_POR_DEFECTO = 'http://localhost:3000/api/usuarios';

/**
 * Pide la lista de usuarios y gestiona los tres estados de la vista.
 * No pinta nada: solo devuelve datos y acciones para que el contenedor decida.
 *
 * @param {string} [url=URL_POR_DEFECTO] Endpoint que devuelve el array de usuarios.
 * @returns {{
 *   usuarios: Array<object>,
 *   cargando: boolean,
 *   error: string|null,
 *   cargar: () => Promise<void>
 * }}
 */
export function useUsuarios(url = URL_POR_DEFECTO) {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Función normal (no memoizada): los apuntes del curso solo usan useState y
  // una función manejadora; no hace falta optimizar la identidad de `cargar`.
  async function cargar() {
    setCargando(true);
    setError(null);

    try {
      const respuesta = await fetch(url);

      // fetch solo rechaza si falla la red: un 500 llega aquí como respuesta válida.
      if (!respuesta.ok) {
        throw new Error(`La API respondió con el código ${respuesta.status}.`);
      }

      const datos = await respuesta.json();

      // El contrato dice "array de usuarios": si llega otra cosa, es un error de datos.
      if (!Array.isArray(datos)) {
        throw new Error('La respuesta de la API no es una lista de usuarios.');
      }

      setUsuarios(datos);
    } catch (fallo) {
      setError(
        fallo instanceof Error && fallo.message
          ? `No se han podido cargar los usuarios. ${fallo.message}`
          : 'No se han podido cargar los usuarios.',
      );
    } finally {
      // Se ejecute bien o mal, la carga ha terminado.
      setCargando(false);
    }
  }

  return { usuarios, cargando, error, cargar };
}
