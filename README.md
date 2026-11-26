# Portfolio — Ethan Moreno

Sitio estático de presentación profesional (Studio V12): producto, sistemas e IA aplicada, con ProjectVTT como caso de estudio principal.

**Web publicada:** https://ethanmorenodev.github.io/portfolio/ · [English version](README.en.md)

## Características

- Diseño adaptable a móvil y soporte de `prefers-reduced-motion` declarado en CSS (pendiente de prueba manual).
- Navegación orbital interactiva en la cabecera (arrastre, teclado, pausa y reinicio).
- Paleta de comandos con `Ctrl/⌘ + K` y terminal interactiva con `Alt + T`.
- Incremento de foco en tarjetas y capturas, visor de imágenes ampliadas y copia de correo.
- Sin compilación ni dependencias externas obligatorias: HTML, CSS y JavaScript puro.

## Estructura

```text
.
├── index.html              # Estructura, textos y secciones
├── styles.css              # Diseño, temas y media queries
├── script.js               # Esfera, paleta, terminal e interacciones
├── assets/                 # Retrato, capturas, logotipos, certificados y favicon
├── cv/
│   └── *.pdf               # Versiones del CV (General, Frontend, .NET, Soporte IT, Híbrido)
├── cv-source/
│   ├── cv_data.json        # Fuente única de datos del CV
│   └── build_cvs.py        # Generador de las variantes en PDF
├── CV_Ethan_Moreno.pdf     # CV principal enlazado desde la web
└── VERIFICACION.md         # Comprobaciones estáticas y pendientes manuales
```

## Desarrollo local

No hay paso de construcción. Abre `index.html` en un navegador moderno, o sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
# http://localhost:8000
```

Para editar textos y enlaces, modifica `index.html`; para estilos, `styles.css`; para comportamiento, `script.js`. Las fuentes externas cargan desde Google Fonts y tienen fuentes de reserva si no hay conexión.

## Despliegue

Publicado con **GitHub Pages** desde la rama `main`, carpeta raíz (`/`). Cualquier push a `main` actualiza la web automáticamente.

## URL canónica y espejos

La URL canónica es **https://ethanmorenodev.github.io/portfolio/** y así se declara en el `<link rel="canonical">` y en Open Graph. El antiguo despliegue de Netlify (`https://ethanmorenogomez.netlify.app`) se mantiene como espejo histórico; si este repositorio vuelve a desplegarse en Netlify, `netlify.toml` redirige todo el tráfico a la URL canónica con un 301. Configurar un dominio propio requiere que Ethan aporte el dominio y sus registros DNS.

## Notas de contenido

- La sección de ProjectVTT refleja el **repositorio público de código** (https://github.com/ethanmorenodev/projectvtt): MVP completado, builds y pruebas verificadas en noviembre de 2026 y post-MVP en curso. Las cifras se reportan tal como figuran en el proyecto; no se reejecutaron para este sitio. Ver `VERIFICACION.md`.
- El código de ProjectVTT está publicado bajo licencia MIT; su documentación de producto y arquitectura está en https://github.com/ethanmorenodev/projectvtt-docs.
- Todas las variantes del CV de `cv/` son públicas y se generan desde `cv-source/cv_data.json` con `build_cvs.py`.
- Las capturas están etiquetadas como vistas tempranas de desarrollo cuando corresponde.
- No se incluyen secretos, credenciales ni código propietario de terceros.

## Licencia

El código de este sitio se publica bajo la licencia [MIT](LICENSE). El retrato, los certificados, los logotipos y los CV son material personal de Ethan Moreno y no se conceden bajo esa licencia.
