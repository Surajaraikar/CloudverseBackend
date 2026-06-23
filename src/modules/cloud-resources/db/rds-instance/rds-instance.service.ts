import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'

import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import AwsRdsInstanceTransform from '@common/transforms/aws/rds-instance.transform'
import AlcRdsDBInstanceTransform from '@common/transforms/alc/rds-instance.transform'
import GcpRdsInstanceTransform from '@common/transforms/gcp/rds-instance.transform'
import TccRdsCynosDbInstanceTransform from '@common/transforms/tcc/rds-cynosdb-instance.transform'
import { AwsRdsInstanceService } from './aws/aws.service'
import { TccRdsInstanceService } from './tcc/tcc.service'
import { GcpRdsInstanceService } from './gcp/gcp.service'
import { AlcRdsInstanceService } from './alc/alc.service'

@Injectable()
export class RdsInstanceService implements CloudResourceInterface {
  private logger = new Logger(RdsInstanceService.name)
  constructor(
    private readonly awsRdsInstanceService: AwsRdsInstanceService,
    private readonly alcRdsInstanceService: AlcRdsInstanceService,
    private readonly tccRdsInstanceService: TccRdsInstanceService,
    private readonly gcpRdsInstanceService: GcpRdsInstanceService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dbInstances = await this.awsRdsInstanceService.fetchAll(
          integration,
        )
        const awsTransformRdsInstances = dbInstances?.cloudData.map(
          (dbInstance) => ({
            ...AwsRdsInstanceTransform(dbInstance),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformRdsInstances,
          regions: dbInstances.regions,
          syncStatus: dbInstances.syncStatus,
        }
      }

      case CloudProvider.ALC: {
        const alcInstanceDB = await this.alcRdsInstanceService.fetchAll(
          integration,
        )
        return alcInstanceDB.map((dbInstance) => ({
          ...AlcRdsDBInstanceTransform(dbInstance),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        const data: ResourceDataCreateInterface[] = []

        const cynosInstances = await this.tccRdsInstanceService.fetchAll(
          integration,
        )
        cynosInstances.forEach((dbInstance) => {
          data.push({
            ...TccRdsCynosDbInstanceTransform(dbInstance),
            jobInfoId,
          })
        })
        return data
      }

      case CloudProvider.GCP: {
        const gcpInstanceDB = await this.gcpRdsInstanceService.fetchAll(
          integration,
        )
        return gcpInstanceDB.map((dbInstance) => ({
          ...GcpRdsInstanceTransform(dbInstance),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
