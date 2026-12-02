var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, } from 'typeorm';
import { Thread } from '../threads/thread.entity.js';
// A comment in a response, alone or inside a thread, 
// has the fields id, threadId, author, body, and createdAt
let Comment = class Comment {
    id;
    author;
    body;
    createdAt;
    deletedAt;
    threadId;
    thread;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], Comment.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Comment.prototype, "author", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Comment.prototype, "body", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Comment.prototype, "createdAt", void 0);
__decorate([
    Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Comment.prototype, "deletedAt", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Comment.prototype, "threadId", void 0);
__decorate([
    ManyToOne(() => Thread, (thread) => thread.comments, { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'threadId' }),
    __metadata("design:type", Object)
], Comment.prototype, "thread", void 0);
Comment = __decorate([
    Entity()
], Comment);
export { Comment };
// export type CommentPayload = Pick<Comment, 'author' | 'body'>;
//# sourceMappingURL=comments.entity.js.map