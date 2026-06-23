import { CacheModule, Module } from '@nestjs/common'
import { RedisCacheService } from './redis-cache.service'
import * as redisStore from 'cache-manager-ioredis'
import { DURATION } from '@common/constants/time.constant'

@Module({
  imports: [
    CacheModule.registerAsync({
      useFactory: () => {
        return {
          store: redisStore,
          host: process.env.REDIS_HOST,
          port: process.env.REDIS_PORT,
          // username: process.env.REDIS_USER,
          // password: process.env.REDIS_PASSWORD,
          ttl: DURATION._5_MIN_S,
        }
      },
    }),
  ],
  providers: [RedisCacheService],
  exports: [RedisCacheService],
})
export class RedisCacheModule {}
