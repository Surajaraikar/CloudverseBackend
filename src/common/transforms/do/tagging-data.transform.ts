import { ResourceDataInterface } from '../../interfaces/resource-data.interface'
import { DoResourceInterface } from '../../interfaces/do/do-resource.interface'
import { DoResourceTypeEnum } from '../../enums/do-resource-type.enum'
import { ResourceTypeEnum } from '../../enums/resource-types.enum'
export default function DoTaggingDataTransform(
  resourceType: ResourceTypeEnum,
  resources: ResourceDataInterface[],
): DoResourceInterface[] {
  const tagsData =
    resources.map((resource) => {
      return {
        resource_id: resource.cloudId,
        resource_type: getTagResourceType(resourceType),
      }
    }) || []

  return tagsData
}

const getTagResourceType = (resourceType: ResourceTypeEnum) => {
  switch (resourceType) {
    case ResourceTypeEnum.CE_INSTANCE:
      return DoResourceTypeEnum.DROPLET

    case ResourceTypeEnum.CE_VOLUME:
      return DoResourceTypeEnum.VOLUME

    default:
      break
  }
}
