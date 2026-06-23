import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common'
import {
  ResolverRule,
  Route53ResolverClient,
  ListResolverRulesCommand,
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
import { GetRoute53ResolverRuleDto } from './dto/get-route53-resolver-rule.dto'
import { JobStatus } from '@generated/prisma-nestjs-graphql/prisma/job-status.enum'

@Injectable()
export class AwsRoute53ResolverRuleService
  implements CloudApiMethodsInterface<ResolverRule>
{
  private logger = new Logger(AwsRoute53ResolverRuleService.name)
  constructor(private readonly securityService: SecurityService) {}
  async fetchAll(
    integration: Integration,
  ): Promise<CloudDataResponseInterface<ResolverRule>> {
    const { id, orgId, credentials, name } = integration

    this.logger.log(
      `[${orgId}] Start synchronizing the integration ID => ${id}`,
    )

    let ResolverRules = []
    const listRegionSyncSuccess = []
    const errorMessages = []
    let syncStatus = JobStatus.SUCCESS
    try {
      const region = AwsRegions[0]
      try {
        const resolverRules = await this.getAwsRoute53ResolverRulesByRegion(
          credentials as CipherData,
          region,
        )

        listRegionSyncSuccess.push(region)
        ResolverRules = [...ResolverRules, ...resolverRules]
      } catch (e) {
        errorMessages.push({
          [region]: e.message,
        })
        this.logger.warn(
          `[${orgId}] Failed to sync orgId Resolver Rule  ${orgId}: ${e.message}`,
        )
      }
      this.logger.log(
        `[${orgId}] Total Current Route53 Resolver Rule => ${ResolverRules.length}`,
      )
    } catch (e) {
      this.logger.error(
        `${ErrorMessage.AWS_FAIL_TO_SYNC_ROUTE53_RESOLVER_RULE} integrationId ${id}: ${e.message}`,
      )
    }

    if (listRegionSyncSuccess.length === 0 && errorMessages.length > 0) {
      syncStatus = JobStatus.ERROR
      this.logger.error(
        `Failed to sync Route53 Resolver Rule orgId ${orgId} - id ${id} - ${name}: error ${JSON.stringify(
          errorMessages,
        )}`,
      )
    }

    return {
      cloudData: ResolverRules,
      regions: listRegionSyncSuccess,
      syncStatus,
    }
  }

  private async getAwsRoute53ResolverRulesByRegion(
    credentials: CipherData,
    region: string,
  ): Promise<ResolverRule[]> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const client = new Route53ResolverClient({
      region,
      credentials: decryptedCredentials,
    })
    return await this.getAwsRoute53ResolverRules(client, [])
  }

  private async getAwsRoute53ResolverRules(
    client: Route53ResolverClient,
    results: ResolverRule[],
    nextToken?: string,
  ): Promise<ResolverRule[]> {
    const dto = new GetRoute53ResolverRuleDto(nextToken)
    const command = new ListResolverRulesCommand(dto.toAwsParams())
    try {
      const { ResolverRules, NextToken } = await client.send(command)

      if (!ArrayUtils.isEmpty(ResolverRules)) {
        for (const resolverRule of ResolverRules) {
          const listTagCommand = new ListTagsForResourceCommand({
            ResourceArn: resolverRule.Arn,
          })
          let rs
          try {
            rs = await client.send(listTagCommand)
          } catch (error) {
            this.logger.warn('Get Aws Rds DB Subnet Group Tag failed ', error)
          }
          const resolverRuleWithTag = resolverRule as any
          resolverRuleWithTag.Tags = rs?.Tags || []

          results = [...results, resolverRule]
        }
      }
      if (NextToken) {
        return await this.getAwsRoute53ResolverRules(client, results, NextToken)
      }
      return results
    } catch (e) {
      throw new InternalServerErrorException(e)
    }
  }
}
