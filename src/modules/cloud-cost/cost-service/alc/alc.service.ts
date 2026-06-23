import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import moment from 'moment'
import * as $Util from '@alicloud/tea-util'
import * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
import { DATE_FORMAT } from '../../../../common/constants/time.constant'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { IAlcCredential } from '../../../../common/interfaces/alc/alc-credentials.interface'
import { AlcClient } from '../../../../utils/alc.utils'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import { ACL_API_ENPOINT } from '../../../../common/constants/url.constant'

const DEFAULT_SERVICE_PARAMS = {
  isGroupByProduct: true,
  pageSize: 300,
  granularity: 'DAILY',
}
@Injectable()
export class AliCloudCostService
  implements
    CloudApiMethodsInterface<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItems>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AliCloudCostService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[]> {
    const { id, isSyncHistorical } = integration

    if (isSyncHistorical) {
      this.logger.log(`Pull service cost historical data integration id: ${id}`)
      return await this.getAlcCostHistorical(integration)
    }

    return await this.getCostByDate(integration)
  }

  async getAlcCostHistorical(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[]> {
    const { orgId, credentials } = integration
    let arrData = []
    const currentDate = moment().utc().subtract(9, 'months')
    const endDate = moment().utc()
    this.logger.log(
      `[${orgId}] Sync cost service: start ${currentDate.format(
        DATE_FORMAT.DATE,
      )} - end date: ${endDate.format(DATE_FORMAT.DATE)}:`,
    )
    // Get cost by date
    while (endDate.isAfter(currentDate, 'day')) {
      const billingCycle = endDate.format(DATE_FORMAT.YM)
      const billingDate = endDate.format(DATE_FORMAT.DATE)
      try {
        const data = await this.getCosts(credentials as CipherData, {
          billingCycle,
          billingDate,
          ...DEFAULT_SERVICE_PARAMS,
        })
        arrData = [...arrData, ...data]
        if (data.length === 0) break
      } catch (e) {
        this.logger.error(
          `[${orgId}] Failed to sync cost service: month ${billingCycle} - date ${billingDate}: ${e.message}`,
        )
      }
      endDate.subtract(1, 'days')
    }
    return arrData
  }

  // Get cost last date
  async getCostByDate(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[]> {
    const { orgId, credentials } = integration
    let arrData = []
    const currentDate = moment().utc().startOf('month')
    const endDate = moment().utc()
    this.logger.log(
      `[${orgId}] Sync cost service: start ${currentDate.format(
        DATE_FORMAT.DATE,
      )} - end date: ${endDate.format(DATE_FORMAT.DATE)}:`,
    )
    // Get cost by date
    while (endDate.isSameOrAfter(currentDate, 'day')) {
      const billingCycle = endDate.format(DATE_FORMAT.YM)
      const billingDate = endDate.format(DATE_FORMAT.DATE)
      try {
        const data = await this.getCosts(credentials as CipherData, {
          billingCycle,
          billingDate,
          ...DEFAULT_SERVICE_PARAMS,
        })
        arrData = [...arrData, ...data]
        if (data.length === 0) break
      } catch (e) {
        this.logger.error(
          `[${orgId}] Failed to sync cost service: month ${billingCycle} - date ${billingDate}: ${e.message}`,
        )
      }
      endDate.subtract(1, 'days')
    }
    return arrData
  }

  async queryAccountBill(client, params, pageNum, runtime) {
    const request = new $BssOpenApi20171214.QueryAccountBillRequest({
      pageNum,
      ...params,
    })
    const data = await client.queryAccountBillWithOptions(request, runtime)
    return data.body.data.items.item
  }

  async getCosts(credentials: CipherData, params: any) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    decryptedCredentials.endpoint = ACL_API_ENPOINT
    const client = new AlcClient(decryptedCredentials).BSSInstance()

    const results = []
    let pageNum = 1
    let hasMoreData = false

    do {
      try {
        const items = await this.queryAccountBill(
          client,
          params,
          pageNum,
          this.runtime,
        )
        results.push(...items)
        hasMoreData = items.length === DEFAULT_SERVICE_PARAMS.pageSize
        pageNum++
      } catch (error) {
        this.logger.error(error)
        hasMoreData = false
      }
    } while (hasMoreData)

    return results
  }
}
