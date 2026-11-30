import {
  IsString,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

import { Transform } from 'class-transformer';

// --- OLD test case  --- //
// export class CreateThreadDto {
//   @IsString()
//   @IsNotEmpty()
//   @MaxLength(120)
//   title: string;

//   @IsString()
//   @IsNotEmpty()
//   @MaxLength(40)
//   author: string;

//   @IsString()
//   @IsNotEmpty()
//   @MaxLength(5000)
//   body: string;
// }

export class CreateThreadDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  title: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  author: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  body: string;
}