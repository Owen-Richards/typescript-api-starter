import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { authRoutes } from './modules/auth/routes.js';
import { userRoutes } from './modules/users/routes.js';
import { healthRoutes } from './modules/health/routes.js';
import { errorHandler } from './common/middleware/errorHandler.js';
import { config } from './config/index.js';

const server = Fastify({
  logger: {
    level: config.logLevel,
    transport: config.nodeEnv === 'development'
      ? { target: 'pino-pretty' }
      : undefined,
  },
});

async function bootstrap() {
  // Security middleware
  await server.register(cors, { origin: config.corsOrigin });
  await server.register(helmet);
  await server.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  });

  // Error handling
  server.setErrorHandler(errorHandler);

  // Routes
  await server.register(healthRoutes, { prefix: '/health' });
  await server.register(authRoutes, { prefix: '/api/auth' });
  await server.register(userRoutes, { prefix: '/api/users' });

  // Start server
  try {
    await server.listen({ port: config.port, host: '0.0.0.0' });
    server.log.info(`Server running on port ${config.port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

bootstrap();
