import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  BrokerSummary,
  MqClient,
  ListBrokersCommand,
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
import { GetAmazoneMQBrokerDto } from './dto/get-mq-broker.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsMQBrokerService
  implements CloudApiMethodsInterface<BrokerSummary>
{
  private logger = new Logger(AwsMQBrokerService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<BrokerSummary>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudMQBrockers = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const mqBrockers = await this.getAwsMQBrokersByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          cloudMQBrockers = [...cloudMQBrockers, ...mqBrockers]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current MQ Broker => ${cloudMQBrockers.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_MQ_BROKER}${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync MQ Broker orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudMQBrockers,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsMQBrokersByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<BrokerSummary[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new MqClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsMQBrokers(client, [])
  }

  private async getAwsMQBrokers(
    client: MqClient,
    results: BrokerSummary[],
    nextToken?: string,
  ): Promise<BrokerSummary[]> {
    const dto = new GetAmazoneMQBrokerDto(nextToken)
    const command = new ListBrokersCommand(dto.toAwsParams())
    try {
      const { BrokerSummaries, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(BrokerSummaries)) {
        for (const brokerSummary of BrokerSummaries) {
          const listTagCommand = new ListTagsCommand({
            ResourceArn: brokerSummary.BrokerArn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws MQ Broker Tag failed ', error)
          }
          const brokerSummaryWithTag = brokerSummary as any
          brokerSummaryWithTag.Tags = rs?.Tags || []

          results = [...results, brokerSummaryWithTag]
        }
      }
      if (NextToken) {
        return await this.getAwsMQBrokers(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
