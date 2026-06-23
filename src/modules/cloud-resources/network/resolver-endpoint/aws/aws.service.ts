import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  ResolverRule,
  Route53ResolverClient,
  ListResolverEndpointsCommand,
  ListTagsForResourceCommand,
} from '@aws-sdk/client-route53resolver'
import { Integration } from '@prisma/client'

import { AwsRegions } from '@common/constants/region.constant'
import { CipherData } from '@common/types/cipher-credentials'
import { ArrayUtils } from '@utils'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { SecurityService } from '@modules/security/security.service'
import {
  CloudApiMethodsInterface,
  CloudDataResponseInterface,
} from '@common/interfaces/cloud-api-methods.interface'
import { GetRoute53ResolverEndpointDto } from './dto/get-route53-resolver-endpoint'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRoute53ResolverEndpointService
  implements CloudApiMethodsInterface<ResolverRule>
{
  private logger = new Logger(AwsRoute53ResolverEndpointService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ResolverRule>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let ResolverEndpoints = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      for (const region of AwsRegions) {
        this.logger.log(`[${orgId}] Region ID => ${region}`)
        try {
          const resolverEndpoints =
            await this.getAwsRoute53ResolverEndpointsByRegion(
              credentials as CipherData,
              region,
            )

          listRegionSyncSuccess.push(region)
          ResolverEndpoints = [...ResolverEndpoints, ...resolverEndpoints]
        } catch (e) {
          errorMessages.push({
            [region]: e.message,
          })
          this.logger.warn(
            `[${orgId}] Failed to sync region ID ${orgId}: ${region}: ${e.message}`,
          )
        }
        this.logger.log(
          `[${orgId}] Total Current Resolver Endpoint => ${ResolverEndpoints.length}`,
        )
      }
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ROUTE53_RESOLVER_ENDPOINT} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Resolver Endpoints orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: ResolverEndpoints,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRoute53ResolverEndpointsByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<ResolverRule[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new Route53ResolverClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRoute53ResolverEndpoints(client, [])
  }

  private async getAwsRoute53ResolverEndpoints(
    client: Route53ResolverClient,
    results: ResolverRule[],
    nextToken?: string,
  ): Promise<ResolverRule[]> {
    const dto = new GetRoute53ResolverEndpointDto(nextToken)
    const command = new ListResolverEndpointsCommand(dto.toAwsParams())
    try {
      const { ResolverEndpoints, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(ResolverEndpoints)) {
        for (const resolverEndpoint of ResolverEndpoints) {
          const listTagCommand = new ListTagsForResourceCommand({
            ResourceArn: resolverEndpoint.Arn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn(
              'Get Aws Route53 Resolver Endpoint Tag failed ',
              error,
            )
          }
          const resolverEndpointWithTag = resolverEndpoint as any
          resolverEndpointWithTag.Tags = rs?.Tags || []

          results = [...results, resolverEndpointWithTag]
        }
      }
      if (NextToken) {
        return await this.getAwsRoute53ResolverEndpoints(
          client,
          results,
          NextToken,
        )
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
