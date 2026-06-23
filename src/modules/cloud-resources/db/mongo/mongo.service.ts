import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiMongoTransform from '../../../../common/transforms/huawei/db-mongo.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiMongoService } from './huawei/huawei.service'

@Injectable()
export class MongoService implements CloudResourceInterface {
  constructor(
    private readonly huaweiMongoService: HuaweiMongoService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(MongoService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiMongoService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiMongoTransform(instance),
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
