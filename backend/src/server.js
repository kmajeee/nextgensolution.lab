import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { connectDatabase } from './config/db.js';
import contactRoutes from './routes/contactRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = Number(process.env.PORT || 5000);

// Trust proxy headers when deployed behind Vercel / reverse proxies
app.set('trust proxy', 1);

// Security headers
app.use(helmet());

// Flexible CORS configuration (supports same-origin Vercel Services + configured origins)
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.endsWith('.vercel.app')
      ) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS policy'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '4mb' }));

// Ensure MongoDB connection is ready on serverless cold starts
app.use(async (_req, _res, next) => {
  await connectDatabase();
  next();
});

// Routes
app.use('/api', contactRoutes);
app.use('/api', adminRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});

// Central error handler
app.use((err, _req, res, _next) => {
  if (err?.message === 'Origin not allowed by CORS policy') {
    return res.status(403).json({ success: false, message: 'CORS policy blocked this request.' });
  }
  console.error('[SERVER] Unhandled error:', err);
  return res.status(500).json({ success: false, message: 'Internal server error.' });
});

// Only bind a local port when running outside Vercel serverless runtime
if (!process.env.VERCEL) {
  connectDatabase().then(() => {
    app.listen(PORT, () => {
      console.log(`[SERVER] NS Lab API listening on http://localhost:${PORT}`);
    });
  });
}

export default app;
