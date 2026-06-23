import { Injectable, Logger } from '@nestjs/common'
import { RedisCacheService } from '../redis-cache/redis-cache.service'
import { HttpUtils, RedisCacheUtils } from '../../utils'
import { DURATION } from '@common/constants/time.constant'

const DEFAULT_CURRENCY = 'USD'
@Injectable()
export class CurrencyService {
  constructor(private readonly redisCacheService: RedisCacheService) {}
  private readonly logger = new Logger(CurrencyService.name)

  async convertToUSD(
    amout: number,
    fromCurrency = DEFAULT_CURRENCY,
  ): Promise<number> {
    let rate = 1
    const redisKey = `currency:${fromCurrency}:${DEFAULT_CURRENCY}`
    const cachedValue = await this.redisCacheService.get(redisKey)
    if (cachedValue) {
      rate = cachedValue
    } else {
      this.logger.debug(
        `UnCached key: ${redisKey}, fromCurrency: ${JSON.stringify(
          fromCurrency,
        )}, amout: ${JSON.stringify(amout)}`,
      )
      // Fetch new value
      try {
        const fetchCurrencyKey = RedisCacheUtils.buildKey(
          'FetchCurrency-ExchangeRate',
        )
        const isFetchedCurrency = await this.redisCacheService.get(
          fetchCurrencyKey,
        )
        if (!isFetchedCurrency) {
          // We just call the API every 12 hours
          // If there is any unsupported currency or wrong input, the currency rate will be 1
          const fetchCurrency = await HttpUtils.getJson(
            process.env.EXCHANGERATE_API_URL,
            {},
            { 'Accept-Encoding': 'gzip,deflate,compress' },
          )
          await this.redisCacheService.set(fetchCurrencyKey, true, {
            ttl: DURATION.ZERO, // unlimited
          })

          const { conversion_rates } = fetchCurrency
          await Promise.all(
            Object.keys(conversion_rates).map(async (currency) => {
              const redisKey = `currency:${currency}:${DEFAULT_CURRENCY}`
              if (currency === fromCurrency) {
                rate = 1 / conversion_rates[currency]
              }
              return this.redisCacheService.set(
                redisKey,
                1 / conversion_rates[currency],
                {
                  ttl: DURATION.ZERO, // unlimited
                },
              )
            }),
          )
        }
      } catch (error) {
        this.logger.warn(`Error while fetching currency: ${error}`)
      }
    }
    return rate * amout
  }

  async fetchExchangeCurrency() {
    const fetchCurrency = await HttpUtils.getJson(
      process.env.EXCHANGERATE_API_URL,
      {},
      { 'Accept-Encoding': 'gzip,deflate,compress' },
    )
    this.logger.log(`fetchCurrency: ${JSON.stringify(fetchCurrency)}`)
    const { conversion_rates } = fetchCurrency
    this.logger.log(`conversion_rates: ${JSON.stringify(conversion_rates)}`)
    try {
      await Promise.all(
        Object.keys(conversion_rates).map(async (currency) => {
          const redisKey = `currency:${currency}:${DEFAULT_CURRENCY}`
          return this.redisCacheService.set(
            redisKey,
            1 / conversion_rates[currency],
            {
              ttl: DURATION.ZERO,
            },
          )
        }),
      )
      this.logger.log('Update currency successfully!')
    } catch (e) {
      this.logger.error(`Failed to set cache: ${JSON.stringify(e)}`)
      throw e
    }
  }
}
