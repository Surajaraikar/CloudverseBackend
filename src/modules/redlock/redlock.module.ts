import { Module } from '@nestjs/common'
import Client from 'ioredis'
import Redlock from 'redlock'
import { RedlockService } from './redlock.service'

const RedlockProvider = {
  provide: 'REDLOCK',
  useFactory: () => {
    const redisClient = new Client({
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
    })

    return new Redlock([redisClient], {})
  },
}

@Module({
  controllers: [],
  providers: [RedlockService, RedlockProvider],
  exports: [RedlockService, RedlockProvider],
})
export class RedlockModule {}
