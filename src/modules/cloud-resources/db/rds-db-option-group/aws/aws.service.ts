import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { AwsRegions } from '@common/constants/region.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import {
  OptionGroup,
  RDSClient,
  DescribeOptionGroupsCommand,
  Tag,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-rds'
import { ArrayUtils } from '@utils'
import { GetDBOptionGroupDto } from './dto/get-db-option-group.dto'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
@Injectable()
export class AwsRdsOptionGroupService
  implements CloudApiMethodsInterface<OptionGroup>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AwsRdsOptionGroupService.name)
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<OptionGroup>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let optionGroups = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          let optionGroup = await this.getAwsRdsOptionGroupByRegion(
            credentials as CipherData,
            region,
          )

          optionGroup = optionGroup.map((item: any) => {
            item.regionId = region
            return item
          })

          listRegionSyncSuccess.push(region)
          optionGroups = [...optionGroups, ...optionGroup]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS DB Option Group => ${optionGroups.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_OPTION_GROUP} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS DB Option Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: optionGroups,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsOptionGroupByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<OptionGroup[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsOptionGroup(client, [])
  }

  private async getAwsRdsOptionGroup(
    client: RDSClient,
    results: OptionGroup[],
    marker?: string,
  ): Promise<OptionGroup[]> {
    const dto = new GetDBOptionGroupDto(marker)
    const command = new DescribeOptionGroupsCommand(dto.toAwsParams())
    try {
      const { OptionGroupsList, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(OptionGroupsList)) {
        for (const item of OptionGroupsList) {
          const customItem = item as unknown as any
          const tags = await this.getAwsTagForResource(
            client,
            item.OptionGroupArn,
          )
          customItem.Tags = tags
          results = [...results, item]
        }
      }
      if (Marker) {
        return await this.getAwsRdsOptionGroup(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsTagForResource(
    client: RDSClient,
    resourceName: string,
  ): Promise<Tag[]> {
    const command = new ListTagsForResourceCommand({
      ResourceName: resourceName,
    })
    try {
      const { TagList } = await client.send(command)
      return TagList
    } catch (e) {
      this.logger.warn(
        `Get tag for aws RDS DB Option Group name ${resourceName} => faild: `,
        e,
      )
    }
    return []
  }
}
