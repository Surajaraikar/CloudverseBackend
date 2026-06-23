import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import DoCeImageTransform from '@common/transforms/do/ce-image.transform'
import AwsCeImageTransform from '@common/transforms/aws/ce-image.transform'
import { DoCeImageService } from './do/do.service'
import { AwsCeImageService } from './aws/aws.service'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { GcpCeImageService } from './gcp/gcp.service'
import GcpCeImageTransform from '@common/transforms/gcp/ce-image.transform'
import { AzureCeImageService } from './azure/azure.service'
import AzureCeImageTransform from '@common/transforms/azure/ce-image.transform'
import { AlcCeImageService } from './alc/alc.service'
import AlcCeImageTransform from '@common/transforms/alc/ce-image.transform'
import { TccCeImageService } from './tcc/tcc.service'
import TccCeImageTransform from '@common/transforms/tcc/ce-image.transform'
import HuaweiCeImageTransform from '@common/transforms/huawei/ce-image.transform'
import { HuaweiCeImageService } from './huawei/huawei.service'

@Injectable()
export class ImagesService implements CloudResourceInterface {
  constructor(
    private readonly doCeImageService: DoCeImageService,
    private readonly awsCeImageService: AwsCeImageService,
    private readonly gcpCeImageService: GcpCeImageService,
    private readonly azureCeImageService: AzureCeImageService,
    private readonly huaweiCeImageService: HuaweiCeImageService,
    private readonly alcCeImageService: AlcCeImageService,
    private readonly tccCeImageService: TccCeImageService,
  ) {}

  private logger = new Logger(ImagesService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const doImages = await this.doCeImageService.fetchAll(integration)

        return doImages.map((image) => ({
          ...DoCeImageTransform(image),
          jobInfoId,
        }))
      }

      case CloudProvider.AWS: {
        const awsImages = await this.awsCeImageService.fetchAll(integration)

        const awsTransformImages = awsImages?.cloudData?.map((image) => ({
          ...AwsCeImageTransform(image),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformImages,
          regions: awsImages.regions,
          syncStatus: awsImages.syncStatus,
        }
      }

      case CloudProvider.GCP: {
        const gcpImages = await this.gcpCeImageService.fetchAll(integration)

        return gcpImages.map((image) => ({
          ...GcpCeImageTransform(image),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azureImages = await this.azureCeImageService.fetchAll(integration)

        return azureImages.map((image) => ({
          ...AzureCeImageTransform(image),
          jobInfoId,
        }))
      }
      case CloudProvider.HUAWEI: {
        const huaweiImages = await this.huaweiCeImageService.fetchAll(
          integration,
        )

        return huaweiImages.map((image) => ({
          ...HuaweiCeImageTransform(image),
          jobInfoId,
        }))
      }
      case CloudProvider.TCC: {
        const tccImages = await this.tccCeImageService.fetchAll(integration)

        return tccImages.map((image) => ({
          ...TccCeImageTransform(image),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const awsImages = await this.alcCeImageService.fetchAll(integration)

        return awsImages.map((image) => ({
          ...AlcCeImageTransform(image),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
