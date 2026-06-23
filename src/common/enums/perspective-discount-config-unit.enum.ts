import { registerEnumType } from '@nestjs/graphql'

export enum PerspectiveDiscountConfigUnit {
  AMOUNT = 'AMOUNT',
  PERCENT = 'PERCENT',
}

registerEnumType(PerspectiveDiscountConfigUnit, {
  name: 'PerspectiveDiscountConfigUnit',
})
