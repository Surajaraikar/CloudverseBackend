import { ResourceData } from '@prisma/client'
import { DataFilterType } from './../../types/data-filter.d'

export default function AssetFilterTransform(
  data: ResourceData[],
): DataFilterType[] {
  return data.map((item) => ({
    label: item.name || item.cloudId,
    value: item.id,
  }))
}
