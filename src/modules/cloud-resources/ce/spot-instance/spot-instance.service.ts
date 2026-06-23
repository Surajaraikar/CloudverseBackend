import { Integration } from '@prisma/client'
import { SpotInstanceRequest } from '@aws-sdk/client-ec2'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import AwsCeSpotInstanceTranform from '@common/transforms/aws/ce-spot-instance.transform'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail.d'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsCeSpotInstanceRequestService } from './aws/aws.service'
import { AwsCeAttachSpotInstanceBlockDeviceDisplayTransform } from '@common/transforms/asset-details/attach/ce-attach-spot-instance-block-device.display.transform'
import { TccCeSpotInstanceService } from './tcc/tcc.services'
import TccCeSpotInstanceTransform from '@common/transforms/tcc/ce-spot-instance.transform'

@Injectable()
export class SpotInstanceService implements CloudResourceInterface {
  constructor(
    private readonly awsCeSpotInstanceRequestService: AwsCeSpotInstanceRequestService,
    private readonly tccCeSpotInstanceService: TccCeSpotInstanceService,
  ) {}

  private logger = new Logger(SpotInstanceService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration

    switch (provider) {
      case CloudProvider.AWS: {
        const awsSpotInstances =
          await this.awsCeSpotInstanceRequestService.fetchAll(integration)

        const awsTransformSpotInstances = awsSpotInstances?.cloudData?.map(
          (spotInstance) => ({
            ...AwsCeSpotInstanceTranform(spotInstance),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformSpotInstances,
          regions: awsSpotInstances.regions,
          syncStatus: awsSpotInstances.syncStatus,
        }
      }
      case CloudProvider.TCC: {
        const tccSpotInstances = await this.tccCeSpotInstanceService.fetchAll(
          integration,
        )
        return tccSpotInstances.map((sI) => ({
          ...TccCeSpotInstanceTransform(sI),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async listBlockDeviceByCeSpotInstance(
    resourceData: PrismaResourceDataDetail,
  ) {
    const provider = resourceData.jobInfo.integration.provider

    switch (provider) {
      case CloudProvider.AWS:
        return await this.listBlockDeviceAWS(
          resourceData.variant as SpotInstanceRequest,
        )

      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  private async listBlockDeviceAWS(spotInstance: SpotInstanceRequest) {
    const {
      LaunchSpecification: { BlockDeviceMappings },
    } = spotInstance
    return BlockDeviceMappings.map((blockDevice) =>
      AwsCeAttachSpotInstanceBlockDeviceDisplayTransform(blockDevice),
    )
  }
}
