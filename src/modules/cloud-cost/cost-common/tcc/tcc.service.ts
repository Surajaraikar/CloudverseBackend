import moment from 'moment'
import { Injectable } from '@nestjs/common'
import { Integration } from '@prisma/client'
import {
  BillDetail as IBillDetail,
  BillDetailComponent as IBillingDetailComponent,
} from 'tencentcloud-sdk-nodejs-billing/src/services/billing/v20180709/billing_models'
import * as tencentcloudbilling from 'tencentcloud-sdk-nodejs-billing'

import { TccApiServiceBase } from '@modules/base/tcc/tcc-api-service.base'
import { CipherData } from '@common/types/cipher-credentials'
import { CloudApiMethodsInterface } from '@common/interfaces/cloud-api-methods.interface'
import TimerUtils from '@utils/timer.utils'
import { TCC_TIME_SLEEP_PULL_COST_HISTORICAL } from '@common/constants/timer.constant'
import { DATE_FORMAT } from '@common/constants/time.constant'

const BillingClient = tencentcloudbilling.billing.v20180709.Client

@Injectable()
export class TccCostDailyApiService
  extends TccApiServiceBase
  implements CloudApiMethodsInterface<IBillDetail>
{
  async fetchAll(integration: Integration): Promise<IBillDetail[]> {
    const { credentials, isSyncHistorical } = integration

    if (!isSyncHistorical) {
      const endTime = moment().format(DATE_FORMAT.FULL_PG)
      const startDate = moment().format(DATE_FORMAT.DATE)
      const startTime = moment(startDate)
        .subtract(1, 'day')
        .format(DATE_FORMAT.FULL_PG)
      return await this.getCostByDay(
        credentials as CipherData,
        startTime,
        endTime,
      )
    }

    let res = []
    const month_range = 12 // Last 24 months data are available
    this.logger.log(`Start sync cost daily tencent historical`)
    for (
      let month = moment();
      month > moment().subtract(month_range, 'month');
      month.subtract(1, 'month')
    ) {
      this.logger.log(`Sync cost common by month : ${month}`)

      const result = await this.flowBillingHistoricalDetailDaily(
        credentials as CipherData,
        month.format(DATE_FORMAT.YM),
      )

      res = res.concat(result)

      this.logger.log(
        `Sync cost common by month success: ${result?.length} - month ${month}`,
      )

      // Sleep 15s
      if (result?.length > 0) {
        await TimerUtils.sleep(TCC_TIME_SLEEP_PULL_COST_HISTORICAL)
      }
    }
    this.logger.log(`Tencent sync cost common success : ${res.length}`)
    return res
  }

  async getCostByDay(
    credentials: CipherData,
    startDate: string,
    endDate: string,
  ): Promise<any[]> {
    this.logger.log(
      `Start sync cost daily tencent Start time: ${startDate} - End date: ${endDate}`,
    )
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
        BeginTime: startDate,
        EndTime: endDate,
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

  //FIXME: NO RETURN TYPE FOR THIS
  async flowBillingHistoricalDetailDaily(
    credentials: CipherData,
    Month,
  ): Promise<any[]> {
    const DEFAULT_LIMIT = 100
    const client = new BillingClient(
      await this.getBaseClientConfig(credentials),
    )
    let count = 0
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

      count++
      // Affter call 30 request sleep 15s
      if (count % 30 === 0) {
        await TimerUtils.sleep(TCC_TIME_SLEEP_PULL_COST_HISTORICAL)
        this.logger.log(`Sleep ${TCC_TIME_SLEEP_PULL_COST_HISTORICAL / 1000}s`)
      }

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
