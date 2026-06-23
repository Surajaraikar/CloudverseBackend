import { ContainerNode } from '@prisma/client'
import { DataFilterType } from '../../types/data-filter'

export default function ContainerNodeInstanceTypeDataFilterTransform(
  data: ContainerNode[],
): DataFilterType[] {
  return data.map((i) => ({
    label: i.instanceType,
    value: i.instanceType,
  }))
}
