import { GetDBInstanceDto } from './dto/get-db-instance.dto'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { AwsRegions } from '@common/constants/region.constant'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  DBInstance,
  DescribeDBInstancesCommand,
  RDSClient,
} from '@aws-sdk/client-rds'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { ArrayUtils } from '@utils'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRdsInstanceService
  implements CloudApiMethodsInterface<DBInstance>
{
  private logger = new Logger(AwsRdsInstanceService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBInstance>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let DbInstances = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const rdsInstances = await this.getAwsRdsInstancesByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          DbInstances = [...DbInstances, ...rdsInstances]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS Db Instance => ${DbInstances.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_INSTANCE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS Db Instance orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: DbInstances,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsInstancesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBInstance[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsInstances(client, [])
  }

  private async getAwsRdsInstances(
    client: RDSClient,
    results: DBInstance[],
    marker?: string,
  ): Promise<DBInstance[]> {
    const dto = new GetDBInstanceDto('', marker)
    const command = new DescribeDBInstancesCommand(dto.toAwsParams())
    try {
      const { DBInstances, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBInstances)) {
        DBInstances.forEach((dbInstance) => {
          results = [...results, dbInstance]
        })
      }
      if (Marker) {
        return await this.getAwsRdsInstances(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
