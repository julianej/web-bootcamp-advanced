import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

export type Role = 'member' | 'moderator';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'text',
    default: 'member',
  })
  role: Role;

  @Column({
    unique: true,
    length: 40,
  })
  username: string;

  @Column()
  passwordHash: string;
}