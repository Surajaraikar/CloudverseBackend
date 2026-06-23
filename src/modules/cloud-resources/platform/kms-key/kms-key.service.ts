import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsKmsKeyService } from './aws/aws.service'
import AwsPlatformKmsKeyTransform from '@common/transforms/aws/platform-kms-key.transform'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'

@Injectable()
export class KmsKeyService implements CloudResourceInterface {
  private logger = new Logger(KmsKeyService.name)
  constructor(private readonly awsKmsKeyService: AwsKmsKeyService) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const kmsKeys = await this.awsKmsKeyService.fetchAll(integration)
        const awsTransform = kmsKeys?.cloudData.map((item) => ({
          ...AwsPlatformKmsKeyTransform(item),
          jobInfoId,
        }))

        return {
          cloudData: awsTransform,
          regions: kmsKeys.regions,
          syncStatus: kmsKeys.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
