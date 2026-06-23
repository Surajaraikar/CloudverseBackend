import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { TaskDefinition } from '@aws-sdk/client-ecs'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'

export default function AwsPlatformEcsTaskDefinitionTransform(
  ecsTaskDefinition: TaskDefinition,
): ResourceDataInterface {
  const { taskDefinitionArn, status, family, revision } = ecsTaskDefinition
  const regionId = ArnUtils.parse(taskDefinitionArn)?.region

  return {
    cloudId: taskDefinitionArn,
    name: `${family}:${revision}`,
    variant: ecsTaskDefinition,
    resourceState:
      (status &&
        ResourceStateMapper.ECS_TASK_DEFINITION.AWS[
          status.toLocaleUpperCase()
        ]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
