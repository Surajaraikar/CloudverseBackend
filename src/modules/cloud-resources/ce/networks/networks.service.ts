import { AzureCeNetworkService } from './azure/azure.service'
import { BadRequestException, Injectable, Logger } from '@nestjs/common'
import { CloudProvider } from '@generated/prisma-nestjs-graphql/prisma/cloud-provider.enum'
import { Integration } from '@prisma/client'
import { CloudResourceInterface } from '@common/interfaces/cloud-resource.interface'
import {
  ResourceDataCreateInterface,
  ResourceDataCustomInterface,
} from '@common/interfaces/resource-data.interface'
import { AlcCeNetworkService } from './alc/alc.service'
import { GcpCeNetworkService } from './gcp/gcp.service'
import { AwsCeNetworkService } from './aws/aws.service'
import { DoCeNetworkService } from './do/do.service'
import AwsCeVpcTransform from '@common/transforms/aws/ce-vpc.transform'
import DoCeNetworkTransform from '@common/transforms/do/ce-network.transform'
import GcpCeNetworksTransform from '@common/transforms/gcp/ce-network.transform'
import AzureCeNetworkTransform from '@common/transforms/azure/ce-network.transform'
import { PrismaResourceDataDetail } from '@common/types/cloud-resource-detail'
import AlcCeVpcTransform from '@common/transforms/alc/ce-vpc.transform'
import AzureCeNetworkDisplayTransform from '@common/transforms/azure/ce-network.display.transform'
import GcpCeNetworkDisplayTransform from '@common/transforms/gcp/ce-network.display.transform'
import { google } from '@google-cloud/compute/build/protos/protos'
import DoCeNetworkDisplayTransform from '@common/transforms/do/ce-network.display.transform'
import AzureCeSubnetDisplayTransform from '@common/transforms/azure/ce-subnet.display.transform'
import INetwork = google.cloud.compute.v1.INetwork
import { ErrorMessage } from '@common/constants/error-message.constant'
import {
  AlibabaCeAttachVPCDisplayTransform,
  AwsCeAttachVPCDisplayTransform,
  AzureCeAttachVPCDisplayTransform,
  DOCeAttachVPCDisplayTransform,
  GcpCeAttachVPCDisplayTransform,
  HuaweiCeAttachVPCDisplayTransform,
  TccCeAttachVPCDisplayTransform,
} from '@common/transforms/asset-details/attach/ce-attach-vpc.display.transform'
import { Vpc } from '@aws-sdk/client-ec2'
import { VirtualNetwork } from '@azure/arm-network'
import { DoCeNetworkInterface } from '@common/interfaces/do'
import { HuaweiCeNetworkService } from './huawei/huawei.service'
import HuaweiCeNetworkTransform from '@common/transforms/huawei/ce-network.transform'
import { TccCeNetworkService } from './tcc/tcc.service'
import TccCeVpcTransform from '@common/transforms/tcc/ce-vpc.transform'
import TccCeVpcDisplayTransform from '@common/transforms/tcc/ce-vpc.display.transform'
import { TccCeNetworkInterface } from '@common/interfaces/tencent/tcc-ce-vpc.interface'
import { HuaweiCeVPCInterface } from '../../../../common/interfaces/huawei/huawei-ce-vpc.interface'
import * as $Ecs20140526 from '@alicloud/ecs20140526'

@Injectable()
export class NetworksService implements CloudResourceInterface {
  constructor(
    private awsCeNetworkService: AwsCeNetworkService,
    private doCeNetworkService: DoCeNetworkService,
    private gcpCeNetworkService: GcpCeNetworkService,
    private readonly azureCeNetworkService: AzureCeNetworkService,
    private readonly alcCeNetworkService: AlcCeNetworkService,
    private readonly huaweiCeNetworkService: HuaweiCeNetworkService,
    private readonly tccCeNetworkService: TccCeNetworkService,
  ) {}
  private logger = new Logger(NetworksService.name)

  async fetchAll(
    jobInfoId: number,
    integration: Integration,
  ): Promise<ResourceDataCreateInterface[] | ResourceDataCustomInterface> {
    const { provider } = integration
    switch (provider) {
      case CloudProvider.AWS: {
        const awsNetworks = await this.awsCeNetworkService.fetchAll(integration)
        const awsTransformNetworks = awsNetworks?.cloudData?.map((network) => ({
          ...AwsCeVpcTransform(network),
          jobInfoId,
        }))

        return {
          cloudData: awsTransformNetworks,
          regions: awsNetworks.regions,
          syncStatus: awsNetworks.syncStatus,
        }
      }

      case CloudProvider.DO: {
        const doNetworks = await this.doCeNetworkService.fetchAll(integration)
        return doNetworks.map((network) => ({
          ...DoCeNetworkTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.GCP: {
        const gcpNetworks = await this.gcpCeNetworkService.fetchAll(integration)
        return gcpNetworks.map((network) => ({
          ...GcpCeNetworksTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.AZURE: {
        const azNetworks = await this.azureCeNetworkService.fetchAll(
          integration,
        )
        return azNetworks.map((network) => ({
          ...AzureCeNetworkTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.HUAWEI: {
        const huaweiNetworks = await this.huaweiCeNetworkService.fetchAll(
          integration,
        )
        return huaweiNetworks.map((network) => ({
          ...HuaweiCeNetworkTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.ALC: {
        const alcNetworks = await this.alcCeNetworkService.fetchAll(integration)
        return alcNetworks.map((network) => ({
          ...AlcCeVpcTransform(network),
          jobInfoId,
        }))
      }

      case CloudProvider.TCC: {
        const tccNetworks = await this.tccCeNetworkService.fetchAll(integration)
        return tccNetworks.map((network) => ({
          ...TccCeVpcTransform(network),
          jobInfoId,
        }))
      }
      default:
        this.logger.warn(`Job ${jobInfoId} not implement in ${provider}`)
        return []
    }
  }

  async extractVariant(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider

    switch (provider) {
      case CloudProvider.GCP: {
        return await GcpCeNetworkDisplayTransform(resourceData.variant as any)
      }
      case CloudProvider.AZURE: {
        const ipData = await AzureCeNetworkDisplayTransform(
          resourceData.variant as any,
        )
        return ipData
      }
      case CloudProvider.DO: {
        return DoCeNetworkDisplayTransform(resourceData.variant as any)
      }
      case CloudProvider.TCC: {
        return TccCeVpcDisplayTransform(
          resourceData.variant as unknown as TccCeNetworkInterface,
        )
      }
      default: {
        this.logger.warn(
          `Extract variant for provider ${provider} is not implemented.`,
        )
        return {}
      }
    }
  }

  async listSubnets(resourceData: PrismaResourceDataDetail) {
    const provider = resourceData.jobInfo.integration.provider
    switch (provider) {
      case CloudProvider.GCP: {
        return await this.listGCPSubnets(resourceData.variant as any)
      }
      case CloudProvider.AZURE: {
        return await this.listAzureSubnets(resourceData.variant as any)
      }
      default: {
        this.logger.warn(
          `List subnet for provider ${provider} is not implemented.`,
        )
        return []
      }
    }
  }

  async listGCPSubnets(network: INetwork) {
    return network.subnetworks.map((subnet) => ({
      name: subnet.split('/')?.slice(-1)?.[0],
      resourceState: 'RUNNING',
    }))
  }

  async listAzureSubnets(network: any) {
    return network.subnets.map((subnet) =>
      AzureCeSubnetDisplayTransform(subnet),
    )
  }

  async listCIDRAssociationVPC(
    resourceData: PrismaResourceDataDetail,
  ): Promise<any> {
    const provider = resourceData.jobInfo.integration.provider
    switch (provider) {
      case CloudProvider.AWS:
        return this.AWSListCIDR(resourceData.variant as any as Vpc)
      case CloudProvider.AZURE:
        return this.AzureListCIDR(resourceData.variant as any as VirtualNetwork)
      case CloudProvider.GCP:
        return this.GCPListCIDR(resourceData.variant as any as INetwork)
      case CloudProvider.DO:
        return this.DOListCIDR(
          resourceData.variant as any as DoCeNetworkInterface,
        )
      case CloudProvider.TCC:
        return this.TccListCIDR(
          resourceData.variant as unknown as TccCeNetworkInterface,
        )
      case CloudProvider.ALC:
        return this.AlibabaListCIDR(
          resourceData.variant as unknown as $Ecs20140526.DescribeVpcsResponseBodyVpcsVpc,
        )
      case CloudProvider.HUAWEI:
        return this.HuaweiListCIDR(
          resourceData.variant as any as HuaweiCeVPCInterface,
        )
      default:
        throw new BadRequestException(ErrorMessage.INVALID_PROVIDER)
    }
  }

  async AWSListCIDR(vpc: Vpc) {
    return AwsCeAttachVPCDisplayTransform(vpc)
  }

  async AzureListCIDR(vpc: VirtualNetwork) {
    return AzureCeAttachVPCDisplayTransform(vpc)
  }

  async GCPListCIDR(vpc: INetwork) {
    return GcpCeAttachVPCDisplayTransform(vpc)
  }

  async DOListCIDR(vpc: DoCeNetworkInterface) {
    return DOCeAttachVPCDisplayTransform(vpc)
  }

  async TccListCIDR(vpc: TccCeNetworkInterface) {
    return TccCeAttachVPCDisplayTransform(vpc)
  }

  async HuaweiListCIDR(vpc: HuaweiCeVPCInterface) {
    return HuaweiCeAttachVPCDisplayTransform(vpc)
  }

  async AlibabaListCIDR(vpc: $Ecs20140526.DescribeVpcsResponseBodyVpcsVpc) {
    return AlibabaCeAttachVPCDisplayTransform(vpc)
  }
}
