import { registerEnumType } from '@nestjs/graphql'

export enum TrendChartTypeEnum {
  HOURLY = 'HOURLY',
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
}

registerEnumType(TrendChartTypeEnum, {
  name: 'TrendChartTypeEnum',
  description: undefined,
})
