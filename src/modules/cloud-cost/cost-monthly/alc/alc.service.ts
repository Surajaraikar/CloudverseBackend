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
export class AlcCostMonthlyApiService
  implements
    CloudApiMethodsInterface<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems>
{
  private runtime: $Util.RuntimeOptions
  private logger = new Logger(AlcCostMonthlyApiService.name)
  constructor(private readonly securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })
  }

  async fetchAll(
    integration: Integration,
  ): Promise<$BssOpenApi20171214.DescribeInstanceBillResponseBodyDataItems[]> {
    const { orgId, id, credentials } = integration
    let arrData = []
    const currentDate = moment().subtract(18, 'months').startOf('month')
    const endDate = moment().startOf('month')
    this.logger.log(
      `[${orgId}] Sync cost monthly integrationId ${id}: from ${currentDate.format(
        DATE_FORMAT.YM,
      )}`,
    )
    // Get cost by month
    while (currentDate.isBefore(endDate, 'day')) {
      currentDate.add(1, 'month')
      const billingCycle = currentDate.format(DATE_FORMAT.YM)
      try {
        let data = []
        data = await this.getCostMonthly(credentials as CipherData, {
          billingCycle,
        })
        data.forEach((item) => {
          item.billingDate = billingCycle
        })

        arrData = [...arrData, ...data]
      } catch (e) {
        this.logger.error(
          `[${orgId}] Failed to sync cost monthly integrationId ${id} :: ${billingCycle}: ${e.message}`,
        )
      }
    }
    return arrData
  }

  async getCostMonthly(credentials: CipherData, params: any) {
    const decrypedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    const { billingCycle } = params
    decrypedCredentials.endpoint = ACL_API_ENPOINT
    const client = new AlcClient(decrypedCredentials).BSSInstance()
    const describeInstanceBillRequest =
      new $BssOpenApi20171214.DescribeInstanceBillRequest({
        billingCycle,
        granularity: 'MONTHLY',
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
