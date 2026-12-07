

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';

import { User } from '../users/user.entity.js';


// ENTITY IS A CLASS that maps to a database table. 
// It defines the structure of the data and how it is stored in the database.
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