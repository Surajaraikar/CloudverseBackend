import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  APIGatewayClient,
  GetRestApisCommand,
  RestApi,
} from '@aws-sdk/client-api-gateway'
import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

export type ApiGatewayRestApi = RestApi & {
  region?: string
}

@Injectable()
export class AwsApiGatewayRestApiService
  implements CloudApiMethodsInterface<ApiGatewayRestApi>
{
  private logger = new Logger(AwsApiGatewayRestApiService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ApiGatewayRestApi>> {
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
          let listItemRegion = await this.getAwsResourceByRegion(
            credentials as CipherData,
            region,
          )
          listItemRegion = listItemRegion.map((item) => {
            item.region = region
            return item
          })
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
          `[${orgId}] Total Current API gateway rest api => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_API_GATEWAY_REST_API} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync API gateway rest api orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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
  ): Promise<ApiGatewayRestApi[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new APIGatewayClient({
      region,
      credentials: decryptedCredentials,
    })

    return await this.getAwsApiGatewayRestApi(client, [])
  }

  private async getAwsApiGatewayRestApi(
    client: APIGatewayClient,
    results: ApiGatewayRestApi[],
    position?: string,
  ): Promise<ApiGatewayRestApi[]> {
    const command = new GetRestApisCommand({ position, limit: 500 })
    try {
      const { items, position } = await client.send(command)
      results = [...results, ...items]
      if (items.length && position) {
        const nextPosition = position + 1
        return await this.getAwsApiGatewayRestApi(
          client,
          results,
          nextPosition.toString(),
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
