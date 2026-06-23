import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { AzureUtils, TimerUtils } from '../../../../utils'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import moment from 'moment'
import { CipherData } from '@common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'

@Injectable()
export class AzureCostMonthlyService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}
  private logger = new Logger(AzureCostMonthlyService.name)

  async fetchAll(integration: Integration): Promise<any[]> {
    this.logger.log({
      describe: '_AzureCostMonthlyService_fetchAll',
    })
    const today = new Date()
    const fromDate = moment().subtract(3, 'month').toDate()
    const query = this.buildQuery(fromDate, today)
    return this.fetchCostByQuery(integration, query)
  }

  buildQuery(startDate: Date, endDate: Date) {
    const query = {
      type: 'ActualCost',
      timeframe: 'Custom',
      timePeriod: {
        from: moment(startDate).format(DATE_FORMAT.DATE),
        to: moment(endDate).format(DATE_FORMAT.DATE),
      },
      dataset: {
        granularity: 'Monthly',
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

  async fetchCostByQuery(integration: Integration, query) {
    const { credentials } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const cost = []
    let hasNext = null
    try {
      do {
        this.logger.log({
          describe: '_AzureCostMonthlyService_fetchCostByQuery',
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
          describe: '_AzureCostMonthlyService_fetchCostByQuery',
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
    } catch (error) {
      this.logger.error(error)
    }

    this.logger.log({
      describe: '_AzureCostMonthlyService_fetchCostByQuery',
      count: cost.length,
    })
    return cost
  }
}
