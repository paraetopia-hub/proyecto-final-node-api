# Directorio de clase

Listado de los alumnos de 2º DAM Vespertino con foto, nombre, apellidos y fecha de nacimiento. Los
datos los sirve una API propia en Node y los pinta una aplicación React que consume un paquete de
componentes reutilizable.

**Módulo:** Desarrollo de Interfaces · 2º DAM Vespertino
**Autor:** Abderrahman Labiod
**Entrega:** 3 de diciembre de 2026

| Enlace | URL |
|---|---|
| Prototipo en Figma | https://www.figma.com/design/Lj0yAPOxdQCO1ggRE7DI5C/Directorio-de-clase?node-id=0-1 (permiso: cualquiera con el enlace puede ver) |
| Vídeo explicativo | https://youtu.be/kbS0SzCs6Ko |

---

## Capturas

Prototipo en Figma, los tres estados (1440 × 900):

| Inicial | Cargando | Con datos |
|---|---|---|
| ![Pantalla inicial](docs/figma/pantalla-inicial.png) | ![Cargando](docs/figma/pantalla-cargando.png) | ![Con datos](docs/figma/pantalla-con-datos.png) |

Aplicación real con los 14 alumnos:

![Aplicación con datos](docs/pruebas/app-con-datos.png)

## Qué incluye

- Prototipo clicable en Figma con tres estados: inicial, cargando y con datos.
- API con **Node.js puro** (módulo `http`, sin dependencias ni frameworks).
- Cliente en **React + Vite** que consume esa API.
- Paquete npm propio con los componentes de la interfaz, instalado en el cliente desde el `.tgz`.
- Estados vacío, cargando y error, mensajes en `aria-live` y avatar de reserva si falla una foto.

## Estructura

| Carpeta | Contenido |
|---|---|
| `api/` | Servidor HTTP con el módulo nativo `http`. Expone `GET /api/usuarios`. |
| `cliente/` | Aplicación React (Vite) que consume la API. |
| `paquete-usuarios/` | Paquete npm con los componentes. Se instala en el cliente desde el `.tgz`. |
| `docs/figma/` | Capturas y decisiones del prototipo (`decisiones.md`). |
| `docs/pruebas/` | Evidencias de usabilidad y accesibilidad. |
| `docs/notas-tecnicas.md` | Qué se usa fuera de los apuntes del módulo y por qué. |

## Requisitos

- **Node.js 20 o superior** y npm. Probado con **Node 24.14.1** y **npm 11.11.0**.
- Los puertos **3000** (API) y **5173** (cliente) libres. El cliente usa `strictPort`, así que si
  el 5173 está ocupado Vite avisa en vez de cambiarlo — si cambiara de puerto, CORS fallaría.

## Cómo arrancarlo

Los dos procesos se levantan por separado, en dos terminales.

**1. API** (puerto 3000)

```
cd api
npm run dev        # node --watch api.js · o `npm start` para arrancarla sin recarga
```

Debe imprimir el mensaje de arranque. Comprueba `http://localhost:3000/api/usuarios`: tiene que
devolver el JSON con el listado.

**2. Cliente** (puerto 5173)

```
cd cliente
npm install
npm run dev
```

Abre `http://localhost:5173` y pulsa **Mostrar usuarios**.

## API

| Método | Ruta | Respuesta |
|---|---|---|
| `GET` | `/api/usuarios` | `200` · JSON con el array de usuarios |
| `OPTIONS` | cualquiera | `204` (respuesta a la petición previa de CORS) |
| otro | cualquier ruta | `404` · texto plano |

Cabeceras CORS: `Access-Control-Allow-Origin: http://localhost:5173`,
`Access-Control-Allow-Methods: GET`, `Access-Control-Allow-Headers: Content-Type`.

### Modelo de datos

| Campo | Tipo | Ejemplo | Notas |
|---|---|---|---|
| `id` | number | `1` | Único, estable. Se usa como `key` en React. |
| `nombre` | string | `Rodrigo Vladimir` | Nombre de pila. |
| `apellidos` | string | `Alcántara Gutiérrez` | Apellidos completos. |
| `urlImagen` | string | `https://randomuser.me/api/portraits/men/32.jpg` | Si falla o viene vacía, se muestran las iniciales. |
| `fechaNacimiento` | string | `2004-02-17` | Formato ISO `AAAA-MM-DD`; se pinta como `DD/MM/AAAA`. |
| `email` | string | `rodrigo.alcantara@example.com` | Ficticio; se pinta bajo la fecha. |

El listado contiene **14 alumnos** de la clase.

> Privacidad: los nombres y apellidos son los de la clase; las **fechas y los emails son
> ficticios** y las **fotos son avatares de `randomuser.me`**, no imágenes de los compañeros.

## Componentes del paquete

| Componente | Para qué sirve | Props principales (con su valor por defecto) |
|---|---|---|
| `useUsuarios` (hook) | Pide los datos y gestiona estado, carga y error | `url` = `'http://localhost:3000/api/usuarios'` |
| `BotonCargar` | Botón que lanza la carga | `texto` = `'Mostrar usuarios'` · `textoCargando` = `'Cargando…'` · `cargando` = `false` · `deshabilitado` = `false` · `onClick` = `() => {}` |
| `ListaUsuarios` | Dibuja las tarjetas y resuelve los estados vacío, cargando y error | `usuarios` = `[]` · `cargando` = `false` · `error` = `null` · `titulo` = `'Listado de usuarios'` · `mostrarTitulo` = `true` |
| `TarjetaUsuario` | Presenta un usuario | `usuario` = `{}` · `mostrarFecha` = `true` |

### Cómo regenerar e instalar el paquete

Cada vez que cambie algo en `paquete-usuarios/src/` hay que regenerar el `.tgz`, reinstalarlo y
reiniciar Vite. No basta con `npm install`: npm y Vite guardan copias y seguirían sirviendo el
código anterior.

```
# 1. Detén Vite antes de tocar node_modules (Ctrl+C en la terminal del cliente)

# 2. Genera el .tgz con los cambios
cd paquete-usuarios
npm pack

# 3. Reinstala desde cero y arranca (con la ruta del .tgz, no un install a secas)
cd ../cliente
rm -rf node_modules/usuarios-ui   # Windows: Remove-Item -Recurse -Force ...
npm install ../paquete-usuarios/usuarios-ui-1.0.0.tgz
npm run dev
```

> `npm install` **sin argumentos no sirve aquí**: si el número de versión no cambia, npm da el
> paquete por instalado y reutiliza la copia que tiene en caché, aunque el `.tgz` sea nuevo. Hay
> que pasarle explícitamente la ruta del archivo.

> Hay que borrar `node_modules/usuarios-ui` porque npm no sustituye la copia instalada si la
> versión no cambia. **No hace falta borrar `node_modules/.vite`**: al reinstalar cambia el hash del
> `.tgz` en `package-lock.json`, y Vite reoptimiza solo al arrancar («Re-optimizing dependencies
> because lockfile has changed»). Si alguna vez siguiera sirviendo el código anterior —por ejemplo,
> tras tocar `node_modules` a mano—, arráncalo con `npm run dev -- --force` o borra esa carpeta.

> El `.tgz` y `package-lock.json` se versionan juntos: el lock guarda el hash del archivo y un
> `npm ci` con un `.tgz` distinto falla por integridad.

> El cliente funciona aunque la carpeta `paquete-usuarios/` no exista: los componentes vienen de
> `node_modules`. Así se comprueba que el paquete está realmente instalado y no se importa por ruta.

## Diseño y accesibilidad

Resumen de decisiones en [`docs/figma/decisiones.md`](docs/figma/decisiones.md).

| Comprobación | Herramienta | Resultado |
|---|---|---|
| Contraste de texto | Cálculo WCAG sobre los tokens | `#111827`/`#FFFFFF` **17,7:1** · `#4B5563`/`#FFFFFF` **7,6:1** · blanco/`#1D4ED8` **6,7:1** |
| Borde de tarjeta | Cálculo WCAG | **1,17:1** — decorativo; el motivo está en `decisiones.md` |
| Accesibilidad de la página | WAVE (extensión) | **0 errores · 0 de contraste · 0 alertas** en el estado inicial y con los 14 usuarios · AIM 10/10 — [`wave-con-datos.png`](docs/pruebas/wave-con-datos.png) |
| Accesibilidad (Lighthouse) | Lighthouse 13.5.0 | **100/100** · 15 auditorías aplicables, 0 fallos — [`lighthouse-report.html`](docs/pruebas/lighthouse-report.html) |
| Accesibilidad de la lista cargada | axe-core 4.14.1 | **0 infracciones** con los 14 usuarios; se corrigió 1 de orden de encabezados — [`informe.md`](docs/pruebas/informe.md) |
| Navegación con teclado | Manual (Chrome) | `Tab` → botón con foco visible de 3 px · `Intro` → 14 tarjetas — [`teclado.png`](docs/pruebas/teclado.png) |
| Reflow al 200 % | Chrome (viewport de 720 px) | **0 desbordamiento horizontal** con los 14 usuarios — [`zoom-200.png`](docs/pruebas/zoom-200.png) |

## Limitaciones conocidas

- Los datos viven **en memoria**: al reiniciar la API se vuelve al array del archivo, sin altas,
  bajas ni persistencia.
- **Sin paginación ni buscador**: se pintan los 14 alumnos de golpe. Con una clase mayor haría
  falta virtualizar o paginar.
- **Fechas y fotos ficticias**: los avatares son de `randomuser.me` y las fechas no son reales; es
  una decisión de privacidad, no un dato de la clase.
- **La API solo lee**: no valida ni escribe; el `email` no se comprueba.
- **El paquete no está publicado en npm**: se entrega como `.tgz` y se instala desde el archivo.
- **El prototipo de Figma muestra 6 tarjetas**; la app pinta las 14.
- **Sin tests automatizados**: las comprobaciones son manuales y están documentadas en
  `docs/pruebas/`.

## Licencia

MIT. Los datos personales se incluyen con fines educativos: nombres y apellidos reales de la
clase, fechas ficticias y fotos de relleno de `randomuser.me`.
