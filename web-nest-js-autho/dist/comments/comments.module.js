// Since your CommentsService now uses TypeORM's Repository<Comment> directly, 
// you no longer need comments.repository.ts.
// import { CommentsRepository } from './comments.repository.js';
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from './comments.entity.js';
import { CommentsService } from './comments.service.js';
import { CommentsController } from './comments.controller.js';
let CommentsModule = class CommentsModule {
};
CommentsModule = __decorate([
    Module({
        imports: [
            TypeOrmModule.forFeature([Comment]),
        ],
        controllers: [CommentsController],
        providers: [CommentsService],
        exports: [CommentsService],
    })
], CommentsModule);
export { CommentsModule };
// @Module({
//   providers: [
//     CommentsService,
//     CommentsRepository,
//   ],
//   exports: [CommentsService],
// })
// export class CommentsModule {}
//# sourceMappingURL=comments.module.js.map