import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, Min } from "class-validator";
import type { AuctionStatus } from "../auction-state.js";

export class AuctionsQueryDto {
  @IsOptional()
  @IsIn(["open", "closed"])
  status?: AuctionStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  maxPriceInCents?: number;
}
