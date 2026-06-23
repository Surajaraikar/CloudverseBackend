import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { SecurityService } from '../../../security/security.service'
import {
  CostExplorerClient,
  GetCostAndUsageCommand,
  Granularity,
  Metric,
} from '@aws-sdk/client-cost-explorer'
import { AwsRegionsEnum } from '../../../../common/enums/aws-regions.enum'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { CreditDiscountType } from '@common/enums/credit-discount.enum'
import { CloudAuthAwsService } from '@modules/cloud-auth/aws/aws.service'
import { DateRange } from '@common/entities/date-range.entity'

const HISTORICAL_INTERVAL = 120
@Injectable()
export class AwsCreditDiscountApiService {
  constructor(
    private readonly securityService: SecurityService,
    private readonly cloudAuthAwsService: CloudAuthAwsService,
  ) {}
  private logger = new Logger(AwsCreditDiscountApiService.name)

  async fetchAll(integration: Integration, range?: DateRange): Promise<any[]> {
    return this.fetchCostByDate(
      integration,
      new Date(),
      integration.isSyncHistorical,
      range,
    )
  }

  async fetchCostByDate(
    integration: Integration,
    date: Date,
    isSyncHistorical: boolean,
    range?: DateRange,
  ): Promise<any> {
    let start = moment.utc(date).startOf('month').format(DATE_FORMAT.DATE)
    if (moment.utc(date).date() == 1) {
      start = moment
        .utc(date)
        .subtract(1, 'month')
        .startOf('month')
        .format(DATE_FORMAT.DATE)
    }

    let end = moment.utc(date).format(DATE_FORMAT.DATE)
    if (isSyncHistorical) {
      start = moment(date)
        .subtract(HISTORICAL_INTERVAL, 'day')
        .format(DATE_FORMAT.DATE)
    }

    if (range?.from && range?.to) {
      start = moment.utc(range.from).format(DATE_FORMAT.DATE)
      end = moment.utc(range.to).format(DATE_FORMAT.DATE)
    }

    const params = {
      TimePeriod: {
        Start: start,
        End: end,
      },
      Granularity: Granularity.MONTHLY,
      Metrics: [Metric.NET_UNBLENDED_COST],
      GroupBy: [{ Type: 'DIMENSION', Key: 'RECORD_TYPE' }],
    }

    const decryptedCredentials =
      await this.cloudAuthAwsService.getAwsCredentials(integration)

    const ce = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })
    try {
      const res = await ce.send(new GetCostAndUsageCommand(params))
      const { ResultsByTime = [] } = res
      const data = []
      ResultsByTime.forEach((cost) => {
        const {
          TimePeriod: { Start },
          Groups = [],
        } = cost
        Groups.forEach((group) => {
          const { Keys, Metrics } = group
          let [recordType] = Keys
          const { NetUnblendedCost } = Metrics
          //   {
          //     "Keys": [
          //         "Enterprise Discount Program Discount"
          //     ],
          //     "Metrics": {
          //         "NetUnblendedCost": {
          //             "Amount": "0",
          //             "Unit": "USD"
          //         }
          //     }
          // }
          const amount = Number(NetUnblendedCost.Amount)
          if (amount <= 0) {
            if (recordType == 'DiscountedUsage') {
              return
            }

            let type = CreditDiscountType.CREDIT
            if (recordType == 'SavingsPlanNegation') {
              recordType = 'Savings Plans Discounts'
            }

            if (recordType.toLowerCase().indexOf('discount') !== -1) {
              type = CreditDiscountType.DISCOUNT
            }

            data.push({
              date: moment.utc(Start).toDate(),
              name: recordType,
              amountInUsd: Math.abs(amount),
              currencyUnit: NetUnblendedCost.Unit,
              amount: Math.abs(amount),
              orgId: integration.orgId,
              integrationId: integration.id,
              provider: integration.provider,
              type: type,
            })
          }
        })
      })
      return data
    } catch (e) {
      this.logger.warn(
        `Error fetching cost from billing: ${e.message}, integration: ${integration.id} ${e.stack}`,
      )
      return []
    }
  }
}
