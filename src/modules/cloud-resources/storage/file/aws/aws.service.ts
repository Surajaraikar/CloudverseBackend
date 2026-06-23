import { ErrorMessage } from '@common/constants/error-message.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { AwsRegions } from '@common/constants/region.constant'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DescribeFileSystemsCommand,
  EFSClient,
  FileSystemDescription,
} from '@aws-sdk/client-efs'
import { GetFileSystemDto } from './dto/get-file-system.dto'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'

@Injectable()
export class AwsFileSystemService
  implements CloudApiMethodsInterface<FileSystemDescription>
{
  private logger = new Logger(AwsFileSystemService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(integration: Integration): Promise<FileSystemDescription[]> {
    const { id, orgId, credentials } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let FileSystems = []
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const awsFileSystems = await this.getAwsFileSystemsByRegion(
            credentials as CipherData,
            region,
          )

          FileSystems = [...FileSystems, ...awsFileSystems]
        } catch (e) {
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current File System => ${FileSystems.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_FILE_SYSTEM} integrationId ${id}: ${e.message}`,
      )
    }

    return FileSystems
  }

  private async getAwsFileSystemsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<FileSystemDescription[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new EFSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsFileSystems(client, [])
  }

  private async getAwsFileSystems(
    client: EFSClient,
    results: FileSystemDescription[],
    marker?: string,
  ): Promise<FileSystemDescription[]> {
    const dto = new GetFileSystemDto(marker)
    const command = new DescribeFileSystemsCommand(dto.toAwsParams())
    try {
      const { FileSystems, NextMarker } = await client.send(command)

      if (!ArrayUtils.isEmpty(FileSystems)) {
        FileSystems.forEach((fileSystem) => {
          results = [...results, fileSystem]
        })
      }
      if (NextMarker) {
        return await this.getAwsFileSystems(client, results, NextMarker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
