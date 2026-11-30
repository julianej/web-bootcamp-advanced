import {
  IsString,
  IsNotEmpty,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  username: string;

  @IsString()
  @MinLength(15)
  @MaxLength(128)
  password: string;
}

// Field	Validation
// username	Required, non-empty, max. 40
// password	Required, 15–128 characters

// TEST in Bruno:
// {
//   "username": "ada",
//   "password": "correct horse battery staple"
// }