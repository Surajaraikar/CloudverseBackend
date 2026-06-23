import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  DescribeClustersCommand,
  ECSClient,
  ListClustersCommand,
  ListTagsForResourceCommand,
  Cluster,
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
import { GetAWSEcsClusterDto } from './dto/get-ecs-cluster.dto'
import { ArrayUtils, CloudTagUtils } from '@utils'

@Injectable()
export class AwsEcsClusterService implements CloudApiMethodsInterface<Cluster> {
  private logger = new Logger(AwsEcsClusterService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<Cluster>> {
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
          `[${orgId}] Total Current Ecs Cluster => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ECS_CLUSTER} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Ecs Cluster orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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
  ): Promise<Cluster[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new ECSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsEcsCluster(client, [])
  }

  private async getAwsEcsCluster(
    client: ECSClient,
    results: Cluster[],
    nextToken?: string,
  ): Promise<Cluster[]> {
    const dto = new GetAWSEcsClusterDto(nextToken)
    const command = new ListClustersCommand(dto.toAwsParams())
    try {
      const { clusterArns, nextToken } = await client.send(command)
      if (!ArrayUtils.isEmpty(clusterArns)) {
        for (const clusterArn of clusterArns) {
          const detailCommand = new DescribeClustersCommand({
            clusters: [clusterArn],
          })
          const { clusters: detailItem } = await client.send(detailCommand)
          const listTagCommand = new ListTagsForResourceCommand({
            resourceArn: clusterArn,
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

          const itemWithTag = detailItem[0] as any
          itemWithTag.Tags = tags

          results = [...results, detailItem[0]]
        }
      }
      if (nextToken) {
        return await this.getAwsEcsCluster(client, results, nextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
