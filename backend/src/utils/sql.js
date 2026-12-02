// Columnas públicas de un destino. `p` es un prefijo de alias opcional (por ejemplo "d.").
export const destinoCols = (p = '') =>
  `${p}id_destino, ${p}nombre, ${p}pais, ${p}categoria, ${p}descripcion, ${p}imagen_url, ` +
  `${p}calificacion::float8 AS calificacion, ${p}mejor_epoca, ${p}destacado`;
