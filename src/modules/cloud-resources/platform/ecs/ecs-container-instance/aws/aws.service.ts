import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  ECSClient,
  ListTagsForResourceCommand,
  ListClustersCommand,
  ContainerInstance,
  DescribeContainerInstancesCommand,
  ListContainerInstancesCommand,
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
import { GetAWSEcsContainerInstanceDto } from './dto/get-ecs-container-instance.dto'
import { ArrayUtils, CloudTagUtils } from '@utils'
import { GetAWSEcsClusterDto } from '../../ecs-cluster/aws/dto/get-ecs-cluster.dto'

@Injectable()
export class AwsEcsContainerInstanceService
  implements CloudApiMethodsInterface<ContainerInstance>
{
  private logger = new Logger(AwsEcsContainerInstanceService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ContainerInstance>> {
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
          `[${orgId}] Total Current Ecs Container Instance => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ECS_CONTAINER_INSTANCE} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Ecs Container Instance orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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
  ): Promise<ContainerInstance[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new ECSClient({
      region,
      credentials: decryptedCredentials,
    })
    const clusterArns = await this.getAwsEcsCluster(client, [])
    let results = []
    if (clusterArns?.length) {
      for (const clusterArn of clusterArns) {
        const tasks = await this.getAwsEcsContainerInstance(
          client,
          [],
          clusterArn,
        )
        results = [...results, ...tasks]
      }
    }
    return results
  }

  private async getAwsEcsCluster(
    client: ECSClient,
    results: any[],
    nextToken?: string,
  ): Promise<string[]> {
    const dto = new GetAWSEcsClusterDto(nextToken)
    const command = new ListClustersCommand(dto.toAwsParams())
    try {
      const { clusterArns, nextToken } = await client.send(command)
      if (clusterArns?.length) {
        results = [...results, ...clusterArns]
      }
      if (nextToken) {
        return await this.getAwsEcsCluster(client, results, nextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsEcsContainerInstance(
    client: ECSClient,
    results: ContainerInstance[],
    clusterArn: string,
    nextToken?: string,
  ): Promise<ContainerInstance[]> {
    const dto = new GetAWSEcsContainerInstanceDto(clusterArn, nextToken)
    const command = new ListContainerInstancesCommand(dto.toAwsParams())
    try {
      const { containerInstanceArns, nextToken } = await client.send(command)
      if (!ArrayUtils.isEmpty(containerInstanceArns)) {
        for (const itemArn of containerInstanceArns) {
          const detailCommand = new DescribeContainerInstancesCommand({
            cluster: clusterArn,
            containerInstances: [itemArn],
          })
          const { containerInstances: detailItem } = await client.send(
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

          const itemWithTag = detailItem[0] as any
          itemWithTag.Tags = tags

          results = [...results, detailItem[0]]
        }
      }
      if (nextToken) {
        return await this.getAwsEcsContainerInstance(
          client,
          results,
          clusterArn,
          nextToken,
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
