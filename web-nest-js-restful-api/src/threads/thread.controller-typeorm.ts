import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Patch,
  Param,
  Query,
} from '@nestjs/common';

import { plainToInstance } from 'class-transformer';

// Request DTOs
import { CreateCommentDto } from '../comments/create-comment.dto.js';
import { CreateThreadDto } from './create-thread.dto.js';
import { UpdateThreadDto } from './update-thread.dto.js';

// Response DTOs
import {
  ThreadResponseDto,
  ThreadWithCommentsResponseDto,
} from './thread-response.dto.js';

import { CommentResponseDto } from '../comments/comment-response.dto.js';

// Service
import { ThreadsService } from './thread.service-typeorm.js';

@Controller('threads')
export class ThreadsController {
  constructor(
    private readonly threadsService: ThreadsService,
  ) {}

  // GET /threads
  @Get()
  async findAll(
    @Query('author') author?: string,
  ): Promise<ThreadResponseDto[]> {
    const threads = await this.threadsService.findAll(author);

    return plainToInstance(
      ThreadResponseDto,
      threads,
      { excludeExtraneousValues: true },
    );
  }

  // GET /threads/:id
  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ): Promise<ThreadWithCommentsResponseDto> {
    const thread = await this.threadsService.findOne(id);

    return plainToInstance(
      ThreadWithCommentsResponseDto,
      thread,
      { excludeExtraneousValues: true },
    );
  }

  // POST /threads
  @Post()
  async create(
    @Body() payload: CreateThreadDto,
  ): Promise<ThreadResponseDto> {
    const thread = await this.threadsService.create(payload);

    return plainToInstance(
      ThreadResponseDto,
      thread,
      { excludeExtraneousValues: true },
    );
  }

  // POST /threads/:threadId/comments
  @Post(':threadId/comments')
  async addComment(
    @Param('threadId') threadId: string,
    @Body() payload: CreateCommentDto,
  ): Promise<ThreadWithCommentsResponseDto> {
    const thread = await this.threadsService.addComment(threadId, payload);

    return plainToInstance(
      ThreadWithCommentsResponseDto,
      thread,
      { excludeExtraneousValues: true },
    );
  }

  // PATCH /threads/:id
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() changes: UpdateThreadDto,
  ): Promise<ThreadResponseDto> {
    const thread = await this.threadsService.update(id, changes);

    return plainToInstance(
      ThreadResponseDto,
      thread,
      { excludeExtraneousValues: true },
    );
  }

  // DELETE /threads/:id
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.threadsService.remove(id);
  }
}