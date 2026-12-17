import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from "typeorm";
import { Auction } from "../auctions/auction.entity.js";

@Entity("bids")
export class Bid {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  auctionId: string;

  @ManyToOne(() => Auction, (auction) => auction.bids, { onDelete: "CASCADE" })
  auction: Relation<Auction>;

  /** The username of the bidder, taken from the token. */
  @Column({ length: 40 })
  bidder: string;

  @Column()
  amountInCents: number;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;
}
