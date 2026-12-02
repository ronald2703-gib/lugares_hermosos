export class HttpError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export const publicUser = (u) => ({
  id_usuario: u.id_usuario,
  nombre_usuario: u.nombre_usuario,
  correo: u.correo,
  rol: u.rol,
  creado_en: u.creado_en,
});
