import { registerEnumType } from '@nestjs/graphql'

export enum CreditDiscountConfigType {
  COST_SHARE = 'COST_SHARE',
  CUSTOM = 'CUSTOM',
}

registerEnumType(CreditDiscountConfigType, {
  name: 'CreditDiscountConfigType',
})
