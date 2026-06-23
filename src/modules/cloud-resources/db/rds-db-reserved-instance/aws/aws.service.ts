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
  ReservedDBInstance,
  RDSClient,
  DescribeReservedDBInstancesCommand,
  Tag,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-rds'
import { ArrayUtils } from '@utils'
import { GetDBReservedInstanceDto } from './dto/get-db-reserved-instance.dto'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
@Injectable()
export class AwsRdsDBReservedInstanceService
  implements CloudApiMethodsInterface<ReservedDBInstance>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AwsRdsDBReservedInstanceService.name)
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ReservedDBInstance>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let reservedInstances = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          let reservedInstance = await this.getAwsRdsReservedDBInstanceByRegion(
            credentials as CipherData,
            region,
          )

          reservedInstance = reservedInstance.map((item: any) => {
            item.regionId = region
            return item
          })

          listRegionSyncSuccess.push(region)
          reservedInstances = [...reservedInstances, ...reservedInstance]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS DB Reserved Instance=> ${reservedInstances.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_RESERVED_INSTANCE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS DB Reserved Instance orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: reservedInstances,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsReservedDBInstanceByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<ReservedDBInstance[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsReservedDBInstance(client, [])
  }

  private async getAwsRdsReservedDBInstance(
    client: RDSClient,
    results: ReservedDBInstance[],
    marker?: string,
  ): Promise<ReservedDBInstance[]> {
    const dto = new GetDBReservedInstanceDto(marker)
    const command = new DescribeReservedDBInstancesCommand(dto.toAwsParams())
    try {
      const { ReservedDBInstances, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(ReservedDBInstances)) {
        for (const item of ReservedDBInstances) {
          const customItem = item as unknown as any
          const tags = await this.getAwsTagForResource(
            client,
            item.ReservedDBInstanceArn,
          )
          customItem.Tags = tags
          results = [...results, item]
        }
      }
      if (Marker) {
        return await this.getAwsRdsReservedDBInstance(client, results, Marker)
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
        `Get tag for aws RDS DB Reserved Instance name ${resourceName} => faild: `,
        e,
      )
    }
    return []
  }
}
