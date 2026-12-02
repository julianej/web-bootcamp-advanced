var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany, } from 'typeorm';
import { Comment } from '../comments/comments.entity.js';
// A thread in a response has the fields id, title, author, body, 
// and createdAt, and in GET /threads/:id also comments. If your list shows commentCount, it stays.
let Thread = class Thread {
    id;
    title;
    author;
    body;
    // Fix: Explicitly declare the column type
    // This explicitly tells TypeORM to create a SQLite TEXT column.
    moderationNote;
    createdAt;
    comments;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], Thread.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Thread.prototype, "title", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Thread.prototype, "author", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Thread.prototype, "body", void 0);
__decorate([
    Column({
        type: 'text',
        nullable: true,
        default: null,
    }),
    __metadata("design:type", Object)
], Thread.prototype, "moderationNote", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Thread.prototype, "createdAt", void 0);
__decorate([
    OneToMany(() => Comment, (comment) => comment.thread),
    __metadata("design:type", Object)
], Thread.prototype, "comments", void 0);
Thread = __decorate([
    Entity('threads')
], Thread);
export { Thread };
// DELETE 
// export type ThreadPayload = Pick<
//   Thread,
//   'title' | 'author' | 'body'
// >;
// DELETE when using UpdateThreadDto:
// export type ThreadChanges = Partial<
//   Pick<Thread, 'title' | 'body'>
// >;
//# sourceMappingURL=thread.entity.js.map