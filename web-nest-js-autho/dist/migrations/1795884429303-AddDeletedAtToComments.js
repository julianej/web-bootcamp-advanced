export class AddDeletedAtToComments1795884429303 {
    name = 'AddDeletedAtToComments1795884429303';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "temporary_comment" ("id" varchar PRIMARY KEY NOT NULL, "author" varchar NOT NULL, "body" varchar NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "threadId" varchar NOT NULL, "deletedAt" datetime, CONSTRAINT "FK_f7f39dec77c39953338d2701aee" FOREIGN KEY ("threadId") REFERENCES "threads" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_comment"("id", "author", "body", "createdAt", "threadId") SELECT "id", "author", "body", "createdAt", "threadId" FROM "comment"`);
        await queryRunner.query(`DROP TABLE "comment"`);
        await queryRunner.query(`ALTER TABLE "temporary_comment" RENAME TO "comment"`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "comment" RENAME TO "temporary_comment"`);
        await queryRunner.query(`CREATE TABLE "comment" ("id" varchar PRIMARY KEY NOT NULL, "author" varchar NOT NULL, "body" varchar NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "threadId" varchar NOT NULL, CONSTRAINT "FK_f7f39dec77c39953338d2701aee" FOREIGN KEY ("threadId") REFERENCES "threads" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "comment"("id", "author", "body", "createdAt", "threadId") SELECT "id", "author", "body", "createdAt", "threadId" FROM "temporary_comment"`);
        await queryRunner.query(`DROP TABLE "temporary_comment"`);
    }
}
//# sourceMappingURL=1795884429303-AddDeletedAtToComments.js.map