import {
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

// Wichtig: startingPriceInCents und endsAt dürfen nicht im DTO stehen.

export class UpdateAuctionDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  title?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  description?: string;
}