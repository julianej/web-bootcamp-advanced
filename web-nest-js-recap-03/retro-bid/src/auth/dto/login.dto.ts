
// POST /auth/login answers 200 with { "accessToken": "..." }. 
// A wrong password and an unknown username both answer 401 with the same message.

import { IsString, MinLength, MaxLength } from 'class-validator';

export class LoginDto {
  @IsString()
  @MaxLength(40)
  username: string;

  @IsString()
  @MinLength(15)
  @MaxLength(128)
  password: string;
}