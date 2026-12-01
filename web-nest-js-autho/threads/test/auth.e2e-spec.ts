
// AUTHORIZATION SCENARIOS

import { Test } from '@nestjs/testing';

// import {
//   INestApplication,
//   ValidationPipe,
// } from '@nestjs/common';

// TEST WITH VITES
// npx vitest run --config vitest.config.e2e.ts test/auth.e2e-spec.ts

import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
} from 'vitest';

import {
  INestApplication,
  ValidationPipe,
} from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../src/users/user.entity.js';
import { signUp } from './signup.js';

// npm install argon2
import * as argon2 from 'argon2';

// WOTHOUT ENV. // Without JWT_SECRET, the application does not start
// cehck your env. File


describe('Auth registration (e2e)', () => {
  let app: INestApplication;

  // TEST USER REPO: USER
  let usersRepository: Repository<User>;


    beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
        imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    usersRepository = moduleFixture.get<Repository<User>>(
        getRepositoryToken(User),
    );

    app.useGlobalPipes(
        new ValidationPipe({
        whitelist: true,
        transform: true,
        }),
    );

    await app.init();
    });

    afterAll(async () => {
        await app.close();
    });


  // EXACTLY 1x ID & UER NAME 201
  it('registers a user and returns exactly id and username', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({
        username: 'ada',
        password: 'correct horse battery staple',
      })
      .expect(201);

    expect(response.body).toEqual({
      id: expect.any(String),
      username: 'ada',
    });

  });

// USER EXIST ALREADY 409
  it('returns 409 when username already exists', async () => {
    const user = {
      username: 'grace',
      password: 'correct horse battery staple',
    };

    await request(app.getHttpServer())
      .post('/auth/register')
      .send(user)
      .expect(201);

    await request(app.getHttpServer())
      .post('/auth/register')
      .send(user)
      .expect(409);
  });


    // TEST PASSWORD HASH
    // npx vitest run --config vitest.config.e2e.ts test/auth.e2e-spec.ts

    it('stores an Argon2id hash instead of the original password', async () => {
    const password = 'correct horse battery staple';

    await request(app.getHttpServer())
        .post('/auth/register')
        .send({
        username: 'alan',
        password,
        })
        .expect(201);

        const user = await usersRepository.findOneBy({
            username: 'alan',
        });

        expect(user).not.toBeNull();

        // The users table stores an Argon2id hash for each user, never the password itself.
        expect(user!.passwordHash).not.toBe(password);

        // Hash uses Argon2id
        expect(user!.passwordHash).toMatch(/^\$argon2id\$/);

        expect(
            await argon2.verify(user!.passwordHash, password),
        ).toBe(true);
    });

// TEST ACCESS TOKEN
    it('logs in and returns an access token', async () => {
        const user = {
            username: 'ada-login',
            password: 'correct horse battery staple',
        };

        await request(app.getHttpServer())
            .post('/auth/register')
            .send(user)
            .expect(201);

        const response = await request(app.getHttpServer())
            .post('/auth/login')
            .send(user)
            .expect(200);

        expect(response.body).toEqual({
            accessToken: expect.any(String),
        });
     });

  // REJECT THREAD without TOKEN
     it('rejects creating a thread without a token', async () => {
        await request(app.getHttpServer())
            .post('/threads')
            .send({
            title: 'Hello',
            body: 'My message',
            })
            .expect(401);
        });

    // Thread = AUTHOR
    it('uses the authenticated user as the author', async () => {
    const token = await signUp(app, 'ada-thread');

    // A client cannot provide a different author
    await request(app.getHttpServer())
        .post('/threads')
        .set('Authorization', `Bearer ${token}`)
        .send({
        title: 'Hello',
        body: 'My message',
        author: 'eve',
        })
        .expect(400);

    // The authenticated user becomes the author
    const response = await request(app.getHttpServer())
        .post('/threads')
        .set('Authorization', `Bearer ${token}`)
        .send({
        title: 'Hello',
        body: 'My message',
        })
        .expect(201);

    expect(response.body.author).toBe('ada-thread');
    });


  // AUTH ME TEST
  it('returns the authenticated user', async () => {
    const token = await signUp(app, 'ada-me');

    const response = await request(app.getHttpServer())
      .get('/auth/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toEqual({
      id: expect.any(String),
      username: 'ada-me',
    });
  });

  it('rejects requests without a token', async () => {
    await request(app.getHttpServer())
      .get('/auth/me')
      .expect(401);
  });

  // MODERATOR CAN DELETE ANOTHER USER'S THREAD
  it('allows a moderator to delete another user\'s thread', async () => {
    const ownerToken = await signUp(app, 'thread-owner');
    const moderatorToken = await signUp(
      app,
      'thread-moderator',
      'moderator',
    );

    // Create thread as regular member
    const thread = await request(app.getHttpServer())
      .post('/threads')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        title: 'Thread by another user',
        body: 'This thread belongs to someone else',
      })
      .expect(201);

    // Delete thread as moderator
    await request(app.getHttpServer())
      .delete(`/threads/${thread.body.id}`)
      .set('Authorization', `Bearer ${moderatorToken}`)
      .expect(204);
  });

  // MODERATION NOTE AUTHORIZATION
  it('allows moderators to manage moderation notes but forbids members', async () => {
    const ownerToken = await signUp(app, 'note-owner');

    const moderatorToken = await signUp(
      app,
      'note-moderator',
      'moderator',
    );

    const memberToken = await signUp(app, 'note-member');

    // Create an existing thread
    const thread = await request(app.getHttpServer())
      .post('/threads')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        title: 'Thread for moderation',
        body: 'Content to review',
      })
      .expect(201);

    const threadId = thread.body.id;

    // Moderator sets moderation note
    await request(app.getHttpServer())
      .put(`/threads/${threadId}/moderation-note`)
      .set('Authorization', `Bearer ${moderatorToken}`)
      .send({
        note: 'Reviewed by moderator',
      })
      .expect(204);

    // Moderator reads moderation note
    const response = await request(app.getHttpServer())
      .get(`/threads/${threadId}/moderation-note`)
      .set('Authorization', `Bearer ${moderatorToken}`)
      .expect(200);

    expect(response.body).toEqual({
      note: 'Reviewed by moderator',
    });

    // Regular member cannot access moderation note
    await request(app.getHttpServer())
      .get(`/threads/${threadId}/moderation-note`)
      .set('Authorization', `Bearer ${memberToken}`)
      .expect(403);
  });
});

