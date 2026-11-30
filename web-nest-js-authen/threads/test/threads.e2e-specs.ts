import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Thread } from '../src/threads/thread.entity.js';

import { signUp } from './signup.js';

import request from 'supertest';

import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
} from 'vitest';

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module.js';

// TEST: 
// HTTP requests, status codes, response serialization

describe('Threads integration', () => {
    
// Each test starts its own application, 
// and the requests go through Supertest
    let app: INestApplication;
    let module: TestingModule;
    let token: string;

    beforeEach(async () => {
      module = await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

      app = module.createNestApplication();
      await app.init();

      token = await signUp(app);
    });

    afterEach(async () => {
    await app.close();
    });

  describe('moderationNote', () => {
    it('should store moderationNote but not expose it in API responses', async () => {
      // const createResponse = await request(app.getHttpServer())
      //   .post('/threads')
      //   .send({
      //     title: 'Test thread',
      //     author: 'pixelpirate',
      //     body: 'Test body',
      //     moderationNote: 'Flagged for review',
      //   })
      //   .expect(201);

     const createResponse = await request(app.getHttpServer())
      .post('/threads')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Test thread',
        body: 'Test body',
        moderationNote: 'Flagged for review',
      })
      .expect(201);

      const threadId = createResponse.body.id;

      const repository = module.get<Repository<Thread>>(
        getRepositoryToken(Thread),
      );

      const storedThread = await repository.findOneBy({
        id: threadId,
      });

      expect(storedThread?.moderationNote).toBe('Flagged for review');

      const singleResponse = await request(app.getHttpServer())
        .get(`/threads/${threadId}`)
        .expect(200);

      expect(singleResponse.body).not.toHaveProperty('moderationNote');

      const listResponse = await request(app.getHttpServer())
        .get('/threads')
        .expect(200);

      const thread = listResponse.body.find(
        (thread: { id: string }) => thread.id === threadId,
      );

      expect(thread).toBeDefined();
      expect(thread).not.toHaveProperty('moderationNote');
    });
  });

// 1. Test invalid UUID → 400
  describe('GET /threads/:id', () => {
    it('should return 400 for an invalid UUID', async () => {
      await request(app.getHttpServer())
        .get('/threads/abc')
        .expect(400);
    });

// 2. Test valid but non-existing UUID → 404
// 3. Test with it.only: it.only('should return 400 for an invalid UUID', async () => {

    it('should return 404 for a valid but non-existing UUID', async () => {
      await request(app.getHttpServer())
        .get('/threads/00000000-0000-4000-8000-000000000000')
        .expect(404);
    });
  });
});