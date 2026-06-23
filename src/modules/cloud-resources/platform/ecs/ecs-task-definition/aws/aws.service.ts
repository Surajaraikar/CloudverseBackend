import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  ECSClient,
  ListTagsForResourceCommand,
  TaskDefinition,
  ListTaskDefinitionsCommand,
  DescribeTaskDefinitionCommand,
} from '@aws-sdk/client-ecs'
import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
import { GetAWSEcsTaskDefinitionDto } from './dto/get-ecs-task-definition.dto'
import { ArrayUtils, CloudTagUtils } from '@utils'

@Injectable()
export class AwsEcsTaskDefinitionService
  implements CloudApiMethodsInterface<TaskDefinition>
{
  private logger = new Logger(AwsEcsTaskDefinitionService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<TaskDefinition>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let listItem = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const listItemRegion = await this.getAwsResourceByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          listItem = [...listItem, ...listItemRegion]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Ecs Task Definition => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ECS_TASK_DEFINITION} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Ecs Task Definition orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: listItem,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsResourceByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<TaskDefinition[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new ECSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsEcsTaskDefinition(client, [])
  }

  private async getAwsEcsTaskDefinition(
    client: ECSClient,
    results: TaskDefinition[],
    nextToken?: string,
  ): Promise<TaskDefinition[]> {
    const dto = new GetAWSEcsTaskDefinitionDto(nextToken)
    const command = new ListTaskDefinitionsCommand(dto.toAwsParams())
    try {
      const { taskDefinitionArns, nextToken } = await client.send(command)
      if (!ArrayUtils.isEmpty(taskDefinitionArns)) {
        for (const itemArn of taskDefinitionArns) {
          const detailCommand = new DescribeTaskDefinitionCommand({
            taskDefinition: itemArn,
          })
          const { taskDefinition: detailItem } = await client.send(
            detailCommand,
          )
          const listTagCommand = new ListTagsForResourceCommand({
            resourceArn: itemArn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws ECS Tag failed ', error)
          }

          let tags = []
          if (rs?.tags?.length) {
            tags = CloudTagUtils.transformTagLowerCase(rs.tags)
          }

          const itemWithTag = detailItem as any
          itemWithTag.Tags = tags

          results = [...results, detailItem]
        }
      }
      if (nextToken) {
        return await this.getAwsEcsTaskDefinition(client, results, nextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
