import bcrypt from 'bcryptjs';
import { config } from '../src/config.js';
import { pool } from '../src/db.js';

const usuarios = [
  {
    nombre: process.env.ADMIN_NAME || 'Administrador',
    correo: (process.env.ADMIN_EMAIL || 'admin@lugareshermosos.com').toLowerCase(),
    password: process.env.ADMIN_PASSWORD || 'Admin12345',
    rol: 'Admin',
  },
];

// El cliente de prueba solo se crea fuera de producción
if (!config.isProd) {
  usuarios.push({
    nombre: 'Cliente Demo',
    correo: 'cliente@lugareshermosos.com',
    password: 'Cliente12345',
    rol: 'Cliente',
  });
}

try {
  for (const u of usuarios) {
    const hash = await bcrypt.hash(u.password, 10);
    const { rowCount } = await pool.query(
      `INSERT INTO usuario (nombre_usuario, correo, password, id_rol)
       VALUES ($1, $2, $3, (SELECT id_rol FROM rol WHERE rol = $4))
       ON CONFLICT (correo) DO NOTHING`,
      [u.nombre, u.correo, hash, u.rol],
    );
    console.log(
      rowCount
        ? `Creado ${u.rol}: ${u.correo} / ${u.password}`
        : `Ya existía ${u.rol}: ${u.correo} (sin cambios)`,
    );
  }
  console.log('\nCambia estas contraseñas antes de publicar la app.');
} catch (err) {
  console.error('No se pudieron crear los usuarios de prueba:', err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
