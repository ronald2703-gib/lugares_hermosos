# Lugares Hermosos

Landing de lugares para conocer, con acceso unificado (iniciar sesión, crear cuenta y recuperar contraseña), un panel para **Cliente** y otro para **Administrador**.

- **Frontend:** React 18 + Material UI 6 + React Router, PWA con `vite-plugin-pwa` (configurada en `frontend/vite.config.js`).
- **Backend:** Node.js + Express, JWT, bcrypt, validación con zod.
- **Base de datos:** PostgreSQL en Neon.

```
lugares-hermosos/
├── backend/    API Express (también lista para Vercel: api/index.js + vercel.json)
│   ├── database/schema.sql   tablas + datos iniciales
│   ├── scripts/              db-init.js (aplica el esquema) y seed.js (usuarios de prueba)
│   └── src/                  config, db, middleware, routes
└── frontend/   React + MUI + PWA
```

## 1. Base de datos (Neon)

1. En Neon abre el **SQL Editor** y pega el contenido de `backend/database/schema.sql`, o bien ejecuta `npm run db:init` en `backend/` (paso 2).
   Si ya habías corrido el script de ejemplo (`usuario`, `rol`, `proyecto`, `asignacion`) en la misma base, descomenta las líneas `DROP TABLE` del inicio del archivo la primera vez.
2. Copia la **connection string** (usa la versión *pooled*) desde el panel de Neon.

## 2. Backend en local

```bash
cd backend
npm install
cp .env.example .env        # completa DATABASE_URL y JWT_SECRET
npm run db:init             # crea tablas, roles y destinos
npm run db:seed             # crea admin y cliente de prueba
npm run dev                 # http://localhost:4000/api/health
```

Usuarios de prueba (cámbialos antes de publicar):

| Rol     | Correo                       | Contraseña    |
| ------- | ---------------------------- | ------------- |
| Admin   | admin@lugareshermosos.com    | Admin12345    |
| Cliente | cliente@lugareshermosos.com  | Cliente12345  |

## 3. Frontend en local

```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173 (Vite redirige /api a localhost:4000)
```

## 4. Desplegar

### Backend (Vercel)
1. Nuevo proyecto en Vercel → importa el repo → **Root Directory: `backend`**.
2. Variables de entorno: `DATABASE_URL`, `JWT_SECRET` (32+ caracteres), `CORS_ORIGIN` (URL del frontend), `FRONTEND_URL` (la misma), `NODE_ENV=production`, y opcionalmente `ADMIN_INVITE_CODE`, `RESEND_API_KEY`, `EMAIL_FROM`.
3. Despliega y prueba `https://TU-BACKEND.vercel.app/api/health` (debe responder `database: "conectada"`).

### Frontend (Vercel)
1. Otro proyecto en Vercel → **Root Directory: `frontend`** (Vite se detecta solo).
2. Variable de entorno: `VITE_API_URL=https://TU-BACKEND.vercel.app/api`.
3. Despliega. Luego vuelve al backend y pon la URL final en `CORS_ORIGIN` y `FRONTEND_URL`; redeploy.

## Detalles a tener en cuenta

- **Roles:** al iniciar sesión se elige Cliente o Administrador y el servidor verifica que la cuenta tenga ese rol. Registrarse como Cliente es libre; para registrarse como Administrador hay que escribir el código `ADMIN_INVITE_CODE` (si está vacío, esa opción queda deshabilitada).
- **Recuperación de contraseña:** el enlace se envía por correo con [Resend](https://resend.com) si defines `RESEND_API_KEY`. Sin esa variable, en desarrollo el enlace aparece en pantalla; en producción no se envía nada.
- **Imágenes:** vienen de Unsplash por URL. Si alguna no carga se muestra un degradado; el admin puede cambiar la URL desde *Destinos*.
- **PWA:** se instala desde el navegador (Chrome/Edge/Android). El service worker solo se genera en `npm run build`; pruébalo con `npm run preview`.
- **Contraseñas:** se guardan con bcrypt. Quité el `UNIQUE` de la columna `password` de tu ejemplo porque dos usuarios pueden tener la misma contraseña.
