import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import moment from 'moment'
import * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
import { AlcClient } from '../../../../utils/alc.utils'
import { IAlcCredential } from '../../../../common/interfaces/alc/alc-credentials.interface'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { SecurityService } from '../../../security/security.service'
import { CipherData } from '../../../../common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { ACL_API_ENPOINT } from '../../../../common/constants/url.constant'

@Injectable()
export class AlcCostBillingApiService
  implements
    CloudApiMethodsInterface<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItems>
{
  private logger = new Logger(AlcCostBillingApiService.name)
  constructor(private readonly securityService: SecurityService) {}

  async fetchAll(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[]> {
    if (integration.isSyncHistorical) {
      return await this.fetchHistoricalCost(integration)
    } else {
      const res = []
      for (
        let today = moment();
        today.isAfter(moment().subtract(2, 'day'), 'day');
        today.subtract(1, 'day')
      ) {
        const data = await this.fetchCostByDate(integration, today.toDate())
        res.push(...data)
      }
      return res
    }
  }

  async fetchHistoricalCost(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[]> {
    const res = []
    for (
      let today = moment();
      today.isAfter(moment().subtract(3, 'months'), 'day');
      today.subtract(1, 'day')
    ) {
      const data = await this.fetchCostByDate(integration, today.toDate())
      res.push(...data)
    }
    return res
  }
  async fetchCostByDate(
    integration: Integration,
    date: Date,
  ): Promise<$BssOpenApi20171214.QueryAccountBillResponseBodyDataItemsItem[]> {
    const { orgId, credentials } = integration
    const billingCycle = moment(date).format(DATE_FORMAT.YM)
    const dateString = moment(date).format(DATE_FORMAT.DATE)

    try {
      const decryptedCredentials = (await this.securityService.decrypt(
        credentials as CipherData,
      )) as IAlcCredential
      decryptedCredentials.endpoint = ACL_API_ENPOINT
      const client = new AlcClient(decryptedCredentials).BSSInstance()
      const queryAccountBillRequest =
        new $BssOpenApi20171214.QueryAccountBillRequest({
          billingCycle,
          granularity: 'DAILY',
          billingDate: dateString,
          maxResults: 300,
        })
      const data = await client.queryAccountBill(queryAccountBillRequest)
      return data?.body?.data?.items?.item || []
    } catch (e) {
      this.logger.error(
        `[${orgId}] Failed to sync cost from billing: month ${billingCycle}: ${e.message}`,
      )
      return []
    }
  }
}
