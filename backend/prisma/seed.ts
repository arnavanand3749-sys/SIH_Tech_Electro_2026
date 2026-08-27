import { PrismaClient } from '@prisma/client';
import { seedDb } from '../src/core/seed-db';

const prisma = new PrismaClient();

async function main() {
  await seedDb(prisma);
  console.log('Seed completed successfully');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
