import { Injectable, Logger } from '@nestjs/common'
import { Integration } from '@prisma/client'
import { AzureCeRegionService } from './azure/azure.service'
import DoCeRegionTransform from '../../../../common/transforms/do/ce-region.transform'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { ResourceDataInterface } from '../../../../common/interfaces/resource-data.interface'
import AwsCeRegionTransform from '../../../../common/transforms/aws/ce-region.transform'
import { AwsCeRegionService } from './aws/aws.service'
import { DoCeRegionService } from './do/do.service'
import { GcpCeRegionService } from './gcp/gcp.service'
import GcpCeRegionsTransform from '../../../../common/transforms/gcp/ce-region.transform'
import AzureCeRegionTransform from '../../../../common/transforms/azure/ce-region.transform'

// NOT IN USE
@Injectable()
export class RegionsService {
  constructor(
    private readonly awsCeRegionService: AwsCeRegionService,
    private readonly doCeRegionService: DoCeRegionService,
    private readonly gcpCeRegionService: GcpCeRegionService,
    private readonly azureCeRegionService: AzureCeRegionService,
  ) {}

  private logger = new Logger(RegionsService.name)

  async fetchAll(
    jobId: number,
    integration: Integration,
  ): Promise<ResourceDataInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsRegions = await this.awsCeRegionService.fetchAll(integration)
        return AwsCeRegionTransform(jobId, awsRegions)
      }

      case CloudProvider.GCP: {
        const gcpRegions = await this.gcpCeRegionService.fetchAll(integration)
        return GcpCeRegionsTransform(jobId, gcpRegions)
      }

      case CloudProvider.DO: {
        const doRegions = await this.doCeRegionService.fetchAll(integration)
        return DoCeRegionTransform(jobId, doRegions)
      }

      case CloudProvider.AZURE: {
        const azRegions = await this.azureCeRegionService.fetchAll(integration)
        return AzureCeRegionTransform(jobId, azRegions)
      }

      default:
        this.logger.warn(`Job ${jobId} not implement in ${provider}`)
        return []
    }
  }
}
