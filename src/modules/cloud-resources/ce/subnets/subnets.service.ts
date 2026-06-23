import { AwsCeSubnetService } from './aws/aws.service'
import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AwsCeSubnetTransform from '@common/transforms/aws/ce-subnet.transform'
import GcpCeSubnetTransform from '@common/transforms/gcp/ce-subnet.transform'
import AzureCeSubnetTransform from '@common/transforms/azure/ce-subnet.transform'
import { GcpCeSubnetService } from './gcp/gcp.service'
import { AzureCeSubnetService } from './azure/azure.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { HuaweiCeSubnetService } from './huawei/huawei.service'
import HuaweiCeSubnetTransform from '@common/transforms/huawei/ce-subnet.transform'

@Injectable()
export class SubnetsService implements CloudResourceInterface {
  private logger = new Logger(SubnetsService.name)
  constructor(
    private readonly awsCeSubnetService: AwsCeSubnetService,
    protected readonly gcpCeSubnetService: GcpCeSubnetService,
    private readonly azureCeSubnetService: AzureCeSubnetService,
    private readonly huaweiCeSubnetService: HuaweiCeSubnetService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsSubnets = await this.awsCeSubnetService.fetchAll(integration)

        const awsTransformSubnets = awsSubnets?.cloudData?.map((subnet) => ({
          ...AwsCeSubnetTransform(subnet),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformSubnets,
          regions: awsSubnets.regions,
          syncStatus: awsSubnets.syncStatus,
        }
      }

      case CloudProvider.GCP: {
        const gcpSubnets = await this.gcpCeSubnetService.fetchAll(integration)
        return gcpSubnets.map((subnet) => ({
          ...GcpCeSubnetTransform(subnet),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azureSubnets = await this.azureCeSubnetService.fetchAll(
          integration,
        )
        return azureSubnets.map((subnet) => ({
          ...AzureCeSubnetTransform(subnet),
          jobInfoId,
        }))
      }

      case CloudProvider.HUAWEI: {
        const huaweiSubnets = await this.huaweiCeSubnetService.fetchAll(
          integration,
        )
        return huaweiSubnets.map((subnet) => ({
          ...HuaweiCeSubnetTransform(subnet),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
