import { registerEnumType } from '@nestjs/graphql'

export enum CreditDiscountType {
  CREDIT = 'CREDIT',
  DISCOUNT = 'DISCOUNT',
  COMMITTED_USAGE_DISCOUNT_DOLLAR_BASE = 'COMMITTED_USAGE_DISCOUNT_DOLLAR_BASE',
  COMMITTED_USAGE_DISCOUNT = 'COMMITTED_USAGE_DISCOUNT',
  PROMOTION = 'PROMOTION',
}

registerEnumType(CreditDiscountType, {
  name: 'CreditDiscountType',
})

export const CreditDiscountTypeLabel = {
  [CreditDiscountType.CREDIT]: 'Credits',
  [CreditDiscountType.DISCOUNT]: 'Discount',
}
