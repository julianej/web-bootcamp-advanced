import 'reflect-metadata';
import { DataSource } from 'typeorm';
export default new DataSource({
    type: 'better-sqlite3',
    database: process.env.DATABASE_PATH ?? 'data/cyber-chat.sqlite',
    entities: ['dist/**/*.entity.js'],
    migrations: ['dist/migrations/*.js'],
    synchronize: false,
});
//# sourceMappingURL=data.source.js.map