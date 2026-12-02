// ThreadsService handles business logic.
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, NotFoundException, } from '@nestjs/common';
// migrated from your custom repository to TypeORM's injected Repository.
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual, } from 'typeorm';
import { Thread } from './thread.entity.js';
import { CommentsService } from '../comments/comments.service.js';
// An empty database is the normal start. If you want sample threads to try things out,
const sampleThreads = [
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
let ThreadsService = class ThreadsService {
    threads;
    commentsService;
    // You injected REPOSITORY through the constructor:
    // OLD private readonly threadsRepository: ThreadsRepository
    // NEW injected the TypeORM repository as this.threads.
    constructor(threads, 
    // private readonly threadsRepository: Repository<Thread>,
    commentsService) {
        this.threads = threads;
        this.commentsService = commentsService;
    }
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
    async findAll(since, author) {
        const where = {};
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
        return threads.map((thread) => this.toThreadResponse(thread));
    }
    // TypeORM database operations are asynchronous. That's why we now use:
    // Finds the existing thread
    // GET /threads/:id
    async findOne(id) {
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
    // POST /threads
    // create(data: ThreadPayload): Thread {
    //   return this.threadsRepository.create(data);
    // }
    async create(data) {
        const thread = this.threads.create(data);
        const savedThread = await this.threads.save(thread);
        return this.toThreadResponse(savedThread);
    }
    // POST /threads/:id/comments
    async addComment(threadId, payload) {
        const thread = await this.threads.findOneBy({
            id: threadId,
        });
        if (!thread) {
            throw new NotFoundException(`Thread with ID ${threadId} not found`);
        }
        return this.commentsService.create(threadId, payload);
    }
    // PATCH /threads/:id
    // NEW
    async update(id, dto) {
        const thread = await this.threads.findOne({
            where: { id },
            relations: {
                comments: true,
            },
        });
        if (!thread) {
            throw new NotFoundException(`Thread with ID ${id} not found`);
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
    async findAllAuthors() {
        const authors = await this.threads
            .createQueryBuilder('thread')
            .select('thread.author', 'author')
            .addSelect('COUNT(*)', 'threads')
            .groupBy('thread.author')
            .orderBy('COUNT(*)', 'DESC')
            .addOrderBy('thread.author', 'ASC')
            .getRawMany();
        return authors.map((author) => ({
            author: author.author,
            threads: Number(author.threads),
        }));
    }
    // DELETE /threads/:id
    async remove(id) {
        const result = await this.threads.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Thread with ID ${id} not found`);
        }
        await this.commentsService.deleteByThread(id);
    }
    // FOR TESTING SAMPLE DATA
    async onApplicationBootstrap() {
        if ((await this.threads.count()) > 0)
            return;
        const threads = this.threads.create(sampleThreads);
        await this.threads.save(threads);
    }
    // FPRIVAT moderationNote
    toThreadResponse(thread) {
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
};
ThreadsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Thread)),
    __metadata("design:paramtypes", [Repository,
        CommentsService])
], ThreadsService);
export { ThreadsService };
//# sourceMappingURL=thread.service-typeorm.js.map