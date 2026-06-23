import {
  DescribeTargetGroupsCommand,
  ElasticLoadBalancingV2,
  TargetGroup,
  DescribeTagsCommand,
  Tag,
} from '@aws-sdk/client-elastic-load-balancing-v2'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
import { AwsRegions } from '../../../../../common/constants/region.constant'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { ArrayUtils } from '../../../../../utils'
import { SecurityService } from '../../../../security/security.service'
import { GetLBTargetGroupDto } from './dto/get-load-balancers-target-group.dto'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsCeLBTargetGroupService
  implements CloudApiMethodsInterface<TargetGroup>
{
  private logger = new Logger(AwsCeLBTargetGroupService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<TargetGroup>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let cloudLBTargetGroup = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          let LBTargetGroups = await this.getAwsCeLBTargetGroupByRegion(
            credentials as CipherData,
            region,
          )

          LBTargetGroups = LBTargetGroups.map((item: any) => {
            item.regionId = region
            return item
          })

          listRegionSyncSuccess.push(region)
          cloudLBTargetGroup = [...cloudLBTargetGroup, ...LBTargetGroups]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current LB Target Group => ${cloudLBTargetGroup.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_LOAD_BALANCER_TARGET_GROUP} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync LB Target Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: cloudLBTargetGroup,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsCeLBTargetGroupByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<TargetGroup[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new ElasticLoadBalancingV2({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsLBTargetGroup(client, [])
  }

  private async getAwsLBTargetGroup(
    client: ElasticLoadBalancingV2,
    results: TargetGroup[],
    nextMarker?: string,
  ): Promise<TargetGroup[]> {
    const dto = new GetLBTargetGroupDto([], nextMarker)
    const command = new DescribeTargetGroupsCommand(dto.toAwsParams())
    try {
      const { TargetGroups, NextMarker } = await client.send(command)

      if (!ArrayUtils.isEmpty(TargetGroups)) {
        TargetGroups.forEach((targetGroup) => {
          results = [...results, targetGroup]
        })
        for (const item of TargetGroups) {
          const customItem = item as unknown as any
          const tags = await this.getAwsTagForResource(
            client,
            item.TargetGroupArn,
          )
          customItem.Tags = tags
          results = [...results, item]
        }
      }
      if (NextMarker) {
        return await this.getAwsLBTargetGroup(client, results, NextMarker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagForResource(
    client: ElasticLoadBalancingV2,
    resourceName: string,
  ): Promise<Tag[]> {
    const command = new DescribeTagsCommand({
      ResourceArns: [resourceName],
    })
    try {
      let tags = []
      const { TagDescriptions } = await client.send(command)
      if (TagDescriptions && TagDescriptions.length) {
        TagDescriptions.forEach((item) => {
          const { Tags } = item
          tags = [...tags, ...Tags]
        })
      }
      return tags
    } catch (e) {
      this.logger.warn(
        `Get tag for aws LB Target Group ${resourceName} => faild: `,
        e,
      )
    }
    return []
  }
}
