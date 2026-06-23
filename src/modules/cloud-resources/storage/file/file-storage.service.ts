import { AzureFileService } from './azure/azure.service'
import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AwsFileSystemService } from './aws/aws.service'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiFileStorageTransform from '../../../../common/transforms/huawei/storage-file.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiFileStorageService } from './huawei/huawei.service'
import AwsStorageFileSystemTransform from '@common/transforms/aws/storage-file-system.transform'
import AzureStorageFileShareTransform from '@common/transforms/azure/storage-file-share.transform'

@Injectable()
export class FileStorageService implements CloudResourceInterface {
  constructor(
    private readonly huaweiFileStorageService: HuaweiFileStorageService,
    private readonly prisma: PrismaService,
    private readonly awsFileSystemService: AwsFileSystemService,
    private readonly azureFileService: AzureFileService,
  ) {}

  private logger = new Logger(FileStorageService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiSFS = await this.huaweiFileStorageService.fetchAll(
          integration,
        )
        const res = []
        for (const instance of huaweiSFS)
          res.push({
            ...HuaweiFileStorageTransform(instance),
            jobInfoId,
          })
        return res
      }

      case CloudProvider.AWS: {
        const awsFileSystems = await this.awsFileSystemService.fetchAll(
          integration,
        )
        return awsFileSystems.map((fileSystem) => ({
          jobInfoId,
          ...AwsStorageFileSystemTransform(fileSystem),
        }))
      }

      case CloudProvider.AZURE: {
        const azureFiles = await this.azureFileService.fetchAll(integration)
        return azureFiles.map((fileShare: any) => ({
          jobInfoId,
          ...AzureStorageFileShareTransform(fileShare),
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
