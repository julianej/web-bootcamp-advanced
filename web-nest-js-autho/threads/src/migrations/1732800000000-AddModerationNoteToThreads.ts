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

// CHECK SQL
// 1. Open your SQLite database
// sqlite3 data/cyber-chat.sqlite

// CHECK FROM ZSH
// sqlite3 data/cyber-chat.sqlite "PRAGMA table_info(threads);"
//~/Doc/G/web-bootcamp-advanced/web-nest-js-restful-api on main *1 !32 ?4 ❯ sqlite3 data/cyber-chat.sqlite "PRAGMA table_info(threads);"
// 0|id|varchar|1||1
// 1|title|varchar|1||0
// 2|author|varchar|1||0
// 3|body|varchar|1||0
// 4|createdAt|datetime|1|datetime('now')|0
// 5|moderationNote|TEXT|0||0