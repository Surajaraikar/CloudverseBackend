import { Integration } from '@prisma/client'
import { IAlcCredential } from '@common/interfaces/alc/alc-credentials.interface'
import { AlcClient } from '@utils/alc.utils'
import { ResourceTypeEnum } from '@common/enums/resource-types.enum'
import { Injectable, Logger } from '@nestjs/common'
import {
  AlcBaseMetricsService,
  AlcMetricNameSpaceEnum,
} from '../base-metrics/alc-base-metrics.service'
import BssOpenApi20171214, * as $BssOpenApi20171214 from '@alicloud/bssopenapi20171214'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { PERIOD_ENUM } from '../base-metrics/base-metrics.service'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'
import { DATE_FORMAT } from '@common/constants/time.constant'
import { ACL_API_ENPOINT } from '../../../common/constants/url.constant'

@Injectable()
export class AlcRICoverageMetricsService extends AlcBaseMetricsService {
  logger = new Logger(AlcRICoverageMetricsService.name)
  constructor(securityService: SecurityService) {
    super(
      ResourceTypeEnum.RI_COVERAGE_METRICS,
      AlcMetricNameSpaceEnum.ESC,
      securityService,
    )
  }

  async getMetricData(integration: Integration, options: any) {
    const { credentials } = integration

    return await this.getRIMetrics(credentials as CipherData, options)
  }

  async getRIMetrics(
    credentials: CipherData,
    options: SyncPerformanceMetricsOptionsDto,
  ) {
    const decryptedCredentials = (await this.securityService.decrypt(
      credentials,
    )) as IAlcCredential
    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)
    let periodType = 'HOUR'
    if (period == PERIOD_ENUM.DAILY) {
      periodType = 'DAY'
    }
    decryptedCredentials.endpoint = ACL_API_ENPOINT
    const requestOption = {
      startPeriod: start.format(DATE_FORMAT.FULL_PG),
      endPeriod: end.format(DATE_FORMAT.FULL_PG),
      periodType: periodType,
      resourceType: 'RI',
    }

    const describeRequest =
      new $BssOpenApi20171214.DescribeResourceCoverageDetailRequest(
        requestOption,
      )
    const client = new AlcClient(decryptedCredentials).BSSInstance()
    return await this.getRIMetric(client, describeRequest)
  }

  async getRIMetric(
    client: BssOpenApi20171214,
    describeRequest: $BssOpenApi20171214.DescribeResourceCoverageDetailRequest,
    results: any[] = [],
  ): Promise<any[]> {
    const data = await client.describeResourceCoverageDetailWithOptions(
      describeRequest,
      this.runtime,
    )

    const { items, nextToken } = data.body.data
    results = [...results, ...items]
    if (nextToken) {
      describeRequest.nextToken = nextToken
      return await this.getRIMetric(client, describeRequest, results)
    }

    return results
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    if (rawData.length) {
      const result = rawData.map((data) => {
        return {
          type: this.performanceMetricType,
          cloudId: data.instanceId,
          datetime: new Date(data.startTime),
          avgValue: data.coveragePercentage,
          minValue: 0,
          maxValue: 0,
          unit: this.getUnit(),
          jobInfoId,
        }
      })
      return result
    }
    return []
  }
}
