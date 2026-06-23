import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import AwsCeReservedInstanceTransform from '@common/transforms/aws/ce-reserved-instance.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsCeReservedInstanceService } from './aws/aws.service'
import { AzureCeReservedInstanceService } from './azure/azure.service'
import AzureCeReservedInstanceTransform from '@common/transforms/azure/ce-reserved-instance.transform'
import { AlcCeReservedInstanceService } from './alc/alc.service'
import AlcCeReservedInstanceTransform from '@common/transforms/alc/ce-reserved-instance.transform'
import { TccCeReservedInstanceService } from './tcc/tcc.service'
import TccCeReservedInstanceTransform from '@common/transforms/tcc/ce-reserved-instance.transform'

@Injectable()
export class ReservedInstancesService implements CloudResourceInterface {
  constructor(
    private readonly awsCeReservedInstanceService: AwsCeReservedInstanceService,
    private readonly azureCeReservedInstanceService: AzureCeReservedInstanceService,
    private readonly alcCeReservedInstanceService: AlcCeReservedInstanceService,
    private readonly tccCeReservedInstanceService: TccCeReservedInstanceService,
  ) {}

  private logger = new Logger(ReservedInstancesService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsReservedInstances =
          await this.awsCeReservedInstanceService.fetchAll(integration)

        const awsTransformReservedInstances =
          awsReservedInstances?.cloudData?.map((reservedInstance) => ({
            ...AwsCeReservedInstanceTransform(reservedInstance),
            jobInfoId,
          }))

        return {
          cloudData: awsTransformReservedInstances,
          regions: awsReservedInstances.regions,
          syncStatus: awsReservedInstances.syncStatus,
        }
      }

      case CloudProvider.AZURE: {
        const azureReservedInstances =
          await this.azureCeReservedInstanceService.fetchAll(integration)

        return azureReservedInstances.map((reservedInstance) => ({
          ...AzureCeReservedInstanceTransform(reservedInstance),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcReservedInstances =
          await this.alcCeReservedInstanceService.fetchAll(integration)

        return alcReservedInstances.map((reservedInstance) => ({
          ...AlcCeReservedInstanceTransform(reservedInstance),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        const tccReservedInstances =
          await this.tccCeReservedInstanceService.fetchAll(integration)

        return tccReservedInstances.map((reservedInstance) => ({
          ...TccCeReservedInstanceTransform(reservedInstance),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
