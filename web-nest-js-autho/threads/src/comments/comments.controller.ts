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

import { CurrentUser } from '../users/user-current.decorator.dto.js';
import type { AuthUser } from '../auth/auth.types.js';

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

// DELETE /threads/:id/comments/:id
@Delete(':commentId')
  async remove(
    @Param('commentId', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<CommentResponseDto> {
    const comment = await this.commentsService.remove(id, user);

    return plainToInstance(
      CommentResponseDto,
      comment,
      { excludeExtraneousValues: true },
    );
  }
}

