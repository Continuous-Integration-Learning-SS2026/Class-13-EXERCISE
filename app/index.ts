import fastify from 'fastify';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const server = fastify();

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

server.get('/ping', async (_, reply) => {
  try {
    await prisma.counter.create({
      data: {},
    });

    const count = await prisma.counter.count();

    return reply.status(200).send({ count });
  } catch (error: any) {
    return reply.status(500).send({ error: error?.message });
  }
});


server.get('/pong', async (request, reply) => {
  try {
    const latestEntry = await prisma.counter.findFirst({
      orderBy: { id: 'desc' },
    });

    if (latestEntry) {
      await prisma.counter.delete({
        where: { id: latestEntry.id },
      });
      return reply.status(200).send({ message: 'Ultima intrare a fost ștearsă!', deleted: latestEntry });
    } else {
      return reply.status(404).send({ message: 'Nu s-a găsit nicio intrare de șters.' });
    }
  } catch (error: any) {
    return reply.status(500).send({ error: error?.message });
  }
});



server.listen({
  host: HOST,
  port: Number(PORT),
}, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  console.log(`Server listening at ${address}`)
});

