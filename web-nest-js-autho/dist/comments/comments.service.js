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
import { Injectable, NotFoundException } from '@nestjs/common';
import { Comment } from './comments.entity.js';
// import type { CommentPayload } from './comments.entity.js';
// TYPEORM REPO
// OLD // import { CommentsRepository } from './comments.repository.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
let CommentsService = class CommentsService {
    commentsRepository;
    constructor(commentsRepository) {
        this.commentsRepository = commentsRepository;
    }
    async findAll(threadId) {
        return this.commentsRepository.find({
            where: { threadId },
        });
    }
    // findById(id: string): Comment {
    // const comment = this.commentsRepository.findById(id);
    async findById(id) {
        const comment = await this.commentsRepository.findOneBy({ id });
        if (!comment) {
            throw new NotFoundException(`Comment with ID ${id} not found`);
        }
        return comment;
    }
    // GET comments belonging to a thread
    async findByThread(threadId) {
        return this.commentsRepository.find({
            where: { threadId },
            order: {
                createdAt: 'ASC',
            },
        });
    }
    //OLD/// create(threadId: string, payload: CommentPayload): Comment {
    //   return this.commentsRepository.create(threadId, payload);
    // }
    // POST /threads/:threadId/comments
    async create(threadId, 
    // payload: CommentPayload,
    payload) {
        const comment = this.commentsRepository.create({
            ...payload,
            threadId,
        });
        return this.commentsRepository.save(comment);
    }
    //OLD/// deleteByThread(threadId: string): void {
    //   this.commentsRepository.deleteByThread(threadId);
    // }
    // DELETE /comments/:id
    // markDeleted() replaces the comment body with 'deleted'.
    // async markDeleted(id: string): Promise<Comment> {
    //   const comment = await this.findById(id);
    //   comment.body = 'deleted';
    //   return this.commentsRepository.save(comment);
    // }
    async deleteByThread(threadId) {
        await this.commentsRepository.delete({
            threadId,
        });
    }
    async remove(id) {
        const comment = await this.commentsRepository.findOneBy({ id });
        if (!comment) {
            throw new NotFoundException('Comment not found');
        }
        comment.deletedAt = new Date();
        return this.commentsRepository.save(comment);
    }
    // Count comments belonging to one thread
    async countByThread(threadId) {
        return this.commentsRepository.countBy({ threadId });
    }
};
CommentsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Comment)),
    __metadata("design:paramtypes", [Repository])
], CommentsService);
export { CommentsService };
//# sourceMappingURL=comments.service.js.map