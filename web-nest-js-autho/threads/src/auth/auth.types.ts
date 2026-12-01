import type { Request } from 'express';
import type { Role } from '../users/user.entity.js';



export interface JwtPayload {
  sub: string;
  username: string;
  role: Role;
}

export interface AuthUser {
  id: string;
  username: string;
  role: Role;
}

export type AuthenticatedRequest = Request & {
  user: AuthUser;
};