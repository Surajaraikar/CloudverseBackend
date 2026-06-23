import { ResourceData } from '@prisma/client'
import { DataFilterType } from '../../types/data-filter'

export default function AzDataFilterTransform(
  data: ResourceData[],
): DataFilterType[] {
  return data
    .filter((i) => i.zoneId)
    .map((i) => ({ label: i.zoneId, value: i.zoneId }))
}
