import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { JwtStrategy } from './modules/global/strategies/jwt.strategy';
import { GlobalModule } from './modules/global/global.module';

@Module({
  imports: [ConfigModule, GlobalModule],
  controllers: [AppController],
  providers: [AppService, JwtStrategy],
})
export class AppModule {}
