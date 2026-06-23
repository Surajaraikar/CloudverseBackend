import { GetS3GlacierVaultDto } from './dto/get-s3-glacier-vault.dto'
import { Tag } from '@aws-sdk/client-ec2'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { AwsRegions } from '@common/constants/region.constant'
import {
  GlacierClient,
  ListVaultsCommand,
  DescribeVaultOutput,
  ListTagsForVaultCommand,
} from '@aws-sdk/client-glacier'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsStorageGlacierVaultService
  implements CloudApiMethodsInterface<DescribeVaultOutput>
{
  private logger = new Logger(AwsStorageGlacierVaultService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DescribeVaultOutput>> {
    const { id, orgId, credentials, cloudIdentity, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let GlacierVaults = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const awsVaults = await this.getAwsGlacierVaultsByRegion(
            credentials as CipherData,
            region,
            cloudIdentity,
          )
          awsVaults.forEach((vault: any) => {
            vault.regionId = region
          })

          listRegionSyncSuccess.push(region)
          GlacierVaults = [...GlacierVaults, ...awsVaults]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Glacier Vault => ${GlacierVaults.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_GLACIER_VAULT} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Glacier Vault orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: GlacierVaults,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsGlacierVaultsByRegion(
    credentials: CipherData,
    region: string,
    accountId: string,
  ): Promise<DescribeVaultOutput[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new GlacierClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsGlacierVaults(client, [], accountId)
  }

  private async getAwsGlacierVaults(
    client: GlacierClient,
    results: DescribeVaultOutput[],
    accountId: string,
    marker?: string,
  ): Promise<DescribeVaultOutput[]> {
    const dto = new GetS3GlacierVaultDto(marker)
    const command = new ListVaultsCommand(dto.toAwsParams())
    try {
      const { VaultList, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(VaultList)) {
        for (const vault of VaultList) {
          const customVault = vault as unknown as any
          // get Tags for Health Check
          const tags = await this.getAwsTagForGlacierVault(
            client,
            accountId,
            vault.VaultName,
          )
          customVault.Tags = tags
          results = [...results, customVault]
        }
      }
      if (Marker) {
        return await this.getAwsGlacierVaults(
          client,
          results,
          accountId,
          Marker,
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagForGlacierVault(
    client: GlacierClient,
    accountId: string,
    vaultName: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForVaultCommand({
      accountId,
      vaultName,
    })
    try {
      const { Tags } = await client.send(command)

      return (
        Object.keys(Tags)?.map((key) => {
          return {
            Key: key,
            Value: Tags[key],
          }
        }) || []
      )
    } catch (e) {
      this.logger.log(
        `Get tag for aws Glacier Vault name ${vaultName} => faild: `,
        e,
      )
    }
    return []
  }
}
