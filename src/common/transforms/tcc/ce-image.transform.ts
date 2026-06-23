import { CloudProvider } from '@prisma/client'
import { Image as IImage } from 'tencentcloud-sdk-nodejs/src/services/cvm/v20170312/cvm_models'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'

import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '@common/constants/resource-status.constant'
import { ResourceDataInterface } from '@common/interfaces/resource-data.interface'

export default function TccCeImageTransform(
  image: IImage,
): ResourceDataInterface {
  const { ImageId, ImageName, ImageState } = image

  return {
    cloudId: ImageId,
    name: ImageName,
    resourceState:
      (ImageState &&
        ResourceStateMapper.IMAGE.TCC[ImageState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(
      image[ResourceFieldMapper[CloudProvider.TCC].CREATED_AT],
    ),
    variant: image,
  }
}
