import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

// interface JwtPayload {
//   sub: string;
//   username: string;
// }

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key',
    });
  }

  // The validate method is called after the JWT is verified.
  // It receives the decoded payload and should return the user information 
  // that will be attached to the request object.

  async validate(payload: {
    sub: string;
    username: string;
  }) {
    return {
      id: payload.sub,
      username: payload.username,
    };
}
  // async validate(payload: JwtPayload) {
  //   return {
  //     id: payload.sub,
  //     username: payload.username,
  //   }
  // }
}