
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module.js';

describe('POST /threads validation', () => {
  let app: INestApplication;
  let moduleFixture: TestingModule;

  beforeAll(async () => {
    moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should reject a title containing only spaces', async () => {
    await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: '   ',
        author: 'pixelpirate',
        body: 'Hello',
      })
      .expect(400);
  });

  it('should reject an author containing only spaces', async () => {
    await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: 'Hello',
        author: '   ',
        body: 'Hello',
      })
      .expect(400);
  });

  it('should reject a body containing only spaces', async () => {
    await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: 'Hello',
        author: 'pixelpirate',
        body: '   ',
      })
      .expect(400);
  });

  it('should trim whitespace around real text', async () => {
    const response = await request(app.getHttpServer())
      .post('/threads')
      .send({
        title: '  Hi  ',
        author: '  pixelpirate  ',
        body: '  Hello world  ',
      })
      .expect(201);

    expect(response.body.title).toBe('Hi');
    expect(response.body.author).toBe('pixelpirate');
    expect(response.body.body).toBe('Hello world');
  });
});
