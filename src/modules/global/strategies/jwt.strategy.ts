import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { CONFIGS } from 'src/configs';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    // Configure JWT strategy:
    // - Extract token from Authorization header (Bearer token)
    // - Do not ignore token expiration
    // - Use configured secret for verifying token
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: CONFIGS.JWT_SECRET,
    });
  }
  // The validate method is automatically called after JWT is verified
  async validate(payload: { userId: string }) {
    // Ensure the token contains a valid userId
    if (!payload?.userId) {
      throw new UnauthorizedException('Invalid token payload: userId missing');
    }

    // Fetch the user from the database using the provided userId
    const user = await this.prisma.user.findUnique({
      where: { id: payload.userId },
    });

    // If no user is found, reject the request
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }
}
