
// npm install argon2
// nest g module users

// For this challenge, you're implementing 
// user registration with Argon2id password hashing in your NestJS project.

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    unique: true,
    length: 40,
  })
  username: string;

  @Column()
  passwordHash: string;
}