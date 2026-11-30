import { INestApplication } from '@nestjs/common';
import request from 'supertest';

export async function signUp(
  app: INestApplication,
  username = 'ada',
): Promise<string> {
  const password = 'correct horse battery staple';

  // Register user
  await request(app.getHttpServer())
    .post('/auth/register')
    .send({
      username,
      password,
    })
    .expect(201);

  // Log in user
  const response = await request(app.getHttpServer())
    .post('/auth/login')
    .send({
      username,
      password,
    })
    .expect(200);

  return response.body.accessToken;
}