import { AwsBaseMetricsService } from '../base-metrics/aws-base-metrics.service'
import { PrismaService } from '../../prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { AWS_NAMESPACE } from '@common/enums/aws-namespace.enum'
import { SecurityService } from '../../security/security.service'
import { RedisCacheService } from '@modules/redis-cache/redis-cache.service' 
import { ResourceTypeEnum } from '@common/enums/resource-types.enum' 

@Injectable()
export class AppServiceAwsMemoryUtilizationMetricsService extends AwsBaseMetricsService {
  constructor(
    prisma: PrismaService,
    redis: RedisCacheService,
    protected readonly securityService: SecurityService,
  ) {
    super(
      ResourceTypeEnum.AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION, 
      AWS_NAMESPACE.AWS_ELASTIC_BEANSTALK_MEMORY_UTILIZATION,                         
      redis,                                                        
      securityService,                                             
    )
  }
}
