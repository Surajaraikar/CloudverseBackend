import { Injectable, Logger } from '@nestjs/common'
import { ISyncFactory } from '../../base/sync-factory.interface'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'

@Injectable()
export class ResourceMetricsFactory implements ISyncFactory {
  constructor() {}

  private logger = new Logger(ResourceMetricsFactory.name)

  getCloudService(
    name: string,
    provider: CloudProvider,
  ): ResourceMetricsInterface {
    switch (name) {
      case ResourceTypeEnum.CPU_UTILIZATION_METRICS: {
        switch (provider) {
          case CloudProvider.AWS:
            // return this.awsCpuUtilization]
            return null
          default:
            this.logger.warn(`Service ${name} not found!`)
            return null
        }
      }

      default:
        this.logger.warn(`Service ${name} not found!`)
        return null
    }
  }
}
