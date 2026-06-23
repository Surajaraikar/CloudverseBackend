import { registerEnumType } from '@nestjs/graphql'

export enum AllocatedUnit {
  AMOUNT = 'AMOUNT',
  PERCENT = 'PERCENT',
}

export enum CriteriaType {
  DEFAULT = 'DEFAULT',
  BY_COST_SHARE = 'BY_COST_SHARE',
  MANUAL = 'MANUAL',
}

registerEnumType(AllocatedUnit, {
  name: 'AllocatedUnitEnum',
})
registerEnumType(CriteriaType, {
  name: 'CriteriaTypeEnum',
})
