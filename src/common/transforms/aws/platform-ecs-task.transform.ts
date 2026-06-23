import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { Task } from '@aws-sdk/client-ecs'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'

export default function AwsPlatformEcsTaskTransform(
  ecsTask: Task,
): ResourceDataInterface {
  const { taskArn, desiredStatus: status } = ecsTask
  const regionId = ArnUtils.parse(taskArn)?.region

  return {
    cloudId: taskArn,
    name: taskArn,
    variant: ecsTask,
    resourceState:
      (status &&
        ResourceStateMapper.ECS_TASK.AWS[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
