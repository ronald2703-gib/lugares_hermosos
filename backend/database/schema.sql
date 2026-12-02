-- =====================================================================
--  Lugares Hermosos · esquema para Neon (PostgreSQL)
--  Basado en tu script de ejemplo (usuario / rol), ampliado para la app.
--  Se puede ejecutar varias veces sin duplicar datos.
-- =====================================================================

-- Si ya ejecutaste el script de ejemplo (usuario, rol, proyecto, asignacion)
-- en esta misma base, descomenta estas líneas UNA vez para empezar limpio:
-- DROP TABLE IF EXISTS "asignacion" CASCADE;
-- DROP TABLE IF EXISTS "proyecto"   CASCADE;
-- DROP TABLE IF EXISTS "usuario"    CASCADE;
-- DROP TABLE IF EXISTS "rol"        CASCADE;

-- 1. Tablas ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS "rol" (
  "id_rol"          int PRIMARY KEY,
  "rol"             varchar(50) UNIQUE NOT NULL,
  "descripcion_rol" varchar(255)
);

CREATE TABLE IF NOT EXISTS "usuario" (
  "id_usuario"     int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "nombre_usuario" varchar(100) NOT NULL,
  "correo"         varchar(100) UNIQUE NOT NULL,
  "password"       varchar(100) NOT NULL,            -- hash bcrypt, nunca texto plano
  "id_rol"         int NOT NULL REFERENCES "rol" ("id_rol"),
  "creado_en"      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "destino" (
  "id_destino"   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "nombre"       varchar(120) UNIQUE NOT NULL,
  "pais"         varchar(80)  NOT NULL,
  "categoria"    varchar(40)  NOT NULL
                 CHECK ("categoria" IN ('Playa','Montaña','Cultura','Naturaleza','Ciudad')),
  "descripcion"  text         NOT NULL,
  "imagen_url"   text         NOT NULL,
  "calificacion" numeric(2,1) NOT NULL DEFAULT 4.5 CHECK ("calificacion" BETWEEN 0 AND 5),
  "mejor_epoca"  varchar(80),
  "destacado"    boolean      NOT NULL DEFAULT false,
  "creado_en"    timestamptz  NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "favorito" (
  "id_usuario" int NOT NULL REFERENCES "usuario" ("id_usuario") ON DELETE CASCADE,
  "id_destino" int NOT NULL REFERENCES "destino" ("id_destino") ON DELETE CASCADE,
  "creado_en"  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY ("id_usuario", "id_destino")
);

CREATE TABLE IF NOT EXISTS "password_reset" (
  "id_reset"   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "id_usuario" int NOT NULL REFERENCES "usuario" ("id_usuario") ON DELETE CASCADE,
  "token_hash" varchar(64) NOT NULL UNIQUE,          -- sha256 del token enviado al correo
  "expira_en"  timestamptz NOT NULL,
  "usado"      boolean NOT NULL DEFAULT false
);

CREATE INDEX IF NOT EXISTS "idx_usuario_rol"      ON "usuario" ("id_rol");
CREATE INDEX IF NOT EXISTS "idx_favorito_destino" ON "favorito" ("id_destino");
CREATE INDEX IF NOT EXISTS "idx_destino_categoria" ON "destino" ("categoria");

-- 2. Datos iniciales ---------------------------------------------------

INSERT INTO "rol" ("id_rol", "rol", "descripcion_rol") VALUES
  (1, 'Admin',   'Gestiona destinos y usuarios'),
  (2, 'Cliente', 'Explora destinos y guarda favoritos')
ON CONFLICT ("id_rol") DO NOTHING;

INSERT INTO "destino"
  ("nombre", "pais", "categoria", "descripcion", "imagen_url", "calificacion", "mejor_epoca", "destacado")
VALUES
  ('Santorini', 'Grecia', 'Playa',
   'Casas blancas con cúpulas azules sobre acantilados volcánicos que miran al Egeo. Sus atardeceres en Oia son de los más fotografiados del planeta.',
   'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
   4.9, 'Mayo a octubre', true),
  ('Kioto', 'Japón', 'Cultura',
   'Templos milenarios, caminos de torii rojos y barrios de geishas. Con cerezos en primavera y arces en otoño, la ciudad cambia de color con las estaciones.',
   'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
   4.8, 'Marzo a mayo y octubre a noviembre', true),
  ('Bali', 'Indonesia', 'Naturaleza',
   'Terrazas de arroz, templos entre la selva y playas de arena oscura. Un rincón para desconectarse, hacer yoga y recorrer cascadas escondidas.',
   'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
   4.7, 'Abril a octubre', true),
  ('Cinque Terre', 'Italia', 'Ciudad',
   'Cinco pueblos de colores colgados sobre el mar Ligur y unidos por senderos y trenes. Perfecto para caminar, comer focaccia y mirar el mar desde las alturas.',
   'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
   4.7, 'Abril a junio y septiembre', false),
  ('Maldivas', 'Maldivas', 'Playa',
   'Atolones de aguas turquesa, arrecifes llenos de vida y bungalós sobre el mar. El destino ideal para descansar, bucear y ver estrellas sin luces de ciudad.',
   'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
   4.9, 'Noviembre a abril', true),
  ('Machu Picchu', 'Perú', 'Cultura',
   'Ciudadela inca a más de 2.400 metros de altura, rodeada de montañas cubiertas de niebla. Un viaje al corazón de los Andes y de una civilización fascinante.',
   'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80',
   4.9, 'Mayo a septiembre', true),
  ('Banff', 'Canadá', 'Montaña',
   'Lagos color esmeralda, glaciares y picos nevados en las Rocosas canadienses. Ideal para senderismo, canoas al amanecer y fotografías que parecen postales.',
   'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
   4.8, 'Junio a septiembre', false),
  ('Islandia', 'Islandia', 'Naturaleza',
   'Cascadas, volcanes, glaciares y auroras boreales en una isla que parece de otro planeta. Se recorre por carretera, con paradas en playas negras y aguas termales.',
   'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80',
   4.8, 'Septiembre a marzo (auroras)', false)
ON CONFLICT ("nombre") DO NOTHING;

-- Los usuarios de prueba (admin y cliente) se crean con `npm run db:seed`
-- porque sus contraseñas deben guardarse cifradas con bcrypt.
