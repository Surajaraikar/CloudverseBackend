import { Module } from '@nestjs/common'
import { HuaweiRedisService } from './huawei/huawei.service'
import { RedisService } from './redis.service'
import { AzureDBRedisCacheService } from './azure/azure.service'
import { SecurityModule } from '../../../security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [RedisService, HuaweiRedisService, AzureDBRedisCacheService],
  exports: [RedisService],
})
export class RedisModule {}
