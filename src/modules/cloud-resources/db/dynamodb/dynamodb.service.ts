import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@generated/prisma-nestjs-graphql/integration/integration.model'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import { AwsDynamoDBTableService } from './aws/aws.service'
import AwsDbDynamoDBTableTransform from '@common/transforms/aws/db-dynamodb-table.transform'

@Injectable()
export class DynamodbService implements CloudResourceInterface {
  private logger = new Logger(DynamodbService.name)
  constructor(
    private readonly awsDynamoDBTableService: AwsDynamoDBTableService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const dynamoDBTables = await this.awsDynamoDBTableService.fetchAll(
          integration,
        )
        const awsTransformDynamoDBTables = dynamoDBTables?.cloudData?.map(
          (dynamoDBTable) => ({
            jobInfoId,
            ...AwsDbDynamoDBTableTransform(dynamoDBTable),
          }),
        )

        return {
          cloudData: awsTransformDynamoDBTables,
          regions: dynamoDBTables.regions,
          syncStatus: dynamoDBTables.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
