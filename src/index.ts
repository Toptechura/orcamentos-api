import express from 'express';
import { config } from './config/server';
import { corsMiddleware } from './middleware/cors';
import { errorHandler } from './middleware/errorHandler';
import healthRoutes from './domains/health/health.routes';

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(corsMiddleware);

// Rotas
app.use('/', healthRoutes);

// Health check para Render
app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Orçamentos API - TopTechUra',
    version: '1.0.0',
  });
});

// Middleware de erro (deve ser o último)
app.use(errorHandler);

// Iniciar servidor
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🌍 CORS Origin: ${config.corsOrigin}`);
});

export default app;
