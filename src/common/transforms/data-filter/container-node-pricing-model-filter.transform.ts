import { ContainerNode } from '@prisma/client'
import { ContainerNodeUtils } from '@modules/cloud-resources/container/utils/node.utils'
import { DataFilterType } from '../../types/data-filter'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

const ContainerNodeResourceTypeReverseMap: Record<
  | ResourceTypeEnum.CE_INSTANCE
  | ResourceTypeEnum.CE_SPOT_INSTANCE
  | ResourceTypeEnum.CE_RESERVED_INSTANCE,
  keyof typeof ResourceTypeEnum
> = {
  [ResourceTypeEnum.CE_INSTANCE]: 'CE_INSTANCE',
  [ResourceTypeEnum.CE_SPOT_INSTANCE]: 'CE_SPOT_INSTANCE',
  [ResourceTypeEnum.CE_RESERVED_INSTANCE]: 'CE_RESERVED_INSTANCE',
} as const

export default function ContainerNodePricingModelDataFilterTransform(
  data: Array<ContainerNode & { resourceType: { name: string } }>,
): DataFilterType[] {
  return data.map((i) => ({
    label: ContainerNodeUtils.getPricingModelByNodeType(i.resourceType.name),
    value: ContainerNodeResourceTypeReverseMap[i.resourceType.name],
  }))
}
