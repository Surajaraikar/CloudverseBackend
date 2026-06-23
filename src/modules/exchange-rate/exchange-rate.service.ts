import { Injectable, NotFoundException, Logger } from '@nestjs/common'
import { HttpUtils } from '../../utils'
import { BigQueryService } from '@modules/data-warehouse/providers/bigquery/bigquery.service'
import moment from 'moment'
import {
  ConversionRates,
  ExchangeRateRecord,
} from './interfaces/exchange-rate-api.interface'
import { isEmpty } from 'lodash'
import { DURATION } from '@common/constants/time.constant'
@Injectable()
export class ExchangeRateService {
  constructor(private readonly bigQueryService: BigQueryService) {}

  private readonly logger = new Logger(ExchangeRateService.name)

  async syncLatest() {
    try {
      const url = `${process.env.EXCHANGERATE_API_URL}/latest/USD`
      const today = moment.utc().startOf('day')
      const response = await HttpUtils.getJson(url, {}, {})
      const {
        conversion_rates: conversionRates,
      }: { conversion_rates: ConversionRates } = response

      const exchangeData: ExchangeRateRecord[] = Object.entries(
        conversionRates,
      ).map(([currencyCode, exchangeRate]) => {
        return {
          currency_code: currencyCode,
          exchange_rate: exchangeRate,
          date: today.toDate(),
          created_at: today.toDate(),
          updated_at: today.toDate(),
        }
      })

      if (isEmpty(exchangeData)) {
        throw new NotFoundException('SYNC_EXCHANGE_RATE_FAILED')
      }

      await this.bigQueryService.bulkInsertRows(exchangeData, {
        dataset: process.env.GOOGLE_EXCHANGE_RATE_DATASET,
        table: process.env.GOOGLE_EXCHANGE_RATE_TABLE,
      })
    } catch (error) {
      this.logger.error(
        `Failed to sync exchange rate for ${moment.utc().startOf('day')}: ${
          error.message
        }`,
        error.stack,
      )
    }
  }

  async syncSpecificDate(date: Date) {
    const syncDate = moment.utc(date).startOf('day')
    const formattedDate = syncDate.toDate()
    const url = `${
      process.env.EXCHANGERATE_API_URL
    }/history/USD/${syncDate.year()}/${syncDate.month() + 1}/${syncDate.date()}`
    try {
      const response = await HttpUtils.getJson(url, {}, {})
      const {
        conversion_rates: conversionRates,
      }: { conversion_rates: ConversionRates } = response

      const exchangeData: ExchangeRateRecord[] = Object.entries(
        conversionRates,
      ).map(([currencyCode, exchangeRate]) => ({
        currency_code: currencyCode,
        exchange_rate: exchangeRate,
        date: formattedDate,
        created_at: formattedDate,
        updated_at: formattedDate,
      }))
      if (isEmpty(exchangeData)) {
        throw new NotFoundException(`No exchange data for ${formattedDate}`)
      }

      await this.bigQueryService.bulkInsertRows(exchangeData, {
        dataset: process.env.GOOGLE_EXCHANGE_RATE_DATASET,
        table: process.env.GOOGLE_EXCHANGE_RATE_TABLE,
      })

      this.logger.log(`Synced exchange rates for ${formattedDate}`)
    } catch (error) {
      this.logger.error(
        `Failed to sync exchange rate for ${formattedDate}: ${error.message}`,
        error.stack,
      )
    }
  }

  async syncDateRange(start: Date, end: Date) {
    const startDate = moment.utc(start).startOf('day')
    const endDate = moment.utc(end).startOf('day')
    const cursor = startDate.clone()
    while (cursor.isSameOrBefore(endDate)) {
      try {
        await this.syncSpecificDate(cursor.clone().toDate())
      } catch (error) {
        this.logger.error(
          `Failed to sync ${cursor.format('YYYY-MM-DD')}: ${error.message}`,
          error.stack,
        )
      }
      cursor.add(DURATION._1_DAY_S, 'day')
    }
  }
}
