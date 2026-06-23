import { AwsStorageGlacierVaultService } from './aws/aws.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import AwsStorageGlacierVaultTransform from '@common/transforms/aws/storage-glacier-vault.transform'

@Injectable()
export class S3GlacierVaultService implements CloudResourceInterface {
  constructor(
    private awsStorageGlacierVaultService: AwsStorageGlacierVaultService,
  ) {}

  private logger = new Logger(S3GlacierVaultService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsGlacierVaults =
          await this.awsStorageGlacierVaultService.fetchAll(integration)

        const awsTransformGlacierVaults = awsGlacierVaults?.cloudData.map(
          (vault) => ({
            jobInfoId,
            ...AwsStorageGlacierVaultTransform(vault),
          }),
        )

        return {
          cloudData: awsTransformGlacierVaults,
          regions: awsGlacierVaults.regions,
          syncStatus: awsGlacierVaults.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
