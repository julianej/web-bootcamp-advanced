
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
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  author: string;

  @Expose()
  body: string;

  @Expose()
  createdAt: Date;

  // ADD THIS
  @Expose()
  @Type(() => CommentResponseDto)
  comments: CommentResponseDto[];
}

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