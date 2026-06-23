import { Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { SkuExplorerFilter } from '../dto/sku-explorer.dto'
import {
  generateSkuAwsEc2Query,
  generateSkuAwsRdsQuery,
  generateSkuAzureVmQuery,
  generateSkuGcpComputeQuery,
} from '../utils/sku-analysis.utils'
import { SkuServiceType } from '../enums/sku-analysis.enums'

export interface SkuExplorerStrategy {
  key: string
  provider: CloudProvider
  buildQuery(orgId: number, filter: SkuExplorerFilter): Promise<Prisma.Sql>
}

@Injectable()
export class SkuExplorerStrategyRegistry {
  private strategies = new Map<string, SkuExplorerStrategy>()

  constructor() {
    this.register({
      key: 'AWS:EC2',
      provider: CloudProvider.AWS,
      buildQuery: (orgId, filter) => generateSkuAwsEc2Query(orgId, filter),
    })
    this.register({
      key: 'AWS:RDS',
      provider: CloudProvider.AWS,
      buildQuery: (orgId, filter) => generateSkuAwsRdsQuery(orgId, filter),
    })
    this.register({
      key: 'AZURE:VM',
      provider: CloudProvider.AZURE,
      buildQuery: (orgId, filter) => generateSkuAzureVmQuery(orgId, filter),
    })
    this.register({
      key: 'GCP:COMPUTE',
      provider: CloudProvider.GCP,
      buildQuery: (orgId, filter) => generateSkuGcpComputeQuery(orgId, filter),
    })
  }

  register(strategy: SkuExplorerStrategy) {
    this.strategies.set(strategy.key, strategy)
  }

  resolve(
    provider: CloudProvider,
    serviceType?: SkuServiceType,
  ): SkuExplorerStrategy | undefined {
    const service = (serviceType || '').toString().toUpperCase()
    const key = service
      ? `${provider}:${service}`
      : this.getDefaultServiceKey(provider)

    return this.strategies.get(key)
  }

  private getDefaultServiceKey(provider: CloudProvider): string | undefined {
    switch (provider) {
      case CloudProvider.AWS:
        return 'AWS:EC2'
      case CloudProvider.AZURE:
        return 'AZURE:VM'
      case CloudProvider.GCP:
        return 'GCP:COMPUTE'
      default:
        return undefined
    }
  }
}
