import { Channel } from '@aws-sdk/client-mediapackage'
import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function AwsMediapackageChannelTransform(
  channel: Channel,
): ResourceDataInterface {
  const { CreatedAt, Id, Arn, Tags } = channel
  const regionId = ArnUtils.parse(Arn)?.region
  let name = Id
  Object.keys(Tags).forEach((i) => {
    if (i === 'Name') {
      name = Tags[i]
    }
  })

  return {
    cloudId: Id,
    name,
    variant: channel,
    resourceCreatedTime: new Date(CreatedAt),
    regionId,
  }
}
