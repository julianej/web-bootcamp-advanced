import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';

// 1. Import the IS_PUBLIC_KEY constant from the auth.public.decorator.ts file
// 2. Create the JWT authentication guard

import { IS_PUBLIC_KEY } from './auth.public.decorator.js';


// The guard checks every incoming request and verifies its JWT.
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. Check whether the route is public.
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [
        context.getHandler(),
        context.getClass(),
      ],
    );

    if (isPublic) {
      return true;
    }

    // 2. Get the HTTP request.
    const request = context.switchToHttp().getRequest();

    // 3. Extract the Bearer token.
    const authHeader = request.headers.authorization;

    const [type, token] = authHeader?.split(' ') ?? [];

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid or missing token');
    }

    // 4. Verify the JWT.
    try {
      const payload = await this.jwtService.verifyAsync(token);

      // 5. Attach the authenticated user to the request.
      request.user = payload;

      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}