import moment from 'moment'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { AzureServiceInterface } from '@common/interfaces/azure/service.interface'
import { AzureCostDailyApiService } from '@modules/cloud-cost/cost-daily/azure/azure.service'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { AzureUtils, TimerUtils } from '@utils'
import { CurrencyService } from '@modules/currency/currency.service'

@Injectable()
export class AzureCloudCostService implements CloudApiMethodsInterface<any> {
  private logger = new Logger(AzureCloudCostService.name)
  constructor(
    private readonly securityService: SecurityService,
    private readonly currencyService: CurrencyService,
    private readonly azureCostDailyApiService: AzureCostDailyApiService,
  ) {}

  buildCostServiceQuery(startDate: Date, endDate: Date) {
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
            name: 'ServiceName',
          },
        ],
      },
    }
    return query
  }

  async fetchCostServiceByQuery(integration: Integration, query) {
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
            describe: '_AzureCostDailyApiService_fetchCostServiceByQuery',
            query: query,
            hasNext,
          })
          const res = await TimerUtils.retry(() =>
            AzureUtils.fetchCostReportEA(decryptedCredentials, query, hasNext),
          )
          const { nextLink, data } = res

          this.logger.log({
            describe: '_AzureCostDailyApiService_fetchCostServiceByQuery',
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
        cost = await this.azureCostDailyApiService.fetchCost(
          decryptedCredentials,
          query,
        )
        const usageCost = await this.azureCostDailyApiService.fetchCost(
          decryptedCredentials,
          {
            ...query,
            type: 'AmortizedCost',
          },
        )
        const buildServiceKey = (rcName, date) => `${rcName}-${date}`
        const usageCostMap = {}
        usageCost.forEach((row) => {
          usageCostMap[buildServiceKey(row.ServiceName, row.UsageDate)] = row
        })
        for (const row of cost) {
          const usage =
            usageCostMap[buildServiceKey(row.ServiceName, row.UsageDate)]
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
      describe: '_AzureCostDailyApiService_fetchCostServiceByQuery',
      count: cost.length,
    })
    return cost
  }

  async getAzureServiceCostByDate(integration: Integration): Promise<any[]> {
    const today = new Date()
    const fromDate = moment().subtract(2, 'day').toDate()
    const query = this.buildCostServiceQuery(fromDate, today)
    this.logger.debug({
      describe: '_getAzureCostByDate',
      query: query,
    })
    return this.fetchCostServiceByQuery(integration, query)
  }

  async getAzureServiceCostHistorical(
    integration: Integration,
  ): Promise<any[]> {
    const today = new Date()
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const { enrollmentNumber } = decryptedCredentials
    let fromDate = moment().subtract(3, 'month').toDate()
    if (enrollmentNumber) {
      fromDate = moment().subtract(1, 'month').toDate()
    }
    const query = this.buildCostServiceQuery(fromDate, today)
    this.logger.debug({
      describe: '_getAzureCostHistorical',
      query: query,
    })
    return this.fetchCostServiceByQuery(integration, query)
  }

  async fetchAll(integration: Integration): Promise<AzureServiceInterface[]> {
    const { id, isSyncHistorical } = integration

    if (isSyncHistorical) {
      this.logger.debug(
        `Pull service cost historical data integration id: ${id}`,
      )
      return await this.getAzureServiceCostHistorical(integration)
    }
    return await this.getAzureServiceCostByDate(integration)
  }
}
