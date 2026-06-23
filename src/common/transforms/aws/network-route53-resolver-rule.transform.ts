import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResolverRule } from '@aws-sdk/client-route53resolver'
import * as ArnUtils from '@aws-sdk/util-arn-parser'

import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsNetworkRoute53ResolverRuleTransform(
  resolverRule: ResolverRule,
): ResourceDataInterface {
  const { Id, Name, Status, Arn } = resolverRule

  const regionId = ArnUtils.parse(Arn)?.region
  return {
    cloudId: Id,
    name:
      (resolverRule as any)?.Tags?.find((i) => i.Key === 'Name')?.Value || Name,
    variant: resolverRule,
    resourceState:
      (Status &&
        ResourceStateMapper.ROUTE53_RESOLVER_RULE.AWS[
          Status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
