
# 🌎 Lugares Hermosos

### ✨ Descubre, explora y enamórate de nuevos destinos.
ingresar admin: admin@lugareshermosos.com
contraseña: ronald123
seleciona rol:administrador

**Lugares Hermosos** es una aplicación web creada para descubrir lugares turísticos, explorar destinos y guardar los favoritos. Cuenta con una experiencia para clientes y un panel administrativo que permite gestionar la información de los destinos y los usuarios.

🌐 **Aplicación en línea:** [Visitar Lugares Hermosos](https://lugares-hermosos-front.vercel.app/)

---

## 📸 Sobre el proyecto

Lugares Hermosos busca ofrecer una manera sencilla y agradable de conocer destinos turísticos, consultar su información y organizar los lugares que más llaman la atención.

La plataforma cuenta con dos tipos de usuarios:

- 👤 **Cliente:** puede explorar destinos, consultar sus detalles, gestionar sus favoritos y actualizar su perfil.
- 🛠️ **Administrador:** puede gestionar los destinos turísticos y administrar los usuarios registrados.

---

## 🚀 Funcionalidades principales

### 🌄 Para los clientes

- 🔎 Explorar destinos turísticos.
- 📍 Consultar información y detalles de cada lugar.
- 🗂️ Descubrir destinos por categorías.
- ❤️ Guardar y consultar lugares favoritos.
- 👤 Crear una cuenta e iniciar sesión.
- ⚙️ Gestionar la información del perfil.
- 🔑 Recuperar la contraseña mediante el sistema habilitado.

### 🔐 Para los administradores

- 📊 Acceder a un panel administrativo protegido.
- 🌎 Consultar información de los destinos.
- ➕ Crear nuevos destinos turísticos.
- ✏️ Editar información de los destinos.
- 🗑️ Eliminar destinos.
- 👥 Administrar los usuarios registrados.

### 📱 Experiencia de usuario

- 🎨 Diseño moderno e intuitivo.
- 📱 Interfaz adaptable a diferentes dispositivos.
- 🧭 Navegación sencilla entre secciones.
- 📲 Aplicación web progresiva (PWA).

---

## 🧰 Tecnologías utilizadas

| Tecnología | Descripción |
|---|---|
| ⚛️ React 18 | Construcción de la interfaz |
| ⚡ Vite | Desarrollo y compilación |
| 🎨 Material UI | Componentes visuales |
| 🧭 React Router | Navegación entre páginas |
| 🟢 Node.js | Entorno de ejecución del backend |
| 🚂 Express | Construcción de la API |
| 🐘 PostgreSQL | Sistema de base de datos |
| ☁️ Neon | Alojamiento de la base de datos |
| 🔑 JWT | Autenticación de usuarios |
| 🔒 bcryptjs | Protección de contraseñas |
| ✅ Zod | Validación de datos |
| 🚀 Vercel | Despliegue de la aplicación |

---

## 🏗️ Estructura del proyecto

```text
lugares-hermosos/
│
├── backend/
│   ├── api/
│   ├── database/
│   │   └── schema.sql
│   ├── scripts/
│   │   ├── db-init.js
│   │   └── seed.js
│   └── src/
│       ├── middleware/
│       ├── routes/
│       ├── utils/
│       ├── app.js
│       ├── config.js
│       └── db.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── hooks/
│       ├── pages/
│       │   ├── admin/
│       │   └── cliente/
│       └── utils/
│
└── README.md
```

---

## ⚙️ Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd lugares-hermosos
```

### 2. Configurar el backend

```bash
cd backend
npm install
```

Crear un archivo `.env` a partir de `.env.example` y configurar las variables necesarias:

- `DATABASE_URL`
- `JWT_SECRET`
- `CORS_ORIGIN`
- `FRONTEND_URL`

### 3. Preparar la base de datos

```bash
npm run db:init
npm run db:seed
```

### 4. Iniciar el backend

```bash
npm run dev
```

El servidor estará disponible en:

`http://localhost:4000`

### 5. Iniciar el frontend

Abrir otra terminal y ejecutar:

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en:

`http://localhost:5173`

---

## ☁️ Despliegue

El proyecto está desplegado utilizando **Vercel** y **Neon**.

- 🌐 **Frontend:** [Lugares Hermosos](https://lugares-hermosos-front.vercel.app/)
- ⚙️ **Backend:** desplegado en Vercel.
- 🗄️ **Base de datos:** PostgreSQL alojada en Neon.

El frontend y el backend funcionan como proyectos independientes y se comunican mediante una API.

Para el despliegue se configuran las variables de entorno correspondientes en cada proyecto.

---

## 🔐 Seguridad

El proyecto incorpora diferentes medidas para proteger la información:

- 🔑 Autenticación mediante JWT.
- 🔒 Contraseñas protegidas con bcrypt.
- 🛡️ Rutas privadas según el rol del usuario.
- ✅ Validación de datos.
- 🔐 Protección de las rutas administrativas.
- ⚙️ Variables de entorno para la información sensible.

**Importante:** los archivos `.env` no deben subirse a GitHub.

---

## 🌱 Propósito del proyecto

Lugares Hermosos nace con la idea de reunir destinos turísticos en un solo espacio digital, facilitando su exploración y permitiendo que cada usuario pueda guardar aquellos lugares que le gustaría conocer.

Más que una plataforma de consulta, busca ser una pequeña ventana para descubrir nuevos lugares y despertar las ganas de viajar. 💚

---

## 💚 Créditos

**Proyecto:** Lugares Hermosos  
**Versión:** 1.0.0  
**Estado:** Desplegado y funcional 🚀
Autor:Ronald Fernando Luna Vidarte😁
ficha:3494620
Análisis y desarrollo de software
Desarrollado con dedicación, aprendizaje y muchas ganas de crear algo bonito y útil.

*Cada lugar tiene una historia por descubrir. 🌎✨*
