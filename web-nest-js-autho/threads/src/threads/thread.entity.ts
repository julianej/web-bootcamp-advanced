
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { Comment } from '../comments/comments.entity.js';

// A thread in a response has the fields id, title, author, body, 
// and createdAt, and in GET /threads/:id also comments. If your list shows commentCount, it stays.

@Entity('threads')
export class Thread {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column()
  body: string;

  // Fix: Explicitly declare the column type
  // This explicitly tells TypeORM to create a SQLite TEXT column.
  // Your Thread entity needs a column to store the moderation note.
  // nullable: true allows threads to exist without a moderation note.
  
  @Column({
    type: 'text',
    nullable: true,
    default: null,
  })
  moderationNote: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(
    () => Comment,
    (comment) => comment.thread,
  )

  comments: Relation<Comment[]>;
}

// DELETE 
// export type ThreadPayload = Pick<
//   Thread,
//   'title' | 'author' | 'body'
// >;

// DELETE when using UpdateThreadDto:
// export type ThreadChanges = Partial<
//   Pick<Thread, 'title' | 'body'>
// >;
