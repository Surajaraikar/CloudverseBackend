import { Module } from '@nestjs/common'
import { SharedService } from './shared.service'
import { PrismaModule } from '@modules/prisma/prisma.module'
import { RedisCacheModule } from '@modules/redis-cache/redis-cache.module'

@Module({
  imports: [PrismaModule, RedisCacheModule],
  providers: [SharedService],
  exports: [SharedService],
})
export class SharedModule {}
