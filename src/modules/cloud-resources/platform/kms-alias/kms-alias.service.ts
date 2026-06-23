import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsKmsAliasService } from './aws/aws.service'
import AwsPlatformKmsAliasTransform from '@common/transforms/aws/platform-kms-alias.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class KmsAliasService implements CloudResourceInterface {
  private logger = new Logger(KmsAliasService.name)
  constructor(private readonly awsKmsAliasService: AwsKmsAliasService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const kmsAlias = await this.awsKmsAliasService.fetchAll(integration)
        const awsTransform = kmsAlias?.cloudData.map((item) => ({
          ...AwsPlatformKmsAliasTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: kmsAlias.regions,
          syncStatus: kmsAlias.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
