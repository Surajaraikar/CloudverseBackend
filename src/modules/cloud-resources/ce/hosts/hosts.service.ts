import { Host } from '@aws-sdk/client-ec2'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '../../../../common/constants/error-message.constant'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AwsCeHostTransform from '../../../../common/transforms/aws/ce-host.transform'
import AzureCeHostTransform from '../../../../common/transforms/azure/ce-host.transform'
import { AwsCeHostService } from './aws/aws.service'
import { AzureCeHostService } from './azure/azure.service'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { PrismaResourceDataDetail } from './../../../../common/types/cloud-resource-detail.d'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsCeAttachHostDisplayTransform } from '../../../../common/transforms/asset-details/attach/ce-attach-host-property.display.transform'
import { AlcCeHostService } from './alc/alc.service'
import AlcCeHostTransform from '../../../../common/transforms/alc/ce-host.transform'

@Injectable()
export class HostsService implements CloudResourceInterface {
  constructor(
    private awsCeHostService: AwsCeHostService,
    private readonly azureCeHostService: AzureCeHostService,
    private readonly alcCeHostService: AlcCeHostService,
  ) {}

  private logger = new Logger(HostsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsHosts = await this.awsCeHostService.fetchAll(integration)

        const awsTransformHosts = awsHosts?.cloudData?.map((host) => ({
          ...AwsCeHostTransform(host),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformHosts,
          regions: awsHosts.regions,
          syncStatus: awsHosts.syncStatus,
        }
      }
      case CloudProvider.AZURE:
        const azureHosts = await this.azureCeHostService.fetchAll(integration)
        return azureHosts.map((host) => ({
          ...AzureCeHostTransform(host),
          jobInfoId,
        }))
      case CloudProvider.ALC:
        const alcHosts = await this.alcCeHostService.fetchAll(integration)
        return alcHosts.map((host) => ({
          ...AlcCeHostTransform(host),
          jobInfoId,
        }))
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async listByCeHostId(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider
    const orgId = resourceData.jobInfo.integration.orgId
    const integrationId = resourceData.jobInfo.integrationId

    switch (provider) {
      case CloudProvider.AWS:
        return await this.listAWS(resourceData.variant as Host)

      // case CloudProvider.AZURE:
      //   return await this.listAZURE(
      //     orgId,
      //     integrationId,
      //     resourceData.variant as any as VirtualMachine,
      //   )
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  private async listAWS(host: Host) {
    const { HostProperties } = host

    return [AwsCeAttachHostDisplayTransform(HostProperties as any)]
  }
}
