import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddModerationNoteToThreads1732800000000
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE threads
      ADD COLUMN moderationNote TEXT
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE threads
      DROP COLUMN moderationNote
    `);
  }
}

// npm run migration:run