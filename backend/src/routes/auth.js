import { Router } from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { z } from 'zod';
import { config } from '../config.js';
import { pool, query } from '../db.js';
import { requireAuth, signToken } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { HttpError, asyncHandler, publicUser } from '../utils/http.js';
import { sendResetEmail } from '../utils/mailer.js';
import { correoSchema, passwordNueva, rolEnum, texto } from '../utils/schemas.js';

const router = Router();

const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const safeEqual = (a, b) => crypto.timingSafeEqual(Buffer.from(sha256(a)), Buffer.from(sha256(b)));

// Hash de relleno: evita diferencias de tiempo cuando el correo no existe.
const DUMMY_HASH = bcrypt.hashSync('contraseña-de-relleno', 10);

const registerSchema = z.object({
  nombre_usuario: texto('El nombre', 2, 100),
  correo: correoSchema,
  password: passwordNueva,
  rol: rolEnum.default('Cliente'),
  codigo_admin: z.string().max(200).optional(),
});

const loginSchema = z.object({
  correo: correoSchema,
  password: z
    .string({ required_error: 'Ingresa tu contraseña' })
    .min(1, 'Ingresa tu contraseña')
    .max(72, 'Contraseña no válida'),
  rol: rolEnum,
});

const forgotSchema = z.object({ correo: correoSchema });

const resetSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/, 'El enlace no es válido'),
  password: passwordNueva,
});

const profileSchema = z.object({ nombre_usuario: texto('El nombre', 2, 100) });

// --- Registro -----------------------------------------------------------
router.post(
  '/register',
  authLimiter,
  validate(registerSchema),
  asyncHandler(async (req, res) => {
    const { nombre_usuario, correo, password, rol, codigo_admin } = req.body;

    if (rol === 'Admin') {
      if (!config.adminInviteCode) {
        throw new HttpError(403, 'El registro de administradores está deshabilitado');
      }
      if (!safeEqual(codigo_admin || '', config.adminInviteCode)) {
        throw new HttpError(403, 'Código de administrador incorrecto', {
          codigo_admin: 'Código incorrecto',
        });
      }
    }

    const hash = await bcrypt.hash(password, 10);
    let row;
    try {
      const result = await query(
        `INSERT INTO usuario (nombre_usuario, correo, password, id_rol)
         VALUES ($1, $2, $3, (SELECT id_rol FROM rol WHERE rol = $4))
         RETURNING id_usuario, nombre_usuario, correo, creado_en`,
        [nombre_usuario, correo, hash, rol],
      );
      row = result.rows[0];
    } catch (err) {
      if (err.code === '23505') {
        throw new HttpError(409, 'Ese correo ya está registrado', {
          correo: 'Ya existe una cuenta con este correo',
        });
      }
      throw err;
    }

    const user = { ...row, rol };
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  }),
);

// --- Inicio de sesión (con selección de rol) -----------------------------
router.post(
  '/login',
  authLimiter,
  validate(loginSchema),
  asyncHandler(async (req, res) => {
    const { correo, password, rol } = req.body;

    const { rows } = await query(
      `SELECT u.id_usuario, u.nombre_usuario, u.correo, u.password, u.creado_en, r.rol
         FROM usuario u JOIN rol r ON r.id_rol = u.id_rol
        WHERE u.correo = $1`,
      [correo],
    );
    const user = rows[0];

    const ok = await bcrypt.compare(password, user?.password || DUMMY_HASH);
    if (!user || !ok) throw new HttpError(401, 'Correo o contraseña incorrectos');

    if (user.rol !== rol) {
      throw new HttpError(
        403,
        rol === 'Admin'
          ? 'Esta cuenta no tiene permisos de administrador'
          : 'Esta cuenta es de administrador. Elige el rol "Administrador" para entrar',
      );
    }

    res.json({ token: signToken(user), user: publicUser(user) });
  }),
);

// --- Recuperación de contraseña -----------------------------------------
router.post(
  '/forgot',
  authLimiter,
  validate(forgotSchema),
  asyncHandler(async (req, res) => {
    const { correo } = req.body;
    const generic = {
      message: 'Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña.',
    };

    const { rows } = await query('SELECT id_usuario, nombre_usuario FROM usuario WHERE correo = $1', [correo]);
    const user = rows[0];
    if (!user) return res.json(generic);

    const token = crypto.randomBytes(32).toString('hex');
    await query('DELETE FROM password_reset WHERE id_usuario = $1', [user.id_usuario]);
    await query(
      `INSERT INTO password_reset (id_usuario, token_hash, expira_en)
       VALUES ($1, $2, now() + interval '1 hour')`,
      [user.id_usuario, sha256(token)],
    );

    const link = `${config.frontendUrl}/restablecer?token=${token}`;
    const sent = await sendResetEmail(correo, user.nombre_usuario, link);

    const body = { ...generic };
    // Solo en desarrollo y sin proveedor de correo: se devuelve el enlace para poder probar el flujo.
    if (!config.isProd && !sent) {
      body.dev_reset_link = link;
      console.log(`[dev] Enlace de recuperación para ${correo}: ${link}`);
    }
    res.json(body);
  }),
);

router.post(
  '/reset',
  authLimiter,
  validate(resetSchema),
  asyncHandler(async (req, res) => {
    const { token, password } = req.body;
    const hash = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const { rows } = await client.query(
        `SELECT id_reset, id_usuario FROM password_reset
          WHERE token_hash = $1 AND usado = false AND expira_en > now()
          FOR UPDATE`,
        [sha256(token)],
      );
      if (!rows[0]) throw new HttpError(400, 'El enlace no es válido o ya expiró');

      await client.query('UPDATE usuario SET password = $1 WHERE id_usuario = $2', [hash, rows[0].id_usuario]);
      await client.query('UPDATE password_reset SET usado = true WHERE id_reset = $1', [rows[0].id_reset]);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK').catch(() => {});
      throw err;
    } finally {
      client.release();
    }

    res.json({ message: 'Contraseña actualizada. Ya puedes iniciar sesión.' });
  }),
);

// --- Perfil -------------------------------------------------------------
router.get('/me', requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

router.put(
  '/me',
  requireAuth,
  validate(profileSchema),
  asyncHandler(async (req, res) => {
    const { rows } = await query(
      `UPDATE usuario SET nombre_usuario = $1 WHERE id_usuario = $2
       RETURNING id_usuario, nombre_usuario, correo, creado_en`,
      [req.body.nombre_usuario, req.user.id_usuario],
    );
    res.json({ user: publicUser({ ...rows[0], rol: req.user.rol }) });
  }),
);

export default router;
