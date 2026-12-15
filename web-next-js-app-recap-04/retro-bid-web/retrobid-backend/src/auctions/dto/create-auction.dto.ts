import { Type } from "class-transformer";
import {
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinDate,
} from "class-validator";
import { Trim } from "../../common/trim.decorator.js";

export class CreateAuctionDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description: string;

  @IsInt()
  @Min(1)
  startingPriceInCents: number;

  // @Type turns the ISO string into a Date. The function in @MinDate runs on
  // every request; new Date() without it would be the time the server started.
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  @MinDate(() => new Date(), { message: "endsAt must be in the future" })
  endsAt?: Date;
}
