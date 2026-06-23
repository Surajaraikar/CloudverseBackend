import { registerEnumType } from '@nestjs/graphql'

export enum ReportFrequencyTimingOrderEnum {
  FIRST = 1,
  SECOND = 2,
  THIRD = 3,
  FOURTH = 4,
  LAST = -1,
}

registerEnumType(ReportFrequencyTimingOrderEnum, {
  name: 'ReportFrequencyTimingOrderEnum',
  description: 'Report Frequency Timing Order',
})
