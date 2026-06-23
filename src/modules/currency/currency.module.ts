import { Module } from '@nestjs/common'
import { RedisCacheModule } from '../redis-cache/redis-cache.module'
import { CurrencyService } from './currency.service'

@Module({
  imports: [RedisCacheModule],
  providers: [CurrencyService],
  exports: [CurrencyService],
})
export class CurrencyModule {}
