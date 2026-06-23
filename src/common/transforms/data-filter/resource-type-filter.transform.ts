import { ResourceType } from '@prisma/client'
import { ResourceTypeEnum } from '../../enums/resource-types.enum'
import { DataFilterType } from '../../types/data-filter'

export default function ResourceTypeDataFilterTransform(
  data: ResourceType[],
): DataFilterType[] {
  return data
    .map((i) => ({
      label: i.label,
      value:
        Object.keys(ResourceTypeEnum)[
          Object.values(ResourceTypeEnum)
            .map((i) => i.toString())
            .indexOf(i.name)
        ],
    }))
    .filter((i) => i.value)
}
