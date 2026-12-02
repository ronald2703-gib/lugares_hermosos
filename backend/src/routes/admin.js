import { Router } from 'express';
import { z } from 'zod';
import { query } from '../db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { HttpError, asyncHandler } from '../utils/http.js';
import { idParams, rolEnum } from '../utils/schemas.js';

const router = Router();

router.use(requireAuth, requireRole('Admin'));

router.get(
  '/stats',
  asyncHandler(async (_req, res) => {
    const [totales, top, porCategoria] = await Promise.all([
      query(`
        SELECT
          (SELECT count(*) FROM usuario)::int AS usuarios,
          (SELECT count(*) FROM usuario u JOIN rol r ON r.id_rol = u.id_rol WHERE r.rol = 'Cliente')::int AS clientes,
          (SELECT count(*) FROM usuario u JOIN rol r ON r.id_rol = u.id_rol WHERE r.rol = 'Admin')::int AS admins,
          (SELECT count(*) FROM destino)::int AS destinos,
          (SELECT count(*) FROM favorito)::int AS favoritos`),
      query(`
        SELECT d.id_destino, d.nombre, d.pais, d.imagen_url, count(f.id_usuario)::int AS favoritos
          FROM destino d LEFT JOIN favorito f ON f.id_destino = d.id_destino
         GROUP BY d.id_destino
         ORDER BY favoritos DESC, d.nombre ASC
         LIMIT 5`),
      query(`SELECT categoria, count(*)::int AS total FROM destino GROUP BY categoria ORDER BY total DESC, categoria`),
    ]);

    res.json({ totales: totales.rows[0], top_destinos: top.rows, por_categoria: porCategoria.rows });
  }),
);

router.get(
  '/usuarios',
  asyncHandler(async (_req, res) => {
    const { rows } = await query(
      `SELECT u.id_usuario, u.nombre_usuario, u.correo, r.rol, u.creado_en
         FROM usuario u JOIN rol r ON r.id_rol = u.id_rol
        ORDER BY u.creado_en DESC`,
    );
    res.json(rows);
  }),
);

router.patch(
  '/usuarios/:id',
  validate(idParams, 'params'),
  validate(z.object({ rol: rolEnum })),
  asyncHandler(async (req, res) => {
    if (req.params.id === req.user.id_usuario) {
      throw new HttpError(400, 'No puedes cambiar tu propio rol');
    }
    const { rowCount } = await query(
      `UPDATE usuario SET id_rol = (SELECT id_rol FROM rol WHERE rol = $1) WHERE id_usuario = $2`,
      [req.body.rol, req.params.id],
    );
    if (!rowCount) throw new HttpError(404, 'Usuario no encontrado');
    res.json({ id_usuario: req.params.id, rol: req.body.rol });
  }),
);

router.delete(
  '/usuarios/:id',
  validate(idParams, 'params'),
  asyncHandler(async (req, res) => {
    if (req.params.id === req.user.id_usuario) {
      throw new HttpError(400, 'No puedes eliminar tu propia cuenta');
    }
    const { rowCount } = await query('DELETE FROM usuario WHERE id_usuario = $1', [req.params.id]);
    if (!rowCount) throw new HttpError(404, 'Usuario no encontrado');
    res.status(204).end();
  }),
);

export default router;
