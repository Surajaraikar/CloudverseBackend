import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Integration } from '../../../integrations/entities/integration.entity'
import { AwsElastiCacheService } from './aws/aws.service'
import AwsElastiCacheClusterTransform from '@common/transforms/aws/db-elastic-cache-cluster.transform'

@Injectable()
export class ElastiCacheService implements CloudResourceInterface {
  constructor(private readonly awsElastiCacheService: AwsElastiCacheService) {}

  private logger = new Logger(ElastiCacheService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsInstances = await this.awsElastiCacheService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of awsInstances.cloudData) {
          res.push({
            ...AwsElastiCacheClusterTransform(instance),
            jobInfoId,
          })
        }

        return {
          cloudData: res,
          regions: awsInstances.regions,
          syncStatus: awsInstances.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
