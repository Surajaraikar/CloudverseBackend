import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiDdsTransform from '../../../../common/transforms/huawei/db-dds.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiDdsService } from './huawei/huawei.service'

@Injectable()
export class DdsService implements CloudResourceInterface {
  constructor(
    private readonly huaweiDdsService: HuaweiDdsService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(DdsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiDdsService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiDdsTransform(instance),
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
