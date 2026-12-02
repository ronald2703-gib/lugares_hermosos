const BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
const TOKEN_KEY = 'lh_token';

export const tokenStore = {
  get() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set(token) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      /* almacenamiento no disponible */
    }
  },
  clear() {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* almacenamiento no disponible */
    }
  },
};

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || null;
  }
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = tokenStore.get();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor. Revisa tu conexión.', 0);
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 401 && auth && token) window.dispatchEvent(new Event('auth:expired'));
    throw new ApiError(data?.message || 'Ocurrió un error inesperado', res.status, data?.errors);
  }
  return data;
}

const qs = (params = {}) => {
  const clean = Object.entries(params).filter(([, val]) => val !== undefined && val !== '' && val !== null);
  return clean.length ? `?${new URLSearchParams(clean)}` : '';
};

export const api = {
  // Autenticación
  login: (body) => request('/auth/login', { method: 'POST', body, auth: false }),
  register: (body) => request('/auth/register', { method: 'POST', body, auth: false }),
  forgot: (correo) => request('/auth/forgot', { method: 'POST', body: { correo }, auth: false }),
  reset: (token, password) => request('/auth/reset', { method: 'POST', body: { token, password }, auth: false }),
  me: () => request('/auth/me'),
  updateMe: (body) => request('/auth/me', { method: 'PUT', body }),

  // Destinos
  destinos: (params) => request(`/destinos${qs(params)}`, { auth: false }),
  crearDestino: (body) => request('/destinos', { method: 'POST', body }),
  actualizarDestino: (id, body) => request(`/destinos/${id}`, { method: 'PUT', body }),
  eliminarDestino: (id) => request(`/destinos/${id}`, { method: 'DELETE' }),

  // Favoritos (cliente)
  favoritos: () => request('/favoritos'),
  agregarFavorito: (id) => request(`/favoritos/${id}`, { method: 'POST' }),
  quitarFavorito: (id) => request(`/favoritos/${id}`, { method: 'DELETE' }),

  // Administración
  adminStats: () => request('/admin/stats'),
  adminUsuarios: () => request('/admin/usuarios'),
  adminCambiarRol: (id, rol) => request(`/admin/usuarios/${id}`, { method: 'PATCH', body: { rol } }),
  adminEliminarUsuario: (id) => request(`/admin/usuarios/${id}`, { method: 'DELETE' }),
};
