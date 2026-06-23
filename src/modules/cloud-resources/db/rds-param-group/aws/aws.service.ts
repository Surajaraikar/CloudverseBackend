import { AwsRegions } from '@common/constants/region.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DBParameterGroup,
  RDSClient,
  DescribeDBParameterGroupsCommand,
  ListTagsForResourceCommand,
  Tag,
} from '@aws-sdk/client-rds'
import { ArrayUtils } from '@utils'
import { GetDBParamGroupDto } from './dto/get-db-param-group.dto'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
@Injectable()
export class AwsRdsParamGroupService
  implements CloudApiMethodsInterface<DBParameterGroup>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AwsRdsParamGroupService.name)
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBParameterGroup>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let paramGroups = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          let paramGroup = await this.getAwsRdsParamGroupByRegion(
            credentials as CipherData,
            region,
          )

          paramGroup = paramGroup.map((item: any) => {
            item.regionId = region
            return item
          })
          listRegionSyncSuccess.push(region)
          paramGroups = [...paramGroups, ...paramGroup]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS DB Param Group => ${paramGroups.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_PARAM_GROUP} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS DB Param Group orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: paramGroups,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsParamGroupByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBParameterGroup[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsParamGroup(client, [])
  }

  private async getAwsRdsParamGroup(
    client: RDSClient,
    results: DBParameterGroup[],
    marker?: string,
  ): Promise<DBParameterGroup[]> {
    const dto = new GetDBParamGroupDto(marker)
    const command = new DescribeDBParameterGroupsCommand(dto.toAwsParams())
    try {
      const { DBParameterGroups, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBParameterGroups)) {
        for (const item of DBParameterGroups) {
          const customItem = item as unknown as any
          const tags = await this.getAwsTagForResource(
            client,
            item.DBParameterGroupArn,
          )
          customItem.Tags = tags
          results = [...results, item]
        }
      }
      if (Marker) {
        return await this.getAwsRdsParamGroup(client, results, Marker)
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
        `Get tag for aws RDS DB Parameter Group name ${resourceName} => faild: `,
        e,
      )
    }
    return []
  }
}
