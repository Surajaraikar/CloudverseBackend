import { Integration } from '@prisma/client'
import { Injectable, Logger } from '@nestjs/common'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { AlcCeLoadBalancerNetworkService } from './alc/alc.service'
import AlcCeLoadBalancerNetworkTransform from '../../../../common/transforms/alc/ce-load-balancer-network.transform'

@Injectable()
export class LoadBalancersNetworkService implements CloudResourceInterface {
  private logger = new Logger(AlcCeLoadBalancerNetworkService.name)
  constructor(
    private readonly alcCeLoadBalancerNetworkService: AlcCeLoadBalancerNetworkService,
  ) {}

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.ALC: {
        const alcLoadBalancers =
          await this.alcCeLoadBalancerNetworkService.fetchAll(integration)

        return alcLoadBalancers.map((loadBalancer) => ({
          ...AlcCeLoadBalancerNetworkTransform(loadBalancer),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
