import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { LoadBalancer } from '@aws-sdk/client-elastic-load-balancing-v2'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeLoadBalancerTransform(
  loadBalancer: LoadBalancer,
): ResourceDataInterface {
  const {
    AvailabilityZones,
    CreatedTime,
    LoadBalancerName,
    LoadBalancerArn,
    State: { Code },
  } = loadBalancer
  const resource = ArnUtils.parse(LoadBalancerArn)?.resource
  const arrResource = resource?.split('/')
  arrResource.shift()
  const cloudId = arrResource.join('/')
  return {
    cloudId: cloudId || LoadBalancerName,
    name: LoadBalancerName,
    variant: loadBalancer,
    resourceCreatedTime: CreatedTime,
    resourceState:
      (Code &&
        ResourceStateMapper.LOAD_BALANCER.AWS[Code.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    zoneId: AvailabilityZones[0]?.ZoneName,
    regionId: AvailabilityZones[0]?.ZoneName?.slice(0, -1),
  }
}
