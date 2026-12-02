import { Router } from 'express';
import { query } from '../db.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { HttpError, asyncHandler } from '../utils/http.js';
import { idParams } from '../utils/schemas.js';
import { destinoCols } from '../utils/sql.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { rows } = await query(
      `SELECT ${destinoCols('d.')}
         FROM favorito f JOIN destino d ON d.id_destino = f.id_destino
        WHERE f.id_usuario = $1
        ORDER BY f.creado_en DESC`,
      [req.user.id_usuario],
    );
    res.json(rows);
  }),
);

router.post(
  '/:id',
  validate(idParams, 'params'),
  asyncHandler(async (req, res) => {
    try {
      await query(
        `INSERT INTO favorito (id_usuario, id_destino) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [req.user.id_usuario, req.params.id],
      );
    } catch (err) {
      if (err.code === '23503') throw new HttpError(404, 'El destino no existe');
      throw err;
    }
    res.status(201).json({ ok: true });
  }),
);

router.delete(
  '/:id',
  validate(idParams, 'params'),
  asyncHandler(async (req, res) => {
    await query('DELETE FROM favorito WHERE id_usuario = $1 AND id_destino = $2', [
      req.user.id_usuario,
      req.params.id,
    ]);
    res.status(204).end();
  }),
);

export default router;
