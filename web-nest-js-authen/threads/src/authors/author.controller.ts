

import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';

import { ThreadsService } from '../threads/thread.service-typeorm.js';

//HTTP REQUEST RESPONSE cycle
// You could also define a route prefix here, for example: 'threads'
@Controller('threads')
export class AuthorController {
  constructor(
    private readonly threadsService: ThreadsService,
  ) {}

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.threadsService.findOne(id);
  }
}
