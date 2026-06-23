import { Injectable, Logger } from '@nestjs/common'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import { Integration } from '@prisma/client'
import { AzureUtils, TimerUtils } from '../../../../utils'
import moment from 'moment'
import { CipherData } from '@common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { CurrencyService } from '../../../currency/currency.service'
@Injectable()
export class AzureCostBillingApiService
  implements CloudApiMethodsInterface<any>
{
  constructor(
    private readonly securityService: SecurityService,
    private readonly currencyService: CurrencyService,
  ) {}
  private logger = new Logger(AzureCostBillingApiService.name)

  async fetchAll(integration: Integration): Promise<any[]> {
    if (integration.isSyncHistorical) {
      return await this.fetchHistoricalCost(integration)
    } else {
      return await this.fetchCostByCurrentDate(integration)
    }
  }

  async fetchHistoricalCost(integration: Integration): Promise<any[]> {
    const today = new Date()
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const { enrollmentNumber } = decryptedCredentials
    let fromDate = moment().subtract(3, 'month').toDate()
    if (enrollmentNumber) {
      fromDate = moment().subtract(2, 'month').toDate()
    }
    const query = this.buildQuery(fromDate, today)
    this.logger.log({
      describe: '_fetchHistoricalCost',
      query: query,
    })
    return this.fetchCostByQuery(integration, query)
  }

  async fetchCostByCurrentDate(integration: Integration): Promise<any[]> {
    const today = new Date()
    const fromDate = moment().subtract(2, 'day').toDate()
    const query = this.buildQuery(fromDate, today)
    this.logger.log({
      describe: '_fetchCostByCurrentDate',
    })
    return this.fetchCostByQuery(integration, query)
  }

  buildQuery(startDate: Date, endDate: Date) {
    // Query Azure API
    const query = {
      type: 'ActualCost',
      timeframe: 'Custom',
      timePeriod: {
        from: moment(startDate).format(DATE_FORMAT.DATE),
        to: moment(endDate).format(DATE_FORMAT.DATE),
      },
      dataset: {
        granularity: 'Daily',
        aggregation: {
          totalCost: {
            name: 'CostUSD',
            function: 'Sum',
          },
        },
      },
    }
    return query
  }

  async fetchCostByQuery(integration: Integration, query) {
    const { credentials, cloudIdentity } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const cost = []
    let hasNext = null
    try {
      const { enrollmentNumber } = decryptedCredentials
      if (enrollmentNumber) {
        const dateMapping = {}
        const currency = await AzureUtils.fetchCurrencyReportEA(
          decryptedCredentials,
        )
        do {
          this.logger.log({
            describe: '_AzureCostBillingApiService_fetchCostByQuery',
            query: query,
            hasNext,
          })
          const res = await TimerUtils.retry(() =>
            AzureUtils.fetchCostReportEA(decryptedCredentials, query, hasNext),
          )
          const { nextLink, data } = res

          this.logger.log({
            describe: '_AzureCostBillingApiService_fetchCostByQuery',
            nextLink,
            rows: data?.length,
          })

          data.forEach((row) => {
            if (
              row.subscriptionGuid.toLowerCase() === cloudIdentity.toLowerCase()
            ) {
              const date = row.date?.replaceAll('-', '')
              if (!dateMapping[date]) {
                dateMapping[date] = {
                  CostUSD: row.cost,
                  UsageDate: date,
                  Currency: currency,
                }
              } else {
                dateMapping[date].CostUSD += row.cost
              }
            }
          })
          hasNext = nextLink
        } while (hasNext)
        for (const key of Object.keys(dateMapping)) {
          cost.push({
            ...dateMapping[key],
            CostUSD: await this.currencyService.convertToUSD(
              dateMapping[key].CostUSD,
              dateMapping[key].Currency,
            ),
          })
        }
      } else {
        do {
          this.logger.log({
            describe: '_AzureCostBillingApiService_fetchCostByQuery',
            query: query,
            hasNext,
          })
          const res = await TimerUtils.retry(() =>
            AzureUtils.fetchCostByQuery(decryptedCredentials, query, hasNext),
          )
          const {
            properties: { nextLink, columns, rows },
          } = res

          this.logger.log({
            describe: '_AzureCostDailyApiService_fetchCostByQuery',
            nextLink,
            columns,
            rows: rows?.length,
          })

          rows.forEach((row) => {
            const costValue = {}
            columns.forEach((column, index) => {
              costValue[column.name] = row[index]
            })
            cost.push(costValue)
          })
          hasNext = nextLink
        } while (hasNext)
      }
    } catch (error) {
      this.logger.error(error)
    }

    this.logger.log({
      describe: '_AzureCostBillingApiService_fetchCostByQuery',
      count: cost.length,
    })
    return cost
  }
}
