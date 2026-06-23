import { Integration } from '@prisma/client'
import { DoCeFirewallService } from './do/do.service'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '../../../../@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import DoCeFirewallTransform from '../../../../common/transforms/do/ce-firewall.transform'
import { AzureCeFirewallService } from './azure/azure.service'
import { CloudResourceInterface } from '../../../../common/interfaces/cloud-resource.interface'
import { ResourceDataCreateInterface } from '../../../../common/interfaces/resource-data.interface'
import { GcpCeFirewallService } from './gcp/gcp.service'
import GcpCeFirewallTransform from '../../../../common/transforms/gcp/ce-firewall.transform'
import AzureCeFirewallTransform from '../../../../common/transforms/azure/ce-firewall.transform'
import { PrismaResourceDataDetail } from '../../../../common/types/cloud-resource-detail'
import { ErrorMessage } from '../../../../common/constants/error-message.constant'
import { DoCeFirewallInterface } from '../../../../common/interfaces/do'
import {
  AzureCeAttachFirewallDisplayTransform,
  DoCeAttachFirewallDisplayTransform,
  GcpCeAttachFirewallDisplayTransform,
} from '../../../../common/transforms/asset-details/attach/ce-attach-firewall.display.transform'
import { google } from '@google-cloud/compute/build/protos/protos'
import IFirewall = google.cloud.compute.v1.IFirewall
import { AzureFirewall } from '@azure/arm-network'

@Injectable()
export class FirewallsService implements CloudResourceInterface {
  constructor(
    private readonly doCeFirewallService: DoCeFirewallService,
    private readonly gcpCeFirewallService: GcpCeFirewallService,
    private readonly azureCeFirewallService: AzureCeFirewallService,
  ) {}

  private logger = new Logger(FirewallsService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[]> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.DO: {
        const doFirewalls = await this.doCeFirewallService.fetchAll(integration)
        return doFirewalls.map((firewall) => ({
          ...DoCeFirewallTransform(firewall),
          jobInfoId,
        }))
      }

      case CloudProvider.GCP: {
        const gcpFirewalls = await this.gcpCeFirewallService.fetchAll(
          integration,
        )
        return gcpFirewalls.map((firewall) => ({
          ...GcpCeFirewallTransform(firewall),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azureFirewalls = await this.azureCeFirewallService.fetchAll(
          integration,
        )
        return azureFirewalls.map((firewall) => ({
          ...AzureCeFirewallTransform(firewall),
          jobInfoId,
        }))
      }

      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  listRulesByCeFirewall(resourceData: PrismaResourceDataDetail): Promise<any> {
    const provider = resourceData.jobInfo.integration.provider
    switch (provider) {
      case CloudProvider.GCP:
        return this.listGCP(resourceData.variant as any as IFirewall)
      case CloudProvider.AZURE:
        return this.listAzure(resourceData.variant as any as AzureFirewall)
      case CloudProvider.DO:
        return this.listDO(resourceData.variant as any as DoCeFirewallInterface)
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  async listDO(firewall: DoCeFirewallInterface) {
    return DoCeAttachFirewallDisplayTransform(firewall)
  }

  async listGCP(firewall: IFirewall) {
    return GcpCeAttachFirewallDisplayTransform(firewall)
  }

  async listAzure(firewall: AzureFirewall) {
    return AzureCeAttachFirewallDisplayTransform(firewall)
  }
}
