import { ErrorMessage } from '@common/constants/error-message.constant'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { ArrayUtils } from '@utils'
import {
  DescribeTableCommand,
  DynamoDBClient,
  ListTablesCommand,
  TableDescription,
} from '@aws-sdk/client-dynamodb'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { GetDynamoDBTableDto } from './dto/get-dynamodb-table.dto'
import { GetDynamoDBTableNameDto } from './dto/get-table-name.dto'
import { AwsRegions } from '@common/constants/region.constant'
import { SecurityService } from '../../../../security/security.service'
import { CipherData } from '../../../../../common/types/cipher-credentials'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsDynamoDBTableService
  implements CloudApiMethodsInterface<TableDescription>
{
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AwsDynamoDBTableService.name)

  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<TableDescription>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let dynamoDBTables = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const tableNames = await this.getAwsDynamoDBTableNamesByRegion(
            credentials as CipherData,
            region,
          )

          for (const tableName of tableNames) {
            const tableDescription: any =
              await this.getAwsDynamoDBTablesByRegion(
                credentials as CipherData,
                region,
                tableName,
              )

            tableDescription.regionId = region
            listRegionSyncSuccess.push(region)
            dynamoDBTables = [...dynamoDBTables, tableDescription]
          }
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current DynamoDB Table => ${dynamoDBTables.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_DYNAMODB_TABLE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync DynamoDB Table orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: dynamoDBTables,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsDynamoDBTableNamesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<string[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new DynamoDBClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.listDynamoDBTableNames(client, [])
  }

  private async listDynamoDBTableNames(
    client: DynamoDBClient,
    results: string[],
    exclusiveStartTableName?: string,
  ): Promise<string[]> {
    const dto = new GetDynamoDBTableNameDto(exclusiveStartTableName)
    const command = new ListTablesCommand(dto.toAwsParams())
    try {
      const { TableNames, LastEvaluatedTableName } = await client.send(command)

      if (!ArrayUtils.isEmpty(TableNames)) {
        results = [...results, ...TableNames]
      }
      if (LastEvaluatedTableName) {
        return await this.listDynamoDBTableNames(
          client,
          results,
          LastEvaluatedTableName,
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }

  private async getAwsDynamoDBTablesByRegion(
    credentials: CipherData,
    region: string,
    tableName: string,
  ): Promise<TableDescription> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)

    const client = new DynamoDBClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsDynamoDBTables(client, tableName)
  }

  private async getAwsDynamoDBTables(
    client: DynamoDBClient,
    tableName: string,
  ): Promise<TableDescription> {
    const dto = new GetDynamoDBTableDto(tableName)
    const command = new DescribeTableCommand(dto.toAwsParams())
    try {
      const { Table } = await client.send(command)

      return Table
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
