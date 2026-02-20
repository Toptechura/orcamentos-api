import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-key',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@toptechura.com.br',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3001',
  timezone: process.env.TZ || 'America/Sao_Paulo',
  nfse: {
    provider: process.env.NFSE_PROVIDER || 'none',
    apiKey: process.env.NFSE_API_KEY || '',
    apiUrl: process.env.NFSE_API_URL || '',
  },
};
