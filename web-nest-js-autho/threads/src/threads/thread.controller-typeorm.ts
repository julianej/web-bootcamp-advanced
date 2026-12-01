
// ThreadsController handles HTTP requests.

import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Put,
  Patch,
  Param,
  Query,
  ParseUUIDPipe,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';


import { Roles } from '../auth/auth.roles.decorators.js';
import { ModerationNoteDto } from './thread.moderation.dto.js';

// DTOs
import { CreateCommentDto } from '../comments/create-comment.dto.js';
import { CommentResponseDto } from '../comments/comment-response.dto.js';

import { CreateThreadDto } from './create-thread.dto.js';
import { UpdateThreadDto } from './update-thread.dto.js';
import { ThreadResponseDto} from './thread-response.dto.js';

// Service
import { ThreadsService } from './thread.service-typeorm.js';

// Controllers: transform responses
import { plainToInstance } from 'class-transformer';

// USER
import { CurrentUser } from '../users/user-current.decorator.dto.js';
import type { AuthUser } from '../auth/auth.types.js';

// PUBLIC
import { Public } from '../auth/auth.public.decorator.js';

// DATE pipe
import { ParseDatePipe } from '../common/pipes/parse-date.pipe.js';

// Comment type
import type {
  Comment as ThreadComment,
} from '../comments/comments.type.js';

// import type { Thread, ThreadPayload, ThreadChanges,} from './thread.entity.js';
// import type {CommentPayload, } from '../comments/comments.type.js';



@Controller('threads')
export class ThreadsController {

  constructor(
    private readonly threadsService: ThreadsService,
  ) {}


// ------- OLD: payload type: ------- //
// @Get()
// findAll(
//   @Query('author') author?: string,
// ): Promise<Thread[]> {
//   return this.threadsService.findAll(author);
// }


// GET /threads
@Get()
@Public()
async findAll(
  @Query('since', ParseDatePipe) since?: Date,
  @Query('author') author?: string,
): Promise<ThreadResponseDto[]> {
  const threads = await this.threadsService.findAll(since, author);

  return plainToInstance(
    ThreadResponseDto,
    threads,
    { excludeExtraneousValues: true },
  );
}

// STATIC ROUTE /threads/authors
@Get('authors')
  findAllAuthors() {
    return this.threadsService.findAllAuthors();
}

// GET /threads/:id/moderation-note
// handler

@Get(':id/moderation-note')
@Roles(['moderator'])
async getModerationNote(
  @Param('id', ParseUUIDPipe) id: string,
): Promise<{ note: string | null }> {
  const note = await this.threadsService.getModerationNote(id);

  return { note };
}

// PUT /threads/:id/moderation-note
// handler

@Put(':id/moderation-note')
@Roles(['moderator', 'member'])
@HttpCode(HttpStatus.NO_CONTENT)
async updateModerationNote(
  @Param('id', ParseUUIDPipe) id: string,
  @Body() dto: ModerationNoteDto,
): Promise<void> {
  await this.threadsService.setModerationNote(id, dto.note);
}

// ------- OLD: payload type: ------- //
// @Get(':id')
// findOne(
//   @Param('id') id: string,
// ): Promise<ThreadWithComments> {
//   return this.threadsService.findOne(id);
// }


@Get(':id')
async findOne(
  @Param('id', ParseUUIDPipe) id: string,
): Promise<ThreadResponseDto> {
  const thread = await this.threadsService.findOne(id);

  return plainToInstance(
    ThreadResponseDto,
    thread,
    { excludeExtraneousValues: true },
  );
}


// ------- OLD: payload type: ------- //
// @Post(
// create(
//   @Body() body: ThreadPayload,
// ): Promise<Thread> {
//   return this.threadsService.create(body);
// }


// -------  Explicit DTO ------- //
  // @Post()
  // create(
  //   // CreateThreadDto = data accepted when cretaing a thread:
  //   @Body() payload: CreateThreadDto,
  //   // ThreadResponseDto = data returned by your API.
  // ): Promise<ThreadResponseDto> {
  //   // API response type
  //   return this.threadsService.create(payload);
  // }

// POST /threads
@Post()
async create(
  @Body() dto: CreateThreadDto,
  @CurrentUser() user: AuthUser,
): Promise<ThreadResponseDto> {
  const thread = await this.threadsService.create({
    title: dto.title,
    body: dto.body,
    author: user.username,
  });

  return plainToInstance(
    ThreadResponseDto,
    thread,
    { excludeExtraneousValues: true },
  );
}

// -------  Explicit DTO:  thread + comments ------- //
  // @Post(':threadId/comments')
  // addComment(
  //   @Param('threadId') threadId: string,
  //   // @Body() payload: CommentPayload,
  //   @Body() payload: CreateCommentDto,
  // ): Promise<ThreadComment> {
  //   return this.threadsService.addComment(threadId, payload);
  // }

// POST /threads/:threadId/comments
@Post(':threadId/comments')
async addComment(
  @CurrentUser() user: AuthUser,
  @Param('threadId', ParseUUIDPipe) threadId: string,
  @Body() payload: CreateCommentDto,
): Promise<ThreadResponseDto> {
  const thread = await this.threadsService.addComment(
    threadId,
    payload,
  );

  return plainToInstance(
    ThreadResponseDto,
    thread,
    { excludeExtraneousValues: true },
  );
}

  // ------- OLD: payload type update: ------- //
  // @Patch(':id')
  // update(
  //   @Param('id') id: string,
  //   // @Body() changes: ThreadChanges,
  //    @Body() changes: UpdateThreadDto,

  // ): Promise<Thread> {
  //   return this.threadsService.update(id, changes);
  // }

  // -------  Explicit DTO update: ------- //
  // @Patch(':id')
  // update(
  //   @Param('id') id: string,
  //   @Body() changes: UpdateThreadDto,
  // ): Promise<ThreadResponseDto> {
  //   return this.threadsService.update(id, changes);
  // }


// PATCH /threads/:id
@Patch(':id')
async update(
  @Param('id', ParseUUIDPipe) id: string,
   @Body() dto: UpdateThreadDto,
   @CurrentUser() user: AuthUser,
  ): Promise<ThreadResponseDto> {
  const thread = await this.threadsService.update(id, dto, user);

  return plainToInstance(
    ThreadResponseDto,
    thread,
    { excludeExtraneousValues: true },
  );
}


// @Delete(':id')
// remove(@Param('id') id: string): Promise<void> {
//   return this.threadsService.remove(id);
// }

// ORDER iS IMPORTANT
//   async remove(
//   user: AuthUser,
//   id: string,
// ): Promise<void>

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<void> {
    await this.threadsService.remove(user, id);
  }
}
