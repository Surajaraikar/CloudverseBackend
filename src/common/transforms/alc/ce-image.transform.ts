import { DescribeImagesResponseBodyImagesImage } from '@alicloud/ecs20140526'
import { ResourceStateMapper } from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AlcCeImageTransform(
  image: DescribeImagesResponseBodyImagesImage,
): ResourceDataInterface {
  const { imageId, imageName, status, creationTime, regionId } = image
  return {
    cloudId: imageId,
    name: imageName,
    variant: image,
    regionId,
    resourceState: ResourceStateMapper.IMAGE.ALC[status.toLocaleUpperCase()],
    resourceCreatedTime: new Date(creationTime),
  }
}
