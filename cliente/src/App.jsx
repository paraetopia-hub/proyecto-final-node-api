import { BotonCargar, ListaUsuarios, useUsuarios } from 'usuarios-ui';
import './estilos/app.css';

/**
 * Composición de la pantalla: el hook aporta los datos y el estado, el botón
 * dispara la carga y la lista pinta el resultado. Aquí no hay `fetch` ni lógica
 * de datos: solo se pasan props.
 */
export default function App() {
  const { usuarios, cargando, error, cargar } = useUsuarios();

  return (
    <div className="app">
      <header>
        <h1 className="app__titulo">Directorio de clase</h1>
        <p className="app__subtitulo">
          Alumnos de 2º DAM Vespertino · Desarrollo de Interfaces
        </p>
      </header>

      <div className="app__acciones">
        <BotonCargar onClick={cargar} cargando={cargando} />
      </div>

      <main>
        <ListaUsuarios
          usuarios={usuarios}
          cargando={cargando}
          error={error}
          mostrarTitulo={false}
          titulo="Listado de alumnos"
        />
      </main>
    </div>
  );
}
