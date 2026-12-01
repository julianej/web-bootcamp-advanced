import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User, Role } from '../src/users/user.entity.js';

export async function signUp(
  app: INestApplication,
  username = 'ada',
  role: Role = 'member',
): Promise<string> {
  
  const password = 'correct horse battery staple';

  await request(app.getHttpServer())
    .post('/auth/register')
    .send({ username, password })
    .expect(201);

  if (role !== 'member') {
    await app
      .get<Repository<User>>(getRepositoryToken(User))
      .update({ username }, { role });
  }

  const response = await request(app.getHttpServer())
    .post('/auth/login')
    .send({ username, password })
    .expect(200);

  return response.body.accessToken;
}
