import { AwsRdsClusterService } from './aws/aws.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import HuaweiRdsTransform from '@common/transforms/huawei/db-rds.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiRdsService } from './huawei/huawei.service'
import AwsRdsDBClusterTransform from '@common/transforms/aws/rds-cluster.transform'
import { TccRdsClusterService } from './tcc/tcc.service'
import TccRdsDbClusterTransform from '@common/transforms/tcc/rds-cluster.transform'
import { AlcRdsClusterService } from './alc/alc.service'
import AlcRdsDBClusterTransform from '@common/transforms/alc/rds-cluster.transform'

@Injectable()
export class RdsService implements CloudResourceInterface {
  constructor(
    private readonly prisma: PrismaService,
    private readonly huaweiRdsService: HuaweiRdsService,
    private readonly awsRdsClusterService: AwsRdsClusterService,
    private readonly tccRdsClusterService: TccRdsClusterService,
    private readonly alcRdsClusterService: AlcRdsClusterService,
  ) {}

  private logger = new Logger(RdsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiRdsService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiRdsTransform(instance),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AWS: {
        const awsRdsClusters = await this.awsRdsClusterService.fetchAll(
          integration,
        )
        const awsTransformRdsClusters = awsRdsClusters?.cloudData?.map(
          (rdsCluster) => ({
            jobInfoId,
            ...AwsRdsDBClusterTransform(rdsCluster),
          }),
        )

        return {
          cloudData: awsTransformRdsClusters,
          regions: awsRdsClusters.regions,
          syncStatus: awsRdsClusters.syncStatus,
        }
      }

      case CloudProvider.TCC: {
        const tccRdsClusters = await this.tccRdsClusterService.fetchAll(
          integration,
        )
        return tccRdsClusters.map((rdsCluster) => ({
          ...TccRdsDbClusterTransform(rdsCluster),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcRdsClusters = await this.alcRdsClusterService.fetchAll(
          integration,
        )
        return alcRdsClusters.map((item) => ({
          ...AlcRdsDBClusterTransform(item),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
