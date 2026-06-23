import { ResourceDataState } from '@generated/prisma-nestjs-graphql/prisma/resource-data-state.enum'
import { ResourceStateMapper } from '../../constants/resource-status.constant'
import { ResourceDataInterface } from '../../interfaces/resource-data.interface'

export default function AwsCeImageTransform(image: any): ResourceDataInterface {
  const { ImageId, State, CreationDate, Name, Tags } = image
  return {
    cloudId: ImageId,
    name: Name || Tags?.find((i) => i.Key === 'Name')?.Value,
    variant: image,
    resourceCreatedTime: new Date(CreationDate),
    resourceState:
      (State && ResourceStateMapper.IMAGE.AWS[State.toLocaleUpperCase()]) ||
      ResourceDataState.UNKNOWN,
    regionId: image?.regionId,
  }
}
