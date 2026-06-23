import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import {
  CostExplorerClient,
  GetCostAndUsageCommand,
  Granularity,
  Metric,
  ResultByTime,
} from '@aws-sdk/client-cost-explorer'
import { AwsRegionsEnum } from '../../../../common/enums/aws-regions.enum'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { AwsCredentialsInterface } from '../../../../common/interfaces/aws-credentials.interface'
import moment from 'moment'
import { DATE_FORMAT } from '@common/constants/time.constant'
import _ from 'lodash'

const DEFAULT_INTERVAL = 31 // 1 month
const HISTORICAL_INTERVAL = 365

@Injectable()
export class AwsCostBillingApiService implements CloudApiMethodsInterface<any> {
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(AwsCostBillingApiService.name)

  async fetchAll(integration: Integration): Promise<any[]> {
    if (integration.isSyncHistorical) {
      return this.fetchCostByDate(integration, new Date(), HISTORICAL_INTERVAL)
    } else {
      return this.fetchCostByDate(integration, new Date())
    }
  }

  async fetchCostByDate(
    integration: Integration,
    date: Date,
    interval: number = DEFAULT_INTERVAL,
  ): Promise<any> {
    const { credentials } = integration
    const params = {
      TimePeriod: {
        Start: moment(date).subtract(interval, 'day').format(DATE_FORMAT.DATE),
        End: moment(date).format(DATE_FORMAT.DATE),
      },
      Granularity: Granularity.DAILY,
      Metrics: [
        Metric.NET_UNBLENDED_COST,
        Metric.UNBLENDED_COST,
        Metric.AMORTIZED_COST,
        Metric.NET_AMORTIZED_COST,
      ], // TODO: consider remove amortized cost and net amortized cost
      Filter: {
        Dimensions: {
          Key: 'LINKED_ACCOUNT',
          Values: [integration.cloudIdentity],
        },
      },
    }
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as AwsCredentialsInterface
    const ce = new CostExplorerClient({
      region: AwsRegionsEnum.VIRGINIA,
      credentials: decryptedCredentials,
    })
    try {
      const res = await ce.send(new GetCostAndUsageCommand(params))
      const { ResultsByTime } = res
      const creditMapping = await this.getCredit(ce, _.cloneDeep(params))
      const data = ResultsByTime.map((cost) => {
        const {
          TimePeriod: { Start },
        } = cost

        let credit = 0
        if (creditMapping[Start]) {
          credit = creditMapping[Start]
        }
        cost['credit'] = credit
        return cost
      })
      return data
    } catch (e) {
      this.logger.warn(
        `Error fetching cost from billing: ${e.message}, integration: ${integration.id} ${e.stack}`,
      )
      return []
    }
  }

  async getCredit(
    client: CostExplorerClient,
    dto,
  ): Promise<{
    [key: string]: number
  }> {
    const creditMapping = {}
    const filter = dto.Filter
    dto.Filter = {
      And: [filter, { Dimensions: { Key: 'RECORD_TYPE', Values: ['Credit'] } }],
    }
    try {
      const res = await client.send(new GetCostAndUsageCommand(dto))
      const { ResultsByTime } = res
      for (const cost of ResultsByTime) {
        const {
          TimePeriod: { Start },
          Total: { UnblendedCost },
        } = cost
        creditMapping[Start] = Number(UnblendedCost.Amount)
      }
    } catch (e) {
      this.logger.error(`Failed to get Credit: ${JSON.stringify(e)}`)
    }

    return creditMapping
  }
}
