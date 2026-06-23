import * as ArnUtils from '@aws-sdk/util-arn-parser'
import { ResourceDataState } from '@prisma/client'
import { ResourceStateMapper } from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'
import { AwsPlatformElementalMediaStoreContainerInterface } from '@modules/cloud-resources/platform/elemental-mediastore-container/aws/aws.elemental-mediastore-container.service'

export default function AwsPlatformElementalMediaStoreContainerTransform(
  mediaStoreContainer: AwsPlatformElementalMediaStoreContainerInterface,
): ResourceDataInterface {
  const { ARN, Name, CreationTime, Status } = mediaStoreContainer
  const regionId = ArnUtils.parse(ARN)?.region

  return {
    cloudId: ARN,
    name: Name,
    variant: mediaStoreContainer,
    regionId,
    resourceCreatedTime: new Date(CreationTime),
    resourceState: Status
      ? ResourceStateMapper.ELEMENTAL_MEDIASTORE_CONTAINER.AWS[
          Status.toUpperCase()
        ]
      : ResourceDataState.UNKNOWN,
  }
}
