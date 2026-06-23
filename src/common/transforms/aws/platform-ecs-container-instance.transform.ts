import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { ContainerInstance } from '@aws-sdk/client-ecs'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'

export default function AwsPlatformEcsContainerInstanceTransform(
  ecsConstainerInstance: ContainerInstance,
): ResourceDataInterface {
  const { containerInstanceArn, status } = ecsConstainerInstance
  const regionId = ArnUtils.parse(containerInstanceArn)?.region

  return {
    cloudId: containerInstanceArn,
    name: containerInstanceArn,
    variant: ecsConstainerInstance,
    resourceState:
      (status &&
        ResourceStateMapper.ECS_CONTAINER_INSTANCE.AWS[
          status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
