# Verificación del portfolio

Estado de la comprobación del sitio (26/11/2026).

## Comprobaciones estáticas

- OK: todos los recursos referenciados existen (`styles.css`, `script.js`, `assets/*`, `CV_Ethan_Moreno.pdf`).
- OK: los 11 enlaces internos (`href="#..."`) apuntan a IDs existentes y no hay IDs duplicados.
- OK: `node --check script.js` sin errores de sintaxis.
- OK: metadatos base (`lang`, `viewport`, `title`, `description`, Open Graph, canonical, Twitter Card).
- OK: todas las imágenes tienen `alt`; hay enlace de salto al contenido y diálogos con `aria-modal`.
- OK: rutas relativas y nombres de archivo coherentes con GitHub Pages (no requiere `.nojekyll`).

## Pruebas en navegador real

Ejecutadas sobre una copia local servida con `python -m http.server` en Chromium:

- OK: carga sin errores en consola.
- OK: `Ctrl/⌘ + K` abre la paleta; la búsqueda por «arquitectura» filtra y `Enter` navega a `#vtt-arquitectura`.
- OK: `Alt + T` abre la terminal interactiva; el comando `help` muestra el registro de comandos.
- OK: `Escape` cierra los diálogos; el botón «Comandos» abre la paleta.
- OK: los elementos de interfaz esperados por el script están presentes (`scrollProgress`, `backToTop`, `copyEmail`, `copyStatus`).

## Pendiente de revisión manual

1. Comprobar la versión móvil en distintos anchos de pantalla.
2. Verificar el comportamiento con `prefers-reduced-motion: reduce` activado.
3. Revisar el visor de imágenes ampliadas y el botón de copia de correo en el navegador del usuario.
4. Confirmar el despliegue de GitHub Pages tras el primer `push` a `main`.

## Notas

- Las cifras de pruebas de ProjectVTT se toman del repositorio público de código (61 unitarias, 293 de integración, 14 E2E y 5 de rendimiento en backend; 262 pruebas web, más el smoke test del cliente de escritorio). Se reportan tal como figuran en el proyecto y **no se reejecutaron** para este portfolio.
- El código fuente de ProjectVTT está publicado en https://github.com/ethanmorenodev/projectvtt bajo licencia MIT. Este sitio no incluye credenciales ni secretos.
