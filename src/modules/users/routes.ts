import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { prisma } from '../../common/prisma.js';
import { NotFoundError } from '../../common/middleware/errorHandler.js';

const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
});

export async function userRoutes(app: FastifyInstance) {
  // Get all users (paginated)
  app.get('/', async (request) => {
    const { page = '1', limit = '10' } = request.query as Record<string, string>;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take,
        select: {
          id: true,
          email: true,
          name: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count(),
    ]);

    return {
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / take),
      },
    };
  });

  // Get user by ID
  app.get('/:id', async (request) => {
    const { id } = request.params as { id: string };

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  });

  // Update user
  app.patch('/:id', async (request) => {
    const { id } = request.params as { id: string };
    const body = updateUserSchema.parse(request.body);

    const user = await prisma.user.update({
      where: { id },
      data: body,
      select: {
        id: true,
        email: true,
        name: true,
        updatedAt: true,
      },
    });

    return user;
  });

  // Delete user
  app.delete('/:id', async (request, reply) => {
    const { id } = request.params as { id: string };

    await prisma.user.delete({ where: { id } });

    return reply.status(204).send();
  });
}
