import { ContainerNamespace } from '@prisma/client'
import { StringUtils } from '../../../utils'
import { DataFilterType } from '../../types/data-filter'

export default function ContainerNamespaceStateDataFilterTransform(
  data: ContainerNamespace[],
): DataFilterType[] {
  return data.map((i) => ({
    label: StringUtils.capitalize(i.resourceState),
    value: i.resourceState,
  }))
}
