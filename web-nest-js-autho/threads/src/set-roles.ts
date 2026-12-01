import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';
import { UsersService } from './users/user.service.js';
import type { Role } from './users/user.entity.js';


// OPTIONAL ROLE
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../src/users/user.entity.js';

// TEST ROLES
// npm run build
// node dist/set-role.js YOUR_USERNAME moderator


// curl -X POST http://localhost:3002/auth/login \
//   -H "Content-Type: application/json" \
//   -d '{"username":"YOUR_USERNAME","password":"YOUR_PASSWORD"}'

// DELETE ANOTHERS USER THREAD
// curl -X DELETE http://localhost:3002/threads/THREAD_ID \
//   -H "Authorization: Bearer YOUR_NEW_TOKEN"

// SET MODERATION NOTE
// curl -X PATCH http://localhost:3000/threads/THREAD_ID/moderation-note \
//   -H "Authorization: Bearer YOUR_NEW_TOKEN" \
//   -H "Content-Type: application/json" \
//   -d '{"note":"Reviewed by moderator"}'

// VERIFY MEMBERS CANNOT SET MODERATION NOTE
// curl -X PATCH http://localhost:3000/threads/THREAD_ID/moderation-note \
//   -H "Authorization: Bearer MEMBER_TOKEN" \
//   -H "Content-Type: application/json" \
//   -d '{"note":"Unauthorized moderation attempt"}'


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