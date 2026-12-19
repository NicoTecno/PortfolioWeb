# Portfolio — Nicolás Domínguez

React + Vite + CSS. Misma identidad visual que PortfolioWeb, con más contenido.

```bash
npm install
npm run dev     # desarrollo
npm run build   # producción (dist/)
```

## Dónde editar

| Qué | Archivo |
|---|---|
| Proyectos y filtros | `src/data/projects.js` |
| Laboratorios | `src/data/labs.js` |
| Arquitecturas y conceptos | `src/data/concepts.js` |
| Tecnologías y educación | `src/data/techStack.js` |
| Capturas | `public/media/<id-del-proyecto>/` |

Para sumar una captura: copiá la imagen en `public/media/<id>/` y agregá `{ src, caption }` en el
campo `images` del proyecto. La primera imagen es la portada de la tarjeta.

El despliegue a GitHub Pages usa `base: '/PortfolioWeb/'` (`vite.config.js`). Si se publica en un
repositorio con otro nombre, hay que cambiarlo.
