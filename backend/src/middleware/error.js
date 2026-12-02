import { HttpError } from '../utils/http.js';

export const notFound = (_req, res) => res.status(404).json({ message: 'Ruta no encontrada' });

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message, errors: err.errors });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'El cuerpo de la petición no es un JSON válido' });
  }
  if (err?.code === '23505') {
    return res.status(409).json({ message: 'Ese registro ya existe' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Error interno del servidor' });
};
