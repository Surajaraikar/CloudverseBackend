import { ResourceData } from '@prisma/client'
import { StringUtils } from '../../../utils'
import { DataFilterType } from '../../types/data-filter'

export default function ContainerClusterStateDataFilterTransform(
  data: ResourceData[],
): DataFilterType[] {
  return data.map((i) => ({
    label: StringUtils.capitalize(i.resourceState),
    value: i.resourceState,
  }))
}
