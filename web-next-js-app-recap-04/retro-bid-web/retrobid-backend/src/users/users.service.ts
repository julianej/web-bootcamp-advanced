import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User, type UserPayload } from "./user.entity.js";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  async addNewUser(payload: UserPayload): Promise<User> {
    if (await this.users.existsBy({ username: payload.username })) {
      throw new ConflictException("This username is already taken");
    }
    return this.users.save(this.users.create(payload));
  }

  findByUsername(username: string): Promise<User | null> {
    return this.users.findOneBy({ username });
  }
}
