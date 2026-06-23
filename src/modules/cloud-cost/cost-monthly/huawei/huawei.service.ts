import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import moment from 'moment'
import { Integration } from '../../../../@generated/prisma-nestjs-graphql/integration/integration.model'
import { ErrorMessage } from '../../../../common/constants/error-message.constant'
import { CloudApiMethodsInterface } from '../../../../common/interfaces/cloud-api-methods.interface'
import { HuaweiCredentialsInterface } from '../../../../common/interfaces/huawei/huawei-credentials.interface'
import { HttpUtils } from '../../../../utils'
import { HuaweiUtils } from '../../../../utils/huawei.utils'
import { SecurityService } from '../../../security/security.service'
import { DATE_FORMAT } from '@common/constants/time.constant'

enum HuaweiCloudInstance {
  INTERNATIONAL = 'International',
  CHINA = 'China',
  EUROPE = 'Europe',
}

@Injectable()
export class HuaweiCostMonthlyApiService
  implements CloudApiMethodsInterface<any>
{
  constructor(private readonly securityService: SecurityService) {}

  private logger = new Logger(HuaweiCostMonthlyApiService.name)

  /**
   * Get the appropriate BSS (Business Support System) endpoint based on cloud instance
   */
  private getBssEndpoint(cloudInstance: string): string {
    const endpoints = {
      [HuaweiCloudInstance.INTERNATIONAL]: 'https://bss-intl.myhuaweicloud.com',
      [HuaweiCloudInstance.CHINA]: 'https://bss.myhuaweicloud.com',
      [HuaweiCloudInstance.EUROPE]: 'https://bss-intl.myhuaweicloud.eu',
    }

    return (
      endpoints[cloudInstance] || endpoints[HuaweiCloudInstance.INTERNATIONAL]
    )
  }

  async fetchAll(integration: Integration): Promise<any[]> {
    try {
      const { credentials, variant } = integration
      const cloudInstance =
        variant?.cloudInstance || HuaweiCloudInstance.INTERNATIONAL
      const bssEndpoint = this.getBssEndpoint(cloudInstance)

      const decryptedCredentials = await this.securityService.decrypt(
        credentials,
      )
      const { accessKey, secretKey } =
        decryptedCredentials as HuaweiCredentialsInterface

      const today = moment().format(DATE_FORMAT.YM)
      const fromDate = moment().subtract(1, 'year').format(DATE_FORMAT.YM)
      const conditionBody = {
        time_condition: {
          time_measure_id: 2, // 1: day, 2: month
          begin_time: fromDate,
          end_time: today,
        },
        groupby: [
          {
            type: 'dimension',
            key: 'RESOURCE_ID',
          },
        ],
        cost_type: 'ORIGINAL_COST',
        amount_type: 'PAYMENT_AMOUNT',
      }
      const listCostRequest = {
        method: 'POST',
        url: `${bssEndpoint}/v4/costs/cost-analysed-bills/query`,
      }

      const signer = new HuaweiUtils.HuaweiSign(accessKey, secretKey)
      const op = signer.sign(
        signer.makeHttpRequest(
          listCostRequest.method,
          listCostRequest.url,
          {},
          JSON.stringify(conditionBody),
        ),
      )
      const response = await HttpUtils.postJson(
        listCostRequest.url,
        conditionBody,
        op.headers,
      )
      return response
    } catch (e) {
      throw new BadRequestException(
        e,
        ErrorMessage.HUAWEI_FAIL_TO_SYNC_MONTHLY_COST,
      )
    }
  }
}
