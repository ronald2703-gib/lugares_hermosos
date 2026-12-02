import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { query } from '../db.js';
import { HttpError, asyncHandler } from '../utils/http.js';

export const signToken = (user) =>
  jwt.sign({ sub: user.id_usuario, rol: user.rol }, config.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: config.jwtExpiresIn,
  });

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) throw new HttpError(401, 'Debes iniciar sesión');

  let payload;
  try {
    payload = jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new HttpError(401, 'Tu sesión expiró. Inicia sesión de nuevo');
  }

  // Se consulta la BD en cada petición para que cambios de rol o cuentas eliminadas surtan efecto al instante.
  const { rows } = await query(
    `SELECT u.id_usuario, u.nombre_usuario, u.correo, u.creado_en, r.rol
       FROM usuario u JOIN rol r ON r.id_rol = u.id_rol
      WHERE u.id_usuario = $1`,
    [payload.sub],
  );
  if (!rows[0]) throw new HttpError(401, 'Tu sesión ya no es válida');

  req.user = rows[0];
  next();
});

export const requireRole =
  (...roles) =>
  (req, _res, next) =>
    roles.includes(req.user?.rol)
      ? next()
      : next(new HttpError(403, 'No tienes permisos para esta acción'));
