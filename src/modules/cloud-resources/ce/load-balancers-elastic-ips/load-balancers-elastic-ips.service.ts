import { Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import HuaweiBalancerElasticIpTransform from '../../../../common/transforms/huawei/balancer-elastic-ip.transform'
import { PrismaService } from '../../../prisma/prisma.service'
import { Integration } from '../../../integrations/entities/integration.entity'
import { HuaweiLoadBalancersElasticIPsService } from './huawei/huawei.service'

@Injectable()
export class LoadBalancerElasticIpsService implements CloudResourceInterface {
  constructor(
    private readonly huaweiLoadBalancerElasticIpsService: HuaweiLoadBalancersElasticIPsService,
    private readonly prisma: PrismaService,
  ) {}

  private logger = new Logger(LoadBalancerElasticIpsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.HUAWEI: {
        const huaweiLoadBalancerElasticIPs =
          await this.huaweiLoadBalancerElasticIpsService.fetchAll(integration)
        const res = []
        for (const balancer of huaweiLoadBalancerElasticIPs)
          res.push({
            ...HuaweiBalancerElasticIpTransform(balancer),
            jobInfoId,
          })
        return res
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }
}
