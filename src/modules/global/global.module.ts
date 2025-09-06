import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  controllers: [],
  providers: [],
  imports: [PrismaModule],
  exports: [PrismaModule],
})
export class GlobalModule {}
