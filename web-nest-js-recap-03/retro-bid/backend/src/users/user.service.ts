import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

 // Lookup Method: 
 // Find a user by their username. Returns the user if found, otherwise returns null.

  async findByUsername(username: string): Promise<User | null> {
    return this.usersRepository.findOneBy({ username });
  }

  // 2. User entity
  async create(
    username: string,
    passwordHash: string,
  ): Promise<User> {
    const user = this.usersRepository.create({
      username,
      passwordHash,
    });

    return this.usersRepository.save(user);
  }
}