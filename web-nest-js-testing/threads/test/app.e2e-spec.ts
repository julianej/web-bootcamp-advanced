// Your E2E tests must start AppModule unchanged.
// In vitest.config.e2e.ts, configure:


import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';

import request from 'supertest';

import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
} from 'vitest';

import { AppModule } from '../src/app.module.js';

describe('Cyber Chat E2E', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

    app = moduleFixture.createNestApplication();

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('should follow a thread through its complete lifecycle', async () => {
    // 1. CREATE THREAD
    const threadResponse = await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: 'E2E Test Thread',
        author: 'pixelpirate',
        body: 'Testing the complete lifecycle',
      })
      .expect(201);

    const threadId = threadResponse.body.id;

    // 2. CREATE COMMENT
    const commentResponse = await request(app.getHttpServer())
      .post(`/threads/${threadId}/comments`)
      .send({
        author: 'neonbyte',
        body: 'This is an E2E comment',
      })
      .expect(201);

    const commentId = commentResponse.body.id;

    // 3. READ THREAD WITH COMMENT
    const readResponse = await request(app.getHttpServer())
      .get(`/threads/${threadId}`)
      .expect(200);

    expect(readResponse.body.comments).toHaveLength(1);
    expect(readResponse.body.comments[0].id).toBe(commentId);

    // 4. DELETE THREAD
    await request(app.getHttpServer())
      .delete(`/threads/${threadId}`)
      .expect(204);

    // 5. VERIFY COMMENT RETURNS 404
    await request(app.getHttpServer())
      .get(`/comments/${commentId}`)
      .expect(404);
  });
});
