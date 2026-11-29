import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { Thread } from '../threads/thread.entity.js';



// A comment in a response, alone or inside a thread, 
// has the fields id, threadId, author, body, and createdAt

@Entity()
export class Comment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  author: string;

  @Column()
  body: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'datetime', nullable: true })
  deletedAt: Date | null;

  @Column()
  threadId: string;

  @ManyToOne(
    () => Thread,
    (thread) => thread.comments,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'threadId' })
  thread: Relation<Thread>;
}

// export type CommentPayload = Pick<Comment, 'author' | 'body'>;
