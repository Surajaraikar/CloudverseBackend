import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaLiveChannelInterface } from '@modules/cloud-resources/platform/elemental-medialive-channel/aws/aws.elemental-medialive-channel.service'

export default function AwsPlatformElementalMediaLiveChannelTransform(
  channel: AwsPlatformElementalMediaLiveChannelInterface,
): ResourceDataInterface {
  const { Id, Arn, Name, State } = channel
  const regionId = ArnUtils.parse(Arn)?.region

  return {
    cloudId: Id,
    name: Name,
    variant: channel,
    regionId,
    resourceState: State
      ? ResourceStateMapper.ELEMENTAL_MEDIALIVE_CHANNEL.AWS[State.toUpperCase()]
      : ResourceDataState.UNKNOWN,
  }
}
