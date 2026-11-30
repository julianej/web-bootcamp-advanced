import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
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
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  // @IsString()
  // @IsNotEmpty()
  // author: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  body: string;
}