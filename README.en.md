# Portfolio — Ethan Moreno

Static professional portfolio (Studio V12): product, systems and applied AI, with ProjectVTT as the main case study.

**Live site:** https://ethanmorenodev.github.io/portfolio/ · [Español](README.md)

## Features

- Responsive layout with CSS support for `prefers-reduced-motion` (manual check still pending).
- Interactive orbital navigation in the hero (drag, keyboard, pause and reset).
- Command palette with `Ctrl/⌘ + K` and interactive terminal with `Alt + T`.
- Local focus glow on cards, image lightbox and copy-to-clipboard email.
- No build step or mandatory external dependencies: plain HTML, CSS and JavaScript.

## Structure

```text
.
├── index.html              # Structure, copy and sections
├── styles.css              # Design, theme and media queries
├── script.js               # Sphere, palette, terminal and interactions
├── assets/                 # Portrait, screenshots, logos, certificates, favicon and OG card
├── cv/                     # CV variants (General, Frontend, .NET, IT Support, Hybrid)
├── cv-source/              # Single source of truth for CV generation
├── CV_Ethan_Moreno.pdf     # Main CV linked from the site
├── scripts/check_site.py   # Dependency-free static validator
├── .github/workflows/      # CI validation and live-site smoke check
└── VERIFICACION.md         # Verification status
```

## Local development

There is no build step. Open `index.html` in a modern browser or serve the folder with any static server:

```bash
python -m http.server 8000
# http://localhost:8000
```

Edit text and links in `index.html`, styles in `styles.css` and behaviour in `script.js`. External fonts load from Google Fonts with local fallbacks.

## Deployment and CI

- Published with **GitHub Pages** from `main`, root folder (`/`). Every push to `main` updates the site.
- `validate.yml` checks JavaScript syntax, local assets, internal anchors, metadata and CV consistency on every push/PR.
- `pages-check.yml` verifies the live site and key assets on a weekly schedule, on demand and after deployments.

## Content notes

- The ProjectVTT section reflects the **public code repository** (https://github.com/ethanmorenodev/projectvtt): completed MVP, builds and tests verified in November 2026, post-MVP in progress. Figures are reported as recorded in the project and were not re-run for this site — see `VERIFICACION.md`.
- ProjectVTT source code is published under the MIT license; product and architecture docs live at https://github.com/ethanmorenodev/projectvtt-docs.
- All CV variants in `cv/` are public and generated from `cv-source/cv_data.json` via `build_cvs.py`.
- No credentials, tokens or third-party proprietary code are included.

## License

The site code is released under the [MIT License](LICENSE). The portrait, certificates, logos and PDF documents are Ethan Moreno's personal material and are not covered by that license.
