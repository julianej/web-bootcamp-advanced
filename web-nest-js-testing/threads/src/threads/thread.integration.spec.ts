// This challenge moves from unit testing with mocks 
// to integration testing with a real database.
// npm install --save-dev vitest @nestjs/testing


import { Test, TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import { ThreadsModule } from './thread.module.js';
import { ThreadsService } from './thread.service-typeorm.js';


import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Thread } from './thread.entity.js';
import { Comment } from '../comments/comments.entity.js';

// Test A – Deleting a thread deletes its comments // Cascade delete
// Test B – Deleting a comment preserves it as deleted // Soft delete
// Test C – Filtering threads by author

describe('ThreadsModule integration', () => {
  let moduleRef: TestingModule;
  let threadsService: ThreadsService;

  let threadsRepository: Repository<Thread>;
  let commentsRepository: Repository<Comment>;

  // 5. Important: reset and close the database
  beforeEach(async () => {
  moduleRef = await Test.createTestingModule({
    imports: [
      TypeOrmModule.forRoot({
        type: 'better-sqlite3',
        database: ':memory:',
        autoLoadEntities: true,
        synchronize: true,
      }),
      ThreadsModule,
    ],
  }).compile();

    await moduleRef.init();

    threadsService = moduleRef.get(ThreadsService);

    threadsRepository = moduleRef.get(
        getRepositoryToken(Thread),
    );

    commentsRepository = moduleRef.get(
        getRepositoryToken(Comment),
    );
});
// 5. Important: reset and close the database
  afterEach(async () => {
    await moduleRef.close();
  });

// DESCRIBE THE TEST
//   it('should delete a thread and its comments', async () => {
//     // Test A
//   });

it('should delete a thread and its comments', async () => {
  // Arrange: create a thread
  const thread = await threadsRepository.save(
    threadsRepository.create({
      title: 'Test Thread',
      author: 'pixelpirate',
      body: 'Testing cascade deletion',
    }),
  );

  // Arrange: create a comment
  const comment = await commentsRepository.save(
    commentsRepository.create({
      threadId: thread.id,
      author: 'neonbyte',
      body: 'Test comment',
    }),
  );

  // Act: delete the thread
  await threadsService.remove(thread.id);

  // Assert: thread no longer exists
  const deletedThread = await threadsRepository.findOneBy({
    id: thread.id,
  });

  expect(deletedThread).toBeNull();

  // Assert: comment no longer exists
  const deletedComment = await commentsRepository.findOneBy({
    id: comment.id,
  });

  expect(deletedComment).toBeNull();
});



//   it('should soft-delete a comment', async () => {
//     // Test B
//   });



//   it('should filter threads by author', async () => {
//     // Test C
//   });
});

// 6. Final mutation test // onDelete: 'CASCADE'
// Open your comment entity and temporarily remove: