import { CloudProvider } from '@prisma/client'
import { Image as IImage } from 'tencentcloud-sdk-nodejs/src/services/cvm/v20170312/cvm_models'

import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '@common/constants/resource-status.constant'
import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceDataDisplayInterface } from '@common/interfaces/resource-data.interface'

export default function TccCeImageDisplayTransform(
  image: IImage,
): ResourceDataDisplayInterface {
  return {
    name: image.ImageName,
    cloudId: image.ImageId,
    os: image.OsName,
    description: image.ImageDescription,
    diskSize: image.ImageSize.toString(),
    resourceState:
      (image.ImageState &&
        ResourceStateMapper.IMAGE.TCC[image.ImageState.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    resourceCreatedTime: new Date(
      image[ResourceFieldMapper[CloudProvider.TCC].CREATED_AT],
    ),
  }
}
