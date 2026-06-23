import { Integration } from '@prisma/client'
import { Injectable } from '@nestjs/common'
import { AlcClient } from '@utils/alc.utils'
import { AlcBaseMetricsService } from '../base-metrics/alc-base-metrics.service'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import * as $Cms20190101 from '@alicloud/cms20190101'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SecurityService } from '../../security/security.service'
import { CipherData } from '../../../common/types/cipher-credentials'

@Injectable()
export class AlcBaseLoadBalancerService extends AlcBaseMetricsService {
  prisma: PrismaService
  resourceType: string
  constructor(
    metricName: string,
    namespace: string,
    resourceType: string,
    prisma: PrismaService,
    securityService: SecurityService,
  ) {
    super(metricName, namespace, securityService)
    this.resourceType = resourceType
    this.prisma = prisma
  }

  async getMetricData(integration: Integration, options) {
    const { credentials, id } = integration
    return await this.getByRegion(
      credentials as CipherData,
      {
        endpoint: 'metrics.cn-hangzhou.aliyuncs.com',
        regionId: 'cn-hangzhou',
        integrationId: id,
      },
      options,
    )
  }

  async getByRegion(
    credentials: CipherData,
    params: any,
    options: SyncPerformanceMetricsOptionsDto,
  ) {
    const { regionId, endpoint, integrationId } = params
    const descryptedCredentials = await this.securityService.decrypt(
      credentials as CipherData,
    )
    descryptedCredentials.endpoint = endpoint
    const client = new AlcClient(descryptedCredentials).CMSInstance()
    const [start, end, period] =
      this.buildParamsGetMetricStatisticsCommandInput(options)
    const requestInput = {
      regionId,
      metricName: this.cloudMetricName,
      namespace: this.namespace,
      period: period,
      startTime: start.valueOf(),
      endTime: end.valueOf(),
    }

    const loadBalancers = await this.getLoadBalancer(integrationId)
    let arrData = []
    for (const loadBalancer of loadBalancers) {
      const cloudId = loadBalancer.cloudId
      const dimensions = {
        instanceId: `${cloudId}`,
      }
      const describeRequest = new $Cms20190101.DescribeMetricListRequest({
        ...requestInput,
        dimensions: JSON.stringify(dimensions),
      })
      const traffic = await this.getMetrics(client, describeRequest, [])
      arrData = [...arrData, ...traffic]
    }

    return arrData
  }

  async getLoadBalancer(integrationId) {
    const resourceData = await this.prisma.resourceData.groupBy({
      by: ['cloudId', 'regionId'],
      where: {
        jobInfo: {
          resourceType: {
            name: this.resourceType,
          },
          integrationId: integrationId,
        },
      },
    })
    return resourceData
  }
}
