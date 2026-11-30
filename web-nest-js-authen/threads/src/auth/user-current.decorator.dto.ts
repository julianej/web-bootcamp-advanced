import {
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';

import type { AuthenticatedRequest } from './auth.types.js';

// keyof is a TypeScript operator. It creates a union type of all property names of an object type.
// 'id' | 'username'


export const CurrentUser = createParamDecorator(
  (
    data: unknown,
    context: ExecutionContext,
  ) => {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    return request.user;
  },
);