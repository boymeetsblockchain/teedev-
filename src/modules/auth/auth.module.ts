import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthUtilService } from './auth.util.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthUtilService],
})
export class AuthModule {}
