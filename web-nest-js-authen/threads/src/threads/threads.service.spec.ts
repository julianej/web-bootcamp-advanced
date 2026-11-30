
// threads.service.spec.ts 
// is intended for unit tests of ThreadsService, not HTTP integration tests.


import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { vi, describe, it, expect, beforeEach } from 'vitest';

import { ThreadsService } from './thread.service-typeorm.js';
import { Thread } from './thread.entity.js';
import { CommentsService } from '../comments/comments.service.js';


// INSTALL npm install --save-dev vitest
// npm install --save-dev @nestjs/testing


// MOCK REPOSITORY
// The mocks are reset before every test, 
// and satisfies checks each mock object against the type it replaces

const mockThreadsRepository = {
  findOne: vi.fn().mockResolvedValue(null),
  find: vi.fn(),
  create: vi.fn(),
  save: vi.fn(),
  delete: vi.fn(),
} satisfies Pick<
  Repository<Thread>,
  'findOne' | 'find' | 'create' | 'save' | 'delete' 
>;

// Repository<Thread> is the original dependency type.
// Pick selects only the methods your service needs.
// satisfies checks that your mock provides those methods.


// MOCK COMMENTS SERVICE
const mockCommentsService = {
  create: vi.fn(),
} satisfies Pick<CommentsService, 'create'>;


describe('ThreadsService', () => {
  let service: ThreadsService;

  // SETUP BEFORE EACH TEST
  beforeEach(async () => {
    // The mocks are reset before every test, 
    // and satisfies checks each mock object against the type it replaces
    vi.resetAllMocks();

    const module: TestingModule =
    // The tests create ThreadsService with Test.createTestingModule() 
    // and replace its repository and CommentsService with mocks
      await Test.createTestingModule({
        providers: [
          ThreadsService,
          {
            provide: getRepositoryToken(Thread),
            useValue: mockThreadsRepository,
          },
          {
            provide: CommentsService,
            useValue: mockCommentsService,
          },
        ],
      }).compile();

    service = module.get<ThreadsService>(ThreadsService);
  });

  

  // TEST 1: UNKNOWN THREAD
  it('throws NotFoundException for an unknown thread ID', async () => {
    mockThreadsRepository.findOne.mockResolvedValue(null);

    await expect(
      service.findOne('unknown-id'),
    ).rejects.toThrow(NotFoundException); // return null;
  });
  
});

// TEMPORARY TYPE ERROR — ADD THIS LINE HERE:
// const testValue: string = 123;
// console.log(testValue);


// Done when: npm run check > tsc --noEmit
// npm test > then let findById() 
// return null for an unknown ID instead of throwing: at least one test turns red. Undo the change.