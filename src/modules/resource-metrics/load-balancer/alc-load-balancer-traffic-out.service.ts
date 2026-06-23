import { Integration } from '@prisma/client'
import { ResourceMetricsDataCreateInterface } from '@common/interfaces/resource-metrics-data.interface'
import { ResourceMetricsInterface } from '@common/interfaces/resource-metrics.interface'
import { Injectable } from '@nestjs/common'
import { SyncPerformanceMetricsOptionsDto } from '../dto/sync-peformance-metrics-options.dto'
import { RecommendationChartGranularityEnum } from '@common/enums/recommendation-types.enum'
import { AlcLoadBalancerServerOutService } from './alc-load-balancer-server-traffic-out.service'
import { AlcLoadBalancerNetworkOutService } from './alc-load-balancer-network-traffic-out.service'
import { PrismaService } from '@modules/prisma/prisma.service'
import { SecurityService } from '../../security/security.service'

@Injectable()
export class AlcLoadBalancerOutService implements ResourceMetricsInterface {
  server: AlcLoadBalancerServerOutService
  network: AlcLoadBalancerNetworkOutService
  constructor(
    prisma: PrismaService,
    protected readonly securityService: SecurityService,
  ) {
    this.server = new AlcLoadBalancerServerOutService(prisma, securityService)
    this.network = new AlcLoadBalancerNetworkOutService(prisma, securityService)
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
