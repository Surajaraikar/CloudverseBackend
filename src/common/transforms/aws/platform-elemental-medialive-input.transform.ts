import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaLiveInputInterface } from '@modules/cloud-resources/platform/elemental-medialive-input/aws/aws.elemental-medialive-input.service'

export default function AwsPlatformElementalMediaLiveInputTransform(
  input: AwsPlatformElementalMediaLiveInputInterface,
): ResourceDataInterface {
  const { Id, Arn, Name, State } = input
  const regionId = ArnUtils.parse(Arn)?.region

  return {
    cloudId: Id,
    name: Name,
    variant: input,
    regionId,
    resourceState: State
      ? ResourceStateMapper.ELEMENTAL_MEDIALIVE_INPUT.AWS[State.toUpperCase()]
      : ResourceDataState.UNKNOWN,
  }
}
