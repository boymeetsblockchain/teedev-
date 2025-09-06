import { Injectable, ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
  constructor(protected reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Check if email verification is required for the route

    const isActive = (await super.canActivate(context)) as boolean;
    if (!isActive) {
      return false;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    return true;
  }
}
