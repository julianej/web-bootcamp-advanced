
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

// Define the structure of the decoded JWT payload.
interface JwtPayload {
  sub: string;
  username: string;
}


// Ensure that JWT_SECRET exists in .env
export function getJwtSecret(): string {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error('JWT_SECRET is not configured');
  }

  return jwtSecret;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      // Extract the JWT from the Authorization: Bearer <token> header.
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      // Reject expired tokens.
      ignoreExpiration: false,

      // Verify the JWT signature using the environment variable.
      secretOrKey: getJwtSecret(),
    });
  }

  // Called after Passport successfully verifies the JWT.
  // The returned object is attached to request.user.
  // It receives the decoded payload and should return the user information 
  // that will be attached to the request object.
  async validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      username: payload.username,
    };
  }
}