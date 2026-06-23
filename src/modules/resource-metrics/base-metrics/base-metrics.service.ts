import moment from 'moment'
import { BadRequestException, Injectable } from '@nestjs/common'
import { SyncPerformanceMetricsOptionsDto } from '@modules/resource-metrics/dto/sync-peformance-metrics-options.dto'
import { SecurityService } from '../../security/security.service'

export enum PERIOD_ENUM {
  HOURLY = 3600,
  DAILY = 86400,
  WEEKLY = 604800,
  MONTHLY = 2592000,
}

@Injectable()
export class BaseMetricsService {
  constructor(protected readonly securityService: SecurityService) {}
  protected buildParamsGetMetricStatisticsCommandInput(
    options: SyncPerformanceMetricsOptionsDto,
  ): [moment.Moment, moment.Moment, number] {
    const { startDate, endDate, granularity } = options
    // check validate date: startDate < endDate
    if (startDate && endDate) {
      if (startDate >= endDate) {
        throw new BadRequestException('Start date must be less than end date')
      }
    }

    let period
    try {
      period = PERIOD_ENUM[granularity.toUpperCase()]
    } catch (e) {
      period = PERIOD_ENUM.HOURLY
    }
    const end = endDate
      ? moment.utc(endDate).startOf('hour')
      : moment.utc().startOf('hour')
    const _end = end.clone()
    const amount = 25 // 25 hours
    const start = startDate
      ? moment.utc(startDate).startOf('hour')
      : _end.subtract(amount, 'hour')
    return [start, end, period]
  }
}
