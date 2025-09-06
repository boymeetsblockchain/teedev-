import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthUtilService } from './auth.util.service';
import { PrismaModule } from '../global/prisma/prisma.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthUtilService],
  imports: [PrismaModule],
})
export class AuthModule {}
