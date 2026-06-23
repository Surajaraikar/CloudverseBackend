import { AwsElastiCacheService } from './aws/aws.service'
import { ElastiCacheService } from './elastic-cache.service'
import { Module } from '@nestjs/common'
import { SecurityModule } from '@modules/security/security.module'

@Module({
  imports: [SecurityModule],
  providers: [AwsElastiCacheService, ElastiCacheService],
  exports: [ElastiCacheService],
})
export class ElasticCachesModule {}
