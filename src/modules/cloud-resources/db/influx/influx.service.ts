import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiInfluxTransform from '../../../../common/transforms/huawei/db-influx.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiInfluxService } from './huawei/huawei.service'

@Injectable()
export class InfluxService implements CloudResourceInterface {
  constructor(
    private readonly huaweiInfluxService: HuaweiInfluxService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(InfluxService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiInfluxService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiInfluxTransform(instance),
            jobInfoId,
          })
        return res
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
