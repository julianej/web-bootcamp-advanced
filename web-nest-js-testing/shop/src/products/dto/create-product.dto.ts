import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from "class-validator";

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  //  dto.priceInCents = -100;
  // dto.priceInCents = 34.99;
  // tets with: npx tsc --noEmit  

  @IsInt()
  @Min(0)
  priceInCents: number;
}
