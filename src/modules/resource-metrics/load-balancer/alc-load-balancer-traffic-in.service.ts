import { Integration } from '@prisma/client'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { Injectable } from '@nestjs/common'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import { AlcLoadBalancerServerInService } from './alc-load-balancer-server-traffic-in.service'
import { AlcLoadBalancerNetworkInService } from './alc-load-balancer-network-traffic-in.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AlcLoadBalancerInService implements ResourceMetricsInterface {
  server: AlcLoadBalancerServerInService
  network: AlcLoadBalancerNetworkInService
  constructor(
    prisma: PrismaService,
    protected readonly securityService: SecurityService,
  ) {
    this.server = new AlcLoadBalancerServerInService(prisma, securityService)
    this.network = new AlcLoadBalancerNetworkInService(prisma, securityService)
  }

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
    options: SyncPerformanceMetricsOptionsDto = {
      granularity: RecommendationChartGranularityEnum.HOURLY,
    },
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    const dataServer = await this.server.getMetricData(integration, options)
    const dataNetwork = await this.network.getMetricData(integration, options)
    const promiseSettle = await Promise.allSettled([
      this.server.transform(jobInfoId, dataServer),
      this.network.transform(jobInfoId, dataNetwork),
    ])
    let dataTransform = []
    promiseSettle.forEach((item) => {
      if (item.status == 'fulfilled') {
        dataTransform = [...dataTransform, ...item.value]
      }
    })
    return dataTransform
  }

  async transform(
    jobInfoId: number,
    rawData: any[],
    ...args: any[]
  ): Promise<ResourceMetricsDataCreateInterface[]> {
    return []
  }
}
