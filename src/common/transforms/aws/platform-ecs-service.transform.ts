import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { Service } from '@aws-sdk/client-ecs'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'

export default function AwsPlatformEcsServiceTransform(
  ecsCluster: Service,
): ResourceDataInterface {
  const { serviceArn, serviceName, status } = ecsCluster
  const regionId = ArnUtils.parse(serviceArn)?.region

  return {
    cloudId: serviceArn,
    name: serviceName,
    variant: ecsCluster,
    resourceState:
      (status &&
        ResourceStateMapper.ECS_SERVICE.AWS[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
