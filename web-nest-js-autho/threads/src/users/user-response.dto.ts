import { Expose } from 'class-transformer';

// DATABASE contains three fields:
// id
// username
// passwordHash

// Why do we need this DTO?
// @Expose() marks the properties allowed in the response.

export class UserResponseDto {
  @Expose()
  id: string;

  @Expose()
  username: string;
}

// API SHOULD RETURN
// {
//   "id": "uuid",
//   "username": "ada"
// }

