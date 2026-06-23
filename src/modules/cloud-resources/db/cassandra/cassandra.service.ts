import { AzureDBCassandraService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import HuaweiCassandraTransform from '@common/transforms/huawei/db-cassandra.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiCassandraService } from './huawei/huawei.service'
import AzureDatabaseCassandraTransform from '@common/transforms/azure/database-cassandra.transform'

@Injectable()
export class CassandraService implements CloudResourceInterface {
  constructor(
    private readonly huaweiCassandraService: HuaweiCassandraService,
    private readonly azureDBCassandraService: AzureDBCassandraService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(CassandraService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiCassandraService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiCassandraTransform(instance),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AZURE: {
        const azureCassandras = await this.azureDBCassandraService.fetchAll(
          integration,
        )
        return azureCassandras.map((cassandraDBs) => ({
          jobInfoId,
          ...AzureDatabaseCassandraTransform(cassandraDBs),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
