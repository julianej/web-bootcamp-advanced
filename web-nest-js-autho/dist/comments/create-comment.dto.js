var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsNotEmpty, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
// Now NestJS can use class-validator to check the actual incoming request.
// ---- OLD test case ---- //
// export class CreateCommentDto {
//   @IsString()
//   @IsNotEmpty({ message: 'author should not be empty' })
//   @MaxLength(40)
//   author!: string;
//   @IsString()
//   @IsNotEmpty({ message: 'body should not be empty' })
//   @MaxLength(2000)
//   body!: string;
// }
export class CreateCommentDto {
    body;
}
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    // @IsString()
    // @IsNotEmpty()
    // author: string;
    ,
    Transform(({ value }) => typeof value === 'string' ? value.trim() : value),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateCommentDto.prototype, "body", void 0);
//# sourceMappingURL=create-comment.dto.js.map