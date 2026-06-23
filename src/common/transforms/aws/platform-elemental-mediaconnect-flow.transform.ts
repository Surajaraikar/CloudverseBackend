import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaConnectFlowInterface } from '@modules/cloud-resources/platform/elemental-mediaconnect-flow/aws/aws.elemental-mediaconnect-flow.service'

export default function AwsPlatformElementalMediaConnectFlowTransform(
  flow: AwsPlatformElementalMediaConnectFlowInterface,
): ResourceDataInterface {
  const { FlowArn, Name, Status, AvailabilityZone } = flow
  const regionId = ArnUtils.parse(FlowArn)?.region
  return {
    cloudId: FlowArn,
    name: Name,
    variant: flow,
    zoneId: AvailabilityZone,
    regionId,
    resourceState: Status
      ? ResourceStateMapper.ELEMENTAL_MEDIACONNECT_FLOW.AWS[
          Status.toUpperCase()
        ]
      : ResourceDataState.UNKNOWN,
  }
}
