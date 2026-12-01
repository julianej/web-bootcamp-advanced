import { Injectable, NotFoundException } from '@nestjs/common';
import { Comment } from './comments.entity.js';
import { CreateCommentDto } from './create-comment.dto.js';
// import type { CommentPayload } from './comments.entity.js';

// TYPEORM REPO
// OLD // import { CommentsRepository } from './comments.repository.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AuthUser } from '../auth/auth.types.js';

// MODERATION NOTE
import { ForbiddenException } from '@nestjs/common';

@Injectable()
export class CommentsService {
  constructor(
  // private readonly commentsRepository: CommentsRepository,) {}
  // NEW // Repository<Comment>
  // You can now delete: comments.repository.ts
  @InjectRepository(Comment)
    private readonly commentsRepository: Repository<Comment>,
  ) {}

  
  async findAll(threadId: string): Promise<Comment[]> {
    return this.commentsRepository.find({
      where: { threadId },
    });
  }

// findById(id: string): Comment {
// const comment = this.commentsRepository.findById(id);
async findById(id: string): Promise<Comment> {
  const comment = await this.commentsRepository.findOneBy({ id });

  if (!comment) {
    throw new NotFoundException('Comment not found');
  }

  return comment;
}


// GET comments belonging to a thread
async findByThread(threadId: string): Promise<Comment[]> {
  return this.commentsRepository.find({
    where: { threadId },
    order: {
      createdAt: 'ASC',
    },
  });
}

  //OLD/// create(threadId: string, payload: CommentPayload): Comment {
  //   return this.commentsRepository.create(threadId, payload);
  // }

  // POST /threads/:threadId/comments
  async create(
    threadId: string,
    // payload: CommentPayload,
    payload: CreateCommentDto,
  ): Promise<Comment> {
    const comment = this.commentsRepository.create({
      ...payload,
      threadId,
    });

    return this.commentsRepository.save(comment);
  }

  //OLD/// deleteByThread(threadId: string): void {
  //   this.commentsRepository.deleteByThread(threadId);
  // }

  // DELETE /comments/:id

  // markDeleted() replaces the comment body with 'deleted'.
  // async markDeleted(id: string): Promise<Comment> {
  //   const comment = await this.findById(id);

  //   comment.body = 'deleted';

  //   return this.commentsRepository.save(comment);
  // }


  async deleteByThread(threadId: string): Promise<void> {
    await this.commentsRepository.delete({
      threadId,
    });
  }

async remove(
  id: string,
  user: AuthUser, 
  // MODERATOR
  // Da Moderatoren ebenfalls Kommentare löschen dürfen sollen, 
  // muss die Methode den eingeloggten User entgegennehmen und anschließend die Berechtigung prüfen.
): Promise<Comment> {

  // Your Comment entity doesn't have a user property.
  const comment = await this.commentsRepository.findOneBy({ id });

  if (!comment) {
    throw new NotFoundException('Comment not found');
  }

  if (
    // Comment owner deletes own comment
    comment.author !== user.username &&
    // Moderator deletes another user's comment
    user.role !== 'moderator'
  ) {
    throw new ForbiddenException();
  }

  comment.deletedAt = new Date();

  return this.commentsRepository.save(comment);
}


  // Count comments belonging to one thread
  async countByThread(threadId: string): Promise<number> {
    return this.commentsRepository.countBy({ threadId });
  }
}

