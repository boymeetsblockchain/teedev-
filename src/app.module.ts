import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { JwtStrategy } from './modules/global/strategies/jwt.strategy';
import { GlobalModule } from './modules/global/global.module';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaModule } from './modules/global/prisma/prisma.module';

@Module({
  imports: [ConfigModule, GlobalModule, AuthModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService, JwtStrategy],
})
export class AppModule {}
