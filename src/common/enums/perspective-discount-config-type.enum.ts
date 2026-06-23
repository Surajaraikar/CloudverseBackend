import { registerEnumType } from '@nestjs/graphql'

export enum PerspectiveDiscountConfigType {
  COST_SHARE = 'COST_SHARE',
  BY_VALUE = 'BY_VALUE',
}

registerEnumType(PerspectiveDiscountConfigType, {
  name: 'PerspectiveDiscountConfigType',
})
