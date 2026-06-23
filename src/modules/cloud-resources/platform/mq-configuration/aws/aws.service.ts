import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  Configuration,
  MqClient,
  ListConfigurationsCommand,
  ListTagsCommand,
} from '@aws-sdk/client-mq'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { GetAmazoneMQConfigurationDto } from './dto/get-mq-configuration.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsMQConfigurationService
  implements CloudApiMethodsInterface<Configuration>
{
  private logger = new Logger(AwsMQConfigurationService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Configuration>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudConfigurations = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const mqConfigurations = await this.getAwsMQConfigurationsByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudConfigurations = [...cloudConfigurations, ...mqConfigurations]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current MQ Configuration => ${cloudConfigurations.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MQ_CONFIGURATION}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync MQ Configuration orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudConfigurations,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsMQConfigurationsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<Configuration[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MqClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsMQConfigurations(client, [])
  }

  private async getAwsMQConfigurations(
    client: MqClient,
    results: Configuration[],
    nextToken?: string,
  ): Promise<Configuration[]> {
    const dto = new GetAmazoneMQConfigurationDto(nextToken)
    const command = new ListConfigurationsCommand(dto.toAwsParams())
    try {
      const { Configurations, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(Configurations)) {
        for (const configuration of Configurations) {
          const listTagCommand = new ListTagsCommand({
            ResourceArn: configuration.Arn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws MQ Broker Tag failed ', error)
          }
          const configurationWithTag = configuration as any
          configurationWithTag.Tags = rs?.Tags || []

          results = [...results, configurationWithTag]
        }
      }
      if (NextToken) {
        return await this.getAwsMQConfigurations(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
