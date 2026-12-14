import { PartialType, PickType } from "@nestjs/mapped-types";
import { CreateAuctionDto } from "./create-auction.dto.js";

// Price and end date are not part of it: a seller cannot change what bidders rely on.
// skipNullProperties: false lets { "title": null } fail the validation instead of the database.
export class UpdateAuctionDto extends PartialType(
  PickType(CreateAuctionDto, ["title", "description"] as const),
  { skipNullProperties: false },
) {}
