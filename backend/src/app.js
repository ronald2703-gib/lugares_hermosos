import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config.js';
import { query } from './db.js';
import { errorHandler, notFound } from './middleware/error.js';
import { asyncHandler } from './utils/http.js';
import adminRouter from './routes/admin.js';
import authRouter from './routes/auth.js';
import destinosRouter from './routes/destinos.js';
import favoritosRouter from './routes/favoritos.js';

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin(origin, callback) {
      // Sin origin = herramientas como curl/Postman o peticiones del mismo servidor
      callback(null, !origin || config.corsOrigins.includes(origin));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 86400,
  }),
);
app.use(express.json({ limit: '100kb' }));

app.get('/', (_req, res) => res.json({ name: 'Lugares Hermosos API', status: 'ok' }));

app.get(
  '/api/health',
  asyncHandler(async (_req, res) => {
    await query('SELECT 1');
    res.json({ status: 'ok', database: 'conectada' });
  }),
);

app.use('/api/auth', authRouter);
app.use('/api/destinos', destinosRouter);
app.use('/api/favoritos', favoritosRouter);
app.use('/api/admin', adminRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
