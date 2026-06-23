import { AzureDBRedisCacheService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiRedisTransform from '../../../../common/transforms/huawei/db-redis.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiRedisService } from './huawei/huawei.service'
import AzureDBRedisCacheTransform from '../../../../common/transforms/azure/database-redis-cache.transform'

@Injectable()
export class RedisService implements CloudResourceInterface {
  constructor(
    private readonly huaweiRedisService: HuaweiRedisService,
    private readonly azureDBRedisCacheService: AzureDBRedisCacheService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(RedisService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiRedisService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiRedisTransform(instance),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AZURE: {
        const azureRedisCaches = await this.azureDBRedisCacheService.fetchAll(
          integration,
        )

        return azureRedisCaches.map((redisCache) => ({
          jobInfoId,
          ...AzureDBRedisCacheTransform(redisCache),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
