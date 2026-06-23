import moment from 'moment'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@prisma/client'
import * as tencentcloudbilling from 'tencentcloud-sdk-nodejs-billing'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { Injectable } from '@nestjs/common'
import { DATE_FORMAT } from '@common/constants/time.constant'

const BillingClient = tencentcloudbilling.billing.v20180709.Client

@Injectable()
export class TccCostBillingApiService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<any>
{
  async fetchAll(integration: Integration): Promise<any[]> {
    // FIXME: Remove hard code
    const DEFAULT_LIMIT = 100
    const Month = moment().format(DATE_FORMAT.YM)
    const client = new BillingClient(
      await this.getBaseClientConfig(integration.credentials as CipherData),
    )
    let hasNextPage = true
    let offset = 0
    const limit = DEFAULT_LIMIT
    let totalCost = 0
    while (hasNextPage) {
      const tmp = await client.DescribeBillResourceSummary({
        Offset: offset,
        Limit: limit,
        NeedRecordNum: 1,
        Month,
      })
      const total = tmp.Total
      const data = tmp.ResourceSummarySet
      for (const record of data) {
        totalCost += Number(record.RealTotalCost)
      }
      offset = offset + limit + 1
      if (offset >= total) hasNextPage = false
    }
    return [
      {
        billingCycle: Month,
        date: moment().startOf('month').toDate(),
        amount: totalCost,
        amountInUsd: totalCost,
      },
    ]
  }
}
