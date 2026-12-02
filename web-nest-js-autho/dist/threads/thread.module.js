var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Thread } from './thread.entity.js';
import { ThreadsController } from './thread.controller-typeorm.js';
import { ThreadsService } from './thread.service-typeorm.js';
import { CommentsModule } from '../comments/comments.module.js';
let ThreadsModule = class ThreadsModule {
};
ThreadsModule = __decorate([
    Module({
        imports: [
            TypeOrmModule.forFeature([Thread]),
            CommentsModule,
        ],
        controllers: [
            ThreadsController,
        ],
        providers: [
            ThreadsService,
        ],
    })
], ThreadsModule);
export { ThreadsModule };
//# sourceMappingURL=thread.module.js.map