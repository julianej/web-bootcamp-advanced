import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import { Trim } from "../../common/trim.decorator.js";

export class RegisterDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  username: string;

  @IsString()
  @MinLength(15)
  @MaxLength(128)
  password: string;
}
