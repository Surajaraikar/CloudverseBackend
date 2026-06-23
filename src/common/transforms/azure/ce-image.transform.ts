import { Image } from '@azure/arm-compute'
import { CloudProvider } from '@prisma/client'
import {
  ResourceFieldMapper,
  ResourceStateMapper,
} from '../../../common/constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AzureCeImageTransform(
  image: Image,
): ResourceDataInterface {
  const { id, name, location } = image

  return {
    cloudId: id as string,
    variant: image,
    name: name,
    regionId: location,
    resourceState:
      ResourceStateMapper.IMAGE.AZURE[
        image[
          ResourceFieldMapper[CloudProvider.AZURE].STATUS
        ].toLocaleUpperCase()
      ],
  }
}
