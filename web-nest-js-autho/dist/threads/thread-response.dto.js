var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { CommentResponseDto } from "../comments/comment-response.dto.js";
import { Expose, Type } from 'class-transformer';
// ThreadResponseDto defines the public structure 
// of a thread response.
// 01.
// export class ThreadResponseDto {
//   id: string;
//   title: string;
//   author: string;
//   body: string;
//   createdAt: Date;
// }
// ========================================
// THREAD RESPONSE DTO
// ========================================
// 03.
// ThreadResponseDto and CommentResponseDto 
// declare the public fields with @Expose()
export class ThreadResponseDto {
    id;
    title;
    author;
    body;
    createdAt;
    // ADD THIS
    comments;
}
__decorate([
    Expose(),
    __metadata("design:type", String)
], ThreadResponseDto.prototype, "id", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], ThreadResponseDto.prototype, "title", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], ThreadResponseDto.prototype, "author", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], ThreadResponseDto.prototype, "body", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Date)
], ThreadResponseDto.prototype, "createdAt", void 0);
__decorate([
    Expose(),
    Type(() => CommentResponseDto),
    __metadata("design:type", Array)
], ThreadResponseDto.prototype, "comments", void 0);
// ========================================
// THREAD WITH COMMENTS RESPONSE DTO
// ========================================
// 02.
// A comment in a response, alone or inside a thread, 
// has the fields id, threadId, author, body, and createdAt
// export class ThreadWithCommentsResponseDto extends ThreadResponseDto {
//   comments: CommentResponseDto[];
// }
// NOT LIKE THIS
// export class ThreadWithCommentsResponseDto extends ThreadResponseDto {
//   @Expose()
//     @Type(() => CommentResponseDto)
//     comments: CommentResponseDto[];
// }
//# sourceMappingURL=thread-response.dto.js.map