import { registerEnumType } from '@nestjs/graphql'

export enum StatisticalTypeEnum {
  ACCRUED_COST = 'ACCRUED_COST',
  ASSETS_COUNT = 'ASSETS_COUNT',
  RUNNING_ASSETS_COUNT = 'RUNNING_ASSETS_COUNT',
  POTENTIAL_SAVING = 'POTENTIAL_SAVING',
  RECOMMENDS_COUNT = 'RECOMMENDS_COUNT',
  DRILLDOWN_COUNT = 'DRILLDOWN_COUNT',
  POTENTIAL_SAVING_CUSTOM = 'POTENTIAL_SAVING_CUSTOM',
}

registerEnumType(StatisticalTypeEnum, {
  name: 'StatisticalTypeEnum',
  description: undefined,
})
