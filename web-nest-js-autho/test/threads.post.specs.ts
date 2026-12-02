

// Why this structure?
// - beforeAll() creates the NestJS application once for the suite.
// - beforeEach() creates a fresh thread before every test.
// - afterAll() closes the application after all tests.
// - Each it() tests one validation rule.


import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
} from 'vitest';

import request from 'supertest';

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module.js';

describe('POST /threads/:id/comments validation', () => {
  let app: INestApplication;
  let moduleFixture: TestingModule;
  let threadId: string;

  beforeAll(async () => {
    moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  beforeEach(async () => {
    const response = await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: 'Test thread',
        author: 'pixelpirate',
        body: 'Test body',
      })
      .expect(201);

    threadId = response.body.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('should reject an author containing only spaces', async () => {
    await request(app.getHttpServer())
      .post(`/threads/${threadId}/comments`)
      .send({
        author: '   ',
        body: 'Valid comment',
      })
      .expect(400);
  });

  it('should reject a body containing only spaces', async () => {
    await request(app.getHttpServer())
      .post(`/threads/${threadId}/comments`)
      .send({
        author: 'pixelpirate',
        body: '   ',
      })
      .expect(400);
  });
});
