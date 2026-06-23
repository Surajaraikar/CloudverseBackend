import { Module } from '@nestjs/common'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { SecurityService } from './security.service'

@Module({
  imports: [RedisCacheModule],
  providers: [SecurityService],
  exports: [SecurityService],
})
export class SecurityModule {}
