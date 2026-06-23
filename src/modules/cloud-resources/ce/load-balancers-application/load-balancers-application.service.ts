import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AlcCeLoadBalancerApplicationService } from './alc/alc.service'
import AlcCeLoadBalancerApplicationTransform from '../../../../common/transforms/alc/ce-load-balancer-application.transform'

@Injectable()
export class LoadBalancersApplicationService implements CloudResourceInterface {
  private logger = new Logger(LoadBalancersApplicationService.name)
  constructor(
    private readonly alcCeLoadBalancerApplicationService: AlcCeLoadBalancerApplicationService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.ALC: {
        const alcLoadBalancers =
          await this.alcCeLoadBalancerApplicationService.fetchAll(integration)

        return alcLoadBalancers.map((loadBalancer) => ({
          ...AlcCeLoadBalancerApplicationTransform(loadBalancer),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
