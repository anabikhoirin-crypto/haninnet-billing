// HaninNet Billing System Express Server with Vite Middleware
import express from 'express';
import path from 'path';
import fs from 'fs';
import cookieParser from 'cookie-parser';
import { createServer as createViteServer } from 'vite';
import { apiRouter } from './app/routes/api';
import { errorHandler } from './app/middlewares';
import { getDb } from './app/database/sqlite';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  // Initialize SQLite Database
  try {
    await getDb();
    console.log('[HaninNet] SQLite Database initialized & verified successfully.');
  } catch (err) {
    console.error('[HaninNet] Failed to initialize SQLite database:', err);
  }

  // Middleware
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());

  // Uploads directory
  const uploadsDir = path.resolve(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  app.use('/uploads', express.static(uploadsDir));

  // Mount API Routes FIRST
  app.use('/api', apiRouter);

  // Error handling middleware
  app.use(errorHandler);

  // Vite Middleware for SPA development / production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[HaninNet Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
