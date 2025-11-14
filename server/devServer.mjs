import next from 'next';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import http from 'http';

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || 'localhost';
const dev = process.env.NODE_ENV !== 'production';

async function startServer() {
  const app = express();
  const nextApp = next({ dev, hostname: HOST, port: PORT });
  const handle = nextApp.getRequestHandler();

  // Process-level error handling
  process.on('unhandledRejection', (reason) => {
    console.error('[server] Unhandled Rejection:', reason);
  });
  process.on('uncaughtException', (err) => {
    console.error('[server] Uncaught Exception:', err);
  });

  try {
    await nextApp.prepare();

    // Request parsing middleware
    app.use(express.json({ limit: '1mb' }));
    app.use(express.urlencoded({ extended: true }));

    // Basic request logging
    app.use(morgan(dev ? 'dev' : 'combined'));

    // CORS for development
    app.use(
      cors({
        origin: (origin, callback) => callback(null, true),
        methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
        credentials: false,
      })
    );

    // Health check
    app.get('/healthz', (_req, res) => {
      res.status(200).json({ status: 'ok', uptime: process.uptime(), timestamp: Date.now() });
    });

    // Serve static files from public (if needed)
    app.use('/static', express.static(path.join(process.cwd(), 'public')));

    // All other requests handled by Next
    app.all('*', (req, res) => handle(req, res));

    const server = http.createServer(app);
    server.on('error', (err) => {
      console.error('[server] HTTP server error:', err);
    });

    server.listen(PORT, HOST, () => {
      console.log(`[server] Dev server ready at http://${HOST}:${PORT}`);
      console.log('[server] Try /healthz for health check');
    });
  } catch (err) {
    console.error('[server] Failed to start:', err);
    process.exit(1);
  }
}

startServer();

