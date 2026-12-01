import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity.js';
import type { Role } from './user.entity.js';

@Injectable()
export class UsersService {
    
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async setRole(username: string, role: Role): Promise<User> {
    const user = await this.usersRepository.findOneBy({ username });

    if (!user) {
      throw new NotFoundException(`User "${username}" not found`);
    }

    user.role = role;

    return this.usersRepository.save(user);
  }
}