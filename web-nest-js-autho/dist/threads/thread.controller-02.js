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
var _a;
import { Body, Controller, Get, Query, Param, Post } from '@nestjs/common';
import { ThreadsService } from './thread.service-02.js';
//creates the URL: /threads GET /threads/
let ThreadsController = class ThreadsController {
    threadsService;
    // this ERROR: Property 'threadsService' does not exist on type 'ThreadsController'.
    // demands a constructur
    constructor(threadsService) {
        this.threadsService = threadsService;
    }
    findAll(author) {
        return this.threadsService.findAll(author);
    }
    findOne(id) {
        return this.threadsService.findOne(id);
    }
    // If the thread exists → returns Thread → HTTP 200
    create(body) {
        return this.threadsService.create(body);
    }
    addComment(threadId, payload) {
        return this.threadsService.addComment(threadId, payload);
    }
};
__decorate([
    Get(),
    __param(0, Query('author')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Array)
], ThreadsController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Object)
], ThreadsController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], ThreadsController.prototype, "create", null);
__decorate([
    Post(':id/comments'),
    __param(0, Param('id')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Object)
], ThreadsController.prototype, "addComment", null);
ThreadsController = __decorate([
    Controller('threads'),
    __metadata("design:paramtypes", [typeof (_a = typeof ThreadsService !== "undefined" && ThreadsService) === "function" ? _a : Object])
], ThreadsController);
export { ThreadsController };
//# sourceMappingURL=thread.controller-02.js.map