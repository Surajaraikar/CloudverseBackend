import AlcObjectStorageTransform from '@common/transforms/alc/object-storage.transform'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '@common/interfaces/resource-data.interface'
import HuaweiObjectStorageTransform from '@common/transforms/huawei/storage-object.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { AwsS3BucketService } from './aws/aws.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { AlcObjectStorageService } from './alc/alc.service'
import { HuaweiObjectStorageService } from './huawei/huawei.service'
import { TccObjectStorageService } from './tcc/tcc.service'
import TccObjectStorageTransform from '@common/transforms/tcc/object-storage.transform'
import AwsStorageS3BucketTransform from '@common/transforms/aws/storage-s3-bucket.transform'
import { GcpObjectStorageService } from './gcp/gcp.service'
import GcpObjectStorageTransform from '@common/transforms/gcp/bucket-storage.transform'
import AzureObjectStorageTransform from '@common/transforms/azure/object-storage.transform'
import { AzureObjectStorageService } from './azure/azure.service'

@Injectable()
export class ObjectStorageService implements CloudResourceInterface {
  constructor(
    private readonly huaweiObjectStorageService: HuaweiObjectStorageService,
    private readonly alcObjectStorageService: AlcObjectStorageService,
    private readonly tccObjectStorageService: TccObjectStorageService,
    private readonly awsS3BucketService: AwsS3BucketService,
    private readonly gcpObjectStorageService: GcpObjectStorageService,
    private readonly azureObjectStorageService: AzureObjectStorageService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(ObjectStorageService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiInstances = await this.huaweiObjectStorageService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiInstances)
          res.push({
            ...HuaweiObjectStorageTransform(instance),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.ALC: {
        const alcStorage = await this.alcObjectStorageService.fetchAll(
          integration,
        )

        return alcStorage.map((item) => ({
          ...AlcObjectStorageTransform(item),
          jobInfoId,
        }))
      }
      case CloudProvider.TCC: {
        const tccObjectStorages = await this.tccObjectStorageService.fetchAll(
          integration,
        )
        const res = tccObjectStorages.map((x) => ({
          ...TccObjectStorageTransform(x),
          jobInfoId,
        }))

        return res
      }

      case CloudProvider.AWS: {
        const awsS3Buckets = await this.awsS3BucketService.fetchAll(integration)
        return awsS3Buckets.map((s3Bucket) => ({
          jobInfoId,
          ...AwsStorageS3BucketTransform(s3Bucket),
        }))
      }

      case CloudProvider.GCP: {
        const gcpBuckets = await this.gcpObjectStorageService.fetchAll(
          integration,
        )
        return gcpBuckets.map((item) => ({
          jobInfoId,
          ...GcpObjectStorageTransform(item),
        }))
      }

      case CloudProvider.AZURE: {
        const accountStorages = await this.azureObjectStorageService.fetchAll(
          integration,
        )
        return accountStorages.map((item) => ({
          jobInfoId,
          ...AzureObjectStorageTransform(item),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
