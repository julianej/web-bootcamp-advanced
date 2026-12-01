
// ThreadsService handles BUSINESS logic

import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  OnApplicationBootstrap,
} from '@nestjs/common';

// migrated from your custom repository to TypeORM's injected Repository.
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual, FindOptionsWhere, } from 'typeorm';

import { Thread } from './thread.entity.js';
import type { AuthUser } from '../auth/auth.types.js';

import { Comment } from '../comments/comments.entity.js';
import { CreateCommentDto } from '../comments/create-comment.dto.js';

import { CommentsService } from '../comments/comments.service.js';

import { CreateThreadDto } from './create-thread.dto.js';
import { UpdateThreadDto } from './update-thread.dto.js';
// import type { ThreadChanges } from './thread.entity.js';
// import { ThreadPayload } from './thread.entity.js';

import { ThreadResponseDto } from './thread-response.dto.js';


// An empty database is the normal start. If you want sample threads to try things out,
const sampleThreads: Pick<Thread, 'title' | 'author' | 'body'>[] = [
  {
    title: "Tabs or spaces, final answer?",
    author: "pixelpirate",
    body: "My team argues about this in every code review. What does your formatter do?",
  },
  {
    title: "Is SQLite enough for a side project?",
    author: "neonbyte",
    body: "I expect maybe a hundred users. Do I really need a database server?",
  },
];

@Injectable()
export class ThreadsService implements OnApplicationBootstrap {

  // You injected REPOSITORY through the constructor:
  // OLD private readonly threadsRepository: ThreadsRepository
  // NEW injected the TypeORM repository as this.threads.

  constructor(
    @InjectRepository(Thread)
    private readonly threads: Repository<Thread>,
    // private readonly threadsRepository: Repository<Thread>,
    private readonly commentsService: CommentsService,
  ) {}

// GET /threads
// Every repository method returns a Promise.

// returns complete Thread entities:

//   async findAll(author?: string): Promise<Thread[]> {
//   return this.threads.find({
//     where: author !== undefined ? { author } : {},
//     order: {
//       createdAt: 'DESC',
//     },
//   });
// }

async findAll(
  since?: Date,
  author?: string,
): Promise<ThreadResponseDto[]> {
  
  const where: FindOptionsWhere<Thread> = {};

  if (author !== undefined) {
    where.author = author;
  }

  if (since !== undefined) {
    where.createdAt = MoreThanOrEqual(since);
  }

  const threads = await this.threads.find({
    where,
    relations: {
      comments: true,
    },
    order: {
      createdAt: 'DESC',
    },
  });

  return threads.map((thread) =>
    this.toThreadResponse(thread),
  );
}

  // TypeORM database operations are asynchronous. That's why we now use:
  // Finds the existing thread
  // GET /threads/:id
  async findOne(id: string): Promise<ThreadWithComments> {
  // async findOne(id: string): Promise<ThreadWithComments | null> {
    const thread = await this.threads.findOne({
      where: { id },
      relations: ['comments'],
    });

    if (!thread) {
      throw new NotFoundException(`Thread ${id} not found`);
    }

    // THROWS ERROR, because we Promise<ThreadWithComments>
    // if (!thread) {
    //   return null;
    // }

    return thread;
  }

  // GET /threads/:id
private async findOneOrThrow(id: string): Promise<Thread> {
  const thread = await this.threads.findOneBy({ id });

  if (!thread) {
    throw new NotFoundException(
      `Thread with ID ${id} not found`,
    );
  }

  return thread;
}


// GET /threads/:id/moderation-note
async getModerationNote(id: string): Promise<string | null> {
  const thread = await this.threads.findOneBy({ id });

  if (!thread) {
    throw new NotFoundException('Thread not found');
  }

  return thread.moderationNote;
}

// PUT /threads/:id/moderation-note
async setModerationNote(
  id: string,
  note: string,
): Promise<void> {
  const thread = await this.findOneOrThrow(id);

  thread.moderationNote = note;

  await this.threads.save(thread);
}

private async findOwnedThread(
  id: string,
  user: AuthUser,
): Promise<Thread> {
  const thread = await this.findOneOrThrow(id);

  if (thread.author !== user.username) {
    throw new ForbiddenException(
      'Only the author may modify this thread',
    );
  }

  return thread;
}

// POST /threads
// create(data: ThreadPayload): Thread {
//   return this.threadsRepository.create(data);
// }

async create(
  data: Pick<Thread, 'title' | 'author' | 'body'>,
): Promise<ThreadResponseDto> {
  const thread = this.threads.create(data);
  const savedThread = await this.threads.save(thread);

  return this.toThreadResponse(savedThread);
}

// POST /threads/:id/comments
async addComment(
  threadId: string,
  payload: CreateCommentDto,
): Promise<Comment> {
  const thread = await this.threads.findOneBy({
    id: threadId,
  });

  if (!thread) {
    throw new NotFoundException(
      `Thread with ID ${threadId} not found`,
    );
  }

  return this.commentsService.create(threadId, payload);
}

// PATCH /threads/:id
// NEW
// PATCH /threads/:id
async update(
  id: string,
  dto: UpdateThreadDto,
  user: AuthUser,
): Promise<ThreadResponseDto> {
  const thread = await this.threads.findOne({
    where: {
      id,
      author: user.username,
    },
    relations: {
      comments: true,
    },
  });

  if (!thread) {
    // Important: distinguish missing thread from wrong owner.
    const exists = await this.threads.existsBy({ id });

    if (exists) {
      throw new ForbiddenException(
        'Only the author may edit this thread',
      );
    }

    throw new NotFoundException(
      `Thread with ID ${id} not found`,
    );
  }

  this.threads.merge(thread, dto);

// OR EXPLICIT
//   if (dto.title !== undefined) {
//   thread.title = dto.title;
// }

// if (dto.body !== undefined) {
//   thread.body = dto.body;
// }

  const updatedThread = await this.threads.save(thread);

  // return this.threadsRepository.save(thread);
  // return this.threads.save(thread);
  return this.toThreadResponse(updatedThread);
}

// GET /authors
  async findAllAuthors(): Promise<{ author: string; threads: number }[]> {
    const authors = await this.threads
      .createQueryBuilder('thread')
      .select('thread.author', 'author')
      .addSelect('COUNT(*)', 'threads')
      .groupBy('thread.author')
      .orderBy('COUNT(*)', 'DESC')
      .addOrderBy('thread.author', 'ASC')
      .getRawMany<{ author: string; threads: string | number }>();

    return authors.map((author) => ({
      author: author.author,
      threads: Number(author.threads),
    }));
  }
// DELETE /threads/:id
async remove(
  user: AuthUser,
  id: string,
): Promise<void> {
  const thread = await this.threads.findOne({
    where: { id },
  });

  if (!thread) {
    throw new NotFoundException(
      `Thread with ID ${id} not found`,
    );
  }

  if (
    thread.author !== user.username &&
    user.role !== 'moderator'
  ) {
    throw new ForbiddenException();
  }

  await this.threads.delete(id);

  await this.commentsService.deleteByThread(id);
}

// FOR TESTING SAMPLE DATA
  async onApplicationBootstrap(): Promise<void> {
    if ((await this.threads.count()) > 0) return;

    const threads = this.threads.create(sampleThreads);

    await this.threads.save(threads);
  }

// FPRIVAT moderationNote
  private toThreadResponse(thread: Thread): ThreadResponseDto {
    return {
      id: thread.id,
      title: thread.title,
      author: thread.author,
      body: thread.body,
      createdAt: thread.createdAt,
      // COMMENTS
      comments: thread.comments ?? [],
    };
  }
}

export type ThreadWithCommentCount = Thread & {
  commentCount: number;
};


export type ThreadWithComments = Thread & {
  comments: Comment[];
};