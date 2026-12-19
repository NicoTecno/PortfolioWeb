// Rutas de public/ respetando el "base" de Vite (GitHub Pages).
export const asset = (path) => import.meta.env.BASE_URL + path;
