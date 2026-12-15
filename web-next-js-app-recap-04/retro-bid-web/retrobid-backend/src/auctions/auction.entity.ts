import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from "typeorm";

import { Bid } from "../bids/bid.entity.js";

@Entity("auctions")
export class Auction {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 120 })
  title: string;

  @Column({ type: "varchar", nullable: true })
  imageUrl: string | null;

  @Column({ type: "text" })
  description: string;

  @Column()
  startingPriceInCents: number;

  @Column()
  endsAt: Date;

  /** The username of the seller, taken from the token. */
  @Column({ length: 40 })
  seller: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Bid, (bid) => bid.auction)
  bids: Relation<Bid[]>;
}

export type AuctionPayload = Pick<
  Auction,
  "title" | "description" | "startingPriceInCents" | "endsAt" | "seller"
>;
