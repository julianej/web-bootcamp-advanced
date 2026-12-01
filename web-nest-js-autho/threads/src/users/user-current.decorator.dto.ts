import {
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';

// keyof is a TypeScript operator. It creates a union type of all property names of an object type.
// 'id' | 'username'

// import type { RequestUser } from './user-request.interface.js';

export const CurrentUser = createParamDecorator(
  (
    data: unknown,
    context: ExecutionContext,
  ) => {
    const request = context
      .switchToHttp()
      .getRequest();

    return request.user;
  },
);