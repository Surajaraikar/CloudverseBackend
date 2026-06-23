import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider, Integration } from '@prisma/client'

import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AwsRoute53ResolverRuleService } from './aws/aws.service'
import AwsNetworkRoute53ResolverRuleTransform from '@common/transforms/aws/network-route53-resolver-rule.transform'

@Injectable()
export class ResolverRuleService implements CloudResourceInterface {
  private logger = new Logger(ResolverRuleService.name)
  constructor(
    private readonly awsRoute53ResolverRuleService: AwsRoute53ResolverRuleService,
  ) {}
  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const resolverRules = await this.awsRoute53ResolverRuleService.fetchAll(
          integration,
        )

        const awsTransformResolverRules = resolverRules?.cloudData.map(
          (resolverRule) => ({
            ...AwsNetworkRoute53ResolverRuleTransform(resolverRule),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformResolverRules,
          regions: resolverRules.regions,
          syncStatus: resolverRules.syncStatus,
        }
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
