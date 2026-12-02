import { Router } from 'express';
import { z } from 'zod';
import { query } from '../db.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { HttpError, asyncHandler } from '../utils/http.js';
import { CATEGORIAS, idParams, texto } from '../utils/schemas.js';
import { destinoCols } from '../utils/sql.js';

const router = Router();

const categoria = z.enum(CATEGORIAS, { errorMap: () => ({ message: 'Categoría no válida' }) });

const listQuery = z.object({
  q: z.string().trim().max(80).optional(),
  categoria: categoria.optional(),
  destacado: z.enum(['true', 'false']).optional(),
});

const destinoSchema = z.object({
  nombre: texto('El nombre', 2, 120),
  pais: texto('El país', 2, 80),
  categoria,
  descripcion: texto('La descripción', 20, 1000),
  imagen_url: z
    .string({ required_error: 'La imagen es obligatoria' })
    .trim()
    .max(1000, 'URL demasiado larga')
    .url('URL no válida')
    .refine((u) => /^https:\/\//i.test(u), 'Debe comenzar con https://'),
  calificacion: z.coerce
    .number({ invalid_type_error: 'Calificación no válida' })
    .min(0, 'Mínimo 0')
    .max(5, 'Máximo 5')
    .default(4.5),
  mejor_epoca: z.string().trim().max(80, 'Máximo 80 caracteres').nullish().transform((v) => v || null),
  destacado: z.boolean().default(false),
});

// Público: lista con filtros opcionales
router.get(
  '/',
  validate(listQuery, 'query'),
  asyncHandler(async (req, res) => {
    const { q, categoria: cat, destacado } = req.query;
    const where = [];
    const params = [];

    if (q) {
      params.push(`%${q.replace(/[\\%_]/g, '\\$&')}%`);
      const i = params.length;
      where.push(`(nombre ILIKE $${i} OR pais ILIKE $${i} OR descripcion ILIKE $${i})`);
    }
    if (cat) {
      params.push(cat);
      where.push(`categoria = $${params.length}`);
    }
    if (destacado) {
      params.push(destacado === 'true');
      where.push(`destacado = $${params.length}`);
    }

    const { rows } = await query(
      `SELECT ${destinoCols()} FROM destino
        ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
        ORDER BY destacado DESC, calificacion DESC, nombre ASC`,
      params,
    );
    res.json(rows);
  }),
);

router.get(
  '/:id',
  validate(idParams, 'params'),
  asyncHandler(async (req, res) => {
    const { rows } = await query(`SELECT ${destinoCols()} FROM destino WHERE id_destino = $1`, [req.params.id]);
    if (!rows[0]) throw new HttpError(404, 'Destino no encontrado');
    res.json(rows[0]);
  }),
);

// Solo Admin: crear, editar y eliminar
router.post(
  '/',
  requireAuth,
  requireRole('Admin'),
  validate(destinoSchema),
  asyncHandler(async (req, res) => {
    const d = req.body;
    try {
      const { rows } = await query(
        `INSERT INTO destino (nombre, pais, categoria, descripcion, imagen_url, calificacion, mejor_epoca, destacado)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         RETURNING ${destinoCols()}`,
        [d.nombre, d.pais, d.categoria, d.descripcion, d.imagen_url, d.calificacion, d.mejor_epoca, d.destacado],
      );
      res.status(201).json(rows[0]);
    } catch (err) {
      if (err.code === '23505') {
        throw new HttpError(409, 'Ya existe un destino con ese nombre', { nombre: 'Ya existe un destino con ese nombre' });
      }
      throw err;
    }
  }),
);

router.put(
  '/:id',
  requireAuth,
  requireRole('Admin'),
  validate(idParams, 'params'),
  validate(destinoSchema),
  asyncHandler(async (req, res) => {
    const d = req.body;
    try {
      const { rows } = await query(
        `UPDATE destino
            SET nombre=$1, pais=$2, categoria=$3, descripcion=$4, imagen_url=$5,
                calificacion=$6, mejor_epoca=$7, destacado=$8
          WHERE id_destino=$9
          RETURNING ${destinoCols()}`,
        [d.nombre, d.pais, d.categoria, d.descripcion, d.imagen_url, d.calificacion, d.mejor_epoca, d.destacado, req.params.id],
      );
      if (!rows[0]) throw new HttpError(404, 'Destino no encontrado');
      res.json(rows[0]);
    } catch (err) {
      if (err.code === '23505') {
        throw new HttpError(409, 'Ya existe un destino con ese nombre', { nombre: 'Ya existe un destino con ese nombre' });
      }
      throw err;
    }
  }),
);

router.delete(
  '/:id',
  requireAuth,
  requireRole('Admin'),
  validate(idParams, 'params'),
  asyncHandler(async (req, res) => {
    const { rowCount } = await query('DELETE FROM destino WHERE id_destino = $1', [req.params.id]);
    if (!rowCount) throw new HttpError(404, 'Destino no encontrado');
    res.status(204).end();
  }),
);

export default router;
