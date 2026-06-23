import { AwsRegions } from '../../../../../common/constants/region.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '../../../../../common/constants/error-message.constant'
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
  DBCluster,
  RDSClient,
  DescribeDBClustersCommand,
} from '@aws-sdk/client-rds'
import { ArrayUtils } from '@utils'
import { GetDBClusterDto } from './dto/get-db-cluster.dto'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'
@Injectable()
export class AwsRdsClusterService
  implements CloudApiMethodsInterface<DBCluster>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AwsRdsClusterService.name)
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<DBCluster>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let DbClusters = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const loadBalancers = await this.getAwsRdsClustersByRegion(
            credentials as CipherData,
            region,
          )

          listRegionSyncSuccess.push(region)
          DbClusters = [...DbClusters, ...loadBalancers]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current RDS DB Cluster => ${DbClusters.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_RDS_DB_CLUSTER} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync RDS DB Cluster orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: DbClusters,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRdsClustersByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<DBCluster[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new RDSClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRdsClusters(client, [])
  }

  private async getAwsRdsClusters(
    client: RDSClient,
    results: DBCluster[],
    marker?: string,
  ): Promise<DBCluster[]> {
    const dto = new GetDBClusterDto(marker)
    const command = new DescribeDBClustersCommand(dto.toAwsParams())
    try {
      const { DBClusters, Marker } = await client.send(command)

      if (!ArrayUtils.isEmpty(DBClusters)) {
        DBClusters.forEach((dbCluster) => {
          results = [...results, dbCluster]
        })
      }
      if (Marker) {
        return await this.getAwsRdsClusters(client, results, Marker)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
