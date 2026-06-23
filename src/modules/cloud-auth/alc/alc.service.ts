import Ecs20140526, * as $Ecs20140526 from '@alicloud/ecs20140526'
import * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
import * as $Cms20190101 from '@alicloud/cms20190101'
import moment from 'moment'
import * as $Util from '@alicloud/tea-util'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'

import { CipherData } from '@common/types/cipher-credentials'
import { PERIOD_ENUM } from '../../resource-metrics/base-metrics/base-metrics.service'
import { ErrorMessage } from '../../../common/constants/error-message.constant'
import { IAlcCredential } from '../../../common/interfaces/alc/alc-credentials.interface'
import { ScheduleJobType } from '@common/enums/schedule-job-types.enum'
import { SecurityService } from '../../security/security.service'
import { AlcMetricNameSpaceEnum } from '@modules/resource-metrics/base-metrics/alc-base-metrics.service'
import { AlcClient, AlcClientConfig } from '../../../utils/alc.utils'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { ACL_API_ENPOINT } from '../../../common/constants/url.constant'

@Injectable()
export class CloudAuthAlcService {
  runtime: $Util.RuntimeOptions

  constructor(private securityService: SecurityService) {
    this.runtime = new $Util.RuntimeOptions({
      readTimeout: 60000,
    })
  }
  private logger = new Logger(CloudAuthAlcService.name)
  async checkALCAccessStatus(
    integration: Integration,
    jobType?: string,
  ): Promise<boolean> {
    const { credentials } = integration
    switch (jobType) {
      case ScheduleJobType.DISCOVERY: {
        await this.checkALCCeAccess(credentials)
        break
      }
      case ScheduleJobType.PULL_COST: {
        await this.checkALCCostAccess(integration)
        break
      }
      case ScheduleJobType.RESOURCE_METRICS: {
        await this.checkALCMetricAccess(integration)
        break
      }
      default: {
        await this.checkALCCeAccess(credentials)
        await this.checkALCCostAccess(integration)
        await this.checkALCMetricAccess(integration)
        break
      }
    }

    return true
  }

  private async checkALCCeAccess(credentials: any): Promise<any> {
    const decryptedCredentials = await this.securityService.decrypt(credentials)
    const regionId = 'cn-beijing'
    const clientConfig = new AlcClientConfig(decryptedCredentials)
    clientConfig.endpoint = `ecs.${regionId}.aliyuncs.com`
    const client = new Ecs20140526(clientConfig)
    const describeRequest = new $Ecs20140526.DescribeInstancesRequest({
      regionId,
    })
    try {
      await client.describeInstances(describeRequest)
    } catch (error) {
      this.logger.error(error)
      throw new BadRequestException(ErrorMessage.INVALID_CREDENTIALS)
    }
  }

  private async checkALCCostAccess(integration: Integration): Promise<boolean> {
    const { orgId, credentials, name, id } = integration
    const decryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    const lastDate = moment().subtract(1, 'day')

    const billingCycle = lastDate.format(DATE_FORMAT.YM)
    const billingDate = lastDate.format(DATE_FORMAT.DATE)
    try {
      decryptedCredentials.endpoint = ACL_API_ENPOINT
      const client = new AlcClient(decryptedCredentials).BSSInstance()
      const describeInstanceBillRequest =
        new $BssOpenApi20171214.DescribeInstanceBillRequest({
          billingCycle,
          billingDate,
          granularity: 'DAILY',
          maxResults: 20,
        })

      await client.describeInstanceBillWithOptions(
        describeInstanceBillRequest,
        this.runtime,
      )
    } catch (e) {
      this.logger.error(
        `${orgId}] Failed to check perrmisson sync cost: Integration ${id} - ${name} : ${e.message}`,
      )
      throw e
    }

    return true
  }

  private async checkALCMetricAccess(integration: Integration) {
    const { credentials } = integration
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials as CipherData,
    )) as IAlcCredential

    const regionId = 'cn-hangzhou'
    decryptedCredentials.endpoint = 'metrics.cn-hangzhou.aliyuncs.com'
    const client = new AlcClient(decryptedCredentials).CMSInstance()

    const requestInput = {
      regionId,
      metricName: 'CPUUtilization',
      namespace: AlcMetricNameSpaceEnum.ESC,
      period: PERIOD_ENUM.HOURLY,
      startTime: moment().startOf('hour').valueOf(),
      endTime: moment().subtract(2, 'hour').valueOf(),
    }
    const describeRequest = new $Cms20190101.DescribeMetricListRequest(
      requestInput,
    )
    await client.describeMetricListWithOptions(describeRequest, this.runtime)
    return true
  }

  async getCallerIdentity(credentials: CipherData): Promise<string> {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    decryptedCredentials.endpoint = 'sts.cn-qingdao.aliyuncs.com'
    const client = new AlcClient(decryptedCredentials).STSInstance()
    const runtime = new $Util.RuntimeOptions({
      readTimeout: 15000,
    })

    const data = await client.getCallerIdentityWithOptions(runtime)
    return data.body.userId
  }
}
