import { Injectable } from '@nestjs/common'
import moment from 'moment'

@Injectable()
export class ProductMappingUtils {
  getCurrentPeriodByFrequency(frequency: string) {
    return this.getPeriodByFrequency(frequency)
  }

  getLastPeriodByFrequency(frequency: string) {
    return this.getPeriodByFrequency(frequency, -1)
  }

  getPeriodByFrequency(frequency: string, delta: number = 0) {
    let start: Date
    let end: Date
    switch (frequency) {
      case 'DAILY':
        start = moment().utc().add(delta, 'day').startOf('day').toDate()
        end = moment().utc().add(delta, 'day').endOf('day').toDate()
        break
      case 'MONTHLY':
        start = moment().utc().add(delta, 'month').startOf('month').toDate()
        end = moment().utc().add(delta, 'month').endOf('month').toDate()
        break
      case 'QUARTERLY':
        start = moment().utc().add(delta, 'quarter').startOf('quarter').toDate()
        end = moment().utc().add(delta, 'quarter').endOf('quarter').toDate()
        break
      case 'YEARLY':
        start = moment().utc().add(delta, 'year').startOf('year').toDate()
        end = moment().utc().add(delta, 'year').endOf('year').toDate()
        break
    }

    return {
      from: start,
      to: end,
    }
  }
}
