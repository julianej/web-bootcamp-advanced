import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersService } from './users/users.service.js';
import { UserModule } from './user/user.module.js';
import { UsersController } from './users/users.controller.js';
import { UsersModule } from './users/users.module.js';

// NEST.js Modul Decorator
@Module({
  imports: [UserModule, UsersModule],
  controllers: [AppController, UsersController],
  // SERVICES appear here:
  // Services, repositories, and utility classes are all
  providers: [AppService, UsersService],
})

// JAVASCRIPT Module
export class AppModule {}
