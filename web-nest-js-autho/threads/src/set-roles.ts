import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';
import { UsersService } from './users/user.service.js';
import type { Role } from './users/user.entity.js';

async function bootstrap() {
  const [username, role] = process.argv.slice(2);

  if (
    !username ||
    (role !== 'member' && role !== 'moderator')
  ) {
    console.error(
      'Usage: npm run set-role -- <username> <member|moderator>',
    );
    process.exit(1);
  }

  const app = await NestFactory.createApplicationContext(
    AppModule,
    { logger: ['error'] },
  );

  try {
    await app.get(UsersService).setRole(username, role as Role);
    console.log(`Updated role for "${username}" to "${role}".`);
  } finally {
    await app.close();
  }
}

bootstrap();