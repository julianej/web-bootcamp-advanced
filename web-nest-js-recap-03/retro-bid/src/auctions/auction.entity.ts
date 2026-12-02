

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';

import { User } from '../users/user.entity.js';

@Entity('auctions')
export class Auction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 120 })
  title: string;

  @Column({ length: 2000 })
  description: string;

  @Column({ type: 'integer' })
  startingPriceInCents: number;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'datetime' })
  endsAt: Date;

  @ManyToOne(() => User, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  seller: User;
}