import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  /** Public and unique. Auctions and bids store it as their seller or bidder, so it never changes. */
  @Column({ length: 40, unique: true })
  username: string;

  @Column()
  passwordHash: string;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;
}

export type UserPayload = Pick<User, "username" | "passwordHash">;
