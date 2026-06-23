import { registerEnumType } from '@nestjs/graphql'

export enum ReportFrequencyEnum {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
}

registerEnumType(ReportFrequencyEnum, {
  name: 'ReportFrequency',
  description: 'Report frequency',
})
