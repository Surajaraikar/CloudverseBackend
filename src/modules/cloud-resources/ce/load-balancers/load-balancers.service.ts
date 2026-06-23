import { Integration } from '@prisma/client'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { ErrorMessage } from '@common/constants/error-message.constant'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import AwsCeLoadBalancerTransform from '@common/transforms/aws/ce-load-balancer.transform'
import { AwsCeLoadBalancerService } from './aws/aws.service'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AzureCeLoadBalancerService } from './azure/azure.service'
import AzureCeLoadBalancerTransform from '@common/transforms/azure/ce-load-balancer.transform'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import { LoadBalancer } from '@aws-sdk/client-elastic-load-balancing-v2'
import {
  AwsCeAttachLoadBalancerDisplayTransform,
  AzureCeAttachLoadBalancerDisplayTransform,
  TccCeAttachLoadBalancerDisplayTransform,
} from '@common/transforms/asset-details/attach/ce-attach-load-balancer.display.transform'
import { LoadBalancer as AzureLoadBalancer } from '@azure/arm-network'
import { AlcCeLoadBalancerService } from './alc/alc.service'
import AlcCeLoadBalancerTransform from '@common/transforms/alc/ce-load-balancer.transform'
import { TccCeLoadBalancerService } from './tcc/tcc.service'
import TccCeLoadBalancerTransform from '@common/transforms/tcc/ce-load-balancer.transform'
import { TccCeLoadBalancerInterface } from '@common/interfaces/tencent/tcc-ce-load-balancer.interface'
import { DoCeLoadBalancerService } from './do/do.service'
import DoCeLoadBalancerTransform from '@common/transforms/do/ce-load-balancer.transform'

@Injectable()
export class LoadBalancersService implements CloudResourceInterface {
  constructor(
    private awsCeLoadBalancerService: AwsCeLoadBalancerService,
    private readonly azureCeLoadBalancerService: AzureCeLoadBalancerService,
    private readonly alcCeLoadBalancerService: AlcCeLoadBalancerService,
    private readonly tccCeLoadBalancerService: TccCeLoadBalancerService,
    private readonly doCeLoadBalancerService: DoCeLoadBalancerService,
  ) {}

  private logger = new Logger(LoadBalancersService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsLoadBalancers = await this.awsCeLoadBalancerService.fetchAll(
          integration,
        )

        const awsTransformLoadBalancers = awsLoadBalancers?.cloudData?.map(
          (loadBalancer) => ({
            ...AwsCeLoadBalancerTransform(loadBalancer),
            jobInfoId,
          }),
        )

        return {
          cloudData: awsTransformLoadBalancers,
          regions: awsLoadBalancers.regions,
          syncStatus: awsLoadBalancers.syncStatus,
        }
      }

      case CloudProvider.AZURE: {
        const azureLoadBalancers =
          await this.azureCeLoadBalancerService.fetchAll(integration)

        return azureLoadBalancers.map((loadBalancer) => ({
          ...AzureCeLoadBalancerTransform(loadBalancer),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcLoadBalancers = await this.alcCeLoadBalancerService.fetchAll(
          integration,
        )

        return alcLoadBalancers.map((loadBalancer) => ({
          ...AlcCeLoadBalancerTransform(loadBalancer),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        this.logger.log(' >>> trigger tencent load balancer')
        const tccLoadBalancers = await this.tccCeLoadBalancerService.fetchAll(
          integration,
        )

        return tccLoadBalancers.map((loadBalancer) => ({
          ...TccCeLoadBalancerTransform(loadBalancer),
          jobInfoId,
        }))
      }

      case CloudProvider.DO: {
        const doLoadBalancers = await this.doCeLoadBalancerService.fetchAll(
          integration,
        )
        return doLoadBalancers.map((loadBalancer) => ({
          ...DoCeLoadBalancerTransform(loadBalancer),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  listZoneLoadBalancer(resourceData: PrismaResourceDataDetail): Promise<any> {
    const provider = resourceData.jobInfo.integration.provider
    switch (provider) {
      case CloudProvider.AWS:
        return this.listAWS(resourceData.variant as any as LoadBalancer)

      case CloudProvider.AZURE:
        return this.listAzure(resourceData.variant as any as AzureLoadBalancer)

      case CloudProvider.TCC:
        return this.listTCC(
          resourceData.variant as any as TccCeLoadBalancerInterface,
        )
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  async listAWS(loadBalancer: LoadBalancer) {
    return AwsCeAttachLoadBalancerDisplayTransform(loadBalancer)
  }

  async listAzure(loadBalancer: AzureLoadBalancer) {
    return AzureCeAttachLoadBalancerDisplayTransform(loadBalancer)
  }

  async listTCC(loadBalancer: TccCeLoadBalancerInterface) {
    return TccCeAttachLoadBalancerDisplayTransform(loadBalancer)
  }
}
