import {
  Injectable,
  CanActivate,
  ExecutionContext,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';
import { Roles } from './auth.roles.decorators.js';
import type { AuthUser } from './auth.types.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    
    const roles = this.reflector.getAllAndOverride(Roles, [
      context.getHandler(),
      context.getClass(),
    ]);

    // No role restriction means everyone is allowed.
    if (roles === undefined) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user: AuthUser }>();

    return roles.includes(request.user.role);
  }
}