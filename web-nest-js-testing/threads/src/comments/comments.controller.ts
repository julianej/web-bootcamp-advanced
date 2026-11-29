import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';

import { CommentsService } from './comments.service.js';
import type { Comment } from './comments.type.js';
import { CreateCommentDto } from './create-comment.dto.js';

import { plainToInstance } from 'class-transformer';
import { CommentResponseDto } from './comment-response.dto.js';

// @Controller('comments')
// export class CommentsController {
//   constructor(
//     private readonly commentsService: CommentsService,
//   ) {}


// POST /threads/:id/comments
@Controller('threads/:id/comments')
export class CommentsController {
  constructor(
    private readonly commentsService: CommentsService,
  ) {}

@Get()
findAll(
  @Param('id', ParseUUIDPipe) threadId: string,
): Promise<Comment[]> {
  return this.commentsService.findByThread(threadId);
}

  // /threads/:id/comments/:commentId
@Get(':commentId')
findById(
  @Param('commentId', ParseUUIDPipe) commentId: string,
): Promise<Comment> {
  return this.commentsService.findById(commentId);
}

// OLD //  @Get(':id')
// findById(@Param('id') id: string): Comment {

@Post()
  async create(
    @Param('id', ParseUUIDPipe) threadId: string,
    @Body() payload: CreateCommentDto,
  ) {
    return this.commentsService.create(threadId, payload);
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CommentResponseDto> {
    const comment = await this.commentsService.remove(id);

    return plainToInstance(
      CommentResponseDto,
      comment,
      { excludeExtraneousValues: true },
    );
  }
}


