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
import { Controller, Get, Post, Delete, Body, Param, ParseUUIDPipe, } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CreateCommentDto } from './create-comment.dto.js';
import { plainToInstance } from 'class-transformer';
import { CommentResponseDto } from './comment-response.dto.js';
// @Controller('comments')
// export class CommentsController {
//   constructor(
//     private readonly commentsService: CommentsService,
//   ) {}
// POST /threads/:id/comments
let CommentsController = class CommentsController {
    commentsService;
    constructor(commentsService) {
        this.commentsService = commentsService;
    }
    findAll(threadId) {
        return this.commentsService.findByThread(threadId);
    }
    // /threads/:id/comments/:commentId
    findById(commentId) {
        return this.commentsService.findById(commentId);
    }
    // OLD //  @Get(':id')
    // findById(@Param('id') id: string): Comment {
    async create(threadId, payload) {
        return this.commentsService.create(threadId, payload);
    }
    async remove(id) {
        const comment = await this.commentsService.remove(id);
        return plainToInstance(CommentResponseDto, comment, { excludeExtraneousValues: true });
    }
};
__decorate([
    Get(),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "findAll", null);
__decorate([
    Get(':commentId'),
    __param(0, Param('commentId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "findById", null);
__decorate([
    Post(),
    __param(0, Param('id', ParseUUIDPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CreateCommentDto]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "create", null);
__decorate([
    Delete(':id'),
    __param(0, Param('id', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "remove", null);
CommentsController = __decorate([
    Controller('threads/:id/comments'),
    __metadata("design:paramtypes", [CommentsService])
], CommentsController);
export { CommentsController };
//# sourceMappingURL=comments.controller.js.map