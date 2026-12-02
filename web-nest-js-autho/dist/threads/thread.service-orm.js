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
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
    threadsRepository;
    commentsService;
    // You injected REPOSITORY through the constructor:
    constructor(threadsRepository, commentsService) {
        this.threadsRepository = threadsRepository;
        this.commentsService = commentsService;
    }
    // GET /threads
    // Every repository method returns a Promise.
    async findAll(author) {
        return this.threadsRepository.find({
            where: author !== undefined ? { author } : {},
            order: {
                createdAt: 'DESC',
            },
        });
    }
    // TypeORM database operations are asynchronous. That's why we now use:
    // GET /threads/:id
    async findOne(id) {
        const thread = await this.threadsRepository.findOneBy({ id });
        if (!thread) {
            throw new NotFoundException(`Thread with ID ${id} not found`);
        }
        return {
            ...thread,
            comments: this.commentsService.findByThread(id),
        };
    }
    // POST /threads/:id/comments
    async addComment(threadId, payload) {
        // First verify that the thread exists
        await this.findOne(threadId);
        // Then create the comment
        return this.commentsService.create(threadId, payload);
    }
    // POST /threads
    // create(data: ThreadPayload): Thread {
    //   return this.threadsRepository.create(data);
    // }
    async create(payload) {
        const thread = this.threadsRepository.create(payload);
        return this.threadsRepository.save(thread);
    }
    // GET /authors
    async findAllAuthors() {
        const authors = await this.threadsRepository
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
    // FOR TESTING SAMPLE DATA
    async onApplicationBootstrap() {
        if ((await this.threadsRepository.count()) > 0)
            return;
        const threads = this.threadsRepository.create(sampleThreads);
        await this.threadsRepository.save(threads);
    }
};
ThreadsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Thread)),
    __metadata("design:paramtypes", [Repository,
        CommentsService])
], ThreadsService);
export { ThreadsService };
//# sourceMappingURL=thread.service-orm.js.map