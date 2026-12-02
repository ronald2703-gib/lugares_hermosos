// Cada validador devuelve '' si el valor es válido o el mensaje de error en español.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const v = {
  requerido: (value, mensaje = 'Este campo es obligatorio') => (String(value ?? '').trim() ? '' : mensaje),

  nombre: (value) => {
    const s = value.trim();
    if (!s) return 'Ingresa tu nombre';
    if (s.length < 2) return 'Mínimo 2 caracteres';
    if (s.length > 100) return 'Máximo 100 caracteres';
    return '';
  },

  correo: (value) => {
    const s = value.trim();
    if (!s) return 'Ingresa tu correo';
    if (s.length > 100) return 'Máximo 100 caracteres';
    if (!EMAIL_RE.test(s)) return 'Escribe un correo válido (ej. nombre@correo.com)';
    return '';
  },

  passwordNueva: (value) => {
    if (!value) return 'Crea una contraseña';
    if (value.length < 8) return 'Mínimo 8 caracteres';
    if (value.length > 72) return 'Máximo 72 caracteres';
    if (!/[A-Za-z]/.test(value)) return 'Incluye al menos una letra';
    if (!/\d/.test(value)) return 'Incluye al menos un número';
    return '';
  },

  confirmar: (password, confirmar) => {
    if (!confirmar) return 'Repite la contraseña';
    return password === confirmar ? '' : 'Las contraseñas no coinciden';
  },
};

export function validarDestino(values) {
  const e = {};
  const nombre = values.nombre.trim();
  if (nombre.length < 2) e.nombre = 'Mínimo 2 caracteres';
  else if (nombre.length > 120) e.nombre = 'Máximo 120 caracteres';

  const pais = values.pais.trim();
  if (pais.length < 2) e.pais = 'Mínimo 2 caracteres';
  else if (pais.length > 80) e.pais = 'Máximo 80 caracteres';

  if (!values.categoria) e.categoria = 'Elige una categoría';

  const desc = values.descripcion.trim();
  if (desc.length < 20) e.descripcion = 'Cuéntanos un poco más (mínimo 20 caracteres)';
  else if (desc.length > 1000) e.descripcion = 'Máximo 1000 caracteres';

  const url = values.imagen_url.trim();
  if (!url) e.imagen_url = 'Pega la URL de una imagen';
  else if (!/^https:\/\/\S+$/i.test(url)) e.imagen_url = 'Debe ser una URL que empiece con https://';

  const cal = Number(values.calificacion);
  if (values.calificacion === '' || Number.isNaN(cal) || cal < 0 || cal > 5) {
    e.calificacion = 'Un número entre 0 y 5';
  }

  if (values.mejor_epoca.trim().length > 80) e.mejor_epoca = 'Máximo 80 caracteres';
  return e;
}
