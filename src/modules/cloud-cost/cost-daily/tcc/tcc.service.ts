import moment from 'moment'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import { Integration } from '@prisma/client'
import {
  BillDetail as IBillDetail,
  BillDetailComponent as IBillingDetailComponent,
} from 'tencentcloud-sdk-nodejs-billing/src/services/billing/v20180709/billing_models'
import * as tencentcloudbilling from 'tencentcloud-sdk-nodejs-billing'
import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { Injectable } from '@nestjs/common'
import { DATE_FORMAT } from '@common/constants/time.constant'

const BillingClient = tencentcloudbilling.billing.v20180709.Client

@Injectable()
export class TccCostDailyApiService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<IBillDetail>
{
  async fetchAll(
    integration: Integration,
    month_range = 3,
  ): Promise<IBillDetail[]> {
    // FIXME: Remove hard code
    let res = []
    const promises = []
    for (
      let month = moment();
      month > moment().subtract(month_range, 'month');
      month.subtract(1, 'month')
    ) {
      promises.push(
        this.flowBillingDetailDaily(
          integration.credentials as CipherData,
          month.format(DATE_FORMAT.YM),
        ).then((r) => {
          res = res.concat(r)
        }),
      )
    }
    await Promise.allSettled(promises)
    return res
  }

  //FIXME: NO RETURN TYPE FOR THIS
  async flowBillingDetailDaily(credentials: CipherData, Month): Promise<any[]> {
    const DEFAULT_LIMIT = 100
    const client = new BillingClient(
      await this.getBaseClientConfig(credentials),
    )
    let hasNextPage = true
    const res = {}
    let offset = 0
    const limit = DEFAULT_LIMIT
    while (hasNextPage) {
      const tmp = await client.DescribeBillDetail({
        Offset: offset,
        Limit: limit,
        NeedRecordNum: 1,
        Month,
      })
      const total = tmp.Total
      const data = tmp.DetailSet
      for (const record of data) {
        // TODO: IS THIS UTC??? COMPARING TO THE ORIGINAL DATA???
        const day = moment(record.FeeBeginTime).startOf('day')
        const resourceId = record.ResourceId
        const key = `${day.format(DATE_FORMAT.DATE)}-${resourceId}`
        const curCost = this.sumComponentCost(record.ComponentSet)
        //TODO: CONSIDER CURRENCY
        if (!(key in res)) {
          res[key] = {
            region: record.RegionId,
            resourceId,
            resourceName: record.ResourceName,
            // FIXME: REMOVE THIS HARDCODE
            currencyUnit: 'USD',
            date: day.toDate(),
            cost: curCost,
            costInUsd: curCost,
          }
        } else {
          res[key].cost += curCost
          res[key].costInUsd += curCost
        }
      }
      offset = offset + limit + 1
      if (offset >= total) hasNextPage = false
    }
    return Object.values(res)
  }

  sumComponentCost(components: IBillingDetailComponent[]): number {
    // TODO: Optimize this
    let total = 0
    for (const c of components) {
      total += parseFloat(c.Cost)
    }
    return total
  }
}
