import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

// HTTP REQUEST - CRUD
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // BUSINESS LOGIC
    return this.appService.getHello();
  }
}
