import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import moment from 'moment'
import * as $Util from '@alicloud/tea-util'
import BssOpenApi20171214, * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
import { AlcClient } from '../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../common/interfaces/alc/alc-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { ACL_API_ENPOINT } from '../../../../common/constants/url.constant'

@Injectable()
export class AlcCostDailyApiService
  implements
    CloudApiMethodsInterface<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCostDailyApiService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[]> {
    const { id, isSyncHistorical } = integration

    if (isSyncHistorical) {
      this.logger.log(`Pull cost historical data integration id: ${id}`)
      return await this.getAlcCostHistorical(integration)
    }

    return await this.getCostByDate(integration)
  }

  async getAlcCostHistorical(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[]> {
    const { orgId, credentials } = integration
    let arrData = []
    const currentDate = moment().subtract(18, 'months')
    const endDate = moment()
    this.logger.log(
      `[${orgId}] Sync cost daily: start ${currentDate.format(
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
        })
        arrData = [...arrData, ...data]
        if (data.length === 0) break
      } catch (e) {
        this.logger.error(
          `[${orgId}] Failed to sync cost daily: month ${billingCycle} - date ${billingDate}: ${e.message}`,
        )
      }
      endDate.subtract(1, 'days')
    }
    return arrData
  }

  // Get cost last date
  async getCostByDate(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[]> {
    const { orgId, credentials } = integration
    let arrData = []
    const lastDate = moment().subtract(1, 'day')
    this.logger.log(
      `[${orgId}] Sync cost daily: start ${lastDate.format(DATE_FORMAT.DATE)}`,
    )
    // Get cost by date

    const billingCycle = lastDate.format(DATE_FORMAT.YM)
    const billingDate = lastDate.format(DATE_FORMAT.DATE)
    try {
      const data = await this.getCosts(credentials as CipherData, {
        billingCycle,
        billingDate,
      })
      arrData = data
    } catch (e) {
      this.logger.error(
        `[${orgId}] Failed to sync cost daily: month ${billingCycle} - date ${billingDate}: ${e.message}`,
      )
    }

    return arrData
  }

  // async fetchAll(
  //   integration: Integration,
  // ): Promise<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[]> {
  //   const { orgId, id, credentials } = integration
  //   let arrData = []
  //   const currentDate = moment().subtract(18, 'months')
  //   const endDate = moment()
  //   this.logger.log(
  //     `[${orgId}] Sync cost daily integrationId ${id}: start ${currentDate.format(
  //       DATE_FORMAT.DATE,
  //     )} - end date: ${endDate.format(DATE_FORMAT.DATE)}:`,
  //   )
  //   // Get cost by date
  //   while (currentDate.isBefore(endDate, 'day')) {
  //     currentDate.add(1, 'days')
  //     const billingCycle = currentDate.format(DATE_FORMAT.YM)
  //     const billingDate = currentDate.format(DATE_FORMAT.DATE)
  //     try {
  //       const data = await this.getCosts(
  //         credentials as unknown as IAlcCredential,
  //         {
  //           billingCycle,
  //           billingDate,
  //         },
  //       )
  //       arrData = [...arrData, ...data]
  //     } catch (e) {
  //       this.logger.error(
  //         `[${orgId}] Failed to sync cost daily integrationId ${id}:: month ${billingCycle} - date ${billingDate}: ${e.message}`,
  //       )
  //     }
  //   }
  //   return arrData
  // }

  async getCosts(credentials: CipherData, params: any) {
    const { billingCycle, billingDate } = params
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    decryptedCredentials.endpoint = ACL_API_ENPOINT
    const client = new AlcClient(decryptedCredentials).BSSInstance()
    const describeInstanceBillRequest =
      new $BssOpenApi20171214.DescribeInstanceBillRequest({
        billingCycle,
        billingDate,
        granularity: 'DAILY',
        maxResults: 300,
      })
    return await this.describeInstanceBill(
      client,
      describeInstanceBillRequest,
      [],
    )
  }

  async describeInstanceBill(
    client: BssOpenApi20171214,
    describeInstanceBillRequest: $BssOpenApi20171214.DescribeInstanceBillRequest,
    results: $BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[],
  ): Promise<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[]> {
    const data = await client.describeInstanceBillWithOptions(
      describeInstanceBillRequest,
      this.runtime,
    )

    const { nextToken, items } = data.body.data
    results = [...results, ...items]
    if (nextToken) {
      describeInstanceBillRequest.nextToken = nextToken
      return await this.describeInstanceBill(
        client,
        describeInstanceBillRequest,
        results,
      )
    }

    return results
  }
}
