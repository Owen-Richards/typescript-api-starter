import { FastifyInstance } from 'fastify';
import { prisma } from '../../common/prisma.js';

export async function healthRoutes(app: FastifyInstance) {
  // Liveness probe
  app.get('/live', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Readiness probe
  app.get('/ready', async () => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return {
        status: 'ok',
        checks: {
          database: 'healthy',
        },
        timestamp: new Date().toISOString(),
      };
    } catch {
      return {
        status: 'degraded',
        checks: {
          database: 'unhealthy',
        },
        timestamp: new Date().toISOString(),
      };
    }
  });

  // Detailed health check
  app.get('/', async () => {
    const start = Date.now();
    let dbLatency = -1;
    let dbStatus = 'unhealthy';

    try {
      const dbStart = Date.now();
      await prisma.$queryRaw`SELECT 1`;
      dbLatency = Date.now() - dbStart;
      dbStatus = 'healthy';
    } catch {
      // Database is unhealthy
    }

    return {
      status: dbStatus === 'healthy' ? 'ok' : 'degraded',
      version: process.env.npm_package_version || '1.0.0',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      checks: {
        database: {
          status: dbStatus,
          latency: dbLatency,
        },
      },
      responseTime: Date.now() - start,
    };
  });
}
