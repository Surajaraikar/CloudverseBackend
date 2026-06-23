import { ResourceTypeEnum } from '@common/enums/resource-types.enum'

export namespace ContainerNodeUtils {
  export function getPricingModelByNodeType(type: string) {
    switch (type) {
      case ResourceTypeEnum.CE_INSTANCE:
        return 'OnDemand'
      case ResourceTypeEnum.CE_SPOT_INSTANCE:
        return 'Spot'
      case ResourceTypeEnum.CE_RESERVED_INSTANCE:
        return 'Reserved'
    }
  }
}
