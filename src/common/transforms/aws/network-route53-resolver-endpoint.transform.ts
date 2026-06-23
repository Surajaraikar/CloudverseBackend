import { ResourceDataState } from '@prisma/client'
import { ResolverEndpoint } from '@aws-sdk/client-route53resolver'
import * as ArnUtils from '@aws-sdk/util-arn-parser'

import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsNetworkRoute53ResolverEndpointTransform(
  resolverEndpoint: ResolverEndpoint,
): ResourceDataInterface {
  const { Id, CreationTime, Name, Status, Arn } = resolverEndpoint

  const regionId = ArnUtils.parse(Arn)?.region
  return {
    cloudId: Id,
    name:
      (resolverEndpoint as any)?.Tags?.find((i) => i.Key === 'Name')?.Value ||
      Name,
    variant: resolverEndpoint,
    resourceCreatedTime: new Date(CreationTime),
    resourceState:
      (Status &&
        ResourceStateMapper.ROUTE53_RESOLVER_ENDPOINT.AWS[
          Status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
