import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from '../src/db.js';

const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../database/schema.sql');

try {
  const sql = await readFile(file, 'utf8');
  await pool.query(sql);
  console.log('Esquema y datos iniciales aplicados en Neon.');
} catch (err) {
  console.error('No se pudo aplicar el esquema:', err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
