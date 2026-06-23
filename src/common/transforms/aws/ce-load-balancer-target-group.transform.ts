import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeLoadBalancerTargetGroupTransform(
  targetGroup: any,
): ResourceDataInterface {
  const { TargetGroupName } = targetGroup
  return {
    cloudId: TargetGroupName,
    name: TargetGroupName,
    variant: targetGroup,
    regionId: targetGroup.regionId,
    resourceState: ResourceDataState.UNKNOWN,
  }
}
