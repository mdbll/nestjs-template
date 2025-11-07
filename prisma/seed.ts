import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { ENV } from 'src/common/config/constants';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash(ENV.SEED_ADMIN_PASSWORD, 12);

  await prisma.user.upsert({
    where: { email: ENV.SEED_ADMIN_EMAIL},
    update: {},
    create: {
      email: ENV.SEED_ADMIN_EMAIL,
      passwordHash,
      firstName: 'Admin',
      lastName: 'User',
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
