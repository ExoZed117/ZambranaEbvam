# ZambranaEbvam — portafolio personal
Stack: React 19, Vite 7, react-router-dom 7, react-icons. CSS plano (un solo `src/index.css`). 3D en WebGL2 escrito a mano, sin librerías. ES/EN vía `src/context/LanguageContext.jsx`.
Comandos: `npm run dev` · `npm run lint` · `npm run build`.

## Estilo (cristal de obsidiana) — dirección aprobada el 2026-11-30
- Fuente de verdad visual: DESIGN.md y PRODUCT.md. Tokens en el `:root` de `src/index.css`.
- Solo escala de grises y negro: fondo #050505, texto #f2f2f2. Sin color de acento.
- Tipografía: Syncopate Bold (titulares, mayúsculas) + Space Grotesk (cuerpo). Texto mínimo 12px.
- Esquinas rectas. Sin portadas falsas: hasta tener capturas reales, el protagonista visual es el cristal.
- No inventar datos, métricas ni clientes. Conservar enlaces reales y ambos idiomas.

## Escena 3D
- `src/scene/engine.js` (WebGL2, poses y render) y `src/scene/Stage.jsx` (canvas, scroll, índice lateral).
- Cada página es una lista de `<Chapter pose="…">`: `cluster`, `focus0`…`focus4`, `project:<key>`, `scatter`, `end`. Añadir una sección = elegir su pose.
- Cada proyecto tiene su forma en `src/scene/shapes.js` (misma clave que en `data/projects.js`): un proyecto nuevo necesita su forma.
- Siempre: botón de pausa, sin bucle con la pestaña oculta, `prefers-reduced-motion` = fotograma fijo por capítulo, y respaldo `public/media/crystals.jpg` si no hay WebGL2.
- No añadir efectos encima de la escena: es el único momento protagonista. Controles: transform/opacity, ≤300ms.

## Contenido
- Proyectos en `src/data/projects.js` (textos en `LanguageContext.jsx`). CV en `public/cv/`; si cambia el CV, actualizar también los textos.

## Compatibilidad
- Objetivo de build en `vite.config.js`: Chrome/Edge 80, Firefox 78, Safari 13. No usar sin respaldo: `popover`, `:has()`, `replaceAll`, `svh`/`lvh`, `overflow: clip`, `padding-inline`, ni `translate:` para colocar elementos.
- Media queries en JS con `watchMedia` (`src/media.js`). Sin WebGL2 se ve `crystals.jpg`; sin JavaScript, el bloque `.boot` de `index.html` (mantener sus enlaces al día).
- En shaders, `smoothstep` nunca con ambos bordes iguales (produce grano en algunas GPU).

## Responsive y flujo
- Breakpoints únicos: 600 / 900. Probar 320, 390, 768, 844×390, 1366×768, 1920.
- Rama `redesign/neo-cyber-2026`; no tocar `main`; no publicar sin pedirlo. Verificar antes de dar por terminado.
