import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { Cluster } from '@aws-sdk/client-ecs'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'

export default function AwsPlatformEcsClusterTransform(
  ecsCluster: Cluster,
): ResourceDataInterface {
  const { clusterArn, clusterName, status } = ecsCluster
  const regionId = ArnUtils.parse(clusterArn)?.region

  return {
    cloudId: clusterArn,
    name: clusterName,
    variant: ecsCluster,
    resourceState:
      (status &&
        ResourceStateMapper.ECS_CLUSTER.AWS[status.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId,
  }
}
