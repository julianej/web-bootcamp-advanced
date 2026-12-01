import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';
import type { Role } from '../users/user.entity.js';
import type { AuthUser } from './auth.types.js';


// ROLE DECORATOR DEFINITION
export const Roles = Reflector.createDecorator<Role[]>();

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride(
      Roles,
      [context.getHandler(), context.getClass()],
    );

    if (roles === undefined) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user: AuthUser }>();

    return roles.includes(request.user.role);
  }
}