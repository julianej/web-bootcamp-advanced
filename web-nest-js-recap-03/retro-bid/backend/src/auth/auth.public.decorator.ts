import { SetMetadata } from '@nestjs/common';

// Every route needs a valid token 
// unless it is marked as public. Register and login are public.
// 1. Create the @Public() decorator

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);