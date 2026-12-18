
import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./users/user.entity.js";
import { Auction } from "./auctions/auction.entity.js";
import { Bid } from "./bids/bid.entity.js";

process.loadEnvFile();

const databaseUrl = process.env.MIGRATIONS_DATABASE_URL;

if (!databaseUrl) {
  throw new Error("MIGRATIONS_DATABASE_URL is not defined");
}

export const AppDataSource = new DataSource({
  type: "postgres",
  url: databaseUrl,
  entities: [User, Auction, Bid],
  migrations: ["dist/migrations/*.js"],
});
