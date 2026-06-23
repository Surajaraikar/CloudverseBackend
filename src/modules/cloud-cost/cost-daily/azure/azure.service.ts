import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { AzureUtils, TimerUtils } from '@utils'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import moment from 'moment'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '@common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { CurrencyService } from '../../../currency/currency.service'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { BaseCostAnalyticDetail } from '@modules/cloud-cost/entities/cost-analytic-detail.entity'
import { SyncOptionBaseType } from '@modules/base/types/sync-options.type'

@Injectable()
export class AzureCostDailyApiService implements CloudApiMethodsInterface<any> {
  constructor(
    private readonly securityService: SecurityService,
    private readonly currencyService: CurrencyService,
  ) {}
  private logger = new Logger(AzureCostDailyApiService.name)

  async fetchAll(
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<any[]> {
    const { id, isSyncHistorical } = integration

    if (isSyncHistorical) {
      this.logger.log(`Pull cost historical data integration id: ${id}`)
      return await this.getAzureCostHistorical(integration)
    }

    return await this.getAzureCostByDate(integration, options)
  }

  async getAzureCostByDate(
    integration: Integration,
    options?: SyncOptionBaseType<any>,
  ): Promise<any[]> {
    const today = options?.end ? moment(options.end).toDate() : new Date()
    const fromDate = options?.start
      ? moment(options.start).toDate()
      : moment().subtract(2, 'day').toDate()
    const query = this.buildQuery(fromDate, today)
    this.logger.log({
      describe: '_getAzureCostByDate',
      query: query,
    })
    return this.fetchCostByQuery(integration, query)
  }

  async getAzureCostHistorical(integration: Integration): Promise<any[]> {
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
      describe: '_getAzureCostHistorical',
      query: query,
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
            name: 'PreTaxCost',
            function: 'Sum',
          },
        },
        grouping: [
          {
            type: 'Dimension',
            name: 'ResourceId',
          },
        ],
      },
    }
    return query
  }

  buildQueryCostAnalyticSummary(startDate: Date, endDate: Date) {
    // Query Azure API to get cost analytic summary
    const query = {
      type: 'ActualCost',
      timeframe: 'Custom',
      timePeriod: {
        from: moment(startDate).format(DATE_FORMAT.DATE),
        to: moment(endDate).format(DATE_FORMAT.DATE),
      },
      dataset: {
        granularity: 'None',
        aggregation: {
          totalCost: {
            name: 'PreTaxCost',
            function: 'Sum',
          },
        },
      },
    }
    return query
  }

  async fetchCostAnalyticSummary(integration: Integration, startDate, endDate) {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const query = this.buildQueryCostAnalyticSummary(startDate, endDate)
    const costList = await this.fetchCost(decryptedCredentials, query)

    const costAnalyticDetail = new BaseCostAnalyticDetail()
    costAnalyticDetail.provider = CloudProvider.AZURE
    costAnalyticDetail.value = costList[0].PreTaxCost
    costAnalyticDetail.currencyUnit = costList[0].Currency

    return costAnalyticDetail
  }

  async fetchCostByQuery(integration: Integration, query) {
    const { credentials, cloudIdentity } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    let cost = []
    let hasNext = null
    try {
      const { enrollmentNumber } = decryptedCredentials
      if (enrollmentNumber) {
        const currency = await AzureUtils.fetchCurrencyReportEA(
          decryptedCredentials,
        )
        do {
          this.logger.log({
            describe: '_AzureCostDailyApiService_fetchCostByQuery',
            query: query,
            hasNext,
          })
          const res = await TimerUtils.retry(() =>
            AzureUtils.fetchCostReportEA(decryptedCredentials, query, hasNext),
          )
          const { nextLink, data } = res

          this.logger.log({
            describe: '_AzureCostDailyApiService_fetchCostByQuery',
            nextLink,
            rows: data?.length,
          })

          data.forEach((row) => {
            if (
              row.subscriptionGuid.toLowerCase() === cloudIdentity.toLowerCase()
            ) {
              cost.push({
                ResourceId: row.instanceId,
                PreTaxCost: row.cost,
                UsageDate: row.date?.replaceAll('-', ''),
                Currency: currency,
              })
            }
          })
          hasNext = nextLink
        } while (hasNext)
      } else {
        cost = await this.fetchCost(decryptedCredentials, query)
        const usageCost = await this.fetchCost(decryptedCredentials, {
          ...query,
          type: 'AmortizedCost',
        })
        const buildResourceKey = (id, date) => `${id}-${date}`
        const usageCostMap = {}
        usageCost.forEach((row) => {
          usageCostMap[buildResourceKey(row.ResourceId, row.UsageDate)] = row
        })
        for (const row of cost) {
          const usage =
            usageCostMap[buildResourceKey(row.ResourceId, row.UsageDate)]
          if (usage) {
            row.UsagePreTaxCost = await this.currencyService.convertToUSD(
              usage.PreTaxCost,
              row.Currency,
            )
          }
        }
      }
    } catch (error) {
      this.logger.error(error)
    }

    this.logger.log({
      describe: '_AzureCostDailyApiService_fetchCostByQuery',
      count: cost.length,
    })
    return cost
  }

  async fetchCost(decryptedCredentials, query) {
    const cost = []
    let hasNext = null
    do {
      this.logger.log({
        describe: '_AzureCostDailyApiService_fetchCostByQuery',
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
      await TimerUtils.sleep(1000) // Sleep 1 second to avoid rate limit
    } while (hasNext)
    return cost
  }
}
