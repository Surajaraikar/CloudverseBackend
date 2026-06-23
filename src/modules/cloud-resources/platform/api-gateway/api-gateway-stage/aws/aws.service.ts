import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  APIGatewayClient,
  GetRestApisCommand,
  GetStagesCommand,
  RestApi,
  Stage,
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

export type ApiGatewayStage = Stage & {
  region?: string
}

@Injectable()
export class AwsApiGatewayStageService
  implements CloudApiMethodsInterface<ApiGatewayStage>
{
  private logger = new Logger(AwsApiGatewayStageService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ApiGatewayStage>> {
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
          `[${orgId}] Total Current API gateway stage => ${listItem.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_API_GATEWAY_STAGE} ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync API gateway stage orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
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
  ): Promise<ApiGatewayStage[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new APIGatewayClient({
      region,
      credentials: decryptedCredentials,
    })

    const restApis = await this.getAwsApiGatewayRestApi(client, [])
    let data = []
    for (const restApi of restApis) {
      const restApiId = restApi.id
      const stages = await this.getAwsApiGatewayStage(client, [], restApiId)
      data = [...data, ...stages]
    }

    return data
  }

  private async getAwsApiGatewayRestApi(
    client: APIGatewayClient,
    results: RestApi[],
    position?: string,
  ): Promise<RestApi[]> {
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

  private async getAwsApiGatewayStage(
    client: APIGatewayClient,
    results: ApiGatewayStage[],
    restApiId: string,
  ): Promise<ApiGatewayStage[]> {
    const command = new GetStagesCommand({ restApiId })
    try {
      const { item } = await client.send(command)
      results = [...results, ...item]
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
