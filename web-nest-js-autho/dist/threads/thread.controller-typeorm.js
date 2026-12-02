// ThreadsController handles HTTP requests.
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
import { Controller, Get, Post, Delete, Body, Patch, Param, Query, ParseUUIDPipe, HttpStatus, HttpCode, } from '@nestjs/common';
// DTOs
import { CreateCommentDto } from '../comments/create-comment.dto.js';
import { CreateThreadDto } from './create-thread.dto.js';
import { UpdateThreadDto } from './update-thread.dto.js';
import { ThreadResponseDto } from './thread-response.dto.js';
// Service
import { ThreadsService } from './thread.service-typeorm.js';
// Controllers: transform responses
import { plainToInstance } from 'class-transformer';
import { CurrentUser } from '../auth/user-current.decorator.dto.js';
// PUBLIC
import { Public } from '../auth/auth.public.decorator.js';
// DATE pipe
import { ParseDatePipe } from '../common/pipes/parse-date.pipe.js';
// import type { Thread, ThreadPayload, ThreadChanges,} from './thread.entity.js';
// import type {CommentPayload, } from '../comments/comments.type.js';
let ThreadsController = class ThreadsController {
    threadsService;
    constructor(threadsService) {
        this.threadsService = threadsService;
    }
    // ------- OLD: payload type: ------- //
    // @Get()
    // findAll(
    //   @Query('author') author?: string,
    // ): Promise<Thread[]> {
    //   return this.threadsService.findAll(author);
    // }
    // GET /threads
    async findAll(since, author) {
        const threads = await this.threadsService.findAll(since, author);
        return plainToInstance(ThreadResponseDto, threads, { excludeExtraneousValues: true });
    }
    // STATIC ROUTE /threads/authors
    findAllAuthors() {
        return this.threadsService.findAllAuthors();
    }
    // ------- OLD: payload type: ------- //
    // @Get(':id')
    // findOne(
    //   @Param('id') id: string,
    // ): Promise<ThreadWithComments> {
    //   return this.threadsService.findOne(id);
    // }
    async findOne(id) {
        const thread = await this.threadsService.findOne(id);
        return plainToInstance(ThreadResponseDto, thread, { excludeExtraneousValues: true });
    }
    // ------- OLD: payload type: ------- //
    // @Post(
    // create(
    //   @Body() body: ThreadPayload,
    // ): Promise<Thread> {
    //   return this.threadsService.create(body);
    // }
    // -------  Explicit DTO ------- //
    // @Post()
    // create(
    //   // CreateThreadDto = data accepted when cretaing a thread:
    //   @Body() payload: CreateThreadDto,
    //   // ThreadResponseDto = data returned by your API.
    // ): Promise<ThreadResponseDto> {
    //   // API response type
    //   return this.threadsService.create(payload);
    // }
    // POST /threads
    async create(dto, user) {
        const thread = await this.threadsService.create({
            title: dto.title,
            body: dto.body,
            author: user.username,
        });
        return plainToInstance(ThreadResponseDto, thread, { excludeExtraneousValues: true });
    }
    // -------  Explicit DTO:  thread + comments ------- //
    // @Post(':threadId/comments')
    // addComment(
    //   @Param('threadId') threadId: string,
    //   // @Body() payload: CommentPayload,
    //   @Body() payload: CreateCommentDto,
    // ): Promise<ThreadComment> {
    //   return this.threadsService.addComment(threadId, payload);
    // }
    // POST /threads/:threadId/comments
    async addComment(user, threadId, payload) {
        const thread = await this.threadsService.addComment(threadId, payload);
        return plainToInstance(ThreadResponseDto, thread, { excludeExtraneousValues: true });
    }
    // ------- OLD: payload type update: ------- //
    // @Patch(':id')
    // update(
    //   @Param('id') id: string,
    //   // @Body() changes: ThreadChanges,
    //    @Body() changes: UpdateThreadDto,
    // ): Promise<Thread> {
    //   return this.threadsService.update(id, changes);
    // }
    // -------  Explicit DTO update: ------- //
    // @Patch(':id')
    // update(
    //   @Param('id') id: string,
    //   @Body() changes: UpdateThreadDto,
    // ): Promise<ThreadResponseDto> {
    //   return this.threadsService.update(id, changes);
    // }
    // PATCH /threads/:id
    async update(id, changes) {
        const thread = await this.threadsService.update(id, changes);
        return plainToInstance(ThreadResponseDto, thread, { excludeExtraneousValues: true });
    }
    // @Delete(':id')
    // remove(@Param('id') id: string): Promise<void> {
    //   return this.threadsService.remove(id);
    // }
    async remove(id) {
        await this.threadsService.remove(id);
    }
};
__decorate([
    Get(),
    Public(),
    __param(0, Query('since', ParseDatePipe)),
    __param(1, Query('author')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Date, String]),
    __metadata("design:returntype", Promise)
], ThreadsController.prototype, "findAll", null);
__decorate([
    Get('authors'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ThreadsController.prototype, "findAllAuthors", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ThreadsController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __param(1, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateThreadDto, Object]),
    __metadata("design:returntype", Promise)
], ThreadsController.prototype, "create", null);
__decorate([
    Post(':threadId/comments'),
    __param(0, CurrentUser()),
    __param(1, Param('threadId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, CreateCommentDto]),
    __metadata("design:returntype", Promise)
], ThreadsController.prototype, "addComment", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, UpdateThreadDto]),
    __metadata("design:returntype", Promise)
], ThreadsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(HttpStatus.NO_CONTENT),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ThreadsController.prototype, "remove", null);
ThreadsController = __decorate([
    Controller('threads'),
    __metadata("design:paramtypes", [ThreadsService])
], ThreadsController);
export { ThreadsController };
//# sourceMappingURL=thread.controller-typeorm.js.map